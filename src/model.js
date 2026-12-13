// ===== Model engine (port of fatigue_model.py + optimizer) =====
const T = 90;
const DEF_P = {R0: 250, Rfac: 1.18, eta: 0.00015, thr: 0.02, a0: 0.003235013575376245, beta: 0.01,
  gamma: 15, k: 0.006674391317395283, thrisk: 0.05, Hs: 0.10, Sfl: 0.05, ht: true, htLen: 15,
  nSub: 5, tMin: 45, tMax: 85, Ihi: 0.80, Ilo: 0.35};
const ROLE = {GK:'GK', CB:'CB', RB:'FB', LB:'FB', RWB:'FB', LWB:'FB', CDM:'CM', CM:'CM', CAM:'CM', RM:'W', LM:'W', RW:'W', LW:'W', ST:'ST'};
const GROUP = {GK:'GK', CB:'DEF', RB:'DEF', LB:'DEF', RWB:'DEF', LWB:'DEF', CDM:'MID', CM:'MID', CAM:'MID',
  RM:'MID', LM:'MID', RW:'FWD', LW:'FWD', ST:'FWD'};

function intensity(style, p) {
  const out = new Float64Array(T);
  for (let t = 1; t <= T; t++) {
    const m = (t - 1) % 45;
    out[t - 1] = style === 'low' ? p.Ilo : style === 'high' ? p.Ihi
      : style === 'press-late' ? (t > 60 ? p.Ihi : p.Ilo)
      : (m < 15 || m >= 30) ? p.Ihi : p.Ilo;
  }
  return out;
}

// One position over the match. st/sb: {W (m/min), Pmax (0-1), S0 (0-1)}; tsub=0 → no sub
function sim(st, sb, tsub, I, p, keep) {
  const Rc = p.R0 * p.Rfac;
  let S = st.S0, R = p.R0, H = 0, J = 0, mR = 0, mH = 0;
  const A = keep ? {S: [], R: [], P: [], H: []} : null;
  for (let t = 1; t <= T; t++) {
    if (p.ht && t === 46) {
      S = 1 - (1 - S) * (1 - p.thr) ** p.htLen;
      R = p.R0 + (R - p.R0) * (1 - p.beta) ** p.htLen;
    }
    const on = tsub > 0 && t > tsub;
    if (tsub > 0 && t === tsub + 1) { S = sb.S0; R = p.R0; H = 0; }
    const W = on ? sb.W : st.W, Pm = on ? sb.Pmax : st.Pmax, i = I[t - 1];
    const dS = -p.eta * i * W + p.thr * (1 - S) * (1 - i);
    const dR = p.a0 / S * W - p.beta * (R - p.R0);
    const dH = p.k * (1 - S) * Math.exp(p.thrisk * (R - Rc));
    S = Math.min(1, Math.max(p.Sfl, S + dS)); R += dR; H += dH;
    const P = Pm / (1 + (R / Rc) ** p.gamma);
    J += P; if (R > mR) mR = R; if (H > mH) mH = H;
    if (A) { A.S.push(S); A.R.push(R); A.P.push(P); A.H.push(H); }
  }
  return {J, mR, mH, ok: mR <= Rc && mH <= p.Hs, A};
}

// Hungarian algorithm (min cost), n rows ≤ m cols
function hungarian(c) {
  const n = c.length, m = c[0].length, INF = 1e18;
  const u = new Array(n + 1).fill(0), v = new Array(m + 1).fill(0), pp = new Array(m + 1).fill(0), way = new Array(m + 1).fill(0);
  for (let i = 1; i <= n; i++) {
    pp[0] = i; let j0 = 0; const minv = new Array(m + 1).fill(INF), used = new Array(m + 1).fill(false);
    do {
      used[j0] = true; const i0 = pp[j0]; let d = INF, j1 = 0;
      for (let j = 1; j <= m; j++) if (!used[j]) {
        const cur = c[i0 - 1][j - 1] - u[i0] - v[j];
        if (cur < minv[j]) { minv[j] = cur; way[j] = j0; }
        if (minv[j] < d) { d = minv[j]; j1 = j; }
      }
      for (let j = 0; j <= m; j++) if (used[j]) { u[pp[j]] += d; v[j] -= d; } else minv[j] -= d;
      j0 = j1;
    } while (pp[j0] !== 0);
    do { const j1 = way[j0]; pp[j0] = pp[j1]; j0 = j1; } while (j0);
  }
  const a = new Array(n).fill(-1);
  for (let j = 1; j <= m; j++) if (pp[j]) a[pp[j] - 1] = j - 1;
  return a;
}

const BIG = 1000;
// starters/bench: [{name,pos,W,Pmax,S0,lock}] ; rule: 'group' | 'same' | 'any'
function plan(starters, bench, I, p, rule) {
  const nS = starters.length, nB = bench.length;
  const base = starters.map(s => { const r = sim(s, null, 0, I, p); return {...r, score: r.J - BIG * !r.ok}; });
  const pair = [];  // pair[s][b] = {gain, t, curve, lo, hi} | null
  for (let s = 0; s < nS; s++) {
    pair.push([]);
    for (let b = 0; b < nB; b++) {
      const A = starters[s], B = bench[b];
      const ok = GROUP[A.pos] !== 'GK' && GROUP[B.pos] !== 'GK' && !A.lock && !B.lock &&
        (rule === 'any' || (rule === 'same' ? A.pos === B.pos : rule === 'role' ? ROLE[A.pos] === ROLE[B.pos] : GROUP[A.pos] === GROUP[B.pos]));
      if (!ok) { pair[s].push(null); continue; }
      let best = -1e18, bt = 0; const curve = [];
      for (let t = p.tMin; t <= p.tMax; t++) {
        const r = sim(A, B, t, I, p), sc = r.J - BIG * !r.ok;
        curve.push({t, dJ: r.J - base[s].J, ok: r.ok});
        if (sc > best) { best = sc; bt = t; }
      }
      const peak = curve.find(c => c.t === bt).dJ;
      const good = curve.filter(c => c.ok === curve.find(x => x.t === bt).ok && c.dJ >= peak - Math.max(0.5, Math.abs(peak) * 0.1)).map(c => c.t);
      pair[s].push({gain: best - base[s].score, t: bt, curve, lo: Math.min(...good), hi: Math.max(...good)});
    }
  }
  // exact: every bench subset of size ≤ nSub, Hungarian on each (bench rows × starter cols)
  let bestVal = 0, bestPairs = [];
  const K = Math.min(p.nSub, nB);
  for (let mask = 1; mask < (1 << nB); mask++) {
    const rows = []; for (let b = 0; b < nB; b++) if (mask >> b & 1) rows.push(b);
    if (rows.length > K || rows.length > nS) continue;
    const cost = rows.map(b => starters.map((_, s) => pair[s][b] ? -pair[s][b].gain : 1e9));
    const a = hungarian(cost);
    let val = 0, ps = [], valid = true;
    rows.forEach((b, i) => { const s = a[i], q = pair[s][b]; if (!q || q.gain <= 1e-9) valid = false; else { val += q.gain; ps.push([s, b]); } });
    if (valid && val > bestVal + 1e-9) { bestVal = val; bestPairs = ps; }
  }
  const subOf = {}; bestPairs.forEach(([s, b]) => subOf[s] = {b, ...pair[s][b]});
  const rows = starters.map((A, s) => {
    const q = subOf[s], r = sim(A, q ? bench[q.b] : null, q ? q.t : 0, I, p, true);
    return {s, sub: q || null, run: r, nosub: sim(A, null, 0, I, p, true)};
  });
  return {base, pair, rows, J: rows.reduce((a, r) => a + r.run.J, 0), J0: base.reduce((a, r) => a + r.J, 0)};
}

if (typeof module !== 'undefined') module.exports = {DEF_P, GROUP, intensity, sim, hungarian, plan, T};

{
// ---------- sourced library: [name, club(2025/26), pos, km per 90, pass %] — FotMob PL 2025/26 ----------
const LIB = [
['David Raya','Arsenal','GK',6.6,64.8],['Alisson Becker','Liverpool','GK',5.2,79.0],['Gianluigi Donnarumma','Man City','GK',5.2,80.3],['Jordan Pickford','Everton','GK',5.4,61.6],['Bart Verbruggen','Brighton','GK',5.7,76.0],
['William Saliba','Arsenal','CB',10.3,92.9],['Gabriel','Arsenal','CB',10.5,88.2],['Virgil van Dijk','Liverpool','CB',9.0,89.0],['Ibrahima Konaté','Liverpool','CB',9.1,89.6],['Rúben Dias','Man City','CB',11.4,93.0],['Cristian Romero','Tottenham','CB',9.1,87.3],['Micky van de Ven','Tottenham','CB',9.5,90.5],['Trevoh Chalobah','Chelsea','CB',10.0,93.0],
['Jurriën Timber','Arsenal','RB',10.2,85.3],['Reece James','Chelsea','RB',10.6,89.0],['Malo Gusto','Chelsea','RB',11.0,86.8],['Pedro Porro','Tottenham','RB',10.5,75.0],['Matheus Nunes','Man City','RB',10.8,89.1],['Diogo Dalot','Man United','RB',10.5,85.0],
['Piero Hincapié','Arsenal','LB',11.1,88.9],['Miloš Kerkez','Liverpool','LB',10.8,85.3],['Marc Cucurella','Chelsea','LB',10.9,87.8],["Nico O'Reilly",'Man City','LB',11.3,86.2],['Lewis Hall','Newcastle','LB',11.4,85.2],
['Martín Zubimendi','Arsenal','CDM',11.7,87.3],['Moisés Caicedo','Chelsea','CDM',10.3,91.7],['Ryan Gravenberch','Liverpool','CDM',10.4,88.9],['Casemiro','Man United','CDM',10.8,81.3],['Elliot Anderson','Nottingham Forest','CDM',11.4,85.5],['Granit Xhaka','Sunderland','CDM',11.4,83.7],
['Declan Rice','Arsenal','CM',11.4,87.3],['Bernardo Silva','Man City','CM',12.4,90.2],['Enzo Fernández','Chelsea','CM',11.4,86.0],['Alexis Mac Allister','Liverpool','CM',11.4,86.6],['Dominik Szoboszlai','Liverpool','CM',11.0,87.7],['Sandro Tonali','Newcastle','CM',11.9,84.4],['Bruno Guimarães','Newcastle','CM',12.2,86.1],['Curtis Jones','Liverpool','CM',11.5,91.6],
['Bruno Fernandes','Man United','CAM',11.2,82.2],['Florian Wirtz','Liverpool','CAM',12.0,84.5],['Phil Foden','Man City','CAM',12.8,88.2],['Rayan Cherki','Man City','CAM',11.8,86.5],['Cole Palmer','Chelsea','CAM',10.5,85.7],['Eberechi Eze','Arsenal','CAM',10.5,84.8],['Morgan Rogers','Aston Villa','CAM',11.2,74.6],
['Bukayo Saka','Arsenal','RW',10.5,76.7],['Mohamed Salah','Liverpool','RW',10.1,76.9],['Bryan Mbeumo','Man United','RW',10.7,79.0],['Jarrod Bowen','West Ham','RW',10.5,73.8],
['Jérémy Doku','Man City','LW',10.2,82.9],['Cody Gakpo','Liverpool','LW',10.4,78.5],['Leandro Trossard','Arsenal','LW',11.0,77.0],['Anthony Gordon','Newcastle','LW',10.2,81.8],['Matheus Cunha','Man United','LW',10.0,80.5],
['Erling Haaland','Man City','ST',10.3,65.6],['Viktor Gyökeres','Arsenal','ST',11.5,62.4],['Ollie Watkins','Aston Villa','ST',10.3,72.7],['Hugo Ekitiké','Liverpool','ST',11.3,76.8],['João Pedro','Chelsea','ST',10.4,75.3],['Nick Woltemade','Newcastle','ST',10.9,76.3]];
const OWNER = '© 2026 Chanon Nonzee (ชานน นนทรีย์)';
const SRC_DIST = 'https://www.fotmob.com/leagues/47/stats/season/27110/players/phys_tdc_per_90/premier-league';
const SRC_PASS = 'https://www.fotmob.com/leagues/47/stats/season/27110/players/accurate_pass/premier-league';
const libMap = new Map(LIB.map(r => [r[0].toLowerCase(), r]));

const FM = {
'433': {n:'4-3-3', s:[['GK',50,93],['RB',86,72],['CB',62,78],['CB',38,78],['LB',14,72],['CDM',50,60],['CM',72,48],['CM',28,48],['RW',84,24],['ST',50,15],['LW',16,24]],
  note:'แผนบุกที่เน้นความกว้าง ปีกสองข้างและแบ็กต้องวิ่งขึ้นลงตลอดเกม กองกลาง 3 คนต้องคุมพื้นที่กว้าง โดยเฉพาะกองกลางตัวรับคนเดียวที่ต้องปิดช่องหน้าแนวรับ ตำแหน่งที่มักล้าก่อน: กองกลางตัวกลางทั้งสองคนและปีก การเปลี่ยนตัวที่ได้ผลมักเป็นปีกหรือกองกลางสดใหม่ช่วงครึ่งหลัง เพื่อรักษาความเข้มข้นของการเพรส'},
'4231': {n:'4-2-3-1', s:[['GK',50,93],['RB',86,72],['CB',62,78],['CB',38,78],['LB',14,72],['CDM',62,60],['CDM',38,60],['RW',84,32],['CAM',50,36],['LW',16,32],['ST',50,15]],
  note:'สมดุลระหว่างรุกและรับ มีกองกลางตัวรับสองคนคอยคุ้มกันแนวหลัง เพลย์เมกเกอร์ (CAM) และปีกสองข้างเป็นตัวสร้างสรรค์เกม กองหน้าตัวเป้าต้องวิ่งไล่บอลคนเดียว ตำแหน่งที่มักล้าก่อน: CAM ปีก และกองหน้าคนเดียวในเกมที่เพรสหนัก'},
'442': {n:'4-4-2', s:[['GK',50,93],['RB',86,72],['CB',62,78],['CB',38,78],['LB',14,72],['RM',86,46],['CM',60,52],['CM',40,52],['LM',14,46],['ST',60,18],['ST',40,18]],
  note:'แผนคลาสสิก โครงสร้างชัดเจน สองแนวสี่คนช่วยกันปิดพื้นที่ กองกลางตัวริม (RM/LM) ต้องทั้งเติมเกมรุกและถอยมาช่วยรับ จึงเป็นตำแหน่งที่วิ่งหนักที่สุด กองกลางคู่กลางต้องสู้กับกองกลางคู่แข่งที่อาจมีจำนวนมากกว่า ตำแหน่งที่มักล้าก่อน: กองกลางตัวริมและกองกลางคู่กลาง'},
'352': {n:'3-5-2', s:[['GK',50,93],['CB',72,78],['CB',50,80],['CB',28,78],['RWB',90,52],['CM',68,50],['CDM',50,60],['CM',32,50],['LWB',10,52],['ST',60,18],['ST',40,18]],
  note:'เซ็นเตอร์ฮาล์ฟสามคนทำให้แนวรับแน่น วิงแบ็กสองข้างต้องครองความกว้างของสนามทั้งเส้นเพียงลำพัง จึงเป็นตำแหน่งที่วิ่งหนักที่สุดในแผน กองกลางสามคนได้เปรียบเชิงจำนวนตรงกลาง ตำแหน่งที่มักล้าก่อน: วิงแบ็ก ควรมีตัวสำรองสายนี้ที่พร้อมลงเสมอ'},
'343': {n:'3-4-3', s:[['GK',50,93],['CB',72,78],['CB',50,80],['CB',28,78],['RWB',90,50],['CM',62,54],['CM',38,54],['LWB',10,50],['RW',80,22],['ST',50,15],['LW',20,22]],
  note:'แผนรุกเต็มรูปแบบ มีตัวรุกสามคนข้างหน้าและวิงแบ็กเติมเกม แต่กองกลางเหลือเพียงสองคนที่ต้องวิ่งคุมพื้นที่กว้างมาก ตำแหน่งที่มักล้าก่อน: กองกลางคู่กลางและวิงแบ็ก เหมาะกับทีมที่มีกองกลางวิ่งทนเป็นพิเศษ'},
'532': {n:'5-3-2', s:[['GK',50,93],['RWB',90,66],['CB',70,80],['CB',50,82],['CB',30,80],['LWB',10,66],['CM',70,52],['CDM',50,58],['CM',30,52],['ST',60,20],['ST',40,20]],
  note:'แผนตั้งรับแน่น มีกองหลังห้าคน เหมาะกับเกมที่ต้องการรักษาสกอร์หรือเจอคู่แข่งที่แข็งกว่า กองกลางสามคนต้องวิ่งปิดพื้นที่ด้านหน้า กองหน้าสองคนต้องไล่บอลและเล่นสวนกลับ ตำแหน่งที่มักล้าก่อน: กองกลางสามคนและวิงแบ็กเมื่อทีมต้องขึ้นเกม'},
'4141': {n:'4-1-4-1', s:[['GK',50,93],['RB',86,72],['CB',62,78],['CB',38,78],['LB',14,72],['CDM',50,62],['RM',86,42],['CM',62,46],['CM',38,46],['LM',14,42],['ST',50,15]],
  note:'แผนคุมพื้นที่ตรงกลาง กองกลางตัวรับคนเดียวยืนหน้ากองหลัง มีกองกลางสี่คนเป็นกำแพงชั้นที่สอง กองหน้าคนเดียวต้องทำงานหนักมากทั้งไล่บอลและพักบอล ตำแหน่งที่มักล้าก่อน: กองหน้าตัวเป้า และกองกลางตัวริมเมื่อเพรสสูง'}};
const STYLE_NOTE = {dynamic:'ความหนักสูง (I = 0.80) ช่วง 15 นาทีแรกและ 15 นาทีท้ายของแต่ละครึ่ง ช่วงกลางครึ่งเบาลง (I = 0.35) ใกล้เคียงเกมจริงมากที่สุด',
  high:'เพรสสูงตลอดเกม (I = 0.80) ทุกคนล้าเร็วมาก โมเดลมักชี้ว่าโควตา 5 คนไม่พอจะทำให้ทุกคนปลอดภัย',
  low:'คุมจังหวะ ต่อบอลสั้น (I = 0.35) ทั้งเกม นักเตะส่วนใหญ่เล่นครบ 90 นาทีได้',
  'press-late':'เล่นเบา (I = 0.35) จนถึงนาทีที่ 60 แล้วเร่งเพรสสูง (I = 0.80) ช่วงท้ายเกม เหมาะกับทีมที่ต้องไล่ตีเสมอ'};
const STYLE_NAME = {dynamic:'สลับจังหวะ', high:'เพรสซิ่งสูงทั้งเกม', low:'คุมเกม', 'press-late':'เร่งเครื่องหลังนาทีที่ 60'};
const POS_TH = {GK:'ผู้รักษาประตู',CB:'เซ็นเตอร์ฮาล์ฟ',RB:'แบ็กขวา',LB:'แบ็กซ้าย',RWB:'วิงแบ็กขวา',LWB:'วิงแบ็กซ้าย',CDM:'กองกลางตัวรับ',CM:'กองกลาง',CAM:'กองกลางตัวรุก',RM:'กองกลางริมขวา',LM:'กองกลางริมซ้าย',RW:'ปีกขวา',LW:'ปีกซ้าย',ST:'กองหน้า'};
const LINE_TH = {DEF:'แนวรับ', MID:'แดนกลาง', FWD:'แนวรุก', GK:'ผู้รักษาประตู'};
const POSL = Object.keys(POS_TH);

const SAMPLES = {
 allstar: {name:'Premier League All-Stars 2025/26', fm:'433', xi:['Alisson Becker','Reece James','William Saliba','Virgil van Dijk','Miloš Kerkez','Moisés Caicedo','Declan Rice','Bernardo Silva','Mohamed Salah','Erling Haaland','Jérémy Doku'],
   bench:[['Rúben Dias','CB'],['Malo Gusto','RB'],['Martín Zubimendi','CDM'],['Phil Foden','CAM'],['Dominik Szoboszlai','CM'],['Bukayo Saka','RW'],['Viktor Gyökeres','ST']]},
 mix4231: {name:'Big Six Mix 2025/26 (4-2-3-1)', fm:'4231', xi:['David Raya','Pedro Porro','Rúben Dias','Gabriel','Marc Cucurella','Declan Rice','Ryan Gravenberch','Bukayo Saka','Cole Palmer','Cody Gakpo','Ollie Watkins'],
   bench:[['Micky van de Ven','CB'],['Matheus Nunes','RB'],['Enzo Fernández','CM'],['Florian Wirtz','CAM'],['Bryan Mbeumo','RW'],['Hugo Ekitiké','ST'],['João Pedro','ST']]},
 arsenal: {name:'Arsenal 2025/26 (ตัวจริง 11 คน ตัวสำรองจากทีมอื่น)', fm:'433', xi:['David Raya','Jurriën Timber','William Saliba','Gabriel','Piero Hincapié','Martín Zubimendi','Declan Rice','Eberechi Eze','Bukayo Saka','Viktor Gyökeres','Leandro Trossard'],
   bench:[['Trevoh Chalobah','CB'],['Lewis Hall','LB'],['Curtis Jones','CM'],['Elliot Anderson','CDM'],['Anthony Gordon','LW']]}};

// ---------- helpers ----------
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const f1 = x => (Math.round(x * 10) / 10).toFixed(1), pc = x => Math.round(x * 100) + '%';
const toast = (m) => { const t = $('#toast'); t.textContent = m; t.style.display = 'block'; clearTimeout(toast.h); toast.h = setTimeout(() => t.style.display = 'none', 3200); };
const css = v => getComputedStyle(document.body).getPropertyValue(v).trim();
const shortName = n => { const w = String(n).trim().split(/\s+/); return n.length <= 11 ? n : w.length > 1 ? (w[w.length - 2].toLowerCase() === 'van' || w[w.length-2].toLowerCase()==='de' ? w.slice(-2).join(' ') : w[w.length - 1]) : n.slice(0, 11); };
const median = a => { const s = [...a].sort((x, y) => x - y), m = s.length >> 1; return s.length ? (s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2) : NaN; };
const POS_FALLBACK = {RWB:'RB', LWB:'LB', RM:'RW', LM:'LW'};
function typical(pos) {
  let r = LIB.filter(x => x[2] === (POS_FALLBACK[pos] || pos));
  if (r.length < 3) r = LIB.filter(x => GROUP[x[2]] === GROUP[pos]);
  return {km: Math.round(median(r.map(x => x[3])) * 10) / 10, pass: Math.round(median(r.map(x => x[4])) * 10) / 10};
}

// ---------- state ----------
const KEY = 'subplan90-v2';
const blank = pos => ({name:'', pos, km:'', pass:'', fresh:100, lock:false});
function fromLib(name, pos) { const r = libMap.get(name.toLowerCase()); return {name: r ? r[0] : name, pos: pos || (r ? r[2] : 'CM'), km: r ? r[3] : '', pass: r ? r[4] : '', fresh:100, lock:false}; }
function sampleState(key) {
  const S = SAMPLES[key];
  return {team: S.name, fm: S.fm, starters: S.xi.map((n, i) => fromLib(n, FM[S.fm].s[i][0])), bench: S.bench.map(([n, p]) => fromLib(n, p)),
    set: {style:'dynamic', nSub:5, rule:'role', tMin:45, tMax:85, ht:true}, adv: {}, src: key};
}
let st;
try { st = JSON.parse(localStorage.getItem(KEY)); } catch (e) { st = null; }
if (!st || !st.starters || st.starters.length !== 11) st = sampleState('allstar');
// ---------- ไม่รับค่าติดลบ: ตัวเลขทุกช่องต้องเป็นศูนย์หรือบวก ----------
const nonNeg = v => (v === '' || v === null || v === undefined || !isFinite(+v) || +v < 0) ? '' : +v;
function cleanState(s) {
  for (const x of [...(s.starters || []), ...(s.bench || [])]) for (const f of ['km', 'pass', 'fresh']) if (x[f] !== undefined) x[f] = nonNeg(x[f]);
  for (const k of Object.keys(s.adv || {})) s.adv[k] = nonNeg(s.adv[k]);
  if (s.set) { if (+s.set.tMin < 0) s.set.tMin = 45; if (+s.set.tMax < 0) s.set.tMax = 85; }
  return s;
}
cleanState(st);
let negToastAt = 0;
const negWarn = () => { const t = Date.now(); if (t - negToastAt > 2500) { negToastAt = t; toast('ช่องตัวเลขใส่ค่าติดลบไม่ได้'); } };
const isNum = el => el && el.matches && el.matches('input[type=number]');
document.addEventListener('keydown', e => { if (isNum(e.target) && ['-', '−', '+', 'e', 'E'].includes(e.key)) { e.preventDefault(); if (e.key === '-' || e.key === '−') negWarn(); } }, true);
document.addEventListener('beforeinput', e => { if (isNum(e.target) && e.data && /[-−+eE]/.test(e.data)) { e.preventDefault(); negWarn(); } }, true);
document.addEventListener('paste', e => {
  const el = e.target; if (!isNum(el)) return;
  const txt = (e.clipboardData || window.clipboardData).getData('text');
  if (/[-−]/.test(txt)) { e.preventDefault(); negWarn(); }
}, true);
document.addEventListener('input', e => {
  const el = e.target; if (!isNum(el)) return;
  if (el.validity.badInput || (el.value !== '' && +el.value < 0)) { el.value = ''; negWarn(); }
}, true);
const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };

const ADV = [['R0','เวลาตอบสนองพื้นฐาน (ms)','ค่าปกติของคนที่ยังสด','ms'],['Rfac','ขีดวิกฤตเท่าของ R₀','1.18 = ช้าลง 18% (R_crit = 295 ms)','เท่า'],
 ['eta','η อัตราการใช้พลังงาน','ยิ่งมาก ความสดยิ่งลดเร็ว','1/ม.'],['thr','θ_rec อัตราฟื้นตัว','ยิ่งมาก ยิ่งฟื้นเร็วตอนเกมช้า','1/นาที'],
 ['a0','α₀ ความล้าทางสมอง (สอบเทียบ)','ยิ่งมาก เวลาตอบสนองยิ่งช้าลงเร็ว','ms/ม.'],['beta','β อัตราฟื้นตัวของสมอง','ยิ่งมาก ยิ่งกลับสู่ปกติเร็ว','1/นาที'],
 ['gamma','γ ความชันของความแม่นยำ','ยิ่งมาก ความแม่นยำยิ่งร่วงเร็วใกล้ขีดวิกฤต','-'],['k','k ความเสี่ยงพื้นฐาน (สอบเทียบ)','ยิ่งมาก ความเสี่ยงสะสมเร็ว','1/นาที'],
 ['thrisk','θ_risk ความไวของความเสี่ยง','ยิ่งมาก ความเสี่ยงพุ่งเร็วเมื่อเกินขีด','1/ms'],['Hs','H_safe เพดานความเสี่ยง','เกินค่านี้ถือว่าไม่ปลอดภัย','-'],
 ['Ihi','ความหนักช่วงบีบเกม','ใช้กับสไตล์ที่มีช่วงเพรส','0–1'],['Ilo','ความหนักช่วงคุมเกม','ใช้ช่วงเกมช้า','0–1']];

function params() {
  const p = {...DEF_P};
  for (const [k] of ADV) if (st.adv[k] !== undefined && st.adv[k] !== '' && isFinite(+st.adv[k])) p[k] = +st.adv[k];
  Object.assign(p, {nSub: +st.set.nSub, tMin: +st.set.tMin, tMax: +st.set.tMax, ht: !!st.set.ht});
  if (!(p.tMin >= 1)) p.tMin = 45; if (!(p.tMax > p.tMin)) p.tMax = Math.min(89, p.tMin + 1);
  return p;
}
function toModel(x, i, isBench) {
  const t = typical(x.pos);
  const km = x.km === '' || !isFinite(+x.km) ? t.km : +x.km, pass = x.pass === '' || !isFinite(+x.pass) ? t.pass : +x.pass;
  const fr = x.fresh === '' || !isFinite(+x.fresh) ? 100 : +x.fresh;
  return {name: x.name || (isBench ? 'สำรอง #' + (i + 1) : 'ตัวจริง #' + (i + 1)), pos: x.pos, W: km * 1000 / 90, Pmax: pass / 100, S0: Math.min(1, Math.max(0.3, fr / 100)), lock: !!x.lock, km, pass, fresh: fr};
}

// ---------- compute ----------
let R = null, M = null;
function compute() {
  const p = params();
  const S = st.starters.map((x, i) => toModel(x, i, false)), B = st.bench.map((x, i) => toModel(x, i, true));
  const I = intensity(st.set.style, p);
  const res = plan(S, B, I, p, st.set.rule);
  M = {p, S, B, I, Rc: p.R0 * p.Rfac};
  R = res;
  renderAll();
}
let timer; const later = () => { persist(); clearTimeout(timer); timer = setTimeout(compute, 250); };

// ---------- analysis helpers ----------
const firstIdx = (a, f) => { for (let i = 0; i < a.length; i++) if (f(a[i], i)) return i + 1; return 0; };
function profile(row) {
  const A = row.nosub.A, Rc = M.Rc;
  const crit = firstIdx(A.R, r => r > Rc), risk = firstIdx(A.H, h => h > M.p.Hs);
  const tired = firstIdx(A.P, x => x < A.P[0] * 0.9);
  const endur = Math.max(0, Math.min(100, 100 * (Rc - A.R[89]) / (Rc - M.p.R0)));
  return {crit, risk, tired, S90: A.S[89], R90: A.R[89], P0: A.P[0], P90: A.P[89], Hmax: Math.max(...A.H), endur, ok: row.nosub.ok};
}
function verdict(s, pr) {
  if (GROUP[s.pos] === 'GK') return ['ok', 'ผู้รักษาประตู ภาระงานต่ำ เล่นครบเกม'];
  if (!pr.ok) return ['bad', 'ต้องเปลี่ยนก่อนนาทีที่ ' + Math.min(...[pr.crit, pr.risk].filter(Boolean))];
  if (pr.R90 > 0.97 * M.Rc) return ['warn', 'เล่นครบได้ แต่ท้ายเกมใกล้ขีดวิกฤต'];
  if (pr.tired && pr.tired < 75) return ['warn', 'เล่นครบได้ ประสิทธิภาพเริ่มตกหลังนาทีที่ ' + pr.tired];
  return ['ok', 'เล่นครบ 90 นาทีได้สบาย'];
}
function subStory(r) {
  const s = M.S[r.s], b = M.B[r.sub.b], pr = profile(r), t = r.sub.t;
  const dJ = r.sub.curve.find(c => c.t === t).dJ, St = r.nosub.A.S[t - 1];
  const parts = [];
  if (!pr.ok) {
    const bits = [];
    if (pr.crit) bits.push('เวลาตอบสนองจะช้าเกินขีดวิกฤต (' + Math.round(M.Rc) + ' ms) ตั้งแต่นาทีที่ ' + pr.crit);
    if (pr.risk) bits.push('ความเสี่ยงบาดเจ็บสะสมจะเกินเพดานตั้งแต่นาทีที่ ' + pr.risk);
    parts.push('ถ้าให้ ' + s.name + ' เล่นครบ 90 นาที ' + bits.join(' และ') + ' จึงต้องเปลี่ยนเพื่อความปลอดภัย');
  } else parts.push(s.name + ' ยังอยู่ในเกณฑ์ปลอดภัย แต่ความแม่นยำจะลดจาก ' + pc(pr.P0) + ' ตอนต้นเกม เหลือ ' + pc(pr.P90) + ' ตอนจบเกม');
  parts.push('ณ นาทีที่ ' + t + ' ' + s.name + ' เหลือความสด ' + pc(St) + ' การส่ง ' + b.name + ' (จ่ายบอลสำเร็จ ' + f1(b.pass) + '%, วิ่ง ' + f1(b.km) + ' กม./เกม) ลงไป' +
    (dJ >= 0 ? ' ทำให้คะแนนทีมเพิ่มขึ้น +' + f1(dJ) + ' เทียบเท่ากับตำแหน่งนี้แม่นยำขึ้นเฉลี่ย ' + f1(dJ / (90 - t) * 100) + ' จุดเปอร์เซ็นต์ทุกนาทีหลังเปลี่ยนตัว'
      : ' แม้คะแนนทีมจะลดลง ' + f1(-dJ) + ' เพราะตัวสำรองฝีมือต่ำกว่า แต่จำเป็นเพื่อไม่ให้เกินขีดปลอดภัย'));
  return {txt: parts, dJ, forced: !pr.ok};
}

// ---------- pitch (SVG) ----------
function stamColor(S) { return S >= 0.8 ? '#22a35a' : S >= 0.65 ? '#8cc63f' : S >= 0.5 ? '#f2b705' : '#e5342b'; }
function pitchSVG(minute, mode) {
  const f = FM[st.fm], i = minute - 1;
  const tokens = R.rows.map((r, k) => {
    const [pos, x, y] = f.s[k]; const run = mode === 'no' ? r.nosub : r.run;
    const on = mode !== 'no' && r.sub && minute > r.sub.t;
    const who = on ? M.B[r.sub.b] : M.S[k];
    const S = run.A.S[i], Rv = run.A.R[i], H = run.A.H[i];
    const over = Rv > M.Rc || H > M.p.Hs, near = !over && Rv > 0.97 * M.Rc;
    const X = x * 0.68, Y = y * 1.05;
    return `<g><circle cx="${X}" cy="${Y}" r="4.3" fill="${stamColor(S)}" stroke="${on ? '#5aa9ff' : over ? '#ff2d20' : near ? '#ffd23f' : '#ffffff'}" stroke-width="${on || over || near ? 1.1 : 0.6}"/>
      <text x="${X}" y="${Y + 1.2}" text-anchor="middle" font-size="3" font-weight="700" fill="#0b1f15">${Math.round(S * 100)}</text>
      <text x="${X}" y="${Y + 8}" text-anchor="middle" font-size="2.7" font-weight="600" fill="#fff" stroke="#0b3a24" stroke-width="0.7" paint-order="stroke">${esc(shortName(who.name))}</text>
      <text x="${X}" y="${Y - 5.4}" text-anchor="middle" font-size="2.1" fill="#d7f0e0">${pos}</text></g>`;
  }).join('');
  const stripes = Array.from({length: 7}, (_, k) => `<rect x="0" y="${k * 15}" width="68" height="7.5" fill="#ffffff0d"/>`).join('');
  return `<svg viewBox="-2 -2 72 109" width="100%" style="display:block;max-height:560px" role="img" aria-label="สนามแสดงความสดของนักเตะนาทีที่ ${minute}" font-family="Kanit, IBM Plex Sans Thai, sans-serif" xmlns="http://www.w3.org/2000/svg">
    <rect x="-2" y="-2" width="72" height="109" rx="3" fill="#0e6b40"/>${stripes}
    <g fill="none" stroke="#ffffffb3" stroke-width="0.35"><rect x="0" y="0" width="68" height="105"/><line x1="0" y1="52.5" x2="68" y2="52.5"/><circle cx="34" cy="52.5" r="9.15"/>
    <rect x="13.84" y="0" width="40.32" height="16.5"/><rect x="24.84" y="0" width="18.32" height="5.5"/><rect x="13.84" y="88.5" width="40.32" height="16.5"/><rect x="24.84" y="99.5" width="18.32" height="5.5"/>
    <path d="M26.7 16.5a9.15 9.15 0 0 0 14.6 0M26.7 88.5a9.15 9.15 0 0 1 14.6 0"/></g>${tokens}<text x="67" y="106.3" text-anchor="end" font-size="1.9" fill="#ffffff99">© Chanon Nonzee · SubPlan 90</text></svg>`;
}

// ---------- rendering ----------
const views = ['home', 'guide', 'team', 'setup', 'results', 'library', 'model'];
function route() {
  const v = views.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'home';
  views.forEach(x => $('#v-' + x).classList.toggle('on', x === v));
  document.querySelectorAll('#nav a').forEach(a => { if (a.getAttribute('href') === '#' + v) { a.setAttribute('aria-current', 'page'); const n = $('#nav'); n.scrollLeft = a.offsetLeft - n.offsetLeft - 16; } else a.removeAttribute('aria-current'); });
  if (v === 'results' && R) { drawHeat(); charts(); }
  window.scrollTo(0, 0);
}

function renderTeam() {
  $('#fmLabel').textContent = 'แผน ' + FM[st.fm].n;
  $('#teamName').value = st.team || '';
  const hdr = (b) => `<thead><tr><th>ตำแหน่ง</th><th>ชื่อนักเตะ</th><th title="กิโลเมตรเฉลี่ยต่อ 90 นาที">ระยะวิ่ง (กม./90)</th><th title="เปอร์เซ็นต์จ่ายบอลสำเร็จ">จ่ายบอลสำเร็จ (%)</th><th>ความสดก่อนเกม (%)</th><th>${b ? 'ไม่ส่งลง' : 'ห้ามเปลี่ยน'}</th>${b ? '<th></th>' : ''}</tr></thead>`;
  const row = (x, i, g) => {
    const t = typical(x.pos);
    const posCell = g === 's' ? `<span class="pos" title="${esc(POS_TH[x.pos])}">${x.pos}</span>`
      : `<select data-g="b" data-i="${i}" data-f="pos" aria-label="ตำแหน่งตัวสำรอง ${i + 1}">${POSL.map(p => `<option ${p === x.pos ? 'selected' : ''}>${p}</option>`).join('')}</select>`;
    return `<tr><td>${posCell}</td>
      <td><input type="text" list="libList" value="${esc(x.name)}" data-g="${g}" data-i="${i}" data-f="name" placeholder="พิมพ์ชื่อ" aria-label="ชื่อ"></td>
      <td><input type="number" min="0" step="0.1" value="${esc(x.km)}" data-g="${g}" data-i="${i}" data-f="km" placeholder="${t.km}" aria-label="ระยะวิ่ง"></td>
      <td><input type="number" min="0" step="0.1" value="${esc(x.pass)}" data-g="${g}" data-i="${i}" data-f="pass" placeholder="${t.pass}" aria-label="จ่ายบอลสำเร็จ"></td>
      <td><input type="number" min="0" step="1" value="${esc(x.fresh)}" data-g="${g}" data-i="${i}" data-f="fresh" aria-label="ความสด"></td>
      <td><input type="checkbox" class="chk" ${x.lock ? 'checked' : ''} data-g="${g}" data-i="${i}" data-f="lock" aria-label="ล็อก"></td>
      ${g === 'b' ? `<td><button class="btn small" data-del="${i}" aria-label="ลบตัวสำรอง">ลบ</button></td>` : ''}</tr>`;
  };
  $('#tStart').innerHTML = hdr(false) + '<tbody>' + st.starters.map((x, i) => row(x, i, 's')).join('') + '</tbody>';
  $('#tBench').innerHTML = hdr(true) + '<tbody>' + st.bench.map((x, i) => row(x, i, 'b')).join('') + '</tbody>';
  $('#bAddBench').disabled = st.bench.length >= 7;
  $('#teamSrc').textContent = st.src && SAMPLES[st.src] ? 'ทีมตัวอย่างนี้ใช้ข้อมูลจาก FotMob Premier League 2025/26 ดูแหล่งอ้างอิงที่หน้า "คลังนักเตะ" ช่องที่เว้นว่างจะใช้ค่ามาตรฐานของตำแหน่ง (ตัวเลขสีจาง)' : 'ช่องที่เว้นว่างจะใช้ค่ามาตรฐานของตำแหน่ง (ตัวเลขสีจางในช่อง) จนกว่าคุณจะกรอก';
  validate();
}
function validate() {
  document.querySelectorAll('.tin input[type=number]').forEach(el => {
    const v = el.value === '' ? null : +el.value, f = el.dataset.f;
    const bad = v !== null && (f === 'km' ? v < 3 || v > 14.5 : f === 'pass' ? v < 30 || v > 100 : v < 50 || v > 100);
    el.classList.toggle('bad-in', bad);
  });
}

function renderSetup() {
  $('#fms').innerHTML = Object.entries(FM).map(([k, f]) => `<button class="fm" data-fm="${k}" aria-pressed="${k === st.fm}">
    <svg viewBox="0 0 68 70" aria-hidden="true"><rect width="68" height="70" rx="4" fill="#0e6b40"/><line x1="0" y1="35" x2="68" y2="35" stroke="#ffffff80" stroke-width="0.6"/>${f.s.map(([p, x, y]) => `<circle cx="${x * 0.68}" cy="${y * 0.66 + 2}" r="3" fill="${GROUP[p] === 'GK' ? '#ffd23f' : '#fff'}"/>`).join('')}</svg>${f.n}</button>`).join('');
  const f = FM[st.fm];
  const by = {}; f.s.forEach(([p]) => by[GROUP[p]] = (by[GROUP[p]] || 0) + 1);
  $('#fmNote').innerHTML = `<h3>แผน ${f.n}</h3><p>${esc(f.note)}</p><p class="small mut">ตำแหน่งในแผน: ${f.s.map(([p]) => p).join(' · ')}<br>แนวรับ ${by.DEF} · แดนกลาง ${by.MID} · แนวรุก ${by.FWD} คน เมื่อเปลี่ยนแผน นักเตะตัวจริงจะย้ายตามลำดับช่อง ตรวจตำแหน่งในหน้า "1 ข้อมูลทีม" อีกครั้ง</p>`;
  $('#sStyle').value = st.set.style; $('#sNsub').value = st.set.nSub; $('#sRule').value = st.set.rule;
  $('#sTmin').value = st.set.tMin; $('#sTmax').value = st.set.tMax; $('#sHt').value = st.set.ht ? '1' : '0';
  $('#styleNote').textContent = STYLE_NOTE[st.set.style];
  $('#adv').innerHTML = ADV.map(([k, n, d, u]) => `<div><label for="a-${k}">${n}</label><input type="number" min="0" step="any" id="a-${k}" data-adv="${k}" value="${st.adv[k] ?? DEF_P[k]}"><span class="small mut">${d} · หน่วย ${u} · ค่าเริ่มต้น ${DEF_P[k]}</span></div>`).join('');
}

function renderResults() {
  const n = R.rows.filter(r => r.sub).length, gain = (R.J / R.J0 - 1) * 100;
  const viol0 = R.rows.filter(r => !r.nosub.ok).length, viol1 = R.rows.filter(r => !r.run.ok).length;
  $('#rTitle').textContent = n ? `เปลี่ยน ${n} คน ความแม่นยำรวมของทีมเพิ่มขึ้น ${f1(gain)}%` : 'ทีมนี้ไม่จำเป็นต้องเปลี่ยนตัว';
  $('#rSub').textContent = `${st.team || 'ทีมของคุณ'} · แผน ${FM[st.fm].n} · สไตล์เกม: ${STYLE_NAME[st.set.style]} · เปลี่ยนได้สูงสุด ${st.set.nSub} คน ระหว่างนาที ${M.p.tMin}–${M.p.tMax}` +
    (viol1 ? ` · คำเตือน: ยังมีนักเตะ ${viol1} คนที่เกินขีดปลอดภัยแม้เปลี่ยนตัวตามแผนแล้ว` : '');
  $('#rKpi').innerHTML = [[f1(R.J), 'คะแนนทีมตามแผน (J)'], [f1(R.J0), 'คะแนนทีมถ้าไม่เปลี่ยนตัว'], [viol0 + ' คน', 'เกินขีดปลอดภัยถ้าไม่เปลี่ยน'], [viol1 + ' คน', 'เกินขีดหลังเปลี่ยนตามแผน']].map(([a, b]) => `<div><b>${a}</b>${b}</div>`).join('');
  const subs = R.rows.filter(r => r.sub).sort((a, b) => a.sub.t - b.sub.t);
  $('#planNote').textContent = n ? 'เรียงตามเวลา ตัวเลขในวงคือนาทีที่ควรเปลี่ยน (ตัวสำรองลงสนามตั้งแต่นาทีถัดไป)' : 'ไม่มีการเปลี่ยนตัวใดที่ทำให้ทีมดีขึ้นภายใต้เงื่อนไขที่ตั้งไว้ ลองเพิ่มตัวสำรอง ปรับสไตล์เกม หรือเปลี่ยนกฎการจับคู่';
  $('#subs').innerHTML = subs.map(r => {
    const s = M.S[r.s], b = M.B[r.sub.b], st2 = subStory(r);
    return `<article class="sc"><div class="m">${r.sub.t}'<small>นาที</small></div><div>
      <div class="io"><span class="o">ออก ${esc(s.name)}</span> <span class="mut small">(${s.pos})</span> → <span class="i">เข้า ${esc(b.name)}</span> <span class="mut small">(${b.pos})</span></div>
      <p style="margin:6px 0"><span class="tag ${st2.forced ? 'bad' : 'ok'}">${st2.forced ? 'จำเป็นเพื่อความปลอดภัย' : 'เพิ่มประสิทธิภาพทีม'}</span> <span class="tag">${st2.dJ >= 0 ? '+' : ''}${f1(st2.dJ)} คะแนน</span> ${r.sub.lo < r.sub.hi ? `<span class="tag subt">ยืดหยุ่นได้ นาที ${r.sub.lo}–${r.sub.hi}</span>` : ''}</p>
      ${st2.txt.map(x => `<p style="margin:4px 0">${esc(x)}</p>`).join('')}
      ${r.sub.lo < r.sub.hi ? `<p class="small mut" style="margin:4px 0">ถ้าเกมจริงไม่เอื้อให้เปลี่ยนตรงนาทีที่ ${r.sub.t} เปลี่ยนช่วงนาที ${r.sub.lo}–${r.sub.hi} ก็ได้ผลใกล้เคียงกัน</p>` : ''}</div></article>`;
  }).join('') + stillBad();
  // potential
  const prs = R.rows.map(profile);
  $('#tPot').innerHTML = '<thead><tr><th>นักเตะ</th><th>ตำแหน่ง</th><th>ระยะวิ่ง</th><th>ความสดตอนจบ</th><th>ประสิทธิภาพเริ่มตก</th><th>ถึงขีดวิกฤต</th><th>ความทนทาน</th><th>ประเมิน</th></tr></thead><tbody>' +
    R.rows.map((r, k) => { const s = M.S[k], pr = prs[k], [c, v] = verdict(s, pr);
      return `<tr><td><b>${esc(s.name)}</b></td><td>${s.pos}</td><td>${f1(s.km)} กม.</td><td>${pc(pr.S90)}</td><td>${pr.tired ? 'นาที ' + pr.tired : 'ไม่ตก'}</td><td>${pr.crit ? 'นาที ' + pr.crit : 'ไม่ถึง'}</td>
      <td><div class="bar" title="${Math.round(pr.endur)}"><i style="width:${pr.endur}%;background:${pr.endur > 40 ? 'var(--ok)' : pr.endur > 10 ? 'var(--warn)' : 'var(--bad)'}"></i></div><span class="small">${Math.round(pr.endur)}/100</span></td>
      <td><span class="tag ${c}">${v}</span></td></tr>`; }).join('') + '</tbody>';
  // lines
  const L = {};
  R.rows.forEach((r, k) => { const g = GROUP[M.S[k].pos]; if (g === 'GK') return; (L[g] = L[g] || []).push({s: M.S[k], pr: prs[k]}); });
  const worst = Object.entries(L).map(([g, a]) => [g, a.reduce((x, y) => x + y.pr.S90, 0) / a.length]).sort((a, b) => a[1] - b[1]);
  $('#lines').innerHTML = ['DEF', 'MID', 'FWD'].filter(g => L[g]).map(g => { const a = L[g], S90 = a.reduce((x, y) => x + y.pr.S90, 0) / a.length, km = a.reduce((x, y) => x + y.s.km, 0) / a.length, need = a.filter(y => !y.pr.ok).length;
    return `<div><h3>${LINE_TH[g]} <span class="small mut">${a.length} คน</span></h3><div>ความสดเฉลี่ยตอนจบเกม <b>${pc(S90)}</b></div><div class="bar"><i style="width:${S90 * 100}%"></i></div>
      <div class="small" style="margin-top:6px">วิ่งเฉลี่ย ${f1(km)} กม./เกม · ต้องเปลี่ยนเพื่อความปลอดภัย ${need} คน</div>${worst[0] && worst[0][0] === g ? '<p class="small" style="margin:6px 0 0"><span class="tag warn">ล้าเร็วที่สุดในทีม</span> ควรเตรียมตัวสำรองแนวนี้ให้พร้อม</p>' : ''}</div>`; }).join('');
  // bench
  $('#tBenchR').innerHTML = '<thead><tr><th>ตัวสำรอง</th><th>ตำแหน่ง</th><th>ระยะวิ่ง</th><th>จ่ายบอลสำเร็จ</th><th>บทบาทในแผน</th></tr></thead><tbody>' +
    M.B.map((b, j) => { const u = R.rows.find(r => r.sub && r.sub.b === j);
      return `<tr><td><b>${esc(b.name)}</b></td><td>${b.pos}</td><td>${f1(b.km)} กม.</td><td>${f1(b.pass)}%</td><td>${u ? `<span class="tag subt">ลงแทน ${esc(M.S[u.s].name)} นาทีที่ ${u.sub.t}</span>` : `<span class="small mut">${esc(benchWhy(j))}</span>`}</td></tr>`; }).join('') + '</tbody>';
  // player select + team chart note
  const sel = $('#selP'), cur = sel.value;
  sel.innerHTML = R.rows.map((r, k) => `<option value="${k}">${esc(M.S[k].pos + ' · ' + M.S[k].name + (r.sub ? ' → ' + M.B[r.sub.b].name : ''))}</option>`).join('');
  if (cur && +cur < 11) sel.value = cur; else { const w = R.rows.findIndex(r => r.sub); sel.value = w < 0 ? 6 : w; }
  const a0 = avg(R.rows.map(r => r.nosub.A.P[89])), a1 = avg(R.rows.map(r => r.run.A.P[89]));
  $('#teamChartNote').textContent = `ตอนจบเกม ความแม่นยำเฉลี่ยของทีมอยู่ที่ ${pc(a1)} ถ้าเปลี่ยนตามแผน เทียบกับ ${pc(a0)} ถ้าไม่เปลี่ยนเลย เส้นประแนวตั้งคือนาทีที่เปลี่ยนตัว`;
  playerNote();
}
const avg = a => a.reduce((x, y) => x + y, 0) / a.length;
function benchWhy(j) {
  const b = M.B[j];
  if (b.lock) return 'ไม่ได้ใช้: ตั้งค่า "ไม่ส่งลง" ไว้';
  if (GROUP[b.pos] === 'GK') return 'ผู้รักษาประตูสำรอง: ไม่จับคู่เปลี่ยนเพราะความล้า';
  const cand = R.pair.map((row, s) => row[j]).filter(Boolean);
  if (!cand.length) return 'ไม่ได้ใช้: ไม่มีตัวจริงตำแหน่งที่เข้ากันได้ตามกฎการจับคู่';
  if (R.rows.filter(r => r.sub).length >= M.p.nSub) return 'ไม่ได้ใช้: โควตาเปลี่ยนตัวเต็มแล้ว และคนอื่นช่วยทีมได้มากกว่า';
  return 'ไม่ได้ใช้: ส่งลงแล้วทีมไม่ดีขึ้น (ฝีมือหรือความแม่นยำต่ำกว่าคนที่จะเปลี่ยน)';
}
function stillBad() {
  const bad = R.rows.filter(r => !r.run.ok);
  return bad.length ? `<article class="sc" style="border-color:var(--bad)"><div class="m">!</div><div><b>ยังมีนักเตะที่เกินขีดปลอดภัย:</b> ${bad.map(r => esc(M.S[r.s].name)).join(', ')}<p class="small" style="margin:4px 0">ตัวสำรองหรือโควตาไม่พอ ลองเพิ่มตัวสำรองตำแหน่งเดียวกัน เปลี่ยนกฎการจับคู่เป็น "ผู้เล่นในสนามคนใดก็ได้" หรือเลือกสไตล์เกมที่เบาลง</p></div></article>` : '';
}

let pMode = 'plan', hMode = 'plan', met = 'P';
const MET = {P: ['ความแม่นยำ', x => x * 100, '%'], S: ['ความสด', x => x * 100, '%'], R: ['เวลาตอบสนอง', x => x, 'ms'], H: ['ความเสี่ยงบาดเจ็บ', x => x, '']};
function playerNote() {
  const k = +$('#selP').value, r = R.rows[k], s = M.S[k], pr = profile(r), [c, v] = verdict(s, pr);
  $('#pNote').innerHTML = `<b>${esc(s.name)}</b> (${esc(POS_TH[s.pos])}) วิ่ง ${f1(s.km)} กม./เกม จ่ายบอลสำเร็จ ${f1(s.pass)}% ถ้าเล่นครบเกมจะเหลือความสด ${pc(pr.S90)} และความแม่นยำ ${pc(pr.P90)} ตอนจบเกม ` +
    (pr.crit ? `เวลาตอบสนองเกินขีดวิกฤตตั้งแต่นาทีที่ ${pr.crit} ` : `เวลาตอบสนองสูงสุด ${Math.round(Math.max(...r.nosub.A.R))} ms (ขีดวิกฤต ${Math.round(M.Rc)} ms) `) +
    `<span class="tag ${c}">${esc(v)}</span>` + (r.sub ? ` แผนนี้ให้ <b>${esc(M.B[r.sub.b].name)}</b> ลงแทนนาทีที่ ${r.sub.t}` : '');
}

// ---------- charts ----------
let cT, cP;
const vline = {id: 'vline', afterDraw(c, a, o) { const xs = c.options.plugins.vline?.at || [], hs = c.options.plugins.vline?.h; const {ctx, chartArea: ar, scales} = c; ctx.save(); ctx.setLineDash([5, 4]); ctx.lineWidth = 1.5;
  xs.forEach(t => { const x = scales.x.getPixelForValue(t - 1); ctx.strokeStyle = '#2f7de1'; ctx.beginPath(); ctx.moveTo(x, ar.top); ctx.lineTo(x, ar.bottom); ctx.stroke(); });
  if (hs !== undefined && hs !== null) { const y = scales.y.getPixelForValue(hs); ctx.strokeStyle = '#e5342b'; ctx.beginPath(); ctx.moveTo(ar.left, y); ctx.lineTo(ar.right, y); ctx.stroke(); ctx.fillStyle = '#e5342b'; ctx.font = '12px sans-serif'; ctx.fillText('ขีดจำกัด', ar.left + 6, y - 5); }
  ctx.restore(); }};
function baseOpts(yTitle) {
  const ink = css('--ink'), mut = css('--mut'), line = css('--line');
  return {responsive: true, maintainAspectRatio: false, animation: false, interaction: {mode: 'index', intersect: false},
    plugins: {legend: {labels: {color: ink, boxWidth: 14}}, tooltip: {}, vline: {}},
    scales: {x: {title: {display: true, text: 'นาที', color: mut}, ticks: {color: mut, maxTicksLimit: 10}, grid: {color: line}},
      y: {title: {display: true, text: yTitle, color: mut}, ticks: {color: mut}, grid: {color: line}}}};
}
function charts() {
  if (!window.Chart || !R || !$('#v-results').classList.contains('on')) return;
  const lab = Array.from({length: 90}, (_, i) => i + 1), acc = css('--field') || '#0b5a35';
  const team0 = lab.map((_, i) => avg(R.rows.map(r => r.nosub.A.P[i])) * 100), team1 = lab.map((_, i) => avg(R.rows.map(r => r.run.A.P[i])) * 100);
  const oT = baseOpts('ความแม่นยำเฉลี่ยของทีม (%)'); oT.plugins.vline = {at: R.rows.filter(r => r.sub).map(r => r.sub.t + 1)};
  const dT = {labels: lab, datasets: [{label: 'เปลี่ยนตามแผน', data: team1, borderColor: '#ff5a1f', backgroundColor: '#ff5a1f', borderWidth: 2.5, pointRadius: 0},
    {label: 'ไม่เปลี่ยนตัวเลย', data: team0, borderColor: '#8a9b90', backgroundColor: '#8a9b90', borderWidth: 2, borderDash: [6, 4], pointRadius: 0}]};
  if (cT) { cT.data = dT; cT.options = oT; cT.update(); } else cT = new Chart($('#cTeam'), {type: 'line', data: dT, options: oT, plugins: [vline]});
  const k = +$('#selP').value, r = R.rows[k], [nm, fx, u] = MET[met];
  const oP = baseOpts(nm + (u ? ' (' + u + ')' : ''));
  oP.plugins.vline = {at: r.sub ? [r.sub.t + 1] : [], h: met === 'R' ? M.Rc : met === 'H' ? M.p.Hs : null};
  const dP = {labels: lab, datasets: [{label: r.sub ? 'ตามแผน (' + M.B[r.sub.b].name + ' ลงนาทีที่ ' + r.sub.t + ')' : 'ตามแผน (เล่นครบเกม)', data: r.run.A[met].map(fx), borderColor: '#ff5a1f', backgroundColor: '#ff5a1f', borderWidth: 2.5, pointRadius: 0},
    {label: M.S[k].name + ' เล่นครบ 90 นาที', data: r.nosub.A[met].map(fx), borderColor: '#8a9b90', backgroundColor: '#8a9b90', borderWidth: 2, borderDash: [6, 4], pointRadius: 0}]};
  if (cP) { cP.data = dP; cP.options = oP; cP.update(); } else cP = new Chart($('#cPlayer'), {type: 'line', data: dP, options: oP, plugins: [vline]});
}

// ---------- heat map (canvas) ----------
function drawHeat(target, forExport) {
  const cv = target || $('#heat');
  const W = forExport ? 1400 : Math.max(760, cv.parentElement.clientWidth), lw = 190, top = 10, rh = 34, H = top + rh * 11 + 30;
  const dpr = forExport ? 2 : (window.devicePixelRatio || 1);
  cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px';
  const c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0);
  const bg = forExport ? '#ffffff' : getComputedStyle(document.body).backgroundColor, ink = forExport ? '#0e1a14' : getComputedStyle(document.body).color;
  c.fillStyle = bg; c.fillRect(0, 0, W, H);
  const cw = (W - lw - 8) / 90;
  c.font = '13px "IBM Plex Sans Thai", sans-serif'; c.textBaseline = 'middle';
  R.rows.forEach((r, k) => {
    const run = hMode === 'no' ? r.nosub : r.run, y = top + k * rh;
    c.fillStyle = ink; const lab = M.S[k].pos + ' ' + shortName(M.S[k].name) + (hMode !== 'no' && r.sub ? ' → ' + shortName(M.B[r.sub.b].name) : '');
    c.fillText(lab.length > 26 ? lab.slice(0, 25) + '…' : lab, 4, y + rh / 2);
    for (let i = 0; i < 90; i++) {
      const Rv = run.A.R[i], Hv = run.A.H[i], P = run.A.P[i];
      let col;
      if (Rv > M.Rc || Hv > M.p.Hs) col = '#e5342b'; else if (Rv > 0.97 * M.Rc) col = '#f2b705';
      else { const z = Math.max(0, Math.min(1, (P - 0.35) / 0.6)); col = `hsl(150, ${45 + 25 * z}%, ${88 - 60 * z}%)`; }
      c.fillStyle = col; c.fillRect(lw + i * cw, y + 3, Math.ceil(cw), rh - 6);
    }
    if (hMode !== 'no' && r.sub) { const x = lw + r.sub.t * cw; c.fillStyle = '#2f7de1'; c.fillRect(x - 1.5, y, 3, rh); }
  });
  c.fillStyle = ink; c.font = '12px sans-serif'; c.textAlign = 'center';
  for (let t = 0; t <= 90; t += 15) c.fillText(t + "'", lw + t * cw, top + rh * 11 + 14);
  c.textAlign = 'start';
  if (forExport) stamp(c, W, H);
  return cv;
}

// ---------- downloads ----------
const OK_CODES = ['unavailable', 'not_granted', 'capability_disabled', 'capability_removed'];
let dlNs;
async function saveFile(name, data, mime) {
  try {
    if (window.claude && typeof window.claude.use === 'function') {
      if (dlNs === undefined) dlNs = await window.claude.use('downloads');
      if (dlNs) { await dlNs.save({filename: name, data}); toast('บันทึก ' + name + ' แล้ว'); return true; }
    }
  } catch (e) {
    if (e && e.code === 'declined') { toast('ยกเลิกการบันทึก'); return false; }
    if (e && e.code === 'rate_limited') { toast('มีหน้าต่างบันทึกเปิดอยู่ ลองอีกครั้งในอีกสักครู่'); return false; }
    if (e && e.code && !OK_CODES.includes(e.code)) { toast('บันทึกไม่สำเร็จ (' + e.code + ')'); return false; }
  }
  const blob = data instanceof Blob ? data : new Blob([data], {type: mime || 'application/octet-stream'});
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  $('#dlNote').textContent = 'ถ้าไฟล์ไม่ถูกดาวน์โหลด แสดงว่าหน้านี้เปิดอยู่ในกรอบที่ห้ามดาวน์โหลด ให้เปิดหน้าเว็บนี้ใน claude.ai โดยตรง หรือเปิดไฟล์เว็บในเบราว์เซอร์ของคุณเอง';
  return true;
}
const dataURLtoBlob = u => { const [h, b] = u.split(','), bin = atob(b), a = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i); return new Blob([a], {type: h.slice(5, h.indexOf(';'))}); };
const slug = () => (st.team || 'team').replace(/[^\p{L}\p{N} _.-]/gu, '').trim().replace(/\s+/g, '_').slice(0, 40) || 'team';
function stamp(c, w, h) { c.save(); c.font = 'bold 14px sans-serif'; c.fillStyle = 'rgba(14,26,20,0.55)'; c.textAlign = 'right'; c.textBaseline = 'bottom'; c.fillText(OWNER + ' · SubPlan 90', w - 10, h - 6);
  c.translate(w / 2, h / 2); c.rotate(-0.35); c.font = 'bold ' + Math.round(w / 18) + 'px sans-serif'; c.fillStyle = 'rgba(127,140,132,0.10)'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('© Chanon Nonzee', 0, 0); c.restore(); }
function chartPNG(ch, w, h) {
  const tmp = document.createElement('canvas'); tmp.width = w; tmp.height = h;
  const c = tmp.getContext('2d'); c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h);
  c.drawImage(ch.canvas, 0, 0, w, h); stamp(c, w, h); return tmp.toDataURL('image/png');
}
async function pitchPNG() {
  const svg = pitchSVG(+$('#pMin').value, pMode).replace('<svg ', '<svg width="680" height="1090" ');
  const img = new Image(); img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  await img.decode();
  const cv = document.createElement('canvas'); cv.width = 720; cv.height = 1090; const c = cv.getContext('2d');
  c.fillStyle = '#0e6b40'; c.fillRect(0, 0, 720, 1090); c.drawImage(img, 20, 0, 680, 1090); c.font = 'bold 15px sans-serif'; c.fillStyle = 'rgba(255,255,255,0.8)'; c.textAlign = 'right'; c.fillText(OWNER, 706, 1082); return cv.toDataURL('image/png');
}
function teamJSON() { return JSON.stringify({app: 'SubPlan 90', author: 'Chanon Nonzee', version: 1, ...st}, null, 2); }
function xlsx() {
  if (!window.XLSX) { toast('ยังโหลดไลบรารี Excel ไม่เสร็จ ลองใหม่อีกครั้ง'); return; }
  const wb = XLSX.utils.book_new(), add = (name, aoa, widths) => { const ws = XLSX.utils.aoa_to_sheet(aoa); if (widths) ws['!cols'] = widths.map(w => ({wch: w})); XLSX.utils.book_append_sheet(wb, ws, name); };
  const subs = R.rows.filter(r => r.sub).sort((a, b) => a.sub.t - b.sub.t);
  add('สรุปแผน', [['จัดทำด้วย SubPlan 90', OWNER + ' สงวนลิขสิทธิ์'], ['ทีม', st.team || ''], ['แผนการเล่น', FM[st.fm].n], ['สไตล์เกม', STYLE_NAME[st.set.style]], ['คะแนนทีมตามแผน (J)', +R.J.toFixed(3)], ['คะแนนทีมถ้าไม่เปลี่ยน', +R.J0.toFixed(3)], ['เพิ่มขึ้น (%)', +((R.J / R.J0 - 1) * 100).toFixed(2)], [],
    ['นาทีที่เปลี่ยน', 'ออก', 'ตำแหน่ง', 'เข้า', 'ตำแหน่ง', 'คะแนนที่เพิ่ม (ΔJ)', 'ช่วงนาทีที่ยืดหยุ่นได้', 'ประเภท', 'เหตุผล'],
    ...subs.map(r => { const s2 = subStory(r); return [r.sub.t, M.S[r.s].name, M.S[r.s].pos, M.B[r.sub.b].name, M.B[r.sub.b].pos, +s2.dJ.toFixed(3), r.sub.lo + '–' + r.sub.hi, s2.forced ? 'จำเป็นเพื่อความปลอดภัย' : 'เพิ่มประสิทธิภาพ', s2.txt.join(' ')]; })],
    [16, 22, 9, 22, 9, 14, 16, 22, 120]);
  add('ศักยภาพผู้เล่น', [['นักเตะ', 'ตำแหน่ง', 'ระยะวิ่ง (กม./90)', 'จ่ายบอลสำเร็จ (%)', 'ความสดก่อนเกม (%)', 'ความสดตอนจบ (%)', 'ความแม่นยำต้นเกม (%)', 'ความแม่นยำตอนจบ (%)', 'นาทีที่ประสิทธิภาพเริ่มตก', 'นาทีที่ถึงขีดวิกฤต', 'ความเสี่ยงสูงสุด H', 'ดัชนีความทนทาน (0-100)', 'ประเมิน'],
    ...R.rows.map((r, k) => { const s = M.S[k], pr = profile(r); return [s.name, s.pos, s.km, s.pass, s.fresh, +(pr.S90 * 100).toFixed(1), +(pr.P0 * 100).toFixed(1), +(pr.P90 * 100).toFixed(1), pr.tired || '-', pr.crit || '-', +pr.Hmax.toFixed(4), Math.round(pr.endur), verdict(s, pr)[1]]; })],
    [22, 8, 14, 14, 14, 14, 16, 16, 18, 16, 14, 16, 36]);
  add('ทีมรายนาที', [['นาที', 'ความหนักของเกม I(t)', 'ความแม่นยำเฉลี่ยทีม ไม่เปลี่ยน (%)', 'ความแม่นยำเฉลี่ยทีม ตามแผน (%)', 'จำนวนคนเกินขีด (ตามแผน)'],
    ...Array.from({length: 90}, (_, i) => [i + 1, M.I[i], +(avg(R.rows.map(r => r.nosub.A.P[i])) * 100).toFixed(2), +(avg(R.rows.map(r => r.run.A.P[i])) * 100).toFixed(2), R.rows.filter(r => r.run.A.R[i] > M.Rc || r.run.A.H[i] > M.p.Hs).length])], [8, 18, 26, 26, 22]);
  const long = [['ตำแหน่ง', 'นักเตะที่อยู่ในสนาม', 'นาที', 'ความสด S', 'เวลาตอบสนอง R (ms)', 'ความแม่นยำ P', 'ความเสี่ยงสะสม H', 'สถานะ']];
  R.rows.forEach((r, k) => { for (let i = 0; i < 90; i++) { const on = r.sub && i + 1 > r.sub.t, a = r.run.A, Rv = a.R[i], Hv = a.H[i];
    long.push([M.S[k].pos, on ? M.B[r.sub.b].name : M.S[k].name, i + 1, +a.S[i].toFixed(4), +Rv.toFixed(2), +a.P[i].toFixed(4), +Hv.toFixed(5), Rv > M.Rc || Hv > M.p.Hs ? 'เกินขีด' : Rv > 0.97 * M.Rc ? 'ใกล้ขีด' : 'ปกติ']); } });
  add('รายละเอียดรายคน', long, [8, 22, 6, 10, 16, 12, 16, 10]);
  add('ข้อมูลที่กรอก', [['ประเภท', 'ตำแหน่ง', 'ชื่อ', 'ระยะวิ่ง (กม./90)', 'ภาระงาน W (ม./นาที)', 'จ่ายบอลสำเร็จ (%)', 'ความสดก่อนเกม (%)', 'ล็อก'],
    ...M.S.map(s => ['ตัวจริง', s.pos, s.name, s.km, +s.W.toFixed(2), s.pass, s.fresh, s.lock ? 'ห้ามเปลี่ยน' : '']), ...M.B.map(b => ['ตัวสำรอง', b.pos, b.name, b.km, +b.W.toFixed(2), b.pass, b.fresh, b.lock ? 'ไม่ส่งลง' : ''])], [10, 8, 22, 16, 18, 16, 18, 12]);
  add('พารามิเตอร์', [['พารามิเตอร์', 'ความหมาย', 'ค่า'], ...ADV.map(([k, n]) => [k, n, M.p[k]]), ['halftime', 'นับการพักครึ่ง', M.p.ht ? 'ใช่' : 'ไม่'], ['nSub', 'เปลี่ยนตัวได้สูงสุด', M.p.nSub], ['tMin–tMax', 'ช่วงนาทีที่เปลี่ยนได้', M.p.tMin + '–' + M.p.tMax], ['rule', 'กฎการจับคู่', st.set.rule]], [14, 40, 14]);
  add('แหล่งอ้างอิง', [['รายการ', 'ที่มา'], ['ผู้พัฒนาเครื่องมือและโมเดล', OWNER + ' สงวนลิขสิทธิ์ ห้ามคัดลอกหรือดัดแปลงโดยไม่ได้รับอนุญาต'], ['ระยะวิ่งต่อ 90 นาที (ข้อมูลตัวอย่าง)', 'FotMob – Premier League 2025/2026 Distance per 90: ' + SRC_DIST], ['จ่ายบอลสำเร็จ % (ข้อมูลตัวอย่าง)', 'FotMob – Premier League 2025/2026 Accurate passes: ' + SRC_PASS],
    ['สมการและพารามิเตอร์', 'รายงานโครงงาน แบบจำลองโครงข่ายลูกโซ่สี่มิติ หัวข้อ 3.2–3.4 (α₀ และ k สอบเทียบใหม่)'], ['ขีดวิกฤตเวลาตอบสนอง +18%', 'Zuwayr et al. (2025) ตามที่อ้างในรายงาน'], ['เพดานความเสี่ยงบาดเจ็บ', 'Mandorino et al. (2026) ตามที่อ้างในรายงาน'], ['กติกาเปลี่ยนตัว 5 คน / พักครึ่ง 15 นาที', 'IFAB Laws of the Game']], [34, 110]);
  wb.Props = {Title: 'SubPlan 90 – ' + (st.team || ''), Author: 'Chanon Nonzee', Company: 'Chanon Nonzee'};
  const out = XLSX.write(wb, {bookType: 'xlsx', type: 'array'});
  saveFile('SubPlan90_' + slug() + '.xlsx', new Blob([out], {type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}));
}
async function report() {
  const subs = R.rows.filter(r => r.sub).sort((a, b) => a.sub.t - b.sub.t);
  const teamImg = cT ? chartPNG(cT, 1100, 420) : '', heat = drawHeat(document.createElement('canvas'), true).toDataURL('image/png');
  let pitch = ''; try { pitch = await pitchPNG(); } catch (e) {}
  const prs = R.rows.map(profile);
  const html = `<!DOCTYPE html><html lang="th"><head><meta charset="utf-8"><title>รายงานแผนเปลี่ยนตัว ${esc(st.team || '')}</title>
<style>body{font-family:"IBM Plex Sans Thai",Tahoma,sans-serif;max-width:980px;margin:24px auto;padding:0 16px;color:#0e1a14;line-height:1.6}h1,h2{font-family:Kanit,Tahoma,sans-serif;color:#0b5a35}table{border-collapse:collapse;width:100%;font-size:14px}th,td{border-bottom:1px solid #ccd;padding:6px;text-align:left}img{max-width:100%}.k{display:flex;gap:16px;flex-wrap:wrap}.k div{background:#eef5f0;border-radius:8px;padding:8px 12px}.k b{font-size:22px;display:block}@media print{h2{break-before:auto}}body::before{content:'© Chanon Nonzee · ชานน นนทรีย์';position:fixed;top:45%;left:0;right:0;text-align:center;font-size:64px;font-weight:700;color:rgba(127,140,132,0.10);transform:rotate(-24deg);pointer-events:none;z-index:9}</style><meta name="author" content="Chanon Nonzee"></head><body>
<h1>รายงานแผนเปลี่ยนตัว: ${esc(st.team || 'ทีมของคุณ')}</h1><p>แผน ${FM[st.fm].n} · สไตล์เกม ${STYLE_NAME[st.set.style]} · เปลี่ยนได้สูงสุด ${st.set.nSub} คน ช่วงนาที ${M.p.tMin}–${M.p.tMax} · สร้างโดย SubPlan 90 เมื่อ ${new Date().toLocaleString('th-TH')}</p>
<div class="k"><div><b>${f1(R.J)}</b>คะแนนทีมตามแผน</div><div><b>${f1(R.J0)}</b>ถ้าไม่เปลี่ยนตัว</div><div><b>+${f1((R.J / R.J0 - 1) * 100)}%</b>ความแม่นยำรวมเพิ่มขึ้น</div></div>
<h2>แผนเปลี่ยนตัวที่แนะนำ</h2>${subs.length ? subs.map(r => { const s2 = subStory(r); return `<h3>นาทีที่ ${r.sub.t}: ${esc(M.S[r.s].name)} ออก → ${esc(M.B[r.sub.b].name)} เข้า</h3>${s2.txt.map(x => `<p>${esc(x)}</p>`).join('')}<p>ช่วงนาทีที่ยืดหยุ่นได้: ${r.sub.lo}–${r.sub.hi}</p>`; }).join('') : '<p>ไม่จำเป็นต้องเปลี่ยนตัว</p>'}
<h2>ความแม่นยำของทีมรายนาที</h2>${teamImg ? `<img src="${teamImg}" alt="กราฟทีม">` : ''}
<h2>แผนที่ความร้อน</h2><img src="${heat}" alt="แผนที่ความร้อน">
<h2>ศักยภาพนักเตะ (กรณีเล่นครบ 90 นาที)</h2><table><tr><th>นักเตะ</th><th>ตำแหน่ง</th><th>ระยะวิ่ง</th><th>ความสดตอนจบ</th><th>ถึงขีดวิกฤต</th><th>ประเมิน</th></tr>
${R.rows.map((r, k) => `<tr><td>${esc(M.S[k].name)}</td><td>${M.S[k].pos}</td><td>${f1(M.S[k].km)} กม.</td><td>${pc(prs[k].S90)}</td><td>${prs[k].crit ? 'นาที ' + prs[k].crit : '-'}</td><td>${esc(verdict(M.S[k], prs[k])[1])}</td></tr>`).join('')}</table>
${pitch ? `<h2>สนาม ณ นาทีที่ ${$('#pMin').value}</h2><img src="${pitch}" alt="สนาม" style="max-width:420px">` : ''}
<h2>หมายเหตุ</h2><p>ผลนี้มาจากแบบจำลองทางคณิตศาสตร์ ใช้เป็นแผนตั้งต้นเพื่อช่วยตัดสินใจ โค้ชควรปรับตามสถานการณ์จริงของเกม ข้อมูลตัวอย่างจาก FotMob Premier League 2025/26</p><p style="color:#506357;font-size:13px">สร้างด้วย SubPlan 90 · ${OWNER} สงวนลิขสิทธิ์ ห้ามคัดลอก ดัดแปลง หรือเผยแพร่โดยไม่ได้รับอนุญาต</p></body></html>`;
  saveFile('รายงาน_' + slug() + '.html', html, 'text/html');
}
async function pngAll() {
  if (cT) await saveFile('กราฟทีม_' + slug() + '.png', dataURLtoBlob(chartPNG(cT, 1200, 480)));
  await saveFile('แผนที่ความร้อน_' + slug() + '.png', dataURLtoBlob(drawHeat(document.createElement('canvas'), true).toDataURL('image/png')));
  try { await saveFile('สนาม_นาที' + $('#pMin').value + '_' + slug() + '.png', dataURLtoBlob(await pitchPNG())); } catch (e) {}
}

// ---------- library ----------
function renderLibrary() {
  const q = $('#libQ').value.trim().toLowerCase(), g = $('#libPos').value;
  const rows = LIB.filter(r => (!q || (r[0] + ' ' + r[1]).toLowerCase().includes(q)) && (!g || GROUP[r[2]] === g));
  $('#tLib').innerHTML = '<thead><tr><th>นักเตะ</th><th>สโมสร (2025/26)</th><th>ตำแหน่ง</th><th>ระยะวิ่ง (กม./90)</th><th>ภาระงาน (ม./นาที)</th><th>จ่ายบอลสำเร็จ (%)</th><th></th></tr></thead><tbody>' +
    rows.map(r => `<tr><td><b>${esc(r[0])}</b></td><td>${esc(r[1])}</td><td>${r[2]}</td><td>${f1(r[3])}</td><td>${f1(r[3] * 1000 / 90)}</td><td>${f1(r[4])}</td><td><button class="btn small" data-lib="${esc(r[0])}">ใส่ในทีม</button></td></tr>`).join('') + '</tbody>';
  $('#libTo').innerHTML = '<option value="b">ตัวสำรอง (เพิ่มใหม่)</option>' + st.starters.map((x, i) => `<option value="s${i}">แทนตัวจริง ${x.pos}${x.name ? ' · ' + esc(x.name) : ''}</option>`).join('');
}
function renderParams() {
  $('#tParams').innerHTML = '<thead><tr><th>สัญลักษณ์</th><th>ความหมาย</th><th>ค่าที่ใช้</th><th>หน่วย</th></tr></thead><tbody>' +
    ADV.map(([k, n, d, u]) => `<tr><td>${k}</td><td>${esc(n)}<br><span class="small mut">${esc(d)}</span></td><td>${+(M ? M.p[k] : DEF_P[k]).toPrecision(6)}</td><td>${u}</td></tr>`).join('') + '</tbody>';
  $('#refs').innerHTML = [['FotMob – Premier League 2025/2026, Distance per 90', SRC_DIST], ['FotMob – Premier League 2025/2026, Accurate passes (pass success %)', SRC_PASS]].map(([t, u]) => `<li><a href="${u}">${t}</a></li>`).join('') +
    ['รายงานโครงงาน "แบบจำลองโครงข่ายลูกโซ่สี่มิติ" บทที่ 2–3 (สมการ พารามิเตอร์ และข้อจำกัด)', 'Zuwayr et al. (2025) – เวลาตอบสนองช้าลงประมาณ 18% เมื่อล้าเต็มที่ (ตามที่อ้างในรายงาน)', 'Mandorino et al. (2026) "How Many Minutes Does the Player Have in His Legs?" – ภาระงานและความเสี่ยงบาดเจ็บ (ตามที่อ้างในรายงาน)', 'Swartz (2011, 2014) – แนวคิดความแม่นยำสูงสุด P_max (ตามที่อ้างในรายงาน)', 'IFAB Laws of the Game – เปลี่ยนตัวได้ 5 คน พักครึ่ง 15 นาที'].map(x => `<li>${esc(x)}</li>`).join('');
}

function renderHome() {
  $('#homePitch').innerHTML = pitchSVG(+$('#homeMin').value, 'plan');
  const n = R.rows.filter(r => r.sub).length;
  $('#homeKpi').innerHTML = `<div><b>+${f1((R.J / R.J0 - 1) * 100)}%</b>ความแม่นยำรวม</div><div><b>${n} คน</b>เปลี่ยนตามแผน</div><div><b>${R.rows.filter(r => !r.nosub.ok).length} คน</b>เกินขีดถ้าไม่เปลี่ยน</div>`;
  $('#homeTeamName').textContent = 'ตัวอย่างสด: ' + (st.team || 'ทีมของคุณ') + ' · แผน ' + FM[st.fm].n + ' · ตัวเลขในวงคือความสด (%)';
}
function renderAll() {
  renderHome(); renderResults(); renderParams();
  $('#resPitch').innerHTML = pitchSVG(+$('#pMin').value, pMode);
  if ($('#v-results').classList.contains('on')) { drawHeat(); charts(); }
}

// ---------- events ----------
$('#sample').innerHTML = '<option value="">เลือก…</option>' + Object.entries(SAMPLES).map(([k, s]) => `<option value="${k}">${esc(s.name)}</option>`).join('');
$('#libList').innerHTML = LIB.map(r => `<option value="${esc(r[0])}">${esc(r[1] + ' · ' + r[2])}</option>`).join('');
$('#metSeg').innerHTML = Object.entries(MET).map(([k, v]) => `<button data-met="${k}" aria-pressed="${k === met}">${v[0]}</button>`).join('');

document.addEventListener('input', e => {
  const el = e.target;
  if (el.dataset.g) {
    const arr = el.dataset.g === 's' ? st.starters : st.bench, x = arr[+el.dataset.i], f = el.dataset.f;
    if (f === 'lock') x.lock = el.checked; else if (f === 'name') x.name = el.value; else if (f === 'pos') x.pos = el.value; else x[f] = el.value === '' ? '' : +el.value;
    if (f === 'name') { const r = libMap.get(el.value.trim().toLowerCase()); if (r) { x.name = r[0]; x.km = r[3]; x.pass = r[4]; if (el.dataset.g === 'b') x.pos = r[2]; renderTeam(); toast('เติมข้อมูล ' + r[0] + ' จากคลังแล้ว'); } }
    if (f === 'pos') renderTeam();
    st.src = ''; validate(); later(); return;
  }
  if (el.dataset.adv) { st.adv[el.dataset.adv] = el.value; later(); return; }
  if (el.id === 'teamName') { st.team = el.value; later(); return; }
  if (el.id === 'homeMin') { $('#homeMinV').textContent = el.value; $('#homePitch').innerHTML = pitchSVG(+el.value, 'plan'); return; }
  if (el.id === 'pMin') { $('#pMinV').textContent = el.value; $('#resPitch').innerHTML = pitchSVG(+el.value, pMode); return; }
  if (el.id === 'libQ') { renderLibrary(); return; }
  if (['sStyle', 'sNsub', 'sRule', 'sTmin', 'sTmax', 'sHt'].includes(el.id)) {
    st.set = {style: $('#sStyle').value, nSub: +$('#sNsub').value, rule: $('#sRule').value, tMin: +$('#sTmin').value || 45, tMax: +$('#sTmax').value || 85, ht: $('#sHt').value === '1'};
    $('#styleNote').textContent = STYLE_NOTE[st.set.style]; later();
  }
});
document.addEventListener('change', e => {
  const el = e.target;
  if (el.id === 'sample' && el.value) { const keepAdv = st.adv; st = sampleState(el.value); st.adv = keepAdv; renderTeam(); renderSetup(); renderLibrary(); later(); toast('โหลดทีมตัวอย่างแล้ว'); el.value = ''; }
  if (el.id === 'libPos') renderLibrary();
  if (el.id === 'selP') { playerNote(); charts(); }
  if (el.id === 'fTeam' && el.files[0]) { const f = el.files[0]; f.text().then(txt => { try { importTeam(txt, f.name); } catch (err) { toast('อ่านไฟล์ไม่สำเร็จ: ' + err.message); } el.value = ''; }); }
});
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.fm) { st.fm = b.dataset.fm; st.starters.forEach((x, i) => x.pos = FM[st.fm].s[i][0]); renderSetup(); renderTeam(); renderLibrary(); later(); }
  else if (b.dataset.del !== undefined) { st.bench.splice(+b.dataset.del, 1); renderTeam(); later(); }
  else if (b.dataset.met) { met = b.dataset.met; document.querySelectorAll('#metSeg button').forEach(x => x.setAttribute('aria-pressed', x === b)); charts(); }
  else if (b.dataset.lib) { const r = libMap.get(b.dataset.lib.toLowerCase()), to = $('#libTo').value;
    if (to === 'b') { if (st.bench.length >= 7) { toast('ตัวสำรองเต็ม 7 คนแล้ว'); return; } st.bench.push(fromLib(r[0], r[2])); toast(r[0] + ' เข้าเป็นตัวสำรองแล้ว'); }
    else { const i = +to.slice(1), pos = st.starters[i].pos; st.starters[i] = fromLib(r[0], pos); toast(r[0] + ' เป็นตัวจริงตำแหน่ง ' + pos + ' แล้ว'); }
    st.src = ''; renderTeam(); renderLibrary(); later(); }
  else if (b.dataset.png) { const ch = b.dataset.png === 'cTeam' ? cT : cP; if (ch) saveFile((b.dataset.png === 'cTeam' ? 'กราฟทีม_' : 'กราฟรายคน_') + slug() + '.png', dataURLtoBlob(chartPNG(ch, 1200, 480))); }
  else if (b.id === 'bAddBench') { st.bench.push(blank('CM')); renderTeam(); later(); }
  else if (b.id === 'bClear') { st = {team: '', fm: st.fm, starters: FM[st.fm].s.map(s => blank(s[0])), bench: [], set: st.set, adv: st.adv, src: ''}; renderTeam(); renderLibrary(); later(); toast('ล้างทีมแล้ว ช่องว่างจะใช้ค่ามาตรฐานจนกว่าจะกรอก'); }
  else if (b.id === 'bFill') { [...st.starters, ...st.bench].forEach(x => { const t = typical(x.pos); if (x.km === '') x.km = t.km; if (x.pass === '') x.pass = t.pass; }); renderTeam(); later(); }
  else if (b.id === 'bSaveTeam' || b.id === 'dTeam') saveFile('ทีม_' + slug() + '.json', teamJSON(), 'application/json');
  else if (b.id === 'bTemplate') saveFile('แบบฟอร์มทีม.csv', '﻿role,name,pos,km_per90,pass_pct,fresh_pct,lock\n' + FM[st.fm].s.map(s => `starter,,${s[0]},,,100,0`).join('\n') + '\nbench,,CB,,,100,0\nbench,,CM,,,100,0\nbench,,ST,,,100,0\n', 'text/csv');
  else if (b.id === 'bAdvReset') { st.adv = {}; renderSetup(); later(); }
  else if (b.id === 'pModePlan' || b.id === 'pModeNo') { pMode = b.id === 'pModeNo' ? 'no' : 'plan'; $('#pModePlan').setAttribute('aria-pressed', pMode === 'plan'); $('#pModeNo').setAttribute('aria-pressed', pMode === 'no'); $('#resPitch').innerHTML = pitchSVG(+$('#pMin').value, pMode); }
  else if (b.id === 'hPlan' || b.id === 'hNo') { hMode = b.id === 'hNo' ? 'no' : 'plan'; $('#hPlan').setAttribute('aria-pressed', hMode === 'plan'); $('#hNo').setAttribute('aria-pressed', hMode === 'no'); drawHeat(); }
  else if (b.id === 'bPlay') play();
  else if (b.id === 'dXlsx') xlsx(); else if (b.id === 'dReport') report(); else if (b.id === 'dPngAll') pngAll();
  else if (b.id === 'bHeatPng') saveFile('แผนที่ความร้อน_' + slug() + '.png', dataURLtoBlob(drawHeat(document.createElement('canvas'), true).toDataURL('image/png')));
});
let playing = null;
function play() {
  if (playing) { clearInterval(playing); playing = null; $('#bPlay').textContent = 'เล่นภาพ'; return; }
  const s = $('#pMin'); if (+s.value >= 90) s.value = 1; $('#bPlay').textContent = 'หยุด';
  playing = setInterval(() => { s.value = +s.value + 1; $('#pMinV').textContent = s.value; $('#resPitch').innerHTML = pitchSVG(+s.value, pMode); if (+s.value >= 90) play(); }, 180);
}
function importTeam(txt, name) {
  if (/\.csv$/i.test(name)) {
    const lines = txt.replace(/^﻿/, '').trim().split(/\r?\n/).slice(1).map(l => l.split(',').map(x => x.trim()));
    const S = lines.filter(l => l[0] === 'starter'), B = lines.filter(l => l[0] === 'bench').slice(0, 7);
    if (S.length !== 11) throw new Error('ต้องมีตัวจริง 11 แถว (พบ ' + S.length + ')');
    const mk = (l, pos) => ({name: l[1] || '', pos: pos || (POSL.includes(l[2]) ? l[2] : 'CM'), km: l[3] === '' ? '' : +l[3], pass: l[4] === '' ? '' : +l[4], fresh: l[5] === '' || l[5] === undefined ? 100 : +l[5], lock: l[6] === '1' || /true|yes/i.test(l[6] || '')});
    st.starters = S.map((l, i) => mk(l, FM[st.fm].s[i][0])); st.bench = B.map(l => mk(l)); st.src = '';
  } else {
    const o = JSON.parse(txt); if (!o.starters || o.starters.length !== 11) throw new Error('ไฟล์ไม่มีตัวจริง 11 คน');
    st = {team: o.team || '', fm: FM[o.fm] ? o.fm : '433', starters: o.starters, bench: (o.bench || []).slice(0, 7), set: {...st.set, ...(o.set || {})}, adv: o.adv || {}, src: ''};
  }
  cleanState(st);
  renderTeam(); renderSetup(); renderLibrary(); later(); toast('เปิดไฟล์ทีมแล้ว');
}
window.addEventListener('hashchange', route);
const ro = new ResizeObserver(() => { if (R && $('#v-results').classList.contains('on')) drawHeat(); });
ro.observe(document.body);

renderTeam(); renderSetup(); renderLibrary(); compute(); route();
}

import sys
h=open('page.html').read().replace('/*MODEL*/',open('model.js').read().replace("if (typeof module !== 'undefined') module.exports = {DEF_P, GROUP, intensity, sim, hungarian, plan, T};",'')).replace('/*APP*/',open('app.js').read())
open('index.html','w').write(h)
# test copy with local libs
t=h.replace('https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.js','chart.umd.js').replace('https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js','xlsx.full.min.js')
open('test.html','w').write(t)
print(len(h))

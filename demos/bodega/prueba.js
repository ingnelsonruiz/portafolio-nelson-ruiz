// node demos/bodega/prueba.js
require('./datos.js'); require('./calculos.js'); const D = DATOS, C = CALC; let ok = 0; const t = (n, c) => { if (!c) throw Error('FALLA: ' + n); ok++; };
D.ARTS.forEach(a => { t('kárdex cuadra ' + a.n, a.ini + C.sum(a.ent) - C.sum(a.ate) === a.st); t('sin negativos', a.hist.every(x => x >= 0)); t('atendido<=pedido', a.ate.every((x, i) => x <= a.ped[i])); });
D.ARTS.forEach(a => { const s = C.sum(D.MOVS.filter(m => m.a === a.i && m.t === 'S').map(m => m.q)); t('salidas = movimientos ' + a.n, s === C.sum(a.ate)); });
for (const sem of [13, 26, 52]) for (const zona of ['', ...D.ZONAS]) { const r = C.resumen(D, { sem, zona, cat: '', servicio: 95, demora: 0 }); t('obras = consumo', Math.abs(C.sum(r.obras.map(o => o.v)) - r.act.cons) < 1); t('pareto 100', Math.abs(r.P.at(-1).ac - 100) < 1e-6); t('cobertura suma', C.sum(r.cob.map(c => c.l.length)) === r.A.length); t('ultimo valor', r.serie.at(-1).v === r.valor); t('flujo = consumo', Math.abs(C.sum(r.flujo.map(x => x.s)) - r.act.cons) < 1); }
D.MAQ.forEach(m => t('200 h', m.mes.every(x => x.t + x.r + x.l === 200 && x.l >= 0)));
D.MAQ.forEach(m => { const k = C.kit(D, m); t('kit ' + m.n, k.l.every(x => x.a && x.falta === Math.max(0, x.q - x.a.st))); t('estado y obra ' + m.n, (m.est === 'alquilado') === !!m.obra); });
t('causas = taller', C.sum(D.PAROS.map(p => p[1])) === C.maquinaria(D, 12).taller);
const r = C.resumen(D, { sem: 52, zona: '', cat: '', servicio: 95, demora: 0 }), m = C.maquinaria(D, 3);
console.log(ok, 'pruebas OK', { valor: r.valor, rot: r.act.rot.toFixed(2), cob: r.cobertura.toFixed(0), serv: r.act.serv.toFixed(1), exact: r.exact.toFixed(0), compras: r.compras.length, totalCompra: C.sum(r.compras.map(x => x.vPedir)), quieto: r.quieto, A: r.P.filter(p => p.cl === 'A').length, disp: m.disp.toFixed(1), uso: m.uso.toFixed(1), dist: r.cob.map(c => c.l.length), agot: r.R.filter(x => x.estado === 'agotado').length, tarde: r.compras.filter(x => x.tarde).length });

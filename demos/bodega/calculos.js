// Reglas puras: reciben los datos y el filtro, y devuelven cifras. Sin pantalla.
(function (g) {
  const sum = a => a.reduce((x, y) => x + y, 0), media = a => a.length ? sum(a) / a.length : 0;
  const desv = a => { const m = media(a); return Math.sqrt(media(a.map(x => (x - m) ** 2))); };
  const Z = { 90: 1.28, 95: 1.65, 98: 2.05 };
  function articulo(a, servicio = 95, demora = 0) {
    const u = a.ped.slice(-12), d = media(u), lt = a.lt * (1 + demora / 100) / 7, seg = Z[servicio] * desv(u) * Math.sqrt(lt), punto = Math.ceil(d * lt + seg), cob = d ? a.st / (d / 7) : a.st ? Infinity : 0;
    const estado = a.st <= 0 ? 'agotado' : a.st <= punto ? 'reponer' : cob > 180 ? 'sobrante' : 'suficiente';
    const pedir = a.st <= punto && d ? Math.max(1, Math.ceil(d * (lt + 4) + seg - a.st)) : 0;
    const exceso = cob > 180 ? Math.max(0, a.st - Math.ceil(d * 26)) : 0;
    return { a, d, seg: Math.ceil(seg), punto, cob, estado, pedir, vPedir: pedir * a.costo, exceso, vExceso: exceso * a.costo, tarde: a.st > 0 && cob < a.lt * (1 + demora / 100) };
  }
  const filtra = (D, f) => D.ARTS.filter(a => (!f.zona || a.zona === f.zona) && (!f.cat || a.cat === f.cat));
  function corte(A, x, y) {
    const cons = sum(A.map(a => sum(a.ate.slice(x, y)) * a.costo)), val = i => sum(A.map(a => a.hist[i] * a.costo)), sem = y - x;
    const prom = media(Array.from({ length: sem }, (_, k) => val(x + k))), ped = sum(A.map(a => sum(a.ped.slice(x, y)))), ate = sum(A.map(a => sum(a.ate.slice(x, y))));
    return { cons, prom, fin: val(y - 1), rot: prom ? cons / prom * 52 / sem : 0, serv: ped ? ate / ped * 100 : 100 };
  }
  function resumen(D, f) {
    const A = filtra(D, f), n = f.sem, y = D.SEM, x = y - n, act = corte(A, x, y), ant = x - n >= 0 ? corte(A, x - n, x) : null, R = A.map(a => articulo(a, f.servicio, f.demora));
    const valor = sum(A.map(a => a.st * a.costo)), diario = act.cons / (n * 7);
    const serie = Array.from({ length: n }, (_, k) => ({ f: D.fechaSem(x + k), v: sum(A.map(a => a.hist[x + k] * a.costo)) }));
    const bl = n / 13, flujo = []; for (let k = y; k - bl >= x; k -= bl) flujo.unshift({ f: D.fechaSem(k - 1), e: sum(A.map(a => sum(a.ent.slice(k - bl, k)) * a.costo)), s: sum(A.map(a => sum(a.ate.slice(k - bl, k)) * a.costo)) });
    const P = A.map(a => ({ a, v: sum(a.ate.slice(x, y)) * a.costo })).sort((p, q) => q.v - p.v), tot = sum(P.map(p => p.v)); let ac = 0; P.forEach(p => { p.cl = ac < .8 * tot ? 'A' : ac < .95 * tot ? 'B' : 'C'; ac += p.v; p.ac = tot ? ac / tot * 100 : 0; });
    const ids = new Set(A.map(a => a.i)), obras = D.OBRAS.map(o => ({ n: o, v: 0 })); D.MOVS.forEach(m => { if (m.t === 'S' && m.w >= x && ids.has(m.a)) { const o = obras.find(z => z.n === m.r); if (o) o.v += m.q * D.ARTS[m.a].costo; } }); obras.sort((p, q) => q.v - p.v);
    const cortes = [[0, 7], [7, 15], [15, 30], [30, 90], [90, 180], [180, Infinity]], cob = cortes.map(([p, q], k) => ({ n: ['0 a 7', '8 a 15', '16 a 30', '31 a 90', '91 a 180', 'Más de 180'][k], l: R.filter(r => k ? r.cob > p && r.cob <= q : r.cob <= q) }));
    const calor = D.CATS.filter(c => A.some(a => a.cat === c)).map(c => ({ c, v: flujo.map((_, k) => { const h = y - (flujo.length - 1 - k) * bl, L = A.filter(a => a.cat === c); return { ped: sum(L.map(a => sum(a.ped.slice(h - bl, h)))), no: sum(L.map(a => sum(a.ped.slice(h - bl, h)) - sum(a.ate.slice(h - bl, h)))) }; }) }));
    return { A, R, act, ant, valor, diario, cobertura: diario ? valor / diario : 0, exact: A.length ? A.filter(a => !a.dif).length / A.length * 100 : 0, serie, flujo, P, tot, obras, cob, calor, compras: R.filter(r => r.pedir).sort((p, q) => p.cob - q.cob), quieto: sum(R.map(r => r.vExceso)), sobrantes: R.filter(r => r.vExceso).sort((p, q) => q.vExceso - p.vExceso) };
  }
  function maquinaria(D, meses) {
    const M = D.MAQ.map(m => { const u = m.mes.slice(-meses), t = sum(u.map(x => x.t)), r = sum(u.map(x => x.r)), l = sum(u.map(x => x.l)); return { ...m, t, r, l, disp: (t + l) / (t + r + l) * 100, uso: t / (t + l) * 100, falta: m.prox - m.hm, dias: (m.prox - m.hm) / Math.max(1, sum(m.mes.slice(-3).map(x => x.t)) / 91) }; });
    const T = sum(M.map(m => m.t)), R = sum(M.map(m => m.r)), L = sum(M.map(m => m.l)); return { M, disp: (T + L) / (T + R + L) * 100, uso: T / (T + L) * 100, horas: T, taller: R };
  }
  // Repuestos del próximo mantenimiento contra la existencia de la bodega
  const kit = (D, m) => { const l = m.kit.map(([i, q]) => ({ a: D.ARTS[i], q, falta: Math.max(0, q - D.ARTS[i].st) })); return { l, faltan: l.filter(x => x.falta), costo: sum(l.map(x => x.q * x.a.costo)) }; };
  g.CALC = { kit, sum, media, desv, articulo, resumen, maquinaria };
})(typeof window === 'undefined' ? globalThis : window);

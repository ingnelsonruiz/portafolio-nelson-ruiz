// Datos SIMULADOS de 52 semanas. La semilla fija hace que siempre salgan iguales.
(function (g) {
  let s = 2015;
  const azar = () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const poisson = m => { if (m > 40) return Math.max(0, Math.round(m + Math.sqrt(m) * (azar() + azar() + azar() + azar() - 2) * 1.7)); let L = Math.exp(-m), k = 0, p = 1; do { k++; p *= azar(); } while (p > L); return k - 1; };
  const SEM = 52, HOY = new Date(2026, 11, 26);
  const fechaSem = i => new Date(2026, 11, 26 - (SEM - 1 - i) * 7);
  const ZONAS = ['Bodega central', 'Taller', 'Patio de obra'];
  const OBRAS = ['Vía Norte', 'Puente La Vega', 'Urbanismo El Prado', 'Taller propio'];
  // nombre, categoría, demanda semanal, costo, demora del proveedor en días, factor del mínimo, proveedor
  const base = [
    ['Filtro de aceite', 'Repuestos', 7, 42000, 8, 1.3, 'Repuestos del Oriente'], ['Filtro de aire', 'Repuestos', 4, 96000, 10, .7, 'Repuestos del Oriente'],
    ['Filtro de combustible', 'Repuestos', 5, 58000, 8, 1.2, 'Repuestos del Oriente'], ['Correa de transmisión', 'Repuestos', 1.6, 128000, 14, .6, 'Repuestos del Oriente'],
    ['Manguera hidráulica (m)', 'Repuestos', 11, 54000, 12, 1.3, 'Hidráulicos JR'], ['Bomba hidráulica', 'Repuestos', .25, 3850000, 30, 1.5, 'Hidráulicos JR'],
    ['Dientes de cucharón', 'Repuestos', 9, 86000, 15, .75, 'Partes Pesadas'], ['Batería 12 V', 'Repuestos', .8, 540000, 9, 1.4, 'Energía Total'],
    ['Llanta 14.00-24', 'Repuestos', .45, 2950000, 21, 1.2, 'Partes Pesadas'], ['Rodamiento de rueda', 'Repuestos', 1.1, 310000, 14, 1.2, 'Partes Pesadas'],
    ['Zapata de freno', 'Repuestos', .06, 420000, 20, 9, 'Partes Pesadas'], ['Kit de sellos', 'Repuestos', 1.3, 245000, 16, .8, 'Hidráulicos JR'],
    ['Aceite de motor (gal)', 'Lubricantes', 16, 98000, 7, 1.2, 'Lubricantes Santander'], ['Aceite hidráulico (gal)', 'Lubricantes', 14, 118000, 7, .8, 'Lubricantes Santander'],
    ['Grasa multiuso (kg)', 'Lubricantes', 9, 36000, 7, 1.3, 'Lubricantes Santander'], ['Refrigerante (gal)', 'Lubricantes', 5, 64000, 7, 1.3, 'Lubricantes Santander'],
    ['Aceite de transmisión (gal)', 'Lubricantes', 3, 132000, 9, 1.2, 'Lubricantes Santander'], ['Desengrasante (gal)', 'Lubricantes', 4, 28000, 7, 1.4, 'Lubricantes Santander'],
    ['Disco de corte 14"', 'Herramientas', 8, 74000, 6, .75, 'Ferretería Industrial'], ['Broca para concreto', 'Herramientas', 6, 39000, 6, 1.3, 'Ferretería Industrial'],
    ['Pala redonda', 'Herramientas', 1.5, 46000, 6, 1.4, 'Ferretería Industrial'], ['Carretilla', 'Herramientas', .5, 285000, 8, 1.3, 'Ferretería Industrial'],
    ['Taladro percutor', 'Herramientas', .05, 890000, 12, 8, 'Ferretería Industrial'], ['Llave de impacto', 'Herramientas', .04, 1250000, 15, 8, 'Ferretería Industrial'],
    ['Casco de seguridad', 'Protección personal', 4, 39000, 5, 1.3, 'Seguridad Total'], ['Guantes de carnaza (par)', 'Protección personal', 18, 17500, 5, .75, 'Seguridad Total'],
    ['Botas de seguridad (par)', 'Protección personal', 3, 145000, 8, 1.2, 'Seguridad Total'], ['Gafas de seguridad', 'Protección personal', 9, 12500, 5, 1.4, 'Seguridad Total'],
    ['Arnés de cuerpo completo', 'Protección personal', .3, 320000, 10, 1.6, 'Seguridad Total'], ['Protector auditivo', 'Protección personal', 10, 8500, 5, 1.4, 'Seguridad Total'],
    ['Cemento gris (bulto)', 'Materiales', 62, 34500, 3, 1.1, 'Materiales La Meseta'], ['Varilla 1/2" (unidad)', 'Materiales', 48, 39800, 5, .85, 'Materiales La Meseta'],
    ['Alambre negro (kg)', 'Materiales', 22, 8900, 4, 1.3, 'Materiales La Meseta'], ['Malla electrosoldada', 'Materiales', 7, 168000, 6, 1.2, 'Materiales La Meseta'],
    ['Formaleta metálica', 'Materiales', .07, 410000, 15, 14, 'Materiales La Meseta'], ['Aditivo para concreto (gal)', 'Materiales', 6, 92000, 6, 1.2, 'Materiales La Meseta']];
  const ARTS = [], MOVS = [];
  base.forEach((b, i) => {
    const [n, cat, d, c, lt, f, prov] = b, est = 'ABCDEF'[i / 6 | 0], a = { i, cod: ['REP', 'LUB', 'HER', 'EPP', 'MAT'][['Repuestos', 'Lubricantes', 'Herramientas', 'Protección personal', 'Materiales'].indexOf(cat)] + '-' + String(i + 1).padStart(2, '0'), n, cat, costo: c, lt, prov, zona: ZONAS[i / 12 | 0], est, hueco: i % 6, ubic: `${est}-0${i % 6 + 1}`, min: Math.max(1, Math.round(d * (lt / 7 + 1) * f)), ped: [], ate: [], ent: [], hist: [] };
    const lote = Math.max(2, Math.round(d * 5)); let st = Math.round(a.min + lote * .7); const camino = [];
    if (d < .1) st = Math.round(6 + azar() * 8);
    a.ini = st;
    for (let w = 0; w < SEM; w++) {
      let e = 0; for (let k = camino.length - 1; k >= 0; k--) if (camino[k][0] <= w) { e += camino[k][1]; camino.splice(k, 1); }
      st += e; if (e) MOVS.push({ w, a: i, t: 'E', q: e, r: prov });
      const temp = 1 + .22 * Math.sin((w - 10) / 52 * 2 * Math.PI) + (w > 38 ? .16 : 0), p = poisson(d * temp), q = Math.min(p, st);
      st -= q; let resto = q; const r = azar(), unica = r < .36 ? 0 : r < .63 ? 1 : r < .84 ? 2 : 3;
      OBRAS.forEach((o, k) => { const x = q < 6 ? (k === unica ? q : 0) : k == 3 ? resto : Math.min(resto, Math.round(q * [.38, .27, .21][k])); if (x) MOVS.push({ w, a: i, t: 'S', q: x, r: o }); resto -= x; });
      a.ped.push(p); a.ate.push(q); a.ent.push(e); a.hist.push(st);
      if (d >= .1 && st + camino.reduce((z, k) => z + k[1], 0) <= a.min) camino.push([w + Math.max(1, Math.round(lt / 7 * (.8 + azar() * .9))), lote]);
    }
    a.st = st; a.dif = azar() < .14 ? Math.min(st, 1 + (azar() * 3 | 0)) * (azar() < .75 ? -1 : 1) : 0; if (st + a.dif < 0) a.dif = 0;
    ARTS.push(a);
  });
  const maq = [['Retroexcavadora 01', 'Vía Norte', 172, 9, 8420, 8500], ['Retroexcavadora 02', 'Urbanismo El Prado', 151, 22, 11260, 11250], ['Excavadora de orugas', 'Vía Norte', 168, 12, 6905, 7000], ['Vibrocompactador 10 t', 'Vía Norte', 140, 8, 4310, 4500], ['Motoniveladora', 'Vía Norte', 96, 41, 9780, 9750], ['Minicargador 01', 'Urbanismo El Prado', 133, 10, 3890, 4000], ['Minicargador 02', 'Puente La Vega', 88, 14, 5120, 5250], ['Volqueta doble troque', 'Puente La Vega', 176, 15, 12470, 12500], ['Mezcladora autocargante', 'Puente La Vega', 118, 11, 2760, 3000], ['Planta eléctrica 30 kVA', 'Puente La Vega', 104, 5, 6440, 6500], ['Torre de iluminación', 'Vía Norte', 62, 3, 1980, 2250], ['Cortadora de concreto', 'Taller propio', 37, 28, 1490, 1500]];
  const MAQ = maq.map(m => ({ n: m[0], obra: m[1], hm: m[4], prox: m[5], mes: Array.from({ length: 12 }, (_, k) => { const f = .85 + azar() * .3 + (k > 8 ? .04 : -.04), t = Math.min(192, Math.round(m[2] * f)), r = Math.min(200 - t, Math.round(m[3] * (.5 + azar()))); return { t, r, l: 200 - t - r }; }) }));
  const totalTaller = MAQ.reduce((z, m) => z + m.mes.reduce((x, y) => x + y.r, 0), 0), PAROS = [['Falta de repuesto', .35], ['Mantenimiento preventivo', .27], ['Falla hidráulica', .19], ['Llantas', .11], ['Falla eléctrica', .08]].map(p => [p[0], Math.round(p[1] * totalTaller)]); PAROS[4][1] += totalTaller - PAROS.reduce((z, p) => z + p[1], 0);
  g.DATOS = { SEM, HOY, fechaSem, ZONAS, OBRAS, CATS: ['Repuestos', 'Lubricantes', 'Herramientas', 'Protección personal', 'Materiales'], ARTS, MOVS, MAQ, PAROS };
})(typeof window === 'undefined' ? globalThis : window);

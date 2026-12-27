// Gráficos SVG propios. Cada uno trae ayuda al pasar el cursor y una tabla equivalente.
(function (g) {
  const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pe = v => (v < 0 ? '-$ ' : '$ ') + Math.abs(Math.round(v)).toLocaleString('es-CO'), nu = (v, d = 0) => v.toLocaleString('es-CO', { maximumFractionDigits: d, minimumFractionDigits: d });
  const mm = v => nu(v / 1e6, v < 1e7 && v % 1e6 ? 1 : 0), fe = f => f.toLocaleDateString('es-CO', { day: 'numeric', month: 'short', year: 'numeric' }), fc = f => f.toLocaleDateString('es-CO', { day: 'numeric', month: 'short' }).replace(' de ', ' ');
  const tip = document.createElement('div'); tip.id = 'tip'; tip.hidden = true; document.body.append(tip);
  const mover = e => { const w = tip.offsetWidth, h = tip.offsetHeight; tip.style.left = Math.max(8, Math.min(innerWidth - w - 8, e.clientX + 16)) + 'px'; tip.style.top = Math.max(8, e.clientY - h - 14 < 8 ? e.clientY + 18 : e.clientY - h - 14) + 'px'; };
  document.addEventListener('pointermove', e => { const m = e.target.closest?.('[data-t]'); if (!m) return void (tip.hidden = true); tip.innerHTML = m.dataset.t; tip.hidden = false; mover(e); });
  document.addEventListener('focusin', e => { const m = e.target.closest?.('[data-t]'); if (!m) return void (tip.hidden = true); tip.innerHTML = m.dataset.t; tip.hidden = false; const b = m.getBoundingClientRect(); mover({ clientX: b.x + b.width / 2, clientY: b.y }); });
  const T = (...l) => esc(l.map((x, i) => i ? esc(x) + '<br>' : `<b>${esc(x)}</b><br>`).join(''));
  const paso = m => { if (m <= 0) return 1; const p = 10 ** Math.floor(Math.log10(m / 4)), r = m / 4 / p; return (r <= 1 ? 1 : r <= 2 ? 2 : r <= 5 ? 5 : 10) * p; };
  const svg = (w, h, c, t) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(t)}">${c}</svg>`;
  function ejeY(w, h, max, iz, ar, ab, f) { const p = paso(max), tope = Math.ceil(max / p) * p, y = v => h - ab - v / tope * (h - ab - ar); let c = ''; for (let v = 0; v <= tope + 1e-9; v += p) c += `<line class="rej" x1="${iz}" x2="${w - 8}" y1="${y(v)}" y2="${y(v)}"/><text x="${iz - 7}" y="${y(v) + 4}" text-anchor="end">${f(v)}</text>`; return { c, y }; }
  function area(w, S, titulo) {
    const h = 250, iz = 46, ar = 26, ab = 28, { c, y } = ejeY(w, h, Math.max(...S.map(s => s.v)) * 1.05, iz, ar, ab, mm), x = i => iz + i * (w - iz - 14) / (S.length - 1); let o = c;
    const L = S.map((s, i) => `${x(i).toFixed(1)},${y(s.v).toFixed(1)}`).join('L'); o += `<defs><linearGradient id="gr" x2="0" y2="1"><stop stop-color="#3a3f46" stop-opacity=".34"/><stop offset="1" stop-color="#3a3f46" stop-opacity=".03"/></linearGradient></defs><path d="M${L}L${x(S.length - 1)},${y(0)}L${iz},${y(0)}Z" fill="url(#gr)"/><path d="M${L}" class="lin"/>`;
    const n = w < 480 ? 3 : 6; for (let k = 0; k < n; k++) { const i = Math.round(k * (S.length - 1) / (n - 1)); o += `<text x="${x(i)}" y="${h - 8}" text-anchor="${k ? k === n - 1 ? 'end' : 'middle' : 'start'}">${fc(S[i].f)}</text>`; }
    const im = S.reduce((m, s, i) => s.v > S[m].v ? i : m, 0); [[im, 'Máximo'], [S.length - 1, 'Hoy']].forEach(([i, t], k) => { if (k || S.length - 1 - i > S.length * .16) o += `<circle cx="${x(i)}" cy="${y(S[i].v)}" r="5" fill="#3a3f46" stroke="#fff" stroke-width="2"/><text class="et" x="${Math.min(w - 10, Math.max(iz + 4, x(i)))}" y="${y(S[i].v) - 11}" text-anchor="${x(i) > w - 120 ? 'end' : x(i) < iz + 70 ? 'start' : 'middle'}">${t}: ${mm(S[i].v)}</text>`; });
    const b = (w - iz - 14) / (S.length - 1); S.forEach((s, i) => o += `<g class="zona" data-t="${T(pe(s.v), 'Semana del ' + fe(s.f))}"><rect x="${x(i) - b / 2}" y="${ar}" width="${b}" height="${h - ar - ab}" fill="transparent"/><line x1="${x(i)}" x2="${x(i)}" y1="${ar}" y2="${h - ab}"/><circle cx="${x(i)}" cy="${y(s.v)}" r="5"/></g>`);
    return svg(w, h, o, titulo);
  }
  function dobles(w, F, titulo) {
    const h = 350, iz = 46, ar = 14, ab = 28, { c, y } = ejeY(w, h, Math.max(...F.flatMap(f => [f.e, f.s])), iz, ar, ab, mm), p = (w - iz - 8) / F.length, b = Math.min(18, p / 2 - 3); let o = c;
    const barra = (x, v, k) => { const H = y(0) - y(v), r = Math.min(4, H, b / 2); return `<path d="M${x},${y(0)}v${-(H - r)}q0,${-r} ${r},${-r}h${b - 2 * r}q${r},0 ${r},${r}v${H - r}z" fill="${k}"/>`; };
    F.forEach((f, i) => { const cx = iz + p * (i + .5); o += `<g class="marca" tabindex="0" data-t="${T('Corte al ' + fe(f.f), 'Entradas: ' + pe(f.e), 'Salidas: ' + pe(f.s), 'Diferencia: ' + pe(f.e - f.s))}"><rect x="${cx - p / 2}" y="${ar}" width="${p}" height="${h - ar - ab}" fill="transparent"/>${barra(cx - b - 1, f.e, '#3a3f46')}${barra(cx + 1, f.s, '#f2b705')}</g>`; if (i % (w < 480 ? 4 : 2) === 0) o += `<text x="${cx}" y="${h - 8}" text-anchor="middle">${fc(f.f)}</text>`; });
    return svg(w, h, o, titulo);
  }
  // l: [{n, v, et, t, c, id, on}]
  function barras(w, l, titulo, { alto = 32, iz } = {}) {
    iz = iz || Math.min(178, w * .38); const de = Math.min(118, w * .3), max = Math.max(...l.map(x => x.v), 1), h = l.length * alto + 4; let o = '';
    l.forEach((x, i) => { const y = i * alto + 3, W = Math.max(x.v > 0 ? 3 : 0, x.v / max * (w - iz - de - 6)), r = Math.min(4, W / 2), a = alto - 11, mx = Math.floor(iz / 7.1), n = x.n.length > mx ? x.n.slice(0, mx - 1) + '…' : x.n; o += `<g class="marca${x.id != null ? ' pulsa' : ''}" tabindex="0" ${x.id != null ? `role="button" data-id="${esc(x.id)}"` : ''} data-t="${x.t}" ${x.op ? `opacity="${x.op}"` : ''}><rect x="0" y="${y - 3}" width="${w}" height="${alto}" fill="transparent"/><text class="nom" x="${iz - 9}" y="${y + a / 2 + 5}" text-anchor="end">${esc(n)}</text><path d="M${iz},${y}h${W - r}q${r},0 ${r},${r}v${a - 2 * r}q0,${r} ${-r},${r}h${-(W - r)}z" fill="${x.c || '#3a3f46'}"/><text class="val" x="${iz + W + 7}" y="${y + a / 2 + 5}">${esc(x.et)}</text></g>`; });
    return svg(w, h, o, titulo);
  }
  function apiladas(w, l, S, titulo) {
    const iz = Math.min(176, w * .36), al = 31, h = l.length * al + 4; let o = '';
    l.forEach((x, i) => { const y = i * al + 3, tot = x.v.reduce((a, b) => a + b, 0); let px = iz; o += `<g class="marca" tabindex="0" data-t="${T(x.n, ...S.map((s, k) => `${s.n}: ${nu(x.v[k])} h (${nu(x.v[k] / tot * 100)} %)`))}"><rect x="0" y="${y - 3}" width="${w}" height="${al}" fill="transparent"/><text class="nom" x="${iz - 9}" y="${y + 15}" text-anchor="end">${esc(w < 480 && x.n.length > 17 ? x.n.slice(0, 16) + '…' : x.n)}</text>`; x.v.forEach((v, k) => { const W = v / tot * (w - iz - 6); o += `<rect x="${px}" y="${y}" width="${Math.max(0, W - 2)}" height="20" rx="2" fill="${S[k].c}"/>`; if (W > 40) o += `<text class="den" x="${px + W / 2}" y="${y + 15}" text-anchor="middle" fill="${S[k].tx}">${nu(v / tot * 100)} %</text>`; px += W; }); o += '</g>'; });
    return svg(w, h, o, titulo);
  }
  function columnas(w, l, titulo) {
    const h = 210, iz = 36, ar = 22, ab = 26, { c, y } = ejeY(w, h, Math.max(...l.map(x => x.v)), iz, ar, ab, v => nu(v)), p = (w - iz - 8) / l.length, b = Math.min(26, p - 6), mx = Math.max(...l.map(x => x.v)); let o = c;
    l.forEach((x, i) => { const X = iz + p * (i + .5) - b / 2, H = y(0) - y(x.v); o += `<g class="marca" tabindex="0" data-t="${x.t}"><rect x="${iz + p * i}" y="${ar}" width="${p}" height="${h - ar - ab}" fill="transparent"/><path d="M${X},${y(0)}v${-(H - 4)}q0,-4 4,-4h${b - 8}q4,0 4,4v${H - 4}z" fill="${x.v === mx ? '#f2b705' : '#3a3f46'}"/>${x.v === mx ? `<text class="val" x="${X + b / 2}" y="${y(x.v) - 6}" text-anchor="middle">${nu(x.v)}</text>` : ''}</g>`; if (w > 420 || i % 2 === 0) o += `<text x="${X + b / 2}" y="${h - 7}" text-anchor="middle">${x.n}</text>`; });
    return svg(w, h, o, titulo);
  }
  function calor(w, K, F, titulo) {
    const iz = Math.min(140, w * .3), al = 34, cw = (w - iz) / F.length, h = K.length * al + 26, max = Math.max(...K.flatMap(k => k.v.map(v => v.no)), 1), ra = ['#f2f3f5', '#ffe9a6', '#ffcf3d', '#e0a100', '#94680a', '#3d2a00']; let o = '';
    K.forEach((k, i) => { o += `<text class="nom" x="${iz - 9}" y="${i * al + 21}" text-anchor="end">${esc(iz < 130 && k.c.length > 14 ? k.c.slice(0, 13) + '…' : k.c)}</text>`; k.v.forEach((v, j) => { const q = v.no ? Math.max(1, Math.ceil(v.no / max * 5)) : 0; o += `<g class="marca" tabindex="0" data-t="${T(k.c, 'Corte al ' + fe(F[j].f), `No atendidas: ${v.no} de ${v.ped} unidades pedidas`)}"><rect x="${iz + j * cw + 1}" y="${i * al + 1}" width="${cw - 2}" height="${al - 3}" rx="3" fill="${ra[q]}"/>${cw > 25 ? `<text class="den" x="${iz + (j + .5) * cw}" y="${i * al + 21}" text-anchor="middle" fill="${q > 3 ? '#fff' : '#10213f'}">${v.no}</text>` : ''}</g>`; }); });
    F.forEach((f, j) => { if (j % (w < 480 ? 4 : 2) === 0) o += `<text x="${iz + (j + .5) * cw}" y="${h - 6}" text-anchor="middle">${fc(f.f)}</text>`; }); return svg(w, h, o, titulo);
  }
  // historia de un artículo, con proyección hasta agotarse
  function futuro(w, r, D) {
    const a = r.a, H = a.hist.slice(-26), h = 220, iz = 38, ab = 28, ar = 16, fs = Math.min(12, Math.ceil(r.d ? a.st / r.d : 12)), n = H.length + 12, { c, y } = ejeY(w, h, Math.max(...H, r.punto, 1), iz, ar, ab, v => nu(v)), x = i => iz + i * (w - iz - 12) / (n - 1); let o = c;
    o += `<line x1="${iz}" x2="${w - 12}" y1="${y(r.punto)}" y2="${y(r.punto)}" stroke="#b34700" stroke-width="2"/><text class="et" x="${w - 14}" y="${y(r.punto) - 6}" text-anchor="end">Pedir al llegar a ${r.punto}</text>`;
    o += `<path class="lin" d="M${H.map((v, i) => x(i) + ',' + y(v)).join('L')}"/>`; const u = H.length - 1; if (r.d && a.st) { const fin = Math.min(12, a.st / r.d); o += `<path d="M${x(u)},${y(a.st)}L${x(u + fin)},${y(Math.max(0, a.st - r.d * fin))}" fill="none" stroke="#3a3f46" stroke-width="2" stroke-dasharray="5 5"/>`; }
    o += `<circle cx="${x(u)}" cy="${y(a.st)}" r="5" fill="#3a3f46" stroke="#fff" stroke-width="2"/><text x="${iz}" y="${h - 8}">${fc(D.fechaSem(D.SEM - 26))}</text><text x="${x(u)}" y="${h - 8}" text-anchor="middle">Hoy</text><text x="${w - 12}" y="${h - 8}" text-anchor="end">+12 sem.</text>`;
    H.forEach((v, i) => o += `<rect x="${x(i) - 5}" y="${ar}" width="10" height="${h - ar - ab}" fill="transparent" data-t="${T(nu(v) + ' unidades', 'Semana del ' + fe(D.fechaSem(D.SEM - 26 + i)))}"/>`); return svg(w, h, o, 'Existencia de ' + a.n);
  }
  // bodega isométrica: 6 estantes de 6 huecos (3 por nivel)
  const COL = { agotado: ['#d6293b', '#a61a2a', '#ea5b69'], reponer: ['#f0a500', '#b97e00', '#ffc84a'], suficiente: ['#12875f', '#0b6245', '#35ad83'], sobrante: ['#64748b', '#48566a', '#8d9bb0'] };
  function bodega(w, R, sel) {
    const W = 980, H = 560, ux = 45, uy = 22.5, uz = 62, P = (x, y, z) => [(W / 2 - 118 + (x - y) * ux), (150 + (x + y) * uy - z * uz)], pol = (l, f, e = '') => `<polygon points="${l.map(p => P(...p).map(v => v.toFixed(1)).join(',')).join(' ')}" fill="${f}" ${e}/>`; let o = '';
    o += pol([[-1, -.8, 0], [10.9, -.8, 0], [10.9, 7.9, 0], [-1, 7.9, 0]], '#d5dfeb') + pol([[-1, 7.9, 0], [10.9, 7.9, 0], [10.9, 7.9, -.18], [-1, 7.9, -.18]], '#b3c1d3') + pol([[10.9, -.8, 0], [10.9, 7.9, 0], [10.9, 7.9, -.18], [10.9, -.8, -.18]], '#9fb0c5');
    for (let k = 0; k < 2; k++) { const x = 3.42 + k * 3.95; o += pol([[x - .06, -.6, 0], [x + .06, -.6, 0], [x + .06, 7.7, 0], [x - .06, 7.7, 0]], '#ffc21a'); }
    const caja = (x, y, z, a, b, h, c, ex = '') => pol([[x, y + b, z], [x + a, y + b, z], [x + a, y + b, z + h], [x, y + b, z + h]], c[0], ex) + pol([[x + a, y, z], [x + a, y + b, z], [x + a, y + b, z + h], [x + a, y, z + h]], c[1], ex) + pol([[x, y, z + h], [x + a, y, z + h], [x + a, y + b, z + h], [x, y + b, z + h]], c[2], ex);
    const E = [...Array(6)].map((_, e) => ({ e, x: (e / 2 | 0) * 3.95 - .55, y: e % 2 ? 4.6 : .3 })).sort((p, q) => p.x + p.y - q.x - q.y || p.x - q.x);
    E.forEach(({ e, x, y }) => { const azul = ['#33373d', '#17181a', '#5c626b'], nar = ['#ff7a1a', '#cf5a06', '#ff9a4a']; for (let nv = 0; nv < 2; nv++) { const z = nv * .98 + .12;[0, 3.32].forEach(d => o += caja(x + d, y, nv * .98, .08, .1, .98, azul)); o += caja(x, y, z - .08, 3.4, 1.35, .08, nar); for (let b = 0; b < 3; b++) { const r = R.find(q => 'ABCDEF'.indexOf(q.a.est) === e && q.a.hueco === nv * 3 + b); if (!r) continue; const lle = r.a.st ? .22 + .55 * Math.min(1, r.a.st / Math.max(r.a.min + r.d * 5, 1)) : .1, on = sel === r.a.i; o += `<g class="caja3d" tabindex="0" role="button" data-id="${r.a.i}" aria-label="${esc(r.a.n)}, ${r.estado}" data-t="${T(r.a.ubic + '  ' + r.a.n, 'Existencia: ' + nu(r.a.st), 'Alcanza para ' + (r.cob === Infinity ? 'más de un año' : nu(r.cob) + ' días'), 'Estado: ' + NOM[r.estado])}">${caja(x + .16 + b * 1.05, y + .2, z, .92, 1, lle, COL[r.estado], on ? 'stroke="#10213f" stroke-width="3" stroke-linejoin="round"' : 'stroke="#fff" stroke-opacity=".35"')}</g>`; }[0, 3.32].forEach(d => o += caja(x + d, y + 1.27, nv * .98, .08, .1, .98, azul)); } const [tx, ty] = P(x + .04, y + 1.32, 2.15); o += `<g pointer-events="none"><rect x="${tx - 15}" y="${ty - 15}" width="30" height="26" rx="4" fill="#17181a" stroke="#ffc21a" stroke-width="2"/><text class="est" x="${tx}" y="${ty + 4}" text-anchor="middle">${'ABCDEF'[e]}</text></g>`; });
    return `<svg viewBox="22 -6 930 592" width="${w}" height="${w * 592 / 930}" role="group" aria-label="Bodega en tres dimensiones">${o}</svg>`;
  }
  const NOM = { agotado: 'Agotado', reponer: 'Reponer', suficiente: 'Suficiente', sobrante: 'Sobrante' };
  g.GRAF = { esc, pe, nu, mm, fe, fc, T, area, dobles, barras, columnas, apiladas, calor, futuro, bodega, COL, NOM };
})(window);

// Portada en vivo: usa los mismos datos simulados y cálculos del centro de control de bodega.
(() => {
  const $ = i => document.getElementById(i), D = DATOS, C = CALC, G = GRAF, { pe, nu, esc } = G, quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const Q = {
    SQL: [`SELECT a.nombre,
       a.existencia / (SUM(m.cantidad) / 84.0) AS dias
FROM articulos a
JOIN movimientos m ON m.articulo_id = a.id
WHERE m.tipo = 'S'
  AND m.fecha > CURRENT_DATE - 84
GROUP BY a.id
ORDER BY dias
LIMIT 5;`, 'SELECT|AS|FROM|JOIN|ON|WHERE|AND|GROUP BY|ORDER BY|LIMIT|SUM|CURRENT_DATE'],
    Python: [`desde = hoy - pd.Timedelta(days=84)
salidas = mov[(mov.tipo == "S") & (mov.fecha > desde)]

diario = salidas.groupby("articulo").cantidad.sum() / 84
dias = existencia / diario

dias.nsmallest(5)`, 'Timedelta|groupby|sum|nsmallest'],
    'Power BI': [`Días que alcanza =
VAR Diario =
    CALCULATE(
        SUM(Movimientos[Cantidad]),
        Movimientos[Tipo] = "S",
        DATESINPERIOD(Fechas[Dia], TODAY(), -84, DAY)
    ) / 84
RETURN
    DIVIDE(SUM(Articulos[Existencia]), Diario)`, 'VAR|RETURN|CALCULATE|SUM|DATESINPERIOD|TODAY|DAY|DIVIDE'],
    Excel: [`=LET(
  diario; SUMAR.SI.CONJUNTO(
            Mov[Cantidad];
            Mov[Articulo]; [@Articulo];
            Mov[Tipo]; "S";
            Mov[Fecha]; ">" & HOY() - 84) / 84;
  SI.ERROR([@Existencia] / diario; "Sin consumo"))`, 'LET|SUMAR\\.SI\\.CONJUNTO|HOY|SI\\.ERROR'],
    R: [`mov |>
  filter(tipo == "S", fecha > Sys.Date() - 84) |>
  group_by(articulo) |>
  summarise(diario = sum(cantidad) / 84) |>
  inner_join(articulos, by = "articulo") |>
  mutate(dias = existencia / diario) |>
  slice_min(dias, n = 5)`, 'filter|group_by|summarise|sum|inner_join|mutate|slice_min']
  };
  const pinta = ([t, k]) => t.replace(new RegExp(`("[^"]*"|'[^']*')|\\b(${k})(?![\\wáéíóú])|(\\b\\d+(?:\\.\\d+)?\\b)`, 'g'), (m, s, p, n) => s ? `\u0001s${s}\u0002` : p ? `\u0001p${p}\u0002` : `\u0001n${n}\u0002`).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c])).replace(/\u0001(.)/g, '<i class="$1">').replace(/\u0002/g, '</i>');
  const L = D.ARTS.map(a => C.articulo(a, 95, 0)).filter(r => r.d >= .1).sort((a, b) => a.cob - b.cob).slice(0, 5), mx = L[4].cob, B = [...$('lengs').children];
  function lengua(k) {
    B.forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k)); $('codigo').innerHTML = pinta(Q[k]); $('respaldo').textContent = B.find(b => b.dataset.k === k).dataset.r;
    $('resp').innerHTML = L.map((r, i) => `<li style="--p:${Math.max(.02, r.cob / mx)};--d:${i * 70}ms;--c:${r.estado === 'agotado' ? '#ff5a68' : '#ffc21a'}"><span>${esc(r.a.n)}</span><u></u><b>${r.cob < 1 ? 'Agotada' : nu(r.cob) + ' días'}</b></li>`).join('');
  }
  let reloj, k = 0; const para = () => clearInterval(reloj);
  $('lengs').onclick = e => { const b = e.target.closest('button'); if (b) { para(); lengua(b.dataset.k); } }; lengua('SQL');
  ['pointerenter', 'focusin'].forEach(v => $('consola').addEventListener(v, para)); if (!quieto) reloj = setInterval(() => { k = (k + 1) % B.length; lengua(B[k].dataset.k); if (!k) para(); }, 4200);
  // Fondo del encabezado: valor semanal del inventario simulado
  const S = C.resumen(D, { sem: 52, zona: '', cat: '', servicio: 95, demora: 0 }).serie, vm = Math.max(...S.map(s => s.v)), pts = S.map((s, i) => `${(i / 51 * 1000).toFixed(1)},${(200 - s.v / vm * 170).toFixed(1)}`).join('L');
  $('onda').innerHTML = `<defs><linearGradient id="go" x2="0" y2="1"><stop stop-color="#2f7df0" stop-opacity=".3"/><stop offset="1" stop-color="#2f7df0" stop-opacity="0"/></linearGradient></defs><path d="M0,200L${pts}L1000,200z" fill="url(#go)"/><path d="M${pts}" fill="none" stroke="#6ea8ff" stroke-opacity=".28" stroke-width="2" vector-effect="non-scaling-stroke"/>`;
  // Minitablero de la bodega
  let dem = 0, sel = null;
  function mini() {
    const r = C.resumen(D, { sem: 26, zona: '', cat: '', servicio: 95, demora: dem }), t = r.compras.filter(x => x.tarde || x.estado === 'agotado'), x = r.R.find(q => q.a.i === sel);
    $('m3').innerHTML = G.bodega(Math.max(240, $('m3').clientWidth), r.R, sel); $('mn').textContent = r.compras.length; $('mv').textContent = pe(C.sum(r.compras.map(c => c.vPedir)));
    $('mt').textContent = x ? `${x.a.n}: quedan ${nu(x.a.st)}. ${x.pedir ? `Hay que pedir ${nu(x.pedir)}.` : 'No hace falta pedir.'}` : `${t.length} ${t.length === 1 ? 'no alcanza hasta que llegue el pedido. ¿Cuál es?' : 'no alcanzan hasta que llegue el pedido. ¿Cuáles son?'} Pulse una caja.`;
    $('mdem').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.v === dem));
  }
  $('mdem').onclick = e => { const b = e.target.closest('button'); if (b) { dem = +b.dataset.v; sel = null; mini(); } };
  const toca = e => { const c = e.target.closest('[data-id]'); if (!c || e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ') return; e.preventDefault(); sel = +c.dataset.id; mini(); $('m3').querySelector(`[data-id="${sel}"]`).focus({ preventScroll: true }); };
  $('m3').addEventListener('click', toca); $('m3').addEventListener('keydown', toca); let an = 0; new ResizeObserver(e => { const w = Math.round(e[0].contentRect.width); if (w && w !== an) { an = w; mini(); } }).observe($('m3'));
})();

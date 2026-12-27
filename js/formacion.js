// Tablero de formación: tema, año y entidad se filtran entre sí.
(() => {
  const $ = i => document.getElementById(i), T = [...document.querySelectorAll('.tj')], F = { tema: '', anio: '', ent: '' }, TOPE = 12; let todo = false;
  const ok = (t, sin) => Object.keys(F).every(k => k === sin || !F[k] || t.dataset[k] === F[k]);
  const orden = { tema: [...new Set(T.map(t => t.dataset.tema))].sort((a, b) => T.filter(t => t.dataset.tema === b).length - T.filter(t => t.dataset.tema === a).length), anio: [...new Set(T.map(t => t.dataset.anio))].sort(), ent: ['Microsoft', 'IBM', 'SENA', 'Intel', 'Google', 'Otros'] };
  const color = Object.fromEntries(T.map(t => [t.dataset.tema, t.style.getPropertyValue('--c')])), total = (k, v) => T.filter(t => t.dataset[k] === v).length, max = k => Math.max(...orden[k].map(v => total(k, v)));
  function crea(k) { $('g-' + k).innerHTML = orden[k].map(v => `<button type="button" data-v="${v}" aria-pressed="false" style="--c:${k === 'tema' ? color[v] : '#6ea8ff'}"><span>${v}</span><i><u></u></i><b></b></button>`).join(''); $('g-' + k).onclick = e => { const b = e.target.closest('button'); if (b) { F[k] = F[k] === b.dataset.v ? '' : b.dataset.v; cambia(); } }; }
  function pinta() {
    const V = T.filter(t => ok(t)), hay = Object.values(F).some(Boolean); T.forEach(t => t.hidden = true); (hay || todo ? V : V.slice(0, TOPE)).forEach(t => t.hidden = false);
    for (const k in F) $('g-' + k).querySelectorAll('button').forEach(b => { const n = T.filter(t => ok(t, k) && t.dataset[k] === b.dataset.v).length; b.querySelector('u').style.setProperty('--p', n / max(k)); b.querySelector('b').textContent = n; b.setAttribute('aria-pressed', F[k] === b.dataset.v); b.classList.toggle('apagado', !n || !!F[k] && F[k] !== b.dataset.v); });
    $('k-n').textContent = V.length; $('k-v').textContent = V.filter(t => t.dataset.ver).length; $('k-c').textContent = V.filter(t => t.dataset.img).length; $('k-r').textContent = V.filter(t => +t.dataset.anio >= 2025).length;
    $('que').textContent = hay ? `${V.length} de ${T.length}: ${Object.values(F).filter(Boolean).join(', ')}` : `Mostrando ${todo ? T.length : TOPE} de ${T.length}`; $('limpia').hidden = !hay; $('mas').hidden = hay || todo;
  }
  const cambia = () => document.startViewTransition && !matchMedia('(prefers-reduced-motion:reduce)').matches ? document.startViewTransition(pinta) : pinta();
  Object.keys(F).forEach(crea); $('limpia').onclick = () => { for (const k in F) F[k] = ''; cambia(); }; $('mas').onclick = () => { todo = true; cambia(); }; pinta();
  if (matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches) T.forEach(t => { t.onpointermove = e => { const r = t.getBoundingClientRect(); t.style.setProperty('--gy', ((e.clientX - r.left) / r.width - .5) * 14 + 'deg'); t.style.setProperty('--gx', (.5 - (e.clientY - r.top) / r.height) * 10 + 'deg'); }; t.onpointerleave = () => { t.style.removeProperty('--gx'); t.style.removeProperty('--gy'); }; });
})();

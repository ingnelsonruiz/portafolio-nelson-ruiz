// Reglas puras del control de obra: presupuesto, avance, valor ganado, compras y caja. Sin pantalla.
(function (g) {
  const sum = a => a.reduce((x, y) => x + y, 0), lim = x => Math.max(0, Math.min(1, x));
  const unitario = (D, a) => Math.round(sum(Object.entries(a.apu).map(([k, r]) => r * D.INS[k].p)));
  const parte = (D, a, t) => sum(Object.entries(a.apu).filter(([k]) => t(D.INS[k])).map(([k, r]) => r * D.INS[k].p)) / unitario(D, a);
  // op: ov {actividad: avance 0 a 1 al corte}, acero (% de alza), lluvia (semanas perdidas), cuad (actividad con cuadrilla extra)
  function modelo(D, op = {}) {
    const { ov = {}, acero = 0, lluvia = 0, cuad = null } = op, H = D.H, A = [];
    D.ACT.forEach(a => {
      const bac = a.q * unitario(D, a), base = a.dr ? lim((H - a.sr) / a.dr) : 0, ac = bac * base * a.f, av = ov[a.i] ?? base, x = cuad === a.i ? 1.3 : 1, plan = w => lim((w - a.s) / a.d);
      let ini, fin, real; const espera = H + lluvia;
      if (av > 0) {
        ini = a.dr ? Math.min(a.sr, H - 1) : H - 1; const ritmo = av / (H - ini) * x; fin = av >= 1 ? (base >= 1 ? a.sr + a.dr : H) : espera + (1 - av) / ritmo;
        real = w => w <= H ? (av >= 1 && base >= 1 ? lim((w - a.sr) / a.dr) : lim((w - ini) / (H - ini)) * av) : lim(av + ritmo * Math.max(0, w - espera));
      } else {
        const corre = Math.max(0, ...a.pr.map(p => A[p].fin - (D.ACT[p].s + D.ACT[p].d))), d = a.d / x; ini = Math.max(a.s + corre, espera); fin = ini + d; real = w => lim((w - ini) / d);
      }
      const fr = av > 0 && ac > 0 ? Math.min(2, ac / (bac * av)) : 1, extra = 1 + parte(D, a, i => i.k === 'ace') * acero / 100 + (cuad === a.i ? parte(D, a, i => i.t === 'Mano de obra') * .1 : 0), resto = bac * (1 - av) * fr * extra;
      const costo = w => w <= H ? (av > 0 ? ac * real(w) / av : ac * lim(w / H)) : ac + (av < 1 ? resto * (real(w) - av) / (1 - av) : 0);
      A.push({ a, bac, ac, av, ini, fin, plan, real, costo, resto, eac: ac + resto, atraso: fin - a.s - a.d, spi: plan(H) ? av / plan(H) : null, cpi: ac ? bac * av / ac : null });
    });
    const bac = sum(A.map(x => x.bac)), PV = w => sum(A.map(x => x.bac * x.plan(w))), EV = w => sum(A.map(x => x.bac * x.real(w))), AC = w => sum(A.map(x => x.costo(w))), fin = Math.max(...A.map(x => x.fin)), finPlan = Math.max(...D.ACT.map(a => a.s + a.d)), pv = PV(H), ev = EV(H), ac = AC(H);
    return { D, A, bac, PV, EV, AC, fin, finPlan, pv, ev, ac, spi: ev / pv, cpi: ev / ac, eac: sum(A.map(x => x.eac)), atraso: fin - finPlan, avance: ev / bac * 100, plan: pv / bac * 100 };
  }
  function insumos(m) {
    const D = m.D, H = D.H, L = Object.values(D.INS).map(i => { const f = t => sum(m.A.map(x => (x.a.apu[i.k] || 0) * x.a.q * t(x))); return { i, total: f(() => 1), usado: f(x => x.av), n4: f(x => x.real(H + 4) - x.av), n8: f(x => x.real(H + 8) - x.real(H + 4)) }; });
    L.forEach(x => { x.falta = x.total - x.usado; x.v = x.total * x.i.p; x.v4 = x.n4 * x.i.p; }); return L.sort((p, q) => q.v - p.v);
  }
  // Periodos de cuatro semanas. El acta de un periodo se paga en el siguiente.
  function caja(m) {
    const { a, i, u } = m.D.AIU, K = 1 + a + i + u, con = m.bac * K, n = Math.ceil(m.fin / 4 - 1e-9), F = [{ k: 0, w: 0, ing: con * m.D.ANT, egr: 0 }];
    for (let k = 1; k <= n + 2; k++) { const x = Math.min(m.fin, 4 * (k - 1)), y = Math.min(m.fin, 4 * k), z = Math.max(0, 4 * (k - 2)); const acta = k >= 2 && k <= n + 1 ? (m.EV(Math.min(m.fin, 4 * (k - 1))) - m.EV(z)) * K * (1 - m.D.ANT - m.D.RET) : 0; F.push({ k, w: 4 * k, ing: acta + (k === n + 2 ? con * m.D.RET : 0), egr: k <= n ? m.AC(y) - m.AC(x) + m.bac * a * (y - x) / m.fin : 0 }); }
    let s = 0; F.forEach(f => { s += f.ing - f.egr; f.saldo = s; }); return { F, con, min: F.reduce((p, q) => q.saldo < p.saldo ? q : p), final: s };
  }
  g.OCALC = { sum, lim, unitario, parte, modelo, insumos, caja };
})(typeof window === 'undefined' ? globalThis : window);

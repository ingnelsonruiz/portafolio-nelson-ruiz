// Datos SIMULADOS de un edificio de cuatro pisos y 1.200 m². Precios, cantidades y avances son de ejemplo.
(function (g) {
  const M = 'Material', O = 'Mano de obra', E = 'Equipo';
  const INS = { cem: ['Cemento gris', 'bulto', 34500, M], are: ['Arena', 'm³', 95000, M], gra: ['Grava', 'm³', 110000, M], ace: ['Acero de refuerzo', 'kg', 5200, M], blo: ['Bloque de arcilla', 'un', 2100, M], rec: ['Recebo', 'm³', 62000, M], pvc: ['Tubería y accesorios PVC', 'punto', 92000, M], cab: ['Cable, tubo y salida', 'punto', 68000, M], cer: ['Cerámica', 'm²', 46000, M], peg: ['Pegante cerámico', 'bulto', 29000, M], pin: ['Pintura', 'galón', 78000, M], ven: ['Ventana en aluminio', 'm²', 385000, M], tej: ['Teja y correas', 'm²', 98000, M], men: ['Estacas y material menor', 'm²', 1500, M], ofi: ['Oficial', 'hora', 17500, O], ayu: ['Ayudante', 'hora', 11200, O], for: ['Alquiler de formaleta', 'm²', 9500, E], ret: ['Retroexcavadora', 'hora', 165000, E], vib: ['Rodillo compactador', 'hora', 140000, E], mez: ['Mezcladora', 'hora', 18000, E] };
  // capítulo, actividad, unidad, cantidad, inicio y duración planeados (semanas), predecesoras, inicio y duración reales, factor de costo, insumos por unidad
  const A = [
    ['Preliminares', 'Localización y replanteo', 'm²', 400, 0, 2, [], 0, 2, 1, { men: 1, ofi: .04, ayu: .06 }],
    ['Preliminares', 'Descapote y excavación', 'm³', 620, 1, 3, [0], 1, 4, 1.12, { ret: .09, ayu: .35 }],
    ['Cimentación', 'Zapatas y vigas de cimentación', 'm³', 96, 3, 5, [1], 4, 5, 1.03, { cem: 7.2, are: .56, gra: .84, for: 3, ofi: 3.2, ayu: 8, mez: .9 }],
    ['Cimentación', 'Relleno compactado', 'm³', 280, 7, 2, [2], 8, 2, .96, { rec: 1.25, vib: .1, ayu: .5 }],
    ['Estructura', 'Acero de refuerzo', 'kg', 38000, 4, 18, [1], 5, 20, 1.11, { ace: 1.05, ofi: .02, ayu: .02 }],
    ['Estructura', 'Columnas en concreto', 'm³', 62, 8, 12, [2], 9, 14, 1.04, { cem: 7.4, are: .56, gra: .84, for: 9, ofi: 7, ayu: 11, mez: 1 }],
    ['Estructura', 'Vigas y placas', 'm³', 240, 9, 13, [2], 10, 15.5, 1.03, { cem: 7.4, are: .56, gra: .84, for: 7, ofi: 5, ayu: 10, mez: 1 }],
    ['Muros', 'Mampostería en bloque', 'm²', 1450, 14, 10, [6], 16.5, 11.5, .97, { blo: 13, cem: .18, are: .03, ofi: .8, ayu: .8 }],
    ['Instalaciones', 'Red hidrosanitaria', 'punto', 96, 16, 12, [6], 18.5, 13, 1.02, { pvc: 1, ofi: 2.2, ayu: 2.2 }],
    ['Instalaciones', 'Red eléctrica', 'punto', 240, 17, 12, [6], 19.5, 13, 1, { cab: 1, ofi: 1.4, ayu: 1.4 }],
    ['Muros', 'Pañete', 'm²', 2600, 19, 9, [7], 0, 0, 1, { cem: .2, are: .028, ofi: .45, ayu: .4 }],
    ['Cubierta y fachada', 'Cubierta', 'm²', 300, 22, 3, [6], 0, 0, 1, { tej: 1.12, ace: 6, ofi: .6, ayu: .8 }],
    ['Cubierta y fachada', 'Ventanería', 'm²', 310, 25, 5, [10], 0, 0, 1, { ven: 1, ofi: .8 }],
    ['Acabados', 'Piso en cerámica', 'm²', 1150, 26, 6, [10, 11], 0, 0, 1, { cer: 1.06, peg: .25, ofi: .7, ayu: .5 }],
    ['Acabados', 'Pintura', 'm²', 2600, 29, 6, [9, 10], 0, 0, 1, { pin: .05, ofi: .14, ayu: .07 }]];
  g.OBRA = { H: 22, AIU: { a: .15, i: .03, u: .07 }, ANT: .3, RET: .1, fecha: w => new Date(2026, 6, 25 + w * 7),
    INS: Object.fromEntries(Object.entries(INS).map(([k, [n, u, p, t]]) => [k, { k, n, u, p, t }])),
    ACT: A.map(([cap, n, u, q, s, d, pr, sr, dr, f, apu], i) => ({ i, cap, n, u, q, s, d, pr, sr, dr, f, apu })) };
})(typeof window === 'undefined' ? globalThis : window);

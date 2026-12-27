"""Genera el manual del tablero de obra con las mismas explicaciones de la pestaña Ayuda."""
import re
from weasyprint import HTML
A=re.findall(r"^\s+\w+: \[['`]([^'`]+)['`], ['`]([^'`]+)['`]\]",open('demos/obras/app.js',encoding='utf-8').read(),re.M); assert len(A)==10,len(A)
V={'${nu(D.AIU.a * 100)}':'15','${nu(D.AIU.i * 100)}':'3','${nu(D.AIU.u * 100)}':'7','${nu(D.ANT * 100)}':'30','${nu(D.RET * 100)}':'10'}
def lleno(t):
    for a,b in V.items(): t=t.replace(a,b)
    assert '${' not in t,t; return t
A=[(a,lleno(b)) for a,b in A]
P=[('Tablero','Muestra el edificio en 3D. Mueva la barra de tiempo o pulse «Ver cómo se construye». A la derecha dice qué hay que decidir hoy; abajo están la curva S, el avance por capítulo y el sobrecosto por actividad.'),('Cronograma','Compara lo planeado con lo real y lo proyectado. En rojo salen las actividades que marcan la fecha de entrega. Pulse una para ver su ficha.'),('Presupuesto','Cada actividad abre su precio unitario con materiales, mano de obra y equipo. Al mover el avance se recalcula todo.'),('Compras','Cantidades y costo de los insumos para las próximas semanas, y cuáles pesan más en la obra. Se descarga para Excel.'),('Flujo de caja','Lo que entra, lo que sale y el saldo en cortes de cuatro semanas. Avisa cuándo falta plata.'),('¿Qué pasa si…?','Prueba un alza del acero, semanas de lluvia o una cuadrilla extra, y muestra el efecto en la entrega, el costo y la caja.')]
h='<html lang="es"><meta charset="utf-8"><title>Manual del centro de control de obra civil</title><style>@page{size:Letter;margin:20mm;@bottom-right{content:"Página " counter(page) " de " counter(pages);font:9pt Carlito}}body{font:11.5pt/1.45 Carlito;color:#1f2a35}h1{font-size:23pt;color:#17181a;border-bottom:5px solid #0d4a94;padding-bottom:5pt;margin:0 0 6pt}h2{font-size:15pt;color:#17181a;margin:16pt 0 5pt}h3{font-size:12pt;margin:9pt 0 1pt;break-after:avoid}p{margin:0 0 5pt}</style><h1>Centro de control de obra civil</h1><p>Manual de uso. Demostración de Nelson Javier Ruiz Lozano, 2026. Todos los datos son simulados: un edificio de cuatro pisos y 1.200 m². Los precios no sirven para cotizar.</p><h2>Las pantallas</h2>'+''.join(f'<h3>{a}</h3><p>{b}</p>' for a,b in P)+'<h2>Cómo se calcula cada cifra</h2>'+''.join(f'<h3>{a}</h3><p>{b}</p>' for a,b in A)
HTML(string=h).write_pdf('demos/obras/manual.pdf')

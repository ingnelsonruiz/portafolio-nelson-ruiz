"""Genera index.html a partir de la lista de proyectos. Uso: python3 construir.py"""
P=[
("bodega","Centro de control de bodega y maquinaria","inventario","bodega","demos/bodega.html","Abrir el centro de control",
 "En Servimaq tuve a cargo dos bodegas y ocho equipos pesados, cuando el inventario se llevaba en kárdex y Excel. Así lo haría hoy, todo sistematizado: el tablero muestra qué se acaba, qué sobra, qué comprar y qué máquina va a parar.",
 ["Tablero con seis indicadores y seis gráficos. Cada indicador explica cómo se calcula.","Bodega en 3D: el color y la altura de cada caja muestran su estado.","Lista de compra que se recalcula si el proveedor se demora o si se exige más disponibilidad.","Maquinaria: ocho equipos con su ficha. Revisa si la bodega tiene los repuestos del próximo mantenimiento.","Movimientos, conteo físico, descargas y manual de uso."],
 "Diseño, cálculos y desarrollo","JavaScript y SVG, sin librerías de gráficos","Demostración de 2026 con datos simulados; solo son reales los modelos de los equipos, que tuve a cargo entre 2015 y 2018. No es el sistema de Servimaq."),
("obras","Control de obras civiles","inventario","obras","demos/obras.html","Abrir el prototipo",
 "Prototipo funcional para comparar cuánto se ha construido con cuánto se ha gastado, partida por partida.",
 ["Avance físico frente a presupuesto y costo ejecutado.","Aviso de las partidas que gastan más de lo que avanzan.","Proyección del costo final al ritmo actual."],
 "Diseño y desarrollo","JavaScript","Demostración de 2026 con datos simulados."),
("farmared","FarmaRed Caribe: inventario en red","inventario","farmared",None,None,
 "Plataforma académica para una cadena de droguerías simulada: inventario por sede, punto de venta y clientes.",
 ["Existencias por punto de venta, con usuarios por rol: regente, cajero y auxiliar de bodega.","Validación de medicamentos contra los listados del INVIMA.","Asistentes de Telegram para clientes y personal."],
 "Integrante de un equipo de 5, Especialización en IA, CUN","Next.js, PostgreSQL, Telegram","Trabajo académico de 2026 con organización y datos ficticios."),
("prestamos","DataDevsSystems: gestión de créditos","finanzas","prestamos",None,None,
 "Sistema web para una empresa de préstamos: clientes, créditos, empeños, cobros y caja.",
 ["Plan de cuotas automático y recibos numerados.","Seguimiento de mora, cartera vencida y arqueo del día.","Auditoría de cada acción por usuario y copias de seguridad."],
 "Diseño, desarrollo y mantenimiento","Next.js, PostgreSQL, Supabase","En uso. Solo se muestra la pantalla de ingreso, para proteger los datos de los clientes."),
("dusakawi","Dusakawi 360","salud","dusakawi",None,None,
 "Portal que reúne las herramientas de gestión de una EPS indígena del Caribe colombiano.",
 ["Un solo ingreso, con permisos por módulo.","Auditoría de cuentas, autorizaciones, gestión del riesgo y productividad.","Cruces automáticos de datos para encontrar inconsistencias."],
 "Dirección y desarrollo","Next.js, TypeScript, PostgreSQL","En uso. No se muestran datos de pacientes."),
("piyaya","Piyaya: consulta de medicamentos","salud","piyaya",None,None,
 "Consulta de medicamentos por código, con su vigencia ante el INVIMA, precios y alertas.",
 ["Búsqueda por código, nombre o registro sanitario.","Consulta de prestadores y autorizaciones.","Informes y alertas sanitarias."],
 "Diseño y desarrollo","Next.js, PostgreSQL, datos abiertos","En uso."),
("neumonia","Negatoscopio IA: detección de neumonía","datos","neumonia","https://aca2-neumonia-cnn.streamlit.app/","Probar la aplicación",
 "Red neuronal que clasifica radiografías de tórax pediátricas y muestra en qué zona se fijó para decidir.",
 ["97,42 % de exactitud en 814 radiografías que el modelo nunca vio.","Detectó 581 de 593 neumonías.","Mapa de calor que explica cada resultado."],
 "Integrante de un equipo de 4, Especialización en IA, CUN","Python, PyTorch, ONNX, Streamlit","Trabajo académico de 2026. No es un dispositivo médico."),
("aviacion","Error humano en la aviación","datos","aviacion","https://asrs-analysis.vercel.app/","Abrir la plataforma",
 "Plataforma web que analiza 1.003 reportes voluntarios de seguridad aérea del sistema ASRS de la NASA.",
 ["Exploración de anomalías, factores humanos y fases de vuelo.","Análisis de los relatos y agrupación en perfiles de operación.","Índice de complejidad y 16 estrategias para reducir el error."],
 "Apoyo técnico al autor","Python, JavaScript, análisis de texto","Trabajo de grado de Cristhian Alexander Rodríguez Santanilla, Maestría en Ciencia de Datos y Analítica, UNAD, 2026."),
("palmira","Palmira: una sindemia revelada","datos","palmira",None,None,
 "Tablero interactivo sobre la salud de Palmira en 2020 y 2021, hecho con datos abiertos.",
 ["43.243 casos y 38 enfermedades.","Lleva al lector de la pregunta a la conclusión, gráfico a gráfico."],
 "Análisis, diseño y desarrollo","JavaScript y gráficos interactivos","Trabajo académico en la UNAD, 2026."),
("conflicto","Conflicto armado en Colombia","datos","conflicto",None,None,
 "Tablero que cuenta con datos la evolución de los eventos y sus víctimas entre 2010 y 2024.",
 ["18.061 eventos y 25.789 personas afectadas en los datos analizados.","Evolución por año y distribución de heridos y asesinados."],
 "Análisis, diseño y desarrollo","JavaScript y gráficos interactivos","Trabajo académico en la UNAD, 2026."),
]
CORTO=dict(bodega="Bodega y maquinaria",obras="Obras civiles",farmared="Inventario en red",prestamos="Gestión de créditos",dusakawi="Dusakawi 360",piyaya="Medicamentos",neumonia="IA en radiografías",aviacion="Seguridad aérea",palmira="Salud en Palmira",conflicto="Conflicto armado")
def caja(p): return f'<a class="caja" href="#{p[0]}"><i class="tapa"></i><i class="lado iz"></i><i class="lado"></i><div class="cara"><img src="img/{p[3]}.jpg" alt=""><span>{CORTO[p[0]]}</span></div></a>'
def pro(p):
    id,t,cat,img,url,lab,txt,li,rol,tec,est=p
    im=f'<img src="img/{img}.jpg" alt="Pantalla de {t}" width="1200" height="750" loading="lazy">'
    if url: im=f'<a href="{url}" aria-label="{lab}: {t}">{im}</a>'
    b=f'<a class="boton azul" href="{url}">{lab}</a>' if url else ''
    return f'<article class="pro{" estrella" if id=="bodega" else ""}" id="{id}" data-cat="{cat}">{im}<div><h3>{t}</h3><p>{txt}</p><ul>{"".join("<li>"+x+"</li>" for x in li)}</ul><dl class="ficha"><dt>Mi papel</dt><dd>{rol}</dd><dt>Tecnología</dt><dd>{tec}</dd><dt>Estado</dt><dd>{est}</dd></dl>{b}</div></article>'
T=[("Hoy","Analista de datos, Dusakawi EPSI","Análisis, automatización y desarrollo de herramientas para la gestión en salud.",0),
("2018 – 2024","Ingeniero residente, interventor y auditor","Conectividad, obra pública y centros digitales. Control de equipos, materiales y contratistas.",0),
("2015 – 2018","Jefe de bodegas y maquinaria, Servimaq","Dos bodegas y ocho equipos pesados: control de inventarios, logística, mantenimiento y personal.",1),
("2004 – 2015","Sistemas e interventoría","Hospital y Alcaldía de Agustín Codazzi, Ferretería Panasonic, Sitelsa y otras entidades.",0),
("2000 – 2003","Administrador de fábrica, Lácteos Perijá","Materias primas, producto terminado, proveedores, producción y personal.",1),
("1999","Auxiliar de inventario, Supermercado Mi Futuro","Conteos físicos, existencias y reposición.",1)]
html=f'''<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Nelson Ruiz, inventarios y datos</title>
<meta name="description" content="Portafolio de Nelson Javier Ruiz Lozano: gestión de inventarios y bodegas, análisis de datos y desarrollo de aplicaciones.">
<meta name="claude:search" content="Portafolio personal de Nelson Javier Ruiz Lozano. Una estantería de bodega en 3D muestra sus proyectos de inventarios, salud, finanzas y datos, con dos prototipos que se pueden usar, su trayectoria y su contacto."><link rel="stylesheet" href="css/base.css"><link rel="stylesheet" href="css/portada.css"></head><body>
<header><div class="ancho"><b>Nelson Ruiz Lozano</b><a href="#proyectos">Proyectos</a><a href="#trayectoria">Trayectoria</a><a href="#formacion">Formación</a><a href="#contacto">Contacto</a></div></header>
<main><section class="hero"><div class="ancho"><div class="saludo"><div><h1>Pongo en orden bodegas y datos</h1>
<p>Soy Nelson Javier Ruiz Lozano, ingeniero de sistemas y especialista en ciencia de datos. Dirigí bodegas, maquinaria y una fábrica. Hoy construyo las herramientas que me habría gustado tener allá.</p>
<div class="acciones"><a class="boton" href="demos/bodega.html">Abrir el centro de control de bodega</a><a class="boton azul" href="#proyectos">Ver proyectos</a><a class="boton claro" href="Hoja-de-vida-Nelson-Ruiz.pdf" download>Descargar hoja de vida</a></div></div>
<img src="img/nelson.jpg" alt="Nelson Javier Ruiz Lozano" width="291" height="368"></div>
<nav class="estante" aria-label="Proyectos en la estantería"><div class="rack" id="rack"><i class="poste i fondo"></i><i class="poste d fondo"></i><i class="poste i"></i><i class="poste d"></i>
<div class="nivel">{"".join(map(caja,P[:5]))}</div><div class="nivel">{"".join(map(caja,P[5:]))}</div></div></nav></div></section>
<section class="zona" id="proyectos"><div class="ancho"><h2>Lo que he construido</h2><p>Cada proyecto dice cuál fue mi papel y si está en uso, es académico o es una demostración.</p>
<div class="filtro" role="group" aria-label="Filtrar proyectos">{"".join(f'<button type="button" data-f="{k}" aria-pressed="{"true" if k=="todos" else "false"}">{v}</button>' for k,v in [("todos","Todos"),("inventario","Inventarios y obras"),("finanzas","Finanzas"),("salud","Salud"),("datos","IA y datos")])}</div>
{"".join(map(pro,P))}</div></section>
<section class="zona tray" id="trayectoria"><div class="ancho"><h2>De la bodega al código</h2><p>En amarillo, mi experiencia directa en inventarios, bodegas y producción: más de siete años.</p><ol>{"".join(f'<li class="{"clave" if c else ""}"><span>{a}</span><div><b>{b}</b><br>{d}</div></li>' for a,b,d,c in T)}</ol></div></section>
<section class="zona" id="formacion"><div class="ancho dos"><div><h2>Formación</h2><ul><li><b>Maestría en Ciencia de Datos y Analítica</b>, UNAD. En curso.</li><li><b>Especialización en Inteligencia Artificial</b>, CUN. En curso.</li><li><b>Especialista en Ciencia de Datos y Analítica</b>, UNAD, 2026.</li><li><b>Ingeniero de Sistemas</b>, UNAD, 2006. Matrícula profesional vigente.</li><li><b>Tecnólogo en Sistemas</b>, Centrosistemas, 1998.</li></ul></div>
<div><h2>Lo que manejo</h2><ul><li><b>Bodega:</b> conteos, existencias, reposición, logística y personal.</li><li><b>Análisis:</b> Excel avanzado, Power BI, SQL, Python y R.</li><li><b>Desarrollo:</b> Next.js, PostgreSQL y automatización de procesos.</li><li><b>Certificados:</b> cursos de Google, IBM, Microsoft y SENA, con enlace de verificación en la hoja de vida.</li><li><b>Conducción e idioma:</b> licencia A2 y C2, inglés intermedio.</li></ul></div></div></section>
<section class="cierre" id="contacto"><div class="ancho"><h2>¿Hablamos de su bodega o de sus datos?</h2><div class="acciones"><a class="boton azul" href="mailto:ingenieronelson@hotmail.com">Escribir a ingenieronelson@hotmail.com</a><a class="boton claro" href="Hoja-de-vida-Nelson-Ruiz.pdf" download>Descargar hoja de vida</a></div></div></section></main>
<footer><div class="ancho">Nelson Javier Ruiz Lozano. Valledupar, Cesar, Colombia.</div></footer>
<script>
const fs=[...document.querySelectorAll('.filtro button')],ps=[...document.querySelectorAll('.pro')];
const filtrar=f=>{{fs.forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===f));ps.forEach(p=>p.hidden=f!=='todos'&&p.dataset.cat!==f)}};
fs.forEach(b=>b.onclick=()=>filtrar(b.dataset.f));
document.querySelectorAll('.caja').forEach(c=>c.addEventListener('click',()=>filtrar('todos')));
const r=document.getElementById('rack');
if(matchMedia('(hover:hover) and (min-width:861px) and (prefers-reduced-motion:no-preference)').matches)r.parentElement.addEventListener('pointermove',e=>{{const b=r.parentElement.getBoundingClientRect();r.style.setProperty('--ry',((e.clientX-b.left)/b.width-.5)*22+'deg');r.style.setProperty('--rx',(6-((e.clientY-b.top)/b.height)*7)+'deg')}});
</script></body></html>'''
open('index.html','w').write(html)

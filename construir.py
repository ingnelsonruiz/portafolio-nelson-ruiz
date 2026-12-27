"""Genera index.html a partir de la lista de proyectos. Uso: python3 construir.py"""
P=[
("bodega","Centro de control de bodega y maquinaria","inventario","bodega","demos/bodega.html","Abrir el centro de control",
 "Siete pantallas para manejar una bodega con datos: qué se acaba, qué sobra, qué comprar y qué máquina va a parar. Todo responde a los filtros.",
 ["Tablero con seis indicadores y seis gráficos. Cada indicador explica cómo se calcula.","Bodega en 3D: el color y la altura de cada caja muestran su estado.","Lista de compra que se recalcula si el proveedor se demora o si se exige más disponibilidad.","Maquinaria: ocho equipos con su ficha. Revisa si la bodega tiene los repuestos del próximo mantenimiento.","Movimientos, conteo físico, descargas y manual de uso."],
 "Diseño, cálculos y desarrollo","JavaScript y SVG, sin librerías de gráficos","Demostración de 2026 con datos simulados; solo los equipos y sus fotos son reales. Se inspira en mi trabajo como jefe de bodegas y maquinaria en Servimaq; no es el sistema de esa empresa."),
("obras","Centro de control de obra civil","inventario","obras","demos/obras.html","Abrir el tablero de obra",
 "Un edificio de cuatro pisos que se construye en 3D semana a semana, con su cronograma, su presupuesto y su caja.",
 ["Edificio en 3D: muestra cómo va la obra y, punteado, cómo debía ir.","Cronograma que señala qué actividades marcan la fecha de entrega.","Presupuesto con precios unitarios, plan de compras y flujo de caja.","Simulador: qué pasa si sube el acero, si llueve o si se contrata otra cuadrilla."],
 "Diseño, cálculos y desarrollo","JavaScript y SVG, sin librerías de gráficos","Demostración de 2026 con datos simulados. Se apoya en mi experiencia como ingeniero residente e interventor."),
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
("rcv","RCV: ruta cardiovascular","salud","rcv",None,None,
 "Sistema para seguir mes a mes a los pacientes de riesgo cardiovascular de una EPS indígena, junto con sus prestadores.",
 ["Un ingreso por perfil: EPS, prestador, promoción y prevención, y soporte.","Captura clínica mensual en 13 pestañas, con clasificación automática del riesgo renal.","Cargue masivo de 125 columnas, con validación previa de errores.","Indicadores, historias clínicas y correos automáticos a los prestadores."],
 "Diseño, desarrollo y mantenimiento","Next.js, TypeScript, PostgreSQL, Google Cloud Storage","En uso. Solo se muestra la pantalla de ingreso, porque maneja datos de pacientes."),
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
CORTO=dict(bodega="Bodega y maquinaria",obras="Obras civiles",farmared="Inventario en red",prestamos="Gestión de créditos",dusakawi="Dusakawi 360",rcv="Ruta cardiovascular",piyaya="Medicamentos",neumonia="IA en radiografías",aviacion="Seguridad aérea",palmira="Salud en Palmira",conflicto="Conflicto armado")
def caja(p): return f'<a class="caja" href="#{p[0]}"><i class="tapa"></i><i class="lado iz"></i><i class="lado"></i><div class="cara"><img src="img/{p[3]}.jpg" alt=""><span>{CORTO[p[0]]}</span></div></a>'
def pro(p):
    id,t,cat,img,url,lab,txt,li,rol,tec,est=p
    im=f'<img src="img/{img}.jpg" alt="Pantalla de {t}" width="1200" height="750" loading="lazy">'
    if url: im=f'<a href="{url}" aria-label="{lab}: {t}">{im}</a>'
    if id=='bodega': im=f'<div class="izq">{im}{MINI}</div>'
    b=f'<a class="boton azul" href="{url}">{lab}</a>' if url else ''
    return f'<article class="pro{" estrella" if id=="bodega" else ""}" id="{id}" data-cat="{cat}">{im}<div><h3>{t}</h3><p>{txt}</p><ul>{"".join("<li>"+x+"</li>" for x in li)}</ul><dl class="ficha"><dt>Mi papel</dt><dd>{rol}</dd><dt>Tecnología</dt><dd>{tec}</dd><dt>Estado</dt><dd>{est}</dd></dl>{b}</div></article>'
import json,re
C=json.load(open('cursos.json',encoding='utf-8'))
DIP=[("a1","Especialista en Ciencia de Datos y Analítica","UNAD, abril de 2026"),("a2a","Ingeniero de Sistemas","UNAD, junio de 2006"),("a3a","Tecnólogo en Sistemas","Centrosistemas, 1998"),("a4","Matrícula profesional vigente","COPNIA, certificado de enero de 2026")]
def cuenta(p): return sum(bool(re.search(p,c['t'])) for c in C)
HER=[("SQL",f"Respaldo: {cuenta('SQL')} cursos de SQL y sistemas en uso sobre PostgreSQL."),("Python",f"Respaldo: {cuenta('Python')} cursos de Python y la especialización en Ciencia de Datos."),("Power BI",f"Respaldo: {cuenta('Power BI')} cursos de Power BI de Microsoft."),("Excel","Respaldo: Excel avanzado, aplicado a informes y control de datos."),("R",f"Respaldo: curso de visualización de datos con R, de IBM.")]
HECHOS=[("Especialista en Ciencia de Datos","Grado en la UNAD, abril de 2026"),("Dos posgrados en curso","Maestría en Ciencia de Datos y especialización en IA"),("Más de 7 años en inventarios","Bodegas, maquinaria y fábrica"),("Cuatro sistemas en uso","Tres en salud y uno en finanzas")]
MINI='''<div class="mini"><div class="mc"><h4>¿Y si el proveedor se demora?</h4><div id="mdem" role="group" aria-label="Demora del proveedor"><button type="button" data-v="0">Lo normal</button><button type="button" data-v="50">50 % más</button><button type="button" data-v="100">El doble</button></div></div><div id="m3"></div><div class="mr"><b id="mn"></b><span>artículos por comprar</span><strong id="mv"></strong><p id="mt" role="status"></p><a href="demos/bodega.html#compras">Ver la lista de compra</a></div></div>'''
def diploma(f,t,d): return f'<button type="button" class="ver" data-img="img/certificados/{f}.jpg" data-t="{t}. {d}"><img src="img/certificados/{f}.jpg" alt="" loading="lazy"><b>{t}</b><span>{d}</span></button>'
COL={'Inventarios':'#ffc21a','Análisis y tableros':'#2f7df0','Ciencia de datos e IA':'#9a52e0','Programación y bases de datos':'#0fa08f','Sistemas y seguridad':'#6480ab','Congresos y gestión pública':'#ee6c1b'}
from iconos_cursos import portada
def curso(n,c):
    v='';img=f'img/certificados/c{c["img"]}.jpg' if c['img'] is not None else ''
    if img: v+=f'<button type="button" class="ver" data-img="{img}" data-t="{c["t"]}">Ver certificado</button>'
    if c.get('url'): v+=f'<a href="{c["url"]}" target="_blank" rel="noopener">Verificar</a>'
    if c.get('cod'): v+=f'<span>Código {c["cod"]}</span>'
    p=f'<img src="{img}" alt="" loading="lazy">' if img else portada(c['tema'],n)
    ent=(c["e"]+", " if c["e"]!="Otros" else "")+c["f"]
    return f'<li class="tj{" inv" if c.get("inv") else ""}" data-tema="{c["tema"]}" data-anio="{c["a"]}" data-ent="{c["e"]}"{" data-ver=1" if c.get("url") or c.get("cod") else ""}{" data-img=1" if img else ""} style="--c:{COL[c["tema"]]};view-transition-name:c{n}"><div class="tapa3">{p}</div><div class="tx"><em>{c["tema"]}</em><b>{c["t"]}</b><span>{ent}</span><div>{v}</div></div></li>'
T=[("Hoy","Analista de datos, Dusakawi EPSI","Análisis, automatización y desarrollo de herramientas para la gestión en salud.",0),
("2018 – 2024","Ingeniero residente, interventor y auditor","Conectividad, obra pública y centros digitales. Control de equipos, materiales y contratistas.",0),
("2015 – 2018","Jefe de bodegas y maquinaria, Servimaq","Inventarios, logística, transporte de equipos y personal de bodega y mantenimiento.",1),
("2004 – 2015","Sistemas e interventoría","Hospital y Alcaldía de Agustín Codazzi, Ferretería Panasonic, Sitelsa y otras entidades.",0),
("2000 – 2003","Administrador de fábrica, Lácteos Perijá","Materias primas, producto terminado, proveedores, producción y personal.",1),
("1999","Auxiliar de inventario, Supermercado Mi Futuro","Conteos físicos, existencias y reposición.",1)]
html=f'''<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Nelson Ruiz, inventarios y datos</title>
<meta name="description" content="Portafolio de Nelson Javier Ruiz Lozano: gestión de inventarios y bodegas, análisis de datos y desarrollo de aplicaciones.">
<meta name="claude:search" content="Portafolio personal de Nelson Javier Ruiz Lozano. Una estantería de bodega en 3D muestra sus proyectos de inventarios, salud, finanzas y datos, con dos prototipos que se pueden usar, su trayectoria y su contacto."><link rel="stylesheet" href="css/base.css"><link rel="stylesheet" href="css/portada.css"></head><body>
<header><div class="ancho"><b>Nelson Ruiz Lozano</b><a href="#proyectos">Proyectos</a><a href="#trayectoria">Trayectoria</a><a href="#formacion">Formación</a><a href="#cursos">Cursos</a><a href="#contacto">Contacto</a></div></header>
<main><section class="hero"><svg id="onda" viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true"></svg><div class="ancho">
<div class="saludo"><div><div class="yo"><img src="img/nelson.jpg" alt="Foto de Nelson Javier Ruiz Lozano" width="291" height="368"><p><b>Nelson Javier Ruiz Lozano</b>Ingeniero de Sistemas<br>Especialista en Ciencia de Datos y Analítica</p></div>
<h1>Analizo los datos de una bodega porque ya dirigí una</h1>
<p class="lema">Construyo los tableros y sistemas que muestran qué se acaba, qué sobra y qué hay que comprar. Trabajo con Power BI, SQL, Python, Excel avanzado y R.</p>
<div class="acciones"><a class="boton" href="demos/bodega.html">Abrir el centro de control</a><a class="boton claro" href="Hoja-de-vida-Nelson-Ruiz.pdf" download>Descargar hoja de vida</a></div></div>
<div class="consola" id="consola"><h2>¿Qué se agota primero en la bodega?</h2><p>La misma pregunta, resuelta en cinco herramientas</p><div id="lengs" role="group" aria-label="Herramienta">{"".join(f'<button type="button" data-k="{k}" data-r="{r}" aria-pressed="false">{k}</button>' for k,r in HER)}</div>
<pre tabindex="0" aria-label="Código"><code id="codigo"></code></pre><p id="respaldo"></p><ol id="resp"></ol><small>Días que alcanza cada artículo, calculados ahora mismo con datos simulados.</small></div></div>
<dl class="hechos">{"".join(f"<div><dt>{a}</dt><dd>{b}</dd></div>" for a,b in HECHOS)}</dl></div>
<div class="piso"><div class="ancho"><h2>Tome un proyecto de la estantería</h2><nav class="estante" aria-label="Proyectos en la estantería"><div class="rack" id="rack"><i class="poste i fondo"></i><i class="poste d fondo"></i><i class="poste i"></i><i class="poste d"></i>
<div class="nivel">{"".join(map(caja,P[:5]))}</div><div class="nivel">{"".join(map(caja,P[5:]))}</div></div></nav></div></div></section>
<section class="zona" id="proyectos"><div class="ancho"><h2>Lo que he construido</h2><p>Cada proyecto dice cuál fue mi papel y si está en uso, es académico o es una demostración.</p>
<div class="filtro" role="group" aria-label="Filtrar proyectos">{"".join(f'<button type="button" data-f="{k}" aria-pressed="{"true" if k=="todos" else "false"}">{v}</button>' for k,v in [("todos","Todos"),("inventario","Inventarios y obras"),("finanzas","Finanzas"),("salud","Salud"),("datos","IA y datos")])}</div>
{"".join(map(pro,P))}</div></section>
<section class="zona tray" id="trayectoria"><div class="ancho"><h2>De la bodega al código</h2><p>En amarillo, mi experiencia directa en inventarios, bodegas y producción: más de siete años.</p><ol>{"".join(f'<li class="{"clave" if c else ""}"><span>{a}</span><div><b>{b}</b><br>{d}</div></li>' for a,b,d,c in T)}</ol></div></section>
<section class="zona" id="formacion"><div class="ancho"><h2>Formación</h2><p>Dos posgrados en curso, tres títulos y {len(C)} cursos, certificaciones y congresos. Pulse un diploma para verlo completo.</p>
<div class="curso-hoy"><div><b>Maestría en Ciencia de Datos y Analítica</b><span>UNAD. En curso desde junio de 2026</span></div><div><b>Especialización en Inteligencia Artificial</b><span>CUN. En curso desde junio de 2026</span></div></div>
<div class="diplomas">{"".join(diploma(*d) for d in DIP)}</div>
</div></section>
<section class="zona cursos-z" id="cursos"><div class="ancho"><h2>Mis cursos, en un tablero</h2><p>Lo construí con mis propios datos. Pulse un tema, un año o una entidad y todo lo demás se recalcula.</p>
<div class="kp"><div><b id="k-n">{len(C)}</b><span>cursos, certificaciones y congresos</span></div><div><b id="k-v"></b><span>se verifican en línea, por enlace o código</span></div><div><b id="k-c"></b><span>con el certificado a la vista</span></div><div><b id="k-r"></b><span>hechos en 2025 y 2026</span></div></div>
<div class="gr"><div><h3>Por tema</h3><div class="hb" id="g-tema"></div></div><div><h3>Por año</h3><div class="vb" id="g-anio"></div></div><div><h3>Por entidad</h3><div class="hb" id="g-ent"></div></div></div>
<div class="barra"><p id="que" role="status"></p><button type="button" class="boton claro" id="limpia" hidden>Quitar filtros</button></div>
<ul class="tarjetas">{"".join(curso(n,c) for n,c in enumerate(C))}</ul>
<button type="button" class="boton" id="mas">Ver los {len(C)}</button>
<p class="nota">Los códigos del SENA se consultan en la <a href="https://sis.senavirtual.edu.co/SIS2/index.php">Oficina Virtual del SENA</a>. En los diplomas se cubrió el número de cédula.</p></div></section>
<section class="zona"><div class="ancho"><h2>Lo que manejo</h2><ul class="manejo"><li><b>Bodega</b>Conteos, existencias, reposición, logística y personal.</li><li><b>Análisis</b>Excel avanzado, Power BI, Tableau, SQL, Python y R.</li><li><b>Desarrollo</b>Next.js, PostgreSQL, APIs y automatización de procesos.</li><li><b>Conducción e idioma</b>Licencia A2 y C2. Inglés intermedio.</li></ul></div></section>
<dialog id="visor" aria-label="Certificado"><button type="button" class="boton claro">Cerrar</button><img alt=""><p></p></dialog>
<section class="cierre" id="contacto"><div class="ancho"><h2>¿Hablamos de su bodega o de sus datos?</h2><div class="acciones"><a class="boton azul" href="mailto:ingenieronelson@hotmail.com">Escribir a ingenieronelson@hotmail.com</a><a class="boton claro" href="Hoja-de-vida-Nelson-Ruiz.pdf" download>Descargar hoja de vida</a></div></div></section></main>
<footer><div class="ancho">Nelson Javier Ruiz Lozano. Valledupar, Cesar, Colombia.</div></footer>
<script>
const fs=[...document.querySelectorAll('#proyectos .filtro button')],ps=[...document.querySelectorAll('.pro')];
const filtrar=f=>{{fs.forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===f));ps.forEach(p=>p.hidden=f!=='todos'&&p.dataset.cat!==f)}};
fs.forEach(b=>b.onclick=()=>filtrar(b.dataset.f));
document.querySelectorAll('.caja').forEach(c=>c.addEventListener('click',()=>filtrar('todos')));
const vi=document.getElementById('visor');document.querySelectorAll('.ver').forEach(b=>b.onclick=()=>{{const i=vi.querySelector('img');i.src=b.dataset.img;i.alt='Certificado: '+b.dataset.t;vi.querySelector('p').textContent=b.dataset.t;vi.showModal()}});
vi.onclick=e=>{{if(e.target===vi||e.target.closest('button'))vi.close()}};
const r=document.getElementById('rack');
if(matchMedia('(hover:hover) and (min-width:861px) and (prefers-reduced-motion:no-preference)').matches)r.parentElement.addEventListener('pointermove',e=>{{const b=r.parentElement.getBoundingClientRect();r.style.setProperty('--ry',((e.clientX-b.left)/b.width-.5)*22+'deg');r.style.setProperty('--rx',(6-((e.clientY-b.top)/b.height)*7)+'deg')}});
</script><script src="demos/bodega/datos.js"></script><script src="demos/bodega/calculos.js"></script><script src="demos/bodega/graficos.js"></script><script src="js/portada.js"></script><script src="js/formacion.js"></script></body></html>'''
open('index.html','w').write(html)

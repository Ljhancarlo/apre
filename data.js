window.CSS_DATA = {
  lessons: [
    {
      id: 'selectores',
      level: 'Básico',
      title: '1. Selectores, Colores y Tipografía',
      summary: 'CSS selecciona elementos HTML por etiqueta (p), por clase (.tarjeta) o por identificador único (#banner) para darles estilo.',
      points: [
        'Selector de etiqueta: h1 { color: blue; } aplica a todos los <h1>.',
        'Selector de clase (.boton): se reutiliza en muchos elementos.',
        'Selector de ID (#principal): apunta a un único elemento y tiene mayor prioridad.',
      ],
      sampleHtml: '<div class="tarjeta"><h2>Hola CSS3</h2><p>Aprende a diseñar webs modernas.</p><button class="btn">Explorar</button></div>',
      code: `.tarjeta {
  background: #0f172a;
  color: #f8fafc;
  padding: 20px;
  border-radius: 14px;
}
.btn {
  background: #3b82f6;
  color: white;
  border: none;
  padding: 10px 18px;
  border-radius: 8px;
  font-weight: bold;
}`,
    },
    {
      id: 'boxmodel',
      level: 'Básico',
      title: '2. El Modelo de Caja (Box Model)',
      summary: 'Todo elemento en CSS es una caja compuesta de Contenido → Padding (interior) → Border (borde) → Margin (exterior).',
      points: [
        'padding separa el texto del borde interno.',
        'margin separa una caja de otras cajas vecinas.',
        'box-sizing: border-box evita que el padding agrande inesperadamente el ancho.',
      ],
      sampleHtml: '<div class="caja">Caja 1 con padding y sombra</div><div class="caja">Caja 2 separada por margin</div>',
      code: `.caja {
  box-sizing: border-box;
  width: 260px;
  padding: 16px;
  margin-bottom: 14px;
  border: 2px solid #06b6d4;
  border-radius: 12px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.12);
}`,
    },
    {
      id: 'flexbox',
      level: 'Intermedio',
      title: '3. Flexbox: Alinear y Centrar en 1 Dimensión',
      summary: 'Flexbox es la herramienta favorita para barras de navegación, botones en fila y centrado perfecto horizontal y vertical.',
      points: [
        'display: flex convierte a los hijos en elementos flexibles en fila.',
        'justify-content alinea en el eje principal (center, space-between, flex-end).',
        'align-items alinea en el eje cruzado y gap separa los elementos limpiamente.',
      ],
      sampleHtml: '<nav class="barra"><div class="item">Inicio</div><div class="item">Cursos</div><div class="item">Contacto</div></nav>',
      code: `.barra {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  background: #0f172a;
  padding: 14px 20px;
  border-radius: 12px;
}
.item {
  background: #3b82f6;
  color: white;
  padding: 8px 14px;
  border-radius: 8px;
  font-weight: bold;
}`,
    },
    {
      id: 'grid',
      level: 'Intermedio',
      title: '4. CSS Grid: Cuadrículas de Filas y Columnas',
      summary: 'Grid permite construir galerías de tarjetas y paneles completos en 2 dimensiones con muy pocas líneas.',
      points: [
        'grid-template-columns: repeat(3, 1fr) crea 3 columnas iguales.',
        'repeat(auto-fit, minmax(120px, 1fr)) hace cuadrículas responsivas automáticamente.',
        'gap controla el espacio entre filas y columnas.',
      ],
      sampleHtml: '<div class="malla"><div class="card">1</div><div class="card">2</div><div class="card">3</div><div class="card">4</div><div class="card">5</div><div class="card">6</div></div>',
      code: `.malla {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}
.card {
  background: linear-gradient(135deg, #3b82f6, #06b6d4);
  color: white;
  padding: 24px;
  text-align: center;
  font-weight: bold;
  border-radius: 12px;
}`,
    },
    {
      id: 'hover-anim',
      level: 'Avanzado',
      title: '5. Pseudo-clases (:hover), Transiciones y Animaciones',
      summary: 'Dale vida a tus botones y tarjetas con transiciones suaves y animaciones @keyframes.',
      points: [
        ':hover aplica estilos cuando el usuario pasa el cursor encima.',
        'transition: all 0.25s ease hace que los cambios sean suaves en lugar de bruscos.',
        'transform: translateY(-4px) scale(1.03) eleva tarjetas con alto rendimiento.',
      ],
      sampleHtml: '<button class="boton-pro">Pasa el mouse por aquí</button>',
      code: `.boton-pro {
  background: #3b82f6;
  color: white;
  border: none;
  padding: 14px 26px;
  border-radius: 12px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  transition: transform 0.2s ease, background 0.2s ease;
}
.boton-pro:hover {
  background: #06b6d4;
  transform: translateY(-4px) scale(1.04);
}`,
    },
    {
      id: 'responsive',
      level: 'Avanzado',
      title: '6. Diseño Responsivo (@media) y Variables CSS',
      summary: 'Adapta tu página a celulares, tablets y computadoras usando Media Queries y variables reutilizables (:root).',
      points: [
        ':root { --primario: #3b82f6; } guarda colores globales y se leen con var(--primario).',
        '@media (max-width: 600px) cambia columnas o tamaños de letra en celulares.',
      ],
      sampleHtml: '<div class="panel">Cambia el ancho de tu pantalla para ver diseño adaptable</div>',
      code: `:root {
  --color-club: #3b82f6;
}
.panel {
  background: var(--color-club);
  color: white;
  padding: 20px;
  border-radius: 12px;
  font-weight: bold;
}
@media (max-width: 600px) {
  .panel { background: #8b5cf6; }
}`,
    },
  ],

  challenges: [
    {
      id: 'css1',
      title: 'Reto 1: Color de Fondo y Texto',
      desc: 'Dale a .caja un fondo oscuro (background) y texto blanco (color: white o #fff).',
      hint: '.caja { background: #1e293b; color: white; padding: 16px; }',
      html: '<div class="caja">¡Estílame con CSS!</div>',
      starter: '.caja {\n  padding: 16px;\n}\n',
      check: (css) => /background/i.test(css) && /color\s*:\s*(white|#fff|#ffffff|rgb)/i.test(css),
    },
    {
      id: 'css2',
      title: 'Reto 2: Botón Redondeado con Sombra',
      desc: 'Aplica border-radius y box-shadow a .boton para que parezca un botón moderno.',
      hint: '.boton { border-radius: 12px; box-shadow: 0 6px 16px rgba(0,0,0,0.2); }',
      html: '<button class="boton">Botón Moderno</button>',
      starter: '.boton {\n  background: #3b82f6;\n  color: white;\n  border: none;\n  padding: 12px 22px;\n}\n',
      check: (css) => /border-radius\s*:/i.test(css) && /box-shadow\s*:/i.test(css),
    },
    {
      id: 'css3',
      title: 'Reto 3: Centrar con Flexbox',
      desc: 'Usa display: flex y justify-content: center en .contenedor para centrar los 3 círculos.',
      hint: '.contenedor { display: flex; justify-content: center; gap: 12px; }',
      html: '<div class="contenedor"><div class="bola">1</div><div class="bola">2</div><div class="bola">3</div></div>',
      starter: '.contenedor {\n  border: 2px dashed #94a3b8;\n  padding: 20px;\n}\n.bola {\n  width: 48px; height: 48px; border-radius: 50%;\n  background: #06b6d4; color: white; display: grid; place-items: center; font-weight: bold;\n}\n',
      check: (css) => /display\s*:\s*flex/i.test(css) && /justify-content\s*:\s*center/i.test(css),
    },
    {
      id: 'css4',
      title: 'Reto 4: Cuadrícula de 3 Columnas (Grid)',
      desc: 'Convierte .galeria en CSS Grid con display: grid y grid-template-columns.',
      hint: '.galeria { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }',
      html: '<div class="galeria"><div class="item">A</div><div class="item">B</div><div class="item">C</div><div class="item">D</div><div class="item">E</div><div class="item">F</div></div>',
      starter: '.galeria {\n  /* Agrega display: grid y grid-template-columns */\n}\n.item {\n  background: #3b82f6; color: white; padding: 18px; text-align: center; border-radius: 8px; font-weight: bold;\n}\n',
      check: (css) => /display\s*:\s*grid/i.test(css) && /grid-template-columns\s*:/i.test(css),
    },
    {
      id: 'css5',
      title: 'Reto 5: Efecto Interactivo al Pasar el Mouse (:hover)',
      desc: 'Agrega una regla .tarjeta:hover con transition para cambiar su color o moverla con transform.',
      hint: '.tarjeta { transition: all 0.2s; } .tarjeta:hover { transform: scale(1.05); background: #06b6d4; }',
      html: '<div class="tarjeta">Pasa el cursor encima</div>',
      starter: '.tarjeta {\n  width: 220px; padding: 20px; background: #1e293b; color: white; border-radius: 12px; cursor: pointer;\n}\n',
      check: (css) => /:hover/i.test(css) && /transition\s*:/i.test(css),
    },
    {
      id: 'css6',
      title: 'Reto 6: Espacio Interior y Exterior (Box Model)',
      desc: 'Dale a .aviso tanto padding como margin y un border visible.',
      hint: '.aviso { padding: 18px; margin: 20px; border: 3px solid #3b82f6; }',
      html: '<div class="aviso">Caja con Box Model completo</div>',
      starter: '.aviso {\n  background: #eff6ff;\n}\n',
      check: (css) => /padding\s*:/i.test(css) && /margin\s*:/i.test(css) && /border\s*:/i.test(css),
    },
    {
      id: 'css7',
      title: 'Reto 7: Degradado (Gradient)',
      desc: 'Aplica un linear-gradient como fondo de .banner.',
      hint: '.banner { background: linear-gradient(135deg, #3b82f6, #06b6d4); }',
      html: '<div class="banner">Club Deportivo · Banner CSS</div>',
      starter: '.banner {\n  color: white; padding: 28px; border-radius: 14px; font-weight: bold; font-size: 20px;\n}\n',
      check: (css) => /linear-gradient\s*\(/i.test(css),
    },
    {
      id: 'css8',
      title: 'Reto 8: Variables CSS (:root)',
      desc: 'Define una variable en :root (ej. --principal: #3b82f6;) y úsala con var(--principal).',
      hint: ':root { --principal: #3b82f6; } .chip { background: var(--principal); }',
      html: '<span class="chip">Etiqueta con Variable CSS</span>',
      starter: '/* Crea :root con tu variable y úsala en .chip */\n.chip {\n  color: white; padding: 10px 18px; border-radius: 999px; display: inline-block; font-weight: bold;\n}\n',
      check: (css) => /:root/i.test(css) && /--[a-z0-9-]+/i.test(css) && /var\s*\(--/i.test(css),
    },
  ],

  dictionary: [
    { prop: 'color', cat: 'Colores y Texto', what: 'Color del texto del elemento.', use: 'Cambia el color de letras, íconos de texto y enlaces usando nombres, #hex, rgb() o hsl().', example: 'h1 { color: #3b82f6; }', keywords: 'color letra texto fuente pintar' },
    { prop: 'background / background-color', cat: 'Colores y Texto', what: 'Fondo del elemento.', use: 'Asigna un color sólido, un degradado linear-gradient() o una imagen de fondo (url()).', example: '.hero { background: linear-gradient(135deg, #0f172a, #3b82f6); }', keywords: 'fondo color degradado imagen atras' },
    { prop: 'font-size', cat: 'Colores y Texto', what: 'Tamaño de la tipografía.', use: 'Controla qué tan grande o pequeño se ve el texto (px, rem, em, clamp()).', example: 'p { font-size: 16px; }\nh1 { font-size: 2.2rem; }', keywords: 'tamaño letra grande pequeño texto' },
    { prop: 'font-weight', cat: 'Colores y Texto', what: 'Grosor del texto.', use: 'Hace las letras más finas (300), normales (400) o negritas (700, 800, bold).', example: '.titulo { font-weight: 800; }', keywords: 'negrita bold grosor letra' },
    { prop: 'font-family', cat: 'Colores y Texto', what: 'Tipo de letra (fuente).', use: 'Define la tipografía y fuentes de respaldo si la principal no está disponible.', example: 'body { font-family: "Segoe UI", Arial, sans-serif; }', keywords: 'fuente tipografia letra arial' },
    { prop: 'text-align', cat: 'Colores y Texto', what: 'Alineación horizontal del texto.', use: 'Alinea el texto a la izquierda (left), centro (center), derecha (right) o justificado.', example: 'h1 { text-align: center; }', keywords: 'centrar alinear texto izquierda derecha' },
    { prop: 'line-height', cat: 'Colores y Texto', what: 'Altura de línea (interlineado).', use: 'Da respiro vertical entre líneas de un párrafo para facilitar la lectura (ej. 1.5).', example: 'p { line-height: 1.6; }', keywords: 'interlineado espacio lineas lectura' },
    { prop: 'text-decoration', cat: 'Colores y Texto', what: 'Decoración del texto (subrayado/tachado).', use: 'Se usa muchísimo como text-decoration: none para quitar la línea azul de los enlaces <a>.', example: 'a { text-decoration: none; }', keywords: 'subrayado quitar linea enlace tachado' },
    { prop: 'text-transform', cat: 'Colores y Texto', what: 'Transforma mayúsculas y minúsculas.', use: 'Convierte texto a MAYÚSCULAS (uppercase), minúsculas (lowercase) o Tipo Título (capitalize).', example: '.badge { text-transform: uppercase; }', keywords: 'mayusculas minusculas capitalizar' },
    { prop: 'margin', cat: 'Box Model', what: 'Margen EXTERIOR de un elemento.', use: 'Crea espacio POR FUERA del borde para separar una caja de otros elementos. margin: 0 auto centra bloques con ancho fijo.', example: '.card { margin: 16px auto; }', keywords: 'margen afuera separar espacio exterior centrar' },
    { prop: 'padding', cat: 'Box Model', what: 'Relleno INTERIOR de un elemento.', use: 'Crea espacio POR DENTRO entre el borde de la caja y su texto o contenido.', example: '.boton { padding: 10px 20px; }', keywords: 'relleno adentro espacio interior aire' },
    { prop: 'border', cat: 'Box Model', what: 'Borde alrededor de la caja.', use: 'Define grosor, estilo (solid, dashed, dotted) y color del contorno.', example: '.input { border: 2px solid #3b82f6; }', keywords: 'borde contorno linea marco' },
    { prop: 'border-radius', cat: 'Box Model', what: 'Redondeo de las esquinas.', use: 'Suaviza las esquinas de botones y tarjetas; border-radius: 50% convierte un cuadrado en un círculo perfecto.', example: '.avatar { border-radius: 50%; }\n.btn { border-radius: 10px; }', keywords: 'redondear esquinas circulo pill curva' },
    { prop: 'width / max-width', cat: 'Box Model', what: 'Ancho y ancho máximo.', use: 'Controla el ancho de un bloque; max-width: 1200px evita que la web se estire demasiado en monitores grandes.', example: '.container { width: 100%; max-width: 1200px; }', keywords: 'ancho tamaño horizontal contenedor' },
    { prop: 'height / min-height', cat: 'Box Model', what: 'Alto y alto mínimo.', use: 'Define la altura; min-height: 100vh hace que una sección ocupe al menos toda la pantalla.', example: '.hero { min-height: 100vh; }', keywords: 'alto altura pantalla completa vh' },
    { prop: 'box-sizing', cat: 'Box Model', what: 'Cómo se calcula el ancho total de una caja.', use: 'box-sizing: border-box incluye padding y border dentro del width para evitar desbordes.', example: '* { box-sizing: border-box; }', keywords: 'caja calculo ancho desborde' },
    { prop: 'box-shadow', cat: 'Efectos Visuales', what: 'Sombra exterior o interior de una caja.', use: 'Da profundidad y elevación a tarjetas, botones y ventanas modales.', example: '.card { box-shadow: 0 10px 25px rgba(0,0,0,0.15); }', keywords: 'sombra profundidad tarjeta elevacion' },
    { prop: 'opacity', cat: 'Efectos Visuales', what: 'Transparencia de un elemento (0 a 1).', use: '0 es completamente invisible, 0.5 semitransparente y 1 totalmente opaco.', example: '.deshabilitado { opacity: 0.5; }', keywords: 'transparencia invisible opaco claro' },
    { prop: 'filter / backdrop-filter', cat: 'Efectos Visuales', what: 'Filtros gráficos y efecto vidrio esmerilado.', use: 'Permite desenfocar (blur), oscurecer (brightness) o hacer cabeceras translúcidas modernas.', example: '.header { backdrop-filter: blur(8px); }', keywords: 'desenfoque blur vidrio brillo filtro' },
    { prop: 'cursor', cat: 'Efectos Visuales', what: 'Forma del puntero del mouse.', use: 'cursor: pointer muestra la manito indicando que un elemento es clicable.', example: 'button { cursor: pointer; }', keywords: 'mouse puntero manito clic' },
    { prop: 'overflow', cat: 'Box Model', what: 'Qué hacer cuando el contenido excede la caja.', use: 'hidden recorta el sobrante; auto agrega barras de desplazamiento (scroll) solo si hace falta.', example: '.tabla-wrap { overflow-x: auto; }', keywords: 'scroll desborde recortar ocultar barra' },
    { prop: 'display', cat: 'Layout', what: 'Modelo de visualización de la caja.', use: 'Los más usados: block, inline, flex (alinear en 1 eje), grid (cuadrícula 2D) y none (ocultar por completo).', example: '.menu { display: flex; }\n.oculto { display: none; }', keywords: 'mostrar ocultar bloque flex grid layout' },
    { prop: 'justify-content', cat: 'Flexbox', what: 'Alineación en el eje PRINCIPAL (horizontal en fila).', use: 'Valores clave: flex-start, center, flex-end, space-between (extremos), space-around.', example: '.nav { display: flex; justify-content: space-between; }', keywords: 'centrar horizontal flex distribuir espacio' },
    { prop: 'align-items', cat: 'Flexbox', what: 'Alineación en el eje CRUZADO (vertical en fila).', use: 'Alinea los hijos arriba (flex-start), al centro vertical (center) o abajo (flex-end).', example: '.nav { display: flex; align-items: center; }', keywords: 'centrar vertical flex alinear' },
    { prop: 'flex-direction', cat: 'Flexbox', what: 'Dirección de los elementos flexibles.', use: 'row los coloca en fila horizontal; column los apila en columna vertical.', example: '.lista { display: flex; flex-direction: column; }', keywords: 'fila columna direccion apilar' },
    { prop: 'flex-wrap', cat: 'Flexbox', what: 'Permite saltar a la siguiente línea.', use: 'flex-wrap: wrap evita que los botones se aplasten o se salgan en pantallas pequeñas.', example: '.tags { display: flex; flex-wrap: wrap; }', keywords: 'saltar linea responsivo envolver' },
    { prop: 'gap', cat: 'Flexbox', what: 'Separación uniforme entre hijos.', use: 'Funciona en Flexbox y Grid para separar tarjetas o botones sin usar márgenes complicados.', example: '.grid { display: flex; gap: 12px; }', keywords: 'espacio separacion entre elementos brecha' },
    { prop: 'grid-template-columns', cat: 'Grid', what: 'Define las columnas de una cuadrícula CSS Grid.', use: 'Usa fracciones (1fr) o repeat(auto-fit, minmax(220px, 1fr)) para cuadrículas responsivas.', example: '.cards { display: grid; grid-template-columns: repeat(3, 1fr); }', keywords: 'columnas cuadricula grid tabla tarjetas' },
    { prop: 'place-items', cat: 'Grid', what: 'Atajo para centrar horizontal y verticalmente.', use: 'Con display: grid; place-items: center; centras cualquier elemento en solo 2 líneas.', example: '.centro { display: grid; place-items: center; }', keywords: 'centrar perfecto atajo grid' },
    { prop: 'position', cat: 'Posicionamiento', what: 'Modo de posicionamiento del elemento.', use: 'relative (referencia), absolute (libre respecto al padre), fixed (fijo en pantalla) y sticky (se pega al hacer scroll).', example: '.header { position: sticky; top: 0; }', keywords: 'fijo pegajoso absoluto relativo flotante' },
    { prop: 'top / right / bottom / left', cat: 'Posicionamiento', what: 'Coordenadas de desplazamiento.', use: 'Ubican un elemento cuando position es relative, absolute, fixed o sticky.', example: '.badge { position: absolute; top: 8px; right: 8px; }', keywords: 'arriba abajo izquierda derecha coordenadas' },
    { prop: 'z-index', cat: 'Posicionamiento', what: 'Orden de capas (profundidad).', use: 'Controla qué elemento se dibuja encima de otro (ej. un modal con z-index: 100 sobre el menú).', example: '.modal { position: fixed; z-index: 100; }', keywords: 'capa encima delante atras superponer modal' },
    { prop: 'transition', cat: 'Animaciones', what: 'Suaviza el cambio entre dos estados CSS.', use: 'Hace que un cambio de color, tamaño o posición dure ej. 0.25s en vez de ser instantáneo.', example: '.btn { transition: all 0.2s ease; }', keywords: 'suave animar transicion efecto hover' },
    { prop: 'transform', cat: 'Animaciones', what: 'Mueve, escala, rota o inclina un elemento.', use: 'translateY(-4px) sube el elemento, scale(1.05) lo agranda, rotate(10deg) lo gira.', example: '.card:hover { transform: translateY(-4px); }', keywords: 'mover agrandar rotar girar escalar' },
    { prop: '@keyframes y animation', cat: 'Animaciones', what: 'Animaciones continuas o por pasos.', use: 'Define fotogramas clave (0% a 100%) para pulsos, cargas o entradas animadas.', example: '@keyframes pulso { 50% { opacity: 0.6; } }\n.vivo { animation: pulso 2s infinite; }', keywords: 'animacion infinito bucle movimiento keyframes' },
    { prop: ':hover / :focus / :active', cat: 'Selectores', what: 'Pseudo-clases de interacción del usuario.', use: ':hover al pasar el mouse, :focus al escribir en un input, :active al mantener clic.', example: 'input:focus { border-color: #06b6d4; }', keywords: 'mouse clic enfocar estado interactivo' },
    { prop: '@media', cat: 'Responsivo', what: 'Media Queries para diseño adaptable.', use: 'Aplica estilos distintos según el ancho de pantalla (celular, tablet o monitor).', example: '@media (max-width: 768px) { .grid { grid-template-columns: 1fr; } }', keywords: 'celular movil tablet pantalla responsivo adaptar' },
    { prop: ':root y var(--nombre)', cat: 'Responsivo', what: 'Variables nativas de CSS.', use: 'Guardas colores o tamaños una sola vez en :root y los reutilizas en toda la hoja de estilos.', example: ':root { --azul: #3b82f6; }\nh1 { color: var(--azul); }', keywords: 'variable tema color global reutilizar' },
    { prop: 'object-fit', cat: 'Efectos Visuales', what: 'Ajuste de imágenes y videos en su marco.', use: 'object-fit: cover rellena un círculo o banner sin deformar ni aplastar la foto.', example: 'img.avatar { width: 64px; height: 64px; object-fit: cover; }', keywords: 'foto imagen deformar recortar avatar ajustar' },
  ],

  flexLevels: [
    { goal: 'Lleva el cohete 🚀 al CENTRO horizontal (arriba).', count: 1, target: { justifyContent: 'center', alignItems: 'flex-start', flexDirection: 'row' } },
    { goal: 'Lleva el cohete 🚀 al CENTRO PERFECTO (horizontal y vertical).', count: 1, target: { justifyContent: 'center', alignItems: 'center', flexDirection: 'row' } },
    { goal: 'Lleva el cohete 🚀 a la esquina INFERIOR DERECHA.', count: 1, target: { justifyContent: 'flex-end', alignItems: 'flex-end', flexDirection: 'row' } },
    { goal: 'Separa los 2 cohetes a los EXTREMOS (izquierda y derecha) centrados verticalmente.', count: 2, target: { justifyContent: 'space-between', alignItems: 'center', flexDirection: 'row' } },
    { goal: 'Apila los 2 cohetes en COLUMNA y céntralos en el tablero.', count: 2, target: { justifyContent: 'center', alignItems: 'center', flexDirection: 'column' } },
    { goal: 'Coloca los 2 cohetes en COLUMNA pegados abajo a la derecha.', count: 2, target: { justifyContent: 'flex-end', alignItems: 'flex-end', flexDirection: 'column' } },
  ],

  quiz: [
    { q: '¿Qué propiedad crea espacio INTERIOR entre el borde de un botón y su texto?', opts: ['margin', 'padding', 'gap', 'border'], ans: 1, exp: 'padding es el espacio interior; margin es el espacio exterior fuera del borde.' },
    { q: '¿Qué valor de border-radius convierte un cuadrado en un círculo perfecto?', opts: ['10px', '50%', '100px solid', 'circle'], ans: 1, exp: 'border-radius: 50% en un elemento con igual width y height crea un círculo perfecto.' },
    { q: 'En Flexbox (fila), ¿qué propiedad alinea los elementos HORIZONTALMENTE?', opts: ['align-items', 'justify-content', 'flex-wrap', 'text-align'], ans: 1, exp: 'justify-content controla el eje principal (horizontal cuando flex-direction es row).' },
    { q: '¿Cómo quitas el subrayado por defecto de los enlaces <a>?', opts: ['underline: none;', 'text-decoration: none;', 'font-style: normal;', 'border: none;'], ans: 1, exp: 'text-decoration: none elimina la línea inferior de los hipervínculos.' },
    { q: '¿Qué propiedad hace que un modal aparezca ENCIMA de otros elementos posicionados?', opts: ['layer', 'z-index', 'elevation', 'top-most'], ans: 1, exp: 'z-index controla el orden de apilamiento en capas (un número mayor va encima).' },
    { q: '¿Qué regla de CSS evita que una foto se aplaste o deforme dentro de un avatar circular?', opts: ['image-fix: auto', 'object-fit: cover', 'background-size: auto', 'overflow: scroll'], ans: 1, exp: 'object-fit: cover recorta proporcionalmente la imagen para llenar el contenedor sin estirarla.' },
    { q: '¿Cuál selector apunta a una CLASE llamada "tarjeta"?', opts: ['#tarjeta', '.tarjeta', '*tarjeta', '@tarjeta'], ans: 1, exp: 'Las clases usan punto (.tarjeta) y los IDs usan numeral (#tarjeta).' },
    { q: '¿Para qué sirve @media (max-width: 768px) en CSS?', opts: ['Insertar videos', 'Aplicar estilos específicos para celulares/tablets', 'Importar fuentes', 'Crear sombras'], ans: 1, exp: 'Las Media Queries adaptan el diseño cuando el ancho de la pantalla es igual o menor al indicado.' },
    { q: '¿Qué hace box-sizing: border-box?', opts: ['Agrega borde automático', 'Incluye padding y border dentro del width total', 'Centra la caja', 'Oculta el margen'], ans: 1, exp: 'Con border-box, una caja de width: 200px siempre mide 200px exactos aunque le pongas padding.' },
    { q: '¿Qué pseudo-clase se activa al pasar el cursor del mouse por encima de un botón?', opts: [':click', ':over', ':hover', ':active'], ans: 2, exp: ':hover aplica los estilos mientras el puntero está sobre el elemento.' },
  ],

  guessGames: [
    { prompt: '¿Qué propiedad redondea las esquinas de esta caja?', answers: ['border-radius'], demoHtml: '<div style="background:#3b82f6;color:#fff;padding:16px 28px;border-radius:28px;font-weight:bold">Esquinas redondeadas</div>', exp: 'border-radius controla el radio de curvatura de las esquinas.' },
    { prompt: '¿Qué propiedad agrega esta sombra suave debajo de la tarjeta?', answers: ['box-shadow'], demoHtml: '<div style="background:#fff;border:1px solid #e2e8f0;padding:18px 28px;border-radius:12px;box-shadow:0 14px 28px rgba(15,23,42,0.28);font-weight:bold">Tarjeta con sombra</div>', exp: 'box-shadow dibuja sombras alrededor de cualquier caja.' },
    { prompt: '¿Qué propiedad cambia el color del TEXTO a azul?', answers: ['color'], demoHtml: '<div style="color:#2563eb;font-size:22px;font-weight:800">Texto Azul</div>', exp: 'color define el color del texto (no font-color).' },
    { prompt: '¿Qué propiedad hace que un elemento sea semitransparente (0 a 1)?', answers: ['opacity'], demoHtml: '<div style="background:#3b82f6;color:#fff;padding:14px 24px;border-radius:10px;opacity:0.4;font-weight:bold">40% visible</div>', exp: 'opacity: 0.4 reduce la visibilidad al 40%.' },
    { prompt: '¿Qué propiedad añade espacio INTERIOR alrededor del texto dentro del borde?', answers: ['padding'], demoHtml: '<div style="border:3px solid #06b6d4;padding:24px 36px;background:#ecfeff;font-weight:bold">Mucho aire interior</div>', exp: 'padding crea espacio entre el contenido y el borde.' },
    { prompt: '¿Qué propiedad convierte el puntero del mouse en una "manito" clicable?', answers: ['cursor'], demoHtml: '<button style="cursor:pointer;background:#0f172a;color:#fff;border:none;padding:12px 22px;border-radius:10px;font-weight:bold">Pasa el mouse (manito)</button>', exp: 'cursor: pointer muestra el ícono de mano indicando que se puede hacer clic.' },
    { prompt: '¿Qué propiedad separa uniformemente los elementos hijos en Flexbox o Grid?', answers: ['gap'], demoHtml: '<div style="display:flex;gap:18px"><span style="background:#3b82f6;color:#fff;padding:10px 14px;border-radius:8px">A</span><span style="background:#06b6d4;color:#fff;padding:10px 14px;border-radius:8px">B</span><span style="background:#8b5cf6;color:#fff;padding:10px 14px;border-radius:8px">C</span></div>', exp: 'gap define la separación limpia entre columnas y filas.' },
    { prompt: '¿Qué propiedad cambia el texto a MAYÚSCULAS automáticamente?', answers: ['text-transform'], demoHtml: '<div style="text-transform:uppercase;font-weight:800;letter-spacing:1px;color:#0f172a">texto transformado</div>', exp: 'text-transform: uppercase convierte cualquier texto a mayúsculas.' },
  ],
};

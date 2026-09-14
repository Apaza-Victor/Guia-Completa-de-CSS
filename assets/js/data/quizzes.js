/* ══════════════════════════════════════
   CSS MASTER GUIDE · QUIZZES DATA
   Quizzes por lección + Selector Game.
══════════════════════════════════════ */

// ── QUIZ DATA ──────────────────────────────
const QUIZZES = {
  intro:[
    {q:'¿Qué significa CSS?',opts:['Cascading Style Sheets','Creative Style System','Custom Sheet Syntax','Code Style Standard'],ans:0,exp:'CSS = Cascading Style Sheets (Hojas de Estilo en Cascada).'},
    {q:'¿Cuál es la forma RECOMENDADA de incluir CSS?',opts:['Atributo style en HTML','Tag style en el body','Archivo .css externo con link','Directamente en el HTML'],ans:2,exp:'El archivo externo es la práctica más mantenible y permite caché del navegador.'},
    {q:'¿Qué significa "en cascada"?',opts:['Se carga de arriba a abajo','En conflicto gana la regla más específica','Solo funciona en Chrome','El CSS fluye como agua'],ans:1,exp:'En conflicto, gana la regla más específica; en empate, la última definida.'},
  ],
  selectores:[
    {q:'¿Qué selector tiene MAYOR especificidad?',opts:['p','#id','.clase','*'],ans:1,exp:'Los IDs tienen especificidad (0,1,0,0) — mayor que clases (0,0,1,0) y elementos (0,0,0,1).'},
    {q:'¿Qué selecciona "div > p"?',opts:['Todos los p dentro de div','Solo los p hijos DIRECTOS de div','El primer p de un div','Los p después de div'],ans:1,exp:'El selector > selecciona solo hijos directos, no descendientes en niveles más profundos.'},
    {q:'¿Cuál selector aplica a elementos con atributo href?',opts:['a.href','a[href]','a:href','a#href'],ans:1,exp:'La notación [atributo] selecciona elementos que tienen ese atributo HTML.'},
  ],
  flexbox:[
    {q:'¿Qué propiedad alinea items en el eje PRINCIPAL?',opts:['align-items','align-content','justify-content','flex-direction'],ans:2,exp:'justify-content distribuye el espacio en el eje principal (horizontal por defecto con row).'},
    {q:'¿Qué valor de flex-direction apila elementos en columna?',opts:['row','column','flex','grid'],ans:1,exp:'flex-direction: column hace que los items se apilen verticalmente.'},
    {q:'¿Qué propiedad controla el espacio entre flex items?',opts:['margin','padding','gap','space'],ans:2,exp:'gap controla el espacio entre filas y columnas tanto en Flexbox como en Grid.'},
  ],
  responsive:[
    {q:'¿Qué breakpoint corresponde a tablets en Bootstrap 5?',opts:['576px','768px','992px','1200px'],ans:1,exp:'md comienza en 768px y aplica a tablets. sm es 576px para móviles grandes.'},
    {q:'¿Qué enfoque es "Mobile First"?',opts:['Diseñar para desktop primero','Diseñar para móvil y escalar con min-width','Diseñar dos versiones distintas','No usar media queries'],ans:1,exp:'Mobile First: base para móvil, escala hacia pantallas mayores con min-width.'},
    {q:'¿Qué at-rule declara un punto de ruptura?',opts:['@breakpoint','@screen','@media','@viewport'],ans:2,exp:'@media es la at-rule que contiene las condiciones del punto de ruptura responsive.'},
  ],
  funciones:[
    {q:'¿Qué hace clamp(1rem, 3vw, 2rem)?',opts:['Siempre devuelve 3vw','Devuelve 3vw pero nunca menos de 1rem ni más de 2rem','Devuelve el mayor entre 1rem y 2rem','Solo funciona en Grid'],ans:1,exp:'clamp(min, preferred, max): el valor preferido acotado entre mínimo y máximo.'},
    {q:'¿Para qué sirve calc()?',opts:['Calcular colores','Operar con unidades CSS mixtas','Solo sumar porcentajes','Calcular especificidad'],ans:1,exp:'calc() permite operaciones matemáticas con diferentes unidades: calc(100% - 2rem).'},
    {q:'¿Qué unidad es exclusiva de CSS Grid?',opts:['rem','vw','fr','%'],ans:2,exp:'fr (fracción) representa una fracción del espacio disponible, exclusiva de Grid.'},
  ],
  reset:[
    {q:'¿Por qué se usa un reset CSS?',opts:['Para que el sitio sea más rápido','Porque los navegadores aplican estilos por defecto que varían entre ellos','Para eliminar todo el CSS que no uses','Por obligación de W3C'],ans:1,exp:'Los navegadores tienen estilos de user agent distintos; el reset los iguala para partir de cero.'},
    {q:'¿Cuál es la línea más importante de un reset moderno?',opts:['margin: 0','font: inherit','box-sizing: border-box','display: block'],ans:2,exp:'box-sizing: border-box hace que el padding y borde se incluyan en el width, evitando desbordes.'},
  ],
  contain:[
    {q:'¿Qué hace content-visibility: auto?',opts:['Elimina el contenido fuera de pantalla','No renderiza el contenido fuera de la pantalla hasta que se vuelve visible','Aplica display:none al padre','Optimiza solo imágenes'],ans:1,exp:'El contenido off-screen no se renderiza hasta acercarse: lazy rendering nativa.'},
    {q:'¿Qué contrapartida tiene content-visibility: auto?',opts:['No funciona en móviles','Rompe el box model','El scroll puede saltar si no se reserva tamaño con contain-intrinsic-size','Aumenta el peso del CSS'],ans:2,exp:'Sin contain-intrinsic-size el contenido no tiene altura reservada y el scroll o el find pueden fallar.'},
  ],
  variablefonts:[
    {q:'Ventaja principal de una variable font:',opts:['Gratis','Un solo archivo con múltiples pesos y estilos','Más compatible','Colores en la fuente'],ans:1,exp:'Todos los ejes (peso, ancho, inclinación…) viven en un único archivo interpolable.'},
    {q:'¿Qué propiedad controla los ejes extras como wdth?',opts:['font-weight','font-stretch','font-variation-settings','font-size'],ans:2,exp:'font-variation-settings: \'wght\' 720, \'wdth\' 90 controla los ejes variables.'},
  ],
  layers:[
    {q:'¿Qué gana en @layer reset, base, components, utilities?',opts:['reset','base','components','utilities'],ans:3,exp:'La última capa gana sobre las anteriores; aquí utilities tiene la máxima prioridad.'},
    {q:'¿Qué ocurre con el CSS declarado FUERA de cualquier @layer?',opts:['Siempre pierde','Gana a todas las capas','Se ignora','Genera un error'],ans:1,exp:'El CSS sin capa se procesa con la prioridad más alta, por encima de todas las capas.'},
  ],
  containerqueries:[
    {q:'¿Qué propiedad convierte un elemento en contenedor para queries?',opts:['display: container','container-type: inline-size','contain: block','isolation: isolate'],ans:1,exp:'container-type: inline-size (o container: card / inline-size) activa el contenedor.'},
    {q:'Unidad relativa al contenedor en su eje inline:',opts:['vw','cqb','cqi','%'],ans:2,exp:'cqi = 1% del tamaño inline del contenedor; cqb es el tamaño de block.'},
  ],
  listas:[
    {q:'¿Qué propiedad define el estilo del marcador (viñeta/punto) de una lista?',opts:['marker-style','list-style-type','bullet-type','list-marker'],ans:1,exp:'list-style-type controla disc, circle, square, decimal, lower-roman, lower-alpha…'},
    {q:'¿Qué pseudo-elemento permite personalizar el marcador de cada item?',opts:['::bullet','::marker','::item','::prefix'],ans:1,exp:'::marker estiliza el marcador con color, font, y content.'},
  ],
  tablas:[
    {q:'¿Qué propiedad une los bordes de celdas adyacentes para evitar doble borde?',opts:['border-merge','border-collapse','border-combine','collapse-border'],ans:1,exp:'border-collapse: collapse une los bordes de la tabla, th y td en uno solo.'},
    {q:'¿Cómo se pintan las filas zebra?',opts:['table:nth-row(2)','tr:even','tbody tr:nth-child(even)','tr{zebra}'],ans:2,exp:'tbody tr:nth-child(even) selecciona las filas pares del cuerpo de la tabla.'},
  ],
  floats:[
    {q:'¿Cuál era el uso histórico principal de float?',opts:['Crear tablas','Hacer que el texto fluya alrededor de una imagen','Centrar elementos','Crear animaciones'],ans:1,exp:'float nació para que el texto rodee imágenes, como en las revistas digitales.'},
    {q:'¿Qué hace clear: both?',opts:['Limpiar el caché del navegador','Bajar el elemento por debajo de los floats anteriores','Eliminar la animación','Fijar el elemento a la esquina'],ans:1,exp:'clear: both empuja el elemento a una nueva línea, debajo de los elementos flotados previos.'},
  ],
  imagenes:[
    {q:'¿Para qué sirve el atributo srcset?',opts:['Elegir la fuente tipográfica','Ofrecer varias versiones de la misma imagen','Fijar la imagen en px','Cargar imágenes en 3D'],ans:1,exp:'srcset ofrece versiones por densidad (1x/2x) o por ancho en píxeles (480w, 800w…).'},
    {q:'Diferencia clave de picture frente a img:',opts:['picture no lleva img dentro','picture permite art direction y formatos con source','picture pesa menos','Son exactamente iguales'],ans:1,exp:'picture combina source con media/type y un img de respaldo, obligatorio siempre.'},
  ],
  sombras:[
    {q:'Orden de valores de box-shadow:',opts:['blur, x, y, color','x, y, blur, color','color, x, blur, y','x, color, y, blur'],ans:1,exp:'box-shadow: offset-x, offset-y, blur, color; después puede ir spread e inset.'},
    {q:'¿Qué palabra clave mete la sombra hacia dentro de la caja?',opts:['inside','inner','inset','inward'],ans:2,exp:'inset, al inicio de la lista de valores, invierte la sombra hacia el interior de la caja.'},
    {q:'¿Cuál sigue la forma real de una imagen con zonas transparentes?',opts:['box-shadow','filter: drop-shadow()','shadow()','text-shadow'],ans:1,exp:'drop-shadow() se adapta al recorte de la imagen; box-shadow sigue la caja rectangular.'},
  ],
  gradientes:[
    {q:'¿Qué función de gradiente avanza en línea recta según un ángulo?',opts:['radial-gradient','conic-gradient','linear-gradient','repeating-gradient'],ans:2,exp:'linear-gradient(90deg, a, b) cambia de color en línea recta, por el ángulo indicado.'},
    {q:'Un gradiente que se expande concéntricamente desde un punto, ¿qué función usa?',opts:['linear-gradient','radial-gradient','circle-gradient','conic-gradient'],ans:1,exp:'radial-gradient(circle at x y, …) se expande desde un punto central.'},
    {q:'¿Cómo se crea un patrón a rayas con CSS?',opts:['conic-gradient','repeating-linear-gradient con color-stops','linear-gradient con 2 colores','background-stripes'],ans:1,exp:'repeating-linear-gradient repite sus color-stops para construir rayas continuas.'},
  ],
  darkmode:[
    {q:'¿Qué media query detecta la preferencia de tema del usuario?',opts:['@media (theme: dark)','@media (prefers-color-scheme: dark)','@media (dark-mode)','@media (color: dark)'],ans:1,exp:'prefers-color-scheme refleja el tema del sistema operativo (light o dark).'},
    {q:'¿Qué función elige un color según el esquema de color activo?',opts:['theme()','light-dark()','dark()','contrast()'],ans:1,exp:'light-dark(claro, oscuro) devuelve el primer color en esquema claro y el segundo en oscuro.'},
  ],
  scope:[
    {q:'¿Qué limita @scope?',opts:['El tamaño de la fuente','El alcance de una regla a un subárbol del DOM','La cantidad de colores','La velocidad de las animaciones'],ans:1,exp:'@scope (.card) { … } aplica sus reglas solo dentro del subárbol .card.'},
    {q:'La sintaxis @scope (.card) to (.inner):',opts:['Aplica solo dentro de .inner','Aplica en .card excepto el subárbol .inner','Requiere un solo selector','No permite límites'],ans:1,exp:'El "donut scope" excluye el subárbol indicado después de "to".'},
  ],
  arquitectura:[
    {q:'En BEM, ¿qué significa el doble guion bajo __?',opts:['Modificador','Elemento del bloque','Bloque','Utilidad'],ans:1,exp:'bloque__elemento: __ separa el elemento de su bloque (p. ej. .boton__icono).'},
    {q:'¿Qué metodología organiza el CSS en capas de Settings a Utilities?',opts:['SMACSS','OOCSS','BEM','ITCSS'],ans:3,exp:'ITCSS ordena en Settings, Tools, Generic, Elements, Objects, Components y Utilities.'},
  ],
  accesibilidad:[
    {q:'¿Qué pseudo-clase muestra el anillo de foco solo para navegación por teclado?',opts:[':hover',':focus',':focus-visible',':active'],ans:2,exp:':focus-visible aplica el estilo solo cuando el foco llega por teclado, no por clic.'},
    {q:'¿Por qué está mal outline: none sin alternativa?',opts:['No se puede quitar en CSS','Rompe la navegación por teclado (WCAG 2.4.7)','Cambia los colores de la web','No lo soporta Safari'],ans:1,exp:'Quitar el indicador de foco hace invisible dónde estás al navegar con la tecla Tab.'},
  ],
};

// ── VARIABLES QUIZ DATA ──────────────────
QUIZZES.variables = [
  {q:'¿Cómo se declara una variable CSS?',opts:['$primary: #3b82f6','var(--primary)','--primary: #3b82f6',':root { primary: #3b82f6 }'],ans:2,exp:'Las custom properties se declaran con dos guiones: --nombre: valor. Suelen ir en :root para ser globales.'},
  {q:'¿Cómo se usa una variable CSS?',opts:['$primary','var(--primary)','@primary','#{primary}'],ans:1,exp:'Las variables se referencian con la función var(): background: var(--primary).'},
  {q:'¿Qué hace var(--color, red)?',opts:['Siempre usa red','Usa --color si existe, si no, usa red (fallback)','Error de sintaxis','Solo funciona en :root'],ans:1,exp:'El segundo argumento de var() es el valor fallback usado si la variable no está definida.'},
];

// ── GRID QUIZ ────────────────────────────
QUIZZES.grid = [
  {q:'¿Qué valor crea columnas iguales que se ajustan solas?',opts:['repeat(3,1fr)','auto-fit','repeat(auto-fit,minmax(200px,1fr))','grid: auto'],ans:2,exp:'repeat(auto-fit, minmax(200px, 1fr)) crea columnas que se adaptan automáticamente al espacio disponible.'},
  {q:'¿Qué propiedad nombra un área del grid?',opts:['grid-column','grid-area','grid-name','grid-zone'],ans:1,exp:'grid-area asigna un nombre al elemento para usarlo con grid-template-areas.'},
  {q:'¿Cuántas dimensiones maneja CSS Grid?',opts:['Solo filas','Solo columnas','Dos: filas Y columnas','Depende del navegador'],ans:2,exp:'CSS Grid es bidimensional: maneja filas y columnas simultáneamente, a diferencia de Flexbox.'},
];

// ── SELECTOR GAME ─────────────────────────
const SEL_CHALLENGES = [
  {board:`&lt;ul&gt;
  &lt;<span class="hl" data-id="0">li</span>&gt;Primero&lt;/li&gt;
  &lt;li&gt;Segundo&lt;/li&gt;
  &lt;li&gt;Tercero&lt;/li&gt;
&lt;/ul&gt;`,q:'¿Qué selector aplica SOLO al primer li?',opts:['li','li:first-child','li:nth-child(1)','ambas b y c'],ans:3,exp:'Tanto li:first-child como li:nth-child(1) seleccionan el primer hijo de tipo li.'},
  {board:`&lt;div&gt;
  &lt;p&gt;Párrafo 1&lt;/p&gt;
  &lt;<span class="hl" data-id="1">span</span>&gt;Span&lt;/span&gt;
  &lt;<span class="hl" data-id="2">p</span>&gt;Párrafo 2&lt;/p&gt;
&lt;/div&gt;`,q:'¿Qué selector apunta al span Y al segundo párrafo?',opts:['div p','div *','div > *:not(:first-child)','div span, div p:last-child'],ans:2,exp:'div > *:not(:first-child) selecciona todos los hijos directos excepto el primero.'},
  {board:`&lt;a <span class="hl" data-id="3">href="https://css.com"</span>&gt;CSS&lt;/a&gt;
&lt;a href="#local"&gt;Local&lt;/a&gt;`,q:'¿Qué selector apunta al enlace externo (https)?',opts:['a[href]','a[href^="https"]','a:external','a[href*="http"]'],ans:1,exp:'El selector [href^="https"] selecciona atributos que EMPIEZAN con "https".'},
  {board:`&lt;ul&gt;
  &lt;li&gt;Uno&lt;/li&gt;
  &lt;<span class="hl">li</span>&gt;Dos&lt;/li&gt;
  &lt;li&gt;Tres&lt;/li&gt;
  &lt;<span class="hl">li</span>&gt;Cuatro&lt;/li&gt;
&lt;/ul&gt;`,q:'¿Qué selector apunta a los li pares (2 y 4)?',opts:['li:nth-child(2)','li:even','li:nth-child(2n)','li:nth-child(odd)'],ans:2,exp:'li:nth-child(2n) es equivalente a li:nth-child(even) y selecciona los hijos en posición par.'},
  {board:`&lt;input <span class="hl">type="text"</span> /&gt;
&lt;input type="email" /&gt;
&lt;input type="password" /&gt;`,q:'¿Qué selector apunta SOLO al input de texto?',opts:['input','input[type]','input[type="text"]','input:first-child'],ans:2,exp:'El selector de atributo exacto input[type="text"] apunta solo a inputs cuyo type sea exactamente "text".'},
];

// ── NEW SECTION QUIZ DATA ──────────────────
QUIZZES.unidades = [
  {q:'¿Qué unidad es relativa al font-size del root?',opts:['em','px','rem','%'],ans:2,exp:'rem = root em. Se calcula desde el font-size de <html>, no del elemento padre.'},
  {q:'¿Qué unidad reemplaza a 100vh en iOS Safari?',opts:['vw','dvh','vmax','svh'],ans:1,exp:'dvh (dynamic viewport height) ajusta la altura real visible, incluyendo/excluyendo la barra de direcciones.'},
  {q:'¿Qué unidad es exclusiva de CSS Grid?',opts:['fr','rem','vw','%'],ans:0,exp:'fr (fracción) representa una fracción del espacio disponible en Grid.'},
];
QUIZZES.scrollsnap = [
  {q:'¿Qué propiedad crea un carrusel que se engancha?',opts:['scroll-snap-type','scroll-behavior','overflow-x','snap-align'],ans:0,exp:'scroll-snap-type: x mandatory habilita el snap en el eje horizontal.'},
  {q:'¿Qué valor de snap permite enganchar solo si está cerca?',opts:['mandatory','proximity','auto','smooth'],ans:1,exp:'proximity engancha solo si el scroll está lo suficientemente cerca del snap point.'},
];
QUIZZES.nesting = [
  {q:'¿Qué símbolo se usa para referenciar al padre en CSS nesting?',opts:['@','#','$','&'],ans:3,exp:'El ampersand & referencia al selector padre, igual que en Sass/SCSS.'},
  {q:'¿Desde qué año CSS nesting tiene soporte completo?',opts:['2020','2022','2024','2026'],ans:2,exp:'CSS nesting nativo tiene soporte en todos los navegadores principales desde mediados de 2024.'},
];
QUIZZES.coloresmodernos = [
  {q:'¿Qué función mezcla dos colores directamente en CSS?',opts:['color-mix()','mix-blend-mode','blend()','merge()'],ans:0,exp:'color-mix(in espacio, colorA %, colorB %) mezcla valores de color con un peso por color.'},
  {q:'¿Qué espacio de color es perceptualmente uniforme?',opts:['hsl()','oklch()','hex','rgb()'],ans:1,exp:'oklch()/oklab() distribuyen el cambio visual uniformemente; hsl distorsiona la luminosidad percibida.'},
  {q:'¿Cómo se escribe un color relativo a una variable?',opts:['oklch(from var(--x) l c h)','var(--x, #fff)','rgb(var(--x))','color(from calc)'],ans:0,exp:'Con from se leen los canales del color de origen (l, c, h, r, g, b…) y se pueden operar con calc().'},
];
QUIZZES.modosfusion = [
  {q:'¿Qué modo de fusión aclara la imagen (como la luz de un proyector)?',opts:['multiply','screen','difference','darken'],ans:1,exp:'screen aclara: el resultado es más claro cuanto más claro es el píxel de arriba.'},
  {q:'¿Qué propiedad mezcla capas del MISMO fondo de un elemento?',opts:['mix-blend-mode','background-blend-mode','overlay','filter'],ans:1,exp:'background-blend-mode combina entre sí los background-image de un elemento (foto + gradiente = duotono).'},
  {q:'¿Qué propiedad limita la mezcla de los hijos a su contenedor?',opts:['overflow: hidden','isolation: isolate','position: relative','z-index: 0'],ans:1,exp:'isolation: isolate crea un grupo de apilamiento para que los blend de los hijos no se fuguen fuera.'},
];
QUIZZES.compatibilidad = [
  {q:'¿Qué regla aplica estilos solo si el navegador soporta una propiedad?',opts:['@media','@supports','@import','@layer'],ans:1,exp:'@supports (display: grid) {...} es el if de CSS: aplica el bloque solo cuando la declaración es válida.'},
  {q:'¿Cuál es el orden correcto con prefijos de vendedor?',opts:['Prefijo primero, estándar último','Solo el estándar','Prefijo al final','Usar !important'],ans:0,exp:'El navegador usa la última declaración que entiende, así que el estándar debe ir siempre al final.'},
  {q:'¿Qué media feature detecta si el dispositivo admite hover?',opts:['(pointer: fine)','(hover: hover)','(color: 8)','(any-hover: some)'],ans:1,exp:'(hover: hover) activa estilos :hover solo donde el puntero sí hace hover; en táctiles se pueden omitir.'},
];
QUIZZES.matematicas = [
  {q:'¿Qué función redondea un valor a un múltiplo exacto?',opts:['floor()','round()','ceil()','abs()'],ans:1,exp:'round(valor, paso) con estrategia nearest/up/down aproxima al múltiplo deseado (p.ej. round(74%, 16px)).'},
  {q:'¿Qué par de funciones posiciona un punto sobre un círculo?',opts:['sin() y cos()','min() y max()','pow() y sqrt()','mod() y rem()'],ans:0,exp:'x = cos(θ)·r e y = sin(θ)·r trazan un punto en la circunferencia.'},
  {q:'¿Qué función calcula la raíz de la suma de cuadrados de dos catetos?',opts:['sqrt(a+b)','hypot(a,b)','dist(a,b)','avg(a,b)'],ans:1,exp:'hypot(a,b) = sqrt(a²+b²), perfecta para calcular distancias reales en CSS.'},
];
QUIZZES.librerias = [
  {q:'¿Qué framework CSS ofrece componentes listos (btn, card, navbar) con grid de 12?',opts:['Tailwind CSS','Bootstrap','Pico.css','Open Props'],ans:1,exp:'Bootstrap es un component framework: añades clases como btn btn-primary y el componente aparece, sin escribir estilos.'},
  {q:'¿Qué caracteriza al enfoque utility-first de Tailwind CSS?',opts:['Componentes semánticos prehechos','Clases atómicas (p-4, bg-blue-600) que compones en el HTML','Solo estilos por media query','No permite clases en el HTML'],ans:1,exp:'Tailwind compón el diseño combinando utilidades sobre el elemento; la salida se purga para pesar solo lo usado.'},
  {q:'¿Cómo sobrescribes limpiamente un framework que ya está cargado?',opts:['Con !important en todas partes','Redefiniendo sus tokens (custom properties) o reordenando @layer','Creando estilos con especificidad máxima (id)','Descargándolo otra vez'],ans:1,exp:'Redefinir variables o declarar tu CSS en una @layer posterior deja que tu estilo gane sin guerras de especificidad.'},
];QUIZZES.headers = [
  {q:'¿Qué ventaja tiene position: sticky frente a fixed en una navbar?',opts:['No necesita z-index.','Sigue ocupando su espacio en el flujo y no tapa contenido.','Funciona siempre, incluso con overflow oculto.'],ans:1,exp:'Sticky mantiene el elemento en el flujo del documento, así que no superpone ni cubre el contenido al pegarse arriba.'},
  {q:'¿Qué combinador abre el menú móvil con el checkbox hack?',opts:['El descendiente simple.','El hermano general ~ junto a :checked.','El adyacente + sin :checked.'],ans:1,exp:'La sintaxis es input:checked ~ nav: al marcar el checkbox invisible, el panel hermano posterior se muestra.'},
  {q:'¿Qué atributo marca el enlace de la página actual en una nav?',opts:['aria-current="page"','target="_self"','rel="current"'],ans:0,exp:'aria-current="page" indica a lectores de pantalla y a CSS qué enlace corresponde a la página actual.'},
];
QUIZZES.cajas = [
  {q:'¿Cómo se centra horizontalmente un contenedor de ancho máximo?',opts:['Con text-align: center.','Con margin-inline: auto y max-width.','Forzando width: 100%.'],ans:1,exp:'margin-inline: auto reparte el espacio libre por igual a ambos lados y max-width limita el ancho.'},
  {q:'¿Qué efecto tiene box-sizing: border-box?',opts:['El ancho incluye padding y borde.','Elimina el padding del elemento.','Solo centra la caja.'],ans:0,exp:'Con border-box, el width indicado ya contiene content + padding + border, evitando desbordes.'},
  {q:'¿Qué empuja la acción de una tarjeta al fondo?',opts:['position: absolute; bottom: 0.','margin-top: auto en un contenedor flex en columna.','padding-bottom: auto.'],ans:1,exp:'En un .card con flex-direction: column, margin-top: auto consume el espacio libre y baja la acción.'},
];

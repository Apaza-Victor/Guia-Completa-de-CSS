/* ══════════════════════════════════════
   CSS MASTER GUIDE · JavaScript v2.0
══════════════════════════════════════ */

// ── SEARCH INDEX ──────────────────────────
const SECTIONS = [
{id:'intro',num:'01',label:'Introducción',level:'basic',icon:'fa-circle-info',page:'fundamentos',file:'introduccion.html',keywords:['qué es css','historia','cascada','incluir','link','style','inline','versiones']},
{id:'sintaxis',num:'02',label:'Sintaxis',level:'basic',icon:'fa-code',page:'fundamentos',file:'sintaxis.html',keywords:['selector','propiedad','valor','regla','comentario','punto y coma','llave']},
{id:'selectores',num:'03',label:'Selectores',level:'basic',icon:'fa-crosshairs',page:'fundamentos',file:'selectores.html',keywords:['universal','etiqueta','clase','id','descendiente','hijo','atributo','hermano','agrupacion','not']},
{id:'colores',num:'04',label:'Colores',level:'basic',icon:'fa-palette',page:'fundamentos',file:'colores.html',keywords:['rgb','rgba','hsl','hsla','hex','hexadecimal','oklch','opacity','color','transparente']},
{id:'tipografia',num:'05',label:'Tipografía',level:'basic',icon:'fa-font',page:'fundamentos',file:'tipografia.html',keywords:['font-family','font-size','font-weight','line-height','letter-spacing','text-align','text-transform','google fonts','clamp']},
{id:'reset',num:'06',label:'Reset & Normalize',level:'basic',icon:'fa-broom',page:'fundamentos',file:'reset.html',keywords:["reset","normalize","meyer reset","box-sizing","normalizar","estilos por defecto","user agent"]},
{id:'unidades',num:'07',label:'Unidades CSS',level:'basic',icon:'fa-ruler',page:'fundamentos',file:'unidades.html',keywords:['px','rem','em','vw','vh','vmin','vmax','fr','ch','cqi','unidades','dvh','svh','lvh']},
{id:'fontface',num:'08',label:'@font-face',level:'mid',icon:'fa-font',page:'lecciones',file:'font-face.html',keywords:['@font-face','font-display','swap','woff2','woff','fuente personalizada','google fonts','fuentes']},
{id:'variablefonts',num:'09',label:'Fuentes variables',level:'adv',icon:'fa-sliders',page:'lecciones',file:'variable-fonts.html',keywords:["variable fonts","font-variation-settings","wght","wdth","ital","opsz","fuentes variables","optical sizing"]},
{id:'opentype',num:'10',label:'OpenType & @font-palette',level:'adv',icon:'fa-text-height',page:'lecciones',file:'opentype.html',keywords:['font-variant','ligatures','tabular-nums','small-caps','font-palette','font-feature-settings','font-variation','opentype']},
{id:'textwrap',num:'11',label:'text-wrap & A11y',level:'mid',icon:'fa-paragraph',page:'lecciones',file:'text-wrap.html',keywords:['text-wrap','balance','pretty','prefers-reduced-motion','prefers-contrast','forced-colors','accesibilidad','a11y','content-visibility']},
{id:'listas',num:'12',label:'Listas',level:'basic',icon:'fa-list-ul',page:'lecciones',file:'listas.html',keywords:["list-style","list-style-type","::marker","marker","listas","ul","ol","viñetas","markers personalizados"]},
{id:'tablas',num:'13',label:'Tablas',level:'basic',icon:'fa-table',page:'lecciones',file:'tablas.html',keywords:["table","border-collapse","thead","tbody","th","td","zebra","striped","tablas","caption"]},
{id:'boxmodel',num:'14',label:'Box Model',level:'basic',icon:'fa-box',page:'layout',file:'box-model.html',keywords:['margin','padding','border','content','box-sizing','border-box','outline','width','height']},
{id:'display',num:'15',label:'Display',level:'basic',icon:'fa-table-cells',page:'layout',file:'display.html',keywords:['block','inline','inline-block','none','flex','grid','contents','display']},
{id:'position',num:'16',label:'Position',level:'mid',icon:'fa-location-dot',page:'layout',file:'position.html',keywords:['static','relative','absolute','fixed','sticky','z-index','inset','top','left','right','bottom']},
{id:'floats',num:'17',label:'Floats & Clear',level:'mid',icon:'fa-arrow-right-long',page:'lecciones',file:'floats.html',keywords:["float","clear","clearfix","floats","legacy","texto alrededor","layout antiguo"]},
{id:'flexbox',num:'18',label:'Flexbox',level:'mid',icon:'fa-arrows-left-right',page:'layout',file:'flexbox.html',keywords:['flex','flex-direction','justify-content','align-items','flex-wrap','gap','flex-grow','order','align-self','flex-basis']},
{id:'grid',num:'19',label:'CSS Grid',level:'mid',icon:'fa-border-all',page:'layout',file:'grid.html',keywords:['grid','grid-template-columns','grid-template-rows','grid-area','auto-fit','minmax','fr','gap','span','areas']},
{id:'subgrid',num:'20',label:'Subgrid',level:'adv',icon:'fa-border-all',page:'lecciones',file:'subgrid.html',keywords:['subgrid','grid-template-rows','grid-template-columns','grid-row','alineación','cards']},
{id:'multicolumn',num:'21',label:'Multi-column',level:'mid',icon:'fa-table-columns',page:'lecciones',file:'multicolumn.html',keywords:['columns','column-count','column-gap','column-rule','break-inside','periodico','revista']},
{id:'aspectratio',num:'22',label:'Aspect Ratio',level:'mid',icon:'fa-expand',page:'lecciones',file:'aspect-ratio.html',keywords:['aspect-ratio','video','imagen','responsive','proporcion','16/9','object-fit','object-position']},
{id:'contain',num:'23',label:'Contain & Content-visibility',level:'adv',icon:'fa-boxes-stacked',page:'lecciones',file:'contain.html',keywords:["contain","containment","layout","paint","size","style","content-visibility","performance","renderizado"]},
{id:'responsive',num:'24',label:'Responsive',level:'mid',icon:'fa-mobile-screen',page:'layout',file:'responsive.html',keywords:['media query','breakpoint','mobile first','viewport','min-width','max-width','orientation','tablet','movil']},
{id:'imagenes',num:'25',label:'Imágenes responsive',level:'mid',icon:'fa-images',page:'lecciones',file:'imagenes-responsive.html',keywords:["srcset","sizes","picture","img responsive","art direction","webp","lazy","imágenes responsive"]},
{id:'containerqueries',num:'26',label:'Container Queries',level:'adv',icon:'fa-compress',page:'lecciones',file:'container-queries.html',keywords:["container-type","container-query","cqw","cqi","cqb","container-name","container","componente","responsive"]},
{id:'print',num:'27',label:'Print CSS',level:'mid',icon:'fa-print',page:'lecciones',file:'print.html',keywords:['@media print','page-break','print-color-adjust','imprimir','pdf']},
{id:'transiciones',num:'28',label:'Transiciones',level:'mid',icon:'fa-film',page:'ui',file:'transiciones.html',keywords:['transition','ease','linear','cubic-bezier','duration','delay','timing function']},
{id:'transformaciones',num:'29',label:'Transformaciones',level:'mid',icon:'fa-rotate',page:'ui',file:'transformaciones.html',keywords:['transform','translate','rotate','scale','skew','perspective','transform-origin','3d']},
{id:'animaciones',num:'30',label:'Animaciones',level:'mid',icon:'fa-wand-magic-sparkles',page:'ui',file:'animaciones.html',keywords:['animation','keyframes','iteration','fill-mode','play-state','alternate','forwards','infinite']},
{id:'sombras',num:'31',label:'Sombras',level:'mid',icon:'fa-moon',page:'lecciones',file:'sombras.html',keywords:["box-shadow","text-shadow","drop-shadow","sombra","glow","neumorphism","inset","elevación"]},
{id:'gradientes',num:'32',label:'Gradientes',level:'mid',icon:'fa-fill-drip',page:'lecciones',file:'gradientes.html',keywords:["linear-gradient","radial-gradient","conic-gradient","gradientes","repeating","color-stop","patrones"]},
{id:'background',num:'33',label:'Background avanzado',level:'mid',icon:'fa-palette',page:'lecciones',file:'background.html',keywords:["background","múltiples fondos","background-size","background-blend-mode","background-clip","overlay","parallax","texto con gradiente"]},
{id:'filtros',num:'34',label:'Filtros CSS',level:'adv',icon:'fa-wand-sparkles',page:'ui',file:'filtros.html',keywords:['filter','blur','brightness','contrast','grayscale','hue-rotate','saturate','backdrop-filter','clip-path','glassmorphism','drop-shadow']},
{id:'masks',num:'35',label:'Máscaras y clip-path',level:'adv',icon:'fa-mask',page:'lecciones',file:'masks.html',keywords:["mask","mask-image","mask-repeat","mask-position","mask-size","webkit-mask","clip-path","transparente","shape"]},
{id:'shapes',num:'36',label:'CSS Shapes',level:'adv',icon:'fa-shapes',page:'lecciones',file:'shapes.html',keywords:['shape-outside','shape-margin','clip-path','float','texto','forma']},
{id:'scrollanim',num:'37',label:'Scroll Animations',level:'adv',icon:'fa-arrow-down-up-across-line',page:'lecciones',file:'scroll-animations.html',keywords:['animation-timeline','scroll()','view()','scroll-driven','parallax']},
{id:'scrollsnap',num:'38',label:'Scroll Snap',level:'mid',icon:'fa-hand-pointer',page:'lecciones',file:'scroll-snap.html',keywords:['scroll-snap','snap-type','snap-align','snap-stop','carrusel','slider','proximity','mandatory']},
{id:'variables',num:'39',label:'Variables CSS',level:'mid',icon:'fa-sliders',page:'ui',file:'variables.html',keywords:['custom properties','--variable','var()','root','setproperty','tema','dark mode','light mode']},
{id:'darkmode',num:'40',label:'Modo oscuro',level:'mid',icon:'fa-circle-half-stroke',page:'lecciones',file:'modo-oscuro.html',keywords:["dark mode","modo oscuro","prefers-color-scheme","color-scheme","light-dark","tema","tema oscuro","data-theme"]},
{id:'pseudoclases',num:'41',label:'Pseudo-clases',level:'mid',icon:'fa-colon',page:'ui',file:'pseudo-clases.html',keywords:[':hover',':focus',':nth-child',':first-child',':last-child',':not',':checked','::before','::after','::selection','::placeholder','::first-letter','focus-visible']},
{id:'pseudoelementos',num:'42',label:'Pseudo-elementos',level:'mid',icon:'fa-code',page:'ui',file:'pseudo-elementos.html',keywords:['::before','::after','::marker','::placeholder','::selection','::first-letter','::first-line','::file-selector-button','::backdrop','pseudo-elementos']},
{id:'funciones',num:'43',label:'Funciones CSS',level:'adv',icon:'fa-calculator',page:'lecciones',file:'funciones.html',keywords:['calc','min()','max()','clamp()','env()','is()','where()','has()','rem','vw','vh','fr','unidades']},
{id:'errores',num:'44',label:'Errores comunes',level:'mid',icon:'fa-bug',page:'lecciones',file:'errores.html',keywords:['!important','outline none','pixel','reflow','especificidad','contraste','accesibilidad','focus','inline','box-sizing']},
{id:'layers',num:'45',label:'@layer (Cascade Layers)',level:'adv',icon:'fa-timeline',page:'lecciones',file:'cascade-layers.html',keywords:["@layer","cascade layers","capas en cascada","!important","layer","especificidad","orden de capas","@import"]},
{id:'nesting',num:'46',label:'CSS Nesting',level:'adv',icon:'fa-layer-group',page:'lecciones',file:'nesting.html',keywords:['nesting','anidación','sass','scss','&','selectores anidados','css nativo']},
{id:'scope',num:'47',label:'@scope',level:'adv',icon:'fa-diagram-project',page:'lecciones',file:'scope.html',keywords:["@scope","scoping","scope","css scoping",":scope","donut scope","componentes aislados","nuevo css"]},
{id:'arquitectura',num:'48',label:'Arquitectura CSS',level:'adv',icon:'fa-sitemap',page:'lecciones',file:'arquitectura.html',keywords:["BEM","ITCSS","SMACSS","OOCSS","arquitectura css","metodología","block element modifier","organización","capas"]},
{id:'cssproperty',num:'49',label:'@property',level:'adv',icon:'fa-sliders',page:'lecciones',file:'at-property.html',keywords:['@property','houdini','syntax','inherits','initial-value','custom properties','animar variables','gradiente']},
{id:'logical',num:'50',label:'Logical Properties',level:'adv',icon:'fa-arrows-left-right-to-line',page:'lecciones',file:'logical-properties.html',keywords:['margin-inline','padding-block','inset-inline','rtl','ltr','logical properties','multi-idioma','writing-mode']},
{id:'interaction',num:'51',label:'overscroll & touch',level:'adv',icon:'fa-hand-pointer',page:'lecciones',file:'interaccion-touch.html',keywords:['overscroll-behavior','touch-action','user-select','scroll chaining','bounce','gestos','touch','mobile']},
{id:'accesibilidad',num:'52',label:'Accesibilidad CSS',level:'mid',icon:'fa-universal-access',page:'lecciones',file:'accesibilidad.html',keywords:["accesibilidad","a11y","focus-visible","outline","contraste","WCAG","prefers-reduced-motion","sr-only","lector de pantalla","teclado"]},
{id:'formularios',num:'53',label:'Formularios',level:'mid',icon:'fa-square-check',page:'ui',file:'formularios.html',keywords:['form','input','checkbox','radio','select','appearance','accent-color','valid','invalid','required','placeholder-shown','disabled']},
{id:'counters',num:'54',label:'CSS Counters',level:'mid',icon:'fa-list-ol',page:'lecciones',file:'counters.html',keywords:['counter-reset','counter-increment','content','counter()','numeracion','lista','contador']},
{id:'scrollbars',num:'55',label:'Custom Scrollbars',level:'mid',icon:'fa-arrows-up-down',page:'lecciones',file:'scrollbars.html',keywords:['scrollbar','webkit-scrollbar','scrollbar-color','scrollbar-width']},
{id:'objectfit',num:'56',label:'object-fit',level:'mid',icon:'fa-image',page:'lecciones',file:'object-fit.html',keywords:['object-fit','object-position','cover','contain','fill','none','scale-down','imagen','video']},
{id:'viewtransitions',num:'57',label:'View Transitions',level:'adv',icon:'fa-clapperboard',page:'lecciones',file:'view-transitions.html',keywords:["view-transition","startViewTransition","view transition","transiciones de página","cross-fade","snapshot","animation"]},
{id:'anchor',num:'58',label:'Anchor Positioning',level:'adv',icon:'fa-anchor',page:'lecciones',file:'anchor-positioning.html',keywords:["anchor positioning","position-anchor","anchor-name","inset-area","anchor()","popover","tooltip","top layer"]},
{id:'proyecto',num:'59',label:'Proyecto Final',level:'adv',icon:'fa-rocket',page:'ui',file:'proyecto-final.html',keywords:['landing page','proyecto','completo','práctica','final']},
{id:'coloresmodernos',num:'60',label:'Colores CSS modernos',level:'adv',icon:'fa-palette',page:'lecciones',file:'colores-modernos.html',keywords:["color-mix","oklch","lch","lab","hwb","colores relativos","from","color()","espacios de color","css color 5","mezcla de colores","interpolación"]},
{id:'modosfusion',num:'61',label:'Modos de Fusión',level:'mid',icon:'fa-blender',page:'lecciones',file:'modos-fusion.html',keywords:["mix-blend-mode","background-blend-mode","modos de fusión","blend","multiply","screen","overlay","isolation","blend modes","psd"]},
{id:'compatibilidad',num:'62',label:'Compatibilidad y @supports',level:'mid',icon:'fa-globe',page:'lecciones',file:'compatibilidad.html',keywords:["@supports","feature queries","prefijos css","soporte navegadores","caniuse","@media (hover)","font-tech","selector()","degradación elegante","progressive enhancement"]},
{id:'matematicas',num:'63',label:'Matemáticas CSS avanzadas',level:'adv',icon:'fa-calculator',page:'lecciones',file:'matematicas-css.html',keywords:["round()","mod()","rem()","trigonometría","sin","cos","tan","atan2","exp","log","pow","sqrt","hypot","matemáticas css","calc","round"]},
{id:'glosario',num:'64',label:'Glosario CSS',level:'basic',icon:'fa-book-open',page:'',file:'glosario.html',keywords:["glosario","diccionario","términos","definiciones","conceptos","propiedades","selectores","funciones css"]},
{id:'recursos',num:'65',label:'Webs útiles para CSS',level:'basic',icon:'fa-file',page:'',file:'recursos.html',keywords:[]}
  
];

// ── ROUTER ──────────────────────────────────
// Cada sección vive en su propia página (pages/<módulo>/<lección>).
// data-depth en <body> indica el prefijo hacia la raíz del sitio
// ('' en index.html, '../../' dentro de pages/).
function sectionHref(s) {
  const base = (document.body && document.body.dataset.depth) || '';
  return base + 'pages/' + (s.page ? s.page + '/' : '') + s.file;
}
function moduleHubHref(s) {
  const base = (document.body && document.body.dataset.depth) || '';
  return s.page ? base + 'pages/' + s.page + '/index.html' : base + 'pages/' + s.file;
}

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

// ── INIT ──────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  if (window.AOS) AOS.init({duration:550, once:true, offset:50});
  initTheme();
  buildTOC();
  initSearch();
  initActiveNav();
  initParticles();
  animateStats();
  updateFlex();
  updateGrid();
  initQuizzes();
  restoreDoneState();
  // Auto-run live editors
  setTimeout(() => {
    runEditor('le1');
    runEditor('le-anim');
    runEditor('le-proj');
  }, 400);
  document.getElementById('footer-year').textContent = new Date().getFullYear();
  const ppYear = document.getElementById('pp-year');
  if (ppYear) ppYear.textContent = new Date().getFullYear();
  lazyHighlightCode();
});

function lazyHighlightCode() {
  if (!window.Prism) return;
  const blocks = Array.from(document.querySelectorAll('pre code[class*="language-"]'));
  if (blocks.length === 0) return;
  if (blocks.length <= 100 || !('IntersectionObserver' in window)) {
    try { Prism.highlightAll(); } catch (e) { /* CDN caído: se usa el color base */ }
    return;
  }
  const pending = new Set(blocks);
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      io.unobserve(en.target);
      pending.delete(en.target);
      try { Prism.highlightElement(en.target); } catch (e) { /* silencio */ }
    });
  }, { rootMargin: '600px 0px' });
  blocks.forEach(b => io.observe(b));
  if ('requestIdleCallback' in window) {
    requestIdleCallback(chunkRemaining, { timeout: 6000 });
  } else {
    setTimeout(chunkRemaining, 2500);
  }
  function chunkRemaining() {
    if (pending.size === 0) return;
    let budget = 12;
    pending.forEach(b => {
      if (budget <= 0) return;
      budget--;
      pending.delete(b);
      try { Prism.highlightElement(b); } catch (e) { /* silencio */ }
    });
    if (pending.size > 0) {
      if ('requestIdleCallback' in window) requestIdleCallback(chunkRemaining, { timeout: 3000 });
      else setTimeout(chunkRemaining, 120);
    }
  }
}

// ── THEME ────────────────────────────────
function getSystemTheme() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}
function initTheme() {
  const t = localStorage.getItem('cmg-theme') || getSystemTheme();
  applyTheme(t, false);
}
function applyTheme(t, notify = true) {
  document.documentElement.setAttribute('data-theme', t);
  document.getElementById('theme-icon').className = t === 'dark' ? 'fa fa-sun' : 'fa fa-moon';
  localStorage.setItem('cmg-theme', t);
  if (notify) showToast(t === 'dark' ? '🌙 Modo oscuro activado' : '☀️ Modo claro activado', 'success');
}
document.getElementById('theme-toggle').addEventListener('click', () => {
  const cur = document.documentElement.getAttribute('data-theme');
  applyTheme(cur === 'dark' ? 'light' : 'dark');
});
// Auto-detect system theme changes
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
  if (!localStorage.getItem('cmg-theme')) {
    applyTheme(e.matches ? 'dark' : 'light', false);
  }
});

// ── PARTICLES ────────────────────────────
function initParticles() {
  const c = document.getElementById('particles-container');
  if (!c) return;
  const colors = ['#3b82f6','#60a5fa','#06b6d4','#10b981','#f59e0b'];
  for (let i = 0; i < 16; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const sz = Math.random() * 8 + 4;
    p.style.cssText = `width:${sz}px;height:${sz}px;left:${Math.random()*100}%;animation-duration:${Math.random()*14+8}s;animation-delay:${Math.random()*10}s;background:${colors[i % colors.length]};`;
    c.appendChild(p);
  }
}

// ── ANIMATED STATS ───────────────────────
function animateStats() {
  const heroStats = document.querySelector('.hero-stats');
  if (!heroStats) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.querySelectorAll('.stat-num[data-target]').forEach(el => {
        const target = +el.dataset.target;
        const suffix = el.querySelector('span')?.textContent || '';
        let cur = 0;
        const step = Math.max(1, Math.floor(target / 30));
        const t = setInterval(() => {
          cur = Math.min(cur + step, target);
          el.innerHTML = cur + '<span>' + suffix + '</span>';
          if (cur >= target) clearInterval(t);
        }, 30);
      });
      obs.unobserve(e.target);
    });
  }, { threshold: 0.5 });
  obs.observe(heroStats);
}

// ── TOC BUILDER ──────────────────────────
function buildTOC() {
  const nav = document.getElementById('toc-nav');
  if (!nav) return;
  const favs = JSON.parse(localStorage.getItem('cmg-favs') || '[]');
  const done = JSON.parse(localStorage.getItem('cmg-done') || '[]');
  const lvlMap = { basic: 'lvl-basic', mid: 'lvl-mid', adv: 'lvl-adv' };
  const lvlText = { basic: 'B', mid: 'M', adv: 'A' };
  SECTIONS.forEach(s => {
    const a = document.createElement('a');
    a.href = sectionHref(s);
    a.className = 'toc-link' + (done.includes(s.id) ? ' done-section' : '');
    a.dataset.section = s.id;
    a.dataset.level = s.level;
    const isFav = favs.includes(s.id);
    a.innerHTML = `<span class="toc-num">${s.num}</span><span class="toc-level ${lvlMap[s.level]}">${lvlText[s.level]}</span><span style="flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${s.label}</span><i class="fa fa-star fav-star${isFav ? ' active' : ''}" title="Favorito" data-id="${s.id}"></i>`;
    a.addEventListener('click', () => { if (window.innerWidth <= 1100) closeSidebar(); });
    nav.appendChild(a);
  });
  // Fav stars
  document.querySelectorAll('.fav-star').forEach(star => {
    star.addEventListener('click', e => {
      e.preventDefault(); e.stopPropagation();
      const id = star.dataset.id;
      let f = JSON.parse(localStorage.getItem('cmg-favs') || '[]');
      if (f.includes(id)) { f = f.filter(x => x !== id); star.classList.remove('active'); showToast('Favorito eliminado', 'warning'); }
      else { f.push(id); star.classList.add('active'); showToast('⭐ Guardado en favoritos', 'success'); }
      localStorage.setItem('cmg-favs', JSON.stringify(f));
      refreshFavsPanel();
    });
  });
  refreshFavsPanel();
}

function refreshFavsPanel() {
  const panel = document.getElementById('sidebar-favs');
  if (!panel) return;
  const f = JSON.parse(localStorage.getItem('cmg-favs') || '[]');
  if (!f.length) { panel.className = 'sidebar-favs'; panel.innerHTML = ''; return; }
  panel.className = 'sidebar-favs has-favs';
  panel.innerHTML = f.map(id => {
    const s = SECTIONS.find(x => x.id === id);
    return s ? `<a href="${sectionHref(s)}" class="fav-chip"><i class="fa ${s.icon}"></i> ${s.label}</a>` : '';
  }).join('');
}

// ── LEVEL FILTER ─────────────────────────
function filterLevel(level, btn) {
  if (!btn) return;
  document.querySelectorAll('.sf-btn').forEach(b => { b.classList.remove('active'); b.setAttribute('aria-pressed', 'false'); });
  btn.classList.add('active'); btn.setAttribute('aria-pressed', 'true');
  document.querySelectorAll('.toc-link').forEach(a => {
    a.style.display = (level === 'all' || a.dataset.level === level) ? 'flex' : 'none';
  });
}

// ── MARK DONE ────────────────────────────
function markDone(id, btn) {
  const sec = SECTIONS.find(x => x.id === id);
  const hubHref = sec ? moduleHubHref(sec) : null;
  let done = JSON.parse(localStorage.getItem('cmg-done') || '[]');
  if (done.includes(id)) {
    done = done.filter(x => x !== id);
    btn.classList.remove('is-done');
    btn.innerHTML = '<i class="fa fa-check"></i> Completado';
    showToast('Sección desmarcada', 'warning');
  } else {
    done.push(id);
    btn.classList.add('is-done');
    btn.innerHTML = '<i class="fa fa-check-circle"></i> ¡Completado!';
    showToast('✅ ¡Sección completada!', 'success');
  }
  localStorage.setItem('cmg-done', JSON.stringify(done));
  document.querySelectorAll('.toc-link').forEach(a => {
    if (a.dataset.section === id) a.classList.toggle('done-section', done.includes(id));
  });
  document.querySelectorAll('.mobile-link').forEach(a => {
    if (hubHref && a.getAttribute('href') === hubHref) a.classList.toggle('done', done.includes(id));
  });
}

function restoreDoneState() {
  const done = JSON.parse(localStorage.getItem('cmg-done') || '[]');
  done.forEach(id => {
    const btn = document.querySelector(`[onclick="markDone('${id}',this)"]`);
    if (btn) { btn.classList.add('is-done'); btn.innerHTML = '<i class="fa fa-check-circle"></i> ¡Completado!'; }
    const sec = SECTIONS.find(x => x.id === id);
    if (sec) {
      const hubHref = moduleHubHref(sec);
      document.querySelectorAll('.mobile-link').forEach(a => { if (a.getAttribute('href') === hubHref) a.classList.add('done'); });
    }
  });
}

// ── PROGRESS BAR & BACK TO TOP ───────────
window.addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const pct = max > 0 ? Math.round(window.scrollY / max * 100) : 0;
  const bar = document.getElementById('progress-bar');
  bar.style.width = pct + '%';
  bar.setAttribute('aria-valuenow', pct);
  document.getElementById('back-top').classList.toggle('visible', window.scrollY > 400);
}, { passive: true });

document.getElementById('back-top').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

const mainNav = document.getElementById('main-nav');
const navScrollState = () => mainNav.classList.toggle('scrolled', window.scrollY > 8);
window.addEventListener('scroll', navScrollState, { passive: true });
navScrollState();

// ── ACTIVE NAV ───────────────────────────
function initActiveNav() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const id = e.target.id;
      document.querySelectorAll('.toc-link').forEach(l => l.classList.toggle('active', l.dataset.section === id));
      const sec = SECTIONS.find(s => s.id === id);
      if (!sec) return;
      document.querySelectorAll('#desktop-nav a').forEach(l => {
        l.classList.toggle('active', (l.getAttribute('href') || '').endsWith(sec.page ? `pages/${sec.page}/index.html` : `pages/${sec.file}`));
      });
    });
  }, { rootMargin: '-15% 0px -75% 0px' });
  document.querySelectorAll('.content-section').forEach(s => obs.observe(s));
}

// ── MOBILE MENU (single unified toggle) ──
const navToggle = document.getElementById('nav-toggle');
const mobileMenu = document.getElementById('mobile-menu');
let lastFocusedElement = null;

navToggle.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.contains('open');
  if (isOpen) { closeSidebar(); }
  else {
    lastFocusedElement = document.activeElement;
    mobileMenu.classList.add('open');
    mobileMenu.setAttribute('aria-hidden', 'false');
    navToggle.setAttribute('aria-expanded', 'true');
    const firstLink = mobileMenu.querySelector('.mobile-drawer a, .mobile-drawer button');
    if (firstLink) firstLink.focus();
  }
});
document.getElementById('close-menu').addEventListener('click', closeSidebar);
document.getElementById('menu-overlay').addEventListener('click', closeSidebar);
document.querySelectorAll('.mobile-link').forEach(l => l.addEventListener('click', closeSidebar));

// Focus trap for drawer
mobileMenu.addEventListener('keydown', (e) => {
  if (e.key !== 'Tab') return;
  const focusable = mobileMenu.querySelectorAll('.mobile-drawer a, .mobile-drawer button');
  if (!focusable.length) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault(); last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault(); first.focus();
  }
});

// Escape closes drawer
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
    closeSidebar();
    if (lastFocusedElement) lastFocusedElement.focus();
  }
});

function closeSidebar() {
  mobileMenu.classList.remove('open');
  mobileMenu.setAttribute('aria-hidden', 'true');
  navToggle.setAttribute('aria-expanded', 'false');
  if (lastFocusedElement) { lastFocusedElement.focus(); lastFocusedElement = null; }
}

// ── FULL-TEXT SEARCH ─────────────────────
function initSearch() {
  const input = document.getElementById('search-input');
  const results = document.getElementById('search-results');
  let activeIdx = -1;
  function updateActive() {
    const items = results.querySelectorAll('.search-item');
    items.forEach((el, i) => el.classList.toggle('active', i === activeIdx));
    if (activeIdx >= 0 && items[activeIdx]) items[activeIdx].scrollIntoView({ block: 'nearest' });
  }
  input.addEventListener('input', () => {
    const q = input.value.toLowerCase().trim();
    results.innerHTML = '';
    results.style.display = 'none';
    input.setAttribute('aria-expanded', 'false');
    activeIdx = -1;
    if (!q) return;
    const hits = SECTIONS.filter(s =>
      s.label.toLowerCase().includes(q) ||
      s.id.includes(q) ||
      s.keywords.some(k => k.includes(q))
    );
    if (!hits.length) {
      results.innerHTML = `<div class="search-empty">Sin resultados para "${q}"</div>`;
      results.style.display = 'block';
      return;
    }
    hits.forEach(s => {
      const kw = s.keywords.filter(k => k.includes(q)).slice(0, 2).join(', ');
      const a = document.createElement('a');
      a.className = 'search-item';
      a.href = sectionHref(s);
      a.innerHTML = `<i class="fa ${s.icon}" style="margin-right:.5rem;color:var(--accent);font-size:.78rem;"></i><strong>${s.num} · ${s.label}</strong>${kw ? `<small>${kw}</small>` : ''}`;
      a.addEventListener('click', () => { results.style.display = 'none'; input.value = ''; input.setAttribute('aria-expanded', 'false'); activeIdx = -1; });
      results.appendChild(a);
    });
    results.style.display = 'block';
    input.setAttribute('aria-expanded', 'true');
  });
  input.addEventListener('keydown', e => {
    const items = results.querySelectorAll('.search-item');
    if (e.key === 'Escape') { results.style.display = 'none'; input.value = ''; input.setAttribute('aria-expanded', 'false'); activeIdx = -1; return; }
    if (!items.length) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); activeIdx = Math.min(activeIdx + 1, items.length - 1); updateActive(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); activeIdx = Math.max(activeIdx - 1, 0); updateActive(); }
    else if (e.key === 'Enter' && activeIdx >= 0) { e.preventDefault(); items[activeIdx].click(); input.blur(); }
  });
  document.addEventListener('click', e => {
    if (!e.target.closest('.search-wrap')) { results.style.display = 'none'; input.setAttribute('aria-expanded', 'false'); activeIdx = -1; }
  });
}

// ── TABS ─────────────────────────────────
function switchTab(btn, panelId) {
  const section = btn.closest('.content-section') || document.body;
  section.querySelectorAll('.tab-btn').forEach(b => { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); });
  section.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  btn.classList.add('active'); btn.setAttribute('aria-selected', 'true');
  const panel = document.getElementById(panelId);
  if (panel) panel.classList.add('active');
}

// ── ACCORDION ────────────────────────────
function toggleAcc(header) {
  const body = header.nextElementSibling;
  const isOpen = header.classList.contains('open');
  // Close all open in same section
  const section = header.closest('.content-section');
  if (section) {
    section.querySelectorAll('.acc-header.open').forEach(h => {
      h.classList.remove('open');
      h.nextElementSibling.classList.remove('open');
    });
  }
  if (!isOpen) { header.classList.add('open'); body.classList.add('open'); }
}

// ── QUIZ COLLAPSE TOGGLE ──────────────────
function toggleQuiz(header) {
  const box = header.closest('.quiz-box');
  if (box) box.classList.toggle('open');
}

// ── COPY CODE ────────────────────────────
function copyCode(btn) {
  const code = btn.closest('.code-wrap').querySelector('code');
  navigator.clipboard.writeText(code.textContent).then(() => {
    btn.innerHTML = '<i class="fa fa-check"></i> ¡Copiado!';
    btn.style.color = '#10b981';
    setTimeout(() => { btn.innerHTML = '<i class="fa fa-copy"></i> Copiar'; btn.style.color = ''; }, 2000);
  }).catch(() => showToast('No se pudo copiar al portapapeles', 'warning'));
}

// ── TOAST (inyección única de keyframes) ──
const _toastStyle = document.createElement('style');
_toastStyle.textContent = '@keyframes toastIn{from{opacity:0;transform:translateX(-20px)}to{opacity:1;transform:translateX(0)}}@keyframes toastOut{to{opacity:0;transform:translateX(-20px)}}';
document.head.appendChild(_toastStyle);

function showToast(msg, type = 'info') {
  const icons = { success: 'fa-check-circle', warning: 'fa-triangle-exclamation', info: 'fa-circle-info', error: 'fa-circle-xmark' };
  const colors = { success: '#10b981', warning: '#f59e0b', info: '#06b6d4', error: '#ef4444' };
  const c = colors[type] || colors.info;
  const t = document.createElement('div');
  t.setAttribute('role', 'alert');
  t.style.cssText = `background:var(--bg-2);border:1px solid ${c};border-left:4px solid ${c};border-radius:var(--radius-sm);padding:.7rem 1rem;display:flex;align-items:center;gap:.6rem;font-size:.82rem;color:var(--text);box-shadow:var(--shadow);animation:toastIn .3s ease;`;
  t.innerHTML = `<i class="fa ${icons[type] || icons.info}" style="color:${c};flex-shrink:0;"></i>${msg}`;
  document.getElementById('toast-wrap').appendChild(t);
  setTimeout(() => { t.style.animation = 'toastOut .3s ease forwards'; setTimeout(() => t.remove(), 300); }, 3000);
}

// ── COLOR PICKER ─────────────────────────
const colorPicker = document.getElementById('color-picker');
if (colorPicker) colorPicker.addEventListener('input', function () {
  const hex = this.value;
  const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
  const [h, s, l] = rgbToHsl(r, g, b);
  document.getElementById('color-hex').textContent = hex;
  document.getElementById('color-rgb').textContent = `rgb(${r},${g},${b})`;
  document.getElementById('color-hsl').textContent = `hsl(${h}°,${s}%,${l}%)`;
  const prev = document.getElementById('color-preview');
  prev.style.background = hex;
  prev.style.boxShadow = `0 4px 20px ${hex}66`;
});

function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h, s, l = (max + min) / 2;
  if (max === min) { h = s = 0; }
  else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      case b: h = ((r - g) / d + 4) / 6; break;
    }
  }
  return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)];
}

function showColor(hex) {
  document.getElementById('color-picker').value = hex;
  document.getElementById('color-picker').dispatchEvent(new Event('input'));
  showToast(`Color ${hex} seleccionado`, 'info');
}
document.querySelectorAll('.color-swatch').forEach(sw => {
  sw.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); sw.click(); } });
});

// ── BOX MODEL SLIDERS ────────────────────
function updateBoxModel(input, type) {
  const v = input.value;
  if (type === 'pad') {
    document.getElementById('pad-val').textContent = v;
    document.getElementById('bm-box').style.padding = v + 'px';
  }
  if (type === 'brd') {
    document.getElementById('brd-val').textContent = v;
    document.getElementById('bm-box').style.border = `${v}px solid rgba(255,255,255,.4)`;
  }
  if (type === 'mrg') {
    document.getElementById('mrg-val').textContent = v;
    document.getElementById('bm-outer').style.padding = v + 'px';
    document.getElementById('bm-middle').style.padding = Math.max(0, v - 4) + 'px';
  }
}

// ── FLEXBOX SIMULATOR ────────────────────
function updateFlex() {
  const c = document.getElementById('flex-container');
  if (!c) return;
  const dir = document.getElementById('flex-dir').value;
  const jc  = document.getElementById('flex-jc').value;
  const ai  = document.getElementById('flex-ai').value;
  const fw  = document.getElementById('flex-fw').value;
  Object.assign(c.style, { flexDirection: dir, justifyContent: jc, alignItems: ai, flexWrap: fw, minHeight: dir.includes('column') ? '200px' : '120px' });
  const d = document.getElementById('flex-code-display');
  if (d) d.textContent = `.container {\n  display: flex;\n  flex-direction: ${dir};\n  justify-content: ${jc};\n  align-items: ${ai};\n  flex-wrap: ${fw};\n}`;
}

// ── GRID SIMULATOR ───────────────────────
function updateGrid() {
  const c = document.getElementById('grid-container');
  if (!c) return;
  const cols  = document.getElementById('grid-cols').value;
  const gap   = document.getElementById('grid-gap').value;
  const n     = +document.getElementById('grid-items').value;
  c.style.display = 'grid';
  c.style.gridTemplateColumns = cols;
  c.style.gap = gap;
  c.innerHTML = '';
  const colors = [
    '135deg,var(--accent),var(--accent-alt)',
    '135deg,#06b6d4,#3b82f6',
    '135deg,#10b981,#06b6d4',
    '135deg,#f59e0b,#ef4444',
    '135deg,#f43f5e,#60a5fa',
    '135deg,#60a5fa,#3b82f6'
  ];
  for (let i = 0; i < n; i++) {
    const d = document.createElement('div');
    d.className = 'grid-sim-item';
    d.style.background = `linear-gradient(${colors[i % colors.length]})`;
    d.textContent = i + 1;
    c.appendChild(d);
  }
  const cd = document.getElementById('grid-code-display');
  if (cd) cd.textContent = `.grid {\n  display: grid;\n  grid-template-columns: ${cols};\n  gap: ${gap};\n}`;
}

// ── LIVE EDITOR ──────────────────────────
function runEditor(id) {
  const code    = document.getElementById(`${id}-code`);
  const preview = document.getElementById(`${id}-preview`);
  if (!code || !preview) return;
  const doc = preview.contentDocument || preview.contentWindow.document;
  doc.open(); doc.write(code.value); doc.close();
}

function copyEditorCode(id) {
  const code = document.getElementById(`${id}-code`);
  if (!code) return;
  navigator.clipboard.writeText(code.value).then(() => showToast('✅ Código copiado al portapapeles', 'success'));
}

// Auto-run on input with debounce
document.querySelectorAll('.le-textarea').forEach(ta => {
  let timer;
  ta.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(() => { const id = ta.id.replace('-code', ''); runEditor(id); }, 700);
  });
});

// ── VARIABLES THEME SWITCHER ─────────────
function setThemeColor(primary, alt) {
  document.documentElement.style.setProperty('--accent', primary);
  document.documentElement.style.setProperty('--accent-alt', alt);
  showToast(`Acento cambiado → ${primary}`, 'success');
}
document.querySelectorAll('.var-swatch').forEach(sw => {
  sw.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); sw.click(); } });
});

// ── RESPONSIVE SIMULATOR ─────────────────
function setViewport(w, label) {
  const sim = document.getElementById('viewport-sim');
  sim.style.width = typeof w === 'number' ? w + 'px' : w;
  document.getElementById('vp-label').textContent = label;
}

// ── PDF MODAL ────────────────────────────
const pdfBtn = document.getElementById('pdf-btn');
if (pdfBtn) pdfBtn.addEventListener('click', e => {
  e.preventDefault();
  new bootstrap.Modal(document.getElementById('pdfModal')).show();
});

// ── QUIZ ENGINE ──────────────────────────
function initQuizzes() {
  Object.keys(QUIZZES).forEach(id => renderQuiz(id));
}

function renderQuiz(id) {
  const body = document.getElementById(`qbody-${id}`);
  if (!body) return;
  const qs = QUIZZES[id];
  const state = { current: 0, score: 0 };
  body._state = state;
  showQuestion(id, body, qs, state);
}

function showQuestion(id, body, qs, state) {
  const q   = qs[state.current];
  const tot = qs.length;
  const pct = Math.round((state.current / tot) * 100);
  body.innerHTML = `
    <div class="quiz-progress-bar"><div class="quiz-progress-fill" style="width:${pct}%"></div></div>
    <div class="quiz-q-num">Pregunta ${state.current + 1} de ${tot}</div>
    <div class="quiz-q">${q.q}</div>
    <div class="quiz-opts" role="radiogroup" aria-label="Opciones de respuesta">
      ${q.opts.map((o, i) => `
        <div class="quiz-opt" tabindex="${i===0?'0':'-1'}" role="radio" aria-checked="false"
          onclick="answerQuiz(${i},'${id}',this)"
          onkeydown="handleQuizKey(event,${i},'${id}')">
          <span class="opt-icon">${String.fromCharCode(65 + i)}</span>${o}
        </div>`).join('')}
    </div>
    <div class="quiz-feedback" id="qfb-${id}" aria-live="polite" role="status"></div>
    <div class="quiz-controls" id="qctrl-${id}" style="display:none;">
      <button class="quiz-btn" onclick="nextQuestion('${id}')">
        <i class="fa fa-chevron-right"></i> ${state.current + 1 < tot ? 'Siguiente' : 'Ver resultado'}
      </button>
    </div>`;
  body._state = state;
}

function handleQuizKey(e, idx, id) {
  const body = document.getElementById(`qbody-${id}`);
  const opts = body.querySelectorAll('.quiz-opt');
  if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
    e.preventDefault();
    const next = (idx + 1) % opts.length;
    opts[next].focus();
    opts[next].setAttribute('tabindex', '0');
    opts[idx].setAttribute('tabindex', '-1');
  } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
    e.preventDefault();
    const prev = (idx - 1 + opts.length) % opts.length;
    opts[prev].focus();
    opts[prev].setAttribute('tabindex', '0');
    opts[idx].setAttribute('tabindex', '-1');
  } else if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    answerQuiz(idx, id, opts[idx]);
  }
}

function answerQuiz(idx, id, el) {
  const body  = document.getElementById(`qbody-${id}`);
  const state = body._state;
  const qs    = QUIZZES[id];
  const q     = qs[state.current];
  // Already answered
  if (body.querySelector('.quiz-opt.correct') || body.querySelector('.quiz-opt.wrong')) return;
  const opts = body.querySelectorAll('.quiz-opt');
  opts.forEach((o, i) => {
    o.classList.add(i === q.ans ? 'correct' : (i === idx ? 'wrong' : 'locked'));
    if (i === idx || i === q.ans) o.setAttribute('aria-checked', 'true');
    o.setAttribute('tabindex', '-1');
  });
  const correct = idx === q.ans;
  if (correct) state.score++;
  const fb = document.getElementById(`qfb-${id}`);
  fb.className = `quiz-feedback show ${correct ? 'ok' : 'fail'}`;
  fb.innerHTML = `<i class="fa ${correct ? 'fa-check-circle' : 'fa-times-circle'}"></i> ${correct ? '¡Correcto! ' : 'Incorrecto. '}${q.exp}`;
  document.getElementById(`qctrl-${id}`).style.display = 'flex';
  updateScoreBadge(id, state.score, qs.length);
}

function nextQuestion(id) {
  const body  = document.getElementById(`qbody-${id}`);
  const state = body._state;
  const qs    = QUIZZES[id];
  state.current++;
  if (state.current >= qs.length) { showQuizResult(id, body, state, qs.length); }
  else { showQuestion(id, body, qs, state); }
}

function showQuizResult(id, body, state, total) {
  const pct = Math.round(state.score / total * 100);
  const msg = pct === 100 ? '¡Perfecto! 🏆' : pct >= 70 ? '¡Muy bien! 👏' : pct >= 50 ? 'Bien, sigue practicando.' : 'Repasa la sección e inténtalo de nuevo.';
  body.innerHTML = `<div class="quiz-result">
    <div class="quiz-progress-bar" style="margin-bottom:1rem;"><div class="quiz-progress-fill" style="width:${pct}%"></div></div>
    <div class="quiz-result-score">${state.score}/${total}</div>
    <div class="quiz-result-msg">${msg}</div>
    <div class="quiz-controls" style="justify-content:center;margin-top:1rem;">
      <button class="quiz-btn secondary" onclick="renderQuiz('${id}')"><i class="fa fa-rotate-left"></i> Reintentar</button>
    </div>
  </div>`;
}

function updateScoreBadge(id, score, total) {
  const badge = document.getElementById(`qscore-${id}`);
  if (badge) badge.textContent = `${score}/${total}`;
}

// ── RESOURCES DATA ────────────────────────
const RESOURCES = [
  // ── DOCUMENTACIÓN OFICIAL ──
  {name:'MDN Web Docs – CSS',url:'https://developer.mozilla.org/es/docs/Web/CSS',desc:'La referencia más completa y fiable de CSS. Documentación oficial en español con ejemplos y demos interactivas.',cat:'doc',badge:'es',tag:'Mozilla',highlight:true},
  {name:'CSS-Tricks',url:'https://css-tricks.com',desc:'El blog de referencia para todo lo relacionado con CSS. Guías, trucos, almanaque de propiedades y mucho más.',cat:'doc',badge:'en',tag:'Blog'},
  {name:'web.dev / Learn CSS',url:'https://web.dev/learn/css',desc:'Curso gratuito de Google con 26 módulos interactivos. Desde fundamentos hasta características avanzadas.',cat:'doc',badge:'en',tag:'Google',highlight:true},
  {name:'W3Schools CSS',url:'https://www.w3schools.com/css',desc:'Portal educativo con tutoriales, ejercicios y referencias. Ideal para principiantes con ejemplos en vivo.',cat:'doc',badge:'en',tag:'Tutorial'},
  {name:'CSS Specification (W3C)',url:'https://www.w3.org/Style/CSS/specs.en.html',desc:'Las especificaciones oficiales del W3C para todos los módulos de CSS. Referencia para entender el estándar.',cat:'doc',badge:'en',tag:'Estándar'},
  {name:'W3C CSS Validator',url:'https://jigsaw.w3.org/css-validator',desc:'El validador oficial del W3C. Comprueba tu CSS contra el estándar y detecta errores de sintaxis.',cat:'doc',badge:'en',tag:'Validador',highlight:true},
  {name:'CSS Snapshot (W3C)',url:'https://www.w3.org/TR/css-2026',desc:'El snapshot oficial que reúne todos los módulos de CSS en vigor publicado por el W3C.',cat:'doc',badge:'en',tag:'Estándar'},
  {name:'CSS Working Group Drafts',url:'https://drafts.csswg.org',desc:'Los borradores vivos del CSS Working Group. Explora las propiedades que están en desarrollo.',cat:'doc',badge:'en',tag:'Borradores'},
  {name:'Can I Use',url:'https://caniuse.com',desc:'Comprueba la compatibilidad de propiedades CSS con todos los navegadores. Imprescindible antes de usar algo nuevo.',cat:'tool',badge:'en',tag:'Compatibilidad',highlight:true},

  // ── EN ESPAÑOL ──
  {name:'DesarrolloWeb.com – CSS',url:'https://desarrolloweb.com/manuales/manual-css.html',desc:'Manual completo de CSS en español con tutoriales paso a paso, desde selectores hasta animaciones.',cat:'es',badge:'es',tag:'Tutorial'},
  {name:'Lenguaje CSS',url:'https://lenguajecss.com',desc:'Sitio español dedicado exclusivamente a CSS con artículos, trucos y referencias en tu idioma.',cat:'es',badge:'es',tag:'Español',highlight:true},
  {name:'Aprende CSS (Google en ES)',url:'https://web.dev/learn/css?hl=es',desc:'El curso Learn CSS de Google traducido al español. 26 módulos con demos interactivas.',cat:'es',badge:'es',tag:'Google'},
  {name:'Recursos Frontend',url:'https://recursosfrontend.com',desc:'Directorio de recursos para frontend en español: gradientes, fuentes, iconos, herramientas y mucho más.',cat:'es',badge:'es',tag:'Recursos'},
  {name:'Desafío Latam – Blog CSS',url:'https://blog.desafiolatam.com',desc:'Artículos y guías de CSS en español para la comunidad latinoamericana de desarrollo web.',cat:'es',badge:'es',tag:'Blog'},
  {name:'MiduDev – Canal YouTube',url:'https://www.youtube.com/@midudev',desc:'El mejor canal de programación en español. CSS, JavaScript, React y tecnología moderna explicados de forma clara.',cat:'es',badge:'es',tag:'YouTube'},
  {name:'Caronte Web Studio Blog',url:'https://carontestudio.com/blog',desc:'Blog español con novedades de CSS, tendencias de diseño y tutoriales actualizados para 2024-2026.',cat:'es',badge:'es',tag:'Blog'},
  {name:'Programación Web (Abrirllave)',url:'https://www.abrirllave.com/css',desc:'Tutoriales completos de CSS en español ordenados por nivel, desde básico hasta avanzado.',cat:'es',badge:'es',tag:'Tutorial'},

  // ── CHEAT SHEETS ──
  {name:'CSS Cheat Sheet (HTMLCheatSheet)',url:'https://htmlcheatsheet.com/css',desc:'Cheat sheet interactivo con generadores de gradient, sombras, border-radius y editor de código en vivo.',cat:'cheatsheet',badge:'en',tag:'Interactivo',highlight:true},
  {name:'Devhints – CSS',url:'https://devhints.io/css',desc:'Referencia rápida y limpia de CSS. Formato compacto ideal para tener abierta mientras programas.',cat:'cheatsheet',badge:'en',tag:'Rápida'},
  {name:'Grid Cheat Sheet (Malven)',url:'https://grid.malven.co',desc:'El cheat sheet visual de CSS Grid más popular. Muestra cada propiedad con un diagrama claro.',cat:'cheatsheet',badge:'en',tag:'Grid',highlight:true},
  {name:'Flexbox Cheat Sheet (Malven)',url:'https://flexbox.malven.co',desc:'Igual que el anterior pero para Flexbox. Visual, claro e instantáneo. Un clásico imprescindible.',cat:'cheatsheet',badge:'en',tag:'Flexbox',highlight:true},
  {name:'CSS Reference (Codrops)',url:'https://tympanus.net/codrops/css_reference',desc:'Referencia visual completa de propiedades CSS con demos animadas para cada una.',cat:'cheatsheet',badge:'en',tag:'Visual'},
  {name:'Speckyboy – CSS Cheatsheets',url:'https://speckyboy.com/css-cheatsheets-resources-guides',desc:'Colección de más de 50 cheat sheets y guías de referencia CSS para todos los niveles.',cat:'cheatsheet',badge:'en',tag:'Colección'},
  {name:'Emmet Cheat Sheet',url:'https://docs.emmet.io/cheat-sheet',desc:'Atajos para escribir HTML y CSS más rápido. Soportado en VS Code, Sublime y WebStorm.',cat:'cheatsheet',badge:'en',tag:'Productividad'},

  // ── HERRAMIENTAS ──
  {name:'CSS Gradient Generator',url:'https://cssgradient.io',desc:'Generador visual de gradientes CSS. Lineal, radial y cónico con vista previa en tiempo real.',cat:'generator',badge:'tool',tag:'Gradientes',highlight:true},
  {name:'Box Shadow Generator',url:'https://box-shadow.dev',desc:'Genera sombras CSS complejas con múltiples capas. Incluye 93 demos pre-construidas.',cat:'generator',badge:'tool',tag:'Sombras'},
  {name:'Neumorphism.io',url:'https://neumorphism.io',desc:'Crea efectos de neumorfismo CSS con vista previa en vivo y código listo para copiar.',cat:'generator',badge:'tool',tag:'Efectos'},
  {name:'Glassmorphism CSS',url:'https://ui.glass/generator',desc:'Generador de efecto glassmorphism con backdrop-filter. Ajusta blur, opacidad y bordes.',cat:'generator',badge:'tool',tag:'Glass'},
  {name:'CSS Clip-Path Maker',url:'https://bennettfeely.com/clippy',desc:'Crea formas personalizadas con clip-path de forma visual. Arrastra puntos y obtén el CSS.',cat:'generator',badge:'tool',tag:'Formas',highlight:true},
  {name:'Animista',url:'https://animista.net',desc:'Librería de animaciones CSS con más de 100 efectos. Personaliza y copia el código @keyframes.',cat:'generator',badge:'tool',tag:'Animaciones',highlight:true},
  {name:'Cubic Bezier',url:'https://cubic-bezier.com',desc:'Editor visual para curvas cubic-bezier. Compara con las funciones de timing estándar.',cat:'tool',badge:'tool',tag:'Timing'},
  {name:'CSS Grid Generator',url:'https://cssgrid-generator.netlify.app',desc:'Genera layouts de CSS Grid visualmente. Configura columnas, filas y áreas con clics.',cat:'generator',badge:'tool',tag:'Grid'},
  {name:'Flexbox Froggy (Config)',url:'https://yoksel.github.io/flex-cheatsheet',desc:'Cheat sheet interactivo de Flexbox con demos en vivo de cada propiedad.',cat:'tool',badge:'tool',tag:'Flexbox'},
  {name:'CSS Filter Generator',url:'https://www.cssfilters.co',desc:'Previsualiza y genera filtros CSS. Blur, brightness, contrast, hue-rotate y combinaciones.',cat:'generator',badge:'tool',tag:'Filtros'},
  {name:'UI Colors',url:'https://uicolors.app',desc:'Genera paletas de colores compatibles con Tailwind CSS. Introduce un color y obtén toda la escala.',cat:'tool',badge:'tool',tag:'Colores'},
  {name:'Coolors',url:'https://coolors.co',desc:'Generador de paletas de colores. Exporta en CSS custom properties, Sass variables o Tailwind.',cat:'tool',badge:'tool',tag:'Paletas'},
  {name:'WebGradients',url:'https://webgradients.com',desc:'Colección de 180 gradientes lineales gratuitos listos para copiar como CSS.',cat:'generator',badge:'free',tag:'Gradientes'},
  {name:'CSS Pattern Generator',url:'https://patternpad.com',desc:'Crea fondos con patrones geométricos usando solo CSS. Sin imágenes, puro código.',cat:'generator',badge:'tool',tag:'Patrones'},
  {name:'Haikei',url:'https://haikei.app',desc:'Genera SVG y CSS para backgrounds con ondas, blobs, gradientes y más formas orgánicas.',cat:'generator',badge:'free',tag:'SVG/CSS'},
  {name:'SVG Backgrounds',url:'https://www.svgbackgrounds.com',desc:'Más de 100 fondos SVG customizables con exportación directa a CSS background-image.',cat:'generator',badge:'free',tag:'Fondos'},
  {name:'Flexbox Labs',url:'https://flexboxlabs.netlify.app',desc:'Explorador interactivo de Flexbox y Grid. Visualiza propiedades en tiempo real con vista previa.',cat:'generator',badge:'free',tag:'Flexbox',highlight:true},
  {name:'Layoutit Grid',url:'https://grid.layoutit.com',desc:'Constructor visual de CSS Grid. Arrastra para crear layouts y exporta el código CSS generado.',cat:'generator',badge:'free',tag:'Grid'},
  {name:'Fancy Border Radius',url:'https://9elements.github.io/fancy-border-radius',desc:'Generador de border-radius personalizados. Crea formas orgánicas con hasta 8 valores independientes.',cat:'generator',badge:'free',tag:'Formas'},
  {name:'CSS Arrow Please',url:'https://cssarrowplease.com',desc:'Generador de flechas CSS para tooltips y popovers. Elige dirección, tamaño y estilo.',cat:'generator',badge:'free',tag:'Flechas'},

  // ── PLAYGROUNDS ──
  {name:'CodePen',url:'https://codepen.io',desc:'El playground más popular para HTML, CSS y JS. Millones de demos y componentes CSS para explorar.',cat:'playground',badge:'free',tag:'Editor',highlight:true},
  {name:'CSS Play',url:'https://css-play.co.uk',desc:'Colección de demos de CSS puro. Efectos visuales, animaciones y técnicas avanzadas sin JavaScript.',cat:'playground',badge:'en',tag:'Demos'},
  {name:'JSFiddle',url:'https://jsfiddle.net',desc:'Editor online para HTML, CSS y JS. Comparte snippets y colabora en tiempo real.',cat:'playground',badge:'free',tag:'Editor'},
  {name:'StackBlitz',url:'https://stackblitz.com',desc:'Entorno de desarrollo completo en el navegador. Ideal para prototipar proyectos con cualquier framework.',cat:'playground',badge:'free',tag:'IDE'},
  {name:'MDN Playground',url:'https://developer.mozilla.org/en-US/play',desc:'El playground gratuito de MDN para probar HTML, CSS y JS con toda la referencia a un clic.',cat:'playground',badge:'en',tag:'MDN'},
  {name:'CSS Zen Garden',url:'https://csszengarden.com',desc:'El proyecto clásico que demuestra el poder del CSS. El mismo HTML, cientos de diseños diferentes.',cat:'playground',badge:'en',tag:'Inspiración'},
  {name:'Codepen – CSS Grid',url:'https://codepen.io/topics/css-grid',desc:'La colección de demos de CSS Grid más grande de CodePen. Layouts creativos para inspirarte.',cat:'playground',badge:'free',tag:'Grid'},

  // ── JUEGOS PARA APRENDER ──
  {name:'Flexbox Froggy',url:'https://flexboxfroggy.com/#es',desc:'Aprende Flexbox ayudando a ranas a cruzar el estanque. El juego más efectivo para dominar Flexbox.',cat:'game',badge:'es',tag:'Flexbox',highlight:true},
  {name:'CSS Grid Garden',url:'https://cssgridgarden.com/#es',desc:'Aprende CSS Grid cultivando un jardín de zanahorias. 28 niveles desde básico hasta avanzado.',cat:'game',badge:'es',tag:'Grid',highlight:true},
  {name:'CSS Diner',url:'https://flukeout.github.io',desc:'32 niveles para aprender todos los selectores CSS. Desde etiquetas hasta :nth-child complejos.',cat:'game',badge:'en',tag:'Selectores'},
  {name:'Selector Sushi',url:'https://toolness.github.io/css-selector-game',desc:'Juego de selectores CSS con sistema de puntos. Practica mientras compites contra el tiempo.',cat:'game',badge:'en',tag:'Selectores'},
  {name:'Flexbox Defense',url:'http://www.flexboxdefense.com',desc:'Tower defense donde usas Flexbox para posicionar torretas. Aprender jugando, literalmente.',cat:'game',badge:'en',tag:'Flexbox'},
  {name:'Knights of the Flexbox Table',url:'https://knightsoftheflexboxtable.com',desc:'Aventura de rol para aprender Flexbox y Tailwind CSS simultáneamente. Muy dinámico.',cat:'game',badge:'en',tag:'Flexbox'},
  {name:'CSS Battle',url:'https://cssbattle.dev',desc:'Replica diseños usando la menor cantidad de código CSS posible. Compite en rankings globales.',cat:'game',badge:'en',tag:'Challenge',highlight:true},
  {name:'Grid Critters',url:'https://cssgridcritters.com',desc:'Aprende CSS Grid completando niveles de puzzle. Clasifica insectos usando propiedades de grid.',cat:'game',badge:'en',tag:'Grid'},

  // ── COMUNIDAD ──
  {name:'Stack Overflow – CSS',url:'https://stackoverflow.com/questions/tagged/css',desc:'La comunidad más grande de preguntas y respuestas de CSS. Millones de soluciones a problemas reales.',cat:'community',badge:'en',tag:'Q&A',highlight:true},
  {name:'CSS Weekly Newsletter',url:'https://css-weekly.com',desc:'Newsletter semanal con los mejores artículos, tutoriales y herramientas de CSS de la semana.',cat:'community',badge:'en',tag:'Newsletter'},
  {name:'r/CSS (Reddit)',url:'https://reddit.com/r/css',desc:'Comunidad de Reddit para todo lo relacionado con CSS. Preguntas, proyectos y noticias.',cat:'community',badge:'en',tag:'Foro'},
  {name:'Dev.to – CSS',url:'https://dev.to/t/css',desc:'Artículos y tutoriales de CSS escritos por la comunidad. Contenido fresco y variado.',cat:'community',badge:'en',tag:'Blog'},
  {name:'Smashing Magazine – CSS',url:'https://www.smashingmagazine.com/category/css',desc:'Artículos profundos y de alta calidad sobre CSS. Ideal para diseñadores y desarrolladores avanzados.',cat:'community',badge:'en',tag:'Revista'},
  {name:'State of CSS Survey',url:'https://stateofcss.com',desc:'La encuesta anual sobre el estado de CSS. Descubre qué propiedades usa la comunidad real.',cat:'community',badge:'en',tag:'Encuesta'},
  {name:'Kevin Powell (YouTube)',url:'https://www.youtube.com/@KevinPowell',desc:'El canal más recomendado para aprender CSS. Explicaciones claras, tips modernos y proyectos reales.',cat:'community',badge:'en',tag:'YouTube',highlight:true},
  {name:'Ahmad Shadeed (Blog)',url:'https://ishadeed.com',desc:'Artículos visuales y detallados sobre CSS. Inspecciona, visualiza y comprende cada propiedad.',cat:'community',badge:'en',tag:'Blog'},

  // ── FRAMEWORKS ──
  {name:'Tailwind CSS',url:'https://tailwindcss.com',desc:'El framework utility-first más popular. Genera CSS optimizado sin salir del HTML.',cat:'framework',badge:'free',tag:'Utility',highlight:true},
  {name:'Bootstrap 5',url:'https://getbootstrap.com',desc:'El framework más usado del mundo. Grid, componentes y utilidades para proyectos rápidos.',cat:'framework',badge:'free',tag:'Componentes'},
  {name:'Bulma',url:'https://bulma.io',desc:'Framework CSS moderno basado en Flexbox. Sin JavaScript, solo CSS puro y classes semánticas.',cat:'framework',badge:'free',tag:'Flexbox'},
  {name:'Pico CSS',url:'https://picocss.com',desc:'Framework minimalista sin clases. Estiliza HTML semántico puro con una sola hoja de estilos.',cat:'framework',badge:'new',tag:'Minimal'},
  {name:'Open Props',url:'https://open-props.style',desc:'Supercharges CSS variables. Más de 200 custom properties para colores, espaciado, tipografía y animaciones.',cat:'framework',badge:'new',tag:'Variables',highlight:true},
  {name:'SASS / SCSS',url:'https://sass-lang.com',desc:'El preprocesador CSS más veterano. Variables, mixins, nesting y funciones para CSS escalable.',cat:'framework',badge:'free',tag:'Preprocesador'},
  {name:'PostCSS',url:'https://postcss.org',desc:'Transforma CSS con plugins de JavaScript. Autoprefixer, nesting nativo, y mucho más.',cat:'framework',badge:'free',tag:'Tooling'},

  // ── RECURSOS GRATUITOS (ASSETS) ──
  {name:'Google Fonts',url:'https://fonts.google.com',desc:'El catálogo gratuito de fuentes más usado. Pesos variables, descargas y código listo para embeber.',cat:'assets',badge:'free',tag:'Fuentes',highlight:true},
  {name:'Font Awesome',url:'https://fontawesome.com',desc:'La librería de iconos más clásica. Miles de iconos gratuitos con soporte CSS y SVG.',cat:'assets',badge:'free',tag:'Iconos'},
  {name:'Lucide',url:'https://lucide.dev',desc:'Set de iconos open source y minimalista. Casi 1.500 iconos limpios de línea fina.',cat:'assets',badge:'free',tag:'Iconos'},
  {name:'Tabler Icons',url:'https://tabler.io/icons',desc:'Más de 5.000 iconos SVG gratuitos, consistentes y listos para copiar.',cat:'assets',badge:'free',tag:'Iconos'},
  {name:'Phosphor Icons',url:'https://phosphoricons.com',desc:'Familia de iconos con 6 grosores: thin, light, regular, bold, fill y duotone.',cat:'assets',badge:'free',tag:'Iconos'},
  {name:'Heroicons',url:'https://heroicons.com',desc:'Iconos diseñados por el equipo de Tailwind, en variantes outline y solid.',cat:'assets',badge:'free',tag:'Iconos'},
  {name:'Simple Icons',url:'https://simpleicons.org',desc:'Más de 3.000 iconos SVG de marcas y logos populares, sin atribución.',cat:'assets',badge:'free',tag:'Marcas'},
  {name:'Iconify',url:'https://iconify.design',desc:'Más de 200.000 iconos de 150+ colecciones en una sola API.',cat:'assets',badge:'free',tag:'Iconos'},
  {name:'SVG Repo',url:'https://www.svgrepo.com',desc:'Más de 500.000 vectores e iconos SVG gratuitos organizados por estilo.',cat:'assets',badge:'free',tag:'Vectores'},
  {name:'unDraw',url:'https://undraw.co',desc:'Ilustraciones open source recolorables con el estilo de tu marca, sin atribución.',cat:'assets',badge:'free',tag:'Ilustraciones'},
  {name:'Storyset',url:'https://storyset.com',desc:'Ilustraciones personalizables y animadas de Freepik para tus interfaces.',cat:'assets',badge:'free',tag:'Ilustraciones'},
  {name:'DrawKit',url:'https://www.drawkit.com',desc:'Packs de ilustraciones vectoriales gratuitas, modernas y consistentes.',cat:'assets',badge:'free',tag:'Ilustraciones'},
  {name:'Unsplash',url:'https://unsplash.com',desc:'Fotos de alta resolución libres de derechos para tus proyectos.',cat:'assets',badge:'free',tag:'Fotos'},
  {name:'Pexels',url:'https://www.pexels.com',desc:'Fotos y vídeos gratuitos con licencia generosa de uso comercial.',cat:'assets',badge:'free',tag:'Fotos & vídeo'},
  {name:'Pixabay',url:'https://pixabay.com',desc:'Fotos, vectores, ilustraciones y vídeo bajo licencia libre de uso.',cat:'assets',badge:'free',tag:'Multimedia'},
  {name:'BGJar',url:'https://bgjar.com',desc:'Generador gratuito de fondos SVG para héroes y secciones de tu web.',cat:'assets',badge:'free',tag:'Fondos'},
  {name:'Get Waves',url:'https://getwaves.io',desc:'Genera ondas SVG para los fondos de tus secciones en un clic.',cat:'assets',badge:'free',tag:'Fondos'},
  {name:'Shape Divider',url:'https://www.shapedivider.app',desc:'Divisores de sección en SVG: ondas, ángulos y curvas para separar bloques.',cat:'assets',badge:'free',tag:'Fondos'},
  {name:'Fontjoy',url:'https://fontjoy.com',desc:'Genera combinaciones de tipografías que encajan entre sí con inteligencia artificial.',cat:'assets',badge:'free',tag:'Tipografía'},
];

// ── RENDER RESOURCES ─────────────────────
const CAT_CONFIG = {
  doc:        { label:'Documentación & Guías',  icon:'fa-book',           color:'linear-gradient(135deg,#3b82f6,#60a5fa)' },
  es:         { label:'En español',             icon:'fa-flag',           color:'linear-gradient(135deg,#ef4444,#f97316)' },
  cheatsheet: { label:'Cheat Sheets',           icon:'fa-file-code',      color:'linear-gradient(135deg,#06b6d4,#3b82f6)' },
  tool:       { label:'Herramientas & Utilidades',icon:'fa-wrench',       color:'linear-gradient(135deg,#f59e0b,#ef4444)' },
  generator:  { label:'Generadores CSS',        icon:'fa-wand-sparkles',  color:'linear-gradient(135deg,#60a5fa,#ec4899)' },
  playground: { label:'Playgrounds & Editores', icon:'fa-play-circle',    color:'linear-gradient(135deg,#10b981,#06b6d4)' },
  game:       { label:'Aprende jugando',        icon:'fa-gamepad',        color:'linear-gradient(135deg,#f43f5e,#fb923c)' },
  community:  { label:'Comunidad & Blogs',      icon:'fa-users',          color:'linear-gradient(135deg,#0ea5e9,#3b82f6)' },
  framework:  { label:'Frameworks & Herramientas',icon:'fa-layer-group',  color:'linear-gradient(135deg,#14b8a6,#10b981)' },
  assets:     { label:'Recursos gratuitos',     icon:'fa-gift',           color:'linear-gradient(135deg,#f43f5e,#f97316)' },
};

const BADGE_LABEL = { es:'🇪🇸 Español', en:'EN', free:'Gratis', tool:'Herramienta', new:'Nuevo' };

let currentResFilter = 'all';
let openCats = new Set();

function toggleResCat(cat) {
  if (openCats.has(cat)) openCats.delete(cat);
  else openCats.add(cat);
  const block = document.querySelector(`.res-category-block[data-cat="${cat}"]`);
  if (block) block.classList.toggle('open');
}

function renderResources(filter = 'all', query = '') {
  const container = document.getElementById('res-content');
  if (!container) return;

  const q = query.toLowerCase().trim();
  let items = RESOURCES.filter(r => {
    const matchCat  = filter === 'all' || r.cat === filter;
    const matchQ    = !q || r.name.toLowerCase().includes(q) || r.desc.toLowerCase().includes(q) || r.tag.toLowerCase().includes(q) || r.cat.includes(q);
    return matchCat && matchQ;
  });

  if (!items.length) {
    container.innerHTML = `<div class="res-no-results"><i class="fa fa-search-minus"></i>Sin resultados para "${query || filter}". Prueba otra búsqueda.</div>`;
    return;
  }

  // Group by category preserving order
  const order = ['doc','es','cheatsheet','tool','generator','assets','playground','game','community','framework'];
  const grouped = {};
  order.forEach(c => { grouped[c] = []; });
  items.forEach(r => { if (grouped[r.cat]) grouped[r.cat].push(r); });
  // Auto-expand categories that match an active search query
  if (q) { order.forEach(c => { if (grouped[c].length) openCats.add(c); }); }

  let html = '';
  order.forEach(cat => {
    const group = grouped[cat];
    if (!group.length) return;
    const cfg = CAT_CONFIG[cat];
    const isOpen = openCats.has(cat);
    html += `
      <div class="res-category-block${isOpen?' open':''}" data-cat="${cat}">
        <div class="res-cat-header" onclick="toggleResCat('${cat}')">
          <div class="res-cat-icon" style="background:${cfg.color};"><i class="fa ${cfg.icon}"></i></div>
          <span class="res-cat-title">${cfg.label}</span>
          <span class="res-cat-count">${group.length}</span>
          <i class="fa fa-chevron-down res-cat-chevron"></i>
        </div>
        <div class="res-cat-body"><div class="res-cat-body-inner"><div class="res-grid">
          ${group.map(r => `
            <a href="${r.url}" target="_blank" rel="noopener noreferrer" class="res-card${r.highlight?' highlight':''}" aria-label="Ir a ${r.name}">
              <div class="res-card-top">
                <span class="res-card-name">${r.name}</span>
                <span class="res-card-badge badge-${r.badge}">${BADGE_LABEL[r.badge]||r.badge}</span>
              </div>
              <div class="res-card-desc">${r.desc}</div>
              <div class="res-card-footer">
                <span class="res-card-tag"><i class="fa fa-tag" style="font-size:.6rem;"></i>${r.tag}</span>
                <i class="fa fa-arrow-right res-card-arrow"></i>
              </div>
            </a>`).join('')}
        </div></div></div>
      </div>`;
  });

  container.innerHTML = html;
}

function filterRes(cat, btn) {
  currentResFilter = cat;
  document.querySelectorAll('.res-filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const q = document.getElementById('res-search')?.value || '';
  renderResources(cat, q);
}

// Resource search
document.addEventListener('DOMContentLoaded', () => {
  renderResources();
  const rs = document.getElementById('res-search');
  if (rs) {
    let rt;
    rs.addEventListener('input', () => {
      clearTimeout(rt);
      rt = setTimeout(() => renderResources(currentResFilter, rs.value), 250);
    });
  }
  // Update total count badge
  const tc = document.getElementById('res-total-count');
  if (tc) tc.textContent = RESOURCES.length + '+';
});


// ── GLOSARIO CSS ──────────────────────────
const GLOSSARY = [
  // Básico
  {t:'CSS',c:'Básico',d:'Cascading Style Sheets: lenguaje que define la presentación visual de documentos HTML.'},
  {t:'Cascada',c:'Básico',d:'Algoritmo que resuelve qué regla gana cuando varias afectan al mismo elemento (origen, capas, especificidad, orden).'},
  {t:'Regla CSS',c:'Básico',d:'Unidad básica formada por selector y bloque de declaraciones entre llaves.'},
  {t:'Declaración',c:'Básico',d:'Pareja propiedad: valor dentro de una regla, terminada en punto y coma.'},
  {t:'Propiedad',c:'Básico',d:'Aspecto modificable de un elemento (color, margin, display…).'},
  {t:'Valor',c:'Básico',d:'Dato que se asigna a una propiedad (rojo, 16px, flex…).'},
  {t:'At-rule',c:'Básico',d:'Instrucción que empieza con @ (como @media, @layer, @font-face).'},
  {t:'Especificidad',c:'Básico',d:'Peso que determina qué regla gana: id > clase/atributo > etiqueta.'},
  {t:'Heredación',c:'Básico',d:'Propiedades como color o font modifican a los descendientes si no las sobrescriben.'},
  {t:'!important',c:'Básico',d:'Modificador que eleva una declaración por encima de la especificidad (úsalo con moderación).'},
  {t:'Box Model',c:'Básico',d:'Modelo de caja: content, padding, border y margin definen el tamaño y espaciado de todo elemento.'},
  {t:'User Agent',c:'Básico',d:'Hoja de estilos por defecto que aplica el navegador (a la que los resets igualan).'},
  {t:'Reset',c:'Básico',d:'Hoja de estilos que elimina los defaults del navegador para partir de cero.'},
  // Selectores
  {t:'Selector',c:'Selectores',d:'Patrón que indica a qué elementos se aplica una regla.'},
  {t:'Clase',c:'Selectores',d:'Selector .nombre que agrupa elementos reutilizables.'},
  {t:'ID',c:'Selectores',d:'Selector #nombre único en la página; especificidad muy alta.'},
  {t:'Universal',c:'Selectores',d:'Selector * que alcanza a todos los elementos.'},
  {t:'Pseudo-clase',c:'Selectores',d:'Estado del elemento (:hover, :focus, :nth-child…).'},
  {t:'Pseudo-elemento',c:'Selectores',d:'Parte del elemento (::before, ::after, ::selection…).'},
  {t:'Combinador',c:'Selectores',d:'Conector entre selectores: descendente (espacio), hijo (>), hermano (+ o ~).'},
  {t:'Atributo',c:'Selectores',d:'Selector [attr=valor] que apunta a elementos según sus atributos.'},
  {t:'Ampersand (&)',c:'Selectores',d:'Símbolo que referencia al selector padre en nesting.'},
  // Layout
  {t:'Display',c:'Layout',d:'Propiedad que define cómo se genera la caja: block, inline, flex, grid, none…'},
  {t:'Block',c:'Layout',d:'Caja apilada verticalmente que ocupa todo el ancho disponible.'},
  {t:'Inline',c:'Layout',d:'Caja en línea dentro del texto; ignora width/height y margenes verticales.'},
  {t:'Flexbox',c:'Layout',d:'Sistema de layout unidimensional con dirección de fila o columna.'},
  {t:'Grid',c:'Layout',d:'Sistema de layout bidimensional con filas y columnas explícitas.'},
  {t:'Gap',c:'Layout',d:'Espacio entre elementos hijo (soporta filas y columnas en grid/flex).'},
  {t:'Position',c:'Layout',d:'Propiedad que controla el posicionamiento: static, relative, absolute, fixed, sticky.'},
  {t:'Z-index',c:'Layout',d:'Orden de apilamiento de elementos que se superponen.'},
  {t:'Subgrid',c:'Layout',d:'Grid anidado que hereda las pistas del grid padre (grid-template: subgrid).'},
  {t:'Aspect-ratio',c:'Layout',d:'Propiedad que fija la proporción de un elemento sin depender del contenido.'},
  {t:'Containment',c:'Layout',d:'Técnica que aísla el render de un subárbol (contain: layout paint style size).'},
  {t:'Container',c:'Layout',d:'Elemento con container-type desde el que responden las container queries.'},
  // Color
  {t:'Hex',c:'Color',d:'Color en hexadecimal: #ff8800 (rojo, verde, azul).'},
  {t:'RGB / RGBA',c:'Color',d:'Color por canales rojo-verde-azul; RGBA añade canal alpha de transparencia.'},
  {t:'HSL / HSLA',c:'Color',d:'Color por tono-saturación-luminosidad, más intuitivo para variantes.'},
  {t:'Opacidad',c:'Color',d:'Transparencia del elemento completo con opacity (0 a 1).'},
  {t:'Gradiente',c:'Color',d:'Transición de colores con linear-gradient(), radial-gradient() o conic-gradient().'},
  {t:'color-mix()',c:'Color',d:'Función que mezcla dos colores en un espacio de color específico.'},
  {t:'currentColor',c:'Color',d:'Palabra clave que toma el valor de la propiedad color del elemento.'},
  // Tipografía
  {t:'Font-family',c:'Tipografía',d:'Pila de tipografías que decide la fuente a usar con fallbacks.'},
  {t:'Font-weight',c:'Tipografía',d:'Grosor del texto: normal (400), bold (700) o valores 100–900.'},
  {t:'Line-height',c:'Tipografía',d:'Altura de línea: sin unidad hereda proporción (1.5 ≈ 150%).'},
  {t:'Letter-spacing',c:'Tipografía',d:'Espaciado entre letras (tracking) en unidades de longitud.'},
  {t:'@font-face',c:'Tipografía',d:'At-rule que registra una fuente personalizada y su ruta.'},
  {t:'Fuente variable',c:'Tipografía',d:'Fuente con ejes interpolables (peso, ancho, inclinación) en un solo archivo.'},
  {t:'text-wrap',c:'Tipografía',d:'Control del salto de línea: balance equilibra los renglones, pretty optimiza párrafos.'},
  // Unidades
  {t:'px',c:'Unidades',d:'Píxel absoluto: mínimo controlable y predecible.'},
  {t:'rem',c:'Unidades',d:'Relativa al font-size de la raíz (16px por defecto).'},
  {t:'em',c:'Unidades',d:'Relativa al font-size del elemento (se compone en cascada).'},
  {t:'%',c:'Unidades',d:'Relativa al contenedor padre o a la propiedad correspondiente.'},
  {t:'vw / vh',c:'Unidades',d:'Porcentaje del viewport: 1vw = 1% del ancho, 1vh = 1% del alto.'},
  {t:'fr',c:'Unidades',d:'Fracción del espacio restante en CSS Grid.'},
  {t:'ch',c:'Unidades',d:'Ancho del carácter "0" de la fuente; ideal para medir texto.'},
  {t:'cqi / cqb',c:'Unidades',d:'Unidades relativas al container query (inline o block del contenedor).'},
  // Efectos
  {t:'Transition',c:'Efectos',d:'Transición suave entre dos estados de una propiedad.'},
  {t:'Animation',c:'Efectos',d:'Secuencia de fotogramas definida con @keyframes.'},
  {t:'@keyframes',c:'Efectos',d:'At-rule que declara los pasos (from/to o porcentajes) de una animación.'},
  {t:'Transform',c:'Efectos',d:'Función de transformación: translate, rotate, scale, skew, perspective.'},
  {t:'Filter',c:'Efectos',d:'Efectos visuales: blur, brightness, contrast, grayscale, drop-shadow…'},
  {t:'Backdrop-filter',c:'Efectos',d:'Filtro aplicado sobre lo que está detrás del elemento (glassmorphism).'},
  {t:'Clip-path',c:'Efectos',d:'Recorte del elemento con formas (circle, polygon, path…).'},
  {t:'Mask',c:'Efectos',d:'Transparencia del elemento mediante una imagen o gradiente.'},
  {t:'Box-shadow',c:'Efectos',d:'Sombra exterior (o interior) de una caja.'},
  {t:'cubic-bezier',c:'Efectos',d:'Curva que define la velocidad de una transición o animación.'},
  // Moderno
  {t:'Variable CSS',c:'Moderno',d:'Custom property --nombre que se reutiliza con var() (global en :root).'},
  {t:'var()',c:'Moderno',d:'Función que lee una custom property con fallback opcional.'},
  {t:'@property',c:'Moderno',d:'Registro de custom properties tipadas para poder animarlas.'},
  {t:'Nesting',c:'Moderno',d:'Anidación nativa de selectores sin preprocesadores.'},
  {t:'@layer',c:'Moderno',d:'Capas de cascada que ordenan la prioridad del CSS por nivel.'},
  {t:'Logical Properties',c:'Moderno',d:'Propiedades físicas/abstractas (margin-inline, padding-block) que respetan el modo de escritura.'},
  {t:'calc()',c:'Moderno',d:'Operaciones aritméticas entre unidades distintas.'},
  {t:'clamp()',c:'Moderno',d:'Valor fluido acotado: clamp(min, preferido, max).'},
  {t:'min() / max()',c:'Moderno',d:'Eligen el menor o mayor de varios valores declarados.'},
  {t:'Content-visibility',c:'Moderno',d:'Optimización que difiere el render del contenido fuera de pantalla.'},
  // Responsive
  {t:'Media Query',c:'Responsive',d:'Consulta @media que aplica estilos según viewport, orientación, preferencias…'},
  {t:'Breakpoint',c:'Responsive',d:'Punto donde cambia el layout según el ancho de pantalla.'},
  {t:'Mobile First',c:'Responsive',d:'Estrategia que diseña para móvil y escala con min-width.'},
  {t:'Container Query',c:'Responsive',d:'Consulta @container que responde al tamaño del contenedor, no de la pantalla.'},
  {t:'Viewport',c:'Responsive',d:'Área visible del navegador; el meta viewport la configura en móviles.'},
  {t:'Print CSS',c:'Responsive',d:'Estilos @media print para que la página se imprima bien.'},
  {t:'Accesibilidad',c:'Responsive',d:'Práctica que garantiza el uso por todas las personas: contraste, focus, aria y prefers-*. '},
];

const GLOSS_CATS = {
  'Básico':'#3b82f6','Selectores':'#06b6d4','Layout':'#0ea5e9','Color':'#ec4899',
  'Tipografía':'#f59e0b','Unidades':'#10b981','Efectos':'#f43f5e','Moderno':'#60a5fa','Responsive':'#14b8a6',
};

function renderGlossary(filter = 'all', query = '') {
  const container = document.getElementById('gloss-groups');
  const alpha = document.getElementById('gloss-alpha');
  const noRes = document.getElementById('gloss-no-results');
  const total = document.getElementById('gloss-total');
  if (!container) return;
  if (total) total.textContent = GLOSSARY.length;

  const q = query.toLowerCase().trim();
  let items = GLOSSARY.filter(g =>
    (filter === 'all' || g.t[0].toUpperCase() === filter) &&
    (!q || g.t.toLowerCase().includes(q) || g.d.toLowerCase().includes(q))
  );

  if (noRes) noRes.hidden = items.length > 0;
  if (alpha) {
    const letters = [...new Set(GLOSSARY.map(g => g.t[0].toUpperCase()))].sort();
    alpha.innerHTML = letters.map(l =>
      `<button class="gloss-letter${filter === l ? ' active' : ''}" onclick="filterGloss('${l}',this)" aria-pressed="${filter === l}">${l}</button>`
    ).join('');
  }

  const byLetter = {};
  items.forEach(g => {
    const l = g.t[0].toUpperCase();
    (byLetter[l] = byLetter[l] || []).push(g);
  });

  container.innerHTML = Object.keys(byLetter).sort().map(l => `
    <div class="gloss-group" id="gloss-${l}">
      <div class="gloss-letter-head"><span>${l}</span></div>
      <div class="gloss-grid">
        ${byLetter[l].map(g => `
          <div class="gloss-card">
            <div class="gloss-card-top">
              <span class="gloss-term">${g.t}</span>
              <span class="gloss-cat" style="background:${GLOSS_CATS[g.c] || '#3b82f6'};">${g.c}</span>
            </div>
            <div class="gloss-def">${g.d}</div>
          </div>`).join('')}
      </div>
    </div>`).join('') || '';
}

function filterGloss(letter, btn) {
  document.querySelectorAll('.gloss-letter').forEach(b => {
    b.classList.remove('active');
    b.setAttribute('aria-pressed', 'false');
  });
  if (btn) btn.classList.add('active');
  renderGlossary(letter, document.getElementById('gloss-search')?.value || '');
}

document.addEventListener('DOMContentLoaded', () => {
  renderGlossary();
  const gs = document.getElementById('gloss-search');
  if (gs) {
    let gt;
    gs.addEventListener('input', () => {
      clearTimeout(gt);
      gt = setTimeout(() => renderGlossary('all', gs.value), 120);
    });
  }
});


// ── VARIABLES QUIZ DATA ──────────────────
QUIZZES.variables = [
  {q:'¿Cómo se declara una variable CSS?',opts:['$primary: #3b82f6','var(--primary)','--primary: #3b82f6',':root { primary: #3b82f6 }'],ans:2,exp:'Las custom properties se declaran con dos guiones: --nombre: valor. Suelen ir en :root para ser globales.'},
  {q:'¿Cómo se usa una variable CSS?',opts:['$primary','var(--primary)','@primary','#{primary}'],ans:1,exp:'Las variables se referencian con la función var(): background: var(--primary).'},
  {q:'¿Qué hace var(--color, red)?',opts:['Siempre usa red','Usa --color si existe, si no, usa red (fallback)','Error de sintaxis','Solo funciona en :root'],ans:1,exp:'El segundo argumento de var() es el valor fallback usado si la variable no está definida.'},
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
let selIdx = 0;
function initSelGame(){
  const b = document.getElementById('sel-board');
  const a = document.getElementById('sel-answers');
  const f = document.getElementById('sel-feedback');
  if(!b) return;
  const ch = SEL_CHALLENGES[selIdx % SEL_CHALLENGES.length];
  b.innerHTML = ch.board;
  f.textContent = '';
  a.innerHTML = ch.opts.map((o,i)=>`<span class="sel-ans-chip" onclick="checkSel(${i},${ch.ans},'${ch.exp.replace(/'/g,"\'")}',this)">${o}</span>`).join('');
}
function checkSel(idx,ans,exp,el){
  const chips = document.querySelectorAll('.sel-ans-chip');
  chips.forEach(c=>c.style.pointerEvents='none');
  const fb = document.getElementById('sel-feedback');
  if(idx===ans){el.classList.add('ok');fb.innerHTML=`<span style="color:#10b981;"><i class="fa fa-check-circle"></i> ¡Correcto!</span> ${exp}`;}
  else{el.classList.add('bad');chips[ans].classList.add('ok');fb.innerHTML=`<span style="color:#ef4444;"><i class="fa fa-times-circle"></i> Incorrecto.</span> ${exp}`;}
}
function nextSelChallenge(){ selIdx++; initSelGame(); }
document.addEventListener('DOMContentLoaded', ()=>{ initSelGame(); calcSpec(); });

// ── GRADIENT BUILDER ─────────────────────
function updateGrad(){
  const type = document.getElementById('grad-type')?.value || 'linear-gradient';
  const angle = document.getElementById('grad-angle')?.value || 135;
  const c1 = document.getElementById('grad-c1')?.value || '#3b82f6';
  const c2 = document.getElementById('grad-c2')?.value || '#06b6d4';
  const c3 = document.getElementById('grad-c3')?.value || '#60a5fa';
  document.getElementById('grad-angle-val').textContent = angle + '°';
  let bg;
  if(type === 'radial-gradient') bg = `radial-gradient(circle, ${c1}, ${c2}, ${c3})`;
  else if(type === 'conic-gradient') bg = `conic-gradient(from ${angle}deg, ${c1}, ${c2}, ${c3})`;
  else bg = `linear-gradient(${angle}deg, ${c1}, ${c2}, ${c3})`;
  const prev = document.getElementById('grad-preview');
  const code = document.getElementById('grad-code');
  if(prev) prev.style.background = bg;
  if(code) code.textContent = 'background: ' + bg + ';';
}
function copyGradCode(){
  const t = document.getElementById('grad-code')?.textContent;
  if(t) navigator.clipboard.writeText(t).then(()=>showToast('Gradiente copiado ✓','success'));
}

// ── COLOR CONVERTER ───────────────────────
function convertColor(from, val){
  try{
    let r,g,b;
    if(from==='hex'){
      const h=val.trim().replace('#','');
      if(h.length<6) return;
      r=parseInt(h.slice(0,2),16);g=parseInt(h.slice(2,4),16);b=parseInt(h.slice(4,6),16);
    } else if(from==='rgb'){
      const m=val.match(/\d+/g);if(!m||m.length<3) return;
      r=+m[0];g=+m[1];b=+m[2];
    } else if(from==='hsl'){
      const m=val.match(/[\d.]+/g);if(!m||m.length<3) return;
      const [h,s,l]=[+m[0],+m[1]/100,+m[2]/100];
      const c=(1-Math.abs(2*l-1))*s,x=c*(1-Math.abs((h/60)%2-1)),mm=l-c/2;
      let rr=0,gg=0,bb=0;
      if(h<60){rr=c;gg=x;}else if(h<120){rr=x;gg=c;}else if(h<180){gg=c;bb=x;}else if(h<240){gg=x;bb=c;}else if(h<300){rr=x;bb=c;}else{rr=c;bb=x;}
      r=Math.round((rr+mm)*255);g=Math.round((gg+mm)*255);b=Math.round((bb+mm)*255);
    }
    const hex='#'+[r,g,b].map(v=>v.toString(16).padStart(2,'0')).join('');
    const [h,s,l]=rgbToHsl(r,g,b);
    if(from!=='hex') document.getElementById('conv-hex').value=hex;
    if(from!=='rgb') document.getElementById('conv-rgb').value=`${r}, ${g}, ${b}`;
    if(from!=='hsl') document.getElementById('conv-hsl').value=`${h}, ${s}%, ${l}%`;
    const p=document.getElementById('conv-preview');if(p) p.style.background=hex;
  }catch(e){}
}

// ── TYPOGRAPHY TESTER ─────────────────────
function updateTypeTester(){
  const sz=document.getElementById('tt-size')?.value||32;
  const wt=document.getElementById('tt-weight')?.value||700;
  const sp=document.getElementById('tt-spacing')?.value||0;
  const lh=document.getElementById('tt-lh')?.value||13;
  const lhVal=(lh/10).toFixed(1);
  document.getElementById('tt-size-val').textContent=sz+'px';
  document.getElementById('tt-weight-val').textContent=wt;
  document.getElementById('tt-spacing-val').textContent=sp+'px';
  document.getElementById('tt-lh-val').textContent=lhVal;
  const prev=document.getElementById('tt-preview');
  if(prev){prev.style.fontSize=sz+'px';prev.style.fontWeight=wt;prev.style.letterSpacing=sp+'px';prev.style.lineHeight=lhVal;}
  const code=document.getElementById('tt-code');
  if(code) code.textContent=`font-size: ${sz}px; font-weight: ${wt}; letter-spacing: ${sp}px; line-height: ${lhVal};`;
}
function copyTypeTester(){
  const t=document.getElementById('tt-code')?.textContent;
  if(t) navigator.clipboard.writeText(t).then(()=>showToast('CSS copiado ✓','success'));
}

// ── TIMING BAR DEMO ──────────────────────
function animBar(wrap, timing){
  const bar=wrap.querySelector('div');
  bar.style.transition='none';
  bar.style.width='0%';
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
    bar.style.transition=`width 1.4s ${timing}`;
    bar.style.width='100%';
  }));
}

// ── SPECIFICITY CALCULATOR ────────────────
function calcSpec(){
  const input=document.getElementById('spec-input');
  if(!input) return;
  let sel=input.value.trim();
  let A=0,B=0,C=0,D=0;
  // Remove inline style indicator
  if(sel==='inline'){ A=1; }
  else {
    // Count IDs
    B=(sel.match(/#[a-zA-Z_-][a-zA-Z0-9_-]*/g)||[]).length;
    // Strip IDs and :not() content for further counting
    let stripped=sel.replace(/#[a-zA-Z_-][a-zA-Z0-9_-]*/g,'').replace(/:not\(([^)]*)\)/g,'$1');
    // Count classes, pseudo-classes (not ::), attributes
    const cls=(stripped.match(/\.[a-zA-Z_-][a-zA-Z0-9_-]*/g)||[]).length;
    const attr=(stripped.match(/\[[^\]]+\]/g)||[]).length;
    const pseudo=(stripped.match(/(?<!:):[a-zA-Z-]+(?!\()/g)||[]).length;
    C=cls+attr+pseudo;
    // Count elements and ::pseudo-elements
    const els=(stripped.match(/(?:^|\s+|[>+~])([a-zA-Z][a-zA-Z0-9-]*)/g)||[]).length;
    const pelems=(stripped.match(/::[a-zA-Z-]+/g)||[]).length;
    D=els+pelems;
  }
  const setEl=(id,v)=>{const e=document.getElementById(id);if(e)e.textContent=v;};
  setEl('spec-a',A);setEl('spec-b',B);setEl('spec-c',C);setEl('spec-d',D);
  setEl('spec-total','('+A+','+B+','+C+','+D+')');
  const total=A*1000+B*100+C*10+D;
  const verdict=document.getElementById('spec-verdict');
  if(verdict){
    const msg=total>=1000?'⚠️ Muy alta — equivale a estilo inline':total>=100?'🔴 Alta — evitar en proyectos grandes':total>=10?'🟡 Media — usar con moderación':'🟢 Baja — buena práctica';
    verdict.textContent=`Puntuación: ${total} → ${msg}`;
  }
}
document.addEventListener('DOMContentLoaded',()=>{
  const si=document.getElementById('spec-input');
  if(si) si.addEventListener('input',calcSpec);
  updateTypeTester();
  updateGrad();
  // Init conv-hex default
  const ch=document.getElementById('conv-hex');
  if(ch){ ch.value='#3b82f6'; convertColor('hex','#3b82f6'); }
});


// ── GRID QUIZ ────────────────────────────
QUIZZES.grid = [
  {q:'¿Qué valor crea columnas iguales que se ajustan solas?',opts:['repeat(3,1fr)','auto-fit','repeat(auto-fit,minmax(200px,1fr))','grid: auto'],ans:2,exp:'repeat(auto-fit, minmax(200px, 1fr)) crea columnas que se adaptan automáticamente al espacio disponible.'},
  {q:'¿Qué propiedad nombra un área del grid?',opts:['grid-column','grid-area','grid-name','grid-zone'],ans:1,exp:'grid-area asigna un nombre al elemento para usarlo con grid-template-areas.'},
  {q:'¿Cuántas dimensiones maneja CSS Grid?',opts:['Solo filas','Solo columnas','Dos: filas Y columnas','Depende del navegador'],ans:2,exp:'CSS Grid es bidimensional: maneja filas y columnas simultáneamente, a diferencia de Flexbox.'},
];

// ── DISPLAY TOGGLE DEMOS ─────────────────
function toggleDisplayNone(){
  const el=document.getElementById('toggle-demo-target');
  if(!el) return;
  el.style.display = el.style.display==='none' ? '' : 'none';
}
function toggleVisibility(){
  const el=document.getElementById('toggle-demo-target');
  if(!el) return;
  el.style.visibility = el.style.visibility==='hidden' ? '' : 'hidden';
}
function toggleOpacity(){
  const el=document.getElementById('toggle-demo-target');
  if(!el) return;
  el.style.opacity = el.style.opacity==='0' ? '1' : '0';
  el.style.transition='opacity .4s';
}

// ── ANIMATION PAUSE ──────────────────────
let animPaused = false;
function toggleAnimPause(){
  animPaused = !animPaused;
  const btn = document.getElementById('anim-pause-btn');
  if(animPaused){
    document.querySelectorAll('.anim-box').forEach(b=>b.style.animationPlayState='paused');
    if(btn){ btn.innerHTML='<i class="fa fa-play"></i> Reanudar animaciones'; btn.style.color='var(--accent)'; btn.style.borderColor='var(--accent)'; }
  } else {
    document.querySelectorAll('.anim-box').forEach(b=>b.style.animationPlayState='running');
    if(btn){ btn.innerHTML='<i class="fa fa-pause"></i> Pausar todas las animaciones'; btn.style.color=''; btn.style.borderColor=''; }
  }
}

// ── FILTER SLIDERS ───────────────────────
function updateFilters(){
  const demo = document.getElementById('filter-subject-demo');
  if (!demo) return;
  const blur   = document.getElementById('fs-blur')?.value || 0;
  const bright = document.getElementById('fs-brightness')?.value || 10;
  const cont   = document.getElementById('fs-contrast')?.value || 10;
  const gray   = document.getElementById('fs-grayscale')?.value || 0;
  const hue    = document.getElementById('fs-hue')?.value || 0;
  const sat    = document.getElementById('fs-saturate')?.value || 10;
  const bv=blur+'px', bri=(bright/10).toFixed(1), cv=(cont/10).toFixed(1), gv=gray+'%', hv=hue+'deg', sv=(sat/10).toFixed(1);
  document.getElementById('fv-blur').textContent=bv;
  document.getElementById('fv-brightness').textContent=bri;
  document.getElementById('fv-contrast').textContent=cv;
  document.getElementById('fv-grayscale').textContent=gv;
  document.getElementById('fv-hue').textContent=hv;
  document.getElementById('fv-saturate').textContent=sv;
  const f=`blur(${bv}) brightness(${bri}) contrast(${cv}) grayscale(${gv}) hue-rotate(${hv}) saturate(${sv})`;
  const subj=document.getElementById('filter-subject-demo');
  if(subj) subj.style.filter=f;
  const out=document.getElementById('filter-code-out');
  if(out) out.textContent=`filter: blur(${bv}) brightness(${bri}) contrast(${cv}) grayscale(${gv}) hue-rotate(${hv}) saturate(${sv});`;
}
function copyFilterCode(){
  const t=document.getElementById('filter-code-out')?.textContent;
  if(t) navigator.clipboard.writeText(t).then(()=>showToast('Filtro CSS copiado ✓','success'));
}

// ── PROJECT CHECKLIST ────────────────────
const CHECKLIST_ITEMS = [
  'Variables CSS en :root para colores y espaciado',
  'box-sizing: border-box en el reset',
  'display:flex o grid para el layout',
  'Tipografía con rem y clamp() para tamaños fluidos',
  'Media queries con enfoque Mobile First',
  'Transiciones con transform/opacity (no width/height)',
  'Colores con contraste WCAG AA (ratio ≥ 4.5:1)',
  ':focus-visible definido para accesibilidad de teclado',
  '@media prefers-reduced-motion implementado',
  'Imágenes con loading="lazy" y alt descriptivo',
  'Fuentes con font-display: swap',
  'Código organizado con comentarios de secciones',
];
function initChecklist(){
  const container=document.getElementById('checklist-items');
  if(!container) return;
  const saved=JSON.parse(localStorage.getItem('cmg-checklist')||'[]');
  CHECKLIST_ITEMS.forEach((item,i)=>{
    const checked=saved.includes(i);
    const div=document.createElement('div');
    div.style.cssText='display:flex;align-items:flex-start;gap:.7rem;padding:.5rem .7rem;border-radius:var(--radius-sm);cursor:pointer;transition:background var(--transition);';
    div.innerHTML=`<div style="width:18px;height:18px;border-radius:4px;border:2px solid ${checked?'#10b981':'var(--border)'};background:${checked?'#10b981':'transparent'};display:flex;align-items:center;justify-content:center;flex-shrink:0;margin-top:1px;transition:all .2s;"><i class="fa fa-check" style="font-size:.6rem;color:#fff;opacity:${checked?1:0};"></i></div><span style="font-size:.82rem;color:${checked?'var(--text-strong)':'var(--text-muted)'};text-decoration:${checked?'none':'none'};line-height:1.4;">${item}</span>`;
    div.onclick=()=>toggleCheck(i,div);
    div.onmouseenter=()=>div.style.background='rgba(59,130,246,.06)';
    div.onmouseleave=()=>div.style.background='';
    container.appendChild(div);
  });
  updateChecklistBar();
}
function toggleCheck(idx,div){
  let saved=JSON.parse(localStorage.getItem('cmg-checklist')||'[]');
  if(saved.includes(idx)){
    saved=saved.filter(i=>i!==idx);
    div.querySelector('div').style.cssText+='border-color:var(--border);background:transparent;';
    div.querySelector('div i').style.opacity=0;
    div.querySelector('span').style.color='var(--text-muted)';
  } else {
    saved.push(idx);
    div.querySelector('div').style.cssText+='border-color:#10b981;background:#10b981;';
    div.querySelector('div i').style.opacity=1;
    div.querySelector('span').style.color='var(--text-strong)';
  }
  localStorage.setItem('cmg-checklist',JSON.stringify(saved));
  updateChecklistBar();
}
function updateChecklistBar(){
  const saved=JSON.parse(localStorage.getItem('cmg-checklist')||'[]');
  const pct=Math.round(saved.length/CHECKLIST_ITEMS.length*100);
  const bar=document.getElementById('checklist-bar');
  const score=document.getElementById('checklist-score');
  if(bar) bar.style.width=pct+'%';
  if(score) score.textContent=saved.length+'/'+CHECKLIST_ITEMS.length;
}

// ── UNITS DEMO ──────────────────────────
function updateUnits(){
  const demos = document.getElementById('unit-demos');
  if (!demos) return;
  const rootSz=+document.getElementById('unit-root-size')?.value||16;
  const parentSz=+document.getElementById('unit-parent-size')?.value||16;
  document.getElementById('unit-root-val').textContent=rootSz;
  document.getElementById('unit-parent-val').textContent=parentSz;
  document.documentElement.style.setProperty('--unit-demo-root',rootSz+'px');
  const rootEm=rootSz/16;
  const parentEm=parentSz/16;
  const pxVal=16;
  const emVal=parentSz;
  const remVal=rootSz;
  const percentVal=Math.round((parentSz/parentSz)*100);
  const chVal=Math.round(rootSz*.5);
  const items=[
    {unit:'px',ref:'Absoluta (fija)',val:pxVal+'px',color:'var(--accent)'},
    {unit:'em',ref:'Relativa al padre ('+parentSz+'px)',val:emVal+'px',color:'#06b6d4'},
    {unit:'rem',ref:'Relativa al root ('+rootSz+'px)',val:remVal+'px',color:'#10b981'},
    {unit:'%',ref:'Porcentaje del padre',val:percentVal+'%',color:'#f59e0b'},
    {unit:'ch',ref:'Ancho de "0"',val:chVal+'px',color:'#f43f5e'},
  ];
  let codeLines=[];
  demos.innerHTML=items.map(it=>{
    const barW=Math.min(100,Math.max(8,it.val.replace(/[^0-9.]/g,'')/2.5));
    codeLines.push(`${it.unit} → ${it.val}`);
    return `<div style="display:flex;align-items:center;gap:.8rem;">
      <div style="min-width:40px;font-family:var(--font-mono);font-size:.78rem;font-weight:700;color:${it.color};">${it.unit}</div>
      <div style="flex:1;height:22px;background:var(--bg-card);border-radius:4px;overflow:hidden;position:relative;">
        <div style="height:100%;width:${barW}%;background:${it.color};border-radius:4px;transition:width .3s;"></div>
      </div>
      <div style="min-width:60px;font-family:var(--font-mono);font-size:.72rem;color:var(--text-muted);text-align:right;">${it.val}</div>
      <div style="min-width:140px;font-size:.68rem;color:var(--text-muted);">${it.ref}</div>
    </div>`;
  }).join('');
  const codeOut=document.getElementById('unit-code-out');
  if(codeOut) codeOut.textContent=codeLines.join(' · ');
}
function copyUnitCode(){
  const t=document.getElementById('unit-code-out')?.textContent;
  if(t) navigator.clipboard.writeText(t).then(()=>showToast('Unidades copiadas ✓','success'));
}

// ── OBJECT-FIT DEMO ──────────────────────
let currentObjectFit='cover';
function setObjectFit(val){
  currentObjectFit=val;
  document.querySelectorAll('#objectfit-demo .of-box').forEach(b=>{
    b.style.objectFit=val;
  });
  document.querySelectorAll('#objectfit-demo .of-label').forEach(l=>{
    l.textContent=val;
    l.style.color=val===l.dataset.val?'var(--accent)':'var(--text-muted)';
  });
}
function initObjectFitDemo(){
  const container=document.getElementById('objectfit-demo');
  if(!container) return;
  const colors=['linear-gradient(135deg,#3b82f6,#60a5fa)','linear-gradient(135deg,#06b6d4,#3b82f6)','linear-gradient(135deg,#10b981,#06b6d4)','linear-gradient(135deg,#f59e0b,#ef4444)'];
  const ars=['1/1','4/3','16/9','3/4'];
  container.innerHTML=ars.map((ar,i)=>{
    const [w,h]=ar.split('/');
    const wPct=Math.round(parseInt(w)/Math.max(parseInt(w),parseInt(h))*100);
    return `<div style="text-align:center;flex:1;min-width:120px;">
      <div style="position:relative;width:100%;aspect-ratio:${ar};border-radius:var(--radius-sm);overflow:hidden;border:1px solid var(--border);">
        <div style="width:100%;height:100%;background:${colors[i]};object-fit:${currentObjectFit};" class="of-box"></div>
      </div>
      <div style="margin-top:.4rem;font-size:.72rem;color:var(--text-muted);">aspect-ratio: ${ar}</div>
      <div class="of-label" data-val="${currentObjectFit}" style="font-size:.72rem;font-weight:700;color:var(--accent);">${currentObjectFit}</div>
    </div>`;
  }).join('');
}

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

// ── DOMContentLoaded additions ────────────
document.addEventListener('DOMContentLoaded',()=>{
  initChecklist();
  updateFilters();
  // init Grid quiz
  if(QUIZZES.grid) renderQuiz('grid');
  // init new section quizzes
  ['unidades','scrollsnap','nesting','coloresmodernos','modosfusion','compatibilidad','matematicas'].forEach(id=>{ if(QUIZZES[id]) renderQuiz(id); });
  // init interactive demos for new sections
  updateUnits();
  initObjectFitDemo();
});

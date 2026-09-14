/* ═════════════════════════════════════════════════════════════
   build-pages.mjs — Genera la estructura multi-página de
   la CSS Master Guide a partir de index.html.

   Estructura de salida:
     index.html                          → hub principal (portada + módulos)
     pages/<seccion-principal>/index.html → hub del módulo
     pages/<seccion-principal>/<leccion>.html → lecciones independientes

   Uso: node scripts/build-pages.mjs
   ═════════════════════════════════════════════════════════════ */
import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = resolve(ROOT, 'index.html');
const PAGES_DIR = resolve(ROOT, 'pages');

// ── CONFIGURACIÓN DE MÓDULOS ────────────────────────────────
// Cada módulo es una "sección principal". Cada lección es un tema.
const GROUPS = [
  {
    dir: 'fundamentos', label: 'Fundamentos de CSS', num: 'Módulo I', icon: 'fa-lightbulb',
    color: 'linear-gradient(135deg,#3b82f6,#06b6d4)',
    desc: 'Domina los cimientos: qué es CSS, sintaxis, selectores, colores, tipografía, reset, unidades y fuentes tipográficas.',
    lessons: [
      { id: 'intro',         file: 'introduccion.html',     label: 'Introducción' },
      { id: 'sintaxis',      file: 'sintaxis.html',         label: 'Sintaxis' },
      { id: 'selectores',    file: 'selectores.html',       label: 'Selectores' },
      { id: 'colores',       file: 'colores.html',          label: 'Colores' },
      { id: 'tipografia',    file: 'tipografia.html',       label: 'Tipografía' },
      { id: 'reset',         file: 'reset.html',            label: 'Reset & Normalize', level: 'basic', icon: 'fa-broom',
        kw: ['reset','normalize','meyer reset','box-sizing','normalizar','estilos por defecto','user agent'] },
      { id: 'unidades',      file: 'unidades.html',         label: 'Unidades CSS' },
      { id: 'fontface',      file: 'font-face.html',        label: '@font-face' },
      { id: 'variablefonts', file: 'variable-fonts.html',   label: 'Fuentes variables', level: 'adv', icon: 'fa-sliders',
        kw: ['variable fonts','font-variation-settings','wght','wdth','ital','opsz','fuentes variables','optical sizing'] },
      { id: 'opentype',      file: 'opentype.html',         label: 'OpenType & @font-palette' },
      { id: 'textwrap',      file: 'text-wrap.html',        label: 'text-wrap & A11y' },
      { id: 'listas',        file: 'listas.html',           label: 'Listas', level: 'basic', icon: 'fa-list-ul',
        kw: ['list-style','list-style-type','::marker','marker','listas','ul','ol','viñetas','markers personalizados'] },
      { id: 'tablas',        file: 'tablas.html',           label: 'Tablas', level: 'basic', icon: 'fa-table',
        kw: ['table','border-collapse','thead','tbody','th','td','zebra','striped','tablas','caption'] },
      { id: 'librerias',     file: 'librerias-frameworks.html', label: 'Librerías y Frameworks', level: 'basic', icon: 'fa-cubes',
        kw: ['bootstrap','tailwind','bulma','foundation','framework css','utilidades','utility-first','CDN','librería css','sass','componentes','grid de 12','design tokens','purga'] },
    ],
  },
  {
    dir: 'maquetacion', label: 'Layout y Posicionamiento', num: 'Módulo II', icon: 'fa-th-large',
    color: 'linear-gradient(135deg,#06b6d4,#3b82f6)',
    desc: 'Estructura visual de la página: box model, display, posición, Flexbox, Grid, Subgrid, multi-columna, aspect-ratio, contención y diseño responsive.',
    lessons: [
      { id: 'boxmodel',      file: 'box-model.html',        label: 'Box Model' },
      { id: 'display',       file: 'display.html',          label: 'Display' },
      { id: 'position',      file: 'position.html',         label: 'Posicionamiento' },
      { id: 'headers',       file: 'headers-navbars.html',  label: 'Headers y Navbars', level: 'mid', icon: 'fa-bars',
        kw: ['header','navbar','nav','menú','sticky','hamburguesa','logo','cta','offcanvas','skip link','aria','navegación'] },
      { id: 'cajas',         file: 'cajas-contenedores.html', label: 'Cajas, tarjetas y contenedores', level: 'mid', icon: 'fa-box-open',
        kw: ['contenedor','container','tarjeta','card','caja','centrado','center','max-width','margin auto','glass card','componente','box'] },
      { id: 'floats',        file: 'floats.html',           label: 'Floats & Clear', level: 'mid', icon: 'fa-arrow-right-long',
        kw: ['float','clear','clearfix','floats','legacy','texto alrededor','layout antiguo'] },
      { id: 'flexbox',       file: 'flexbox.html',          label: 'Flexbox' },
      { id: 'grid',          file: 'grid.html',             label: 'CSS Grid' },
      { id: 'subgrid',       file: 'subgrid.html',          label: 'Subgrid' },
      { id: 'multicolumn',   file: 'multicolumn.html',      label: 'Multi-column' },
      { id: 'aspectratio',   file: 'aspect-ratio.html',     label: 'Aspect Ratio' },
      { id: 'contain',       file: 'contain.html',          label: 'Contain & Content-visibility', level: 'adv', icon: 'fa-boxes-stacked',
        kw: ['contain','containment','layout','paint','size','style','content-visibility','performance','renderizado'] },
      { id: 'responsive',    file: 'responsive.html',       label: 'Diseño Responsive' },
      { id: 'imagenes',      file: 'imagenes-responsive.html', label: 'Imágenes responsive', level: 'mid', icon: 'fa-images',
        kw: ['srcset','sizes','picture','img responsive','art direction','webp','lazy','imágenes responsive'] },
      { id: 'containerqueries', file: 'container-queries.html', label: 'Container Queries', level: 'adv', icon: 'fa-compress',
        kw: ['container-type','container-query','cqw','cqi','cqb','container-name','container','componente','responsive'] },
      { id: 'print',         file: 'print.html',            label: 'Print CSS' },
    ],
  },
  {
    dir: 'estilos-efectos', label: 'UI: Interfaz, Efectos y CSS Moderno', num: 'Módulo III', icon: 'fa-window-restore',
    color: 'linear-gradient(135deg,#f59e0b,#ef4444)',
    desc: 'Efectos visuales, animaciones, CSS moderno, formularios y componentes interactivos para una interfaz completa, rematados con el proyecto final.',
    lessons: [
      { id: 'transiciones',  file: 'transiciones.html',     label: 'Transiciones' },
      { id: 'transformaciones', file: 'transformaciones.html', label: 'Transformaciones' },
      { id: 'animaciones',   file: 'animaciones.html',      label: 'Animaciones' },
      { id: 'sombras',       file: 'sombras.html',          label: 'Sombras', level: 'mid', icon: 'fa-moon',
        kw: ['box-shadow','text-shadow','drop-shadow','sombra','glow','neumorphism','inset','elevación'] },
      { id: 'gradientes',    file: 'gradientes.html',       label: 'Gradientes', level: 'mid', icon: 'fa-fill-drip',
        kw: ['linear-gradient','radial-gradient','conic-gradient','gradientes','repeating','color-stop','patrones'] },
      { id: 'background',    file: 'background.html',       label: 'Background avanzado', level: 'mid', icon: 'fa-palette',
        kw: ['background','múltiples fondos','background-size','background-blend-mode','background-clip','overlay','parallax','texto con gradiente'] },
      { id: 'filtros',       file: 'filtros.html',          label: 'Filtros CSS' },
      { id: 'masks',         file: 'masks.html',            label: 'Máscaras y clip-path', level: 'adv', icon: 'fa-mask',
        kw: ['mask','mask-image','mask-repeat','mask-position','mask-size','webkit-mask','clip-path','transparente','shape'] },
      { id: 'shapes',        file: 'shapes.html',           label: 'CSS Shapes' },
      { id: 'scrollanim',    file: 'scroll-animations.html',label: 'Scroll Animations' },
      { id: 'scrollsnap',    file: 'scroll-snap.html',      label: 'Scroll Snap' },
      { id: 'variables',     file: 'variables.html',        label: 'Variables CSS' },
      { id: 'darkmode',      file: 'modo-oscuro.html',      label: 'Modo oscuro', level: 'mid', icon: 'fa-circle-half-stroke',
        kw: ['dark mode','modo oscuro','prefers-color-scheme','color-scheme','light-dark','tema','tema oscuro','data-theme'] },
      { id: 'pseudoclases',  file: 'pseudo-clases.html',    label: 'Pseudo-clases' },
      { id: 'pseudoelementos', file: 'pseudo-elementos.html', label: 'Pseudo-elementos' },
      { id: 'funciones',     file: 'funciones.html',        label: 'Funciones CSS' },
      { id: 'errores',       file: 'errores.html',          label: 'Errores comunes' },
      { id: 'layers',        file: 'cascade-layers.html',   label: '@layer (Cascade Layers)', level: 'adv', icon: 'fa-timeline',
        kw: ['@layer','cascade layers','capas en cascada','!important','layer','especificidad','orden de capas','@import'] },
      { id: 'nesting',       file: 'nesting.html',          label: 'CSS Nesting' },
      { id: 'scope',         file: 'scope.html',           label: '@scope', level: 'adv', icon: 'fa-diagram-project',
        kw: ['@scope','scoping','scope','css scoping',':scope','donut scope','componentes aislados','nuevo css'] },
      { id: 'arquitectura',  file: 'arquitectura.html',    label: 'Arquitectura CSS', level: 'adv', icon: 'fa-sitemap',
        kw: ['BEM','ITCSS','SMACSS','OOCSS','arquitectura css','metodología','block element modifier','organización','capas'] },
      { id: 'cssproperty',   file: 'at-property.html',      label: '@property (Houdini)' },
      { id: 'logical',       file: 'logical-properties.html', label: 'Logical Properties' },
      { id: 'interaction',   file: 'interaccion-touch.html',label: 'overscroll & touch' },
      { id: 'accesibilidad', file: 'accesibilidad.html',   label: 'Accesibilidad CSS', level: 'mid', icon: 'fa-universal-access',
        kw: ['accesibilidad','a11y','focus-visible','outline','contraste','WCAG','prefers-reduced-motion','sr-only','lector de pantalla','teclado'] },
      { id: 'formularios',   file: 'formularios.html',      label: 'Formularios' },
      { id: 'counters',      file: 'counters.html',         label: 'CSS Counters' },
      { id: 'scrollbars',    file: 'scrollbars.html',       label: 'Custom Scrollbars' },
      { id: 'objectfit',     file: 'object-fit.html',       label: 'object-fit' },
      { id: 'viewtransitions', file: 'view-transitions.html', label: 'View Transitions', level: 'adv', icon: 'fa-clapperboard',
        kw: ['view-transition','startViewTransition','view transition','transiciones de página','cross-fade','snapshot','animation'] },
      { id: 'anchor',       file: 'anchor-positioning.html', label: 'Anchor Positioning', level: 'adv', icon: 'fa-anchor',
        kw: ['anchor positioning','position-anchor','anchor-name','inset-area','anchor()','popover','tooltip','top layer'] },
      { id: 'proyecto',      file: 'proyecto-final.html',   label: 'Proyecto Final (Landing Page)', level: 'adv', icon: 'fa-rocket',
        kw: ['landing page','proyecto','completo','práctica','final'] },
      { id: 'coloresmodernos', file: 'colores-modernos.html', label: 'Colores CSS modernos', level: 'adv', icon: 'fa-palette',
        kw: ['color-mix','oklch','lch','lab','hwb','colores relativos','from','color()','espacios de color','css color 5','mezcla de colores','interpolación'] },
      { id: 'modosfusion',    file: 'modos-fusion.html',     label: 'Modos de Fusión', level: 'mid', icon: 'fa-blender',
        kw: ['mix-blend-mode','background-blend-mode','modos de fusión','blend','multiply','screen','overlay','isolation','blend modes','psd'] },
      { id: 'compatibilidad', file: 'compatibilidad.html',   label: 'Compatibilidad y @supports', level: 'mid', icon: 'fa-globe',
        kw: ['@supports','feature queries','prefijos css','soporte navegadores','caniuse','@media (hover)','font-tech','selector()','degradación elegante','progressive enhancement'] },
      { id: 'matematicas',    file: 'matematicas-css.html',  label: 'Matemáticas CSS avanzadas', level: 'adv', icon: 'fa-calculator',
        kw: ['round()','mod()','rem()','trigonometría','sin','cos','tan','atan2','exp','log','pow','sqrt','hypot','matemáticas css','calc','round'] },
    ],
  },
  {
    dir: 'cheatsheets', label: 'Cheatsheets y Recetas', num: 'Módulo IV', icon: 'fa-clipboard-list',
    color: 'linear-gradient(135deg,#8b5cf6,#ec4899)',
    desc: 'Referencia rápida para el día a día: cheatsheets visuales de Flexbox, Grid, unidades, colores y animaciones, más recetas de componentes listos para copiar (botones, tarjetas, loaders y efectos).',
    lessons: [
      { id: 'cheat-flexgrid', file: 'cheat-flexbox-grid.html', label: 'Cheatsheet: Flexbox y Grid', level: 'basic', icon: 'fa-grip',
        kw: ['cheatsheet','flexbox','grid','resumen','referencia rápida','flex-direction','justify-content','align-items','gap','grid-template-columns','grid-template-areas','place-items','atajos'] },
      { id: 'cheat-unidades-color', file: 'cheat-unidades-y-colores.html', label: 'Cheatsheet: Unidades y Colores', level: 'basic', icon: 'fa-ruler-combined',
        kw: ['cheatsheet','unidades','px','rem','em','vh','vw','clamp','colores','hex','rgb','hsl','oklch','color-mix','resumen','referencia rápida'] },
      { id: 'cheat-animaciones', file: 'cheat-animaciones-y-efectos.html', label: 'Cheatsheet: Animaciones y Efectos', level: 'mid', icon: 'fa-wand-magic-sparkles',
        kw: ['cheatsheet','animaciones','transition','@keyframes','transform','filter','box-shadow','hover','resumen','referencia rápida','efectos'] },
      { id: 'recetas', file: 'recetas-componentes.html', label: 'Recetas: componentes para copiar', level: 'mid', icon: 'fa-puzzle-piece',
        kw: ['recetas','botones','button','tarjetas','card','loader','spinner','navbar','badge','tooltip','skeleton','componente','copiar','patrón','snippet'] },
    ],
  },
  {
    dir: 'glosario', label: 'Glosario', num: 'Módulo V', icon: 'fa-book-open',
    color: 'linear-gradient(135deg,#3b82f6,#6366f1)',
    desc: 'Diccionario rápido de CSS con más de 70 términos, propiedades y conceptos explicados en una línea.',
    standalone: true,
    lessons: [
      { id: 'glosario', file: 'glosario.html', label: 'Glosario CSS', level: 'basic', icon: 'fa-book-open',
        kw: ['glosario','diccionario','términos','definiciones','conceptos','propiedades','selectores','funciones css'] },
    ],
  },
  {
    dir: 'recursos', label: 'Recursos Web', num: 'Módulo VI', icon: 'fa-globe',
    color: 'linear-gradient(135deg,#14b8a6,#06b6d4)',
    desc: 'Directorio con las mejores webs para CSS: documentación, herramientas, generadores, juegos, comunidades, frameworks y recursos gratuitos — con buscador.',
    standalone: true,
    lessons: [
      { id: 'recursos', file: 'recursos.html', label: 'Webs útiles para CSS' },
    ],
  },
];


const VISIBLE_GROUPS = GROUPS.filter(g => !g.hidden);

// ── REPARTO DE LECCIONES ───────────────────────────────────
// Cada lección vive en la carpeta de su módulo (fundamentos, maquetacion,
// estilos-efectos…), de modo que cada sección muestra únicamente sus lecciones.
// '' (raíz de pages/) solo ocurre para módulos "standalone" como
// glosario o recursos (pages/glosario.html, sin carpeta propia).
function homeOf(group, l) {
  return group.standalone ? '' : group.dir;
}

// Href relativo hacia una lección visto desde la carpeta `fromDir`.
function rel(group, l, fromDir) {
  const toDir = homeOf(group, l);
  if (toDir === '') return fromDir === '' ? l.file : `../${l.file}`;
  if (fromDir === toDir) return l.file;
  return `../${toDir}/${l.file}`;
}

// Icono por defecto de cada módulo (para lecciones sin icono propio).
const MODULE_ICONS = {
  fundamentos: 'fa-layer-group',
  maquetacion: 'fa-grip-vertical',
  'estilos-efectos': 'fa-wand-magic-sparkles',
  cheatsheets: 'fa-clipboard-list',
  glosario: 'fa-book-open',
  recursos: 'fa-globe',
};

// Logo oficial de CSS (endorsed por el W3C CSS Working Group), embebido
// como data URI para funcionar offline.

// Lee el array SECTIONS actual de assets/js/data/sections.js para conservar iconos,
// niveles y etiquetas entre builds.
const SECTIONS_DATA_PATH = resolve(ROOT, 'assets', 'js', 'data', 'sections.js');
function readSectionMeta() {
  try {
    const mjs = readFileSync(SECTIONS_DATA_PATH, 'utf8');
    const re = /{id:'([^']+)',num:'([^']+)',label:'([^']+)',level:'([^']+)',icon:'([^']+)',(?:page:'[^']*',(?:hub:'[^']+',)?file:'[^']+',)?keywords:(\[[^\]]*\])\}/g;
    const map = new Map();
    let mm;
    while ((mm = re.exec(mjs)) !== null) {
      map.set(mm[1], { label: mm[3], level: mm[4], icon: mm[5], keywords: mm[6] });
    }
    return map;
  } catch { return new Map(); }
}
const existingEntries = readSectionMeta();

// Utilidades para textos
function stripHtml(s) {
  return String(s)
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ').trim();
}
// Descripciones curadas para lecciones cuyo primer <p> no captura la idea
// (demostraciones, tablas o código directamente). Clave: id de la sección.
const CURATED_DESC = {
  sintaxis: 'Una regla CSS combina un selector, propiedades y valores entre llaves para estilizar elementos.',
  funciones: 'calc(), min(), max() y clamp() permiten cálculos y valores fluidos directamente en CSS.',
  selectores: 'Los selectores apuntan a qué elementos estilizar: etiquetas, clases, ids, atributos y combinaciones.',
  tipografia: 'Tipografía en CSS: familias seguras, fuentes web, tamaños, line-height e interlineado legibles.',
  reset: 'Los navegadores aplican estilos por defecto distintos; un reset o normalize los iguala para empezar a cero.',
  colores: 'HEX, RGB y HSL son las notaciones de color de CSS; contiene calculadora y utilidades para convertirlos.',
  display: 'display decide cómo participa un elemento en el layout: block, inline, inline-block, flex, grid o none.',
  flexbox: 'Flexbox distribuye elementos en una sola dirección (fila o columna) con alineación, reparto de espacio y comportamiento adaptable.',
  grid: 'CSS Grid organiza el contenido en filas y columnas, con áreas nombradas control preciso en dos dimensiones.',
  transiciones: 'Las transiciones interpolan propiedades CSS de un estado a otro de forma suave al cambiar hover, clase o foco.',
  transformaciones: 'transform rota, escala, tuerce o desplaza un elemento en 2D y 3D sin alterar el flujo del documento.',
  animaciones: '@keyframes define animaciones reutilizables con control de duración, repetición y dirección, sin JavaScript.',
  filtros: 'filter aplica efectos de postprocesado (blur, brillo, contraste) a imágenes y elementos, animables con transiciones.',
  variables: 'Las custom properties (--color) centralizan valores reutilizables y se pueden cambiar en caliente desde JavaScript.',
  pseudoclases: ':hover, :focus y :not seleccionan elementos según su estado o posición, sin tocar el HTML.',
  responsive: 'Media queries adaptan layout, tipografía y colores al ancho del viewport para móvil, tablet y escritorio.',
  recursos: 'Directorio curado de webs, herramientas y documentación esenciales para seguir aprendiendo CSS.',
  coloresmodernos: 'color-mix(), oklch(), hwb() y los colores relativos mezclan y transforman tonos con precisión, en el espacio de color que elijas.',
  modosfusion: 'mix-blend-mode y background-blend-mode combinan capas entre sí como en un editor de imágenes: multiplicar, aclarar, superponer…',
  compatibilidad: '@supports y las feature queries aplican estilos solo si el navegador los soporta: la base de una degradación elegante.',
  matematicas: 'round(), mod(), rem() y las funciones trigonométricas convierten CSS en una calculadora para layouts fluidos y patrones.',
};

// Concepto corto: primer párrafo con cierta sustancia de la sección,
// ignorando el chrome del artículo (código, demos, cabeceras, botones).
function escapeHtml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function clipText(t, limit) {
  return t.length > limit ? `${t.slice(0, limit - 1).trimEnd()}…` : t;
}
function shortConcept(html, id = '', limit = 104, fallback = '') {
  if (CURATED_DESC[id]) return escapeHtml(clipText(CURATED_DESC[id], limit));
  const body = html
    .replace(/<section-header[\s\S]*?<\/section-header>/gi, ' ')
    .replace(/<div class="code-wrap"[\s\S]*?<\/div>/gi, ' ')
    .replace(/<div class="code-header"[\s\S]*?<\/div>/gi, ' ')
    .replace(/<div class="demo-box"[\s\S]*?<\/div>/gi, ' ')
    .replace(/<div class="glass-card"[\s\S]*?<\/div>/gi, ' ')
    .replace(/<button[\s\S]*?<\/button>/gi, ' ')
    .replace(/<pre[\s\S]*?<\/pre>/gi, ' ');
  for (const pp of body.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)) {
    const t = stripHtml(pp[1]);
    if (t.length >= 30) return escapeHtml(clipText(t, limit));
  }
  const fb = stripHtml(body) || fallback;
  return escapeHtml(clipText(String(fb), limit));
}

const LVL_TEXT = { basic: 'Básico', mid: 'Medio', adv: 'Avanzado' };
const LVL_CLS  = { basic: 'lb-basic', mid: 'lb-mid', adv: 'lb-adv' };

// ── EXTRACTOR DE SECCIONES ─────────────────────────────────
// Escanea el HTML respetando <textarea> y <pre> para que los
// ejemplos de código no confundan el cierre de </section>.
function extractSection(html, id) {
  const openTag = `<section id="${id}" class="content-section">`;
  const start = html.indexOf(openTag);
  if (start === -1 && id === 'hero') {
    return extractSectionRaw(html, `id="hero"`, `</section>`);
  }
  if (start === -1) throw new Error(`No se encontró la sección #${id}`);
  const bodyStart = start + openTag.length;
  const i = bodyStart;
  const len = html.length;
  let brace = 0;
  let idx = i;
  let lastSection = -1; // índice donde empieza un </section>
  while (idx < len) {
    const close = html.indexOf('</section>', idx);
    if (close === -1) throw new Error(`#${id}: no hay </section> de cierre`);
    lastSection = close;
    // Si dentro del tramo [bodyStart, close) hay un <textarea> sin cerrar,
    // saltamos su contenido hasta </textarea> y seguimos buscando.
    const ta = html.indexOf('<textarea', idx);
    if (ta !== -1 && ta < close) {
      const taEnd = html.indexOf('</textarea>', ta);
      if (taEnd !== -1) {
        // hay textarea sin cerrar dentro del candidato → la sección sigue
        idx = taEnd + '</textarea>'.length;
        continue;
      }
    }
    // Si dentro del tramo hay un <pre> sin cerrar, skip hasta </pre>
    const pre = html.indexOf('<pre', idx);
    if (pre !== -1 && pre < close) {
      const preEnd = html.indexOf('</pre>', pre);
      if (preEnd !== -1) {
        idx = preEnd + '</pre>'.length;
        continue;
      }
    }
    break;
  }
const end = lastSection;
let inner = html.slice(bodyStart, end);
inner = inner.replace(/\r\n/g, '\n');
return `<section id="${id}" class="content-section">\n${inner.trim()}\n</section>\n`;
}

// Variante para secciones cuyo tag de apertura no es estándar (p.ej. #hero).
function extractSectionRaw(html, idMarker, closeTag) {
  const start = html.indexOf(idMarker);
  if (start === -1) throw new Error(`No se encontró la sección con "${idMarker}"`);
  const openTagEnd = html.indexOf('>', start) + 1;
  const tagStart = html.lastIndexOf('<', start);
  const openTag = html.slice(tagStart, openTagEnd);
  const close = html.indexOf(closeTag, openTagEnd);
  if (close === -1) throw new Error(`No hay cierre para "${idMarker}"`);
  let inner = html.slice(openTagEnd, close);
  inner = inner.replace(/\r\n/g, '\n');
  return `${openTag}\n${inner.trim()}\n</section>\n`;
}

// ── HELPERS DE DATOS DE UNA SECCIÓN ─────────────────────────
function sectionNum(html) {
  const m = html.match(/class="section-num">([^<]*)</);
  if (!m) return '';
  const d = m[1].match(/\d+/);
  return d ? d[0] : '';
}
function sectionTitle(html) {
  const m = html.match(/<h2 class="section-title">([^<]*)</);
  return m ? m[1].replace(/&amp;/g, '&').trim() : '';
}
function sectionLevel(html) {
  const m = html.match(/level-badge\s+(lb-\w+)/);
  return m ? m[1].slice(3) : 'basic';
}
function sectionRead(html) {
  const m = html.match(/<i class="fa fa-clock"><\/i>\s*~?(\d+)\s*min/);
  return m ? m[1] : '';
}

// ── PLANTILLA DEL CHROME COMPARTIDO ─────────────────────────
function head(title, desc, depth) {
  return `<!DOCTYPE html>
<html lang="es" data-theme="dark">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1.0"/>
<title>${title}</title>
<meta name="description" content="${desc}"/>
<meta name="theme-color" content="#3b82f6"/>
<meta name="color-scheme" content="light dark"/>
<link rel="preconnect" href="https://fonts.googleapis.com"/>
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>
<link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin/>
<link rel="preconnect" href="https://cdnjs.cloudflare.com" crossorigin/>
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet"/>
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" media="print" onload="this.media='all'"/>
<link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" rel="stylesheet" media="print" onload="this.media='all'"/>
<link href="https://cdnjs.cloudflare.com/ajax/libs/aos/2.3.4/aos.css" rel="stylesheet" media="print" onload="this.media='all'"/>
<link href="https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/themes/prism-tomorrow.min.css" rel="stylesheet" media="print" onload="this.media='all'"/>
<noscript>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet"/>
  <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" rel="stylesheet"/>
  <link href="https://cdnjs.cloudflare.com/ajax/libs/aos/2.3.4/aos.css" rel="stylesheet"/>
  <link href="https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/themes/prism-tomorrow.min.css" rel="stylesheet"/>
</noscript>
<link rel="stylesheet" href="${depth}assets/css/base.css"/>
<link rel="stylesheet" href="${depth}assets/css/layout.css"/>
<link rel="stylesheet" href="${depth}assets/css/components.css"/>
<link rel="stylesheet" href="${depth}assets/css/responsive.css"/>
<link rel="stylesheet" href="${depth}assets/css/print.css"/>
<link rel="icon" type="image/svg+xml" href="${depth}assets/img/css3-logo.svg"/>
</head>
`;
}

function desktopNav(depth) {
  const links = `
    <li><a href="${depth}index.html">Inicio</a></li>
    <li><a href="${depth}pages/fundamentos/index.html">Fundamentos</a></li>
    <li><a href="${depth}pages/cheatsheets/index.html">Cheatsheets</a></li>
    <li><a href="${depth}pages/maquetacion/index.html">Maquetación</a></li>
    <li><a href="${depth}pages/estilos-efectos/index.html">Estilos y efectos</a></li>
    <li><a href="${depth}pages/glosario.html">Glosario</a></li>
    <li><a href="${depth}pages/recursos.html">Recursos</a></li>`;
  return `<nav id="main-nav" role="navigation" aria-label="Navegación principal">
  <div class="nav-inner">
    <a class="nav-brand" href="${depth}index.html" aria-label="CSS Master Guide inicio">
      <span class="logo-badge" aria-hidden="true">
        <svg class="logo-icon" viewBox="0 100.62 362.734 411.38" role="img" aria-label="Logo oficial de CSS" focusable="false">
          <g transform="translate(-74.633 0)">
            <polygon points="437.367,100.62 404.321,470.819 255.778,512 107.644,470.877 74.633,100.62" fill="#264de4"/>
            <polygon points="376.03,447.246 404.27,130.894 256,130.894 256,480.523" fill="#2965f1"/>
            <polygon points="150.31,268.217 154.38,313.627 256,313.627 256,268.217" fill="#ebebeb"/>
            <polygon points="256,176.305 255.843,176.305 142.132,176.305 146.26,221.716 256,221.716" fill="#ebebeb"/>
            <polygon points="256,433.399 256,386.153 255.801,386.206 205.227,372.55 201.994,336.333 177.419,336.333 156.409,336.333 162.771,407.634 255.791,433.457" fill="#ebebeb"/>
            <polygon points="311.761,313.627 306.49,372.521 255.843,386.191 255.843,433.435 348.937,407.634 349.62,399.962 360.291,280.411 361.399,268.217 369.597,176.305 255.843,176.305 255.843,221.716 319.831,221.716 315.699,268.217 255.843,268.217 255.843,313.627" fill="#ffffff"/>
          </g>
        </svg>
      </span>
      <span class="nav-brand-text">Master<span class="brand-acc">Guide</span></span>
    </a>
    <ul class="nav-links" id="desktop-nav" aria-label="Secciones">
      ${links}
    </ul>
    <div class="nav-actions">
      <div class="search-wrap" role="search">
        <i class="fa fa-search si"></i>
        <input type="search" id="search-input" placeholder="Buscar…" autocomplete="off" aria-label="Buscar tema o propiedad CSS" aria-expanded="false"/>
        <div id="search-results" role="listbox" aria-label="Resultados" aria-live="polite"></div>
      </div>
      <button id="theme-toggle" aria-label="Cambiar tema"><i class="fa fa-sun" id="theme-icon"></i></button>
      <button class="nav-toggle" id="nav-toggle" aria-label="Abrir menú" aria-expanded="false" aria-controls="mobile-menu">
        <i class="fa fa-bars"></i>
      </button>
    </div>
  </div>
</nav>

<div id="mobile-menu" role="dialog" aria-label="Menú" aria-modal="true" aria-hidden="true">
  <div class="mobile-drawer">
    <div class="mobile-drawer-header">
      <span style="font-weight:800;color:var(--text-strong);font-size:.9rem;"><i class="fa fa-book" style="color:var(--accent);margin-right:.4rem;"></i>Navegación</span>
      <button class="mobile-close" id="close-menu" aria-label="Cerrar menú"><i class="fa fa-times"></i></button>
    </div>
    <a href="${depth}index.html" class="mobile-link"><i class="fa fa-home fa-fw"></i>Inicio</a>
    <a href="${depth}pages/fundamentos/index.html" class="mobile-link"><i class="fa fa-layer-group fa-fw"></i>Fundamentos</a>
    <a href="${depth}pages/cheatsheets/index.html" class="mobile-link"><i class="fa fa-clipboard-list fa-fw"></i>Cheatsheets</a>
    <a href="${depth}pages/maquetacion/index.html" class="mobile-link"><i class="fa fa-grip-vertical fa-fw"></i>Maquetación</a>
    <a href="${depth}pages/estilos-efectos/index.html" class="mobile-link"><i class="fa fa-window-restore fa-fw"></i>Estilos y efectos</a>
    <a href="${depth}pages/glosario.html" class="mobile-link"><i class="fa fa-book-open fa-fw"></i>Glosario</a>
    <a href="${depth}pages/recursos.html" class="mobile-link"><i class="fa fa-globe fa-fw"></i>Recursos</a>
  </div>
  <div style="flex:1" id="menu-overlay"></div>
</div>`;
}

function sidebar() {
  return `<div class="page-wrapper">
<main id="main-content" tabindex="-1">`;
}

function footer(depth) {
  return `<footer id="site-footer">
  <div class="footer-grid">
    <div>
      <div class="footer-brand">CSS<span>Master</span>Guide</div>
      <p class="footer-desc">La guía definitiva de CSS3. Teoría, práctica, quizzes y demos en vivo, organizada en módulos.</p>
      <div class="social-links">
        <a href="#" class="social-btn" aria-label="GitHub"><i class="fab fa-github"></i></a>
        <a href="#" class="social-btn" aria-label="Twitter/X"><i class="fab fa-x-twitter"></i></a>
        <a href="#" class="social-btn" aria-label="LinkedIn"><i class="fab fa-linkedin-in"></i></a>
        <a href="#" class="social-btn" aria-label="YouTube"><i class="fab fa-youtube"></i></a>
      </div>
    </div>
    <div>
      <div class="footer-title">Fundamentos</div>
      <ul class="footer-links">
        <li><a href="${depth}pages/fundamentos/introduccion.html">Introducción</a></li>
        <li><a href="${depth}pages/fundamentos/sintaxis.html">Sintaxis</a></li>
        <li><a href="${depth}pages/fundamentos/selectores.html">Selectores</a></li>
        <li><a href="${depth}pages/fundamentos/colores.html">Colores</a></li>
      </ul>
    </div>
    <div>
      <div class="footer-title">Maquetación y efectos</div>
      <ul class="footer-links">
        <li><a href="${depth}pages/maquetacion/flexbox.html">Flexbox</a></li>
        <li><a href="${depth}pages/maquetacion/grid.html">CSS Grid</a></li>
        <li><a href="${depth}pages/estilos-efectos/animaciones.html">Animaciones</a></li>
        <li><a href="${depth}pages/estilos-efectos/filtros.html">Filtros CSS</a></li>
      </ul>
    </div>
    <div>
      <div class="footer-title">Recursos externos</div>
      <ul class="footer-links">
        <li><a href="https://developer.mozilla.org/es/docs/Web/CSS" target="_blank" rel="noopener noreferrer">MDN Web Docs</a></li>
        <li><a href="https://css-tricks.com" target="_blank" rel="noopener noreferrer">CSS-Tricks</a></li>
        <li><a href="https://web.dev/learn/css" target="_blank" rel="noopener noreferrer">web.dev/learn/css</a></li>
        <li><a href="https://www.w3schools.com/css/" target="_blank" rel="noopener noreferrer">W3Schools</a></li>
      </ul>
    </div>
    <div>
      <div class="footer-title">Cierre de la guía</div>
      <ul class="footer-links">
        <li><a href="${depth}pages/glosario.html"><i class="fa fa-book-open" style="margin-right:.3rem;color:var(--accent);"></i>Glosario CSS</a></li>
        <li><a href="${depth}pages/estilos-efectos/proyecto-final.html"><i class="fa fa-rocket" style="margin-right:.3rem;color:var(--accent);"></i>Proyecto Final</a></li>
        <li><a href="${depth}pages/recursos.html"><i class="fa fa-globe" style="margin-right:.3rem;color:var(--accent);"></i>Recursos Web</a></li>
      </ul>
    </div>
  </div>
  <div class="footer-bottom">© <span id="footer-year"></span> Apaza-Victor · CSS Master Guide. Todos los derechos reservados. · <span style="color:var(--accent);">Aprende. Practica. Domina.</span></div>
</footer>

<button id="back-top" aria-label="Volver arriba"><i class="fa fa-arrow-up"></i></button>
<div class="toast-wrap" id="toast-wrap" aria-live="polite"></div>`;
}

function pdfModal() {
  return `<div class="modal fade" id="pdfModal" tabindex="-1" aria-labelledby="pdfModalLabel" aria-hidden="true">
  <div class="modal-dialog modal-dialog-centered">
    <div class="modal-content" style="background:var(--bg-2);border:1px solid var(--border);border-radius:var(--radius);">
      <div class="modal-header" style="border-bottom:1px solid var(--border);">
        <h5 class="modal-title" id="pdfModalLabel" style="color:var(--text-strong);font-weight:700;"><i class="fa fa-download" style="color:var(--accent);"></i> Descargar PDF</h5>
        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Cerrar"></button>
      </div>
      <div class="modal-body" style="color:var(--text);font-size:.9rem;"><p>La versión PDF incluye todos los temas, ejemplos y referencias de CSS3.</p><div class="info-box"><i class="fa fa-circle-info"></i><span>Esta es una demo. En producción el PDF se generaría dinámicamente desde el servidor.</span></div></div>
      <div class="modal-footer" style="border-top:1px solid var(--border);">
        <button type="button" class="btn btn-secondary btn-sm" data-bs-dismiss="modal">Cancelar</button>
        <button type="button" class="btn btn-primary btn-sm" style="background:var(--accent);border:none;" onclick="showToast('📄 PDF en preparación. ¡Próximamente!','info');bootstrap.Modal.getInstance(document.getElementById('pdfModal')).hide();">Descargar</button>
      </div>
    </div>
  </div>
</div>`;
}

function scripts(depth) {
  return `<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js" defer></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/aos/2.3.4/aos.js" defer></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/prism.min.js" defer></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/components/prism-css.min.js" defer></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/components/prism-markup.min.js" defer></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/components/prism-javascript.min.js" defer></script>
<script src="${depth}assets/js/data/sections.js"></script>
<script src="${depth}assets/js/data/quizzes.js"></script>
<script src="${depth}assets/js/data/resources.js"></script>
<script src="${depth}assets/js/data/glossary.js"></script>
<script src="${depth}assets/js/data/checklist.js"></script>
<script src="${depth}assets/js/core.js"></script>
<script src="${depth}assets/js/theme.js"></script>
<script src="${depth}assets/js/nav.js"></script>
<script src="${depth}assets/js/search.js"></script>
<script src="${depth}assets/js/quiz.js"></script>
<script src="${depth}assets/js/render.js"></script>
<script src="${depth}assets/js/demos.js"></script>
<script src="${depth}assets/js/main.js"></script>

</body>
</html>
`;
}

// ── GENERACIÓN DE PÁGINAS ──────────────────────────────────
function buildPage({ title, desc, depth, mainInner, includePdf = false, mainClass = '' }) {
  return head(title, desc, depth) +
`<body data-depth="${depth}">
<a href="#main-content" class="skip-link">Saltar al contenido principal</a>
<div id="progress-bar" role="progressbar" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100" aria-label="Progreso de lectura"></div>

${desktopNav(depth)}

<div class="page-wrapper">
<main id="main-content"${mainClass ? ` class="${mainClass}"` : ''} tabindex="-1">

${mainInner}

</main>
</div><!-- /page-wrapper -->

${footer(depth)}

${includePdf ? pdfModal() : ''}
${scripts(depth)}`;
}

// Navegación anterior/siguiente dentro de un módulo (puede cruzar
// entre la carpeta del módulo y sus lecciones)
function pagination(group, idx, fromDir) {
  const lessons = group.lessons;
  const prev = idx > 0 ? lessons[idx - 1] : null;
  const next = idx < lessons.length - 1 ? lessons[idx + 1] : null;
  if (!prev && !next) return '';
  let s = '<div class="section-pagination">';
  s += prev
    ? `<a class="pag-link prev" href="${rel(group, prev, fromDir)}"><i class="fa fa-arrow-left"></i><span><small>Lección anterior</small><strong>${prev.label}</strong></span></a>`
    : '<span></span>';
  s += next
    ? `<a class="pag-link next" href="${rel(group, next, fromDir)}"><span style="text-align:right;"><small>Siguiente lección</small><strong>${next.label}</strong></span><i class="fa fa-arrow-right"></i></a>`
    : '<span></span>';
  return s + '</div>';
}

function breadcrumb(group, lessonLabel, fromDir) {
  return `<nav class="breadcrumb-mod" aria-label="Ruta de navegación">
  <a href="../../index.html"><i class="fa fa-home"></i> Inicio</a>
  <span class="sep">/</span>
  <a href="./index.html"><i class="fa ${group.icon}"></i> ${group.label}</a>
  <span class="sep">/</span>
  <span class="current">${lessonLabel}</span>
</nav>`;
}

function lessonCard(href, num, label, level, icon, desc = '', extraClass = '') {
  const lc = LVL_CLS[level] || 'lb-basic';
  const lt = LVL_TEXT[level] || level;
  const iconCls = icon || 'fa-regular fa-file';
  return `<a class="glass-card module-lesson-card${extraClass}" href="${href}">
  <span class="ml-icon" aria-hidden="true"><i class="fa ${iconCls}"></i></span>
  <span class="ml-body">
    <span class="ml-title">${label}</span>
    ${desc ? `<span class="ml-desc">${desc}</span>` : ''}
    <span class="ml-meta">
      <span class="ml-num">${num || '—'}</span>
      <span class="level-badge ${lc}">${lt}</span>
    </span>
  </span>
  <i class="fa fa-arrow-right ml-arrow" aria-hidden="true"></i>
</a>`;
}

// Conceptos básicos de selector, propiedad y valor: se muestran en la
// portada de cada módulo para que quien entra por primera vez entienda
// la anatomía de cualquier regla CSS antes de sumergirse en las lecciones.
function introBlock(group) {
  const contextual = group && group.label
    ? ` En <strong>${group.label}</strong> cada ejemplo usa exactamente esta misma anatomía: primero eliges a qué apunta el estilo (selector), después qué se cambia (propiedad) y finalmente cómo se ve (valor).`
    : '';
  return `<div class="module-intro" data-aos="fade-up">
  <div class="module-intro-head"><i class="fa fa-graduation-cap"></i> La clave de toda regla CSS: Selector · Propiedad · Valor</div>
  <p>Cualquier línea de CSS se construye igual: un <strong>selector</strong> elige <em>a quién</em> se aplica el estilo (un elemento, una clase, un id…), una <strong>propiedad</strong> decide <em>qué</em> se cambia y un <strong>valor</strong> define <em>cómo</em> se ve el resultado.${contextual}</p>
  <div class="module-intro-grid">
    <div class="module-intro-part"><span class="module-intro-name">1 · Selector</span><code class="module-intro-sel">p { }</code><small>Elige <em>a quién</em>: elemento, .clase, #id…</small></div>
    <div class="module-intro-part"><span class="module-intro-name">2 · Propiedad</span><code class="module-intro-prop">color:</code><small>Decide <em>qué</em> se cambia: color, tamaño, posición…</small></div>
    <div class="module-intro-part"><span class="module-intro-name">3 · Valor</span><code class="module-intro-val">#3b82f6</code><small>Define <em>cómo</em> se ve el resultado.</small></div>
  </div>
  <div class="code-wrap"><div class="code-header"><div class="code-dots"><span class="d1"></span><span class="d2"></span><span class="d3"></span></div><span class="code-lang">CSS</span></div><pre><code class="language-css">p { color: #3b82f6; }  /* selector { propiedad: valor; } */</code></pre></div>
</div>`;
}

function moduleHub(group, sections) {
  const num = group.num.replace('Módulo ', '');
  const first = group.lessons[0];
  const count = group.lessons.length;
  // Módulo de una sola lección: se renderiza igual que las demás, sin cards
  if (count === 1 && group.lessons[0].file === 'index.html') {
    const lesson = sections[first.id];
    const min = +sectionRead(lesson) || 0;
    return `${headerNote(group, num, min)}
${lesson}
${pagination(group, 0, homeOf(group, first))}`;
  }
  // Todas las lecciones del módulo viven en su carpeta
  const core = group.lessons;
  const cards = core.map(l => {
    const h = sections[l.id];
    const meta = existingEntries.get(l.id) || {};
    return lessonCard(l.file, sectionNum(h), l.label, sectionLevel(h),
      meta.icon || l.icon || MODULE_ICONS[group.dir], shortConcept(h, l.id));
  }).join('\n    ');
  const min = core.reduce((acc, l) => acc + (+sectionRead(sections[l.id]) || 0), 0);
  return `<section class="content-section module-landing" id="mod-${group.dir}">
  <div class="section-header" data-aos="fade-up">
    <div class="section-icon" style="background:${group.color};"><i class="fa ${group.icon}"></i></div>
    <div style="flex:1">
      <div class="section-num">${group.num}</div>
      <h2 class="section-title">${group.label}</h2>
      <div class="section-meta">
        <span class="level-badge lb-basic" style="background:rgba(16,185,129,.15);color:#10b981;">${core.length} lecciones</span>
        <span class="read-time"><i class="fa fa-clock"></i> ~${min} min</span>
      </div>
    </div>
    <a href="../../index.html" class="mark-done-btn" style="text-decoration:none;"><i class="fa fa-home"></i> Inicio</a>
  </div>
  <p>${group.desc}</p>
  ${introBlock(group)}
  <div class="card-grid cols-2 module-card-grid" data-aos="fade-up">
    ${cards}
  </div>
</section>`;
}

function headerNote(group, num, min, depth = '../') {
  return `<div class="breadcrumb-mod" aria-label="Ruta de navegación"><a href="${depth}index.html"><i class="fa fa-home"></i> Inicio</a><span class="sep">/</span><span class="current">${group.label}</span></div>`;
}

function lessonPage(group, idx, sections, fromDir) {
  const lesson = group.lessons[idx];
  const html = sections[lesson.id];
  const title = `${lesson.label} · ${group.label} | CSS Master Guide`;
  const desc = `Lección ${lesson.label} del módulo ${group.label} de la CSS Master Guide.`;
  const mainInner = `${breadcrumb(group, lesson.label, fromDir)}

${html}
${pagination(group, idx, fromDir)}`;
  return buildPage({ title, desc, depth: '../../', mainInner });
}

// ── LECTURA DE SECCIONES ───────────────────────────────────
// La fuente canónica de cada lección es su propia página en pages/
// (web multi-página: index.html es el hub que enlaza a pages/).
// El generador extrae cada <section> de su página para reconstruir
// landings, paginación e índice. Como respaldo, si la página aún no
// existe, busca la sección en una fuente única: index.html cuando era
// página única, o src/index.source.html con --refresh.
const SOURCE = resolve(ROOT, 'src', 'index.source.html');
const needRefresh = process.argv.includes('--refresh');

function pagePathFor(id) {
  for (const g of GROUPS) {
    for (const l of g.lessons) {
      if (l.id !== id) continue;
      const home = homeOf(g, l);
      return home === '' ? resolve(PAGES_DIR, l.file) : resolve(PAGES_DIR, home, l.file);
    }
  }
  return null;
}
function readMonolithic() {
  if (needRefresh) {
    if (existsSync(SOURCE)) {
      console.log('✔ Fuente leída de src/index.source.html (--refresh)');
      return readFileSync(SOURCE, 'utf8');
    }
    throw new Error('--refresh requiere que exista src/index.source.html.');
  }
  if (existsSync(SRC)) {
    const t = readFileSync(SRC, 'utf8');
    if (t.includes('<section id="intro" class="content-section">')) return t;
  }
  return null;
}
function loadSection(id) {
  const p = pagePathFor(id);
  if (p && existsSync(p)) {
    const page = readFileSync(p, 'utf8');
    if (page.includes(`<section id="${id}"`)) return extractSection(page, id);
  }
  const mono = readMonolithic();
  if (mono && mono.includes(`<section id="${id}"`)) return extractSection(mono, id);
  throw new Error(`No se encontró la sección #${id}`);
}

// Recolecta TODAS las secciones una vez (también hero)
const sections = {};
for (const g of GROUPS) {
  for (const l of g.lessons) {
    if (sections[l.id]) continue;
    sections[l.id] = loadSection(l.id);
  }
}
let hero = null;
if (existsSync(SRC)) {
  try { hero = extractSection(readFileSync(SRC, 'utf8'), 'hero'); } catch { /* sin hero en index.html */ }
}
if (!hero) {
  const mono = readMonolithic();
  if (mono) { try { hero = extractSection(mono, 'hero'); } catch { /* sin hero */ } }
}
if (!hero) throw new Error('No se encontró la sección #hero');

// ── ESCRIBE PÁGINAS DE LECCIONES + HUBS DE MÓDULOS ─────────
let writtenPages = 0;
function hubPage(g, sections) {
  return buildPage({
    title: `${g.label} · CSS Master Guide`,
    desc: g.desc,
    depth: '../../',
    mainInner: moduleHub(g, sections),
  });
}


for (const g of GROUPS) {
  const count = g.lessons.length;
  // Módulo de una sola lección SIN carpeta propia: vive como página
  // suelta en la raíz de pages/ (p.ej. pages/glosario.html)
  if (count === 1 && (g.standalone || g.lessons[0].file === 'index.html')) {
    const l = g.lessons[0];
    const sec = sections[l.id];
    const num = g.num.replace('Módulo ', '');
    const destFile = g.standalone ? l.file : `${g.dir}.html`;
    const page = buildPage({
      title: `${g.label} · CSS Master Guide`,
      desc: g.desc,
      depth: '../',
      mainInner: `${headerNote(g, num, +sectionRead(sec) || 0, '../')}\n${sec}\n`,
    });
    writeFileSync(resolve(PAGES_DIR, destFile), page, 'utf8');
    writtenPages++;
    continue;
  }
  const dir = resolve(PAGES_DIR, g.dir);
  mkdirSync(dir, { recursive: true });
  // Cada lección se escribe en la carpeta de su módulo
  g.lessons.forEach((l, i) => {
    const home = homeOf(g, l);
    writeFileSync(resolve(PAGES_DIR, home, l.file), lessonPage(g, i, sections, home), 'utf8');
    writtenPages++;
  });
  // Hub del módulo (tarjetas de todas sus lecciones)
  writeFileSync(resolve(dir, 'index.html'), hubPage(g, sections), 'utf8');
  writtenPages++;
}


// ── REESCRIBE index.html (hub principal) ───────────────────
const heroTweaked = hero
  .split('href="#intro"').join('href="pages/fundamentos/index.html"')
  .split('Comenzar ahora').join('Explorar módulos');

const moduleCards = VISIBLE_GROUPS.map((g, i) => {
  const count = g.lessons.length;
  const href = g.standalone ? `pages/${g.lessons[0].file}` : `pages/${g.dir}/index.html`;
  return lessonCard(href, String(i + 1).padStart(2, '0'), g.label, 'basic',
    g.icon || g.lessons[0].icon || MODULE_ICONS[g.dir], shortConcept(g.desc, 100), ' module-main');
}).join('\n    ');

const totalLessons = VISIBLE_GROUPS.reduce((acc, g) => acc + g.lessons.length, 0);

// Secciones informativas extra de la portada (deben estar también en index.html
// para que vivan sin --hub; aquí se conservan si algún día se regenera con --hub).
const homeExtra = `
<section class="content-section module-landing" id="porque" style="scroll-margin-top:90px;">
  <div class="section-header" data-aos="fade-up">
    <div class="section-icon emerald"><i class="fa fa-gauge-high"></i></div>
    <div style="flex:1">
      <div class="section-num">Características</div>
      <h2 class="section-title">¿Por qué esta guía?</h2>
      <div class="section-meta"><span class="level-badge lb-basic" style="background:rgba(16,185,129,.15);color:#10b981;">100% práctica</span><span class="read-time"><i class="fa fa-clock"></i> Teoría + práctica</span></div>
    </div>
  </div>
  <div class="card-grid cols-3" data-aos="fade-up">
    <div class="glass-card">
      <div style="width:40px;height:40px;border-radius:10px;display:flex;align-items:center;justify-content:center;background:rgba(59,130,246,.12);color:var(--accent);font-size:1rem;margin-bottom:.6rem;"><i class="fa fa-layer-group"></i></div>
      <div class="h3">72 lecciones organizadas</div>
      <p style="font-size:.83rem;">Teoría progresiva repartida en 6 módulos por nivel y temática. Siempre sabes qué sigue y en qué orden avanzar sin perderte.</p>
    </div>
    <div class="glass-card">
      <div style="width:40px;height:40px;border-radius:10px;display:flex;align-items:center;justify-content:center;background:rgba(16,185,129,.12);color:#10b981;font-size:1rem;margin-bottom:.6rem;"><i class="fa fa-laptop-code"></i></div>
      <div class="h3">Demos y comparativas en vivo</div>
      <p style="font-size:.83rem;">Cada lección incluye ejemplos interactivos, diagramas SVG propios y tablas comparativas para ver el efecto de cada propiedad al instante.</p>
    </div>
    <div class="glass-card">
      <div style="width:40px;height:40px;border-radius:10px;display:flex;align-items:center;justify-content:center;background:rgba(245,158,11,.12);color:#f59e0b;font-size:1rem;margin-bottom:.6rem;"><i class="fa fa-brain"></i></div>
      <div class="h3">Quizzes y retos</div>
      <p style="font-size:.83rem;">Un quiz por cada lección, un selector game y ejercicios guiados para afianzar cada tema antes de avanzar al siguiente.</p>
    </div>
    <div class="glass-card">
      <div style="width:40px;height:40px;border-radius:10px;display:flex;align-items:center;justify-content:center;background:rgba(6,182,212,.12);color:#06b6d4;font-size:1rem;margin-bottom:.6rem;"><i class="fa fa-code-branch"></i></div>
      <div class="h3">CSS moderno de verdad</div>
      <p style="font-size:.83rem;">Variables y @property, @layer, container queries, subgrid, funciones matemáticas, animaciones y las features más recientes del lenguaje.</p>
    </div>
    <div class="glass-card">
      <div style="width:40px;height:40px;border-radius:10px;display:flex;align-items:center;justify-content:center;background:rgba(236,72,153,.12);color:#ec4899;font-size:1rem;margin-bottom:.6rem;"><i class="fa fa-user-check"></i></div>
      <div class="h3">Accesible (WCAG)</div>
      <p style="font-size:.83rem;">Foco visible, skip-link, HTML semántico y contraste validado. Aprende CSS como se debe aplicar en interfaces reales.</p>
    </div>
    <div class="glass-card">
      <div style="width:40px;height:40px;border-radius:10px;display:flex;align-items:center;justify-content:center;background:rgba(59,130,246,.12);color:var(--accent);font-size:1rem;margin-bottom:.6rem;"><i class="fa fa-circle-check"></i></div>
      <div class="h3">Progreso y búsqueda</div>
      <p style="font-size:.83rem;">Marca lecciones como completadas, sigue tu avance con la barra de lectura y usa el buscador global para saltar a cualquier tema al instante.</p>
    </div>
  </div>
</section>

<section class="content-section module-landing" id="ruta" style="scroll-margin-top:90px;">
  <div class="section-header" data-aos="fade-up">
    <div class="section-icon violet"><i class="fa fa-road"></i></div>
    <div style="flex:1">
      <div class="section-num">Camino recomendado</div>
      <h2 class="section-title">Tu ruta de aprendizaje</h2>
      <div class="section-meta"><span class="level-badge lb-basic" style="background:rgba(245,158,11,.15);color:#f59e0b;">5 pasos</span><span class="read-time"><i class="fa fa-clock"></i> De cero a experto</span></div>
    </div>
  </div>
  <div class="card-grid cols-2 module-card-grid" data-aos="fade-up">
    <a class="glass-card module-lesson-card module-main" href="pages/fundamentos/index.html">
      <span class="ml-icon" aria-hidden="true"><i class="fa fa-lightbulb"></i></span>
      <span class="ml-body">
        <span class="ml-title">Fundamentos</span>
        <span class="ml-desc">Sintaxis, selectores, colores, unidades y fuentes: la base que usará todo lo demás.</span>
        <span class="ml-meta"><span class="ml-num">01</span><span class="level-badge lb-basic">Básico</span></span>
      </span>
      <i class="fa fa-arrow-right ml-arrow" aria-hidden="true"></i>
    </a>
    <a class="glass-card module-lesson-card module-main" href="pages/maquetacion/index.html">
      <span class="ml-icon" aria-hidden="true"><i class="fa fa-th-large"></i></span>
      <span class="ml-body">
        <span class="ml-title">Maquetación</span>
        <span class="ml-desc">Box model, display, position, Flexbox, Grid y diseño responsive y moderno.</span>
        <span class="ml-meta"><span class="ml-num">02</span><span class="level-badge lb-basic">Básico</span></span>
      </span>
      <i class="fa fa-arrow-right ml-arrow" aria-hidden="true"></i>
    </a>
    <a class="glass-card module-lesson-card module-main" href="pages/estilos-efectos/index.html">
      <span class="ml-icon" aria-hidden="true"><i class="fa fa-window-restore"></i></span>
      <span class="ml-body">
        <span class="ml-title">Estilos y efectos</span>
        <span class="ml-desc">Transiciones, animaciones, filtros, formularios y las features más recientes de CSS.</span>
        <span class="ml-meta"><span class="ml-num">03</span><span class="level-badge lb-mid">Intermedio</span></span>
      </span>
      <i class="fa fa-arrow-right ml-arrow" aria-hidden="true"></i>
    </a>
    <a class="glass-card module-lesson-card module-main" href="pages/cheatsheets/index.html">
      <span class="ml-icon" aria-hidden="true"><i class="fa fa-clipboard-list"></i></span>
      <span class="ml-body">
        <span class="ml-title">Cheatsheets y Recetas</span>
        <span class="ml-desc">Referencias visuales de Flexbox, Grid, unidades, colores y animaciones, más componentes listos para copiar.</span>
        <span class="ml-meta"><span class="ml-num">04</span><span class="level-badge lb-basic">Referencia</span></span>
      </span>
      <i class="fa fa-arrow-right ml-arrow" aria-hidden="true"></i>
    </a>
    <a class="glass-card module-lesson-card module-main" href="pages/estilos-efectos/proyecto-final.html">
      <span class="ml-icon" aria-hidden="true"><i class="fa fa-rocket"></i></span>
      <span class="ml-body">
        <span class="ml-title">Proyecto Final</span>
        <span class="ml-desc">Junta todo en una landing completa, paso a paso, con lo que aprendiste en la guía.</span>
        <span class="ml-meta"><span class="ml-num">05</span><span class="level-badge lb-mid">Proyecto</span></span>
      </span>
      <i class="fa fa-arrow-right ml-arrow" aria-hidden="true"></i>
    </a>
  </div>
</section>

<section class="content-section module-landing" id="contenido" style="scroll-margin-top:90px;">
  <div class="section-header" data-aos="fade-up">
    <div class="section-icon amber"><i class="fa fa-cubes"></i></div>
    <div style="flex:1">
      <div class="section-num">Temario</div>
      <h2 class="section-title">Qué vas a encontrar</h2>
      <div class="section-meta"><span class="level-badge lb-basic" style="background:rgba(245,158,11,.15);color:#f59e0b;">De la A a la Z</span><span class="read-time"><i class="fa fa-clock"></i> Todo el ecosistema CSS</span></div>
    </div>
  </div>
  <p style="font-size:.85rem;">Estos son algunos de los temas y técnicas cubiertos a lo largo de los módulos:</p>
  <div style="display:flex;flex-wrap:wrap;gap:.5rem;margin:1rem 0 1.5rem;">
    <span class="chip">Selectores y combinadores</span>
    <span class="chip">Cascada y especificidad</span>
    <span class="chip">Unidades CSS</span>
    <span class="chip">Colores y gradientes</span>
    <span class="chip">Tipografías y fuentes</span>
    <span class="chip">Box model</span>
    <span class="chip">Flexbox</span>
    <span class="chip">CSS Grid</span>
    <span class="chip">Subgrid y multi-columna</span>
    <span class="chip">Posicionamiento</span>
    <span class="chip">Responsive y mobile-first</span>
    <span class="chip">Container queries</span>
    <span class="chip">Variables y @property</span>
    <span class="chip">@layer y cascada moderna</span>
    <span class="chip">Animaciones y transiciones</span>
    <span class="chip">Transformaciones 2D/3D</span>
    <span class="chip">Filtros y modos de fusión</span>
    <span class="chip">Pseudo-clases y pseudo-elementos</span>
    <span class="chip">Formularios estilizados</span>
    <span class="chip">Dark mode</span>
    <span class="chip">Scroll snap y scrollbars</span>
    <span class="chip">Funciones matemáticas</span>
    <span class="chip">Compatibilidad y prefijos</span>
    <span class="chip">Accesibilidad</span>
    <span class="chip">Frameworks y utilidades</span>
  </div>
  <div class="glass-card" data-aos="fade-up">
    <div class="h3">Así se verá tu primer CSS bien escrito</div>
    <div class="code-wrap"><div class="code-header"><div class="code-dots"><span class="d1"></span><span class="d2"></span><span class="d3"></span></div><span class="code-lang">CSS</span><button class="copy-btn" onclick="copyCode(this)"><i class="fa fa-copy"></i> Copiar</button></div><pre><code class="language-css">:root {
  --bg: #0f172a;
  --accent: #3b82f6;
}
.card {
  display: grid;
  gap: 1rem;
  padding: clamp(1rem, 3vw, 2rem);
}
.card:hover { transform: translateY(-4px); }</code></pre></div>
  </div>
</section>

<section class="content-section module-landing" id="empieza" style="scroll-margin-top:90px;">
  <div class="glass-card" data-aos="zoom-in" style="text-align:center;padding:3rem 2rem;background:linear-gradient(135deg,rgba(59,130,246,.12),rgba(6,182,212,.06));">
    <div class="h2" style="margin-top:0;">¿Listo para dominar CSS?</div>
    <p style="font-size:.9rem;max-width:520px;margin:.5rem auto 0;">Empieza gratis, a tu ritmo y sin registrarte: desde la primera regla hasta el proyecto final.</p>
    <div style="display:flex;gap:.7rem;justify-content:center;flex-wrap:wrap;margin-top:1.2rem;">
      <a href="pages/fundamentos/index.html" class="btn-ph"><i class="fa fa-play"></i> Empezar por Fundamentos</a>
      <a href="pages/cheatsheets/index.html" class="btn-oh"><i class="fa fa-clipboard-list"></i> Cheatsheets y Recetas</a>
    </div>
  </div>
</section>`;

const indexMain = `${heroTweaked}

<section class="content-section module-landing" id="modules-index">
  <div class="section-header" data-aos="fade-up">
    <div class="section-icon" style="background:linear-gradient(135deg,var(--accent),var(--accent-2));"><i class="fa fa-layer-group"></i></div>
    <div style="flex:1">
      <div class="section-num">Programa de estudios</div>
      <h2 class="section-title">Explora la guía por módulos</h2>
      <div class="section-meta">
        <span class="level-badge lb-basic" style="background:rgba(16,185,129,.15);color:#10b981;">${VISIBLE_GROUPS.length} módulos</span>
        <span class="level-badge lb-mid" style="background:rgba(245,158,11,.15);color:#f59e0b;">${totalLessons} lecciones</span>
        <span class="read-time"><i class="fa fa-clock"></i> Guía completa</span>
      </div>
    </div>
  </div>
  <p>Cada módulo agrupa lecciones por nivel y temática. Elige uno para empezar, o usa el buscador del menú superior para saltar directo a un tema.</p>
  <div class="card-grid cols-2 module-card-grid" data-aos="fade-up">
${moduleCards}
  </div>
</section>

${homeExtra}`;

const indexPage = buildPage({
  title: 'CSS Master Guide – Guía Completa de CSS3',
  desc: 'Aprende CSS3 desde cero hasta experto. Teoría, ejemplos interactivos, editor en vivo, quizzes y proyecto final, organizado por módulos.',
  depth: '',
  mainInner: indexMain,
  includePdf: true,
  mainClass: 'home',
});

// El hub multi-página SOLO se reescribe con --hub. Por defecto index.html es
// la web de página única (todas las secciones), así que no se toca: escribir
// aquí el hub lo reemplazaría y se perdería todo el contenido.
if (process.argv.includes('--hub')) {
  writeFileSync(resolve(ROOT, 'index.html'), indexPage, 'utf8');
  console.log('✔ index.html hub sobrescrito (--hub)');
}

// ── ACTUALIZA assets/js/data/sections.js (array SECTIONS): GROUPS-driven ─
// La numeración es secuencial según el orden de GROUPS. Las
// entradas existentes conservan label/level/icon/keywords; las
// nuevas lecciones los aportan desde sus campos level/icon/kw.
const sectionsDataPath = resolve(ROOT, 'assets', 'js', 'data', 'sections.js');
let mainJs = readFileSync(sectionsDataPath, 'utf8');
// `existingEntries` ya se cargó con readSectionMeta() antes de generar.

const flat = [];
for (const g of GROUPS) for (const l of g.lessons) flat.push({ ...l, home: homeOf(g, l), groupLabel: g.label });

const newEntries = flat.map((l, i) => {
  const num = String(i + 1).padStart(2, '0');
  const prev = existingEntries.get(l.id);
  const label    = prev ? prev.label    : l.label;
  const level    = prev ? prev.level    : (l.level || 'basic');
  const icon     = prev ? prev.icon     : (l.icon || 'fa-file');
  const keywords = prev ? prev.keywords : JSON.stringify(l.kw || []);
  return `{id:'${l.id}',num:'${num}',label:'${label}',level:'${level}',icon:'${icon}',page:'${l.home}',file:'${l.file}',keywords:${keywords}}`;
});

const start = mainJs.indexOf('const SECTIONS = [');
const end = mainJs.indexOf('];', start) + 2;
mainJs = mainJs.slice(0, start) + 'const SECTIONS = [\n' + newEntries.join(',\n') + '\n  \n];' + mainJs.slice(end);
writeFileSync(sectionsDataPath, mainJs, 'utf8');

console.log(`✔ Páginas generadas: ${writtenPages}`);
console.log(`✔ index.html hub regenerado`);
console.log(`✔ data/sections.js SECTIONS actualizado (${newEntries.length} secciones)`);
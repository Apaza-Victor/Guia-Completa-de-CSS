/* ══════════════════════════════════════
   CSS MASTER GUIDE · RESOURCES DATA
   Webs útiles + config de categorías.
══════════════════════════════════════ */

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
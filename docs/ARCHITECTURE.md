# CSS Master Guide — Documentación Completa

> Versión actual · Sitio multi-página generado por `scripts/build-pages.mjs` desde la fuente de cada lección · 80 páginas HTML (index + 79)  
> Última actualización: septiembre 2026

---

## Índice

1. [Descripción general](#1-descripción-general)
2. [Arquitectura del archivo](#2-arquitectura-del-archivo)
3. [Dependencias externas](#3-dependencias-externas)
4. [Variables CSS (Design Tokens)](#4-variables-css-design-tokens)
5. [Secciones de contenido](#5-secciones-de-contenido)
6. [Demos interactivos](#6-demos-interactivos)
7. [Sistema de quizzes](#7-sistema-de-quizzes)
8. [Sección de Recursos Web](#8-sección-de-recursos-web)
9. [Sistema de navegación](#9-sistema-de-navegación)
10. [Persistencia (localStorage)](#10-persistencia-localstorage)
11. [Sistema responsive](#11-sistema-responsive)
12. [Funciones JavaScript](#12-funciones-javascript)
13. [Accesibilidad](#13-accesibilidad)
14. [Cómo extender la guía](#14-cómo-extender-la-guía)

---

## 1. Descripción general

**CSS Master Guide** es una guía educativa de CSS3 servida como sitio multi-página estático: un `index.html` hub con la portada y los módulos, y cada módulo con su índice y sus lecciones independientes. Cada lección vive en su propio `.html` bajo `pages/` (la propia page actúa como fuente de su contenido) y el script Node `scripts/build-pages.mjs` regenera la estructura (nav, footer, scripts de datos) de todas las páginas. No requiere servidor, build ni instalación: se abre directamente en cualquier navegador moderno.

### Características principales

- **72 secciones temáticas** que cubren CSS desde nivel básico hasta avanzado
- **26 demos interactivos** en vivo, todos funcionan en el navegador
- **29 quizzes** (72 preguntas + 5 retos del selector game) de autoevaluación con feedback inmediato
- **93 recursos web** organizados en 10 categorías colapsables con buscador
- **Glosario CSS** con más de 80 términos, buscador y filtro alfabético
- **Modo oscuro/claro** con persistencia en localStorage
- **6 colores de acento** intercambiables en tiempo real
- **Tarjetas de lección con icono, nivel y concepto corto** en hubs, índice e inicio
- **Buscador interno** que indexa propiedades CSS y palabras clave por sección
- **100% responsive** — funciona en pantallas de 320px a 4K
- **Sin dependencias de servidor** — funciona offline tras la carga inicial

---

## 2. Arquitectura del sitio

`scripts/build-pages.mjs` extrae cada `<section id="…" class="content-section">` desde la fuente y genera una página por lección, más las landings de módulo y el hub principal:

```
css-master-guide/
│
├── index.html                    # Hub principal (héroe + módulos)
├── pages/
│   ├── fundamentos/              # Hub Módulo I + 14 lecciones
│   ├── maquetacion/              # Hub Módulo II + 16 lecciones
│   ├── estilos-efectos/          # Hub Módulo III + 36 lecciones
│   ├── cheatsheets/              # Hub Módulo IV + 4 lecciones (cheatsheets y recetas)
│   ├── glosario.html             # Módulo V (página suelta, sin carpeta)
│   └── recursos.html             # Módulo VI (página suelta, sin carpeta)
│
├── assets/
│   ├── css/
│   │   ├── base.css                # Tokens (:root) + reset + tipografía base
│   │   ├── layout.css              # Navbar, footer, page-wrapper, grids globales
│   │   ├── components.css          # Cards, quizzes, demos, editor, recursos..
│   │   ├── responsive.css          # Media queries del sitio
│   │   └── print.css               # Estilos de impresión (@media print)
│   ├── js/
│   │   ├── data/                   # Datos separados de la lógica:
│   │   │   ├── sections.js         #   SECTIONS — se regenera con cada build
│   │   │   ├── quizzes.js          #   QUIZZES + SEL_CHALLENGES
│   │   │   ├── resources.js        #   RESOURCES (93 webs) + CAT_CONFIG
│   │   │   ├── glossary.js         #   GLOSSARY (83 términos) + GLOSS_CATS
│   │   │   └── checklist.js        #   CHECKLIST_ITEMS del proyecto final
│   │   ├── core.js                 # Utilidades globales (rutas, tabs, copy, toast, pdf)
│   │   ├── theme.js                # Tema claro/oscuro y color de acento
│   │   ├── nav.js                  # Navegación, TOC, menu móvil, favoritos, estado
│   │   ├── search.js               # Buscador interno (indexa SECTIONS)
│   │   ├── quiz.js                 # Motor de quizzes (initQuizzes, renderQuiz…)
│   │   ├── render.js               # Render de recursos, glosario, checklist y selector-game
│   │   ├── demos.js                # Demos interactivas (flex, grid, colores, filtros…)
│   │   └── main.js                 # Init y orquestación (no contiene datos)
│   └── img/                        # Imágenes estáticas (logo CSS SVG)
├── src/index.source.html           # Fuente canónica opcional para --refresh (no existe en el repo; el generador usa las páginas como fuente)
├── scripts/
│   ├── build-pages.mjs             # Generador (páginas + index.html + data/sections.js)
│   ├── verify-content.mjs          # Verifica integridad 1:1 con la fuente
│   └── validate-links.mjs          # Verifica enlaces relativos
└── docs/ARCHITECTURE.md            # Esta documentación
```

**Reparto de lecciones:** cada lección vive en la carpeta de su módulo (`pages/<dir>/<leccion>.html`). El "home" de cada lección es su módulo (glosario y recursos son páginas sueltas en `pages/`). Los hubs listan todas las lecciones de su carpeta; la paginación anterior/siguiente cruza con rutas relativas calculadas.

### Clases contenedor principales

| Selector | Descripción |
|---|---|
| `.page-wrapper` | Flex container: contenido principal (sin sidebar) |
| `#main-content` | Zona principal, centrada con `max-width: 1240px` |
| `.content-section` | Cada sección temática, `max-width: 900px` centrado |
| `.glass-card` | Card con efecto glassmorphism (backdrop-filter) |
| `.demo-box` | Contenedor de demos visuales con borde y label |
| `.code-wrap` | Bloque de código con header (lenguaje + botón copiar) |
| `.tip-box` | Caja informativa azul (consejos) |
| `.warn-box` | Caja de advertencia ámbar |
| `.info-box` | Caja informativa cyan |
| `.success-box` | Caja de éxito verde |

---

## 3. Dependencias externas

Todas se cargan vía CDN — se requiere conexión a internet en la primera carga.

| Librería | Versión | Uso | CDN |
|---|---|---|---|
| **Bootstrap** | 5.3.3 | Grid, Modal, utilidades | jsdelivr.net |
| **Font Awesome** | 6.x | Iconos (fa-*) | cdnjs |
| **Google Fonts** | — | Poppins + JetBrains Mono | fonts.googleapis.com |
| **AOS** | 2.3.4 | Animaciones al hacer scroll | cdnjs |
| **Prism.js** | 1.29.0 | Syntax highlighting (CSS, JS, HTML) | cdnjs |

> **Para uso offline:** descarga estas librerías y cambia las URLs a rutas relativas locales.

---

## 4. Variables CSS (Design Tokens)

Definidas en `:root` para el tema oscuro (default) y en `[data-theme="light"]` para el claro.

### Colores

| Variable | Valor oscuro | Valor claro | Uso |
|---|---|---|---|
| `--accent` | `#3b82f6` | `#3b82f6` | Color principal (azul) |
| `--accent-alt` | `#60a5fa` | `#60a5fa` | Color secundario de acento |
| `--accent-2` | `#06b6d4` | `#06b6d4` | Cyan para degradados |
| `--bg` | `#0f1117` | `#f8fafc` | Fondo principal |
| `--bg-2` | `#1a1d2e` | `#f1f5f9` | Fondo secundario |
| `--bg-card` | `rgba(255,255,255,.04)` | `rgba(0,0,0,.03)` | Fondo de cards |
| `--border` | `rgba(255,255,255,.08)` | `rgba(0,0,0,.09)` | Bordes generales |
| `--text` | `#c8ccd8` | `#475569` | Texto principal |
| `--text-strong` | `#e2e8f0` | `#0f172a` | Texto destacado |
| `--text-muted` | `#64748b` | `#94a3b8` | Texto secundario |

### Tipografía y espaciado

| Variable | Valor | Uso |
|---|---|---|
| `--font` | `'Poppins', sans-serif` | Fuente principal |
| `--font-mono` | `'JetBrains Mono', monospace` | Código |
| `--nav-h` | `64px` | Altura del navbar |
| `--radius` | `14px` | Border radius grande |
| `--radius-sm` | `8px` | Border radius pequeño |
| `--transition` | `0.25s ease` | Duración de transiciones |
| `--shadow` | box-shadow grande | Sombras de cards flotantes |
| `--shadow-sm` | box-shadow pequeña | Sombras de botones |

### Colores de acento intercambiables

El usuario puede cambiar el acento desde la sección **Variables CSS** usando la función `setThemeColor(primary, alt)`:

| Color | `--accent` | `--accent-alt` |
|---|---|---|
| Azul (default) | `#3b82f6` | `#60a5fa` |
| Cyan | `#06b6d4` | `#67e8f9` |
| Esmeralda | `#10b981` | `#6ee7b7` |
| Ámbar | `#f59e0b` | `#fcd34d` |
| Rosa | `#ec4899` | `#f9a8d4` |
| Violeta | `#60a5fa` | `#c4b5fd` |

---

## 5. Secciones de contenido

La guía tiene **72 secciones** en total (incluyendo las de los hubs). Cada sección `content-section` incluye:
- Header con número, ícono, título, badge de nivel, tiempo estimado de lectura
- Botón "Completado" que persiste en localStorage
- Contenido: teoría + código + demos + tips
- Quizzes colapsables (en las 7 secciones que los tienen)

### Tabla completa de secciones

| ID | Num | Título | Nivel | Contenido destacado |
| `hero` | — | Portada | — | Partículas animadas, estadísticas, CTAs |
| `intro` | 01 | ¿Qué es CSS? | Básico | Historia (timeline 1994–2026), tabla de herencia, quiz |
| `sintaxis` | 02 | Sintaxis CSS | Básico | Reglas, shorthand table, at-rules, live editor, prop ref |
| `selectores` | 03 | Selectores CSS | Básico | Tipos, especificidad, mini-juego interactivo, quiz |
| `colores` | 04 | Colores en CSS | Básico | Picker, color-mix(), conversor HEX/RGB/HSL, gradient builder |
| `tipografia` | 05 | Tipografía CSS | Básico | Tester en vivo, escala modular 1.25, Google Fonts |
| `reset` | 06 | Reset & Normalize | Básico | Diferencia reset/normalize, estilos iniciales, quiz |
| `unidades` | 07 | Unidades de Medida | Básico | ABS/REL, conversion table, comparación visual |
| `boxmodel` | 12 | Modelo de Caja | Básico | Slider padding/border/margin, estilos de borde, outline |
| `display` | 13 | Propiedad Display | Básico | Tabla none/visibility/opacity, demo toggle, content-visibility |
| `position` | 14 | Posicionamiento | Medio | Z-index stacking, overflow demo, scroll snap |
| `flexbox` | 15 | CSS Flexbox | Medio | Simulador en vivo, Flex vs Grid comparison, quiz |
| `grid` | 16 | CSS Grid Layout | Medio | Simulador, template-areas visual, quiz |
| `subgrid` | 17 | Subgrid | Avanzado | Anidar grids hijos, demo práctica |
| `multicolumn` | 18 | Multi-column | Medio | Demo 3 columnas, column-rule |
| `aspectratio` | 19 | aspect-ratio | Medio | 5 proporciones demo, object-fit |
| `contain` | 20 | Contain & content-visibility | Avanzado | containment tipos, rendimiento, quiz |
| `fontface` | 08 | @font-face | Medio | Formatos woff2, subsetting, font-display |
| `variablefonts` | 09 | Fuentes variables | Avanzado | Ejes wght/wdth/opsz, variaciones animadas, quiz |
| `opentype` | 10 | OpenType & @font-palette | Avanzado | Feature settings, alternate glyphs |
| `textwrap` | 11 | text-wrap & A11y | Medio | balance/pretty, accesibilidad tipográfica |
| `transiciones` | 24 | Transiciones | Medio | Timing functions comparison (6 bars animadas), quiz |
| `transformaciones` | 25 | Transform CSS | Medio | Flip card 3D, tabla rendimiento GPU vs CPU |
| `animaciones` | 26 | Animaciones | Medio | Live editor, tabla sub-propiedades, pause button |
| `filtros` | 27 | Filtros & Efectos | Avanzado | Lab con 6 sliders, backdrop-filter, clip-path shapes |
| `masks` | 28 | Máscaras & clip-path | Avanzado | mask-image linear/url, clip-path formas, quiz |
| `shapes` | 29 | CSS Shapes | Avanzado | shape-outside con texto fluyendo |
| `scrollanim` | 30 | Scroll Animations | Avanzado | animation-timeline, demo funcional |
| `scrollsnap` | 31 | Scroll Snap | Medio | container snap, proximidad obligatoria |
| `variables` | 32 | Custom Properties | Medio | 4 patrones avanzados, theme switcher, quiz |
| `pseudoclases` | 33 | Pseudo-clases | Medio | :is() :where() :has(), pseudo-elementos |
| `pseudoelementos` | 34 | Pseudo-elementos | Medio | ::before content, contadores |
| `funciones` | 35 | calc/min/max/clamp | Avanzado | Demo clamp() fluido, tabla unidades, CSS moderno 2023–2026, quiz |
| `errores` | 36 | 10 Errores Comunes | Medio | Acordeones, calculadora especificidad |
| `layers` | 37 | @layer Cascade Layers | Avanzado | Orden de capas, !important vs capas, quiz |
| `nesting` | 38 | CSS Nesting | Avanzado | Anidar selectores, & parent |
| `cssproperty` | 39 | @property | Avanzado | Registro de propiedades, interpolación |
| `logical` | 40 | Logical Properties | Avanzado | Demo LTR/RTL, tabla física→lógica |
| `interaction` | 41 | overscroll & touch | Avanzado | overscroll-behavior, gesture events |
| `responsive` | 21 | Diseño Responsive | Medio | Media queries, Container Queries, simulador viewport, quiz |
| `containerqueries` | 22 | Container Queries | Avanzado | container-type/inline-size, size queries, quiz |
| `print` | 23 | Print CSS | Medio | @media print, vista previa factura |
| `formularios` | 42 | Formularios | Medio | accent-color, :valid/:invalid, demo en vivo |
| `counters` | 43 | CSS Counters | Medio | counter-reset, anidado 1.1/1.2 |
| `scrollbars` | 44 | Custom Scrollbars | Medio | Sintaxis estándar + WebKit, comparación visual |
| `objectfit` | 45 | object-fit | Medio | 5 valores, galería demo |
| `glosario` | 47 | Glosario de términos | Todos | Más de 70 términos A-Z, buscador, filtro alfabético |
| `recursos` | 48 | Webs útiles | — | 93 recursos, 10 categorías colapsables, buscador |
| `proyecto` | 46 | Proyecto Final | Avanzado | Landing page completa, live editor, checklist 12 ítems |

### Badges de nivel

- `lb-basic` — Básico (verde) — Secciones 1–7, 12–13
- `lb-mid` — Medio (ámbar) — Secciones 8, 11, 14–16, 18–19, 21, 23–26, 31–34, 36, 42–45
- `lb-adv` — Avanzado (rojo) — Secciones 9–10, 17, 20, 22, 27–30, 35, 37–41, 46

---

## 6. Demos interactivos

**26 demos** completamente funcionales, todos en CSS/JS puro dentro del archivo.

### Editores en vivo

| ID | Sección | Descripción |
|---|---|---|
| `le1` | Sintaxis | Editor CSS básico con preview |
| `le-anim` | Animaciones | Editor de @keyframes con preview |
| `le-proj` | Proyecto Final | Landing page completa HTML+CSS editable |

Todos se auto-ejecutan al cargar y se actualizan con debounce de 700ms al escribir.

### Simuladores

| Demo | Función JS | Controles |
|---|---|---|
| Flexbox | `updateFlex()` | flex-direction, justify-content, align-items, flex-wrap |
| Grid | `updateGrid()` | grid-template-columns, gap, número de items |
| Viewport | `setViewport()` | 4 tamaños: Mobile, Tablet, Laptop, Desktop |
| Box Model | `updateBoxModel()` | padding, border, margin (sliders) |

### Herramientas

| Demo | Función JS | Descripción |
|---|---|---|
| Color Picker | `showColor()` | Selecciona color → convierte HEX/RGB/HSL |
| Conversor Color | `convertColor()` | Escribe en cualquier formato, convierte a los 3 |
| Gradient Builder | `updateGrad()` | Tipo + ángulo + 3 colores → CSS en vivo |
| Filter Lab | `updateFilters()` | 6 sliders: blur, brightness, contrast, grayscale, hue-rotate, saturate |
| Typography Tester | `updateTypeTester()` | size, weight, letter-spacing, line-height |
| Specificity Calc | `calcSpec()` | Input de selector → (A,B,C,D) con veredicto |
| Selector Game | `initSelGame()` | 5 retos de selectores con respuestas y feedback |
| Timing Bars | `animBar()` | 6 timing functions con animación en hover |
| Theme Switcher | `setThemeColor()` | 6 combinaciones de color de acento |

### Demos estáticos con interacción

- Flip card 3D (hover para girar)
- Z-index stacking demo (3 cajas con z-index visual)
- Overflow comparison (visible / hidden / auto / ellipsis)
- Clip-path shapes (6 formas con hover scale)
- CSS Shapes (texto fluyendo alrededor de círculo)
- Scroll animation track (scroll dentro del recuadro)
- Scrollbar comparison (nativo vs personalizado lado a lado)
- Display toggle (botones none / visibility / opacity)
- Timing function bars (6 curvas animadas)
- Grid Template Areas (header/sidebar/main/footer visual)
- Container Query demo (redimensionable con resize:horizontal)
- Print preview (factura simulada)
- CSS Counters demo (lista numerada + anidada)
- Aspect ratio grid (5 proporciones: 1:1, 16:9, 4:3, 9:16, 21:9)
- Form validation (email input con :valid/:invalid en vivo)

---

## 7. Sistema de quizzes

### Estructura HTML

```html
<div class="quiz-box" data-quiz="[id]">
  <div class="quiz-header" onclick="toggleQuiz(this)">
    <i class="fa fa-brain"></i>
    <span>Quiz · [Título]</span>
    <span class="quiz-score-badge" id="qscore-[id]">0/3</span>
    <i class="fa fa-chevron-down quiz-chevron"></i>
  </div>
  <div class="quiz-body" id="qbody-[id]"></div>
</div>
```

Los quizzes son **colapsables** — cerrados por defecto, se abren al hacer clic en el header.

### Quizzes disponibles

| ID | Sección | Preguntas |
|---|---|---|
| `intro` | Introducción | 3 |
| `selectores` | Selectores CSS | 3 |
| `flexbox` | CSS Flexbox | 3 |
| `grid` | CSS Grid | 3 |
| `variables` | Custom Properties | 3 |
| `responsive` | Diseño Responsive | 3 |
| `funciones` | Funciones CSS | 3 |

**Total: 21 preguntas** de opción múltiple con explicación al responder.

### Flujo del quiz

1. `initQuizzes()` → llama `renderQuiz(id)` para cada quiz al cargar la página
2. `showQuestion(id, body, qs, state)` → renderiza la pregunta actual
3. `answerQuiz(idx, id, el)` → valida la respuesta, aplica clase `correct`/`wrong`, muestra explicación
4. `nextQuestion(id)` → avanza o llama `showQuizResult()`
5. `showQuizResult(id, body, state, total)` → muestra score final con opción de reintentar
6. `updateScoreBadge(id, score, total)` → actualiza el badge visible aunque el quiz esté cerrado

### Estructura de datos (objeto QUIZZES)

```js
QUIZZES.intro = [
  {
    q: 'Pregunta de texto',
    opts: ['Opción A', 'Opción B', 'Opción C', 'Opción D'],
    ans: 0,          // índice de la respuesta correcta
    exp: 'Explicación mostrada al responder'
  },
  // ...
];
```

---

## 8. Sección de Recursos Web

### Datos: objeto RESOURCES

Cada recurso tiene esta estructura:

```js
{
  name: 'Nombre del recurso',
  url: 'https://...',
  desc: 'Descripción breve',
  cat: 'doc',        // categoría (ver abajo)
  badge: 'es',       // badge visual (es, en, free, tool, new)
  tag: 'Tutorial',   // etiqueta pequeña
  highlight: true    // opcional: borde accent destacado
}
```

### Categorías (9)

| ID | Label | Recursos |
|---|---|---|
| `doc` | Documentación & Guías | 5 (MDN, CSS-Tricks, web.dev, W3Schools, W3C) |
| `es` | En español | 8 (Lenguaje CSS, DesarrolloWeb, MiduDev...) |
| `cheatsheet` | Cheat Sheets | 7 (Grid Malven, Flexbox Malven, Devhints...) |
| `tool` | Herramientas | 5 (Cubic Bezier, UI Colors, Can I Use...) |
| `generator` | Generadores | 12 (CSS Gradient, Animista, Clippy, Glassmorphism...) |
| `playground` | Playgrounds | 6 (CodePen, JSFiddle, CSS Zen Garden...) |
| `game` | Aprende jugando | 7 (Flexbox Froggy, Grid Garden, CSS Battle...) |
| `community` | Comunidad & Blogs | 6 (Stack Overflow, CSS Weekly, Smashing...) |
| `framework` | Frameworks | 7 (Tailwind, Bootstrap, SASS, Open Props...) |

**Total: 93 recursos externos.**

### Funciones de la sección

| Función | Descripción |
|---|---|
| `renderResources(filter, query)` | Renderiza todas las categorías con sus cards |
| `filterRes(cat, btn)` | Filtra por categoría, activa el botón seleccionado |
| `toggleResCat(cat)` | Abre/cierra una categoría (sistema colapsable) |
| `openCats` (Set) | Mantiene qué categorías están abiertas |

**Comportamiento de búsqueda:** al escribir en `#res-search`, todas las categorías con resultados se expanden automáticamente.

---

## 9. Sistema de navegación

### Navbar (fija, top)

Contiene de izquierda a derecha:
- `.logo-icon` — cuadrado "CSS" con gradiente (enlace a `index.html`)
- `.nav-brand` — texto "Master Guide" (oculto en ≤380px)
- `#desktop-nav` — 7 enlaces compactos: Inicio, Fundamentos, Cheatsheets, Layout, UI, Glosario, Recursos (oculto en ≤1100px)
- `.search-wrap` — buscador con resultados desplegables (oculto en ≤380px)
- `#theme-toggle` — botón modo oscuro/claro
- `.nav-toggle` — hamburguesa (visible en ≤1100px)

### Sin sidebar (desde 2026)

La web ya no tiene tabla de contenidos lateral. La navegación se apoya en:
- **Navbar fijo** (7 enlaces) + **menú móvil** (drawer)
- **Módulo Cheatsheets** (`pages/cheatsheets/`) con referencia rápida de Flexbox/Grid, unidades/colores, animaciones y recetas de componentes
- **Breadcrumbs** y paginación anterior/siguiente dentro de cada lección
- Tarjetas con **icono + concepto corto** en hubs e índice (`.module-lesson-card`)

El renderizado del antigua TOC (`buildTOC()`, `filterLevel()`, panel de favoritos) quedó neutralizado: las funciones son inofensivas si no existen `#toc-nav`/`.sf-btn` en el DOM.

### Menú móvil (drawer)

Aparece desde la izquierda al tocar el hamburguesa. Contiene los 7 enlaces principales (Inicio, Fundamentos, Cheatsheets, Layout, UI, Glosario, Recursos) con iconos. Se cierra con el botón ✕, tocando el overlay, o navegando a una sección. Sin focus-trap propio fuera del drawer.

### Buscador interno

Indexa por: `label`, `id`, `keywords` (lista de propiedades CSS y conceptos). Resultados aparecen en un dropdown. Se cierra con Escape o clic fuera.

**SECTIONS array** — cada entrada:

```js
{
  id: 'flexbox',
  num: '15',
  label: 'Flexbox',
  level: 'mid',          // basic | mid | adv
  icon: 'fa-arrows-left-right',
  page: 'layout',        // carpeta del módulo: pages/<page>/<file>
  file: 'flexbox.html',
  keywords: ['flex','justify-content','align-items',...]
}
```

### Barra de progreso de lectura

`#progress-bar` — fixed en el top, se actualiza en el evento `scroll`. Muestra el porcentaje de la página leída.

### Botón volver arriba

`#back-top` — aparece (class `visible`) cuando `scrollY > 400px`. Anima `scrollTo({ top: 0 })`.

---

## 10. Persistencia (localStorage)

La guía usa 4 claves en `localStorage` para persistir el estado entre sesiones:

| Clave | Tipo | Contenido | Función que la gestiona |
|---|---|---|---|
| `cmg-theme` | string | `"dark"` o `"light"` | `initTheme()` / `applyTheme()` |
| `cmg-done` | JSON array | IDs de secciones completadas | `markDone()` / `restoreDoneState()` |
| `cmg-favs` | JSON array | IDs de secciones favoritas | Listeners en `.fav-star` |
| `cmg-checklist` | JSON array | Índices marcados en checklist | `toggleCheck()` / `initChecklist()` |

**Reset:** limpiar el localStorage del dominio borra todo el progreso.

---

## 11. Sistema responsive

### Breakpoints (Mobile First, 7 puntos de ruptura)

| Breakpoint | Target | Cambios principales |
|---|---|---|
| `min-width: 1280px` | PC / escritorio grande | `max-width: 940px`, padding generoso, editors en 2 col |
| `1100px – 1279px` | Laptop | `max-width: 860px`, sidebar visible |
| `max-width: 1100px` | Tablet horizontal | Sidebar colapsa a drawer, nav links ocultos |
| `769px – 1100px` | Tablet horizontal (rango) | Main sin margin-left, recursos 230px min |
| `max-width: 768px` | Tablet vertical | Wrap en headers, editors a 1 col, footer 2 col |
| `max-width: 640px` | Móvil grande | Multicolumn a 1 col, recursos a 1 col |
| `max-width: 480px` | Móvil estándar | Nav compacto, hero en columna, todos los grids a 1fr |
| `max-width: 380px` | Móvil pequeño | Solo logo en navbar, hero ultra-compacto |
| `prefers-reduced-motion` | Accesibilidad | Todas las animaciones desactivadas |

### Estrategia por pantalla

**Móvil pequeño (320–380px):** navbar muestra solo el logo cuadrado "CSS", buscador oculto, botón tema compacto (30px), hero con título de 1.65rem, todos los grids en 1 columna, demos 3D reducidos.

**Móvil estándar (381–480px):** buscador visible pero angosto (82px, 126px al enfocar), hero botones en columna a ancho completo, código en `.75rem`, grids a 1 columna excepto borders y aspect-ratio (2 col).

**Móvil grande (481–640px):** layout ya más holgado, demos de animación con gap reducido, recursos a 1 columna.

**Tablet vertical (641–768px):** section-header hace wrap (botón "Completado" pasa a línea completa), live editors apilados verticalmente, project preview a 2 columnas, compare-strip a 1 columna.

**Tablet horizontal (769–1100px):** sin sidebar, navbar con hamburguesa (drawer), main usa `padding: 2rem 2.5rem`, contenido a ancho completo.

**Laptop (1100–1279px):** navbar de 7 enlaces visible, contenido centrado hasta 900px.

**PC / escritorio (≥1280px):** contenido centrado con `#main-content` hasta 1240px, live editors en 2 columnas.

---

## 12. Funciones JavaScript

Los scripts están divididos por responsabilidad y se cargan en este orden en todas las páginas:

```
data/sections.js → data/quizzes.js → data/resources.js → data/glossary.js → data/checklist.js
→ core.js → theme.js → nav.js → search.js → quiz.js → render.js → demos.js → main.js
```

- **`assets/js/data/*.js`** contienen solo datos (`SECTIONS`, `QUIZZES`, `RESOURCES`, `GLOSSARY`, `CHECKLIST_ITEMS`…) y son la **fuente canónica**; `main.js` ya no declara ninguna de esas constantes.
- **`core.js`** — utilidades globales (rutas, tabs, acordeones, copy, toast, pdf, accents).
- **`theme.js`** — tema claro/oscuro y cambio de color de acento.
- **`nav.js`** — navegación, menú móvil, TOC y estado de favoritos/leídas.
- **`search.js`** — buscador interno.
- **`quiz.js`** — motor de quizzes.
- **`render.js`** — render de recursos, glosario, checklist y selector-game.
- **`demos.js`** — demos interactivas (simuladores, editores y herramientas).
- **`main.js`** — solo el `DOMContentLoaded` que orquesta el arranque (y `initParticles`/`animateStats`).
- La generación de estos módulos se hace con un script de build auxiliar (`split-js2.cjs`) que recompone `main.js` desde una copia limpia de la fuente original.

### Inicialización (al DOMContentLoaded)

| Función | Descripción |
|---|---|
| `AOS.init()` | Inicia animaciones de scroll (librería externa) |
| `initTheme()` | Lee `cmg-theme` de localStorage, aplica el tema |
| `buildTOC()` | No-op si no existe `#toc-nav` (sidebar eliminado) |
| `initSearch()` | Añade listeners al buscador, conecta al array SECTIONS |
| `initActiveNav()` | IntersectionObserver que marca el enlace del navbar activo |
| `initParticles()` | Genera 16 partículas animadas en el hero |
| `animateStats()` | IntersectionObserver en `.hero-stats` para contar hasta el número |
| `updateFlex()` | Renderiza el simulador de Flexbox |
| `updateGrid()` | Renderiza el simulador de Grid |
| `initQuizzes()` | Llama `renderQuiz()` para los quizzes cargados desde `data/quizzes.js` |
| `restoreDoneState()` | Restaura los botones "Completado" desde localStorage |
| `renderResources()` | Renderiza las 9 categorías de recursos en #res-content |
| `initChecklist()` | Renderiza el checklist del proyecto desde CHECKLIST_ITEMS |
| `initSelGame()` | Inicia el mini-juego de selectores |
| `calcSpec()` | Calcula la especificidad inicial del input de ejemplo |
| `updateTypeTester()` | Inicializa el tester tipográfico |
| `updateGrad()` | Inicializa el gradient builder |
| `convertColor()` | Inicializa el conversor con el color por defecto |

### Funciones de UI

| Función | Parámetros | Descripción |
|---|---|---|
| `applyTheme(t, notify)` | `t: 'dark'|'light'` | Cambia el atributo `data-theme` del html |
| `showToast(msg, type)` | `type: 'success'|'warning'|'info'|'error'` | Notificación toast temporal (3s) |
| `toggleQuiz(header)` | el header del quiz | Abre/cierra el quiz (class `open`) |
| `toggleAcc(header)` | el header del acordeón | Abre/cierra acordeón de errores |
| `copyCode(btn)` | botón dentro de `.code-wrap` | Copia el `<code>` del bloque al clipboard |
| `switchTab(btn, panelId)` | botón tab, id del panel | Cambia tabs en secciones que los usan |
| `markDone(id, btn)` | id sección, botón | Marca/desmarca sección como completada |
| `filterLevel(level, btn)` | `'all'|'basic'|'mid'|'adv'` | No-op (filtro del antiguo TOC) |
| `closeSidebar()` | — | Cierra el menú móvil (drawer) |
| `setViewport(w, label)` | width px o string, label | Cambia el ancho del simulador de viewport |
| `setThemeColor(primary, alt)` | colores hex | Cambia `--accent` y `--accent-alt` en `:root` |

### Funciones de demos

| Función | Demo |
|---|---|
| `updateFlex()` | Lee los 4 selects del simulador Flexbox, aplica al contenedor |
| `updateGrid()` | Lee columnas/gap/items del simulador Grid, reconstruye las celdas |
| `updateBoxModel(input, type)` | Actualiza padding/border/margin del diagrama de Box Model |
| `updateFilters()` | Lee 6 sliders y aplica `filter: ...` al `.filter-subject-demo` |
| `updateGrad()` | Construye el CSS del gradiente desde tipo/ángulo/colores |
| `updateTypeTester()` | Aplica fontSize/fontWeight/letterSpacing/lineHeight al preview |
| `convertColor(from, val)` | Convierte entre HEX/RGB/HSL y actualiza los 3 inputs |
| `calcSpec()`| Parsea un selector y calcula (A,B,C,D) de especificidad |
| `animBar(wrap, timing)` | Anima la barra de timing function al hacer hover |
| `toggleDisplayNone/Visibility/Opacity()` | Toggle en el demo de display |
| `toggleAnimPause()` | Pausa/reanuda `.anim-box` con `animation-play-state` |

### Funciones del selector game

| Función | Descripción |
|---|---|
| `initSelGame()` | Renderiza el reto actual en `#sel-board` con las opciones |
| `checkSel(idx, ans, exp, el)` | Valida la respuesta, aplica clases ok/bad, muestra explicación |
| `nextSelChallenge()` | Incrementa `selIdx` y llama `initSelGame()` |

**Datos:** array `SEL_CHALLENGES` con 5 retos, cada uno con `board` (HTML), pregunta, opciones, respuesta correcta y explicación.

---

## 13. Accesibilidad

- **`skip link`** — primer elemento del body, salta al contenido principal (`#main-content`)
- **`aria-label`** — en todos los botones sin texto visible (hamburguesa, back-top, theme-toggle, favicon buttons)
- **`aria-expanded`** — en nav-toggle actualizado al abrir/cerrar el drawer
- **`aria-hidden`** — en el mobile-menu cuando está cerrado
- **`aria-live="polite"`** — en `#toast-wrap` y `#search-results` para lectores de pantalla
- **`role="dialog"` + `aria-modal`** — en el mobile-menu
- **`role="listbox"`** — en los resultados del buscador
- **`:focus-visible`** — definido globalmente para navegación por teclado
- **`prefers-reduced-motion`** — desactiva todas las animaciones/transiciones en `.01ms`
- **Contraste** — texto muted en modo oscuro supera ratio 4.5:1 sobre el fondo
- **`tabindex="0"` + `onkeydown`** — en elementos interactivos no nativos (color swatches, var-swatches)

---

## 14. Cómo extender la guía

### Añadir una nueva sección

1. **Fuente del contenido:** agrega el `<section id="mi-seccion" class="content-section">` dentro del `.html` de la lección (o del hub si es esencial), siguiendo la estructura de secciones existentes.

2. **GROUPS (build-pages.mjs):** registra la lección en el modulo correspondiente del array `GROUPS` (id, file; icon/level/kw para las nuevas). El generador:
   - crea `pages/<home>/<file>.html`
   - actualiza el hub del módulo
   - regenera el array `SECTIONS` en `assets/js/data/sections.js` (numeración secuencial, `page:'<home>'`, `file`)
   - reescribe `index.html`

Ejemplo de entrada generada en `SECTIONS`:
```js
{id:'mi-seccion', num:'30', label:'Mi Sección', level:'mid',
 icon:'fa-star', page:'layout', file:'mi-seccion.html',
 keywords:['palabra1','palabra2']}
```

3. **Navbar y móvil:** se generan automáticamente con `desktopNav()` (7 enlaces fijos de las secciones principales). No hay sidebar TOC: la navegación secundaria son las tarjetas de los hubs, el módulo Cheatsheets y el breadcrumb — solo necesitas los pasos 1 y 2, y después `node scripts/build-pages.mjs`.

### Añadir un nuevo quiz

1. Añade los datos al objeto `QUIZZES`:
```js
QUIZZES.mi_seccion = [
  {q:'Pregunta', opts:['A','B','C','D'], ans:0, exp:'Explicación'},
];
```

2. Añade el HTML del quiz en la sección correspondiente:
```html
<div class="quiz-box" data-quiz="mi_seccion">
  <div class="quiz-header" onclick="toggleQuiz(this)">
    <i class="fa fa-brain"></i>
    <span>Quiz · Mi Sección</span>
    <span class="quiz-score-badge" id="qscore-mi_seccion">0/3</span>
    <i class="fa fa-chevron-down quiz-chevron"></i>
  </div>
  <div class="quiz-body" id="qbody-mi_seccion"></div>
</div>
```

3. En el DOMContentLoaded, `initQuizzes()` lo detecta automáticamente por el atributo `data-quiz`.

### Añadir un recurso web

En el array `RESOURCES`, añade un objeto:
```js
{
  name: 'Nombre del sitio',
  url: 'https://...',
  desc: 'Descripción de máximo 2 líneas',
  cat: 'tool',          // doc|es|cheatsheet|tool|generator|playground|game|community|framework
  badge: 'free',        // es|en|free|tool|new
  tag: 'Etiqueta',
  highlight: false      // true para borde accent
}
```

### Añadir una nueva categoría de recursos

1. Añade la clave en el objeto `CAT_CONFIG`:
```js
mi_cat: { label:'Mi Categoría', icon:'fa-star', color:'linear-gradient(...)' }
```

2. Añade el botón de filtro en el HTML de la sección `#recursos`.

3. Añade `'mi_cat'` al array `order` dentro de `renderResources()`.

### Cambiar el tema de colores global

Modifica los valores en `:root` del CSS, o usa la función en consola:
```js
setThemeColor('#tu-color', '#tu-color-alt');
```

---

*Documentación generada desde el código fuente real de `css-master-guide.html`*  
*CSS dividido en 5 hojas y JS modular (data + core/theme/nav/search/quiz/render/demos/main) · Sin dependencias de servidor · Compatible con Chrome, Firefox, Safari, Edge*

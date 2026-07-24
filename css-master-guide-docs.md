# CSS Master Guide — Documentación Completa

> Versión actual · Archivo único `css-master-guide.html` · 300 KB · 3916 líneas  
> Última actualización: julio 2026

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

**CSS Master Guide** es una guía educativa de CSS3 contenida en un único archivo HTML autocontenido. No requiere servidor, build tools ni instalación. Se abre directamente en cualquier navegador moderno.

### Características principales

- **31 secciones temáticas** que cubren CSS desde nivel básico hasta avanzado
- **26 demos interactivos** en vivo, todos funcionan dentro del archivo
- **7 quizzes** de autoevaluación con feedback inmediato
- **63 recursos web** organizados en 9 categorías colapsables con buscador
- **Modo oscuro/claro** con persistencia en localStorage
- **6 colores de acento** intercambiables en tiempo real
- **Sidebar TOC** con favoritos, filtro por nivel y progreso
- **Buscador interno** que indexa propiedades CSS y palabras clave por sección
- **100% responsive** — funciona en pantallas de 320px a 4K
- **Sin dependencias de servidor** — archivo único, funciona offline tras la carga inicial

---

## 2. Arquitectura del archivo

El archivo sigue esta estructura en un único `.html`:

```
css-master-guide.html
│
├── <head>
│   ├── Meta tags (charset, viewport, description, OG)
│   ├── Google Fonts (Poppins + JetBrains Mono)
│   ├── Font Awesome 6 (iconos)
│   ├── Bootstrap 5.3.3 CSS (grid utilities)
│   ├── AOS 2.3.4 CSS (scroll animations)
│   ├── Prism.js Tomorrow theme (syntax highlighting)
│   └── <style> — ~730 reglas CSS propias (~200KB comprimido)
│
├── <body>
│   ├── #progress-bar (barra de lectura, top fixed)
│   ├── <nav> (navbar fija)
│   ├── #mobile-menu (drawer lateral móvil)
│   ├── #menu-overlay (fondo oscuro del drawer)
│   ├── .page-wrapper (flex: sidebar + main)
│   │   ├── #sidebar (TOC + favoritos + filtro nivel)
│   │   └── #main-content
│   │       ├── #hero (portada con partículas)
│   │       ├── 30 <section class="content-section"> (S01–S30)
│   │       └── #recursos (sección de recursos web)
│   ├── #site-footer
│   ├── #theme-toggle (botón tema en navbar)
│   ├── #back-top (botón volver arriba, fixed)
│   ├── #toast-wrap (notificaciones)
│   └── #pdfModal (modal Bootstrap)
│
├── Scripts externos (Bootstrap JS, AOS, Prism)
└── <script> — ~55 funciones JS propias (~18KB)
```

### Clases contenedor principales

| Selector | Descripción |
|---|---|
| `.page-wrapper` | Flex container: sidebar izquierdo + main content |
| `#sidebar` | TOC lateral fijo, 260px de ancho |
| `#main-content` | Zona de contenido principal, con margin-left para sidebar |
| `.content-section` | Cada sección temática, `max-width: 940px` centrado |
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
| `--accent` | `#6366f1` | `#6366f1` | Color principal (índigo) |
| `--accent-alt` | `#a78bfa` | `#7c3aed` | Color secundario de acento |
| `--accent-2` | `#06b6d4` | `#0891b2` | Cyan para degradados |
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
| `--sidebar-w` | `260px` | Ancho del sidebar |
| `--radius` | `12px` | Border radius grande |
| `--radius-sm` | `8px` | Border radius pequeño |
| `--transition` | `0.25s ease` | Duración de transiciones |
| `--shadow` | box-shadow grande | Sombras de cards flotantes |
| `--shadow-sm` | box-shadow pequeña | Sombras de botones |

### Colores de acento intercambiables

El usuario puede cambiar el acento desde la sección **Variables CSS** usando la función `setThemeColor(primary, alt)`:

| Color | `--accent` | `--accent-alt` |
|---|---|---|
| Índigo (default) | `#6366f1` | `#a78bfa` |
| Cyan | `#06b6d4` | `#3b82f6` |
| Esmeralda | `#10b981` | `#34d399` |
| Rosa | `#ec4899` | `#f43f5e` |
| Ámbar | `#f59e0b` | `#fbbf24` |
| Lima | `#84cc16` | `#a3e635` |

---

## 5. Secciones de contenido

La guía tiene **31 secciones** en total (incluyendo hero y recursos). Cada sección `content-section` incluye:
- Header con número, ícono, título, badge de nivel, tiempo estimado de lectura
- Botón "Completado" que persiste en localStorage
- Contenido: teoría + código + demos + tips
- Quizzes colapsables (en las 7 secciones que los tienen)

### Tabla completa de secciones

| ID | Num | Título | Nivel | Contenido destacado |
|---|---|---|---|---|
| `hero` | — | Portada | — | Partículas animadas, estadísticas, CTAs |
| `intro` | 01 | ¿Qué es CSS? | Básico | Historia (timeline 1994–2025), tabla de herencia, quiz |
| `sintaxis` | 02 | Sintaxis CSS | Básico | Reglas, shorthand table, at-rules, live editor, prop ref |
| `selectores` | 03 | Selectores CSS | Básico | Tipos, especificidad, mini-juego interactivo, quiz |
| `colores` | 04 | Colores en CSS | Básico | Picker, color-mix(), conversor HEX/RGB/HSL, gradient builder |
| `tipografia` | 05 | Tipografía CSS | Básico | Tester en vivo, escala modular 1.25, Google Fonts |
| `boxmodel` | 06 | Modelo de Caja | Básico | Slider padding/border/margin, estilos de borde, outline |
| `display` | 07 | Propiedad Display | Básico | Tabla none/visibility/opacity, demo toggle, content-visibility |
| `position` | 08 | Posicionamiento | Medio | Z-index stacking, overflow demo, scroll snap |
| `flexbox` | 09 | CSS Flexbox | Medio | Simulador en vivo, Flex vs Grid comparison, quiz |
| `grid` | 10 | CSS Grid Layout | Medio | Simulador, template-areas visual, quiz |
| `transiciones` | 11 | Transiciones | Medio | Timing functions comparison (6 bars animadas) |
| `transformaciones` | 12 | Transform CSS | Medio | Flip card 3D, tabla rendimiento GPU vs CPU |
| `animaciones` | 13 | Animaciones | Medio | Live editor, tabla sub-propiedades, pause button |
| `variables` | 14 | Custom Properties | Medio | 4 patrones avanzados, theme switcher, quiz |
| `pseudoclases` | 15 | Pseudo-clases | Medio | :is() :where() :has(), pseudo-elementos |
| `responsive` | 16 | Diseño Responsive | Medio | Media queries, Container Queries, simulador viewport, quiz |
| `filtros` | 17 | Filtros & Efectos | Avanzado | Lab con 6 sliders, backdrop-filter, clip-path shapes |
| `funciones` | 18 | calc/min/max/clamp | Avanzado | Demo clamp() fluido, tabla unidades, CSS moderno 2023–2025, quiz |
| `errores` | 19 | 10 Errores Comunes | Medio | Acordeones, calculadora especificidad |
| `formularios` | 20 | Formularios | Medio | accent-color, :valid/:invalid, demo en vivo |
| `counters` | 21 | CSS Counters | Medio | counter-reset, anidado 1.1/1.2 |
| `aspectratio` | 22 | aspect-ratio | Medio | 5 proporciones demo, object-fit |
| `logical` | 23 | Logical Properties | Avanzado | Demo LTR/RTL, tabla física→lógica |
| `multicolumn` | 24 | Multi-column | Medio | Demo 3 columnas, column-rule |
| `shapes` | 25 | CSS Shapes | Avanzado | shape-outside con texto fluyendo |
| `scrollanim` | 26 | Scroll Animations | Avanzado | animation-timeline, demo funcional |
| `print` | 27 | Print CSS | Medio | @media print, vista previa factura |
| `scrollbars` | 28 | Custom Scrollbars | Medio | Sintaxis estándar + WebKit, comparación visual |
| `proyecto` | 29 | Proyecto Final | Avanzado | Landing page completa, live editor, checklist 12 ítems |
| `recursos` | — | Webs útiles | — | 63 recursos, 9 categorías colapsables, buscador |

### Badges de nivel

- `lb-basic` — Básico (verde) — Secciones 01–07
- `lb-mid` — Medio (ámbar) — Secciones 08–21, 24, 27, 28
- `lb-adv` — Avanzado (rojo) — Secciones 17, 23, 25, 26, 29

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

**Total: 63 recursos externos.**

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
- `.logo-icon` — cuadrado "CSS" con gradiente (enlace a #hero)
- `.nav-brand` — texto "Master Guide" (oculto en ≤380px)
- `#desktop-nav` — links de secciones (oculto en ≤1100px)
- `.search-wrap` — buscador con resultados desplegables (oculto en ≤380px)
- `#theme-toggle` — botón modo oscuro/claro
- `.nav-toggle` — hamburguesa (visible en ≤1100px)

### Sidebar (TOC lateral)

Visible en ≥1100px. En pantallas menores se convierte en drawer que abre con el hamburguesa.

Funcionalidades del sidebar:
- **Links a las 29 secciones** con número y badge de nivel (B/M/A)
- **Filtro por nivel** — botones Todos / Básico / Medio / Avanzado (`filterLevel()`)
- **Favoritos** — estrella en cada sección, persiste en `cmg-favs` (`cmg-favs` en localStorage)
- **Secciones completadas** — class `done-section` + marca de check
- **Panel de favoritos** — chips clicables al tope del sidebar

### Menú móvil (drawer)

Aparece desde la izquierda al tocar el hamburguesa. Contiene links a las 29 secciones con iconos y check de completado. Se cierra con el botón ✕, tocando el overlay, o navegando a una sección.

### Buscador interno

Indexa por: `label`, `id`, `keywords` (lista de propiedades CSS y conceptos). Resultados aparecen en un dropdown. Se cierra con Escape o clic fuera.

**SECTIONS array** — cada entrada:

```js
{
  id: 'flexbox',
  num: '09',
  label: 'Flexbox',
  level: 'mid',          // basic | mid | adv
  icon: 'fa-arrows-left-right',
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

**Tablet horizontal (769–1100px):** sidebar oculto (drawer), main usa `padding: 2rem 2.5rem`, contenido a ancho completo.

**Laptop (1100–1279px):** sidebar visible, contenido hasta 860px de ancho.

**PC / escritorio (≥1280px):** sidebar visible, contenido centrado a 940px, live editors en 2 columnas.

---

## 12. Funciones JavaScript

### Inicialización (al DOMContentLoaded)

| Función | Descripción |
|---|---|
| `AOS.init()` | Inicia animaciones de scroll (librería externa) |
| `initTheme()` | Lee `cmg-theme` de localStorage, aplica el tema |
| `buildTOC()` | Construye los links del sidebar desde el array SECTIONS |
| `initSearch()` | Añade listeners al buscador, conecta al array SECTIONS |
| `initActiveNav()` | IntersectionObserver que marca la sección activa en el TOC |
| `initParticles()` | Genera 16 partículas animadas en el hero |
| `animateStats()` | IntersectionObserver en `.hero-stats` para contar hasta el número |
| `updateFlex()` | Renderiza el simulador de Flexbox |
| `updateGrid()` | Renderiza el simulador de Grid |
| `initQuizzes()` | Llama `renderQuiz()` para los 5 quizzes con datos en JS |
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
| `filterLevel(level, btn)` | `'all'|'basic'|'mid'|'adv'` | Filtra links del TOC por nivel |
| `closeSidebar()` | — | Cierra el drawer móvil |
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

1. **HTML:** agrega un `<section id="mi-seccion" class="content-section">` antes del cierre de `</main>`, siguiendo la estructura de secciones existentes.

2. **SECTIONS array (JS):** añade una entrada en el array `SECTIONS`:
```js
{id:'mi-seccion', num:'30', label:'Mi Sección', level:'mid',
 icon:'fa-star', keywords:['palabra1','palabra2']}
```

3. **Navbar y móvil:** añade un `<li><a href="#mi-seccion">...</a></li>` en el navbar desktop y un `.mobile-link` en el drawer.

4. **Sidebar TOC:** se construye automáticamente desde el array SECTIONS — solo necesitas el paso 2.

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
*Archivo único · Sin dependencias de servidor · Compatible con Chrome, Firefox, Safari, Edge*

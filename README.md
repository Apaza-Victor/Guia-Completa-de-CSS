# CSS Master Guide — Guía Completa de CSS3

Guía educativa e interactiva de CSS3, de nivel básico a experto: teoría, demos en vivo, quizzes, glosario, recursos y un proyecto final.

> **Acceso directo:** [▶ Ver la guía en línea](https://apaza-victor.github.io/Guia-Completa-de-CSS/)

---

## Características

- 5 módulos principales (Fundamentos, Layout, UI, Glosario, Recursos) con 48 lecciones
- 52 páginas HTML independientes conectadas mediante rutas relativas
- 26+ demos interactivos en vivo
- 15 quizzes de autoevaluación con feedback inmediato
- 93 recursos web organizados en 10 categorías con buscador (docs oficiales, herramientas, juegos y recursos gratuitos)
- Glosario CSS con más de 70 términos buscables y filtro alfabético
- Modo oscuro/claro con persistencia en `localStorage`
- 6 colores de acento intercambiables en tiempo real
- Sidebar con favoritos, filtro por nivel y progreso de lectura
- Buscador interno que indexa propiedades CSS y palabras clave
- 100% responsive: de 320px (móvil pequeño) a 4K

## Contenido

| Módulo | Lecciones | Nivel |
|--------|-----------|-------|
| I · Fundamentos de CSS | Introducción, Sintaxis, Selectores, Colores, Tipografía, Reset & Normalize, Unidades, @font-face, Fuentes Variables, OpenType & @font-palette, text-wrap & A11y | Básico–Avanzado |
| II · Layout y Posicionamiento | Box Model, Display, Posicionamiento, Flexbox, Grid, Subgrid, Multi-column, Aspect Ratio, Contención, Diseño Responsive, Container Queries, Print CSS | Básico–Avanzado |
| III · UI: Interfaz, Efectos y CSS Moderno | Transiciones, Transformaciones, Animaciones, Filtros, Máscaras & clip-path, Shapes, Scroll Animations, Scroll Snap, Variables, Pseudo-clases, Pseudo-elementos, Funciones, Errores, @layer, Nesting, @property, Logical Properties, overscroll & touch, Formularios, CSS Counters, Scrollbars, object-fit, **Proyecto Final** | Medio–Avanzado |
| IV · Glosario | Diccionario A-Z con más de 70 términos | Todos |
| V · Recursos Web | 93 enlaces, 10 categorías (documentación, herramientas, juegos, recursos gratis) | — |

Cada módulo (Fundamentos, Layout, UI) tiene su hub `index.html` con las **lecciones esenciales** como archivos `.html` independientes. El resto de lecciones vive en la carpeta `lecciones/`, y la página **Todas las lecciones** (`pages/lecciones/`) lista las 48 agrupadas por módulo.

## Cómo usar

**Opción 1 — Archivo directo:** descarga el proyecto y abre `index.html` en tu navegador.

**Opción 2 — GitHub Pages:** la guía se publica automáticamente en [apaza-victor.github.io/Guia-Completa-de-CSS](https://apaza-victor.github.io/Guia-Completa-de-CSS/) (las rutas relativas funcionan desde la raíz).

## Dependencias (CDN)

| Librería | Uso |
|----------|-----|
| Bootstrap 5.3.3 | Grid y utilidades |
| Font Awesome 6.x | Iconos |
| Google Fonts | Poppins + JetBrains Mono |
| AOS 2.3.4 | Animaciones de scroll |
| Prism.js 1.29.0 | Syntax highlighting |

## Estructura del proyecto

```
css-master-guide/
├── index.html              # Hub principal (portada + módulos)
├── pages/                  # 52 páginas (solo carpetas del header)
│   ├── fundamentos/        # Módulo I (index.html + 7 lecciones esenciales)
│   ├── layout/             # Módulo II (index.html + 6 lecciones esenciales)
│   ├── ui/                 # Módulo III (index.html + 9 lecciones esenciales, incl. Proyecto Final)
│   ├── lecciones/          # 24 lecciones adicionales + índice de las 48
│   ├── glosario.html       # Módulo IV (página suelta)
│   └── recursos.html       # Módulo V (página suelta)
├── assets/
│   ├── css/styles.css      # Estilos globales
│   ├── js/main.js          # Lógica global (quizzes, buscador, router, glosario, recursos)
│   └── img/                # Imágenes estáticas (logo SVG)
├── src/
│   └── index.source.html   # Fuente canónica de las secciones (entrada del generador, en git)
├── scripts/
│   ├── build-pages.mjs     # Genera pages/ e index.html desde la fuente (src/)
│   ├── verify-content.mjs  # Verifica la integridad del contenido
│   └── validate-links.mjs  # Verifica enlaces relativos
├── docs/
│   └── ARCHITECTURE.md     # Documentación técnica
├── README.md
└── .gitignore
```

## Desarrollo

### Regenerar las páginas

Las páginas se generan con un script desde la fuente canónica (`src/index.source.html`):

```bash
node scripts/build-pages.mjs --refresh   # recachea la fuente desde index.html y genera
node scripts/build-pages.mjs             # genera pages/ + index.html
```

Para editar contenido: modifica `src/index.source.html` y ejecuta `node scripts/build-pages.mjs`. Si `index.html` aún tiene las secciones fuente, el generador sincroniza la fuente automáticamente.

### Cómo extender

1. Agrega una nueva `<section>` en la fuente (`src/index.source.html`)
2. Registra la lección en el array `GROUPS` de `scripts/build-pages.mjs` (id, label, file; icon/level/kw para las nuevas)
3. Si la lección nueva tiene quiz, añade su data en `QUIZZES` de `assets/js/main.js`
4. Ejecuta `node scripts/build-pages.mjs`

El array `SECTIONS` de `assets/js/main.js` (con numeración secuencial y rutas `page`/`file`) se regenera automáticamente, y con él se actualizan sidebar, favoritos y buscador.

### Archivos clave

- `index.html` — Hub principal (hero + tarjetas de módulos)
- `pages/*/index.html` — Hub de cada módulo (lecciones esenciales)
- `pages/*/<leccion>.html` — Lecciones esenciales (breadcrumb y paginación)
- `pages/lecciones/<leccion>.html` — Lecciones adicionales del curso
- `pages/lecciones/index.html` — Índice completo (48 lecciones agrupadas por módulo)
- `assets/css/styles.css` — Todos los estilos (tokens, layout, responsive, componentes)
- `assets/js/main.js` — Lógica global (quizzes, demos, buscador, temas, router)

Consulta `docs/ARCHITECTURE.md` para la documentación completa de la arquitectura.

## Derechos de autor

© 2026 Apaza-Victor · CSS Master Guide. **Todos los derechos reservados.**

La Guía Completa de CSS3 es un proyecto educativo abierto: puedes estudiarlo, usarlo y modificarlo libremente para aprender o enseñar. No se permite su reventa ni su distribución como producto propio sin atribución.

## Licencia

Proyecto abierto. Puedes usarlo y modificarlo libremente.
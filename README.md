<div align="center">

# CSS Master Guide — Guía Completa de CSS3

**De nivel básico a experto: teoría, demos en vivo, quizzes, glosario, recursos y proyecto final.**

[![Web](https://img.shields.io/badge/Web-Apaza--Victor-green?style=for-the-badge&logo=github&logoColor=white)](https://apaza-victor.github.io/Guia-Completa-de-CSS/)
[![Lecciones](https://img.shields.io/badge/Lecciones-65-blue?style=for-the-badge&logo=readme&logoColor=white)]()
[![Páginas](https://img.shields.io/badge/Páginas-70-6f42c1?style=for-the-badge)]()
[![Demos](https://img.shields.io/badge/Demos%20en%20vivo-26%2B-20c997?style=for-the-badge)]()
[![Quizzes](https://img.shields.io/badge/Quizzes-29-fd7e14?style=for-the-badge)]()
[![Responsive](https://img.shields.io/badge/Responsive-320px%20a%204K-dc3545?style=for-the-badge)]()
[![Licencia](https://img.shields.io/badge/Licencia-Abierta-0d6efd?style=for-the-badge)]()

Copyright © 2026 · [Apaza-Victor](https://github.com/Apaza-Victor) — Todos los derechos reservados.

</div>

---

## Índice

- [Características](#características)
- [Contenido](#contenido)
- [Cómo usar](#cómo-usar)
- [Tecnologías (CDN)](#tecnologías-cdn)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Desarrollo](#desarrollo)
- [Derechos de autor](#derechos-de-autor)
- [Licencia](#licencia)

---

## Características

> Guía educativa interactiva con todo lo necesario para dominar CSS3, desde los fundamentos hasta el CSS más moderno.

| | Característica | Detalle |
|---|---|---|
| 🎓 | **6 módulos** | Fundamentos, Maquetación, Estilos y efectos, Cheatsheets, Glosario y Recursos, con 72 lecciones |
| 📄 | **80 páginas** | HTML independientes conectadas mediante rutas relativas |
| 🎨 | **26+ demos** | Ejemplos interactivos en vivo para experimentar |
| ✅ | **29 quizzes** | Autoevaluación con feedback inmediato |
| 🔗 | **93 recursos** | En 10 categorías con buscador (docs, herramientas, juegos, gratuitos) |
| 📖 | **Glosario** | Más de 70 términos buscables con filtro alfabético |
| 🌗 | **Modo oscuro/claro** | Con persistencia en `localStorage` |
| 🎯 | **6 acentos** | Colores intercambiables en tiempo real |
| ⭐ | **Sidebar TOC** | Favoritos, filtro por nivel y progreso de lectura |
| 🔍 | **Buscador interno** | Indexa propiedades CSS y palabras clave |
| 📱 | **100% responsive** | De 320px (móvil pequeño) a 4K |

---

## Contenido

| Módulo | Lecciones | Nivel |
|--------|-----------|-------|
| **I · Fundamentos de CSS** | Introducción, Sintaxis, Selectores, Colores, Tipografía, Reset & Normalize, Unidades, @font-face, Fuentes Variables, OpenType & @font-palette, text-wrap & A11y | Básico–Avanzado |
| **II · Layout y Posicionamiento** | Box Model, Display, Posicionamiento, Flexbox, Grid, Subgrid, Multi-column, Aspect Ratio, Contención, Diseño Responsive, Container Queries, Print CSS | Básico–Avanzado |
| **III · UI, Efectos y CSS Moderno** | Transiciones, Transformaciones, Animaciones, Filtros, Máscaras & clip-path, Shapes, Scroll Animations, Scroll Snap, Variables, Pseudo-clases, Pseudo-elementos, Funciones, Errores, @layer, Nesting, @property, Logical Properties, overscroll & touch, Formularios, CSS Counters, Scrollbars, object-fit, **Proyecto Final** | Medio–Avanzado |
| **IV · Cheatsheets y Recetas** | Flexbox y Grid, Unidades y Colores, Animaciones y Efectos, Recetas de Componentes | Básico–Medio |
| **V · Glosario** | Diccionario A-Z con más de 70 términos | Todos |
| **VI · Recursos Web** | 93 enlaces, 10 categorías (documentación, herramientas, juegos, recursos gratis) | — |

Cada sección (Fundamentos, Maquetación, Estilos y efectos, Cheatsheets) tiene su propia carpeta con su hub `index.html` y todas sus lecciones como archivos `.html` independientes. Glosario y Recursos Web viven como página única dentro de la guía.

---

## Cómo usar

**Opción 1 — Archivo directo**\
Descarga el proyecto y abre `index.html` en tu navegador.

**Opción 2 — GitHub Pages**\
La guía se publica automáticamente en [apaza-victor.github.io/Guia-Completa-de-CSS](https://apaza-victor.github.io/Guia-Completa-de-CSS/) (las rutas relativas funcionan desde la raíz).

---

## Tecnologías (CDN)

| Librería | Versión | Uso |
|----------|---------|-----|
| Bootstrap | 5.3.3 | Grid y utilidades |
| Font Awesome | 6.x | Iconos |
| Google Fonts | — | Poppins + JetBrains Mono |
| AOS | 2.3.4 | Animaciones de scroll |
| Prism.js | 1.29.0 | Syntax highlighting |

---

## Estructura del proyecto

```text
css-master-guide/
├── index.html              # Hub principal (portada + módulos)
├── pages/                  # 80 páginas (solo carpetas del header)
│   ├── fundamentos/        # Módulo I (index.html + 14 lecciones)
│   ├── maquetacion/        # Módulo II (index.html + 16 lecciones)
│   ├── estilos-efectos/    # Módulo III (index.html + 36 lecciones)
│   ├── cheatsheets/        # Módulo IV (index.html + 4 lecciones)
│   ├── glosario.html       # Página suelta de referencia
│   └── recursos.html       # Página suelta de referencia
├── assets/
│   ├── css/
│   │   ├── base.css        # Tokens (variables) + reset
│   │   ├── layout.css      # Nav, sidebar, footer y layout general
│   │   ├── components.css  # Tarjetas, quizzes, demos, editor, etc.
│   │   ├── responsive.css  # Media queries del sitio
│   │   └── print.css       # Estilos de impresión
│   ├── js/
│   │   ├── data/           # Datos separados de la lógica (fuente canónica):
│   │   │                   # sections.js, quizzes.js, resources.js, glossary.js y checklist.js
│   │   ├── core.js         # Utilidades globales (rutas, tabs, copy, toast)
│   │   ├── theme.js        # Tema claro/oscuro del sistema
│   │   ├── nav.js          # Navegación, TOC, favoritos y estado
│   │   ├── search.js       # Buscador
│   │   ├── quiz.js         # Motor de quizzes
│   │   ├── render.js       # Render de recursos, glosario, checklist y selector-game
│   │   ├── demos.js        # Demos interactivas
│   │   └── main.js         # Init y orquestación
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

---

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
3. Si la lección nueva tiene quiz, añade su data en `QUIZZES` de `assets/js/data/quizzes.js`
4. Ejecuta `node scripts/build-pages.mjs`

El array `SECTIONS` (con numeración secuencial y rutas `page`/`file`) se regenera automáticamente en `assets/js/data/sections.js`, y con él se actualizan sidebar, favoritos y buscador.

### Archivos clave

| Archivo | Rol |
|---------|-----|
| `index.html` | Hub principal (hero + tarjetas de módulos) |
| `pages/fundamentos/` | Módulo I: sintaxis, selectores, colores, tipografía… (14 lecciones) |
| `pages/maquetacion/` | Módulo II: box model, flex, grid, responsive… (16 lecciones) |
| `pages/estilos-efectos/` | Módulo III: efectos, componentes y CSS moderno (36 lecciones) |
| `pages/cheatsheets/` | Módulo IV: cheatsheets de Flexbox/Grid, unidades/colores, animaciones y recetas (4 lecciones) |
| `pages/glosario.html`, `pages/recursos.html` | Páginas sueltas de referencia (glosario y recursos) |
| `assets/css/base.css`, `layout.css`, `components.css`, `responsive.css`, `print.css` | Estilos divididos por responsabilidad (tokens/reset, layout, componentes, responsive y print) |
| `assets/js/data/*.js` | Datos separados de la lógica: sections.js, quizzes.js, resources.js, glossary.js y checklist.js (fuente canónica) |
| `assets/js/core.js`, `theme.js`, `nav.js`, `search.js`, `quiz.js`, `render.js`, `demos.js` | Módulos por responsabilidad (utilidades, tema, navegación, buscador, quizzes, render de secciones y demos) |
| `assets/js/main.js` | Init y orquestación (no contiene datos: los lee de `assets/js/data/`) |

Consulta `docs/ARCHITECTURE.md` para la documentación completa de la arquitectura.

---

## Derechos de autor

> **© 2026 Apaza-Victor · CSS Master Guide.** Todos los derechos reservados.

La Guía Completa de CSS3 es un proyecto educativo abierto: puedes estudiarlo, usarlo y modificarlo libremente para aprender o enseñar. No se permite su reventa ni su distribución como producto propio sin atribución.

---

## Licencia

Proyecto abierto. Puedes usarlo y modificarlo libremente.
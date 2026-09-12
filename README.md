<div align="center">

# CSS Master Guide — Guía Completa de CSS3

**De nivel básico a experto: teoría, demos en vivo, quizzes, glosario, recursos y proyecto final.**

[![Web](https://img.shields.io/badge/Web-Apaza--Victor-green?style=for-the-badge&logo=github&logoColor=white)](https://apaza-victor.github.io/Guia-Completa-de-CSS/)
[![Lecciones](https://img.shields.io/badge/Lecciones-48-blue?style=for-the-badge&logo=readme&logoColor=white)]()
[![Páginas](https://img.shields.io/badge/Páginas-52-6f42c1?style=for-the-badge)]()
[![Demos](https://img.shields.io/badge/Demos%20en%20vivo-26%2B-20c997?style=for-the-badge)]()
[![Quizzes](https://img.shields.io/badge/Quizzes-15-fd7e14?style=for-the-badge)]()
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
| 🎓 | **5 módulos** | Fundamentos, Layout, UI, Glosario y Recursos, con 48 lecciones |
| 📄 | **52 páginas** | HTML independientes conectadas mediante rutas relativas |
| 🎨 | **26+ demos** | Ejemplos interactivos en vivo para experimentar |
| ✅ | **15 quizzes** | Autoevaluación con feedback inmediato |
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
| **IV · Glosario** | Diccionario A-Z con más de 70 términos | Todos |
| **V · Recursos Web** | 93 enlaces, 10 categorías (documentación, herramientas, juegos, recursos gratis) | — |

Cada módulo (Fundamentos, Layout, UI) tiene su hub `index.html` con las **lecciones esenciales** como archivos `.html` independientes. El resto de lecciones vive en la carpeta `lecciones/`, y la página **Todas las lecciones** (`pages/lecciones/`) lista las 48 agrupadas por módulo.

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
3. Si la lección nueva tiene quiz, añade su data en `QUIZZES` de `assets/js/main.js`
4. Ejecuta `node scripts/build-pages.mjs`

El array `SECTIONS` de `assets/js/main.js` (con numeración secuencial y rutas `page`/`file`) se regenera automáticamente, y con él se actualizan sidebar, favoritos y buscador.

### Archivos clave

| Archivo | Rol |
|---------|-----|
| `index.html` | Hub principal (hero + tarjetas de módulos) |
| `pages/*/index.html` | Hub de cada módulo (lecciones esenciales) |
| `pages/*/<leccion>.html` | Lecciones esenciales (breadcrumb y paginación) |
| `pages/lecciones/<leccion>.html` | Lecciones adicionales del curso |
| `pages/lecciones/index.html` | Índice completo (48 lecciones agrupadas por módulo) |
| `assets/css/styles.css` | Todos los estilos (tokens, layout, responsive, componentes) |
| `assets/js/main.js` | Lógica global (quizzes, demos, buscador, temas, router) |

Consulta `docs/ARCHITECTURE.md` para la documentación completa de la arquitectura.

---

## Derechos de autor

> **© 2026 Apaza-Victor · CSS Master Guide.** Todos los derechos reservados.

La Guía Completa de CSS3 es un proyecto educativo abierto: puedes estudiarlo, usarlo y modificarlo libremente para aprender o enseñar. No se permite su reventa ni su distribución como producto propio sin atribución.

---

## Licencia

Proyecto abierto. Puedes usarlo y modificarlo libremente.
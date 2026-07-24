# CSS Master Guide - Guia Completa de CSS3

> Guia educativa interactiva de CSS3 desde nivel basico hasta experto.

[**Ver la guia en linea**](https://tu-usuario.github.io/css-master-guide/)

## Caracteristicas

- **29 secciones tematicas** que cubren CSS desde basico hasta avanzado
- **26 demos interactivos** en vivo
- **7 quizzes** de autoevaluacion con feedback inmediato
- **63 recursos web** organizados en 9 categorias con buscador
- **Modo oscuro/claro** con persistencia en localStorage
- **6 colores de acento** intercambiables en tiempo real
- **Sidebar TOC** con favoritos, filtro por nivel y progreso
- **Buscador interno** que indexa propiedades CSS y palabras clave
- **100% responsive** - funciona en pantallas de 320px a 4K

## Contenido

| Seccion | Tema | Nivel |
|---------|------|-------|
| 01 | Que es CSS? (Historia, herencia) | Basico |
| 02 | Sintaxis CSS (Shorthand, at-rules) | Basico |
| 03 | Selectores CSS (Especificidad, juego interactivo) | Basico |
| 04 | Colores (Picker, gradient builder, conversor) | Basico |
| 05 | Tipografia (Tester en vivo, Google Fonts) | Basico |
| 06 | Modelo de Caja (Slider interactivo) | Basico |
| 07 | Propiedad Display (Demo toggle) | Basico |
| 08 | Posicionamiento (Z-index, overflow) | Medio |
| 09 | CSS Flexbox (Simulador en vivo) | Medio |
| 10 | CSS Grid Layout (Template-areas visual) | Medio |
| 11 | Transiciones (Timing functions animadas) | Medio |
| 12 | Transform CSS (Flip card 3D) | Medio |
| 13 | Animaciones (Live editor, pausa) | Medio |
| 14 | Custom Properties (Theme switcher) | Medio |
| 15 | Pseudo-clases (:is, :where, :has) | Medio |
| 16 | Diseno Responsive (Simulador viewport) | Medio |
| 17 | Filtros y Efectos (Lab con sliders) | Avanzado |
| 18 | calc/min/max/clamp (Demo fluida) | Avanzado |
| 19 | 10 Errores Comunes (Calculadora especificidad) | Medio |
| 20 | Formularios (accent-color, validacion) | Medio |
| 21 | CSS Counters (Anidados) | Medio |
| 22 | aspect-ratio (5 proporciones) | Medio |
| 23 | Logical Properties (Demo LTR/RTL) | Avanzado |
| 24 | Multi-column | Medio |
| 25 | CSS Shapes (Texto fluyente) | Avanzado |
| 26 | Scroll Animations | Avanzado |
| 27 | Print CSS (Vista previa factura) | Medio |
| 28 | Custom Scrollbars | Medio |
| 29 | Proyecto Final (Landing page completa) | Avanzado |
| -- | Recursos Web (63 enlaces, 9 categorias) | -- |

## Como usar

### Opcion 1: Archivo directo
Descarga `index.html` y abrenalo directamente en tu navegador.

### Opcion 2: GitHub Pages
La guia se publica automaticamente via GitHub Pages.

## Dependencias (CDN)

| Libreria | Uso |
|----------|-----|
| Bootstrap 5.3.3 | Grid y utilidades |
| Font Awesome 6.x | Iconos |
| Google Fonts | Poppins + JetBrains Mono |
| AOS 2.3.4 | Animaciones de scroll |
| Prism.js 1.29.0 | Syntax highlighting |

## Estructura del proyecto

```
css-master-guide/
├── index.html              # Pagina principal
├── css/
│   └── styles.css          # Estilos CSS (~815 lineas)
├── js/
│   └── main.js             # JavaScript (~1100 lineas)
├── docs/
│   └── ARCHITECTURE.md     # Documentacion tecnica
├── README.md
└── .gitignore
```

## Desarrollo

### Como extender

1. Agrega una nueva `<section>` en `index.html`
2. Registra la seccion en el array `SECTIONS` en `js/main.js`
3. Agrega el link en el navbar y drawer movil

### Archivos clave

- `index.html` — Estructura HTML (secciones, nav, sidebar, footer)
- `css/styles.css` — Todos los estilos (tokens, layout, responsive, componentes)
- `js/main.js` — Toda la logica interactiva (quizzes, demos, buscador, temas)

Consulta `docs/ARCHITECTURE.md` para documentacion completa de la arquitectura.

## Licencia

Proyecto abierto. Puedes usarlo y modificarlo libremente.

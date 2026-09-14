/* verify-content.mjs — verifica la estructura multi-página.
   Cada lección vive en su propia página dentro de pages/ y el hub
   (index.html) enlaza a los módulos. Comprueba que:
     1) index.html es el hub y enlaza a todos los módulos reales.
     2) cada lección de SECTIONS (assets/js/data/sections.js) existe en
        su página con su <section id="…"> íntegra y no vacía. */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const ROOT = resolve('.');
const GROUPS = {
  fundamentos: ['intro','sintaxis','selectores','colores','tipografia','reset','unidades','fontface','variablefonts','opentype','textwrap','listas','tablas','librerias'],
  maquetacion: ['boxmodel','display','position','headers','cajas','floats','flexbox','grid','subgrid','multicolumn','aspectratio','contain','responsive','imagenes','containerqueries','print'],
  'estilos-efectos': ['transiciones','transformaciones','animaciones','sombras','gradientes','background','filtros','masks','shapes','scrollanim','scrollsnap','variables','darkmode','pseudoclases','pseudoelementos','funciones','errores','layers','nesting','scope','arquitectura','cssproperty','logical','interaction','accesibilidad','formularios','counters','scrollbars','objectfit','viewtransitions','anchor','proyecto','coloresmodernos','modosfusion','compatibilidad','matematicas'],
  cheatsheets: ['cheat-flexgrid','cheat-unidades-color','cheat-animaciones','recetas'],
  glosario: ['glosario'],
  recursos: ['recursos'],
};

function getSec(html, id) {
  const m = html.match(new RegExp(`<section[^>]*?id="${id}"`));
  if (!m) return null;
  const s = m.index;
  const e = html.indexOf('</section>', s + m[0].length);
  if (e < 0) return null;
  return html.slice(s, e + '</section>'.length);
}

const sectionsJs = readFileSync(resolve(ROOT, 'assets/js/data/sections.js'), 'utf8');
const indexPage = readFileSync(resolve(ROOT, 'index.html'), 'utf8');
const diff = [];
let checked = 0;
const totalIds = new Set(Object.values(GROUPS).flat());

const re = /{id:'([^']+)',num:'[^']+',label:'[^']+',level:'[^']+',icon:'[^']+',page:'([^']*)',(?:hub:'[^']+',)?file:'([^']+)'/g;
const inMain = new Map();
let mm;
while ((mm = re.exec(sectionsJs)) !== null) inMain.set(mm[1], { page: mm[2], file: mm[3] });

// 1) Hub multi-página
if (!indexPage.includes('<section id="hero"')) diff.push('index.html: no es un hub (falta #hero)');
if (!indexPage.includes('id="modules-index"')) diff.push('index.html: falta la sección de módulos (#modules-index)');

// 2) Cada lección existe en su página con su sección íntegra
for (const [dir, ids] of Object.entries(GROUPS)) {
  for (const id of ids) {
    const entry = inMain.get(id);
    if (!entry) { diff.push(`${id}: no encontrada en SECTIONS de data/sections.js`); continue; }
    const pageFile = entry.page ? `pages/${entry.page}/${entry.file}` : `pages/${entry.file}`;
    let page;
    try {
      page = readFileSync(resolve(ROOT, pageFile), 'utf8');
    } catch {
      diff.push(`${id}: NO existe la página ${pageFile}`);
      continue;
    }
    const sec = getSec(page, id);
    checked++;
    if (!sec) { diff.push(`${id} (${pageFile}): sección NO está en su página`); continue; }
    const inner = sec.slice(sec.indexOf('>') + 1, sec.lastIndexOf('</section>')).replace(/\s+/g, ' ').trim();
    if (inner.length < 40) diff.push(`${id} (${pageFile}): sección vacía o casi vacía`);
  }
  // 3) Módulos con hub: pages/<dir>/index.html existe, tiene su sección
  //    #mod-<dir> y el hub raíz lo enlaza. Standalone (glosario, recursos)
  //    son páginas sueltas pages/<dir>.html enlazadas desde el hub raíz.
  const HUB_MODS = ['fundamentos', 'maquetacion', 'estilos-efectos', 'cheatsheets'];
  if (HUB_MODS.includes(dir)) {
    const hubPath = `pages/${dir}/index.html`;
    try {
      const hub = readFileSync(resolve(ROOT, hubPath), 'utf8');
      if (!getSec(hub, `mod-${dir}`)) diff.push(`${hubPath}: falta la sección de módulo (#mod-${dir})`);
      if (!indexPage.includes(hubPath)) diff.push(`index.html: no enlaza ${hubPath}`);
    } catch {
      diff.push(`${hubPath}: NO existe el hub del módulo`);
    }
  } else {
    const standalone = `pages/${dir}.html`;
    try {
      const p = readFileSync(resolve(ROOT, standalone), 'utf8');
      if (!ids.every(id => getSec(p, id))) diff.push(`${standalone}: falta alguna sección ${ids.join(', ')}`);
      if (!indexPage.includes(standalone)) diff.push(`index.html: no enlaza ${standalone}`);
    } catch {
      diff.push(`${standalone}: NO existe la página standalone`);
    }
  }
}

const setList = Array.from(totalIds).sort().join('|');
const inMainList = Array.from(inMain.keys()).sort().join('|');
if (setList !== inMainList) {
  diff.push(`SECTIONS no coincide con GROUPS (${totalIds.size} esperadas, ${inMain.size} en data/sections.js)`);
}

console.log(`✔ Lecciones verificadas en pages/: ${checked}`);
console.log(`✔ Total secciones registradas (data/sections.js): ${inMain.size}`);
if (!diff.length) {
  console.log(`✔ Todos los módulos, híbridos y lecciones son correctos y el hub enlaza todo.`);
} else {
  console.log(`✘ ${diff.length} problemas:`);
  diff.forEach(d => console.log('  ' + d));
  process.exit(1);
}
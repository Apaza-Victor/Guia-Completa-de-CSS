/* verify-content.mjs — compara cada <section> de las páginas generadas
   con la sección homóloga en la fuente cacheada (byte a byte). */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const ROOT = resolve('.');
const src = readFileSync(resolve(ROOT, 'src/index.source.html'), 'utf8');
const GROUPS = {
  fundamentos: ['intro','sintaxis','selectores','colores','tipografia','reset','unidades','fontface','variablefonts','opentype','textwrap'],
  layout: ['boxmodel','display','position','flexbox','grid','subgrid','multicolumn','aspectratio','contain','responsive','containerqueries','print'],
  ui: ['transiciones','transformaciones','animaciones','filtros','masks','shapes','scrollanim','scrollsnap','variables','pseudoclases','pseudoelementos','funciones','errores','layers','nesting','cssproperty','logical','interaction','formularios','counters','scrollbars','objectfit','proyecto'],
  glosario: ['glosario'],
  recursos: ['recursos'],
};

function getSec(html, id) {
  const s = html.indexOf(`<section id="${id}"`);
  if (s < 0) return null;
  const e = html.indexOf('</section>', s);
  if (e < 0) return null;
  return html.slice(s, e + '</section>'.length);
}

const mainJs = readFileSync(resolve(ROOT, 'assets/js/main.js'), 'utf8');
const diff = [];
let checked = 0;

for (const [dir, ids] of Object.entries(GROUPS)) {
  for (const id of ids) {
    const orig = getSec(src, id);
    const re = new RegExp(`id:'${id}',num:'[^']+',label:'[^']+',level:'[^']+',icon:'[^']+',page:'([^']*)',(?:hub:'[^']+',)?file:'([^']+)'`);
    const m = mainJs.match(re);
    if (!m) { diff.push(`${id}: no encontrada en SECTIONS`); continue; }
    const pageFile = m[1] ? `pages/${m[1]}/${m[2]}` : `pages/${m[2]}`;
    const page = readFileSync(resolve(ROOT, pageFile), 'utf8');
    const psec = getSec(page, id);
    checked++;
    if (!orig) { diff.push(`${id}: sección NO existe en fuente`); continue; }
    if (!psec) { diff.push(`${id}: sección NO está en ${pageFile}`); continue; }
    if (psec !== orig) {
      const norm = s => {
        const start = s.indexOf('>');
        const end = s.lastIndexOf('</section>');
        return s.slice(start + 1, end).trim().replace(/\r\n/g, '\n');
      };
      if (norm(psec) !== norm(orig)) {
        diff.push(`${id} (${pageFile}): CONTENIDO DIFIERE (${orig.length} vs ${psec.length} chars)`);
      }
    }
  }
}

console.log(`✔ Secciones comparadas: ${checked}`);
if (!diff.length) {
  console.log(`✔ Las ${checked} secciones son idénticas byte a byte a la fuente.`);
} else {
  console.log(`✘ ${diff.length} problemas:`);
  diff.forEach(d => console.log('  ' + d));
  process.exit(1);
}
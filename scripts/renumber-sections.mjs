/* renumber-sections.mjs — sincroniza el número mostrado en cada lección
   (div.section-num) con el num secuencial de assets/js/data/sections.js.
   Uso: primero ejecuta el build y sincroniza data/sections.js, después:
       node scripts/renumber-sections.mjs
   Luego vuelve a ejecutar el build para regenerar hubs e índice. */
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const ROOT = resolve('.');
const s = readFileSync(resolve(ROOT, 'assets/js/data/sections.js'), 'utf8');
const re = /\{id:'([^']+)',num:'([^']+)',label:'([^']+)',level:'[^']+',icon:'[^']+',page:'([^']*)',(?:hub:'[^']+',)?file:'([^']+)'/g;
let m;
let changed = 0;
while ((m = re.exec(s)) !== null) {
  const [, id, num, label, page, file] = m;
  const p = page ? resolve(ROOT, 'pages', page, file) : resolve(ROOT, 'pages', file);
  let html;
  try {
    html = readFileSync(p, 'utf8');
  } catch {
    console.log(`aviso: ${id} (${file}) no se pudo leer`);
    continue;
  }
  const nhtml = html.replace(/(<div class="section-num">)\d+( ·)/, `$1${num}$2`);
  if (nhtml !== html) {
    writeFileSync(p, nhtml);
    changed++;
  } else {
    console.log(`aviso: ${id} (${file}) sin section-num`);
  }
}
console.log(`Renumeradas: ${changed}`);
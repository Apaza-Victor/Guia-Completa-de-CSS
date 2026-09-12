/* validate-links.mjs — comprueba que todos los enlaces relativos
   (href/src) de los HTML generados resuelven a archivos existentes. */
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';

const ROOT = process.argv[2] || resolve('.');
const visited = new Set();
const files = [];
function walk(dir) {
  for (const entry of readdirSync(dir)) {
    const p = join(dir, entry);
    if (entry === 'scripts' || entry === 'src') continue;
    if (statSync(p).isDirectory()) walk(p);
    else if (entry.endsWith('.html')) files.push(p);
  }
}
walk(ROOT);

const attrRe = /(?:href|src)="([^"]+)"/g;
const skip = /^(https?:|mailto:|tel:|data:|about:|javascript:|#)/;
let issues = [];
let total = 0;

for (const file of files) {
  let html = readFileSync(file, 'utf8');
  // Ignorar bloques de código: no contienen enlaces reales, solo ejemplos.
  html = html.replace(/<(pre|code)[^>]*>[\s\S]*?<\/\1>/g, '');
  let m;
  while ((m = attrRe.exec(html)) !== null) {
    const raw = m[1];
    if (skip.test(raw)) continue;
    if (raw.startsWith('#') && raw.length > 1) {
      // ancla intra-página: buscar id en el mismo archivo
      const id = raw.slice(1);
      if (!html.includes(`id="${id}"`)) issues.push(`${file} → ancla rota "#${id}"`);
      continue;
    }
    total++;
    const target = resolve(dirname(file), raw);
    if (!existsSync(target)) issues.push(`${file} → no existe: ${raw} (${target})`);
  }
}

console.log(`✔ Enlaces locales revisados: ${total}`);
if (!issues.length) {
  console.log('✔ ¡Todos los enlaces resuelven correctamente!');
  process.exit(0);
}
console.log(`✘ ${issues.length} problemas:`);
issues.forEach(i => console.log('  ' + i));
process.exit(1);
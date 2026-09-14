/* ══════════════════════════════════════
   CSS MASTER GUIDE · THEME · THEME (claro/oscuro del sistema)
   Generado por split-js.cjs a partir del main.js original (no editar a mano).
══════════════════════════════════════ */
function getSystemTheme() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}
function initTheme() {
  const t = localStorage.getItem('cmg-theme') || getSystemTheme();
  applyTheme(t, false);
}
function applyTheme(t, notify = true) {
  document.documentElement.setAttribute('data-theme', t);
  document.getElementById('theme-icon').className = t === 'dark' ? 'fa fa-sun' : 'fa fa-moon';
  localStorage.setItem('cmg-theme', t);
  if (notify) showToast(t === 'dark' ? '🌙 Modo oscuro activado' : '☀️ Modo claro activado', 'success');
}
document.getElementById('theme-toggle').addEventListener('click', () => {
  const cur = document.documentElement.getAttribute('data-theme');
  applyTheme(cur === 'dark' ? 'light' : 'dark');
});
// Auto-detect system theme changes
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
  if (!localStorage.getItem('cmg-theme')) {
    applyTheme(e.matches ? 'dark' : 'light', false);
  }
});
// ── PARTICLES ────────────────────────────
function setThemeColor(primary, alt) {
  document.documentElement.style.setProperty('--accent', primary);
  document.documentElement.style.setProperty('--accent-alt', alt);
  showToast(`Acento cambiado → ${primary}`, 'success');
}
document.querySelectorAll('.var-swatch').forEach(sw => {
  sw.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); sw.click(); } });
});
// ── RESPONSIVE SIMULATOR ─────────────────

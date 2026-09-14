/* ══════════════════════════════════════
   CSS MASTER GUIDE · CORE · CORE (utilidades globales)
   Generado por split-js.cjs a partir del main.js original (no editar a mano).
══════════════════════════════════════ */
function sectionHref(s) {
  const base = (document.body && document.body.dataset.depth) || '';
  return base + 'pages/' + (s.page ? s.page + '/' : '') + s.file;
}
function moduleHubHref(s) {
  const base = (document.body && document.body.dataset.depth) || '';
  return s.page ? base + 'pages/' + s.page + '/index.html' : base + 'pages/' + s.file;
}
// ── QUIZ DATA ──────────────────────────────
// ── INIT ──────────────────────────────────
function lazyHighlightCode() {
  if (!window.Prism) return;
  const blocks = Array.from(document.querySelectorAll('pre code[class*="language-"]'));
  if (blocks.length === 0) return;
  if (blocks.length <= 100 || !('IntersectionObserver' in window)) {
    try { Prism.highlightAll(); } catch (e) { /* CDN caído: se usa el color base */ }
    return;
  }
  const pending = new Set(blocks);
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      io.unobserve(en.target);
      pending.delete(en.target);
      try { Prism.highlightElement(en.target); } catch (e) { /* silencio */ }
    });
  }, { rootMargin: '600px 0px' });
  blocks.forEach(b => io.observe(b));
  if ('requestIdleCallback' in window) {
    requestIdleCallback(chunkRemaining, { timeout: 6000 });
  } else {
    setTimeout(chunkRemaining, 2500);
  }
  function chunkRemaining() {
    if (pending.size === 0) return;
    let budget = 12;
    pending.forEach(b => {
      if (budget <= 0) return;
      budget--;
      pending.delete(b);
      try { Prism.highlightElement(b); } catch (e) { /* silencio */ }
    });
    if (pending.size > 0) {
      if ('requestIdleCallback' in window) requestIdleCallback(chunkRemaining, { timeout: 3000 });
      else setTimeout(chunkRemaining, 120);
    }
  }
}
// ── THEME ────────────────────────────────
function switchTab(btn, panelId) {
  const section = btn.closest('.content-section') || document.body;
  section.querySelectorAll('.tab-btn').forEach(b => { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); });
  section.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  btn.classList.add('active'); btn.setAttribute('aria-selected', 'true');
  const panel = document.getElementById(panelId);
  if (panel) panel.classList.add('active');
}
// ── ACCORDION ────────────────────────────
function toggleAcc(header) {
  const body = header.nextElementSibling;
  const isOpen = header.classList.contains('open');
  // Close all open in same section
  const section = header.closest('.content-section');
  if (section) {
    section.querySelectorAll('.acc-header.open').forEach(h => {
      h.classList.remove('open');
      h.nextElementSibling.classList.remove('open');
    });
  }
  if (!isOpen) { header.classList.add('open'); body.classList.add('open'); }
}
// ── QUIZ COLLAPSE TOGGLE ──────────────────
function toggleQuiz(header) {
  const box = header.closest('.quiz-box');
  if (box) box.classList.toggle('open');
}
// ── COPY CODE ────────────────────────────
function copyCode(btn) {
  const code = btn.closest('.code-wrap').querySelector('code');
  navigator.clipboard.writeText(code.textContent).then(() => {
    btn.innerHTML = '<i class="fa fa-check"></i> ¡Copiado!';
    btn.style.color = '#10b981';
    setTimeout(() => { btn.innerHTML = '<i class="fa fa-copy"></i> Copiar'; btn.style.color = ''; }, 2000);
  }).catch(() => showToast('No se pudo copiar al portapapeles', 'warning'));
}
// ── TOAST (inyección única de keyframes) ──
const _toastStyle = document.createElement('style');
_toastStyle.textContent = '@keyframes toastIn{from{opacity:0;transform:translateX(-20px)}to{opacity:1;transform:translateX(0)}}@keyframes toastOut{to{opacity:0;transform:translateX(-20px)}}';
document.head.appendChild(_toastStyle);
function showToast(msg, type = 'info') {
  const icons = { success: 'fa-check-circle', warning: 'fa-triangle-exclamation', info: 'fa-circle-info', error: 'fa-circle-xmark' };
  const colors = { success: '#10b981', warning: '#f59e0b', info: '#06b6d4', error: '#ef4444' };
  const c = colors[type] || colors.info;
  const t = document.createElement('div');
  t.setAttribute('role', 'alert');
  t.style.cssText = `background:var(--bg-2);border:1px solid ${c};border-left:4px solid ${c};border-radius:var(--radius-sm);padding:.7rem 1rem;display:flex;align-items:center;gap:.6rem;font-size:.82rem;color:var(--text);box-shadow:var(--shadow);animation:toastIn .3s ease;`;
  t.innerHTML = `<i class="fa ${icons[type] || icons.info}" style="color:${c};flex-shrink:0;"></i>${msg}`;
  document.getElementById('toast-wrap').appendChild(t);
  setTimeout(() => { t.style.animation = 'toastOut .3s ease forwards'; setTimeout(() => t.remove(), 300); }, 3000);
}
// ── COLOR PICKER ─────────────────────────
function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h, s, l = (max + min) / 2;
  if (max === min) { h = s = 0; }
  else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      case b: h = ((r - g) / d + 4) / 6; break;
    }
  }
  return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)];
}
function showColor(hex) {
  document.getElementById('color-picker').value = hex;
  document.getElementById('color-picker').dispatchEvent(new Event('input'));
  showToast(`Color ${hex} seleccionado`, 'info');
}
document.querySelectorAll('.color-swatch').forEach(sw => {
  sw.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); sw.click(); } });
});
// ── BOX MODEL SLIDERS ────────────────────
function copyEditorCode(id) {
  const code = document.getElementById(`${id}-code`);
  if (!code) return;
  navigator.clipboard.writeText(code.value).then(() => showToast('✅ Código copiado al portapapeles', 'success'));
}
// Auto-run on input with debounce
document.querySelectorAll('.le-textarea').forEach(ta => {
  let timer;
  ta.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(() => { const id = ta.id.replace('-code', ''); runEditor(id); }, 700);
  });
});
// ── VARIABLES THEME SWITCHER ─────────────
const pdfBtn = document.getElementById('pdf-btn');
if (pdfBtn) pdfBtn.addEventListener('click', e => {
  e.preventDefault();
  new bootstrap.Modal(document.getElementById('pdfModal')).show();
});
// ── QUIZ ENGINE ──────────────────────────
function copyGradCode(){
  const t = document.getElementById('grad-code')?.textContent;
  if(t) navigator.clipboard.writeText(t).then(()=>showToast('Gradiente copiado ✓','success'));
}
// ── COLOR CONVERTER ───────────────────────
function copyTypeTester(){
  const t=document.getElementById('tt-code')?.textContent;
  if(t) navigator.clipboard.writeText(t).then(()=>showToast('CSS copiado ✓','success'));
}
// ── TIMING BAR DEMO ──────────────────────
function copyFilterCode(){
  const t=document.getElementById('filter-code-out')?.textContent;
  if(t) navigator.clipboard.writeText(t).then(()=>showToast('Filtro CSS copiado ✓','success'));
}
// ── PROJECT CHECKLIST ────────────────────
function copyUnitCode(){
  const t=document.getElementById('unit-code-out')?.textContent;
  if(t) navigator.clipboard.writeText(t).then(()=>showToast('Unidades copiadas ✓','success'));
}
// ── OBJECT-FIT DEMO ──────────────────────

/* ══════════════════════════════════════
   CSS MASTER GUIDE · MAIN · INIT Y ORQUESTACIÓN
   Generado por split-js.cjs a partir del main.js original (no editar a mano).
══════════════════════════════════════ */
/* ══════════════════════════════════════
   CSS MASTER GUIDE · JavaScript v2.0
══════════════════════════════════════ */
// ── SEARCH INDEX ──────────────────────────
// ── ROUTER ──────────────────────────────────
// Cada sección vive en su propia página (pages/<módulo>/<lección>).
// data-depth en <body> indica el prefijo hacia la raíz del sitio
// ('' en index.html, '../../' dentro de pages/).
document.addEventListener('DOMContentLoaded', () => {
  if (window.AOS) AOS.init({duration:550, once:true, offset:50});
  initTheme();
  buildTOC();
  initSearch();
  initActiveNav();
  initParticles();
  animateStats();
  updateFlex();
  updateGrid();
  initQuizzes();
  restoreDoneState();
  // Auto-run live editors
  setTimeout(() => {
    runEditor('le1');
    runEditor('le-anim');
    runEditor('le-proj');
  }, 400);
  const footerYear = document.getElementById('footer-year');
  if (footerYear) footerYear.textContent = new Date().getFullYear();
  const ppYear = document.getElementById('pp-year');
  if (ppYear) ppYear.textContent = new Date().getFullYear();
  lazyHighlightCode();
});
function initParticles() {
  const c = document.getElementById('particles-container');
  if (!c) return;
  const colors = ['#3b82f6','#60a5fa','#06b6d4','#10b981','#f59e0b'];
  for (let i = 0; i < 16; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const sz = Math.random() * 8 + 4;
    p.style.cssText = `width:${sz}px;height:${sz}px;left:${Math.random()*100}%;animation-duration:${Math.random()*14+8}s;animation-delay:${Math.random()*10}s;background:${colors[i % colors.length]};`;
    c.appendChild(p);
  }
}
// ── ANIMATED STATS ───────────────────────
function animateStats() {
  const heroStats = document.querySelector('.hero-stats');
  if (!heroStats) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.querySelectorAll('.stat-num[data-target]').forEach(el => {
        const target = +el.dataset.target;
        const suffix = el.querySelector('span')?.textContent || '';
        let cur = 0;
        const step = Math.max(1, Math.floor(target / 30));
        const t = setInterval(() => {
          cur = Math.min(cur + step, target);
          el.innerHTML = cur + '<span>' + suffix + '</span>';
          if (cur >= target) clearInterval(t);
        }, 30);
      });
      obs.unobserve(e.target);
    });
  }, { threshold: 0.5 });
  obs.observe(heroStats);
}
// ── TOC BUILDER ──────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  renderResources();
  const rs = document.getElementById('res-search');
  if (rs) {
    let rt;
    rs.addEventListener('input', () => {
      clearTimeout(rt);
      rt = setTimeout(() => renderResources(currentResFilter, rs.value), 250);
    });
  }
  // Update total count badge
  const tc = document.getElementById('res-total-count');
  if (tc) tc.textContent = RESOURCES.length + '+';
});
// ── GLOSARIO CSS ──────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  renderGlossary();
  const gs = document.getElementById('gloss-search');
  if (gs) {
    let gt;
    gs.addEventListener('input', () => {
      clearTimeout(gt);
      gt = setTimeout(() => renderGlossary('all', gs.value), 120);
    });
  }
});
// ── VARIABLES QUIZ DATA ──────────────────
// ── SELECTOR GAME ─────────────────────────
document.addEventListener('DOMContentLoaded', ()=>{ initSelGame(); calcSpec(); });
// ── GRADIENT BUILDER ─────────────────────
document.addEventListener('DOMContentLoaded',()=>{
  const si=document.getElementById('spec-input');
  if(si) si.addEventListener('input',calcSpec);
  updateTypeTester();
  updateGrad();
  // Init conv-hex default
  const ch=document.getElementById('conv-hex');
  if(ch){ ch.value='#3b82f6'; convertColor('hex','#3b82f6'); }
});
// ── GRID QUIZ ────────────────────────────
// ── DISPLAY TOGGLE DEMOS ─────────────────
document.addEventListener('DOMContentLoaded',()=>{
  initChecklist();
  updateFilters();
  // init Grid quiz
  if(QUIZZES.grid) renderQuiz('grid');
  // init new section quizzes
  ['unidades','scrollsnap','nesting','coloresmodernos','modosfusion','compatibilidad','matematicas'].forEach(id=>{ if(QUIZZES[id]) renderQuiz(id); });
  // init interactive demos for new sections
  updateUnits();
  initObjectFitDemo();
});

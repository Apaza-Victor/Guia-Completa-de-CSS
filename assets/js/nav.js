/* ══════════════════════════════════════
   CSS MASTER GUIDE · NAV · NAVIGATION & ESTADO
   Generado por split-js.cjs a partir del main.js original (no editar a mano).
══════════════════════════════════════ */
function buildTOC() {
  const nav = document.getElementById('toc-nav');
  if (!nav) return;
  const favs = JSON.parse(localStorage.getItem('cmg-favs') || '[]');
  const done = JSON.parse(localStorage.getItem('cmg-done') || '[]');
  const lvlMap = { basic: 'lvl-basic', mid: 'lvl-mid', adv: 'lvl-adv' };
  const lvlText = { basic: 'B', mid: 'M', adv: 'A' };
  SECTIONS.forEach(s => {
    const a = document.createElement('a');
    a.href = sectionHref(s);
    a.className = 'toc-link' + (done.includes(s.id) ? ' done-section' : '');
    a.dataset.section = s.id;
    a.dataset.level = s.level;
    const isFav = favs.includes(s.id);
    a.innerHTML = `<span class="toc-num">${s.num}</span><span class="toc-level ${lvlMap[s.level]}">${lvlText[s.level]}</span><span style="flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${s.label}</span><i class="fa fa-star fav-star${isFav ? ' active' : ''}" title="Favorito" data-id="${s.id}"></i>`;
    a.addEventListener('click', () => { if (window.innerWidth <= 1100) closeSidebar(); });
    nav.appendChild(a);
  });
  // Fav stars
  document.querySelectorAll('.fav-star').forEach(star => {
    star.addEventListener('click', e => {
      e.preventDefault(); e.stopPropagation();
      const id = star.dataset.id;
      let f = JSON.parse(localStorage.getItem('cmg-favs') || '[]');
      if (f.includes(id)) { f = f.filter(x => x !== id); star.classList.remove('active'); showToast('Favorito eliminado', 'warning'); }
      else { f.push(id); star.classList.add('active'); showToast('⭐ Guardado en favoritos', 'success'); }
      localStorage.setItem('cmg-favs', JSON.stringify(f));
      refreshFavsPanel();
    });
  });
  refreshFavsPanel();
}
function refreshFavsPanel() {
  const panel = document.getElementById('sidebar-favs');
  if (!panel) return;
  const f = JSON.parse(localStorage.getItem('cmg-favs') || '[]');
  if (!f.length) { panel.className = 'sidebar-favs'; panel.innerHTML = ''; return; }
  panel.className = 'sidebar-favs has-favs';
  panel.innerHTML = f.map(id => {
    const s = SECTIONS.find(x => x.id === id);
    return s ? `<a href="${sectionHref(s)}" class="fav-chip"><i class="fa ${s.icon}"></i> ${s.label}</a>` : '';
  }).join('');
}
// ── LEVEL FILTER ─────────────────────────
function filterLevel(level, btn) {
  if (!btn) return;
  document.querySelectorAll('.sf-btn').forEach(b => { b.classList.remove('active'); b.setAttribute('aria-pressed', 'false'); });
  btn.classList.add('active'); btn.setAttribute('aria-pressed', 'true');
  document.querySelectorAll('.toc-link').forEach(a => {
    a.style.display = (level === 'all' || a.dataset.level === level) ? 'flex' : 'none';
  });
}
// ── MARK DONE ────────────────────────────
function markDone(id, btn) {
  const sec = SECTIONS.find(x => x.id === id);
  const hubHref = sec ? moduleHubHref(sec) : null;
  let done = JSON.parse(localStorage.getItem('cmg-done') || '[]');
  if (done.includes(id)) {
    done = done.filter(x => x !== id);
    btn.classList.remove('is-done');
    btn.innerHTML = '<i class="fa fa-check"></i> Completado';
    showToast('Sección desmarcada', 'warning');
  } else {
    done.push(id);
    btn.classList.add('is-done');
    btn.innerHTML = '<i class="fa fa-check-circle"></i> ¡Completado!';
    showToast('✅ ¡Sección completada!', 'success');
  }
  localStorage.setItem('cmg-done', JSON.stringify(done));
  document.querySelectorAll('.toc-link').forEach(a => {
    if (a.dataset.section === id) a.classList.toggle('done-section', done.includes(id));
  });
  document.querySelectorAll('.mobile-link').forEach(a => {
    if (hubHref && a.getAttribute('href') === hubHref) a.classList.toggle('done', done.includes(id));
  });
}
function restoreDoneState() {
  const done = JSON.parse(localStorage.getItem('cmg-done') || '[]');
  done.forEach(id => {
    const btn = document.querySelector(`[onclick="markDone('${id}',this)"]`);
    if (btn) { btn.classList.add('is-done'); btn.innerHTML = '<i class="fa fa-check-circle"></i> ¡Completado!'; }
    const sec = SECTIONS.find(x => x.id === id);
    if (sec) {
      const hubHref = moduleHubHref(sec);
      document.querySelectorAll('.mobile-link').forEach(a => { if (a.getAttribute('href') === hubHref) a.classList.add('done'); });
    }
  });
}
// ── PROGRESS BAR & BACK TO TOP ───────────
window.addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const pct = max > 0 ? Math.round(window.scrollY / max * 100) : 0;
  const bar = document.getElementById('progress-bar');
  bar.style.width = pct + '%';
  bar.setAttribute('aria-valuenow', pct);
  document.getElementById('back-top').classList.toggle('visible', window.scrollY > 400);
}, { passive: true });
document.getElementById('back-top').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
const mainNav = document.getElementById('main-nav');
const navScrollState = () => mainNav.classList.toggle('scrolled', window.scrollY > 8);
window.addEventListener('scroll', navScrollState, { passive: true });
navScrollState();
// ── ACTIVE NAV ───────────────────────────
function initActiveNav() {
  // Marca el enlace de la sección actual según la ruta de la página
  const seg = location.pathname.split('/').filter(Boolean);
  const file = seg.length ? seg[seg.length - 1] : 'index.html';
  const dir = seg.length > 1 ? seg[seg.length - 2] : '';
  let target = null;
  if (['fundamentos','maquetacion','estilos-efectos','cheatsheets'].includes(dir)) target = 'pages/' + dir + '/index.html';
  else if (file === 'glosario.html') target = 'pages/glosario.html';
  else if (file === 'recursos.html') target = 'pages/recursos.html';
  else target = 'index.html';
  const norm = h => h.split('/').filter(s => s && s !== '..' && s !== '.').join('/');
  const targetNorm = target ? norm(target) : null;
  if (targetNorm) {
    document.querySelectorAll('#desktop-nav a, .mobile-link').forEach(a => a.classList.toggle('active', norm(a.getAttribute('href') || '') === targetNorm));
  }
  // En el hub (varias secciones por página) sigue el scroll para destacar el enlace del módulo en vista
  if (document.querySelectorAll('.content-section').length < 2) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const id = e.target.id;
      const sec = SECTIONS.find(s => s.id === id);
      if (!sec) return;
      const dest = norm(sec.page ? `pages/${sec.page}/index.html` : `pages/${sec.file}`);
      document.querySelectorAll('#desktop-nav a').forEach(l => l.classList.toggle('active', norm(l.getAttribute('href') || '') === dest));
    });
  }, { rootMargin: '-15% 0px -75% 0px' });
  document.querySelectorAll('.content-section').forEach(s => obs.observe(s));
}
// ── MOBILE MENU (single unified toggle) ──
const navToggle = document.getElementById('nav-toggle');
const mobileMenu = document.getElementById('mobile-menu');
let lastFocusedElement = null;
navToggle.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.contains('open');
  if (isOpen) { closeSidebar(); }
  else {
    lastFocusedElement = document.activeElement;
    mobileMenu.classList.add('open');
    mobileMenu.setAttribute('aria-hidden', 'false');
    navToggle.setAttribute('aria-expanded', 'true');
    const firstLink = mobileMenu.querySelector('.mobile-drawer a, .mobile-drawer button');
    if (firstLink) firstLink.focus();
  }
});
document.getElementById('close-menu').addEventListener('click', closeSidebar);
document.getElementById('menu-overlay').addEventListener('click', closeSidebar);
document.querySelectorAll('.mobile-link').forEach(l => l.addEventListener('click', closeSidebar));
// Focus trap for drawer
mobileMenu.addEventListener('keydown', (e) => {
  if (e.key !== 'Tab') return;
  const focusable = mobileMenu.querySelectorAll('.mobile-drawer a, .mobile-drawer button');
  if (!focusable.length) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault(); last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault(); first.focus();
  }
});
// Escape closes drawer
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
    closeSidebar();
    if (lastFocusedElement) lastFocusedElement.focus();
  }
});
function closeSidebar() {
  mobileMenu.classList.remove('open');
  mobileMenu.setAttribute('aria-hidden', 'true');
  navToggle.setAttribute('aria-expanded', 'false');
  if (lastFocusedElement) { lastFocusedElement.focus(); lastFocusedElement = null; }
}
// ── FULL-TEXT SEARCH ─────────────────────

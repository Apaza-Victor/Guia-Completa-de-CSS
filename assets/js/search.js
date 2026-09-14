/* ══════════════════════════════════════
   CSS MASTER GUIDE · SEARCH · BÚSQUEDA
   Generado por split-js.cjs a partir del main.js original (no editar a mano).
══════════════════════════════════════ */
function initSearch() {
  const input = document.getElementById('search-input');
  const results = document.getElementById('search-results');
  let activeIdx = -1;
  function updateActive() {
    const items = results.querySelectorAll('.search-item');
    items.forEach((el, i) => el.classList.toggle('active', i === activeIdx));
    if (activeIdx >= 0 && items[activeIdx]) items[activeIdx].scrollIntoView({ block: 'nearest' });
  }
  input.addEventListener('input', () => {
    const q = input.value.toLowerCase().trim();
    results.innerHTML = '';
    results.style.display = 'none';
    input.setAttribute('aria-expanded', 'false');
    activeIdx = -1;
    if (!q) return;
    const hits = SECTIONS.filter(s =>
      s.label.toLowerCase().includes(q) ||
      s.id.includes(q) ||
      s.keywords.some(k => k.includes(q))
    );
    if (!hits.length) {
      results.innerHTML = `<div class="search-empty">Sin resultados para "${q}"</div>`;
      results.style.display = 'block';
      return;
    }
    hits.forEach(s => {
      const kw = s.keywords.filter(k => k.includes(q)).slice(0, 2).join(', ');
      const a = document.createElement('a');
      a.className = 'search-item';
      a.href = sectionHref(s);
      a.innerHTML = `<i class="fa ${s.icon}" style="margin-right:.5rem;color:var(--accent);font-size:.78rem;"></i><strong>${s.num} · ${s.label}</strong>${kw ? `<small>${kw}</small>` : ''}`;
      a.addEventListener('click', () => { results.style.display = 'none'; input.value = ''; input.setAttribute('aria-expanded', 'false'); activeIdx = -1; });
      results.appendChild(a);
    });
    results.style.display = 'block';
    input.setAttribute('aria-expanded', 'true');
  });
  input.addEventListener('keydown', e => {
    const items = results.querySelectorAll('.search-item');
    if (e.key === 'Escape') { results.style.display = 'none'; input.value = ''; input.setAttribute('aria-expanded', 'false'); activeIdx = -1; return; }
    if (!items.length) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); activeIdx = Math.min(activeIdx + 1, items.length - 1); updateActive(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); activeIdx = Math.max(activeIdx - 1, 0); updateActive(); }
    else if (e.key === 'Enter' && activeIdx >= 0) { e.preventDefault(); items[activeIdx].click(); input.blur(); }
  });
  document.addEventListener('click', e => {
    if (!e.target.closest('.search-wrap')) { results.style.display = 'none'; input.setAttribute('aria-expanded', 'false'); activeIdx = -1; }
  });
}
// ── TABS ─────────────────────────────────

/* ══════════════════════════════════════
   CSS MASTER GUIDE · RENDER · RENDER (recursos, glosario, checklist, selector-game)
   Generado por split-js.cjs a partir del main.js original (no editar a mano).
══════════════════════════════════════ */
let currentResFilter = 'all';
let openCats = new Set();
function toggleResCat(cat) {
  if (openCats.has(cat)) openCats.delete(cat);
  else openCats.add(cat);
  const block = document.querySelector(`.res-category-block[data-cat="${cat}"]`);
  if (block) block.classList.toggle('open');
}
function renderResources(filter = 'all', query = '') {
  const container = document.getElementById('res-content');
  if (!container) return;
  const q = query.toLowerCase().trim();
  let items = RESOURCES.filter(r => {
    const matchCat  = filter === 'all' || r.cat === filter;
    const matchQ    = !q || r.name.toLowerCase().includes(q) || r.desc.toLowerCase().includes(q) || r.tag.toLowerCase().includes(q) || r.cat.includes(q);
    return matchCat && matchQ;
  });
  if (!items.length) {
    container.innerHTML = `<div class="res-no-results"><i class="fa fa-search-minus"></i>Sin resultados para "${query || filter}". Prueba otra búsqueda.</div>`;
    return;
  }
  // Group by category preserving order
  const order = ['doc','es','cheatsheet','tool','generator','assets','playground','game','community','framework'];
  const grouped = {};
  order.forEach(c => { grouped[c] = []; });
  items.forEach(r => { if (grouped[r.cat]) grouped[r.cat].push(r); });
  // Auto-expand categories that match an active search query
  if (q) { order.forEach(c => { if (grouped[c].length) openCats.add(c); }); }
  let html = '';
  order.forEach(cat => {
    const group = grouped[cat];
    if (!group.length) return;
    const cfg = CAT_CONFIG[cat];
    const isOpen = openCats.has(cat);
    html += `
      <div class="res-category-block${isOpen?' open':''}" data-cat="${cat}">
        <div class="res-cat-header" onclick="toggleResCat('${cat}')">
          <div class="res-cat-icon" style="background:${cfg.color};"><i class="fa ${cfg.icon}"></i></div>
          <span class="res-cat-title">${cfg.label}</span>
          <span class="res-cat-count">${group.length}</span>
          <i class="fa fa-chevron-down res-cat-chevron"></i>
        </div>
        <div class="res-cat-body"><div class="res-cat-body-inner"><div class="res-grid">
          ${group.map(r => `
            <a href="${r.url}" target="_blank" rel="noopener noreferrer" class="res-card${r.highlight?' highlight':''}" aria-label="Ir a ${r.name}">
              <div class="res-card-top">
                <span class="res-card-name">${r.name}</span>
                <span class="res-card-badge badge-${r.badge}">${BADGE_LABEL[r.badge]||r.badge}</span>
              </div>
              <div class="res-card-desc">${r.desc}</div>
              <div class="res-card-footer">
                <span class="res-card-tag"><i class="fa fa-tag" style="font-size:.6rem;"></i>${r.tag}</span>
                <i class="fa fa-arrow-right res-card-arrow"></i>
              </div>
            </a>`).join('')}
        </div></div></div>
      </div>`;
  });
  container.innerHTML = html;
}
function filterRes(cat, btn) {
  currentResFilter = cat;
  document.querySelectorAll('.res-filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const q = document.getElementById('res-search')?.value || '';
  renderResources(cat, q);
}
// Resource search
function renderGlossary(filter = 'all', query = '') {
  const container = document.getElementById('gloss-groups');
  const alpha = document.getElementById('gloss-alpha');
  const noRes = document.getElementById('gloss-no-results');
  const total = document.getElementById('gloss-total');
  if (!container) return;
  if (total) total.textContent = GLOSSARY.length;
  const q = query.toLowerCase().trim();
  let items = GLOSSARY.filter(g =>
    (filter === 'all' || g.t[0].toUpperCase() === filter) &&
    (!q || g.t.toLowerCase().includes(q) || g.d.toLowerCase().includes(q))
  );
  if (noRes) noRes.hidden = items.length > 0;
  if (alpha) {
    const letters = [...new Set(GLOSSARY.map(g => g.t[0].toUpperCase()))].sort();
    alpha.innerHTML = letters.map(l =>
      `<button class="gloss-letter${filter === l ? ' active' : ''}" onclick="filterGloss('${l}',this)" aria-pressed="${filter === l}">${l}</button>`
    ).join('');
  }
  const byLetter = {};
  items.forEach(g => {
    const l = g.t[0].toUpperCase();
    (byLetter[l] = byLetter[l] || []).push(g);
  });
  container.innerHTML = Object.keys(byLetter).sort().map(l => `
    <div class="gloss-group" id="gloss-${l}">
      <div class="gloss-letter-head"><span>${l}</span></div>
      <div class="gloss-grid">
        ${byLetter[l].map(g => `
          <div class="gloss-card">
            <div class="gloss-card-top">
              <span class="gloss-term">${g.t}</span>
              <span class="gloss-cat" style="background:${GLOSS_CATS[g.c] || '#3b82f6'};">${g.c}</span>
            </div>
            <div class="gloss-def">${g.d}</div>
          </div>`).join('')}
      </div>
    </div>`).join('') || '';
}
function filterGloss(letter, btn) {
  document.querySelectorAll('.gloss-letter').forEach(b => {
    b.classList.remove('active');
    b.setAttribute('aria-pressed', 'false');
  });
  if (btn) btn.classList.add('active');
  renderGlossary(letter, document.getElementById('gloss-search')?.value || '');
}
let selIdx = 0;
function initSelGame(){
  const b = document.getElementById('sel-board');
  const a = document.getElementById('sel-answers');
  const f = document.getElementById('sel-feedback');
  if(!b) return;
  const ch = SEL_CHALLENGES[selIdx % SEL_CHALLENGES.length];
  b.innerHTML = ch.board;
  f.textContent = '';
  a.innerHTML = ch.opts.map((o,i)=>`<span class="sel-ans-chip" onclick="checkSel(${i},${ch.ans},'${ch.exp.replace(/'/g,"\'")}',this)">${o}</span>`).join('');
}
function checkSel(idx,ans,exp,el){
  const chips = document.querySelectorAll('.sel-ans-chip');
  chips.forEach(c=>c.style.pointerEvents='none');
  const fb = document.getElementById('sel-feedback');
  if(idx===ans){el.classList.add('ok');fb.innerHTML=`<span style="color:#10b981;"><i class="fa fa-check-circle"></i> ¡Correcto!</span> ${exp}`;}
  else{el.classList.add('bad');chips[ans].classList.add('ok');fb.innerHTML=`<span style="color:#ef4444;"><i class="fa fa-times-circle"></i> Incorrecto.</span> ${exp}`;}
}
function nextSelChallenge(){ selIdx++; initSelGame(); }
function initChecklist(){
  const container=document.getElementById('checklist-items');
  if(!container) return;
  const saved=JSON.parse(localStorage.getItem('cmg-checklist')||'[]');
  CHECKLIST_ITEMS.forEach((item,i)=>{
    const checked=saved.includes(i);
    const div=document.createElement('div');
    div.style.cssText='display:flex;align-items:flex-start;gap:.7rem;padding:.5rem .7rem;border-radius:var(--radius-sm);cursor:pointer;transition:background var(--transition);';
    div.innerHTML=`<div style="width:18px;height:18px;border-radius:4px;border:2px solid ${checked?'#10b981':'var(--border)'};background:${checked?'#10b981':'transparent'};display:flex;align-items:center;justify-content:center;flex-shrink:0;margin-top:1px;transition:all .2s;"><i class="fa fa-check" style="font-size:.6rem;color:#fff;opacity:${checked?1:0};"></i></div><span style="font-size:.82rem;color:${checked?'var(--text-strong)':'var(--text-muted)'};text-decoration:${checked?'none':'none'};line-height:1.4;">${item}</span>`;
    div.onclick=()=>toggleCheck(i,div);
    div.onmouseenter=()=>div.style.background='rgba(59,130,246,.06)';
    div.onmouseleave=()=>div.style.background='';
    container.appendChild(div);
  });
  updateChecklistBar();
}
function toggleCheck(idx,div){
  let saved=JSON.parse(localStorage.getItem('cmg-checklist')||'[]');
  if(saved.includes(idx)){
    saved=saved.filter(i=>i!==idx);
    div.querySelector('div').style.cssText+='border-color:var(--border);background:transparent;';
    div.querySelector('div i').style.opacity=0;
    div.querySelector('span').style.color='var(--text-muted)';
  } else {
    saved.push(idx);
    div.querySelector('div').style.cssText+='border-color:#10b981;background:#10b981;';
    div.querySelector('div i').style.opacity=1;
    div.querySelector('span').style.color='var(--text-strong)';
  }
  localStorage.setItem('cmg-checklist',JSON.stringify(saved));
  updateChecklistBar();
}
function updateChecklistBar(){
  const saved=JSON.parse(localStorage.getItem('cmg-checklist')||'[]');
  const pct=Math.round(saved.length/CHECKLIST_ITEMS.length*100);
  const bar=document.getElementById('checklist-bar');
  const score=document.getElementById('checklist-score');
  if(bar) bar.style.width=pct+'%';
  if(score) score.textContent=saved.length+'/'+CHECKLIST_ITEMS.length;
}
// ── UNITS DEMO ──────────────────────────

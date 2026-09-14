/* ══════════════════════════════════════
   CSS MASTER GUIDE · DEMOS · DEMOS INTERACTIVAS
   Generado por split-js.cjs a partir del main.js original (no editar a mano).
══════════════════════════════════════ */
const colorPicker = document.getElementById('color-picker');
if (colorPicker) colorPicker.addEventListener('input', function () {
  const hex = this.value;
  const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
  const [h, s, l] = rgbToHsl(r, g, b);
  document.getElementById('color-hex').textContent = hex;
  document.getElementById('color-rgb').textContent = `rgb(${r},${g},${b})`;
  document.getElementById('color-hsl').textContent = `hsl(${h}°,${s}%,${l}%)`;
  const prev = document.getElementById('color-preview');
  prev.style.background = hex;
  prev.style.boxShadow = `0 4px 20px ${hex}66`;
});
function updateBoxModel(input, type) {
  const v = input.value;
  if (type === 'pad') {
    document.getElementById('pad-val').textContent = v;
    document.getElementById('bm-box').style.padding = v + 'px';
  }
  if (type === 'brd') {
    document.getElementById('brd-val').textContent = v;
    document.getElementById('bm-box').style.border = `${v}px solid rgba(255,255,255,.4)`;
  }
  if (type === 'mrg') {
    document.getElementById('mrg-val').textContent = v;
    document.getElementById('bm-outer').style.padding = v + 'px';
    document.getElementById('bm-middle').style.padding = Math.max(0, v - 4) + 'px';
  }
}
// ── FLEXBOX SIMULATOR ────────────────────
function updateFlex() {
  const c = document.getElementById('flex-container');
  if (!c) return;
  const dir = document.getElementById('flex-dir').value;
  const jc  = document.getElementById('flex-jc').value;
  const ai  = document.getElementById('flex-ai').value;
  const fw  = document.getElementById('flex-fw').value;
  Object.assign(c.style, { flexDirection: dir, justifyContent: jc, alignItems: ai, flexWrap: fw, minHeight: dir.includes('column') ? '200px' : '120px' });
  const d = document.getElementById('flex-code-display');
  if (d) d.textContent = `.container {\n  display: flex;\n  flex-direction: ${dir};\n  justify-content: ${jc};\n  align-items: ${ai};\n  flex-wrap: ${fw};\n}`;
}
// ── GRID SIMULATOR ───────────────────────
function updateGrid() {
  const c = document.getElementById('grid-container');
  if (!c) return;
  const cols  = document.getElementById('grid-cols').value;
  const gap   = document.getElementById('grid-gap').value;
  const n     = +document.getElementById('grid-items').value;
  c.style.display = 'grid';
  c.style.gridTemplateColumns = cols;
  c.style.gap = gap;
  c.innerHTML = '';
  const colors = [
    '135deg,var(--accent),var(--accent-alt)',
    '135deg,#06b6d4,#3b82f6',
    '135deg,#10b981,#06b6d4',
    '135deg,#f59e0b,#ef4444',
    '135deg,#f43f5e,#60a5fa',
    '135deg,#60a5fa,#3b82f6'
  ];
  for (let i = 0; i < n; i++) {
    const d = document.createElement('div');
    d.className = 'grid-sim-item';
    d.style.background = `linear-gradient(${colors[i % colors.length]})`;
    d.textContent = i + 1;
    c.appendChild(d);
  }
  const cd = document.getElementById('grid-code-display');
  if (cd) cd.textContent = `.grid {\n  display: grid;\n  grid-template-columns: ${cols};\n  gap: ${gap};\n}`;
}
// ── LIVE EDITOR ──────────────────────────
function runEditor(id) {
  const code    = document.getElementById(`${id}-code`);
  const preview = document.getElementById(`${id}-preview`);
  if (!code || !preview) return;
  const doc = preview.contentDocument || preview.contentWindow.document;
  doc.open(); doc.write(code.value); doc.close();
}
function setViewport(w, label) {
  const sim = document.getElementById('viewport-sim');
  sim.style.width = typeof w === 'number' ? w + 'px' : w;
  document.getElementById('vp-label').textContent = label;
}
// ── PDF MODAL ────────────────────────────
function updateGrad(){
  const type = document.getElementById('grad-type')?.value || 'linear-gradient';
  const angle = document.getElementById('grad-angle')?.value || 135;
  const c1 = document.getElementById('grad-c1')?.value || '#3b82f6';
  const c2 = document.getElementById('grad-c2')?.value || '#06b6d4';
  const c3 = document.getElementById('grad-c3')?.value || '#60a5fa';
  const gav = document.getElementById('grad-angle-val'); if (gav) gav.textContent = angle + '°';
  let bg;
  if(type === 'radial-gradient') bg = `radial-gradient(circle, ${c1}, ${c2}, ${c3})`;
  else if(type === 'conic-gradient') bg = `conic-gradient(from ${angle}deg, ${c1}, ${c2}, ${c3})`;
  else bg = `linear-gradient(${angle}deg, ${c1}, ${c2}, ${c3})`;
  const prev = document.getElementById('grad-preview');
  const code = document.getElementById('grad-code');
  if(prev) prev.style.background = bg;
  if(code) code.textContent = 'background: ' + bg + ';';
}
function convertColor(from, val){
  try{
    let r,g,b;
    if(from==='hex'){
      const h=val.trim().replace('#','');
      if(h.length<6) return;
      r=parseInt(h.slice(0,2),16);g=parseInt(h.slice(2,4),16);b=parseInt(h.slice(4,6),16);
    } else if(from==='rgb'){
      const m=val.match(/\d+/g);if(!m||m.length<3) return;
      r=+m[0];g=+m[1];b=+m[2];
    } else if(from==='hsl'){
      const m=val.match(/[\d.]+/g);if(!m||m.length<3) return;
      const [h,s,l]=[+m[0],+m[1]/100,+m[2]/100];
      const c=(1-Math.abs(2*l-1))*s,x=c*(1-Math.abs((h/60)%2-1)),mm=l-c/2;
      let rr=0,gg=0,bb=0;
      if(h<60){rr=c;gg=x;}else if(h<120){rr=x;gg=c;}else if(h<180){gg=c;bb=x;}else if(h<240){gg=x;bb=c;}else if(h<300){rr=x;bb=c;}else{rr=c;bb=x;}
      r=Math.round((rr+mm)*255);g=Math.round((gg+mm)*255);b=Math.round((bb+mm)*255);
    }
    const hex='#'+[r,g,b].map(v=>v.toString(16).padStart(2,'0')).join('');
    const [h,s,l]=rgbToHsl(r,g,b);
    if(from!=='hex') document.getElementById('conv-hex').value=hex;
    if(from!=='rgb') document.getElementById('conv-rgb').value=`${r}, ${g}, ${b}`;
    if(from!=='hsl') document.getElementById('conv-hsl').value=`${h}, ${s}%, ${l}%`;
    const p=document.getElementById('conv-preview');if(p) p.style.background=hex;
  }catch(e){}
}
// ── TYPOGRAPHY TESTER ─────────────────────
function updateTypeTester(){
  const sz=document.getElementById('tt-size')?.value||32;
  const wt=document.getElementById('tt-weight')?.value||700;
  const sp=document.getElementById('tt-spacing')?.value||0;
  const lh=document.getElementById('tt-lh')?.value||13;
  const lhVal=(lh/10).toFixed(1);
  const tsv=document.getElementById('tt-size-val'); if(tsv) tsv.textContent=sz+'px';
  const twv=document.getElementById('tt-weight-val'); if(twv) twv.textContent=wt;
  const tspv=document.getElementById('tt-spacing-val'); if(tspv) tspv.textContent=sp+'px';
  const tlh=document.getElementById('tt-lh-val'); if(tlh) tlh.textContent=lhVal;
  const prev=document.getElementById('tt-preview');
  if(prev){prev.style.fontSize=sz+'px';prev.style.fontWeight=wt;prev.style.letterSpacing=sp+'px';prev.style.lineHeight=lhVal;}
  const code=document.getElementById('tt-code');
  if(code) code.textContent=`font-size: ${sz}px; font-weight: ${wt}; letter-spacing: ${sp}px; line-height: ${lhVal};`;
}
function animBar(wrap, timing){
  const bar=wrap.querySelector('div');
  bar.style.transition='none';
  bar.style.width='0%';
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
    bar.style.transition=`width 1.4s ${timing}`;
    bar.style.width='100%';
  }));
}
// ── SPECIFICITY CALCULATOR ────────────────
function calcSpec(){
  const input=document.getElementById('spec-input');
  if(!input) return;
  let sel=input.value.trim();
  let A=0,B=0,C=0,D=0;
  // Remove inline style indicator
  if(sel==='inline'){ A=1; }
  else {
    // Count IDs
    B=(sel.match(/#[a-zA-Z_-][a-zA-Z0-9_-]*/g)||[]).length;
    // Strip IDs and :not() content for further counting
    let stripped=sel.replace(/#[a-zA-Z_-][a-zA-Z0-9_-]*/g,'').replace(/:not\(([^)]*)\)/g,'$1');
    // Count classes, pseudo-classes (not ::), attributes
    const cls=(stripped.match(/\.[a-zA-Z_-][a-zA-Z0-9_-]*/g)||[]).length;
    const attr=(stripped.match(/\[[^\]]+\]/g)||[]).length;
    const pseudo=(stripped.match(/(?<!:):[a-zA-Z-]+(?!\()/g)||[]).length;
    C=cls+attr+pseudo;
    // Count elements and ::pseudo-elements
    const els=(stripped.match(/(?:^|\s+|[>+~])([a-zA-Z][a-zA-Z0-9-]*)/g)||[]).length;
    const pelems=(stripped.match(/::[a-zA-Z-]+/g)||[]).length;
    D=els+pelems;
  }
  const setEl=(id,v)=>{const e=document.getElementById(id);if(e)e.textContent=v;};
  setEl('spec-a',A);setEl('spec-b',B);setEl('spec-c',C);setEl('spec-d',D);
  setEl('spec-total','('+A+','+B+','+C+','+D+')');
  const total=A*1000+B*100+C*10+D;
  const verdict=document.getElementById('spec-verdict');
  if(verdict){
    const msg=total>=1000?'⚠️ Muy alta — equivale a estilo inline':total>=100?'🔴 Alta — evitar en proyectos grandes':total>=10?'🟡 Media — usar con moderación':'🟢 Baja — buena práctica';
    verdict.textContent=`Puntuación: ${total} → ${msg}`;
  }
}
function toggleDisplayNone(){
  const el=document.getElementById('toggle-demo-target');
  if(!el) return;
  el.style.display = el.style.display==='none' ? '' : 'none';
}
function toggleVisibility(){
  const el=document.getElementById('toggle-demo-target');
  if(!el) return;
  el.style.visibility = el.style.visibility==='hidden' ? '' : 'hidden';
}
function toggleOpacity(){
  const el=document.getElementById('toggle-demo-target');
  if(!el) return;
  el.style.opacity = el.style.opacity==='0' ? '1' : '0';
  el.style.transition='opacity .4s';
}
// ── ANIMATION PAUSE ──────────────────────
let animPaused = false;
function toggleAnimPause(){
  animPaused = !animPaused;
  const btn = document.getElementById('anim-pause-btn');
  if(animPaused){
    document.querySelectorAll('.anim-box').forEach(b=>b.style.animationPlayState='paused');
    if(btn){ btn.innerHTML='<i class="fa fa-play"></i> Reanudar animaciones'; btn.style.color='var(--accent)'; btn.style.borderColor='var(--accent)'; }
  } else {
    document.querySelectorAll('.anim-box').forEach(b=>b.style.animationPlayState='running');
    if(btn){ btn.innerHTML='<i class="fa fa-pause"></i> Pausar todas las animaciones'; btn.style.color=''; btn.style.borderColor=''; }
  }
}
// ── FILTER SLIDERS ───────────────────────
function updateFilters(){
  const demo = document.getElementById('filter-subject-demo');
  if (!demo) return;
  const blur   = document.getElementById('fs-blur')?.value || 0;
  const bright = document.getElementById('fs-brightness')?.value || 10;
  const cont   = document.getElementById('fs-contrast')?.value || 10;
  const gray   = document.getElementById('fs-grayscale')?.value || 0;
  const hue    = document.getElementById('fs-hue')?.value || 0;
  const sat    = document.getElementById('fs-saturate')?.value || 10;
  const bv=blur+'px', bri=(bright/10).toFixed(1), cv=(cont/10).toFixed(1), gv=gray+'%', hv=hue+'deg', sv=(sat/10).toFixed(1);
  document.getElementById('fv-blur').textContent=bv;
  document.getElementById('fv-brightness').textContent=bri;
  document.getElementById('fv-contrast').textContent=cv;
  document.getElementById('fv-grayscale').textContent=gv;
  document.getElementById('fv-hue').textContent=hv;
  document.getElementById('fv-saturate').textContent=sv;
  const f=`blur(${bv}) brightness(${bri}) contrast(${cv}) grayscale(${gv}) hue-rotate(${hv}) saturate(${sv})`;
  const subj=document.getElementById('filter-subject-demo');
  if(subj) subj.style.filter=f;
  const out=document.getElementById('filter-code-out');
  if(out) out.textContent=`filter: blur(${bv}) brightness(${bri}) contrast(${cv}) grayscale(${gv}) hue-rotate(${hv}) saturate(${sv});`;
}
function updateUnits(){
  const demos = document.getElementById('unit-demos');
  if (!demos) return;
  const rootSz=+document.getElementById('unit-root-size')?.value||16;
  const parentSz=+document.getElementById('unit-parent-size')?.value||16;
  document.getElementById('unit-root-val').textContent=rootSz;
  document.getElementById('unit-parent-val').textContent=parentSz;
  document.documentElement.style.setProperty('--unit-demo-root',rootSz+'px');
  const rootEm=rootSz/16;
  const parentEm=parentSz/16;
  const pxVal=16;
  const emVal=parentSz;
  const remVal=rootSz;
  const percentVal=Math.round((parentSz/parentSz)*100);
  const chVal=Math.round(rootSz*.5);
  const items=[
    {unit:'px',ref:'Absoluta (fija)',val:pxVal+'px',color:'var(--accent)'},
    {unit:'em',ref:'Relativa al padre ('+parentSz+'px)',val:emVal+'px',color:'#06b6d4'},
    {unit:'rem',ref:'Relativa al root ('+rootSz+'px)',val:remVal+'px',color:'#10b981'},
    {unit:'%',ref:'Porcentaje del padre',val:percentVal+'%',color:'#f59e0b'},
    {unit:'ch',ref:'Ancho de "0"',val:chVal+'px',color:'#f43f5e'},
  ];
  let codeLines=[];
  demos.innerHTML=items.map(it=>{
    const barW=Math.min(100,Math.max(8,it.val.replace(/[^0-9.]/g,'')/2.5));
    codeLines.push(`${it.unit} → ${it.val}`);
    return `<div style="display:flex;align-items:center;gap:.8rem;">
      <div style="min-width:40px;font-family:var(--font-mono);font-size:.78rem;font-weight:700;color:${it.color};">${it.unit}</div>
      <div style="flex:1;height:22px;background:var(--bg-card);border-radius:4px;overflow:hidden;position:relative;">
        <div style="height:100%;width:${barW}%;background:${it.color};border-radius:4px;transition:width .3s;"></div>
      </div>
      <div style="min-width:60px;font-family:var(--font-mono);font-size:.72rem;color:var(--text-muted);text-align:right;">${it.val}</div>
      <div style="min-width:140px;font-size:.68rem;color:var(--text-muted);">${it.ref}</div>
    </div>`;
  }).join('');
  const codeOut=document.getElementById('unit-code-out');
  if(codeOut) codeOut.textContent=codeLines.join(' · ');
}
let currentObjectFit='cover';
function setObjectFit(val){
  currentObjectFit=val;
  document.querySelectorAll('#objectfit-demo .of-box').forEach(b=>{
    b.style.objectFit=val;
  });
  document.querySelectorAll('#objectfit-demo .of-label').forEach(l=>{
    l.textContent=val;
    l.style.color=val===l.dataset.val?'var(--accent)':'var(--text-muted)';
  });
}
function initObjectFitDemo(){
  const container=document.getElementById('objectfit-demo');
  if(!container) return;
  const colors=['linear-gradient(135deg,#3b82f6,#60a5fa)','linear-gradient(135deg,#06b6d4,#3b82f6)','linear-gradient(135deg,#10b981,#06b6d4)','linear-gradient(135deg,#f59e0b,#ef4444)'];
  const ars=['1/1','4/3','16/9','3/4'];
  container.innerHTML=ars.map((ar,i)=>{
    const [w,h]=ar.split('/');
    const wPct=Math.round(parseInt(w)/Math.max(parseInt(w),parseInt(h))*100);
    return `<div style="text-align:center;flex:1;min-width:120px;">
      <div style="position:relative;width:100%;aspect-ratio:${ar};border-radius:var(--radius-sm);overflow:hidden;border:1px solid var(--border);">
        <div style="width:100%;height:100%;background:${colors[i]};object-fit:${currentObjectFit};" class="of-box"></div>
      </div>
      <div style="margin-top:.4rem;font-size:.72rem;color:var(--text-muted);">aspect-ratio: ${ar}</div>
      <div class="of-label" data-val="${currentObjectFit}" style="font-size:.72rem;font-weight:700;color:var(--accent);">${currentObjectFit}</div>
    </div>`;
  }).join('');
}
// ── NEW SECTION QUIZ DATA ──────────────────
// ── DOMContentLoaded additions ────────────

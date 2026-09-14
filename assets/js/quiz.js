/* ══════════════════════════════════════
   CSS MASTER GUIDE · QUIZ · QUIZZES (motor)
   Generado por split-js.cjs a partir del main.js original (no editar a mano).
══════════════════════════════════════ */
function initQuizzes() {
  Object.keys(QUIZZES).forEach(id => renderQuiz(id));
}
function renderQuiz(id) {
  const body = document.getElementById(`qbody-${id}`);
  if (!body) return;
  const qs = QUIZZES[id];
  const state = { current: 0, score: 0 };
  body._state = state;
  showQuestion(id, body, qs, state);
}
function showQuestion(id, body, qs, state) {
  const q   = qs[state.current];
  const tot = qs.length;
  const pct = Math.round((state.current / tot) * 100);
  body.innerHTML = `
    <div class="quiz-progress-bar"><div class="quiz-progress-fill" style="width:${pct}%"></div></div>
    <div class="quiz-q-num">Pregunta ${state.current + 1} de ${tot}</div>
    <div class="quiz-q">${q.q}</div>
    <div class="quiz-opts" role="radiogroup" aria-label="Opciones de respuesta">
      ${q.opts.map((o, i) => `
        <div class="quiz-opt" tabindex="${i===0?'0':'-1'}" role="radio" aria-checked="false"
          onclick="answerQuiz(${i},'${id}',this)"
          onkeydown="handleQuizKey(event,${i},'${id}')">
          <span class="opt-icon">${String.fromCharCode(65 + i)}</span>${o}
        </div>`).join('')}
    </div>
    <div class="quiz-feedback" id="qfb-${id}" aria-live="polite" role="status"></div>
    <div class="quiz-controls" id="qctrl-${id}" style="display:none;">
      <button class="quiz-btn" onclick="nextQuestion('${id}')">
        <i class="fa fa-chevron-right"></i> ${state.current + 1 < tot ? 'Siguiente' : 'Ver resultado'}
      </button>
    </div>`;
  body._state = state;
}
function handleQuizKey(e, idx, id) {
  const body = document.getElementById(`qbody-${id}`);
  const opts = body.querySelectorAll('.quiz-opt');
  if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
    e.preventDefault();
    const next = (idx + 1) % opts.length;
    opts[next].focus();
    opts[next].setAttribute('tabindex', '0');
    opts[idx].setAttribute('tabindex', '-1');
  } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
    e.preventDefault();
    const prev = (idx - 1 + opts.length) % opts.length;
    opts[prev].focus();
    opts[prev].setAttribute('tabindex', '0');
    opts[idx].setAttribute('tabindex', '-1');
  } else if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    answerQuiz(idx, id, opts[idx]);
  }
}
function answerQuiz(idx, id, el) {
  const body  = document.getElementById(`qbody-${id}`);
  const state = body._state;
  const qs    = QUIZZES[id];
  const q     = qs[state.current];
  // Already answered
  if (body.querySelector('.quiz-opt.correct') || body.querySelector('.quiz-opt.wrong')) return;
  const opts = body.querySelectorAll('.quiz-opt');
  opts.forEach((o, i) => {
    o.classList.add(i === q.ans ? 'correct' : (i === idx ? 'wrong' : 'locked'));
    if (i === idx || i === q.ans) o.setAttribute('aria-checked', 'true');
    o.setAttribute('tabindex', '-1');
  });
  const correct = idx === q.ans;
  if (correct) state.score++;
  const fb = document.getElementById(`qfb-${id}`);
  fb.className = `quiz-feedback show ${correct ? 'ok' : 'fail'}`;
  fb.innerHTML = `<i class="fa ${correct ? 'fa-check-circle' : 'fa-times-circle'}"></i> ${correct ? '¡Correcto! ' : 'Incorrecto. '}${q.exp}`;
  document.getElementById(`qctrl-${id}`).style.display = 'flex';
  updateScoreBadge(id, state.score, qs.length);
}
function nextQuestion(id) {
  const body  = document.getElementById(`qbody-${id}`);
  const state = body._state;
  const qs    = QUIZZES[id];
  state.current++;
  if (state.current >= qs.length) { showQuizResult(id, body, state, qs.length); }
  else { showQuestion(id, body, qs, state); }
}
function showQuizResult(id, body, state, total) {
  const pct = Math.round(state.score / total * 100);
  const msg = pct === 100 ? '¡Perfecto! 🏆' : pct >= 70 ? '¡Muy bien! 👏' : pct >= 50 ? 'Bien, sigue practicando.' : 'Repasa la sección e inténtalo de nuevo.';
  body.innerHTML = `<div class="quiz-result">
    <div class="quiz-progress-bar" style="margin-bottom:1rem;"><div class="quiz-progress-fill" style="width:${pct}%"></div></div>
    <div class="quiz-result-score">${state.score}/${total}</div>
    <div class="quiz-result-msg">${msg}</div>
    <div class="quiz-controls" style="justify-content:center;margin-top:1rem;">
      <button class="quiz-btn secondary" onclick="renderQuiz('${id}')"><i class="fa fa-rotate-left"></i> Reintentar</button>
    </div>
  </div>`;
}
function updateScoreBadge(id, score, total) {
  const badge = document.getElementById(`qscore-${id}`);
  if (badge) badge.textContent = `${score}/${total}`;
}
// ── RESOURCES DATA ────────────────────────
// ── RENDER RESOURCES ─────────────────────

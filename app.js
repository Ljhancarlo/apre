(() => {
  const DATA = window.CSS_DATA;
  const STATE_KEY = 'css_studio_progress_v1';
  let state = { xp: 0, streak: 0, doneChallenges: [], doneFlex: [] };

  try {
    const saved = JSON.parse(localStorage.getItem(STATE_KEY) || 'null');
    if (saved) state = { ...state, ...saved };
  } catch {}

  function saveState() {
    localStorage.setItem(STATE_KEY, JSON.stringify(state));
    document.getElementById('xp-display').textContent = `⭐ ${state.xp} XP`;
    document.getElementById('streak-display').textContent = `⚡ Racha: ${state.streak}`;
    document.getElementById('challenge-progress').textContent =
      `Retos completados: ${state.doneChallenges.length} / ${DATA.challenges.length}`;
  }

  function addXp(points) {
    state.xp += points;
    state.streak += 1;
    saveState();
  }
  function resetStreak() {
    state.streak = 0;
    saveState();
  }

  // ==================== NAVEGACIÓN ====================
  const navBtns = document.querySelectorAll('.nav-btn');
  function switchTab(tabName) {
    navBtns.forEach((b) => b.classList.toggle('active', b.dataset.tab === tabName));
    document.querySelectorAll('.tab-panel').forEach((p) => p.classList.toggle('active', p.id === `tab-${tabName}`));
  }
  navBtns.forEach((b) => b.addEventListener('click', () => switchTab(b.dataset.tab)));

  // ==================== SIMULADOR BOX MODEL ====================
  const rngMargin = document.getElementById('rng-margin');
  const rngBorder = document.getElementById('rng-border');
  const rngPadding = document.getElementById('rng-padding');
  const rngRadius = document.getElementById('rng-radius');
  const bmMargin = document.getElementById('bm-margin');
  const bmBox = document.getElementById('bm-box');

  function updateBoxModel() {
    const m = rngMargin.value;
    const b = rngBorder.value;
    const p = rngPadding.value;
    const r = rngRadius.value;
    document.getElementById('val-margin').textContent = `${m}px`;
    document.getElementById('val-border').textContent = `${b}px`;
    document.getElementById('val-padding').textContent = `${p}px`;
    document.getElementById('val-radius').textContent = `${r}px`;
    bmMargin.style.padding = `${m}px`;
    bmBox.style.borderWidth = `${b}px`;
    bmBox.style.padding = `${p}px`;
    bmBox.style.borderRadius = `${r}px`;
  }
  [rngMargin, rngBorder, rngPadding, rngRadius].forEach((el) => el.addEventListener('input', updateBoxModel));

  // ==================== 1. TEORÍA PRÁCTICA ====================
  const lessonsContainer = document.getElementById('lessons-container');
  let lessonFilter = 'TODOS';

  function renderLessons() {
    const list = lessonFilter === 'TODOS' ? DATA.lessons : DATA.lessons.filter((l) => l.level === lessonFilter);
    lessonsContainer.innerHTML = '';
    list.forEach((l) => {
      const card = document.createElement('article');
      card.className = 'lesson-card';
      card.innerHTML = `
        <div class="lesson-meta">
          <span class="level-tag">${l.level}</span>
          <button type="button" class="btn btn-sm btn-primary try-btn">Probar en Laboratorio →</button>
        </div>
        <h3>${l.title}</h3>
        <p>${l.summary}</p>
        <ul class="lesson-points">${l.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join('')}</ul>
        <pre class="code-box">${escapeHtml(l.code)}</pre>
      `;
      card.querySelector('.try-btn').addEventListener('click', () => openInLab(l.code, l.sampleHtml, `Práctica: ${l.title}`));
      lessonsContainer.appendChild(card);
    });
  }

  document.querySelectorAll('#lesson-level-filters .pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#lesson-level-filters .pill').forEach((x) => x.classList.remove('active'));
      btn.classList.add('active');
      lessonFilter = btn.dataset.level;
      renderLessons();
    });
  });

  // ==================== 2. LABORATORIO CSS Y RETOS ====================
  const editor = document.getElementById('css-editor');
  const preview = document.getElementById('css-preview');
  const labHtmlRef = document.getElementById('lab-html-ref');
  const challengesList = document.getElementById('challenges-list');
  const challengeFeedback = document.getElementById('challenge-feedback');
  let activeChallenge = DATA.challenges[0];
  let currentSampleHtml = DATA.challenges[0].html;

  function updatePreview() {
    preview.srcdoc = `<!doctype html><html lang="es"><head><meta charset="utf-8"><style>
      body{font-family:system-ui,sans-serif;padding:20px;margin:0;color:#0f172a}
      ${editor.value}
    </style></head><body>${currentSampleHtml}</body></html>`;
  }

  function renderChallengesBar() {
    challengesList.innerHTML = '';
    DATA.challenges.forEach((c) => {
      const done = state.doneChallenges.includes(c.id);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `challenge-chip ${activeChallenge?.id === c.id ? 'active' : ''} ${done ? 'done' : ''}`;
      btn.textContent = `${done ? '✔ ' : ''}${c.title.split(':')[0]}`;
      btn.addEventListener('click', () => selectChallenge(c));
      challengesList.appendChild(btn);
    });
  }

  function selectChallenge(c) {
    activeChallenge = c;
    currentSampleHtml = c.html;
    document.getElementById('challenge-title').textContent = c.title;
    document.getElementById('challenge-desc').textContent = c.desc;
    labHtmlRef.textContent = c.html;
    editor.value = c.starter;
    challengeFeedback.className = 'feedback-box hidden';
    updatePreview();
    renderChallengesBar();
  }

  function openInLab(cssCode, htmlSnippet, title) {
    activeChallenge = null;
    currentSampleHtml = htmlSnippet || '<div class="caja">Caja de ejemplo CSS3</div>';
    document.getElementById('challenge-title').textContent = title || 'Modo Libre CSS';
    document.getElementById('challenge-desc').textContent = 'Experimenta libremente con las propiedades CSS.';
    labHtmlRef.textContent = currentSampleHtml;
    editor.value = cssCode;
    challengeFeedback.className = 'feedback-box hidden';
    updatePreview();
    renderChallengesBar();
    switchTab('laboratorio');
  }

  editor.addEventListener('input', updatePreview);

  document.getElementById('btn-reset-code').addEventListener('click', () => {
    editor.value = activeChallenge ? activeChallenge.starter : '.caja { background: #3b82f6; color: white; padding: 16px; }';
    updatePreview();
  });

  document.getElementById('btn-copy-code').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(editor.value);
      showFeedback(challengeFeedback, 'info', 'Código CSS copiado al portapapeles.');
    } catch {
      showFeedback(challengeFeedback, 'info', 'Selecciona el texto y pulsa Ctrl+C.');
    }
  });

  document.getElementById('btn-hint').addEventListener('click', () => {
    if (!activeChallenge) return showFeedback(challengeFeedback, 'info', 'Elige un reto arriba para recibir pista.');
    showFeedback(challengeFeedback, 'info', `💡 Pista: ${activeChallenge.hint}`);
  });

  document.getElementById('btn-verify').addEventListener('click', () => {
    if (!activeChallenge) return showFeedback(challengeFeedback, 'info', 'Selecciona un reto arriba para verificarlo.');
    if (activeChallenge.check(editor.value)) {
      const first = !state.doneChallenges.includes(activeChallenge.id);
      if (first) {
        state.doneChallenges.push(activeChallenge.id);
        addXp(25);
      } else saveState();
      renderChallengesBar();
      showFeedback(challengeFeedback, 'ok', first ? '🎉 ¡Reto CSS superado! +25 XP.' : '✔ Reto ya completado.');
    } else {
      resetStreak();
      showFeedback(challengeFeedback, 'err', 'Aún falta alguna propiedad requerida. Revisa la descripción o pulsa "Pista".');
    }
  });

  // ==================== 3. DICCIONARIO BUSCADOR CSS ====================
  const dictSearch = document.getElementById('dict-search');
  const dictCats = document.getElementById('dict-category-filters');
  const dictResults = document.getElementById('dict-results');
  const dictCount = document.getElementById('dict-count');
  let activeCat = 'Todas';

  ['Todas', ...new Set(DATA.dictionary.map((d) => d.cat))].forEach((cat) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `pill ${cat === 'Todas' ? 'active' : ''}`;
    b.textContent = cat;
    b.addEventListener('click', () => {
      activeCat = cat;
      dictCats.querySelectorAll('.pill').forEach((x) => x.classList.remove('active'));
      b.classList.add('active');
      renderDictionary();
    });
    dictCats.appendChild(b);
  });

  function renderDictionary() {
    const q = dictSearch.value.trim().toLowerCase();
    const filtered = DATA.dictionary.filter((item) => {
      if (activeCat !== 'Todas' && item.cat !== activeCat) return false;
      if (!q) return true;
      return `${item.prop} ${item.cat} ${item.what} ${item.use} ${item.keywords}`.toLowerCase().includes(q);
    });
    dictCount.textContent = `${filtered.length} resultado${filtered.length === 1 ? '' : 's'}`;
    dictResults.innerHTML = '';

    if (!filtered.length) {
      dictResults.innerHTML = '<div class="feedback-box info">No se encontró esa propiedad. Prueba buscar: "centrar", "sombra", "borde", "flex", "grid" o "color".</div>';
      return;
    }

    filtered.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'dict-card';
      card.innerHTML = `
        <div class="dict-top">
          <span class="dict-tag">${escapeHtml(item.prop)}</span>
          <span class="dict-cat">${item.cat}</span>
        </div>
        <p><span class="dict-label">¿Qué es?</span> ${escapeHtml(item.what)}</p>
        <p><span class="dict-label">¿Para qué sirve?</span> ${escapeHtml(item.use)}</p>
        <pre class="code-box">${escapeHtml(item.example)}</pre>
        <div style="display:flex;justify-content:flex-end;margin-top:auto">
          <button type="button" class="btn btn-sm btn-outline try-dict">Probar en Laboratorio</button>
        </div>
      `;
      card.querySelector('.try-dict').addEventListener('click', () => {
        openInLab(item.example, '<div class="card hero nav menu grid badge box btn"><h1>Ejemplo CSS</h1><p>Prueba cambiando valores.</p><a href="#">Enlace</a></div>', `Propiedad: ${item.prop}`);
      });
      dictResults.appendChild(card);
    });
  }
  dictSearch.addEventListener('input', renderDictionary);

  // ==================== 4. JUEGOS CSS ====================
  document.querySelectorAll('#game-selector .pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#game-selector .pill').forEach((x) => x.classList.remove('active'));
      btn.classList.add('active');
      const g = btn.dataset.game;
      ['flex', 'quiz', 'guess'].forEach((id) => {
        document.getElementById(`game-${id}`).classList.toggle('hidden', id !== g);
      });
    });
  });

  // Juego 1: Misión Flexbox
  let flexIdx = 0;
  const selJustify = document.getElementById('sel-justify');
  const selAlign = document.getElementById('sel-align');
  const selDir = document.getElementById('sel-dir');
  const flexTargetLayer = document.getElementById('flex-target-layer');
  const flexPlayerLayer = document.getElementById('flex-player-layer');
  const flexLiveCss = document.getElementById('flex-live-css');
  const flexFeedback = document.getElementById('flex-feedback');

  function applyPlayerFlex() {
    flexPlayerLayer.style.justifyContent = selJustify.value;
    flexPlayerLayer.style.alignItems = selAlign.value;
    flexPlayerLayer.style.flexDirection = selDir.value;
    flexLiveCss.textContent = `.tablero {\n  display: flex;\n  flex-direction: ${selDir.value};\n  justify-content: ${selJustify.value};\n  align-items: ${selAlign.value};\n}`;
  }

  function renderFlexLevel() {
    const lvl = DATA.flexLevels[flexIdx % DATA.flexLevels.length];
    document.getElementById('flex-level-label').textContent = `Nivel ${(flexIdx % DATA.flexLevels.length) + 1} de ${DATA.flexLevels.length}`;
    document.getElementById('flex-score').textContent = `Niveles superados: ${state.doneFlex.length}`;
    document.getElementById('flex-goal-text').textContent = lvl.goal;

    flexTargetLayer.innerHTML = Array.from({ length: lvl.count }, () => '<div class="flex-target">🎯</div>').join('');
    flexPlayerLayer.innerHTML = Array.from({ length: lvl.count }, () => '<div class="flex-token">🚀</div>').join('');
    flexTargetLayer.style.justifyContent = lvl.target.justifyContent;
    flexTargetLayer.style.alignItems = lvl.target.alignItems;
    flexTargetLayer.style.flexDirection = lvl.target.flexDirection;

    selJustify.value = 'flex-start';
    selAlign.value = 'flex-start';
    selDir.value = 'row';
    flexFeedback.className = 'feedback-box hidden';
    applyPlayerFlex();
  }

  [selJustify, selAlign, selDir].forEach((s) => s.addEventListener('change', applyPlayerFlex));

  document.getElementById('btn-check-flex').addEventListener('click', () => {
    const lvl = DATA.flexLevels[flexIdx % DATA.flexLevels.length];
    const ok =
      selJustify.value === lvl.target.justifyContent &&
      selAlign.value === lvl.target.alignItems &&
      selDir.value === lvl.target.flexDirection;
    if (ok) {
      const key = `f-${flexIdx % DATA.flexLevels.length}`;
      if (!state.doneFlex.includes(key)) {
        state.doneFlex.push(key);
        addXp(20);
      } else saveState();
      document.getElementById('flex-score').textContent = `Niveles superados: ${state.doneFlex.length}`;
      showFeedback(flexFeedback, 'ok', '🚀 ¡Misión cumplida! Encajaste exactamente en la meta (+20 XP).');
    } else {
      resetStreak();
      showFeedback(flexFeedback, 'err', 'Todavía no encaja en la meta verde 🎯. Prueba otra combinación de justify-content / align-items / flex-direction.');
    }
  });
  document.getElementById('btn-next-flex').addEventListener('click', () => {
    flexIdx += 1;
    renderFlexLevel();
  });

  // Juego 2: Quiz CSS
  let quizIdx = 0;
  let quizScore = 0;
  function renderQuiz() {
    const item = DATA.quiz[quizIdx % DATA.quiz.length];
    document.getElementById('quiz-counter').textContent = `Pregunta ${(quizIdx % DATA.quiz.length) + 1} de ${DATA.quiz.length}`;
    document.getElementById('quiz-score').textContent = `Aciertos: ${quizScore}`;
    document.getElementById('quiz-question').textContent = item.q;
    const optsBox = document.getElementById('quiz-options');
    const fb = document.getElementById('quiz-feedback');
    fb.className = 'feedback-box hidden';
    optsBox.innerHTML = '';

    item.opts.forEach((txt, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-opt';
      btn.textContent = txt;
      btn.addEventListener('click', () => {
        optsBox.querySelectorAll('button').forEach((b, j) => {
          b.disabled = true;
          if (j === item.ans) b.classList.add('correct');
        });
        if (idx === item.ans) {
          quizScore += 1;
          addXp(10);
          showFeedback(fb, 'ok', `✔ ¡Correcto! (+10 XP) ${item.exp}`);
        } else {
          btn.classList.add('wrong');
          resetStreak();
          showFeedback(fb, 'err', `✕ Incorrecto. ${item.exp}`);
        }
        document.getElementById('quiz-score').textContent = `Aciertos: ${quizScore}`;
      });
      optsBox.appendChild(btn);
    });
  }
  document.getElementById('btn-next-quiz').addEventListener('click', () => {
    quizIdx += 1;
    renderQuiz();
  });

  // Juego 3: Adivina la propiedad
  let guessIdx = 0;
  let guessScore = 0;
  function renderGuess() {
    const item = DATA.guessGames[guessIdx % DATA.guessGames.length];
    document.getElementById('guess-counter').textContent = `Reto ${(guessIdx % DATA.guessGames.length) + 1} de ${DATA.guessGames.length}`;
    document.getElementById('guess-score').textContent = `Aciertos: ${guessScore}`;
    document.getElementById('guess-prompt').textContent = item.prompt;
    document.getElementById('guess-demo-box').innerHTML = item.demoHtml;
    document.getElementById('guess-input').value = '';
    document.getElementById('guess-feedback').className = 'feedback-box hidden';
  }
  document.getElementById('btn-check-guess').addEventListener('click', () => {
    const item = DATA.guessGames[guessIdx % DATA.guessGames.length];
    const val = document.getElementById('guess-input').value.trim().toLowerCase().replace(/[:;]/g, '');
    const fb = document.getElementById('guess-feedback');
    if (item.answers.includes(val)) {
      guessScore += 1;
      addXp(15);
      showFeedback(fb, 'ok', `🎯 ¡Correcto! Es "${item.answers[0]}" (+15 XP). ${item.exp}`);
      document.getElementById('guess-score').textContent = `Aciertos: ${guessScore}`;
    } else {
      resetStreak();
      showFeedback(fb, 'err', `No exactamente. Pista: ${item.exp}`);
    }
  });
  document.getElementById('guess-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') document.getElementById('btn-check-guess').click();
  });
  document.getElementById('btn-next-guess').addEventListener('click', () => {
    guessIdx += 1;
    renderGuess();
  });

  function showFeedback(el, type, text) {
    el.className = `feedback-box ${type}`;
    el.textContent = text;
  }

  function escapeHtml(str) {
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  // Inicializar
  saveState();
  updateBoxModel();
  renderLessons();
  selectChallenge(DATA.challenges[0]);
  renderDictionary();
  renderFlexLevel();
  renderQuiz();
  renderGuess();
})();

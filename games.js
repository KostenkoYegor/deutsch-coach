// ==================== SPIELE-HUB & 12 INTERAKTIVE TRAININGSMODI ====================
const gameSession = {
  active: false,
  gameId: 'sprint-def',
  title: '',
  deck: [],
  index: 0,
  score: 0,
  correctCount: 0,
  wrongCount: 0,
  streak: 0,
  lives: 3,
  timeLeft: 60,
  timerRef: null,
  answered: false,
  selectedDeckSource: 'basis',
  subState: {}
};

function escapeHtmlGame(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function shuffleArr(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getCombinedTrainingPool() {
  const base = typeof DEFAULT_TRAINING_DECK !== 'undefined' ? DEFAULT_TRAINING_DECK : [];
  const custom = (typeof state !== 'undefined' && Array.isArray(state.customDecks))
    ? state.customDecks.flatMap(d => d.items || [])
    : [];
  return base.concat(custom);
}

function resolveDeckBySource(sourceKey) {
  const base = getCombinedTrainingPool();
  const vocab = typeof VOCAB_ITEMS !== 'undefined' ? VOCAB_ITEMS : [];
  if (sourceKey === 'rechtschreibung') {
    const filtered = base.filter(x => x.cat === 'rechtschreibung');
    return filtered.length >= 4 ? filtered : base;
  }
  if (sourceKey === 'grammatik') {
    const filtered = base.filter(x => x.cat === 'grammatik');
    return filtered.length >= 4 ? filtered : base;
  }
  if (sourceKey === 'stilmittel') {
    const filtered = base.filter(x => x.cat === 'stilmittel');
    return filtered.length >= 4 ? filtered : base;
  }
  if (sourceKey === 'wortschatz') {
    return typeof getVocabDeckForGame === 'function' ? getVocabDeckForGame('all', 35) : vocab.slice(0, 35);
  }
  if (sourceKey === 'fehler') {
    const errs = (typeof state !== 'undefined' && Array.isArray(state.errorBank)) ? state.errorBank : [];
    if (errs.length >= 4) return errs;
  }
  return base.concat(shuffleArr(vocab).slice(0, 12));
}

function stopGameTimer() {
  if (gameSession.timerRef) {
    clearInterval(gameSession.timerRef);
    gameSession.timerRef = null;
  }
}

function renderTrainingHub() {
  stopGameTimer();
  gameSession.active = false;
  const host = document.getElementById('training-content') || document.getElementById('view-training');
  if (!host) return;

  const games = typeof TRAINING_GAMES !== 'undefined' ? TRAINING_GAMES : [];
  const highScores = (typeof state !== 'undefined' && state.gameHighScores) ? state.gameHighScores : {};
  const errCount = (typeof state !== 'undefined' && Array.isArray(state.errorBank)) ? state.errorBank.length : 0;

  const sources = [
    { id: 'basis', label: '🎯 Basis-Mix (Regeln & Stil)' },
    { id: 'rechtschreibung', label: '✍️ Rechtschreibung' },
    { id: 'grammatik', label: '📐 Grammatik' },
    { id: 'stilmittel', label: '🎭 Stilmittel' },
    { id: 'wortschatz', label: '📖 Wortschatz (1.500)' },
    { id: 'fehler', label: `🩺 Meine Fehler (${errCount})`, disabled: errCount < 4 }
  ];

  const sourceBtns = sources.map(s => {
    const active = gameSession.selectedDeckSource === s.id;
    return `
      <button class="${active ? 'btn-primary' : 'btn-secondary'}"
              style="padding:8px 13px; font-size:0.84rem; ${s.disabled ? 'opacity:0.5;' : ''}"
              ${s.disabled ? 'disabled title="Mindestens 4 gespeicherte Fehler nötig"' : ''}
              onclick="gameSession.selectedDeckSource='${s.id}'; renderTrainingHub();">
        ${s.label}
      </button>
    `;
  }).join('');

  const cardsHtml = games.map(g => {
    const best = highScores[g.id] || 0;
    return `
      <div class="card" style="padding:16px; border:2px solid ${g.border}; background:${g.bg}; display:flex; flex-direction:column; justify-content:space-between; cursor:pointer;"
           onclick="launchSelectedGame('${g.id}')">
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <span style="font-size:1.8rem;">${g.icon}</span>
            <span style="padding:3px 9px; border-radius:99px; font-size:0.74rem; font-weight:800; background:var(--card); border:1px solid var(--border);">
              ${g.tag}
            </span>
          </div>
          <div style="font-size:1.06rem; font-weight:900; margin-bottom:4px;">${g.title}</div>
          <div style="font-size:0.84rem; color:var(--muted); line-height:1.35; margin-bottom:12px;">${g.desc}</div>
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center; padding-top:8px; border-top:1px solid rgba(0,0,0,0.06);">
          <span style="font-size:0.78rem; font-weight:800; color:var(--muted);">Rekord: ${best} Pkt.</span>
          <span style="font-weight:900; font-size:0.85rem; color:var(--duo-blue);">Spielen →</span>
        </div>
      </div>
    `;
  }).join('');

  host.innerHTML = `
    <div class="card" style="padding:18px; margin-bottom:16px;">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:12px;">
        <div>
          <h2 style="margin:0 0 4px 0; font-size:1.35rem;">🎮 Trainings-Arena (12 Lernspiele)</h2>
          <div style="font-size:0.88rem; color:var(--muted);">Wähle zuerst ein Themen-Deck und starte dann dein Wunschspiel</div>
        </div>
        <button class="btn-secondary" style="font-size:0.84rem;" onclick="openAIDeckGenerator()">✨ KI-Themen-Deck erstellen</button>
      </div>
      <div style="display:flex; gap:8px; flex-wrap:wrap;">${sourceBtns}</div>
    </div>

    <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(245px, 1fr)); gap:14px;">
      ${cardsHtml}
    </div>
  `;
}

function launchSelectedGame(gameId) {
  const deck = resolveDeckBySource(gameSession.selectedDeckSource);
  const labelMap = {
    basis: 'Basis-Mix',
    rechtschreibung: 'Rechtschreibung',
    grammatik: 'Grammatik',
    stilmittel: 'Stilmittel',
    wortschatz: 'Gymnasium-Wortschatz',
    fehler: 'Fehler-Training'
  };
  startTrainingGame(gameId, deck, labelMap[gameSession.selectedDeckSource] || 'Training');
}

function startTrainingGame(gameId, customDeck, titleLabel = 'Training') {
  stopGameTimer();
  const pool = (Array.isArray(customDeck) && customDeck.length >= 4)
    ? customDeck
    : resolveDeckBySource('basis');

  const meta = (typeof TRAINING_GAMES !== 'undefined' ? TRAINING_GAMES : []).find(g => g.id === gameId);
  gameSession.active = true;
  gameSession.gameId = gameId;
  gameSession.title = `${meta ? meta.title : 'Training'} · ${titleLabel}`;
  gameSession.deck = shuffleArr(pool).slice(0, gameId === 'klassenarbeit-modus' ? 20 : 10);
  gameSession.index = 0;
  gameSession.score = 0;
  gameSession.correctCount = 0;
  gameSession.wrongCount = 0;
  gameSession.streak = 0;
  gameSession.lives = 3;
  gameSession.timeLeft = 60;
  gameSession.answered = false;
  gameSession.subState = {};

  if (typeof switchView === 'function') switchView('training');
  prepareCurrentQuestionState();
  renderActiveGame();

  if (gameId === 'richtig-falsch') {
    gameSession.timerRef = setInterval(() => {
      gameSession.timeLeft--;
      const el = document.getElementById('game-timer-val');
      if (el) el.textContent = gameSession.timeLeft + 's';
      if (gameSession.timeLeft <= 0) {
        stopGameTimer();
        renderGameSummary();
      }
    }, 1000);
  }
}

function getCurrentItem() {
  return gameSession.deck[gameSession.index % gameSession.deck.length];
}

function getDistractors(currentItem, count = 3) {
  const fullPool = getCombinedTrainingPool().concat(
    typeof VOCAB_ITEMS !== 'undefined' ? VOCAB_ITEMS.slice(0, 120) : []
  );
  const candidates = shuffleArr(fullPool.filter(x => x.id !== currentItem.id && x.term !== currentItem.term));
  return candidates.slice(0, count);
}

function prepareCurrentQuestionState() {
  gameSession.answered = false;
  const item = getCurrentItem();
  if (!item) return;

  const effectiveMode = gameSession.gameId === 'klassenarbeit-modus'
    ? ['sprint-def', 'def-jagd', 'luecken-fuchs', 'fehler-detektiv'][gameSession.index % 4]
    : gameSession.gameId;

  gameSession.subState.effectiveMode = effectiveMode;

  if (effectiveMode === 'sprint-def') {
    const others = getDistractors(item, 3);
    gameSession.subState.options = shuffleArr([
      { text: item.clue, correct: true },
      ...others.map(o => ({ text: o.clue, correct: false }))
    ]);
  } else if (effectiveMode === 'def-jagd') {
    const others = getDistractors(item, 3);
    gameSession.subState.options = shuffleArr([
      { text: item.term, correct: true },
      ...others.map(o => ({ text: o.term, correct: false }))
    ]);
  } else if (effectiveMode === 'luecken-fuchs') {
    const targetWord = item.cleanTerm || item.term.replace(/^(der|die|das)\s+/i, '');
    const others = getDistractors(item, 3).map(o => o.cleanTerm || o.term.replace(/^(der|die|das)\s+/i, ''));
    gameSession.subState.targetWord = targetWord;
    gameSession.subState.options = shuffleArr([
      { text: targetWord, correct: true },
      ...others.map(w => ({ text: w, correct: false }))
    ]);
  } else if (effectiveMode === 'fehler-detektiv') {
    const others = getDistractors(item, 3);
    const wrongForm = item.wrong || (item.term + 'h');
    gameSession.subState.options = shuffleArr([
      { text: wrongForm, correct: true, hint: item.term },
      ...others.map(o => ({ text: o.term, correct: false }))
    ]);
  } else if (effectiveMode === 'satz-baumeister') {
    const words = Array.isArray(item.sentenceWords) && item.sentenceWords.length >= 3
      ? item.sentenceWords
      : item.sentence.replace('___', item.cleanTerm || item.term).split(/\s+/);
    gameSession.subState.targetWords = words;
    gameSession.subState.pool = shuffleArr(words.map((w, i) => ({ id: i, word: w, used: false })));
    gameSession.subState.chosen = [];
  } else if (effectiveMode === 'buchstaben-mix') {
    const word = (item.cleanTerm || item.term.replace(/^(der|die|das)\s+/i, '')).trim();
    gameSession.subState.targetWord = word;
    gameSession.subState.letters = shuffleArr(word.split('').map((ch, i) => ({ id: i, ch, used: false })));
    gameSession.subState.chosen = [];
  } else if (effectiveMode === 'karteikarten') {
    gameSession.subState.flipped = false;
  } else if (effectiveMode === 'blitz-zuordnung') {
    const slice = shuffleArr(gameSession.deck).slice(0, 4);
    gameSession.subState.pairs = slice;
    gameSession.subState.leftList = shuffleArr(slice.map(x => ({ id: x.id, text: x.term })));
    gameSession.subState.rightList = shuffleArr(slice.map(x => ({ id: x.id, text: x.clue })));
    gameSession.subState.selLeft = null;
    gameSession.subState.matched = {};
    gameSession.subState.errorFlash = null;
  } else if (effectiveMode === 'richtig-falsch') {
    const isTrue = Math.random() >= 0.45;
    const alt = getDistractors(item, 1)[0];
    const shownClue = isTrue ? item.clue : (alt ? alt.clue : 'Falsche Zuordnung');
    gameSession.subState.isTrue = isTrue;
    gameSession.subState.shownTerm = item.term;
    gameSession.subState.shownClue = shownClue;
  } else if (effectiveMode === 'kreuzwort') {
    buildCrosswordPuzzle();
  }
}

function buildCrosswordPuzzle() {
  const candidates = shuffleArr(
    gameSession.deck.filter(x => {
      const w = (x.cleanTerm || x.term).replace(/^(der|die|das)\s+/i, '').trim();
      return /^[A-Za-zÄÖÜäöüß]{4,9}$/.test(w);
    })
  );
  const words = candidates.slice(0, 4).map((item, idx) => ({
    num: idx + 1,
    word: (item.cleanTerm || item.term).replace(/^(der|die|das)\s+/i, '').trim().toUpperCase(),
    clue: item.clue,
    dir: idx % 2 === 0 ? 'Waagerecht' : 'Senkrecht',
    item
  }));
  gameSession.subState.cwWords = words;
  gameSession.subState.cwInputs = words.map(w => Array(w.word.length).fill(''));
  gameSession.subState.cwChecked = false;
}

function recordGameAnswer(isCorrect, feedbackText) {
  if (gameSession.answered) return;
  gameSession.answered = true;
  const item = getCurrentItem();

  if (isCorrect) {
    gameSession.correctCount++;
    gameSession.streak++;
    const pts = 10 + Math.min(gameSession.streak * 2, 10);
    gameSession.score += pts;
    if (typeof addXP === 'function') addXP(pts);
  } else {
    gameSession.wrongCount++;
    gameSession.streak = 0;
    if (gameSession.gameId === 'klassenarbeit-modus') {
      gameSession.lives--;
    }
    if (typeof logErrorItem === 'function' && item) {
      logErrorItem(item);
    }
  }

  gameSession.subState.feedback = {
    ok: isCorrect,
    text: feedbackText || (isCorrect ? 'Richtig gelöst!' : `Richtig wäre: ${item.term}`),
    rule: item ? item.rule : ''
  };
  renderActiveGame();
}

function nextGameQuestion() {
  if (gameSession.gameId === 'klassenarbeit-modus' && gameSession.lives <= 0) {
    renderGameSummary();
    return;
  }
  gameSession.index++;
  if (gameSession.gameId !== 'richtig-falsch' && gameSession.index >= gameSession.deck.length) {
    renderGameSummary();
    return;
  }
  prepareCurrentQuestionState();
  renderActiveGame();
}

function renderActiveGame() {
  const host = document.getElementById('training-content') || document.getElementById('view-training');
  if (!host) return;

  const item = getCurrentItem();
  const mode = gameSession.subState.effectiveMode || gameSession.gameId;
  const totalQ = gameSession.deck.length;
  const progressPct = gameSession.gameId === 'richtig-falsch'
    ? Math.round((gameSession.timeLeft / 60) * 100)
    : Math.min(100, Math.round(((gameSession.index + (gameSession.answered ? 1 : 0)) / totalQ) * 100));

  let headerExtra = `<span>Frage ${Math.min(gameSession.index + 1, totalQ)} / ${totalQ}</span>`;
  if (gameSession.gameId === 'klassenarbeit-modus') {
    headerExtra = `<span>Leben: ${'❤️'.repeat(Math.max(0, gameSession.lives))}${'🖤'.repeat(Math.max(0, 3 - gameSession.lives))}</span>`;
  } else if (gameSession.gameId === 'richtig-falsch') {
    headerExtra = `<span>⏱️ <strong id="game-timer-val">${gameSession.timeLeft}s</strong></span>`;
  }

  let bodyHtml = '';

  if (mode === 'sprint-def' || mode === 'def-jagd' || mode === 'luecken-fuchs' || mode === 'fehler-detektiv') {
    let promptTitle = '';
    let promptMain = '';
    let promptSub = '';

    if (mode === 'sprint-def') {
      promptTitle = 'Wähle die passende Erklärung:';
      promptMain = escapeHtmlGame(item.term);
      promptSub = `<button class="btn-secondary" style="padding:4px 10px; font-size:0.8rem;" onclick="if(typeof speakGermanWord==='function') speakGermanWord('${escapeHtmlGame(item.term).replace(/'/g, "\\'")}')">🔊 Anhören</button>`;
    } else if (mode === 'def-jagd') {
      promptTitle = 'Welcher Begriff passt zu dieser Erklärung?';
      promptMain = escapeHtmlGame(item.clue);
      promptSub = escapeHtmlGame(item.rule || '');
    } else if (mode === 'luecken-fuchs') {
      promptTitle = 'Setze das passende Wort in die Lücke ein:';
      promptMain = escapeHtmlGame(item.sentence);
      promptSub = `Hinweis: ${escapeHtmlGame(item.clue)}`;
    } else {
      promptTitle = 'Welche Schreibweise oder Form ist FALSCH?';
      promptMain = 'Entlarve den Fehler unter den vier Karten:';
      promptSub = `Tipp: ${escapeHtmlGame(item.clue)}`;
    }

    const optsHtml = (gameSession.subState.options || []).map((opt, idx) => {
      let style = 'text-align:left; padding:14px 16px; width:100%; margin-bottom:10px; font-size:0.98rem;';
      if (gameSession.answered) {
        if (opt.correct) style += 'background:var(--duo-green-bg); border-color:var(--duo-green); color:var(--duo-green-text);';
        else style += 'opacity:0.6;';
      }
      return `
        <button class="btn-secondary" style="${style}" ${gameSession.answered ? 'disabled' : ''}
                onclick="handleMcOption(${idx})">
          <strong>${String.fromCharCode(65 + idx)}.</strong> ${escapeHtmlGame(opt.text)}
        </button>
      `;
    }).join('');

    bodyHtml = `
      <div style="font-size:0.86rem; font-weight:800; color:var(--duo-blue); margin-bottom:6px;">${promptTitle}</div>
      <div style="font-size:1.3rem; font-weight:900; margin-bottom:8px; line-height:1.35;">${promptMain}</div>
      <div style="font-size:0.88rem; color:var(--muted); margin-bottom:16px;">${promptSub}</div>
      <div>${optsHtml}</div>
    `;
  } else if (mode === 'diktat-meister') {
    const umlauts = ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'].map(ch =>
      `<button type="button" class="btn-secondary" style="padding:6px 11px; font-weight:800;" onclick="insertGameUmlaut('${ch}')">${ch}</button>`
    ).join('');

    bodyHtml = `
      <div style="font-size:0.86rem; font-weight:800; color:var(--duo-green-text); margin-bottom:6px;">Tippe das gesuchte Wort fehlerfrei ein (Groß-/Kleinschreibung beachten!):</div>
      <div style="font-size:1.15rem; font-weight:800; margin-bottom:6px;">${escapeHtmlGame(item.clue)}</div>
      <div style="font-size:0.95rem; color:var(--muted); margin-bottom:12px; font-style:italic;">„${escapeHtmlGame(item.sentence)}“</div>
      <div style="margin-bottom:12px;">
        <button class="btn-secondary" style="padding:6px 12px; font-size:0.84rem;" onclick="if(typeof speakGermanWord==='function') speakGermanWord('${escapeHtmlGame(item.cleanTerm || item.term).replace(/'/g, "\\'")}')">🔊 Wort vorlesen</button>
      </div>
      <input id="diktat-input" type="text" autocomplete="off" autocorrect="off" spellcheck="false"
             placeholder="Hier eintippen..."
             style="width:100%; padding:13px 15px; font-size:1.1rem; font-weight:700; border-radius:12px; border:2px solid var(--border); background:var(--bg); color:var(--text); margin-bottom:10px;"
             ${gameSession.answered ? 'disabled' : ''}
             onkeydown="if(event.key==='Enter') checkDiktatAnswer();" />
      <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:14px;">${umlauts}</div>
      ${!gameSession.answered ? `<button class="btn-primary" onclick="checkDiktatAnswer()">Antwort prüfen</button>` : ''}
    `;
  } else if (mode === 'satz-baumeister') {
    const chosenHtml = gameSession.subState.chosen.map((c, idx) =>
      `<button class="btn-primary" style="padding:8px 12px; font-size:0.95rem;" ${gameSession.answered ? 'disabled' : ''} onclick="removeSentenceWord(${idx})">${escapeHtmlGame(c.word)}</button>`
    ).join('');
    const poolHtml = gameSession.subState.pool.map((p, idx) =>
      `<button class="btn-secondary" style="padding:8px 12px; font-size:0.95rem; ${p.used ? 'opacity:0.35;' : ''}" ${p.used || gameSession.answered ? 'disabled' : ''} onclick="pickSentenceWord(${idx})">${escapeHtmlGame(p.word)}</button>`
    ).join('');

    bodyHtml = `
      <div style="font-size:0.86rem; font-weight:800; color:var(--duo-orange); margin-bottom:6px;">Bringe die Wortkarten in die richtige Satzstellung:</div>
      <div style="font-size:0.9rem; color:var(--muted); margin-bottom:12px;">Bedeutung: ${escapeHtmlGame(item.clue)}</div>
      <div style="min-height:54px; padding:10px; border:2px dashed var(--duo-blue); border-radius:12px; display:flex; gap:8px; flex-wrap:wrap; margin-bottom:12px; background:var(--bg);">
        ${chosenHtml || '<span style="color:var(--muted); font-size:0.9rem;">Tippe unten auf die Wörter...</span>'}
      </div>
      <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:14px;">${poolHtml}</div>
      ${!gameSession.answered ? `<button class="btn-primary" onclick="checkSentenceOrder()">Satz prüfen</button>` : ''}
    `;
  } else if (mode === 'buchstaben-mix') {
    const chosenHtml = gameSession.subState.chosen.map((c, idx) =>
      `<button class="btn-primary" style="padding:10px 14px; font-size:1.1rem; font-weight:900;" ${gameSession.answered ? 'disabled' : ''} onclick="removeMixLetter(${idx})">${escapeHtmlGame(c.ch)}</button>`
    ).join('');
    const poolHtml = gameSession.subState.letters.map((l, idx) =>
      `<button class="btn-secondary" style="padding:10px 14px; font-size:1.1rem; font-weight:900; ${l.used ? 'opacity:0.3;' : ''}" ${l.used || gameSession.answered ? 'disabled' : ''} onclick="pickMixLetter(${idx})">${escapeHtmlGame(l.ch)}</button>`
    ).join('');

    bodyHtml = `
      <div style="font-size:0.86rem; font-weight:800; color:var(--duo-purple); margin-bottom:6px;">Lege das gesuchte Wort aus den Buchstaben:</div>
      <div style="font-size:1.05rem; font-weight:800; margin-bottom:12px;">${escapeHtmlGame(item.clue)}</div>
      <div style="min-height:56px; padding:10px; border:2px dashed var(--duo-purple); border-radius:12px; display:flex; gap:6px; flex-wrap:wrap; margin-bottom:12px; background:var(--bg);">
        ${chosenHtml || '<span style="color:var(--muted); font-size:0.9rem;">Buchstaben antippen...</span>'}
      </div>
      <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:14px;">${poolHtml}</div>
      ${!gameSession.answered ? `<button class="btn-primary" onclick="checkLetterMix()">Wort prüfen</button>` : ''}
    `;
  } else if (mode === 'karteikarten') {
    const flipped = !!gameSession.subState.flipped;
    bodyHtml = `
      <div class="card" style="padding:26px 20px; text-align:center; border:2px solid var(--duo-blue); background:var(--duo-blue-bg); cursor:pointer; margin-bottom:14px;"
           onclick="gameSession.subState.flipped=!gameSession.subState.flipped; renderActiveGame();">
        <div style="font-size:0.78rem; font-weight:800; color:var(--duo-blue); text-transform:uppercase; margin-bottom:8px;">
          ${flipped ? 'Rückseite (Tippen zum Zurückdrehen)' : 'Vorderseite (Tippen zum Umdrehen)'}
        </div>
        ${!flipped ? `
          <div style="font-size:1.6rem; font-weight:900; margin-bottom:10px;">${escapeHtmlGame(item.term)}</div>
          <button class="btn-secondary" style="font-size:0.84rem;" onclick="event.stopPropagation(); if(typeof speakGermanWord==='function') speakGermanWord('${escapeHtmlGame(item.term).replace(/'/g, "\\'")}')">🔊 Anhören</button>
        ` : `
          <div style="font-size:1.12rem; font-weight:800; margin-bottom:8px;">${escapeHtmlGame(item.clue)}</div>
          <div style="font-size:0.92rem; color:var(--muted); margin-bottom:8px;">${escapeHtmlGame(item.rule || '')}</div>
          <div style="font-size:0.95rem; font-style:italic;">„${escapeHtmlGame(item.sentence.replace('___', item.cleanTerm || item.term))}“</div>
        `}
      </div>
      ${!gameSession.answered ? `
        <div style="display:flex; gap:10px;">
          <button class="btn-secondary" style="flex:1;" onclick="recordGameAnswer(false, 'Kein Problem – Karte im Fehlertraining gemerkt!')">🤔 Noch unsicher</button>
          <button class="btn-primary" style="flex:1;" onclick="recordGameAnswer(true, 'Stark! Karte sicher gewusst.')">✅ Sicher gekonnt</button>
        </div>
      ` : ''}
    `;
  } else if (mode === 'blitz-zuordnung') {
    const sub = gameSession.subState;
    const leftHtml = sub.leftList.map(l => {
      const done = !!sub.matched[l.id];
      const sel = sub.selLeft === l.id;
      return `<button class="btn-secondary" style="width:100%; margin-bottom:8px; text-align:left; font-weight:800; ${done ? 'background:var(--duo-green-bg); border-color:var(--duo-green); opacity:0.65;' : ''} ${sel ? 'border-color:var(--duo-blue); background:var(--duo-blue-bg);' : ''}"
                      ${done ? 'disabled' : ''} onclick="selectMatchLeft('${l.id}')">${escapeHtmlGame(l.text)}</button>`;
    }).join('');
    const rightHtml = sub.rightList.map(r => {
      const done = !!sub.matched[r.id];
      return `<button class="btn-secondary" style="width:100%; margin-bottom:8px; text-align:left; font-size:0.86rem; ${done ? 'background:var(--duo-green-bg); border-color:var(--duo-green); opacity:0.65;' : ''}"
                      ${done ? 'disabled' : ''} onclick="selectMatchRight('${r.id}')">${escapeHtmlGame(r.text)}</button>`;
    }).join('');

    bodyHtml = `
      <div style="font-size:0.86rem; font-weight:800; color:var(--duo-green-text); margin-bottom:10px;">Verbinde links den Begriff mit der passenden Erklärung rechts:</div>
      <div style="display:grid; grid-template-columns:1fr 1.3fr; gap:12px;">
        <div>${leftHtml}</div>
        <div>${rightHtml}</div>
      </div>
    `;
  } else if (mode === 'richtig-falsch') {
    const sub = gameSession.subState;
    bodyHtml = `
      <div style="font-size:0.86rem; font-weight:800; color:var(--duo-orange); margin-bottom:8px;">Stimmt diese Zuordnung?</div>
      <div class="card" style="padding:18px; background:var(--bg); margin-bottom:14px;">
        <div style="font-size:1.3rem; font-weight:900; margin-bottom:8px;">${escapeHtmlGame(sub.shownTerm)}</div>
        <div style="font-size:1rem; color:var(--muted);">= ${escapeHtmlGame(sub.shownClue)}</div>
      </div>
      ${!gameSession.answered ? `
        <div style="display:flex; gap:12px;">
          <button class="btn-primary" style="flex:1; padding:14px;" onclick="answerTrueFalse(true)">✅ Richtig</button>
          <button class="btn-secondary" style="flex:1; padding:14px; border-color:var(--duo-red); color:var(--duo-red);" onclick="answerTrueFalse(false)">❌ Falsch</button>
        </div>
      ` : ''}
    `;
  } else if (mode === 'kreuzwort') {
    const words = gameSession.subState.cwWords || [];
    const rowsHtml = words.map((w, wIdx) => {
      const boxes = w.word.split('').map((ch, cIdx) => {
        const val = (gameSession.subState.cwInputs[wIdx] || [])[cIdx] || '';
        return `<input maxlength="1" value="${escapeHtmlGame(val)}"
                       style="width:34px; height:38px; text-align:center; font-weight:900; font-size:1.05rem; text-transform:uppercase; border-radius:8px; border:2px solid var(--border); background:var(--bg); color:var(--text);"
                       oninput="updateCwCell(${wIdx}, ${cIdx}, this.value)" />`;
      }).join('');
      return `
        <div style="margin-bottom:14px; padding-bottom:12px; border-bottom:1px solid var(--border);">
          <div style="font-size:0.86rem; font-weight:800; margin-bottom:6px;">
            ${w.num}. (${w.dir}, ${w.word.length} Buchstaben): <span style="font-weight:500; color:var(--muted);">${escapeHtmlGame(w.clue)}</span>
          </div>
          <div style="display:flex; gap:5px; flex-wrap:wrap;">${boxes}</div>
        </div>
      `;
    }).join('');

    bodyHtml = `
      <div style="font-size:0.86rem; font-weight:800; color:var(--duo-blue); margin-bottom:10px;">Löse alle 4 Rätselwörter:</div>
      ${rowsHtml}
      ${!gameSession.answered ? `<button class="btn-primary" onclick="checkCrossword()">Kreuzworträtsel prüfen</button>` : ''}
    `;
  }

  const fb = gameSession.subState.feedback;
  const feedbackHtml = (gameSession.answered && fb) ? `
    <div style="margin-top:16px; padding:14px 16px; border-radius:14px; border:2px solid ${fb.ok ? 'var(--duo-green)' : 'var(--duo-red)'}; background:${fb.ok ? 'var(--duo-green-bg)' : 'var(--duo-red-bg)'};">
      <div style="font-weight:900; font-size:1rem; color:${fb.ok ? 'var(--duo-green-text)' : 'var(--duo-red)'}; margin-bottom:4px;">
        ${fb.ok ? '🎉 ' : '💡 '}${escapeHtmlGame(fb.text)}
      </div>
      ${fb.rule ? `<div style="font-size:0.85rem; color:var(--text); margin-bottom:10px;">Regel/Info: ${escapeHtmlGame(fb.rule)}</div>` : ''}
      <button class="btn-primary" onclick="nextGameQuestion()">Weiter →</button>
    </div>
  ` : '';

  host.innerHTML = `
    <div class="card" style="padding:18px; max-width:740px; margin:0 auto;">
      <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:10px;">
        <button class="btn-secondary" style="padding:6px 11px; font-size:0.82rem;" onclick="renderTrainingHub()">← Zurück</button>
        <div style="font-weight:900; font-size:0.95rem;">${escapeHtmlGame(gameSession.title)}</div>
        <div style="font-size:0.85rem; font-weight:800;">${headerExtra} · ⭐ ${gameSession.score}</div>
      </div>
      <div style="height:8px; background:var(--border); border-radius:99px; overflow:hidden; margin-bottom:18px;">
        <div style="width:${progressPct}%; height:100%; background:var(--duo-green); transition:width .25s;"></div>
      </div>
      ${bodyHtml}
      ${feedbackHtml}
    </div>
  `;

  if (mode === 'diktat-meister' && !gameSession.answered) {
    const inp = document.getElementById('diktat-input');
    if (inp) inp.focus();
  }
}

function handleMcOption(idx) {
  const opt = (gameSession.subState.options || [])[idx];
  if (!opt) return;
  const item = getCurrentItem();
  const msg = opt.correct
    ? `Ausgezeichnet! „${item.term}“ ist richtig.`
    : `Nicht ganz. Gesucht war „${item.term}“ (${item.clue}).`;
  recordGameAnswer(!!opt.correct, msg);
}

function insertGameUmlaut(ch) {
  const inp = document.getElementById('diktat-input');
  if (!inp || inp.disabled) return;
  const start = inp.selectionStart || inp.value.length;
  const end = inp.selectionEnd || inp.value.length;
  inp.value = inp.value.slice(0, start) + ch + inp.value.slice(end);
  inp.focus();
  inp.setSelectionRange(start + 1, start + 1);
}

function checkDiktatAnswer() {
  const inp = document.getElementById('diktat-input');
  if (!inp || gameSession.answered) return;
  const item = getCurrentItem();
  const expected = (item.cleanTerm || item.term.replace(/^(der|die|das)\s+/i, '')).trim();
  const fullWithArticle = item.term.trim();
  const userVal = inp.value.trim();
  if (!userVal) return;

  const isExact = userVal === expected || userVal === fullWithArticle;
  const caseOnlyDiff = !isExact && (userVal.toLowerCase() === expected.toLowerCase() || userVal.toLowerCase() === fullWithArticle.toLowerCase());
  const msg = isExact
    ? `Perfekt geschrieben: „${expected}“!`
    : caseOnlyDiff
      ? `Fast! Achte auf die Groß-/Kleinschreibung: „${expected}“`
      : `Richtige Schreibweise: „${expected}“`;
  recordGameAnswer(isExact, msg);
}

function pickSentenceWord(poolIdx) {
  const entry = gameSession.subState.pool[poolIdx];
  if (!entry || entry.used) return;
  entry.used = true;
  gameSession.subState.chosen.push(entry);
  renderActiveGame();
}

function removeSentenceWord(chosenIdx) {
  const entry = gameSession.subState.chosen.splice(chosenIdx, 1)[0];
  if (entry) entry.used = false;
  renderActiveGame();
}

function checkSentenceOrder() {
  const target = (gameSession.subState.targetWords || []).join(' ');
  const built = (gameSession.subState.chosen || []).map(x => x.word).join(' ');
  const ok = built === target;
  recordGameAnswer(ok, ok ? 'Perfekter Satzbau!' : `Richtiger Satz: „${target}“`);
}

function pickMixLetter(poolIdx) {
  const entry = gameSession.subState.letters[poolIdx];
  if (!entry || entry.used) return;
  entry.used = true;
  gameSession.subState.chosen.push(entry);
  renderActiveGame();
}

function removeMixLetter(chosenIdx) {
  const entry = gameSession.subState.chosen.splice(chosenIdx, 1)[0];
  if (entry) entry.used = false;
  renderActiveGame();
}

function checkLetterMix() {
  const target = gameSession.subState.targetWord || '';
  const built = (gameSession.subState.chosen || []).map(x => x.ch).join('');
  const ok = built.toLowerCase() === target.toLowerCase();
  recordGameAnswer(ok, ok ? `Richtig zusammengesetzt: ${target}!` : `Gesuchtes Wort war: ${target}`);
}

function selectMatchLeft(id) {
  gameSession.subState.selLeft = id;
  renderActiveGame();
}

function selectMatchRight(rightId) {
  const leftId = gameSession.subState.selLeft;
  if (!leftId) return;
  if (leftId === rightId) {
    gameSession.subState.matched[leftId] = true;
    gameSession.subState.selLeft = null;
    if (Object.keys(gameSession.subState.matched).length >= gameSession.subState.pairs.length) {
      recordGameAnswer(true, 'Alle 4 Paare blitzschnell richtig verbunden!');
      return;
    }
  } else {
    gameSession.subState.selLeft = null;
    gameSession.wrongCount++;
  }
  renderActiveGame();
}

function answerTrueFalse(userChoice) {
  const isTrue = !!gameSession.subState.isTrue;
  const ok = userChoice === isTrue;
  if (ok) {
    gameSession.correctCount++;
    gameSession.score += 10;
    if (typeof addXP === 'function') addXP(10);
  } else {
    gameSession.wrongCount++;
  }
  gameSession.index++;
  prepareCurrentQuestionState();
  renderActiveGame();
}

function updateCwCell(wIdx, cIdx, val) {
  if (!gameSession.subState.cwInputs[wIdx]) return;
  gameSession.subState.cwInputs[wIdx][cIdx] = (val || '').toUpperCase().slice(0, 1);
}

function checkCrossword() {
  const words = gameSession.subState.cwWords || [];
  let solvedWords = 0;
  words.forEach((w, idx) => {
    const attempt = (gameSession.subState.cwInputs[idx] || []).join('');
    if (attempt === w.word) solvedWords++;
  });
  const ok = solvedWords === words.length;
  const solutionList = words.map(w => `${w.num}. ${w.word}`).join(', ');
  recordGameAnswer(ok, ok ? 'Alle 4 Rätselwörter gelöst!' : `${solvedWords} von ${words.length} richtig. Lösung: ${solutionList}`);
}

function renderGameSummary() {
  stopGameTimer();
  gameSession.active = false;
  if (typeof state !== 'undefined') {
    if (!state.gameHighScores) state.gameHighScores = {};
    const prev = state.gameHighScores[gameSession.gameId] || 0;
    if (gameSession.score > prev) state.gameHighScores[gameSession.gameId] = gameSession.score;
    if (typeof saveState === 'function') saveState();
  }

  const host = document.getElementById('training-content') || document.getElementById('view-training');
  if (!host) return;

  const totalAnswered = gameSession.correctCount + gameSession.wrongCount;
  const accuracy = totalAnswered ? Math.round((gameSession.correctCount / totalAnswered) * 100) : 100;

  host.innerHTML = `
    <div class="card" style="padding:26px; max-width:560px; margin:0 auto; text-align:center;">
      <div style="font-size:3rem; margin-bottom:8px;">🏆</div>
      <h2 style="margin:0 0 6px 0;">Runde abgeschlossen!</h2>
      <div style="color:var(--muted); margin-bottom:18px;">${escapeHtmlGame(gameSession.title)}</div>
      <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:10px; margin-bottom:20px;">
        <div class="card" style="padding:12px; background:var(--duo-blue-bg);">
          <div style="font-size:1.3rem; font-weight:900; color:var(--duo-blue);">+${gameSession.score}</div>
          <div style="font-size:0.78rem; color:var(--muted);">Punkte / XP</div>
        </div>
        <div class="card" style="padding:12px; background:var(--duo-green-bg);">
          <div style="font-size:1.3rem; font-weight:900; color:var(--duo-green-text);">${gameSession.correctCount}</div>
          <div style="font-size:0.78rem; color:var(--muted);">Richtig</div>
        </div>
        <div class="card" style="padding:12px; background:var(--duo-purple-bg);">
          <div style="font-size:1.3rem; font-weight:900; color:var(--duo-purple-dark);">${accuracy}%</div>
          <div style="font-size:0.78rem; color:var(--muted);">Trefferquote</div>
        </div>
      </div>
      <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
        <button class="btn-primary" onclick="launchSelectedGame('${gameSession.gameId}')">🔄 Nochmal spielen</button>
        <button class="btn-secondary" onclick="renderTrainingHub()">🎮 Alle 12 Spiele</button>
      </div>
    </div>
  `;
}

async function openAIDeckGenerator() {
  const topic = prompt('Zu welchem Thema der 7. Klasse soll die KI 10 neue Übungskarten erstellen? (z. B. Balladen, Konjunktiv I, Fremdwörter mit ph/th)');
  if (!topic || !topic.trim()) return;
  if (typeof generateCustomAIDeck === 'function') {
    await generateCustomAIDeck(topic.trim());
  }
}

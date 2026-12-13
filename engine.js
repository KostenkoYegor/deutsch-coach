// ==================== HAUPT-ENGINE: LERNPFAD, FEHLERCOACH, KI & CLOUD-SYNC ====================
const STORAGE_KEY = 'gymnasium_deutsch_trainer_v3';

const DEFAULT_STATE = {
  xp: 0,
  streak: 1,
  lastActiveDate: '',
  dailyXP: 0,
  dailyGoal: 100,
  completedLessons: {},
  errorBank: [],
  masteredVocab: {},
  gameHighScores: {},
  customDecks: [],
  settings: {
    darkMode: false,
    firebaseUrl: '',
    firebaseSecret: '',
    apiKey: '',
    geminiModel: 'gemini-2.5-flash',
    pin: '2468'
  }
};

let state = loadState();
let currentView = 'pfad';
let activeLesson = null;
let adminUnlocked = false;

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    const merged = {
      ...structuredClone(DEFAULT_STATE),
      ...parsed,
      settings: { ...DEFAULT_STATE.settings, ...(parsed.settings || {}) }
    };
    const today = todayISO();
    if (merged.lastActiveDate !== today) {
      const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      merged.streak = (merged.lastActiveDate === yesterday) ? (merged.streak || 1) + 1 : (merged.lastActiveDate ? 1 : 1);
      merged.dailyXP = 0;
      merged.lastActiveDate = today;
    }
    return merged;
  } catch (e) {
    return structuredClone(DEFAULT_STATE);
  }
}

function saveState() {
  try {
    state.lastActiveDate = todayISO();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn('Speichern fehlgeschlagen:', e);
  }
  updateTopStats();
  pushToCloud();
}

function addXP(amount) {
  const pts = Math.max(0, Number(amount) || 0);
  state.xp = (state.xp || 0) + pts;
  state.dailyXP = (state.dailyXP || 0) + pts;
  saveState();
}

function logErrorItem(item) {
  if (!item || !item.term) return;
  if (!Array.isArray(state.errorBank)) state.errorBank = [];
  const existing = state.errorBank.find(e => e.term === item.term);
  if (existing) {
    existing.misses = (existing.misses || 1) + 1;
    existing.lastMissed = todayISO();
  } else {
    state.errorBank.unshift({
      id: item.id || ('err-' + Date.now()),
      cat: item.cat || 'rechtschreibung',
      term: item.term,
      cleanTerm: item.cleanTerm || item.term,
      clue: item.clue || '',
      wrong: item.wrong || '',
      sentence: item.sentence || '',
      sentenceWords: item.sentenceWords || [],
      rule: item.rule || '',
      misses: 1,
      lastMissed: todayISO()
    });
  }
  saveState();
}

function updateTopStats() {
  const level = Math.floor((state.xp || 0) / 250) + 1;
  const setText = (ids, val) => {
    ids.forEach(id => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    });
  };
  setText(['stat-xp', 'xp-display', 'header-xp'], `${state.xp || 0} XP`);
  setText(['stat-streak', 'streak-display', 'header-streak'], `${state.streak || 1} Tage`);
  setText(['stat-level', 'level-display', 'header-level'], `Level ${level}`);
  setText(['stat-daily', 'daily-display', 'header-daily'], `${state.dailyXP || 0}/${state.dailyGoal || 100} XP`);

  const errBadge = document.getElementById('error-count-badge');
  if (errBadge) errBadge.textContent = state.errorBank.length;
}

function applyTheme() {
  if (state.settings && state.settings.darkMode) {
    document.body.classList.add('dark');
    document.documentElement.setAttribute('data-theme', 'dark');
  } else {
    document.body.classList.remove('dark');
    document.documentElement.removeAttribute('data-theme');
  }
}

function toggleDarkMode() {
  state.settings.darkMode = !state.settings.darkMode;
  applyTheme();
  saveState();
  if (currentView === 'profil') renderProfilView();
}

function normalizeViewName(name) {
  const map = {
    lernpfad: 'pfad',
    pfad: 'pfad',
    training: 'training',
    spiele: 'training',
    wortschatz: 'wortschatz',
    vokabeln: 'wortschatz',
    theorie: 'theorie',
    regeln: 'theorie',
    fehler: 'fehler',
    werkstatt: 'werkstatt',
    ki: 'werkstatt',
    profil: 'profil',
    sync: 'profil'
  };
  return map[name] || name;
}

function switchView(rawName) {
  const view = normalizeViewName(rawName);
  currentView = view;

  document.querySelectorAll('[data-view], .nav-btn, .tab-btn').forEach(btn => {
    const target = normalizeViewName(btn.getAttribute('data-view') || '');
    if (target) btn.classList.toggle('active', target === view);
  });

  const allViews = ['pfad', 'training', 'wortschatz', 'theorie', 'fehler', 'werkstatt', 'profil'];
  const mainHost = document.getElementById('app-main') || document.querySelector('main') || document.body;

  allViews.forEach(v => {
    let sec = document.getElementById(`view-${v}`);
    if (!sec && v === view) {
      sec = document.createElement('section');
      sec.id = `view-${v}`;
      sec.className = 'app-view';
      mainHost.appendChild(sec);
    }
    if (sec) sec.style.display = (v === view) ? 'block' : 'none';
  });

  if (view === 'pfad') renderCurriculumView();
  else if (view === 'training' && typeof renderTrainingHub === 'function') renderTrainingHub();
  else if (view === 'wortschatz' && typeof renderWortschatzView === 'function') renderWortschatzView();
  else if (view === 'theorie') renderTheorieView();
  else if (view === 'fehler') renderFehlerView();
  else if (view === 'werkstatt') renderWerkstattView();
  else if (view === 'profil') renderProfilView();
}

// ==================== LERNPFAD (CURRICULUM) ====================
function getCurriculumUnits() {
  if (typeof CURRICULUM_UNITS !== 'undefined' && Array.isArray(CURRICULUM_UNITS)) return CURRICULUM_UNITS;
  if (typeof CURRICULUM_DATA !== 'undefined' && Array.isArray(CURRICULUM_DATA)) return CURRICULUM_DATA;
  if (typeof UNITS !== 'undefined' && Array.isArray(UNITS)) return UNITS;
  return [];
}

function renderCurriculumView() {
  const host = document.getElementById('pfad-content') || document.getElementById('view-pfad');
  if (!host) return;

  const units = getCurriculumUnits();
  const dailyPct = Math.min(100, Math.round(((state.dailyXP || 0) / (state.dailyGoal || 100)) * 100));

  const unitsHtml = units.map((unit, uIdx) => {
    const lessons = unit.lessons || [];
    const doneCount = lessons.filter(l => state.completedLessons[l.id]).length;
    const uPct = lessons.length ? Math.round((doneCount / lessons.length) * 100) : 0;

    const lessonsHtml = lessons.map((les, lIdx) => {
      const done = !!state.completedLessons[les.id];
      return `
        <div class="card" style="padding:13px 15px; display:flex; justify-content:space-between; align-items:center; gap:10px; border-left:5px solid ${done ? 'var(--duo-green)' : 'var(--duo-blue)'}; cursor:pointer;"
             onclick="startCurriculumLesson(${uIdx}, ${lIdx})">
          <div>
            <div style="font-weight:800; font-size:0.98rem;">${done ? '✅ ' : '📘 '}${les.title}</div>
            <div style="font-size:0.82rem; color:var(--muted);">${les.desc || `${(les.questions || les.exercises || []).length} interaktive Aufgaben`}</div>
          </div>
          <button class="${done ? 'btn-secondary' : 'btn-primary'}" style="padding:7px 13px; font-size:0.82rem;">
            ${done ? 'Wiederholen' : 'Starten'}
          </button>
        </div>
      `;
    }).join('');

    return `
      <div class="card" style="padding:18px; margin-bottom:16px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:8px;">
          <div>
            <span style="font-size:0.76rem; font-weight:800; color:var(--duo-blue); text-transform:uppercase;">Einheit ${uIdx + 1}</span>
            <h3 style="margin:2px 0 4px 0; font-size:1.15rem;">${unit.icon || '📚'} ${unit.title}</h3>
            <div style="font-size:0.86rem; color:var(--muted);">${unit.desc || ''}</div>
          </div>
          <div style="font-weight:900; color:var(--duo-green-text); font-size:0.9rem;">${doneCount}/${lessons.length}</div>
        </div>
        <div style="height:8px; background:var(--border); border-radius:99px; overflow:hidden; margin-bottom:14px;">
          <div style="width:${uPct}%; height:100%; background:var(--duo-green);"></div>
        </div>
        <div style="display:grid; gap:10px;">${lessonsHtml}</div>
      </div>
    `;
  }).join('');

  host.innerHTML = `
    <div class="card" style="padding:18px; margin-bottom:16px; background:linear-gradient(135deg, var(--duo-green-bg), var(--card));">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
        <div>
          <h2 style="margin:0 0 4px 0; font-size:1.35rem;">🧭 Lernpfad · Deutsch 7. Klasse Gymnasium</h2>
          <div style="font-size:0.88rem; color:var(--muted);">Tagesziel: ${state.dailyXP || 0} / ${state.dailyGoal || 100} XP · Aktuelle Serie: ${state.streak || 1} Tag(e)</div>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button class="btn-primary" onclick="switchView('training')">🎮 12 Lernspiele</button>
          <button class="btn-secondary" onclick="switchView('wortschatz')">📖 1.500 Wörter</button>
        </div>
      </div>
      <div style="height:10px; background:var(--border); border-radius:99px; overflow:hidden; margin-top:12px;">
        <div style="width:${dailyPct}%; height:100%; background:var(--duo-green); transition:width .3s;"></div>
      </div>
    </div>
    ${unitsHtml || '<div class="card" style="padding:20px;">Lehrplan-Einheiten werden geladen...</div>'}
  `;
}

function startCurriculumLesson(unitIdx, lessonIdx) {
  const units = getCurriculumUnits();
  const unit = units[unitIdx];
  const lesson = unit && unit.lessons ? unit.lessons[lessonIdx] : null;
  if (!lesson) return;

  const questions = lesson.questions || lesson.exercises || [];
  activeLesson = {
    unitTitle: unit.title,
    lesson,
    questions,
    index: 0,
    correct: 0,
    answered: false,
    feedback: null
  };
  renderLessonPlayer();
}

function renderLessonPlayer() {
  const host = document.getElementById('pfad-content') || document.getElementById('view-pfad');
  if (!host || !activeLesson) return;

  const { lesson, questions, index, answered, feedback } = activeLesson;
  if (index >= questions.length) {
    state.completedLessons[lesson.id] = { score: activeLesson.correct, total: questions.length, date: todayISO() };
    const bonus = activeLesson.correct * 15 + 20;
    addXP(bonus);
    host.innerHTML = `
      <div class="card" style="padding:26px; max-width:560px; margin:0 auto; text-align:center;">
        <div style="font-size:3rem; margin-bottom:8px;">🎓</div>
        <h2 style="margin:0 0 6px 0;">Lektion gemeistert!</h2>
        <div style="color:var(--muted); margin-bottom:14px;">${lesson.title}</div>
        <div style="font-size:1.2rem; font-weight:900; color:var(--duo-green-text); margin-bottom:18px;">
          ${activeLesson.correct} von ${questions.length} richtig · +${bonus} XP
        </div>
        <button class="btn-primary" onclick="activeLesson=null; renderCurriculumView();">Zurück zum Lernpfad</button>
      </div>
    `;
    return;
  }

  const q = questions[index];
  const pct = Math.round((index / questions.length) * 100);
  const options = q.options || q.choices || [];

  let interactionHtml = '';
  if (options.length) {
    interactionHtml = options.map((opt, i) => {
      const label = typeof opt === 'string' ? opt : opt.text;
      return `
        <button class="btn-secondary" style="width:100%; text-align:left; padding:13px 16px; margin-bottom:9px; font-size:0.96rem;"
                ${answered ? 'disabled' : ''} onclick="submitLessonMC(${i})">
          <strong>${String.fromCharCode(65 + i)}.</strong> ${label}
        </button>
      `;
    }).join('');
  } else {
    const umlauts = ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'].map(ch =>
      `<button type="button" class="btn-secondary" style="padding:6px 10px; font-weight:800;" onclick="insertLessonUmlaut('${ch}')">${ch}</button>`
    ).join('');
    interactionHtml = `
      <input id="lesson-text-input" type="text" autocomplete="off" spellcheck="false" placeholder="Antwort eingeben..."
             style="width:100%; padding:13px; font-size:1.05rem; font-weight:700; border-radius:12px; border:2px solid var(--border); background:var(--bg); color:var(--text); margin-bottom:10px;"
             ${answered ? 'disabled' : ''} onkeydown="if(event.key==='Enter') submitLessonText();" />
      <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:12px;">${umlauts}</div>
      ${!answered ? `<button class="btn-primary" onclick="submitLessonText()">Prüfen</button>` : ''}
    `;
  }

  host.innerHTML = `
    <div class="card" style="padding:20px; max-width:700px; margin:0 auto;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
        <button class="btn-secondary" style="padding:6px 11px; font-size:0.82rem;" onclick="activeLesson=null; renderCurriculumView();">✕ Beenden</button>
        <span style="font-weight:800; font-size:0.9rem;">${lesson.title} (${index + 1}/${questions.length})</span>
      </div>
      <div style="height:8px; background:var(--border); border-radius:99px; overflow:hidden; margin-bottom:18px;">
        <div style="width:${pct}%; height:100%; background:var(--duo-green);"></div>
      </div>
      ${q.hint ? `<div style="font-size:0.84rem; color:var(--duo-blue); font-weight:800; margin-bottom:6px;">${q.hint}</div>` : ''}
      <div style="font-size:1.15rem; font-weight:900; margin-bottom:16px; line-height:1.4;">${q.prompt || q.question || q.sentence || ''}</div>
      ${interactionHtml}
      ${answered && feedback ? `
        <div style="margin-top:14px; padding:14px; border-radius:12px; border:2px solid ${feedback.ok ? 'var(--duo-green)' : 'var(--duo-red)'}; background:${feedback.ok ? 'var(--duo-green-bg)' : 'var(--duo-red-bg)'};">
          <div style="font-weight:900; margin-bottom:4px;">${feedback.ok ? '✅ Richtig!' : '💡 Nicht ganz'}</div>
          <div style="font-size:0.9rem; margin-bottom:10px;">${feedback.explanation}</div>
          <button class="btn-primary" onclick="activeLesson.index++; activeLesson.answered=false; activeLesson.feedback=null; renderLessonPlayer();">Weiter →</button>
        </div>
      ` : ''}
    </div>
  `;
}

function insertLessonUmlaut(ch) {
  const inp = document.getElementById('lesson-text-input');
  if (!inp || inp.disabled) return;
  inp.value += ch;
  inp.focus();
}

function submitLessonMC(optIdx) {
  if (!activeLesson || activeLesson.answered) return;
  const q = activeLesson.questions[activeLesson.index];
  const options = q.options || q.choices || [];
  const chosen = options[optIdx];
  const chosenText = typeof chosen === 'string' ? chosen : chosen.text;
  const isOk = (typeof q.answer === 'number')
    ? optIdx === q.answer
    : (chosen && chosen.correct) || chosenText === q.answer;

  if (isOk) {
    activeLesson.correct++;
    addXP(10);
  } else {
    logErrorItem({ term: String(q.answerText || chosenText), clue: q.prompt || q.question, sentence: q.sentence || '', rule: q.explanation || '' });
  }
  activeLesson.answered = true;
  activeLesson.feedback = { ok: !!isOk, explanation: q.explanation || `Richtige Antwort: ${typeof q.answer === 'number' ? (options[q.answer]?.text || options[q.answer]) : q.answer}` };
  renderLessonPlayer();
}

function submitLessonText() {
  if (!activeLesson || activeLesson.answered) return;
  const inp = document.getElementById('lesson-text-input');
  if (!inp) return;
  const val = inp.value.trim();
  if (!val) return;
  const q = activeLesson.questions[activeLesson.index];
  const expected = String(q.answer || '').trim();
  const isOk = val === expected;

  if (isOk) {
    activeLesson.correct++;
    addXP(12);
  } else {
    logErrorItem({ term: expected, clue: q.prompt || q.question, sentence: q.sentence || '', rule: q.explanation || '' });
  }
  activeLesson.answered = true;
  activeLesson.feedback = { ok: isOk, explanation: q.explanation || `Richtige Lösung: ${expected}` };
  renderLessonPlayer();
}

// ==================== THEORIE-NACHSCHLAGEWERK ====================
function renderTheorieView() {
  const host = document.getElementById('theorie-content') || document.getElementById('view-theorie');
  if (!host) return;

  const builtInCards = [
    { cat: 'Grammatik', title: 'Satzglieder & die vier Proben', body: '<strong>Umstellprobe:</strong> Was zusammen verschoben werden kann, ist ein Satzglied.<br><strong>Ersatzprobe:</strong> Austausch durch ein Pronomen.<br><strong>Weglassprobe:</strong> Trennt notwendige Ergänzungen von freien Angaben.<br><strong>Klangprobe:</strong> Prüft Stimmigkeit und Satzmelodie.' },
    { cat: 'Grammatik', title: 'Nebensatzarten im Überblick (7. Klasse)', body: '<strong>Kausalsatz (Warum?):</strong> weil, da<br><strong>Konditionalsatz (Unter welcher Bedingung?):</strong> wenn, falls, sofern<br><strong>Konzessivsatz (Trotz welchen Gegengrundes?):</strong> obwohl, obgleich<br><strong>Finalsatz (Wozu?):</strong> damit, um ... zu<br><strong>Konsekutivsatz (Mit welcher Folge?):</strong> sodass, so ..., dass' },
    { cat: 'Grammatik', title: 'Konjunktiv I & II', body: '<strong>Konjunktiv I (indirekte Rede):</strong> Stamm + -e, -est, -e, -en, -et, -en (z. B. <em>er gehe, sie habe, er sei</em>). Bei Gleichheit mit Indikativ → Ersatz durch Konjunktiv II.<br><strong>Konjunktiv II (Wunsch / Irrealis):</strong> Präteritumstamm + Umlaut + -e (<em>käme, ginge, wäre, hätte</em>).' },
    { cat: 'Grammatik', title: 'Vorgangspassiv vs. Zustandspassiv', body: '<strong>Aktiv:</strong> Der Schüler öffnet das Fenster. (Täter im Fokus)<br><strong>Vorgangspassiv:</strong> Das Fenster <em>wird geöffnet</em>. (werden + Partizip II)<br><strong>Zustandspassiv:</strong> Das Fenster <em>ist geöffnet</em>. (sein + Partizip II)' },
    { cat: 'Rechtschreibung', title: 'Groß- und Kleinschreibung & Nominalisierung', body: 'Nach Artikel (<em>das Lesen</em>), verschmolzener Präposition (<em>beim Schreiben, zum Lernen, ins Grüne</em>) oder unbestimmter Mengenangabe (<em>etwas Neues, nichts Gutes, viel Schönes</em>) schreibt man Verben und Adjektive groß.' },
    { cat: 'Rechtschreibung', title: 'das vs. dass & seid vs. seit', body: '<strong>das / dass:</strong> Lässt sich „das“ durch <em>dieses, jenes</em> oder <em>welches</em> ersetzen → ein s. Sonst Konjunktion → <strong>dass</strong>.<br><strong>seid / seit:</strong> Verbform von <em>sein</em> (ihr seid) → <strong>d</strong>. Zeitangabe (seit gestern) → <strong>t</strong>.' },
    { cat: 'Literatur', title: 'Wichtige Stilmittel für die Textanalyse', body: '<strong>Metapher:</strong> Bildlicher Ausdruck ohne „wie“ (<em>ein Meer aus Tränen</em>).<br><strong>Personifikation:</strong> Vermenschlichung (<em>der Wind flüstert</em>).<br><strong>Alliteration:</strong> Gleicher Anlaut (<em>Wind und Wetter</em>).<br><strong>Anapher:</strong> Wiederholung am Satz-/Versanfang.<br><strong>Antithese:</strong> Gegenüberstellung von Gegensätzen.' }
  ];

  const extraRules = (typeof THEORY_TOPICS !== 'undefined' && Array.isArray(THEORY_TOPICS)) ? THEORY_TOPICS : [];
  const allCards = builtInCards.concat(extraRules);

  host.innerHTML = `
    <div class="card" style="padding:18px; margin-bottom:16px;">
      <h2 style="margin:0 0 6px 0; font-size:1.35rem;">📚 Grammatik- & Rechtschreib-Kompendium</h2>
      <div style="font-size:0.9rem; color:var(--muted);">Alle wichtigen Regeln der 7. Klasse Gymnasium kompakt zum Nachschlagen</div>
    </div>
    <div style="display:grid; gap:12px;">
      ${allCards.map(c => `
        <div class="card" style="padding:16px;">
          <span style="display:inline-block; padding:2px 9px; border-radius:99px; font-size:0.75rem; font-weight:800; background:var(--duo-blue-bg); color:var(--duo-blue); margin-bottom:6px;">${c.cat || 'Regel'}</span>
          <h3 style="margin:0 0 8px 0; font-size:1.08rem;">${c.title}</h3>
          <div style="font-size:0.93rem; line-height:1.55;">${c.body || c.content || ''}</div>
        </div>
      `).join('')}
    </div>
  `;
}

// ==================== ADAPTIVER FEHLER-COACH ====================
function renderFehlerView() {
  const host = document.getElementById('fehler-content') || document.getElementById('view-fehler');
  if (!host) return;

  const errs = state.errorBank || [];
  host.innerHTML = `
    <div class="card" style="padding:18px; margin-bottom:16px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
      <div>
        <h2 style="margin:0 0 4px 0; font-size:1.35rem;">🩺 Persönliches Fehler-Training (${errs.length})</h2>
        <div style="font-size:0.88rem; color:var(--muted);">Jeder Fehler aus Lektionen und Spielen landet automatisch hier zum gezielten Wiederholen</div>
      </div>
      ${errs.length > 0 ? `<button class="btn-primary" onclick="startTrainingGame('diktat-meister', state.errorBank, 'Fehler-Kur')">⌨️ Alle Fehler jetzt trainieren</button>` : ''}
    </div>
    ${errs.length === 0 ? `
      <div class="card" style="padding:28px; text-align:center;">
        <div style="font-size:2.5rem; margin-bottom:8px;">🌟</div>
        <div style="font-weight:900; font-size:1.1rem; margin-bottom:4px;">Aktuell keine offenen Fehler!</div>
        <div style="color:var(--muted); font-size:0.9rem;">Starte eine Lektion oder ein Spiel – unsichere Wörter erscheinen hier automatisch.</div>
      </div>
    ` : errs.map((e, idx) => `
      <div class="card" style="padding:14px 16px; margin-bottom:10px; border-left:5px solid var(--duo-red); display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap;">
        <div>
          <div style="font-weight:900; font-size:1.05rem;">${e.term} <span style="font-size:0.78rem; color:var(--duo-red);">(${e.misses}× geübt)</span></div>
          <div style="font-size:0.88rem; color:var(--muted);">${e.clue}</div>
          ${e.rule ? `<div style="font-size:0.82rem; color:var(--duo-blue); margin-top:3px;">${e.rule}</div>` : ''}
        </div>
        <button class="btn-secondary" style="padding:6px 12px; font-size:0.82rem;" onclick="state.errorBank.splice(${idx}, 1); saveState(); renderFehlerView();">✓ Beherrsche ich</button>
      </div>
    `).join('')}
  `;
}

// ==================== KI-WERKSTATT (AUFSATZ- & FOTO-CHECK) ====================
function renderWerkstattView() {
  const host = document.getElementById('werkstatt-content') || document.getElementById('view-werkstatt');
  if (!host) return;

  const hasKey = !!(state.settings && state.settings.apiKey);

  host.innerHTML = `
    <div class="card" style="padding:18px; margin-bottom:16px;">
      <h2 style="margin:0 0 4px 0; font-size:1.35rem;">🤖 KI-Tutor & Heft-Check (Gymnasium Klasse 7)</h2>
      <div style="font-size:0.88rem; color:var(--muted);">
        ${hasKey ? '✅ Gemini KI verbunden – bereit für Aufsatz-Analyse & Foto-Korrektur.' : 'ℹ️ Tipp: Im Bereich „Profil & Admin“ kann dein Mentor den KI-Schlüssel freischalten.'}
      </div>
    </div>

    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(300px, 1fr)); gap:16px;">
      <div class="card" style="padding:18px;">
        <h3 style="margin:0 0 8px 0;">✍️ Aufsatz- & Text-Check</h3>
        <select id="ai-text-type" style="width:100%; padding:10px; border-radius:10px; border:2px solid var(--border); background:var(--bg); color:var(--text); margin-bottom:10px; font-weight:700;">
          <option value="Inhaltsangabe">Inhaltsangabe (Präsens, sachlich)</option>
          <option value="Erörterung / Stellungnahme">Erörterung / Stellungnahme (Argumentation)</option>
          <option value="Charakterisierung">Charakterisierung einer literarischen Figur</option>
          <option value="Gedichtanalyse">Gedichtanalyse & Stilmittel</option>
          <option value="Freier Text / Diktat">Freier Text / Rechtschreib- & Grammatikcheck</option>
        </select>
        <textarea id="ai-text-input" rows="7" placeholder="Füge hier deinen deutschen Text ein..."
                  style="width:100%; padding:12px; border-radius:12px; border:2px solid var(--border); background:var(--bg); color:var(--text); font-size:0.95rem; margin-bottom:10px;"></textarea>
        <button class="btn-primary" onclick="runAITextCheck()">🔍 Text analysieren & korrigieren</button>
      </div>

      <div class="card" style="padding:18px;">
        <h3 style="margin:0 0 8px 0;">📷 Heftseite abfotografieren (iPad / Kamera)</h3>
        <p style="font-size:0.88rem; color:var(--muted); margin-top:0;">Fotografiere deine handschriftliche Übung oder deinen Aufsatz im Heft – die KI liest den Text und erklärt alle Korrekturen.</p>
        <input id="ai-photo-input" type="file" accept="image/*" capture="environment" style="margin-bottom:12px;" onchange="previewAIPhoto(this)" />
        <div id="ai-photo-preview" style="margin-bottom:12px;"></div>
        <button class="btn-primary" onclick="runAIPhotoCheck()">✨ Foto auswerten</button>
      </div>
    </div>

    <div id="ai-feedback-box" class="card" style="padding:18px; margin-top:16px; display:none;"></div>
  `;
}

let uploadedPhotoBase64 = null;
let uploadedPhotoMime = 'image/jpeg';

function previewAIPhoto(input) {
  const file = input.files && input.files[0];
  if (!file) return;
  uploadedPhotoMime = file.type || 'image/jpeg';
  const reader = new FileReader();
  reader.onload = e => {
    const dataUrl = e.target.result;
    uploadedPhotoBase64 = dataUrl.split(',')[1];
    const prev = document.getElementById('ai-photo-preview');
    if (prev) prev.innerHTML = `<img src="${dataUrl}" style="max-width:100%; max-height:220px; border-radius:12px; border:2px solid var(--border);" />`;
  };
  reader.readAsDataURL(file);
}

async function callGeminiAPI(parts) {
  const apiKey = state.settings && state.settings.apiKey;
  if (!apiKey) {
    throw new Error('Kein Gemini API-Schlüssel hinterlegt. Bitte im Admin-Bereich eintragen.');
  }
  const model = state.settings.geminiModel || 'gemini-2.5-flash';
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const resp = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ contents: [{ parts }] })
  });
  if (!resp.ok) {
    const errTxt = await resp.text();
    throw new Error(`API-Fehler (${resp.status}): ${errTxt.slice(0, 180)}`);
  }
  const data = await resp.json();
  return data?.candidates?.[0]?.content?.parts?.[0]?.text || 'Keine Antwort erhalten.';
}

async function runAITextCheck() {
  const textEl = document.getElementById('ai-text-input');
  const typeEl = document.getElementById('ai-text-type');
  const box = document.getElementById('ai-feedback-box');
  if (!textEl || !box) return;

  const text = textEl.value.trim();
  if (!text) return;
  box.style.display = 'block';
  box.innerHTML = '⏳ Analysiere Text auf Gymnasium-Niveau (7. Klasse)...';

  if (!state.settings.apiKey) {
    const words = text.split(/\s+/).length;
    const sentences = text.split(/[.!?]+/).filter(Boolean).length;
    box.innerHTML = `
      <h3 style="margin-top:0;">📊 Basis-Textanalyse (Offline-Modus)</h3>
      <p><strong>Wortanzahl:</strong> ${words} Wörter · <strong>Sätze:</strong> ${sentences} · <strong>Ø Satzlänge:</strong> ${sentences ? Math.round(words / sentences) : 0} Wörter</p>
      <p>Prüfe besonders: 1) Steht bei einer Inhaltsangabe alles im <strong>Präsens</strong>? 2) Sind alle Nebensätze (<em>weil, dass, obwohl, die/der/das</em>) mit <strong>Kommas</strong> abgetrennt? 3) Wurden Nominalisierungen (<em>beim Lesen, etwas Gutes</em>) großgeschrieben?</p>
      <div style="font-size:0.84rem; color:var(--muted);">Für eine vollständige KI-Korrektur muss im Admin-Bereich der Gemini API-Schlüssel hinterlegt sein.</div>
    `;
    return;
  }

  try {
    const prompt = `Du bist ein freundlicher, motivierender Deutschlehrer am deutschen Gymnasium (7. Klasse). Analysiere den folgenden Schülertext (Textsorte: ${typeEl.value}). Gliedere deine Rückmeldung übersichtlich in: 1) Was schon sehr gut gelungen ist, 2) Rechtschreibung & Zeichensetzung (mit kurzer Regel), 3) Grammatik & Stil, 4) Korrigierte Musterfassung.\n\nSchülertext:\n${text}`;
    const reply = await callGeminiAPI([{ text: prompt }]);
    addXP(25);
    box.innerHTML = `<h3 style="margin-top:0;">✅ KI-Rückmeldung (+25 XP)</h3><div style="white-space:pre-wrap; line-height:1.55;">${reply.replace(/</g, '&lt;')}</div>`;
  } catch (err) {
    box.innerHTML = `<div style="color:var(--duo-red); font-weight:800;">⚠️ ${err.message}</div>`;
  }
}

async function runAIPhotoCheck() {
  const box = document.getElementById('ai-feedback-box');
  if (!box) return;
  if (!uploadedPhotoBase64) {
    alert('Bitte wähle zuerst ein Foto deiner Heftseite aus.');
    return;
  }
  box.style.display = 'block';
  box.innerHTML = '⏳ Lese Handschrift aus und prüfe den Text...';

  try {
    const prompt = 'Du bist ein geduldiger Deutschlehrer für die 7. Klasse Gymnasium. Lies den handschriftlichen deutschen Text auf dem Bild ab, gib ihn kurz wieder und erkläre anschließend freundlich alle Rechtschreib-, Komma- und Grammatikfehler mit passenden Regeln.';
    const reply = await callGeminiAPI([
      { text: prompt },
      { inlineData: { mimeType: uploadedPhotoMime, data: uploadedPhotoBase64 } }
    ]);
    addXP(30);
    box.innerHTML = `<h3 style="margin-top:0;">📷 Heft-Auswertung (+30 XP)</h3><div style="white-space:pre-wrap; line-height:1.55;">${reply.replace(/</g, '&lt;')}</div>`;
  } catch (err) {
    box.innerHTML = `<div style="color:var(--duo-red); font-weight:800;">⚠️ ${err.message}</div>`;
  }
}

async function generateCustomAIDeck(topic) {
  try {
    const prompt = `Erstelle genau 10 Lernkarten für Deutsch 7. Klasse Gymnasium zum Thema "${topic}". Antworte NUR als valides JSON-Array ohne Markdown-Codeblock mit Objekten im Format: {"term":"...","clue":"...","wrong":"...","sentence":"... mit ___ ...","rule":"..."}`;
    const raw = await callGeminiAPI([{ text: prompt }]);
    const cleaned = raw.replace(/```json|```/g, '').trim();
    const items = JSON.parse(cleaned);
    if (Array.isArray(items) && items.length >= 4) {
      const normalized = items.map((it, i) => ({
        id: 'ai-' + Date.now() + '-' + i,
        cat: 'grammatik',
        term: it.term,
        cleanTerm: it.term,
        clue: it.clue,
        wrong: it.wrong || (it.term + 'h'),
        sentence: it.sentence,
        sentenceWords: it.sentence.replace('___', it.term).split(/\s+/),
        rule: it.rule || topic
      }));
      state.customDecks.push({ title: topic, items: normalized });
      saveState();
      if (typeof startTrainingGame === 'function') {
        startTrainingGame('sprint-def', normalized, `KI-Deck: ${topic}`);
      }
    }
  } catch (err) {
    alert('KI-Deck konnte nicht erstellt werden: ' + err.message);
  }
}

// ==================== PROFIL, CLOUD-SYNC & ADMIN-BEREICH ====================
function getFirebaseEndpoint() {
  const base = (state.settings?.firebaseUrl || '').trim().replace(/\/+$/, '');
  const secret = (state.settings?.firebaseSecret || '').trim();
  if (!base || secret.length < 12) return '';
  return `${base}/vault/${encodeURIComponent(secret)}/SCHUELER-7G.json`;
}

async function pushToCloud() {
  const url = getFirebaseEndpoint();
  const badge = document.getElementById('cloud-status');
  if (!url) {
    if (badge) badge.textContent = '💾 Lokal aktiv';
    return;
  }
  try {
    const payload = {
      xp: state.xp,
      streak: state.streak,
      dailyXP: state.dailyXP,
      dailyGoal: state.dailyGoal,
      lastActiveDate: state.lastActiveDate,
      completedLessons: state.completedLessons,
      errorBank: state.errorBank,
      masteredVocab: state.masteredVocab,
      gameHighScores: state.gameHighScores,
      updatedAt: Date.now()
    };
    const res = await fetch(url, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    if (badge) badge.textContent = '☁️ Cloud synchronisiert';
  } catch (e) {
    if (badge) badge.textContent = '⚠️ Cloud-Fehler';
  }
}

async function pullFromCloud(silent = true) {
  const url = getFirebaseEndpoint();
  const badge = document.getElementById('cloud-status');
  if (!url) {
    if (badge) badge.textContent = '💾 Lokal aktiv';
    return;
  }
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const remote = await res.json();
    if (remote) {
      state.xp = Math.max(state.xp || 0, remote.xp || 0);
      state.streak = Math.max(state.streak || 1, remote.streak || 1);
      if (remote.dailyGoal) state.dailyGoal = remote.dailyGoal;
      state.completedLessons = { ...state.completedLessons, ...(remote.completedLessons || {}) };
      state.masteredVocab = { ...state.masteredVocab, ...(remote.masteredVocab || {}) };
      state.gameHighScores = { ...state.gameHighScores, ...(remote.gameHighScores || {}) };
      if (Array.isArray(remote.errorBank)) {
        const mergedMap = new Map();
        [...(state.errorBank || []), ...remote.errorBank].forEach(item => {
          if (item && item.term) mergedMap.set(item.term, item);
        });
        state.errorBank = Array.from(mergedMap.values());
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      updateTopStats();
      switchView(currentView || 'pfad');
    }
    if (badge) badge.textContent = '☁️ Cloud synchronisiert';
    if (!silent) alert('✅ Lernstand erfolgreich aus der Cloud aktualisiert!');
  } catch (e) {
    if (badge) badge.textContent = '⚠️ Offline-Modus';
    if (!silent) alert('❌ Cloud-Verbindung fehlgeschlagen. Prüfe URL, Secret-Token und Firebase-Regeln.');
  }
}

function applySetupHashIfPresent() {
  const hash = window.location.hash || '';
  if (!hash.startsWith('#setup=')) return false;
  try {
    const encoded = hash.slice('#setup='.length);
    const cfg = JSON.parse(decodeURIComponent(escape(atob(encoded))));
    if (cfg.firebaseUrl) state.settings.firebaseUrl = cfg.firebaseUrl.trim();
    if (cfg.firebaseSecret) state.settings.firebaseSecret = cfg.firebaseSecret.trim();
    if (cfg.apiKey) state.settings.apiKey = cfg.apiKey.trim();
    if (cfg.geminiModel) state.settings.geminiModel = cfg.geminiModel;
    if (cfg.dailyGoal) state.dailyGoal = Number(cfg.dailyGoal) || 100;
    if (cfg.pin) state.settings.pin = String(cfg.pin);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    history.replaceState(null, '', window.location.pathname + window.location.search);
    return true;
  } catch (e) {
    return false;
  }
}

function copyIpadSetupLink() {
  const payload = {
    firebaseUrl: state.settings.firebaseUrl || '',
    firebaseSecret: state.settings.firebaseSecret || '',
    apiKey: state.settings.apiKey || '',
    geminiModel: state.settings.geminiModel || 'gemini-2.5-flash',
    dailyGoal: state.dailyGoal || 100,
    pin: state.settings.pin || '2468'
  };
  const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
  const baseUrl = window.location.origin + window.location.pathname;
  const setupLink = `${baseUrl}#setup=${encoded}`;
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(setupLink);
    alert('✅ Einrichtungs-Link für das iPad kopiert!\n\nÖffne diesen Link einmal im Safari auf dem iPad – alle Schlüssel werden dort sicher gespeichert und sofort aus der Adresszeile entfernt.');
  } else {
    prompt('Kopiere diesen Einrichtungs-Link für das iPad:', setupLink);
  }
}

function unlockAdminPanel() {
  const entered = prompt('Admin-PIN eingeben (Standard: 2468):');
  if (entered === null) return;
  if (entered.trim() === String(state.settings?.pin || '2468')) {
    adminUnlocked = true;
    renderProfilView();
  } else {
    alert('❌ Falscher PIN.');
  }
}

function exportBackupJSON() {
  const safeCopy = structuredClone(state);
  delete safeCopy.settings.apiKey;
  delete safeCopy.settings.firebaseSecret;
  const blob = new Blob([JSON.stringify(safeCopy, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `deutsch-trainer-lernstand-${todayISO()}.json`;
  a.click();
}

function importBackupJSON(fileInput) {
  const file = fileInput.files && fileInput.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    try {
      const parsed = JSON.parse(e.target.result);
      const keepSettings = { ...state.settings };
      state = { ...structuredClone(DEFAULT_STATE), ...parsed, settings: { ...keepSettings, ...(parsed.settings || {}) } };
      applyTheme();
      saveState();
      alert('✅ Lernstand geladen!');
      renderProfilView();
    } catch (err) {
      alert('❌ Fehler beim Lesen der JSON-Datei.');
    }
  };
  reader.readAsText(file);
}

function renderProfilView() {
  const host = document.getElementById('profil-content') || document.getElementById('view-profil');
  if (!host) return;

  const vocabDone = Object.keys(state.masteredVocab || {}).length;
  const lessonsDone = Object.keys(state.completedLessons || {}).length;
  const cloudConfigured = !!getFirebaseEndpoint();

  const adminHtml = !adminUnlocked ? `
    <div class="card" style="padding:18px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
      <div>
        <h3 style="margin:0 0 4px 0;">🔐 Admin-Bereich (Nur für Mentor)</h3>
        <div style="font-size:0.86rem; color:var(--muted);">API-Schlüssel, Datenbank-Anbindung, Tagesziel &amp; iPad-Einrichtung</div>
      </div>
      <button class="btn-primary" onclick="unlockAdminPanel()">PIN eingeben &amp; öffnen</button>
    </div>
  ` : `
    <div class="card" style="padding:18px; border:2px solid var(--duo-blue);">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:12px;">
        <h3 style="margin:0;">🛠️ Admin-Konfiguration (Nur lokal auf diesem Gerät gespeichert)</h3>
        <button class="btn-secondary" style="padding:6px 11px; font-size:0.82rem;" onclick="adminUnlocked=false; renderProfilView();">🔒 Sperren</button>
      </div>

      <div style="display:grid; gap:11px; max-width:560px;">
        <label style="font-size:0.86rem; font-weight:700;">
          Firebase Realtime Database URL:
          <input id="cfg-fb-url" type="url" value="${state.settings.firebaseUrl || ''}" placeholder="https://dein-projekt-default-rtdb.europe-west1.firebasedatabase.app"
                 style="width:100%; margin-top:4px; padding:10px; border-radius:10px; border:2px solid var(--border); background:var(--bg); color:var(--text);" />
        </label>

        <label style="font-size:0.86rem; font-weight:700;">
          Geheimer Datenbank-Token (mind. 12 Zeichen, z. B. dc-7g-k9m4x8p2q7):
          <input id="cfg-fb-secret" type="password" value="${state.settings.firebaseSecret || ''}" placeholder="Mindestens 12 Zeichen..."
                 style="width:100%; margin-top:4px; padding:10px; border-radius:10px; border:2px solid var(--border); background:var(--bg); color:var(--text);" />
        </label>

        <label style="font-size:0.86rem; font-weight:700;">
          Gemini API-Schlüssel (für Aufsatz- &amp; Foto-Korrektur):
          <input id="cfg-api-key" type="password" value="${state.settings.apiKey || ''}" placeholder="AIza..."
                 style="width:100%; margin-top:4px; padding:10px; border-radius:10px; border:2px solid var(--border); background:var(--bg); color:var(--text);" />
        </label>

        <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">
          <label style="font-size:0.86rem; font-weight:700;">
            KI-Modell:
            <select id="cfg-model" style="width:100%; margin-top:4px; padding:10px; border-radius:10px; border:2px solid var(--border); background:var(--bg); color:var(--text);">
              <option value="gemini-2.5-flash" ${state.settings.geminiModel === 'gemini-2.5-flash' ? 'selected' : ''}>Gemini 2.5 Flash</option>
              <option value="gemini-2.5-pro" ${state.settings.geminiModel === 'gemini-2.5-pro' ? 'selected' : ''}>Gemini 2.5 Pro</option>
            </select>
          </label>

          <label style="font-size:0.86rem; font-weight:700;">
            Tagesziel (XP):
            <input id="cfg-daily-goal" type="number" min="20" max="500" step="10" value="${state.dailyGoal || 100}"
                   style="width:100%; margin-top:4px; padding:10px; border-radius:10px; border:2px solid var(--border); background:var(--bg); color:var(--text);" />
          </label>
        </div>

        <label style="font-size:0.86rem; font-weight:700;">
          Neuer Admin-PIN:
          <input id="cfg-pin" type="text" maxlength="8" value="${state.settings.pin || '2468'}"
                 style="width:160px; display:block; margin-top:4px; padding:10px; border-radius:10px; border:2px solid var(--border); background:var(--bg); color:var(--text);" />
        </label>

        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:6px;">
          <button class="btn-primary" onclick="saveMentorSettings()">💾 Speichern &amp; verbinden</button>
          <button class="btn-secondary" onclick="copyIpadSetupLink()">🔗 Setup-Link für iPad kopieren</button>
          <button class="btn-secondary" onclick="pullFromCloud(false)">🔄 Stand vom iPad abrufen</button>
        </div>
      </div>
    </div>
  `;

  host.innerHTML = `
    <div class="card" style="padding:18px; margin-bottom:16px;">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
        <div>
          <h2 style="margin:0 0 4px 0; font-size:1.35rem;">👤 Schüler-Fortschritt (SCHUELER-7G)</h2>
          <div style="font-size:0.88rem; color:var(--muted);">
            Sync-Status: <strong>${cloudConfigured ? '☁️ Mit geschützter Cloud verbunden' : '💾 Nur lokal auf diesem Gerät'}</strong>
          </div>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          ${cloudConfigured ? `<button class="btn-secondary" onclick="pullFromCloud(false)">🔄 Abgleichen</button>` : ''}
          <button class="btn-secondary" onclick="toggleDarkMode()">${state.settings.darkMode ? '☀️ Heller Modus' : '🌙 Dunkler Modus'}</button>
        </div>
      </div>

      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(150px, 1fr)); gap:10px; margin-top:16px;">
        <div class="card" style="padding:12px; background:var(--duo-blue-bg);">
          <div style="font-size:1.3rem; font-weight:900; color:var(--duo-blue);">${state.xp || 0} XP</div>
          <div style="font-size:0.8rem; color:var(--muted);">Gesamtpunkte</div>
        </div>
        <div class="card" style="padding:12px; background:var(--duo-green-bg);">
          <div style="font-size:1.3rem; font-weight:900; color:var(--duo-green-text);">${lessonsDone}</div>
          <div style="font-size:0.8rem; color:var(--muted);">Lektionen erledigt</div>
        </div>
        <div class="card" style="padding:12px; background:var(--duo-purple-bg);">
          <div style="font-size:1.3rem; font-weight:900; color:var(--duo-purple-dark);">${vocabDone} / 1.500</div>
          <div style="font-size:0.8rem; color:var(--muted);">Wörter gelernt</div>
        </div>
        <div class="card" style="padding:12px; background:var(--duo-orange-bg);">
          <div style="font-size:1.3rem; font-weight:900; color:var(--duo-orange);">${state.streak || 1} Tage</div>
          <div style="font-size:0.8rem; color:var(--muted);">Lernserie</div>
        </div>
      </div>

      <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:14px;">
        <button class="btn-secondary" style="font-size:0.82rem;" onclick="exportBackupJSON()">💾 Lernstand sichern (JSON)</button>
        <label class="btn-secondary" style="font-size:0.82rem; cursor:pointer; display:inline-flex; align-items:center;">
          📂 Lernstand laden <input type="file" accept=".json" style="display:none;" onchange="importBackupJSON(this)" />
        </label>
      </div>
    </div>

    ${adminHtml}
  `;
}

function saveMentorSettings() {
  const fbUrlInp = document.getElementById('cfg-fb-url');
  const fbSecInp = document.getElementById('cfg-fb-secret');
  const keyInp = document.getElementById('cfg-api-key');
  const modInp = document.getElementById('cfg-model');
  const goalInp = document.getElementById('cfg-daily-goal');
  const pinInp = document.getElementById('cfg-pin');

  if (fbUrlInp) state.settings.firebaseUrl = fbUrlInp.value.trim();
  if (fbSecInp) state.settings.firebaseSecret = fbSecInp.value.trim();
  if (keyInp) state.settings.apiKey = keyInp.value.trim();
  if (modInp) state.settings.geminiModel = modInp.value;
  if (goalInp) state.dailyGoal = Math.max(20, Number(goalInp.value) || 100);
  if (pinInp && pinInp.value.trim().length >= 4) state.settings.pin = pinInp.value.trim();

  saveState();
  pullFromCloud(true);
  renderProfilView();
  alert('✅ Einstellungen gespeichert! Keine Schlüssel sind im GitHub-Code hinterlegt.');
}

// ==================== INITIALISIERUNG ====================
document.addEventListener('DOMContentLoaded', () => {
  const configuredViaLink = applySetupHashIfPresent();
  applyTheme();
  updateTopStats();

  document.querySelectorAll('[data-view]').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-view');
      if (target) switchView(target);
    });
  });

  switchView('pfad');
  pullFromCloud(true);

  if (configuredViaLink) {
    alert('✅ iPad erfolgreich eingerichtet! Cloud-Sync und KI-Coach sind jetzt aktiv.');
  }
});

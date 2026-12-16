// ============================================================================
// Daniel DeutschCoach · Lern-Engine, 30 Trainings pro Thema & Cloud-Sync
// ============================================================================

const STORAGE_PREFIX = "daniel_deutschcoach_v6_";
const SOUND_PREF_KEY = "daniel_deutschcoach_sound_v1";
const THEME_PREF_KEY = "daniel_deutschcoach_theme_v1";
const LAST_TRAINING_MODE_KEY = "daniel_deutschcoach_training_mode_v1";
const TRAININGS_PER_SUBTOPIC = 30;
const MODULE_TRAINING_TARGET = 90;

const DEFAULT_SYNC_CONFIG = {
  provider: "supabase",
  endpoint: "",
  apiKey: "",
  autoSync: true
};

let appState = {
  profileCode: "SCHUELER-7G",
  studentName: "Daniel",
  gradeFocus: "kl7",
  xp: 0,
  streak: 1,
  dailyGoalXp: 60,
  todayXp: 0,
  lastActiveDate: getTodayStr(),
  completedTrainings: {}, // subId -> array of completed training numbers (1..30)
  subtopicStars: {},      // subId -> best stars (0..3)
  mistakes: {},           // questionId -> mistake record
  chatHistory: [],
  syncConfig: { ...DEFAULT_SYNC_CONFIG },
  lastSyncAt: null,
  lastSyncStatus: "local"
};

let soundEnabled = true;
let darkModeEnabled = false;
let audioCtx = null;

let activeTab = "lernpfad";
let activePathGrade = "kl7";
let activeTheoryGrade = "kl7";
let activeInhaltGrade = "kl7";
let activeVocabGrade = "all";
let activeVocabCategory = "all";
let activeVocabTheme = "all";
let activeVocabSearch = "";

let sessionState = null;
let pendingTrainingSession = null;

// --------------------------------------------------------------------------
// Hilfsfunktionen & Datum
// --------------------------------------------------------------------------
function getTodayStr() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function getYesterdayStr() {
  const d = new Date(Date.now() - 86400000);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "\u0026amp;")
    .replace(/</g, "\u0026lt;")
    .replace(/>/g, "\u0026gt;")
    .replace(/"/g, "\u0026quot;")
    .replace(/'/g, "\u0026#39;");
}

function normalizeAnswer(str) {
  return String(str ?? "")
    .toLowerCase()
    .replace(/[.,!?;:„“"']/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function showToast(message, type = "info") {
  const container = document.getElementById("toast-container");
  if (!container) return;
  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add("toast-out");
    setTimeout(() => toast.remove(), 260);
  }, 2800);
}

// --------------------------------------------------------------------------
// Curriculum- & Bridge-Helfer (MODULES <-> Engine & Lernspiele)
// --------------------------------------------------------------------------
function normalizeSubtopicObject(rawSub) {
  const firstExample =
    rawSub.example ||
    (rawSub.theory &&
      Array.isArray(rawSub.theory.examples) &&
      rawSub.theory.examples[0] &&
      rawSub.theory.examples[0].ok) ||
    "";
  return {
    ...rawSub,
    focus: rawSub.focus || rawSub.subtitle || "",
    rule: rawSub.rule || (rawSub.theory && rawSub.theory.rule) || "",
    example: firstExample
  };
}

function getModulesByGrade(gradeKey) {
  const rawList =
    (typeof MODULES !== "undefined" && Array.isArray(MODULES) && MODULES) ||
    (typeof window.MODULES !== "undefined" && Array.isArray(window.MODULES) && window.MODULES) ||
    [];
  const target = gradeKey === "kl6" || gradeKey === "6" ? "6" : "7";
  return rawList
    .filter((m) => String(m.grade) === target)
    .map((m) => ({
      ...m,
      goal: m.goal || m.subtitle || "",
      theorySummary: m.theorySummary || m.subtitle || "",
      subtopics: (m.subtopics || []).map(normalizeSubtopicObject)
    }));
}

function findSubtopicById(subId) {
  const rawList =
    (typeof MODULES !== "undefined" && Array.isArray(MODULES) && MODULES) ||
    (typeof window.MODULES !== "undefined" && Array.isArray(window.MODULES) && window.MODULES) ||
    [];
  for (const rawMod of rawList) {
    const mod = {
      ...rawMod,
      goal: rawMod.goal || rawMod.subtitle || "",
      theorySummary: rawMod.theorySummary || rawMod.subtitle || ""
    };
    for (const rawSub of rawMod.subtopics || []) {
      if (rawSub.id === subId) {
        return { mod, sub: normalizeSubtopicObject(rawSub) };
      }
    }
  }
  return null;
}

window.playSoundEffect = (kind) => playUiSound(kind);

window.awardXP = (amount) => {
  const pts = Number(amount) || 0;
  appState.xp = (appState.xp || 0) + pts;
  appState.todayXp = (appState.todayXp || 0) + pts;
  appState.lastActiveDate = getTodayStr();
  saveState(true);
};

window.recordWeakness = ({ topic, question, answer, explanation }) => {
  const key = `game__${String(question || "").slice(0, 60)}`;
  appState.mistakes[key] = {
    subId: "minigame",
    topic: topic || "Lernspiel",
    question: {
      id: key,
      type: "gap",
      topic: topic || "Lernspiel",
      prompt: question,
      answer,
      rule: explanation || ""
    },
    wrongCount: ((appState.mistakes[key] && appState.mistakes[key].wrongCount) || 0) + 1,
    updatedAt: getTodayStr()
  };
  saveState(false);
};

window.speakGermanWord = (text) => {
  if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") {
    showToast("Sprachausgabe wird von diesem Browser leider nicht unterstützt.", "info");
    return;
  }
  try {
    window.speechSynthesis.cancel();
    let cleaned = String(text ?? "")
      // Удаляем markdown жирный/курсив
      .replace(/\*{1,3}/g, "")
      // Раскрываем квадратные скобки [Satzglied] -> Satzglied
      .replace(/\[([^\]]+)\]/g, "$1")
      // Убираем пропуски типа _____ чтобы синтезатор не читал "Unterstrich"
      .replace(/_{2,}/g, " ")
      // Убираем лишние кавычки и заменяем на естественную речь
      .replace(/[„“"‚‘»«]/g, " ")
      // Сжимаем пробелы
      .replace(/\s+/g, " ")
      .trim();

    if (!cleaned) return;

    const utter = new SpeechSynthesisUtterance(cleaned);
    utter.lang = "de-DE";
    utter.rate = 0.95; // Чуть более разборчивый темп для учебного процесса
    window.speechSynthesis.speak(utter);
  } catch (_) {
    showToast("Sprachausgabe konnte nicht gestartet werden.", "info");
  }
};

// --------------------------------------------------------------------------
// Ton- und Design-Einstellungen (Hell-/Dunkelmodus + Web Audio)
// --------------------------------------------------------------------------
function loadPreferences() {
  try {
    const savedSound = localStorage.getItem(SOUND_PREF_KEY);
    if (savedSound !== null) soundEnabled = savedSound === "true";
    const savedTheme = localStorage.getItem(THEME_PREF_KEY);
    if (savedTheme !== null) darkModeEnabled = savedTheme === "true";
  } catch (_) {}
  applyTheme();
  updateSoundButtons();
}

function applyTheme() {
  document.body.classList.toggle("dark-mode", darkModeEnabled);
  const iconEl = document.getElementById("sidebar-theme-icon");
  const labelEl = document.getElementById("sidebar-theme-label");
  if (iconEl) iconEl.textContent = darkModeEnabled ? "☀️" : "🌙";
  if (labelEl) labelEl.textContent = darkModeEnabled ? "HELLMODUS" : "DUNKELMODUS";
  document.querySelectorAll(".mobile-theme-icon").forEach((el) => {
    el.textContent = darkModeEnabled ? "☀️" : "🌙";
  });
}

function toggleDarkMode() {
  darkModeEnabled = !darkModeEnabled;
  try {
    localStorage.setItem(THEME_PREF_KEY, String(darkModeEnabled));
  } catch (_) {}
  applyTheme();
  playUiSound("click");
  showToast(darkModeEnabled ? "Dunkelmodus aktiviert 🌙" : "Hellmodus aktiviert ☀️", "info");
}

function updateSoundButtons() {
  const iconEl = document.getElementById("sidebar-sound-icon");
  const labelEl = document.getElementById("sidebar-sound-label");
  if (iconEl) iconEl.textContent = soundEnabled ? "🔊" : "🔇";
  if (labelEl) labelEl.textContent = soundEnabled ? "TON AN" : "TON AUS";
  document.querySelectorAll(".top-sound-icon, .mobile-sound-icon").forEach((el) => {
    el.textContent = soundEnabled ? "🔊" : "🔇";
  });
}

function toggleSoundEffects() {
  soundEnabled = !soundEnabled;
  try {
    localStorage.setItem(SOUND_PREF_KEY, String(soundEnabled));
  } catch (_) {}
  updateSoundButtons();
  if (soundEnabled) playUiSound("correct");
  showToast(soundEnabled ? "Soundeffekte eingeschaltet 🔊" : "Soundeffekte stummgeschaltet 🔇", "info");
}

function playUiSound(kind) {
  if (!soundEnabled) return;
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === "suspended") audioCtx.resume();

    const now = audioCtx.currentTime;
    const playTone = (freq, startOffset, duration, type = "triangle", gainPeak = 0.12) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now + startOffset);
      gain.gain.setValueAtTime(0.0001, now + startOffset);
      gain.gain.exponentialRampToValueAtTime(gainPeak, now + startOffset + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + startOffset);
      osc.stop(now + startOffset + duration + 0.02);
    };

    if (kind === "click") playTone(520, 0, 0.06, "sine", 0.07);
    else if (kind === "kick") {
      playTone(170, 0, 0.11, "sine", 0.18);
      playTone(620, 0.03, 0.08, "triangle", 0.1);
    } else if (kind === "correct") {
      playTone(523.25, 0, 0.11, "triangle", 0.13);
      playTone(659.25, 0.08, 0.12, "triangle", 0.13);
      playTone(783.99, 0.16, 0.18, "triangle", 0.14);
    } else if (kind === "wrong") {
      playTone(233.08, 0, 0.16, "sawtooth", 0.09);
      playTone(185.0, 0.12, 0.22, "sawtooth", 0.09);
    } else if (kind === "complete") {
      playTone(523.25, 0, 0.12, "triangle", 0.14);
      playTone(659.25, 0.1, 0.12, "triangle", 0.14);
      playTone(783.99, 0.2, 0.12, "triangle", 0.14);
      playTone(1046.5, 0.3, 0.28, "triangle", 0.16);
    }
  } catch (_) {}
}

function kickBrandBall() {
  playUiSound("kick");
  const logo = document.getElementById("brand-d-logo");
  if (!logo) return;
  logo.classList.remove("is-kicked");
  void logo.offsetWidth;
  logo.classList.add("is-kicked");
}

// --------------------------------------------------------------------------
// Fortschrittskennzahlen (30 Trainings pro Thema / 90 pro Modul)
// --------------------------------------------------------------------------
function getCompletedRoundsForSubtopic(subId) {
  const arr = appState.completedTrainings && appState.completedTrainings[subId];
  if (!Array.isArray(arr)) return [];
  return [...new Set(arr.map((n) => Number(n)).filter((n) => n >= 1 && n <= TRAININGS_PER_SUBTOPIC))].sort((a, b) => a - b);
}

function getSubtopicTrainingCount(subId) {
  return Math.min(TRAININGS_PER_SUBTOPIC, getCompletedRoundsForSubtopic(subId).length);
}

function getNextRecommendedRound(subId) {
  const done = new Set(getCompletedRoundsForSubtopic(subId));
  for (let r = 1; r <= TRAININGS_PER_SUBTOPIC; r++) {
    if (!done.has(r)) return r;
  }
  return 1;
}

function getModuleCompletedTrainings(mod) {
  if (!mod || !Array.isArray(mod.subtopics)) return 0;
  return mod.subtopics.reduce((sum, sub) => sum + getSubtopicTrainingCount(sub.id), 0);
}

function getModuleMaxTrainings(mod) {
  return MODULE_TRAINING_TARGET;
}

function isModuleMastered(mod) {
  return getModuleCompletedTrainings(mod) >= getModuleMaxTrainings(mod);
}

function countCompletedModules(gradeKey) {
  const list = getModulesByGrade(gradeKey);
  return list.filter((m) => isModuleMastered(m)).length;
}

// --------------------------------------------------------------------------
// Profil & Speicherverwaltung
// --------------------------------------------------------------------------
function sanitizeProfileCode(raw) {
  const cleaned = String(raw || "SCHUELER-7G")
    .toUpperCase()
    .replace(/[^A-Z0-9_-]/g, "")
    .slice(0, 24);
  return cleaned || "SCHUELER-7G";
}

function storageKeyFor(code) {
  return `${STORAGE_PREFIX}${sanitizeProfileCode(code)}`;
}

function migrateCompletedTrainings(rawCompleted, rawStars) {
  const migrated = {};
  if (rawCompleted && typeof rawCompleted === "object") {
    for (const [subId, val] of Object.entries(rawCompleted)) {
      if (Array.isArray(val)) {
        migrated[subId] = [...new Set(val.map(Number).filter((n) => n >= 1 && n <= TRAININGS_PER_SUBTOPIC))];
      } else if (typeof val === "number" && val > 0) {
        const count = Math.min(TRAININGS_PER_SUBTOPIC, Math.round(val));
        migrated[subId] = Array.from({ length: count }, (_, i) => i + 1);
      } else if (val === true) {
        const stars = (rawStars && rawStars[subId]) || 1;
        const count = stars >= 3 ? TRAININGS_PER_SUBTOPIC : Math.min(TRAININGS_PER_SUBTOPIC, stars * 10);
        migrated[subId] = Array.from({ length: count }, (_, i) => i + 1);
      }
    }
  }
  return migrated;
}

function loadStateForProfile(code) {
  const safeCode = sanitizeProfileCode(code);
  const fresh = {
    profileCode: safeCode,
    studentName: safeCode.includes("6") ? "Lukas" : "Daniel",
    gradeFocus: safeCode.includes("6") ? "kl6" : "kl7",
    xp: 0,
    streak: 1,
    dailyGoalXp: 60,
    todayXp: 0,
    lastActiveDate: getTodayStr(),
    completedTrainings: {},
    subtopicStars: {},
    mistakes: {},
    chatHistory: [],
    syncConfig: { ...DEFAULT_SYNC_CONFIG },
    lastSyncAt: null,
    lastSyncStatus: "local"
  };

  try {
    const raw = localStorage.getItem(storageKeyFor(safeCode));
    if (raw) {
      const parsed = JSON.parse(raw);
      appState = {
        ...fresh,
        ...parsed,
        profileCode: safeCode,
        syncConfig: { ...DEFAULT_SYNC_CONFIG, ...(parsed.syncConfig || {}) },
        subtopicStars: parsed.subtopicStars || {},
        mistakes: parsed.mistakes || {},
        chatHistory: Array.isArray(parsed.chatHistory) ? parsed.chatHistory : []
      };
      appState.completedTrainings = migrateCompletedTrainings(parsed.completedTrainings, appState.subtopicStars);
    } else {
      appState = fresh;
    }
  } catch (_) {
    appState = fresh;
  }

  const today = getTodayStr();
  if (appState.lastActiveDate !== today) {
    if (appState.lastActiveDate === getYesterdayStr() && appState.todayXp > 0) {
      appState.streak = (appState.streak || 1) + 1;
    } else if (appState.lastActiveDate && appState.todayXp === 0) {
      appState.streak = 1;
    }
    appState.todayXp = 0;
    appState.lastActiveDate = today;
  }

  try {
    localStorage.setItem(`${STORAGE_PREFIX}active_profile`, safeCode);
  } catch (_) {}
}

function saveState(triggerCloud = true) {
  try {
    localStorage.setItem(storageKeyFor(appState.profileCode), JSON.stringify(appState));
  } catch (_) {}
  updateShellStats();
  if (triggerCloud && appState.syncConfig && appState.syncConfig.autoSync && appState.syncConfig.endpoint) {
    syncNow(true);
  }
}

function switchProfileCode(newCode) {
  const safe = sanitizeProfileCode(newCode);
  if (!safe) return;
  saveState(false);
  loadStateForProfile(safe);
  activePathGrade = appState.gradeFocus || "kl7";
  activeTheoryGrade = appState.gradeFocus || "kl7";
  activeInhaltGrade = appState.gradeFocus || "kl7";
  saveState(false);
  renderCurrentTab();
  showToast(`Profil „${safe}“ geladen`, "success");
}

function listKnownProfiles() {
  const codes = new Set(["SCHUELER-7G", "SCHUELER-6G", appState.profileCode]);
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith(STORAGE_PREFIX) && k !== `${STORAGE_PREFIX}active_profile`) {
        codes.add(k.slice(STORAGE_PREFIX.length));
      }
    }
  } catch (_) {}
  return [...codes];
}

// --------------------------------------------------------------------------
// Cloud-Synchronisation (Supabase REST / Custom Webhook)
// --------------------------------------------------------------------------
async function syncNow(silent = false) {
  const cfg = appState.syncConfig || DEFAULT_SYNC_CONFIG;
  const pill = document.getElementById("sync-status-pill");
  const sideLabel = document.getElementById("sidebar-sync-label");

  if (!cfg.endpoint) {
    appState.lastSyncStatus = "local";
    if (pill) {
      pill.textContent = "• Lokal aktiv";
      pill.className = "pill-badge pill-gray";
    }
    if (sideLabel) sideLabel.textContent = "• Lokal aktiv";
    if (!silent) showToast("Lokaler Speicher aktiv. Für Cloud-Sync URL in Profil & Admin eintragen.", "info");
    return;
  }

  if (pill) {
    pill.textContent = "↻ Synchronisiere...";
    pill.className = "pill-badge pill-blue";
  }

  try {
    const headers = { "Content-Type": "application/json" };
    if (cfg.apiKey) {
      headers["apikey"] = cfg.apiKey;
      headers["Authorization"] = `Bearer ${cfg.apiKey}`;
    }

    const payload = {
      profile_code: appState.profileCode,
      student_name: appState.studentName,
      xp: appState.xp,
      streak: appState.streak,
      updated_at: new Date().toISOString(),
      state_json: appState
    };

    const res = await fetch(cfg.endpoint, {
      method: "POST",
      headers,
      body: JSON.stringify(payload)
    });

    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    appState.lastSyncAt = new Date().toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" });
    appState.lastSyncStatus = "synced";
    try {
      localStorage.setItem(storageKeyFor(appState.profileCode), JSON.stringify(appState));
    } catch (_) {}

    if (pill) {
      pill.textContent = `✓ Sync ${appState.lastSyncAt}`;
      pill.className = "pill-badge pill-green";
    }
    if (sideLabel) sideLabel.textContent = `✓ Sync ${appState.lastSyncAt}`;
    if (!silent) showToast(`Cloud-Sync für ${appState.profileCode} erfolgreich!`, "success");
  } catch (err) {
    appState.lastSyncStatus = "error";
    if (pill) {
      pill.textContent = "! Offline / Fehler";
      pill.className = "pill-badge pill-coral";
    }
    if (sideLabel) sideLabel.textContent = "! Lokal gespeichert";
    if (!silent) showToast(`Cloud-Sync fehlgeschlagen (${err.message}). Lokal bleibt alles gespeichert.`, "error");
  }
}

// --------------------------------------------------------------------------
// Statusleisten & Widgets aktualisieren
// --------------------------------------------------------------------------
function updateShellStats() {
  document.querySelectorAll(".profile-code-display").forEach((el) => {
    el.textContent = appState.profileCode;
  });
  document.querySelectorAll(".xp-display").forEach((el) => {
    el.textContent = String(appState.xp);
  });
  document.querySelectorAll(".streak-display").forEach((el) => {
    el.textContent = String(appState.streak);
  });

  const goalXp = appState.dailyGoalXp || 60;
  const pct = Math.max(4, Math.min(100, Math.round((appState.todayXp / goalXp) * 100)));
  const goalPill = document.getElementById("daily-goal-pill");
  const goalBar = document.getElementById("daily-goal-bar");
  const goalCap = document.getElementById("daily-goal-caption");
  if (goalPill) goalPill.textContent = `${appState.todayXp} / ${goalXp} XP`;
  if (goalBar) goalBar.style.width = `${pct}%`;
  if (goalCap) {
    goalCap.textContent = appState.todayXp >= goalXp
      ? "Tagesziel erreicht! Starke Leistung!"
      : `Noch ${goalXp - appState.todayXp} XP bis zum Tagesziel`;
  }

  const kl7Done = countCompletedModules("kl7");
  const kl6Done = countCompletedModules("kl6");
  const statKl7 = document.getElementById("stat-kl7");
  const statKl6 = document.getElementById("stat-kl6");
  if (statKl7) statKl7.textContent = `${kl7Done} / 12`;
  if (statKl6) statKl6.textContent = `${kl6Done} / 8`;

  const mistakeKeys = Object.keys(appState.mistakes || {});
  const badge = document.getElementById("nav-error-badge");
  const wPill = document.getElementById("weakness-count-pill");
  const wText = document.getElementById("weakness-radar-text");
  const wBtn = document.getElementById("weakness-practice-btn");

  if (badge) {
    badge.textContent = String(mistakeKeys.length);
    badge.classList.toggle("hidden", mistakeKeys.length === 0);
  }
  if (wPill) {
    wPill.textContent = mistakeKeys.length === 0 ? "0 offen" : `${mistakeKeys.length} offen`;
    wPill.className = `pill-badge ${mistakeKeys.length === 0 ? "pill-gray" : "pill-coral"}`;
  }
  if (wText) {
    wText.textContent = mistakeKeys.length === 0
      ? "Alle bisherigen Aufgaben sitzen sicher!"
      : `${mistakeKeys.length} Aufgabe(n) aus Trainings warten auf Wiederholung.`;
  }
  if (wBtn) {
    wBtn.disabled = mistakeKeys.length === 0;
    wBtn.style.opacity = mistakeKeys.length === 0 ? "0.6" : "1";
  }

  const syncPill = document.getElementById("sync-status-pill");
  const sideSync = document.getElementById("sidebar-sync-label");
  if (syncPill && appState.syncConfig && appState.syncConfig.endpoint) {
    if (appState.lastSyncStatus === "synced" && appState.lastSyncAt) {
      syncPill.textContent = `✓ Sync ${appState.lastSyncAt}`;
      syncPill.className = "pill-badge pill-green";
      if (sideSync) sideSync.textContent = `✓ Sync ${appState.lastSyncAt}`;
    }
  }
}

// --------------------------------------------------------------------------
// Navigation zwischen den 8 Tabs
// --------------------------------------------------------------------------
function switchTab(tabName) {
  playUiSound("click");
  activeTab = tabName;
  document.querySelectorAll(".side-nav-item").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === tabName);
  });
  document.querySelectorAll(".mobile-nav-item").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === tabName);
  });
  renderCurrentTab();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderCurrentTab() {
  updateShellStats();
  const container = document.getElementById("main-view");
  if (!container) return;

  switch (activeTab) {
    case "lernpfad":
      renderLernpfad(container);
      break;
    case "inhalt":
      renderInhalt(container);
      break;
    case "wortschatz":
      renderWortschatz(container);
      break;
    case "training":
      if (typeof window.renderTrainingGamesTab === "function") {
        window.renderTrainingGamesTab(container);
      } else if (typeof window.renderTrainingView === "function") {
        window.renderTrainingView(container);
      } else {
        container.innerHTML = `<div class="empty-state">Spiele-Modul wird geladen...</div>`;
      }
      break;
    case "theorie":
      renderTheorie(container);
      break;
    case "fehlertraining":
      renderFehlertraining(container);
      break;
    case "kicoach":
      renderKiCoach(container);
      break;
    case "profil":
      renderProfil(container);
      break;
    default:
      renderLernpfad(container);
  }
}

let openModuleIds = new Set();

function toggleModuleExpand(modId) {
  playUiSound("click");
  if (openModuleIds.has(modId)) {
    openModuleIds.delete(modId);
  } else {
    openModuleIds.add(modId);
  }
  const container = document.getElementById("main-view");
  if (container) renderLernpfad(container);
}

// Helper für farbliche Formatierung von Grammatikregeln & Beispielen
function formatGrammarText(str) {
  if (!str) return "";
  let text = escapeHtml(String(str));
  // **fett** -> <strong class="g-bold-hl">fett</strong>
  text = text.replace(/\*\*(.*?)\*\*/g, '<strong class="g-bold-hl">$1</strong>');
  // [pill] -> <span class="g-pill-hl">pill</span>
  text = text.replace(/\[(.*?)\]/g, '<span class="g-pill-hl">$1</span>');
  return text;
}

function getSubtopicTheoryData(sub, mod) {
  const t = sub.theory || {};
  const rule = t.rule || sub.rule || mod?.theorySummary || sub.focus || "";
  const merksatz = t.merksatz || sub.merksatz || "";
  let examples = [];
  if (Array.isArray(t.examples) && t.examples.length > 0) {
    examples = t.examples;
  } else if (Array.isArray(sub.examples) && sub.examples.length > 0) {
    examples = sub.examples;
  } else if (sub.example) {
    examples = [{ ok: sub.example }];
  }
  return { rule, merksatz, examples };
}

// --------------------------------------------------------------------------
// TAB 1: Lernpfad (30 Trainings pro Thema, 90 pro Modul, Pokal erst bei 90/90)
// --------------------------------------------------------------------------
function renderLernpfad(container) {
  const modules = getModulesByGrade(activePathGrade);
  const doneModules = countCompletedModules(activePathGrade);
  const totalTrainingsInGrade = modules.reduce((s, m) => s + getModuleCompletedTrainings(m), 0);
  const maxTrainingsInGrade = modules.length * MODULE_TRAINING_TARGET;

  // Auto-expand first uncompleted module (or first module) if none currently open
  const gradeModuleIds = modules.map((m) => m.id);
  const hasOpenInGrade = gradeModuleIds.some((id) => openModuleIds.has(id));
  if (!hasOpenInGrade && modules.length > 0) {
    const firstUncompleted = modules.find((m) => !isModuleMastered(m)) || modules[0];
    if (firstUncompleted) {
      openModuleIds.add(firstUncompleted.id);
    }
  }

  const gradeSwitchHtml = `
    <div class="grade-switch-row">
      <button type="button" class="grade-pill ${activePathGrade === "kl7" ? "active" : ""}" onclick="setPathGrade('kl7')">
        Klasse 7 (12 Module · 1.080 Trainings)
      </button>
      <button type="button" class="grade-pill ${activePathGrade === "kl6" ? "active" : ""}" onclick="setPathGrade('kl6')">
        Klasse 6 (8 Module · 720 Trainings)
      </button>
    </div>
  `;

  const bannerHtml = `
    <div class="path-hero-banner ${activePathGrade === "kl6" ? "is-kl6" : ""}">
      <div class="path-hero-top">
        <div>
          <span class="hero-tag">${activePathGrade === "kl7" ? "GYMNASIUM KLASSE 7" : "GYMNASIUM KLASSE 6"}</span>
          <h1 class="hero-title">${activePathGrade === "kl7" ? "Lernpfad Klasse 7" : "Lernpfad Klasse 6"}</h1>
          <p class="hero-sub">Jedes Thema bietet 30 Trainings à 10 Fragen · Pokal ab 90 / 90 Trainings im Modul</p>
        </div>
        <div class="hero-progress-box">
          <div class="hero-progress-num">${totalTrainingsInGrade} / ${maxTrainingsInGrade}</div>
          <div class="hero-progress-label">Trainings (${doneModules}/${modules.length} Pokale)</div>
        </div>
      </div>
    </div>
  `;

  const modulesHtml = modules.map((mod, mIdx) => {
    const modCompleted = getModuleCompletedTrainings(mod);
    const modTarget = getModuleMaxTrainings(mod);
    const modPct = Math.min(100, Math.round((modCompleted / modTarget) * 100));
    const modCup = isModuleMastered(mod);
    const isOpen = openModuleIds.has(mod.id);
    const subMasteredCount = mod.subtopics.filter((s) => getSubtopicTrainingCount(s.id) >= TRAININGS_PER_SUBTOPIC).length;

    const nodesHtml = mod.subtopics.map((sub, sIdx) => {
      const doneRounds = getCompletedRoundsForSubtopic(sub.id);
      const count = doneRounds.length;
      const recRound = getNextRecommendedRound(sub.id);
      const stars = appState.subtopicStars[sub.id] || 0;
      const isMastered = count >= TRAININGS_PER_SUBTOPIC;
      const offsetClass = sIdx % 3 === 1 ? "offset-right" : sIdx % 3 === 2 ? "offset-left" : "";

      const roundOptions = Array.from({ length: TRAININGS_PER_SUBTOPIC }, (_, idx) => {
        const rNum = idx + 1;
        const isDone = doneRounds.includes(rNum);
        const sel = rNum === recRound ? "selected" : "";
        return `<option value="${rNum}" ${sel}>Training ${rNum}/${TRAININGS_PER_SUBTOPIC} ${isDone ? "✓" : ""}</option>`;
      }).join("");

      return `
        <div class="path-node-row ${offsetClass}">
          <div class="node-card ${isMastered ? "is-done" : count > 0 ? "is-started" : ""}">
            <button type="button" class="node-circle-btn" onclick="openTheoryModal('${sub.id}', getSelectedRound('${sub.id}'))" title="Theorie & Training starten">
              <span class="node-num">${mIdx + 1}.${sIdx + 1}</span>
              <span class="node-status-icon">${isMastered ? "🏆" : count > 0 ? "⚡" : "▶"}</span>
            </button>
            <div class="node-info">
              <div class="node-title-row">
                <span class="node-title">${escapeHtml(sub.title)}</span>
                <span class="node-stars" title="${stars} von 3 Sternen">${"★".repeat(stars)}${"☆".repeat(3 - stars)}</span>
              </div>
              <div class="node-sub-subtitle">${escapeHtml(sub.subtitle || sub.focus || "")}</div>
              <div class="node-meta-bar">
                <span class="node-count-tag">${count} / ${TRAININGS_PER_SUBTOPIC} Runden</span>
                ${isMastered 
                  ? `<span class="node-status-tag tag-done">🏆 Abgeschlossen</span>` 
                  : count > 0 
                    ? `<span class="node-status-tag tag-progress">⚡ Empfohlen: R${recRound}</span>`
                    : `<span class="node-status-tag tag-new">▶ Bereit</span>`}
              </div>
              <div class="node-actions">
                <select id="round-select-${sub.id}" class="round-select" aria-label="Training 1 bis 30 wählen">
                  ${roundOptions}
                </select>
                <button type="button" class="duo-node-btn theory-btn" onclick="openTheoryModal('${sub.id}', getSelectedRound('${sub.id}'))">
                  📖 Regel
                </button>
                <button type="button" class="duo-node-btn train-btn primary" onclick="startExerciseSession('${sub.id}', getSelectedRound('${sub.id}'))">
                  ⚡ Üben ▶
                </button>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join("");

    return `
      <section class="module-block duo-path-stage ${isOpen ? "is-open" : "is-collapsed"}">
        <div class="module-header-card" onclick="toggleModuleExpand('${mod.id}')" role="button" tabindex="0" aria-expanded="${isOpen}">
          <div class="module-header-main">
            <div class="module-badge-row">
              <span class="module-stage-icon">${mod.icon || "✍️"}</span>
              <span class="module-pill">ETAPPE ${mIdx + 1}</span>
              <span class="module-count-pill ${modCup ? "is-done" : ""}">${subMasteredCount} / ${mod.subtopics.length} Unterthemen</span>
              ${modCup 
                ? `<span class="module-status-badge is-mastered">🏆 MODUL MEISTERN</span>` 
                : modCompleted > 0 
                  ? `<span class="module-status-badge is-in-progress">⚡ ${modCompleted}/${modTarget} Trainings</span>`
                  : `<span class="module-status-badge is-not-started">▶ 0/${modTarget} Trainings</span>`}
            </div>
            <h2 class="module-title">${escapeHtml(mod.title)}</h2>
            <p class="module-goal">${escapeHtml(mod.subtitle || mod.goal || mod.unit || "")}</p>
          </div>
          <div class="module-progress-ring-box">
            <div class="module-pct">${modPct}%</div>
            <div class="progress-track sm">
              <div class="progress-fill" style="width: ${modPct}%;"></div>
            </div>
            <span class="expand-chevron-btn">${isOpen ? "▲ Einklappen" : "▼ Unterthemen anzeigen"}</span>
          </div>
        </div>
        <div class="path-nodes-stack ${isOpen ? "is-open" : "is-collapsed"}">
          ${nodesHtml}
        </div>
      </section>
    `;
  }).join("");

  container.innerHTML = gradeSwitchHtml + bannerHtml + modulesHtml;
}

function getSelectedRound(subId) {
  const sel = document.getElementById(`round-select-${subId}`);
  if (sel && sel.value) return Number(sel.value);
  return getNextRecommendedRound(subId);
}

function setPathGrade(gradeKey) {
  playUiSound("click");
  activePathGrade = gradeKey;
  appState.gradeFocus = gradeKey;
  saveState(false);
  renderLernpfad(document.getElementById("main-view"));
}

// --------------------------------------------------------------------------
// TAB 2: Inhalt (20 Module im Überblick, je 90 Trainings)
// --------------------------------------------------------------------------
function renderInhalt(container) {
  const modules = getModulesByGrade(activeInhaltGrade);
  const totalDone = modules.reduce((s, m) => s + getModuleCompletedTrainings(m), 0);
  const totalMax = modules.length * MODULE_TRAINING_TARGET;

  const html = `
    <div class="section-head-card">
      <div>
        <h1 class="page-heading">Lehrplan-Inhalt (20 Module)</h1>
        <p class="page-sub">Jedes Unterthema enthält 30 Trainings à 10 Fragen (${totalDone} / ${totalMax} Trainings in dieser Klassenstufe erledigt).</p>
      </div>
      <div class="grade-switch-row compact">
        <button type="button" class="grade-pill ${activeInhaltGrade === "kl7" ? "active" : ""}" onclick="activeInhaltGrade='kl7'; renderCurrentTab();">Klasse 7 (12)</button>
        <button type="button" class="grade-pill ${activeInhaltGrade === "kl6" ? "active" : ""}" onclick="activeInhaltGrade='kl6'; renderCurrentTab();">Klasse 6 (8)</button>
      </div>
    </div>

    <div class="curriculum-grid">
      ${modules.map((mod, idx) => {
        const modDone = getModuleCompletedTrainings(mod);
        const modMax = getModuleMaxTrainings(mod);
        const cup = isModuleMastered(mod);
        return `
          <article class="curriculum-card">
            <div class="curr-card-top">
              <span class="module-pill">MODUL ${idx + 1}</span>
              <span class="pill-badge ${cup ? "pill-green" : "pill-blue"}">${modDone}/${modMax} ${cup ? "🏆" : ""}</span>
            </div>
            <h3 class="curr-card-title">${escapeHtml(mod.title)}</h3>
            <p class="curr-card-desc">${escapeHtml(mod.goal)}</p>
            <ul class="curr-sub-list">
              ${mod.subtopics.map((s) => {
                const c = getSubtopicTrainingCount(s.id);
                const rec = getNextRecommendedRound(s.id);
                return `
                  <li>
                    <span class="curr-sub-name">${escapeHtml(s.title)}</span>
                    <span class="curr-sub-actions">
                      <small class="curr-count-tag">${c}/30</small>
                      <button type="button" class="link-btn" onclick="openTheoryModal('${s.id}', ${rec})">Regel</button>
                      <button type="button" class="link-btn strong" onclick="startExerciseSession('${s.id}', ${rec})">Train ${rec} ▶</button>
                    </span>
                  </li>
                `;
              }).join("")}
            </ul>
          </article>
        `;
      }).join("")}
    </div>
  `;
  container.innerHTML = html;
}

// --------------------------------------------------------------------------
// TAB 3: Wortschatz & Fachbegriffe
// --------------------------------------------------------------------------
const POS_METADATA = {
  N: { code: "N", label: "Nomen", badgeClass: "pos-N" },
  V: { code: "V", label: "Verb", badgeClass: "pos-V" },
  ADJ: { code: "ADJ", label: "Adjektiv", badgeClass: "pos-ADJ" },
  ADV: { code: "ADV", label: "Adverb", badgeClass: "pos-ADV" },
  PRAEP: { code: "PRAEP", label: "Präposition", badgeClass: "pos-PRAEP" },
  KONJ: { code: "KONJ", label: "Konjunktion", badgeClass: "pos-KONJ" }
};

const POS_ORDER = ["N", "V", "ADJ", "ADV", "PRAEP", "KONJ"];

function normalizePosCode(rawPos) {
  const key = String(rawPos || "").trim().toUpperCase();
  if (!key) return "OTHER";
  if (key === "N" || key === "NOMEN" || key === "SUBSTANTIV" || key === "NOUN") return "N";
  if (key === "V" || key === "VERB" || key === "VERBEN") return "V";
  if (key === "ADJ" || key === "ADJEKTIV" || key === "ADJEKTIVE" || key === "A") return "ADJ";
  if (key === "ADV" || key === "ADVERB" || key === "ADVERBIEN" || key === "D") return "ADV";
  if (
    key === "PRÄP" ||
    key === "PRAEP" ||
    key === "PRÄPOSITION" ||
    key === "PRAEPOSITION" ||
    key === "PREP" ||
    key === "P"
  ) {
    return "PRAEP";
  }
  if (key === "KONJ" || key === "KONJUNKTION" || key === "KONJUNKTIONEN") return "KONJ";
  return "OTHER";
}

function getPosMeta(rawPos) {
  const code = normalizePosCode(rawPos);
  if (POS_METADATA[code]) return POS_METADATA[code];
  const fallbackLabel = String(rawPos || "").trim() || "Fachbegriff";
  return { code: "OTHER", label: fallbackLabel, badgeClass: "pos-OTHER" };
}

function normalizeVocabGrade(rawGrade) {
  const g = String(rawGrade || "").trim().toLowerCase();
  if (g === "6" || g === "kl6" || g === "klasse 6") return "kl6";
  return "kl7";
}

function getAllVocabItems() {
  const sources = [
    typeof WORTSCHATZ_PART1 !== "undefined" ? WORTSCHATZ_PART1 : window.WORTSCHATZ_PART1,
    typeof WORTSCHATZ_PART2 !== "undefined" ? WORTSCHATZ_PART2 : window.WORTSCHATZ_PART2,
    typeof WORTSCHATZ_PART3 !== "undefined" ? WORTSCHATZ_PART3 : window.WORTSCHATZ_PART3,
    typeof WORTSCHATZ_PART4 !== "undefined" ? WORTSCHATZ_PART4 : window.WORTSCHATZ_PART4,
    typeof VOCAB_PART1 !== "undefined" ? VOCAB_PART1 : window.VOCAB_PART1,
    typeof VOCAB_PART2 !== "undefined" ? VOCAB_PART2 : window.VOCAB_PART2,
    typeof VOCAB_PART3 !== "undefined" ? VOCAB_PART3 : window.VOCAB_PART3,
    typeof VOCAB_PART4 !== "undefined" ? VOCAB_PART4 : window.VOCAB_PART4
  ];
  const seen = new Set();
  const list = [];
  for (const src of sources) {
    if (!Array.isArray(src)) continue;
    for (const item of src) {
      if (!item) continue;
      const term = item.term || item.word;
      const definition = item.definition || item.meaning;
      if (!term || !definition) continue;
      const key = String(term).trim().toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);

      const rawPos = item.pos || item.category || "";
      const posMeta = getPosMeta(rawPos);
      const forms = String(item.forms || item.grammar || item.inflection || item.plural || "").trim();
      const theme = String(item.theme || item.topic || item.sachfeld || item.bereich || "").trim();
      const example = String(item.example || item.sentence || "").trim();

      list.push({
        ...item,
        term,
        definition,
        forms,
        theme,
        example,
        grade: normalizeVocabGrade(item.grade),
        posCode: posMeta.code,
        posLabel: posMeta.label,
        posBadgeClass: posMeta.badgeClass,
        category: posMeta.label
      });
    }
  }
  return list;
}

function getFilteredVocabItems(allItems) {
  const q = activeVocabSearch.trim().toLowerCase();
  return allItems.filter((item) => {
    const gradeMatch = activeVocabGrade === "all" || item.grade === activeVocabGrade;
    const catMatch =
      activeVocabCategory === "all" ||
      item.posCode === activeVocabCategory ||
      item.posLabel === activeVocabCategory;
    const themeMatch = activeVocabTheme === "all" || item.theme === activeVocabTheme;
    const searchMatch =
      !q ||
      String(item.term || "").toLowerCase().includes(q) ||
      String(item.definition || "").toLowerCase().includes(q) ||
      String(item.forms || "").toLowerCase().includes(q) ||
      String(item.example || "").toLowerCase().includes(q) ||
      String(item.theme || "").toLowerCase().includes(q) ||
      String(item.posLabel || "").toLowerCase().includes(q);
    return gradeMatch && catMatch && themeMatch && searchMatch;
  });
}

function renderVocabCardsHtml(items) {
  if (!Array.isArray(items) || items.length === 0) {
    return `
      <div class="empty-card">
        <div class="empty-icon">📘</div>
        <h3>Keine passenden Wörter gefunden</h3>
        <p>Passe die Suche oder die Filter für Wortart, Thema und Klassenstufe an.</p>
      </div>
    `;
  }

  return `
    <div class="vocab-grid">
      ${items.slice(0, 120).map((item) => `
        <article class="vocab-card">
          <div class="vocab-card-top">
            <span class="vocab-pos-badge ${escapeHtml(item.posBadgeClass)}">${escapeHtml(item.posLabel)}</span>
            <div class="vocab-top-actions">
              <button type="button" class="audio-mini-btn" data-speak="${escapeHtml(item.term)}" onclick="speakGermanWord(this.dataset.speak)" title="Wort anhören" aria-label="Wort anhören">🔊</button>
              <span class="pill-badge pill-blue">${item.grade === "kl6" ? "Kl. 6" : "Kl. 7"}</span>
            </div>
          </div>
          <h3 class="vocab-term">${escapeHtml(item.term)}</h3>
          ${item.forms ? `<div class="vocab-forms">${escapeHtml(item.forms)}</div>` : ""}
          <p class="vocab-def">${escapeHtml(item.definition)}</p>
          ${item.example ? `
            <div class="vocab-example">
              <span class="vocab-example-text">„${escapeHtml(item.example)}“</span>
              <button type="button" class="audio-mini-btn" data-speak="${escapeHtml(item.example)}" onclick="speakGermanWord(this.dataset.speak)" title="Beispiel anhören" aria-label="Beispiel anhören">🔊</button>
            </div>
          ` : ""}
          ${item.theme ? `<span class="vocab-theme-tag">${escapeHtml(item.theme)}</span>` : ""}
        </article>
      `).join("")}
    </div>
  `;
}

function updateVocabSearchResults(value) {
  activeVocabSearch = value;
  const all = getAllVocabItems();
  const filtered = getFilteredVocabItems(all);
  const subEl = document.getElementById("vocab-count-sub");
  const listEl = document.getElementById("vocab-cards-container");
  if (subEl) {
    subEl.textContent = `${filtered.length} von ${all.length} Fachbegriffen und Wendungen für Klasse 6 & 7.`;
  }
  if (listEl) {
    listEl.innerHTML = renderVocabCardsHtml(filtered);
  }
}

function renderWortschatz(container) {
  const all = getAllVocabItems();
  const filtered = getFilteredVocabItems(all);

  const presentPosCodes = new Set(all.map((i) => i.posCode));
  const posFilterItems = POS_ORDER
    .filter((code) => presentPosCodes.has(code))
    .map((code) => POS_METADATA[code]);
  const themes = [...new Set(all.map((i) => i.theme).filter(Boolean))];

  container.innerHTML = `
    <div class="section-head-card">
      <div>
        <h1 class="page-heading">Wortschatz & Grammatik-Lexikon</h1>
        <p class="page-sub" id="vocab-count-sub">${filtered.length} von ${all.length} Fachbegriffen und Wendungen für Klasse 6 & 7.</p>
      </div>
      <div class="grade-switch-row compact">
        <button type="button" class="grade-pill ${activeVocabGrade === "all" ? "active" : ""}" onclick="activeVocabGrade='all'; renderCurrentTab();">Alle</button>
        <button type="button" class="grade-pill ${activeVocabGrade === "kl7" ? "active" : ""}" onclick="activeVocabGrade='kl7'; renderCurrentTab();">Klasse 7</button>
        <button type="button" class="grade-pill ${activeVocabGrade === "kl6" ? "active" : ""}" onclick="activeVocabGrade='kl6'; renderCurrentTab();">Klasse 6</button>
      </div>
    </div>

    <div class="vocab-filter-bar">
      <input type="search" class="vocab-search-input" placeholder="Wort, Wortart, Form, Regel oder Beispiel suchen..." value="${escapeHtml(activeVocabSearch)}" oninput="updateVocabSearchResults(this.value);" />
      <div class="vocab-filter-group">
        <span class="vocab-filter-label">Wortart</span>
        <div class="vocab-cat-pills">
          <button type="button" class="cat-chip ${activeVocabCategory === "all" ? "active" : ""}" onclick="activeVocabCategory='all'; renderCurrentTab();">
            Alle Wortarten
          </button>
          ${posFilterItems.map((meta) => `
            <button type="button" class="cat-chip ${activeVocabCategory === meta.code ? "active" : ""}" onclick="activeVocabCategory='${meta.code}'; renderCurrentTab();">
              ${escapeHtml(meta.label)}
            </button>
          `).join("")}
        </div>
      </div>
      ${themes.length > 0 ? `
        <div class="vocab-filter-group">
          <span class="vocab-filter-label">Themenbereich</span>
          <div class="vocab-theme-pills">
            <button type="button" class="theme-chip ${activeVocabTheme === "all" ? "active" : ""}" onclick="activeVocabTheme='all'; renderCurrentTab();">
              Alle Themen
            </button>
            ${themes.slice(0, 12).map((theme) => `
              <button type="button" class="theme-chip ${activeVocabTheme === theme ? "active" : ""}" onclick="activeVocabTheme='${escapeHtml(theme).replace(/'/g, "\\'")}'; renderCurrentTab();">
                ${escapeHtml(theme)}
              </button>
            `).join("")}
          </div>
        </div>
      ` : ""}
    </div>

    <div id="vocab-cards-container">
      ${renderVocabCardsHtml(filtered)}
    </div>
  `;
}

// --------------------------------------------------------------------------
// TAB 5: Theorie & Merkwissen
// --------------------------------------------------------------------------
function renderTheorie(container) {
  const modules = getModulesByGrade(activeTheoryGrade);

  container.innerHTML = `
    <div class="section-head-card">
      <div>
        <h1 class="page-heading">Theorie & Merkwissen</h1>
        <p class="page-sub">Kompakte Regeln, Signalwörter und Beispielsätze vor jedem der 30 Trainings pro Thema.</p>
      </div>
      <div class="grade-switch-row compact">
        <button type="button" class="grade-pill ${activeTheoryGrade === "kl7" ? "active" : ""}" onclick="activeTheoryGrade='kl7'; renderCurrentTab();">Klasse 7</button>
        <button type="button" class="grade-pill ${activeTheoryGrade === "kl6" ? "active" : ""}" onclick="activeTheoryGrade='kl6'; renderCurrentTab();">Klasse 6</button>
      </div>
    </div>

    <div class="theory-modules-list">
      ${modules.map((mod, idx) => `
        <section class="theory-module-card">
          <div class="theory-mod-head">
            <span class="module-pill">MODUL ${idx + 1}</span>
            <h2>${escapeHtml(mod.title)}</h2>
          </div>
          <p class="theory-mod-summary">${escapeHtml(mod.theorySummary || mod.goal)}</p>
          <div class="theory-subtopics-grid">
            ${mod.subtopics.map((sub) => {
              const rec = getNextRecommendedRound(sub.id);
              const done = getSubtopicTrainingCount(sub.id);
              return `
                <div class="theory-sub-box">
                  <div class="theory-sub-top">
                    <h4>${escapeHtml(sub.title)}</h4>
                    <span class="curr-count-tag">${done}/30</span>
                  </div>
                  <p>${escapeHtml(sub.rule || sub.focus)}</p>
                  ${sub.example ? `
                    <div class="theory-example">
                      <span class="theory-example-text">Beispiel: ${escapeHtml(sub.example)}</span>
                      <button type="button" class="audio-mini-btn" data-speak="${escapeHtml(sub.example)}" onclick="speakGermanWord(this.dataset.speak)" title="Beispiel anhören" aria-label="Beispiel anhören">🔊</button>
                    </div>
                  ` : ""}
                  <button type="button" class="duo-btn btn-green sm mt-2" onclick="startExerciseSession('${sub.id}', ${rec})">
                    Training ${rec}/30 starten ▶
                  </button>
                </div>
              `;
            }).join("")}
          </div>
        </section>
      `).join("")}
    </div>
  `;
}

// --------------------------------------------------------------------------
// Theorie-Modal öffnen & schließen
// --------------------------------------------------------------------------
function openTheoryModal(subId, roundNumber = null) {
  playUiSound("click");
  const found = findSubtopicById(subId);
  if (!found) return;
  const { mod, sub } = found;
  const chosenRound = roundNumber || getNextRecommendedRound(subId);
  const doneRounds = getCompletedRoundsForSubtopic(subId);

  const modal = document.getElementById("theory-modal");
  const badge = document.getElementById("theory-modal-badge");
  const title = document.getElementById("theory-modal-title");
  const body = document.getElementById("theory-modal-body");
  const startBtn = document.getElementById("theory-start-btn");

  if (badge) badge.textContent = `${mod.grade === "kl6" ? "Klasse 6" : "Klasse 7"} · ${mod.title}`;
  if (title) title.textContent = sub.title;

  const roundPills = Array.from({ length: TRAININGS_PER_SUBTOPIC }, (_, idx) => {
    const r = idx + 1;
    const isDone = doneRounds.includes(r);
    const isSelected = r === chosenRound;
    return `
      <button type="button" class="round-chip ${isSelected ? "active" : ""} ${isDone ? "done" : ""}" onclick="selectModalRound('${sub.id}', ${r})">
        ${r}${isDone ? "✓" : ""}
      </button>
    `;
  }).join("");

  const { rule, merksatz, examples } = getSubtopicTheoryData(sub, mod);

  if (body) {
    body.innerHTML = `
      ${rule ? `
        <div class="theory-card-block theory-block-rule">
          <div class="theory-block-header">
            <span class="theory-block-icon">📜</span>
            <span class="theory-block-title">Regel & Formel</span>
          </div>
          <div class="theory-block-body rule-text">${formatGrammarText(rule)}</div>
        </div>
      ` : ""}

      ${examples && examples.length > 0 ? `
        <div class="theory-card-block theory-block-examples">
          <div class="theory-block-header">
            <span class="theory-block-icon">💬</span>
            <span class="theory-block-title">Beispiele mit Aussprache</span>
          </div>
          <div class="theory-examples-stack">
            ${examples.map((ex) => `
              <div class="example-card-item">
                <div class="ex-row ex-ok">
                  <span class="ex-pill pill-ok">✅ Richtig</span>
                  <span class="ex-de-text">${formatGrammarText(ex.ok)}</span>
                  <button type="button" class="audio-mini-btn" data-speak="${escapeHtml(ex.ok)}" onclick="speakGermanWord(this.dataset.speak)" title="Satz anhören" aria-label="Satz anhören">🔊 Anhören</button>
                </div>
                ${ex.bad ? `
                  <div class="ex-row ex-bad">
                    <span class="ex-pill pill-bad">❌ Falsch</span>
                    <span class="ex-de-text bad-text">${formatGrammarText(ex.bad)}</span>
                  </div>
                ` : ""}
                ${ex.why ? `
                  <div class="ex-row ex-why">
                    <span class="why-badge">💡 Warum?</span>
                    <span class="why-text">${formatGrammarText(ex.why)}</span>
                  </div>
                ` : ""}
              </div>
            `).join("")}
          </div>
        </div>
      ` : ""}

      ${merksatz ? `
        <div class="theory-card-block theory-block-merksatz">
          <div class="theory-block-header">
            <span class="theory-block-icon">💡</span>
            <span class="theory-block-title">Wichtige Merkhilfe (Merke!)</span>
          </div>
          <div class="theory-block-body merksatz-text">${formatGrammarText(merksatz)}</div>
        </div>
      ` : ""}

      <div class="theory-card-block theory-block-rounds">
        <div class="theory-block-header">
          <span class="theory-block-icon">🎯</span>
          <span class="theory-block-title">Training wählen (${doneRounds.length}/30 erledigt)</span>
        </div>
        <div class="round-chips-grid" id="modal-round-chips">${roundPills}</div>
      </div>
      <p class="theory-tip">Jedes Training umfasst 10 Fragen. Nach allen 30 Trainings im Thema (90 im Modul) winkt der Pokal 🏆.</p>
    `;
  }

  if (startBtn) {
    startBtn.dataset.selectedRound = String(chosenRound);
    startBtn.textContent = `Training ${chosenRound}/30 starten ▶`;
    startBtn.onclick = () => {
      const r = Number(startBtn.dataset.selectedRound || chosenRound);
      closeTheoryModal();
      startExerciseSession(sub.id, r);
    };
  }

  if (modal) modal.classList.remove("hidden");
}

function selectModalRound(subId, roundNum) {
  playUiSound("click");
  const startBtn = document.getElementById("theory-start-btn");
  if (startBtn) {
    startBtn.dataset.selectedRound = String(roundNum);
    startBtn.textContent = `Training ${roundNum}/30 starten ▶`;
  }
  const grid = document.getElementById("modal-round-chips");
  if (!grid) return;
  const doneRounds = getCompletedRoundsForSubtopic(subId);
  grid.innerHTML = Array.from({ length: TRAININGS_PER_SUBTOPIC }, (_, idx) => {
    const r = idx + 1;
    const isDone = doneRounds.includes(r);
    const isSelected = r === roundNum;
    return `
      <button type="button" class="round-chip ${isSelected ? "active" : ""} ${isDone ? "done" : ""}" onclick="selectModalRound('${subId}', ${r})">
        ${r}${isDone ? "✓" : ""}
      </button>
    `;
  }).join("");
}

function closeTheoryModal() {
  const modal = document.getElementById("theory-modal");
  if (modal) modal.classList.add("hidden");
}

// --------------------------------------------------------------------------
// Interaktiver Übungs-Player (10 Fragen pro Training, 30 Trainings pro Thema)
// --------------------------------------------------------------------------
function startExerciseSession(subId, roundNumber = null, customQuestions = null, customLabel = null) {
  playUiSound("click");
  let title = "Training";
  let badge = "Klasse 7";
  let roundNum = Number(roundNumber) || getNextRecommendedRound(subId || "k7-m01-s1");
  roundNum = Math.max(1, Math.min(TRAININGS_PER_SUBTOPIC, roundNum));

  if (Array.isArray(customQuestions) && customQuestions.length > 0) {
    title = customLabel || "Fehlertraining";
    badge = "Wiederholung";
  } else {
    const found = findSubtopicById(subId);
    title = found ? found.sub.title : subId;
    badge = found ? `${found.mod.grade === "kl6" ? "Klasse 6" : "Klasse 7"} · Training ${roundNum}/30` : `Training ${roundNum}/30`;
  }

  pendingTrainingSession = {
    subId,
    roundNumber: roundNum,
    isMistakeDrill: Array.isArray(customQuestions),
    title,
    badge,
    customQuestions,
    index: 0,
    streakCount: 0
  };
  const modal = document.getElementById("mode-selection-modal");
  if (modal) {
    let lastMode = "standard";
    try {
      lastMode = localStorage.getItem(LAST_TRAINING_MODE_KEY) || lastMode;
    } catch (_) {}
    modal.querySelectorAll(".training-mode-card").forEach((card) => {
      card.classList.toggle("is-last-used", card.dataset.mode === lastMode);
    });
    modal.classList.remove("hidden");
  } else {
    launchExerciseSession("standard");
  }
}

function closeModeSelection() {
  const modal = document.getElementById("mode-selection-modal");
  if (modal) modal.classList.add("hidden");
  pendingTrainingSession = null;
}

function chooseTrainingMode(mode) {
  if (!pendingTrainingSession) return;
  const validModes = ["standard", "satzbau", "schnell", "detektiv"];
  const selectedMode = validModes.includes(mode) ? mode : "standard";
  try {
    localStorage.setItem(LAST_TRAINING_MODE_KEY, selectedMode);
  } catch (_) {}
  const modal = document.getElementById("mode-selection-modal");
  if (modal) modal.classList.add("hidden");
  launchExerciseSession(selectedMode);
}

function getTopicExamples(subId) {
  const found = findSubtopicById(subId);
  return found && found.sub.theory && Array.isArray(found.sub.theory.examples)
    ? found.sub.theory.examples.filter((example) => example && example.ok && example.bad)
    : [];
}

function quotedSentence(text) {
  const match = String(text || "").match(/[„“"]([^„“”"]+)[“”"]/);
  return match ? match[1] : "";
}

function sentenceTokens(sentence) {
  return String(sentence || "").trim().split(/\s+/).filter(Boolean);
}

function cleanSentenceForBuilder(sentence) {
  return String(sentence || "")
    .replace(/\s*\([^)]*\/[^)]*\)/g, "")
    .replace(/\s+/g, " ")
    .replace(/\s+([,.!?;:])/g, "$1")
    .trim();
}

function shuffledSentenceTokens(tokens, seed) {
  if (tokens.length < 2) return tokens.slice();
  const shift = (seed % (tokens.length - 1)) + 1;
  return tokens.slice(shift).concat(tokens.slice(0, shift));
}

function getQuestionCorrectText(q) {
  if (q.type === "mc") return (q.options && q.options[q.correct]) || "";
  return q.answer || "";
}

function buildSentenceQuestion(q, subId, index) {
  const answer = cleanSentenceForBuilder(getQuestionCorrectText(q));
  const prompt = String(q.prompt || "");
  const examples = getTopicExamples(subId);
  const isCompleteSentence = (sentence) =>
    sentenceTokens(sentence).length >= 3 &&
    sentenceTokens(sentence).length <= 18 &&
    !sentence.includes("/") &&
    !/_{2,}/.test(sentence);
  if (q.type === "words" && isCompleteSentence(answer)) {
    const words = sentenceTokens(answer);
    return {
      ...q,
      type: "words",
      prompt: "Ordne die Wörter zu einem grammatisch korrekten Satz. Achte auf die Satzklammer.",
      answer,
      words,
      scrambled: shuffledSentenceTokens(words, index + (q.trainingIndex || 1))
    };
  }
  const blankMatch = prompt.match(/_{2,}/);
  let sentence = "";
  if (blankMatch && answer) {
    const filledPrompt = prompt.replace(/_{2,}/, answer);
    sentence = cleanSentenceForBuilder(quotedSentence(filledPrompt) || filledPrompt);
  } else {
    sentence = cleanSentenceForBuilder(quotedSentence(prompt));
  }
  if (!isCompleteSentence(sentence)) {
    sentence = examples.length ? cleanSentenceForBuilder(examples[index % examples.length].ok) : "";
  }
  if (!sentence) {
    sentence = cleanSentenceForBuilder(prompt.replace(/_{2,}/g, answer || "…"));
  }
  const words = sentenceTokens(sentence);
  return {
    ...q,
    type: "words",
    prompt: "Ordne die Wörter zu einem grammatisch korrekten Satz. Achte auf die Satzklammer.",
    answer: sentence,
    words,
    scrambled: shuffledSentenceTokens(words, index + (q.trainingIndex || 1))
  };
}

function buildQuickCheckQuestion(q, bank, index) {
  if (q.type === "mc" && Array.isArray(q.options) && q.options.length >= 2) {
    return { ...q };
  }
  const answer = getQuestionCorrectText(q);
  const candidates = [];
  (bank || []).forEach((item) => {
    if (item.type === "mc" && Array.isArray(item.options)) {
      item.options.forEach((option, optionIndex) => {
        if (optionIndex !== item.correct) candidates.push(option);
      });
    } else if (item.answer) {
      candidates.push(item.answer);
      if (Array.isArray(item.altAnswers)) candidates.push(...item.altAnswers);
    }
  });
  const options = [answer];
  for (const candidate of candidates) {
    if (candidate && !options.includes(candidate)) options.push(candidate);
    if (options.length === 4) break;
  }
  if (options.length < 2 && answer) options.push(`${answer} (falsch)`);
  const rotated = options.length > 1
    ? options.slice(index % options.length).concat(options.slice(0, index % options.length))
    : options;
  return {
    ...q,
    type: "mc",
    options: rotated,
    correct: rotated.indexOf(answer),
    answer
  };
}

function findChangedTokenIndex(wrongSentence, correctSentence) {
  const wrongTokens = sentenceTokens(wrongSentence);
  const correctTokens = sentenceTokens(correctSentence);
  const length = Math.max(wrongTokens.length, correctTokens.length);
  for (let i = 0; i < length; i++) {
    const wrongToken = String(wrongTokens[i] || "").replace(/[.,!?;:„“"']/g, "");
    const correctToken = String(correctTokens[i] || "").replace(/[.,!?;:„“"']/g, "");
    if (wrongToken !== correctToken) return Math.min(i, Math.max(0, wrongTokens.length - 1));
  }
  return Math.max(0, wrongTokens.length - 1);
}

function buildDetectiveQuestion(q, subId, index) {
  const prompt = String(q.prompt || "");
  const blank = prompt.match(/_{2,}/);
  const examples = getTopicExamples(subId);
  let wrongSentence = "";
  let correctForm = "";
  let wrongForm = "";
  let targetIndex = 0;

  const quotedPrompt = quotedSentence(prompt);
  if (blank && q.type === "mc" && Array.isArray(q.options) && /_{2,}/.test(quotedPrompt || prompt)) {
    correctForm = q.options[q.correct] || "";
    const wrongIndex = q.options.findIndex((_, optionIndex) => optionIndex !== q.correct);
    wrongForm = q.options[wrongIndex] || "";
    const source = quotedPrompt || prompt;
    const prefix = source.slice(0, source.search(/_{2,}/));
    wrongSentence = source.replace(/_{2,}/, wrongForm);
    targetIndex = sentenceTokens(prefix).length;
  } else if (examples.length) {
    const example = examples[index % examples.length];
    wrongSentence = example.bad;
    correctForm = example.ok;
    targetIndex = findChangedTokenIndex(wrongSentence, correctForm);
    const correctTokens = sentenceTokens(correctForm);
    wrongForm = sentenceTokens(wrongSentence)[targetIndex] || "";
    correctForm = correctTokens[targetIndex] || correctForm;
  }

  if (!wrongSentence || !correctForm) {
    wrongSentence = prompt.replace(/_{2,}/g, q.type === "mc" ? (q.options.find((_, i) => i !== q.correct) || "") : "???");
    correctForm = getQuestionCorrectText(q);
    wrongForm = correctForm;
    targetIndex = 0;
  }

  const options = [correctForm];
  if (wrongForm && wrongForm !== correctForm) options.push(wrongForm);
  return {
    ...q,
    type: "detective",
    prompt: "Finde zuerst das falsche Wort. Tippe es an und wähle dann die richtige Form.",
    detectiveSentence: wrongSentence,
    targetIndex: Math.max(0, targetIndex),
    answer: correctForm,
    options,
    correct: 0,
    rule: q.rule || (findSubtopicById(subId)?.sub.theory?.rule) || ""
  };
}

function adaptQuestionsForMode(questions, mode, subId) {
  const bank = (window.TRAINING_BANKS && window.TRAINING_BANKS[subId]) || [];
  return questions.map((q, index) => {
    if (mode === "satzbau") return buildSentenceQuestion(q, subId, index);
    if (mode === "schnell") return buildQuickCheckQuestion(q, bank, index);
    if (mode === "detektiv") return buildDetectiveQuestion(q, subId, index);
    return q;
  });
}

function launchExerciseSession(mode) {
  if (!pendingTrainingSession) return;
  const pending = pendingTrainingSession;
  pendingTrainingSession = null;
  let questions = Array.isArray(pending.customQuestions) && pending.customQuestions.length > 0
    ? pending.customQuestions
    : window.TrainingAggregator
      ? window.TrainingAggregator.buildTrainingSession(pending.subId, pending.roundNumber)
      : [];
  if (!questions.length) {
    showToast("Für dieses Thema sind gerade keine Aufgaben verfügbar.", "error");
    return;
  }
  if (!pending.isMistakeDrill) questions = adaptQuestionsForMode(questions, mode, pending.subId);

  sessionState = {
    subId: pending.subId,
    roundNumber: pending.roundNumber,
    isMistakeDrill: pending.isMistakeDrill,
    title: pending.title,
    badge: pending.badge,
    mode,
    questions,
    index: 0,
    correctCount: 0,
    wrongIds: [],
    selectedOption: null,
    wordOrder: [],
    selectedErrorIndex: null,
    hintLevel: 0,
    formulaOpen: false,
    quickStreak: 0,
    checked: false,
  };

  prepareQuestionState();
  const modal = document.getElementById("exercise-modal");
  if (modal) {
    modal.classList.remove("hidden");
    const card = modal.querySelector(".modal-exercise");
    if (card) {
      ["standard", "satzbau", "schnell", "detektiv"].forEach((name) => card.classList.toggle(`mode-${name}`, name === mode));
    }
  }
  renderExerciseQuestion();
}

function startWeaknessDrill() {
  const keys = Object.keys(appState.mistakes || {});
  if (!keys.length) {
    showToast("Keine offenen Fehler zum Üben vorhanden!", "info");
    return;
  }
  const drillQuestions = [];
  for (const k of keys) {
    const m = appState.mistakes[k];
    if (m && m.question) {
      drillQuestions.push({ ...m.question, _mistakeKey: k });
    }
    if (drillQuestions.length >= 10) break;
  }
  startExerciseSession("weakness_drill", 1, drillQuestions, "Schwachstellen-Training");
}

function prepareQuestionState() {
  const q = sessionState.questions[sessionState.index];
  sessionState.selectedOption = null;
  sessionState.selectedErrorIndex = null;
  sessionState.checked = false;
  sessionState.hintLevel = 0;
  sessionState.formulaOpen = false;
  if (q.type === "words") {
    sessionState.wordOrder = [];
  }
}

function escapeRegExp(str) {
  return String(str).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function isShortQuotedTarget(inner) {
  const trimmed = String(inner || "").trim();
  if (!trimmed || trimmed.length > 28) return false;
  if (trimmed.includes("___") || /[.!]/.test(trimmed)) return false;
  return trimmed.split(/\s+/).length <= 3;
}

function formatInlinePromptSegment(rawText) {
  const pattern = /(\*\*[^*]{1,60}\*\*|\[[^\]]{2,48}\]|‚[^‘]{1,40}‘|„[^“]{1,60}“|_{3,})/g;
  let out = "";
  let lastIndex = 0;
  let match;

  while ((match = pattern.exec(rawText)) !== null) {
    if (match.index > lastIndex) {
      out += escapeHtml(rawText.slice(lastIndex, match.index));
    }
    const token = match[0];

    if (token.startsWith("**") && token.endsWith("**")) {
      const inner = token.slice(2, -2);
      out += `<span class="target-word-highlight">${escapeHtml(inner)}</span>`;
    } else if (token.startsWith("[") && token.endsWith("]")) {
      out += `<span class="target-word-highlight">${escapeHtml(token)}</span>`;
    } else if (token.startsWith("‚") && token.endsWith("‘")) {
      const inner = token.slice(1, -1);
      out += `‚<span class="target-word-highlight">${escapeHtml(inner)}</span>‘`;
    } else if (token.startsWith("„") && token.endsWith("“")) {
      const inner = token.slice(1, -1);
      if (isShortQuotedTarget(inner)) {
        out += `„<span class="target-word-highlight">${escapeHtml(inner)}</span>“`;
      } else {
        out += `„${formatInlinePromptSegment(inner)}“`;
      }
    } else {
      out += `<span class="target-word-highlight">${escapeHtml(token)}</span>`;
    }

    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < rawText.length) {
    out += escapeHtml(rawText.slice(lastIndex));
  }
  return out;
}

function formatExercisePromptHtml(q) {
  const rawPrompt = String((q && q.prompt) || "");
  if (!rawPrompt) return "";

  const explicitRaw = q && (q.targetWord !== undefined ? q.targetWord : q.highlight);
  const explicitTargets = (Array.isArray(explicitRaw) ? explicitRaw : [explicitRaw])
    .map((t) => String(t ?? "").trim())
    .filter(Boolean)
    .sort((a, b) => b.length - a.length);

  if (!explicitTargets.length) {
    return formatInlinePromptSegment(rawPrompt);
  }

  const targetRegex = new RegExp(`(${explicitTargets.map(escapeRegExp).join("|")})`, "g");
  let html = "";
  let lastIndex = 0;
  let match;

  while ((match = targetRegex.exec(rawPrompt)) !== null) {
    if (match.index > lastIndex) {
      html += formatInlinePromptSegment(rawPrompt.slice(lastIndex, match.index));
    }
    html += `<span class="target-word-highlight">${escapeHtml(match[0])}</span>`;
    lastIndex = targetRegex.lastIndex;
  }

  if (lastIndex < rawPrompt.length) {
    html += formatInlinePromptSegment(rawPrompt.slice(lastIndex));
  }
  return html;
}

function renderExerciseQuestion() {
  const total = sessionState.questions.length;
  const idx = sessionState.index;
  const q = sessionState.questions[idx];

  const bar = document.getElementById("exercise-progress-bar");
  const counter = document.getElementById("exercise-counter");
  const body = document.getElementById("exercise-body");
  const fb = document.getElementById("exercise-feedback");
  const checkBtn = document.getElementById("exercise-check-btn");
  const hintBtn = document.getElementById("exercise-hint-btn");
  const formulaBtn = document.getElementById("exercise-formula-btn");

  if (bar) bar.style.width = `${Math.round((idx / total) * 100)}%`;
  if (counter) counter.textContent = sessionState.mode === "schnell"
    ? `${idx + 1} / ${total} · 🔥 ${sessionState.quickStreak}`
    : `${idx + 1} / ${total}`;
  if (fb) {
    fb.className = "exercise-feedback hidden";
    fb.innerHTML = "";
  }
  if (checkBtn) {
    checkBtn.textContent = "PRÜFEN";
    checkBtn.className = "duo-btn btn-green";
    checkBtn.title = "Taste Enter";
    checkBtn.onclick = handleExercisePrimaryAction;
    checkBtn.classList.toggle("hidden", sessionState.mode === "schnell");
  }
  if (hintBtn) {
    hintBtn.classList.remove("hidden");
    hintBtn.disabled = false;
    hintBtn.textContent = `🔍 Tipp (${sessionState.hintLevel}/2)`;
  }
  if (formulaBtn) {
    formulaBtn.classList.toggle("is-active", sessionState.formulaOpen);
    formulaBtn.setAttribute("aria-expanded", String(sessionState.formulaOpen));
  }

  let interactionHtml = "";

  if (q.type === "mc") {
    interactionHtml = `
      <div class="mc-options-grid ${sessionState.mode === "schnell" ? "quick-check-options" : ""}">
        ${(q.options || []).map((opt, i) => `
          <button type="button" class="mc-option-btn ${sessionState.selectedOption === i ? "selected" : ""}" id="mc-opt-${i}" onclick="selectMcOption(${i})" title="Taste ${i + 1} / ${String.fromCharCode(65 + i)}">
            <span class="mc-key">${String.fromCharCode(65 + i)}</span>
            <span>${escapeHtml(opt)}</span>
          </button>
        `).join("")}
      </div>
    `;
  } else if (q.type === "gap") {
    interactionHtml = `
      <div class="gap-input-wrap">
        <input type="text" id="gap-answer-input" class="gap-text-input" placeholder="Antwort eingeben..." autocomplete="off" />
      </div>
    `;
  } else if (q.type === "words") {
    const bankWords = q.scrambled || q.words || [];
    const chosenIndices = sessionState.wordOrder;
    interactionHtml = `
      <div class="word-builder-area">
        <div class="word-drop-zone ${sessionState.mode === "satzbau" ? "satzklammer-frame" : ""}" id="word-drop-zone">
          ${chosenIndices.length === 0
            ? `<span class="word-placeholder">${sessionState.mode === "satzbau" ? "Satzklammer: Baue den Satz aus den Wortkarten." : "Tippe unten auf die Wörter, um den Satz zu bauen..."}</span>`
            : chosenIndices.map((wIdx) => `
                <button type="button" class="word-chip placed" onclick="removePlacedWord(${wIdx})">${escapeHtml(bankWords[wIdx])}</button>
              `).join("")}
        </div>
        <div class="word-bank-zone" id="word-bank-zone">
          ${bankWords.map((w, wIdx) => {
            const used = chosenIndices.includes(wIdx);
            return `
              <button type="button" class="word-chip ${used ? "used" : ""}" ${used ? "disabled" : ""} onclick="placeBankWord(${wIdx})">${escapeHtml(w)}</button>
            `;
          }).join("")}
        </div>
      </div>
    `;
  } else if (q.type === "detective") {
    interactionHtml = `
      <div class="detective-sentence" aria-label="Satz mit einem Fehler">
        ${sentenceTokens(q.detectiveSentence).map((word, wordIndex) => `
          <button type="button" class="detective-word ${sessionState.selectedErrorIndex === wordIndex ? "is-selected" : ""}" onclick="selectDetectiveWord(${wordIndex})">${escapeHtml(word)}</button>
        `).join(" ")}
      </div>
      <p class="detective-step">${sessionState.selectedErrorIndex === null ? "1. Tippe auf das falsche Wort." : "2. Wähle oder tippe die richtige Form."}</p>
      <div class="mc-options-grid detective-options">
        ${(q.options || []).map((opt, i) => `
          <button type="button" class="mc-option-btn ${sessionState.selectedOption === i ? "selected" : ""}" ${sessionState.selectedErrorIndex === null ? "disabled" : ""} onclick="selectDetectiveCorrection(${i})">
            <span class="mc-key">${String.fromCharCode(65 + i)}</span>
            <span>${escapeHtml(opt)}</span>
          </button>
        `).join("")}
      </div>
      <div class="gap-input-wrap">
        <input type="text" id="detective-answer-input" class="gap-text-input" placeholder="Oder richtige Form eintippen..." autocomplete="off" ${sessionState.selectedErrorIndex === null ? "disabled" : ""} />
      </div>
    `;
  }

  if (body) {
    const modeNames = { standard: "Standard-Mix", satzbau: "Satzbau-Trainer", schnell: "Schnell-Check", detektiv: "Fehler-Detektiv" };
    body.innerHTML = `
      <div class="q-meta-row">
        <span class="pill-badge pill-blue">${escapeHtml(sessionState.badge)}</span>
        <span class="q-topic-label">${escapeHtml(q.topic || sessionState.title)}</span>
        <span class="exercise-mode-label">${escapeHtml(modeNames[sessionState.mode] || modeNames.standard)}</span>
        <button type="button" class="duo-btn btn-outline btn-sm speak-btn" data-speak="${escapeHtml(q.prompt || "")}" onclick="speakGermanWord(this.dataset.speak)" title="Frage vorlesen" aria-label="Frage vorlesen">🔊 Anhören</button>
      </div>
      <h2 class="q-prompt">${formatExercisePromptHtml(q)}</h2>
      <div id="exercise-formula-card" class="exercise-formula-card ${sessionState.formulaOpen ? "" : "hidden"}">${getExerciseFormulaHtml()}</div>
      <div id="q-hint-box" class="q-hint-box hidden">${escapeHtml(q.hint || "")}</div>
      ${interactionHtml}
    `;
  }

  if (q.type === "gap") {
    setTimeout(() => {
      const inp = document.getElementById("gap-answer-input");
      if (inp) inp.focus();
    }, 40);
  }
}

function selectMcOption(i) {
  if (sessionState.checked) return;
  playUiSound("click");
  sessionState.selectedOption = i;
  document.querySelectorAll(".mc-option-btn").forEach((btn, idx) => {
    btn.classList.toggle("selected", idx === i);
  });
  if (sessionState.mode === "schnell") handleExercisePrimaryAction();
}

function selectDetectiveWord(index) {
  if (!sessionState || sessionState.checked) return;
  playUiSound("click");
  sessionState.selectedErrorIndex = index;
  document.querySelectorAll(".detective-word").forEach((word, wordIndex) => {
    word.classList.toggle("is-selected", wordIndex === index);
  });
  document.querySelectorAll(".detective-options .mc-option-btn").forEach((button) => {
    button.disabled = false;
  });
  const input = document.getElementById("detective-answer-input");
  if (input) input.disabled = false;
}

function selectDetectiveCorrection(index) {
  if (!sessionState || sessionState.checked || sessionState.selectedErrorIndex === null) return;
  playUiSound("click");
  sessionState.selectedOption = index;
  document.querySelectorAll(".detective-options .mc-option-btn").forEach((button, buttonIndex) => {
    button.classList.toggle("selected", buttonIndex === index);
  });
}

function placeBankWord(wIdx) {
  if (sessionState.checked) return;
  playUiSound("click");
  if (!sessionState.wordOrder.includes(wIdx)) {
    sessionState.wordOrder.push(wIdx);
    renderExerciseQuestion();
  }
}

function removePlacedWord(wIdx) {
  if (sessionState.checked) return;
  playUiSound("click");
  sessionState.wordOrder = sessionState.wordOrder.filter((i) => i !== wIdx);
  renderExerciseQuestion();
}

function showExerciseHint() {
  if (!sessionState || sessionState.checked || sessionState.hintLevel >= 2) return;
  playUiSound("click");
  const box = document.getElementById("q-hint-box");
  sessionState.hintLevel += 1;
  if (box) {
    box.textContent = getExerciseHintText(sessionState.questions[sessionState.index], sessionState.hintLevel);
    box.classList.remove("hidden");
  }
  const button = document.getElementById("exercise-hint-btn");
  if (button) {
    button.textContent = `🔍 Tipp (${sessionState.hintLevel}/2)`;
    button.disabled = sessionState.hintLevel >= 2;
  }
}

function getExerciseFormulaHtml() {
  if (!sessionState || !sessionState.subId) return "<strong>Prüfe die Regel aus dem aktuellen Thema.</strong>";
  const found = findSubtopicById(sessionState.subId);
  if (!found) return "<strong>Prüfe die Regel aus dem aktuellen Thema.</strong>";
  const theory = found.sub.theory || {};
  const formula = String(theory.merksatz || theory.rule || found.sub.subtitle || "").split(/[.!?]\s/)[0];
  const signals = [];
  const signalRegex = /[„"]([^„“”"]{1,40})[“”"]/g;
  let signalMatch;
  while ((signalMatch = signalRegex.exec(String(theory.rule || ""))) !== null && signals.length < 4) {
    const signal = signalMatch[1].trim();
    if (signal && !signals.includes(signal)) signals.push(signal);
  }
  if (!signals.length && found.sub.subtitle) {
    found.sub.subtitle.split(/[,&·]/).map((part) => part.trim()).filter(Boolean).slice(0, 4).forEach((part) => signals.push(part));
  }
  const examples = Array.isArray(theory.examples) ? theory.examples.slice(0, 2) : [];
  return `
    <div class="formula-card-heading">💡 Formel</div>
    <div class="formula-card-rule">${formatGrammarText(formula || found.sub.title)}</div>
    ${signals.length ? `<div class="formula-signals"><strong>Signalwörter:</strong> ${signals.map(escapeHtml).join(" · ")}</div>` : ""}
    ${examples.length ? `<div class="formula-examples">${examples.map((example) => `
      <div><span class="formula-example-label">✓</span> ${formatGrammarText(example.ok)}${example.bad ? `<div class="formula-example-bad">✗ ${formatGrammarText(example.bad)}</div>` : ""}</div>
    `).join("")}</div>` : ""}
  `;
}

function toggleExerciseFormula() {
  if (!sessionState) return;
  sessionState.formulaOpen = !sessionState.formulaOpen;
  const card = document.getElementById("exercise-formula-card");
  const button = document.getElementById("exercise-formula-btn");
  if (card) card.classList.toggle("hidden", !sessionState.formulaOpen);
  if (button) {
    button.classList.toggle("is-active", sessionState.formulaOpen);
    button.setAttribute("aria-expanded", String(sessionState.formulaOpen));
  }
}

function getExerciseHintText(q, level) {
  if (level === 1) {
    if (q.type === "detective") return "Achte auf die markierte Satzstelle: Welches Wort passt nicht zur Grammatik des ganzen Satzes?";
    if (q.type === "words") return "Finde zuerst das finite Verb. Gibt es ein Signalwort oder einen Nebensatz, der seine Position bestimmt?";
    return "Prüfe das Signalwort direkt bei der Lücke und bestimme, welche Wortart oder Satzregel gefragt ist.";
  }
  const expected = getExpectedAnswerText(q);
  const explanation = q.rule || "Die Form folgt der Regel dieses Themas.";
  return `Gesuchte Form: ${expected}. ${explanation}`;
}

function isAnswerCorrect(q) {
  if (q.type === "mc") {
    return sessionState.selectedOption === q.correct;
  }
  if (q.type === "gap") {
    const inp = document.getElementById("gap-answer-input");
    const userVal = normalizeAnswer(inp ? inp.value : "");
    if (!userVal) return null;
    const validList = [q.answer, ...(Array.isArray(q.altAnswers) ? q.altAnswers : [])]
      .filter(Boolean)
      .map(normalizeAnswer);
    return validList.includes(userVal);
  }
  if (q.type === "words") {
    const bankWords = q.scrambled || q.words || [];
    if (!sessionState.wordOrder.length) return null;
    const built = sessionState.wordOrder.map((i) => bankWords[i]).join(" ");
    return normalizeAnswer(built) === normalizeAnswer(q.answer);
  }
  if (q.type === "detective") {
    if (sessionState.selectedErrorIndex === null) return null;
    const inp = document.getElementById("detective-answer-input");
    const userVal = normalizeAnswer(inp ? inp.value : "");
    if (userVal) return userVal === normalizeAnswer(q.answer);
    if (sessionState.selectedOption !== null) return sessionState.selectedOption === q.correct;
    return null;
  }
  return false;
}

function getExpectedAnswerText(q) {
  if (q.type === "mc") return (q.options && q.options[q.correct]) || "";
  if (q.type === "detective") return q.answer || "";
  return q.answer || "";
}

function handleExercisePrimaryAction() {
  if (!sessionState) return;

  if (!sessionState.checked) {
    const q = sessionState.questions[sessionState.index];
    if (q.type === "mc" && sessionState.selectedOption === null) {
      showToast("Bitte wähle zuerst eine Antwort aus.", "info");
      return;
    }
    const verdict = isAnswerCorrect(q);
    if (verdict === null) {
      showToast("Bitte gib eine Antwort ein oder wähle Wörter aus.", "info");
      return;
    }

    sessionState.checked = true;
    const fb = document.getElementById("exercise-feedback");
    const checkBtn = document.getElementById("exercise-check-btn");
    const hintBtn = document.getElementById("exercise-hint-btn");
    if (hintBtn) hintBtn.classList.add("hidden");
    if (checkBtn) checkBtn.classList.remove("hidden");

    if (verdict) {
      sessionState.correctCount += 1;
      if (sessionState.mode === "schnell") sessionState.quickStreak += 1;
      playUiSound("correct");
      if (q.type === "mc") {
        const chosenBtn = document.getElementById(`mc-opt-${sessionState.selectedOption}`);
        if (chosenBtn) chosenBtn.classList.add("is-correct");
      }
      if (q.type === "detective") {
        const selectedWord = document.querySelectorAll(".detective-word")[sessionState.selectedErrorIndex];
        if (selectedWord) selectedWord.classList.add("is-correct");
      }
      if (q._mistakeKey && appState.mistakes[q._mistakeKey]) {
        delete appState.mistakes[q._mistakeKey];
      }
      if (fb) {
        fb.className = "exercise-feedback is-correct";
        fb.innerHTML = `<strong>Richtig!</strong> <span>${escapeHtml(q.rule || "Sehr gut gemacht.")}${sessionState.mode === "schnell" ? ` · 🔥 Serie: ${sessionState.quickStreak}` : ""}</span>`;
      }
      if (sessionState.mode === "schnell") {
        const counter = document.getElementById("exercise-counter");
        if (counter) counter.textContent = `${sessionState.index + 1} / ${sessionState.questions.length} · 🔥 ${sessionState.quickStreak}`;
      }
      if (checkBtn) {
        checkBtn.textContent = sessionState.index === sessionState.questions.length - 1 ? "ERGEBNIS SEHEN" : "WEITER ▶";
        checkBtn.className = "duo-btn btn-green";
      }
    } else {
      playUiSound("wrong");
      if (sessionState.mode === "schnell") sessionState.quickStreak = 0;
      if (sessionState.mode === "schnell") {
        const counter = document.getElementById("exercise-counter");
        if (counter) counter.textContent = `${sessionState.index + 1} / ${sessionState.questions.length} · 🔥 0`;
      }
      sessionState.wrongIds.push(q.id);
      if (q.type === "mc") {
        const chosenBtn = document.getElementById(`mc-opt-${sessionState.selectedOption}`);
        const rightBtn = document.getElementById(`mc-opt-${q.correct}`);
        if (chosenBtn) chosenBtn.classList.add("is-wrong");
        if (rightBtn) rightBtn.classList.add("is-correct");
      }
      if (q.type === "detective") {
        const selectedWord = document.querySelectorAll(".detective-word")[sessionState.selectedErrorIndex];
        const targetWord = document.querySelectorAll(".detective-word")[q.targetIndex];
        if (selectedWord) selectedWord.classList.add("is-wrong");
        if (targetWord) targetWord.classList.add("is-correct");
      }
      const mKey = q._mistakeKey || `${sessionState.subId}__${q.id}`;
      appState.mistakes[mKey] = {
        subId: sessionState.subId,
        topic: q.topic || sessionState.title,
        question: q,
        wrongCount: ((appState.mistakes[mKey] && appState.mistakes[mKey].wrongCount) || 0) + 1,
        updatedAt: getTodayStr()
      };
      const expected = getExpectedAnswerText(q);
      if (fb) {
        fb.className = "exercise-feedback is-wrong";
        fb.innerHTML = `
          <strong>Nicht ganz.</strong>
          <span>Richtige Lösung: <b>${escapeHtml(expected)}</b>. ${escapeHtml(q.rule || "")}${sessionState.mode === "schnell" ? " · Serie zurück auf 0." : ""}</span>
        `;
      }
      if (checkBtn) {
        checkBtn.textContent = sessionState.index === sessionState.questions.length - 1 ? "ERGEBNIS SEHEN" : "WEITER ▶";
        checkBtn.className = "duo-btn btn-coral";
      }
    }
    saveState(false);
    return;
  }

  if (sessionState.index < sessionState.questions.length - 1) {
    sessionState.index += 1;
    prepareQuestionState();
    renderExerciseQuestion();
  } else {
    finishExerciseSession();
  }
}

function finishExerciseSession() {
  playUiSound("complete");
  const total = sessionState.questions.length;
  const correct = sessionState.correctCount;
  const accuracy = Math.round((correct / total) * 100);
  const earnedXp = Math.max(10, correct * 5 + (accuracy === 100 ? 10 : 0));

  appState.xp = (appState.xp || 0) + earnedXp;
  appState.todayXp = (appState.todayXp || 0) + earnedXp;
  appState.lastActiveDate = getTodayStr();

  let subCompletedCount = 0;
  let nextRound = sessionState.roundNumber;
  let modDoneCount = 0;
  let modCupEarned = false;

  if (!sessionState.isMistakeDrill && sessionState.subId) {
    const subId = sessionState.subId;
    const prevStars = appState.subtopicStars[subId] || 0;
    const newStars = accuracy >= 90 ? 3 : accuracy >= 70 ? 2 : 1;
    if (newStars > prevStars) appState.subtopicStars[subId] = newStars;

    const doneList = getCompletedRoundsForSubtopic(subId);
    if (!doneList.includes(sessionState.roundNumber)) {
      doneList.push(sessionState.roundNumber);
      doneList.sort((a, b) => a - b);
    }
    appState.completedTrainings[subId] = doneList;
    subCompletedCount = doneList.length;
    nextRound = getNextRecommendedRound(subId);

    const found = findSubtopicById(subId);
    if (found && found.mod) {
      modDoneCount = getModuleCompletedTrainings(found.mod);
      modCupEarned = isModuleMastered(found.mod);
    }
  }

  saveState(true);

  const bar = document.getElementById("exercise-progress-bar");
  const counter = document.getElementById("exercise-counter");
  const body = document.getElementById("exercise-body");
  const fb = document.getElementById("exercise-feedback");
  const checkBtn = document.getElementById("exercise-check-btn");
  const hintBtn = document.getElementById("exercise-hint-btn");

  if (bar) bar.style.width = "100%";
  if (counter) counter.textContent = "FERTIG";
  if (fb) fb.className = "exercise-feedback hidden";
  if (hintBtn) hintBtn.classList.add("hidden");

  const progressSummaryHtml = sessionState.isMistakeDrill
    ? ""
    : `
      <div class="session-progress-banner">
        <div><strong>Thema-Fortschritt:</strong> ${subCompletedCount} / ${TRAININGS_PER_SUBTOPIC} Trainings erledigt</div>
        <div><strong>Modul-Fortschritt:</strong> ${modDoneCount} / ${MODULE_TRAINING_TARGET} ${modCupEarned ? "· 🏆 Pokal freigeschaltet!" : ""}</div>
      </div>
    `;

  if (body) {
    body.innerHTML = `
      <div class="session-summary-card">
        <div class="summary-trophy">${modCupEarned ? "🏆" : accuracy >= 80 ? "⚽" : "💪"}</div>
        <h2 class="summary-title">${escapeHtml(sessionState.title)} (${sessionState.isMistakeDrill ? "Fehler-Check" : `Training ${sessionState.roundNumber}/${TRAININGS_PER_SUBTOPIC}`})</h2>
        <p class="summary-sub">Du hast <strong>${correct} von ${total}</strong> Aufgaben richtig gelöst (${accuracy}%).</p>
        <div class="summary-xp-pill">+${earnedXp} XP verdient!</div>
        ${progressSummaryHtml}
      </div>
    `;
  }

  if (checkBtn) {
    checkBtn.textContent = !sessionState.isMistakeDrill && subCompletedCount < TRAININGS_PER_SUBTOPIC
      ? `Training ${nextRound}/${TRAININGS_PER_SUBTOPIC} ▶`
      : "FERTIG";
    checkBtn.className = "duo-btn btn-green";
    checkBtn.onclick = () => {
      const targetSub = sessionState.subId;
      const wasDrill = sessionState.isMistakeDrill;
      const canNext = !wasDrill && subCompletedCount < TRAININGS_PER_SUBTOPIC;
      closeExerciseModal();
      renderCurrentTab();
      if (canNext) {
        startExerciseSession(targetSub, nextRound);
      }
    };
  }
}

function closeExerciseModal() {
  const modal = document.getElementById("exercise-modal");
  if (modal) modal.classList.add("hidden");
  const card = modal && modal.querySelector(".modal-exercise");
  if (card) card.classList.remove("mode-standard", "mode-satzbau", "mode-schnell", "mode-detektiv");
  sessionState = null;
  renderCurrentTab();
}

// --------------------------------------------------------------------------
// TAB 6: Fehlertraining
// --------------------------------------------------------------------------
function renderFehlertraining(container) {
  const keys = Object.keys(appState.mistakes || {});
  const items = keys.map((k) => ({ key: k, ...appState.mistakes[k] })).filter((m) => m.question);

  container.innerHTML = `
    <div class="section-head-card">
      <div>
        <h1 class="page-heading">Fehlertraining & Schwachstellen</h1>
        <p class="page-sub">${items.length === 0 ? "Aktuell keine offenen Fehler – weiter so!" : `${items.length} Aufgaben gezielt wiederholen und sicher beherrschen.`}</p>
      </div>
      ${items.length > 0 ? `
        <button type="button" class="duo-btn btn-green" onclick="startWeaknessDrill()">Alle Fehler trainieren ▶</button>
      ` : ""}
    </div>

    ${items.length === 0 ? `
      <div class="empty-card">
        <div class="empty-icon">🎯</div>
        <h3>Keine offenen Fehler</h3>
        <p>Wenn in einem der 30 Trainings pro Thema einmal eine Antwort daneben geht, landet sie automatisch hier.</p>
        <button type="button" class="duo-btn btn-blue" onclick="switchTab('lernpfad')">Zum Lernpfad</button>
      </div>
    ` : `
      <div class="mistakes-list">
        ${items.map((m) => `
          <div class="mistake-card">
            <div class="mistake-top">
              <span class="pill-badge pill-coral">${escapeHtml(m.topic || m.subId)}</span>
              <span class="mistake-count">${m.wrongCount || 1}× falsch</span>
            </div>
            <p class="mistake-prompt">${escapeHtml(m.question.prompt)}</p>
            <div class="mistake-solution">Lösung: <strong>${escapeHtml(getExpectedAnswerText(m.question))}</strong></div>
          </div>
        `).join("")}
      </div>
    `}
  `;
}

// --------------------------------------------------------------------------
// TAB 7: KI-Coach (Interaktiver Regel- & Aufgaben-Assistent)
// --------------------------------------------------------------------------
function generateCoachReply(userText) {
  const t = userText.toLowerCase();
  if (t.includes("dass") || t.includes("das")) {
    return "<b>das oder dass?</b><br>1. Lässt sich das Wort durch <i>welches, dieses</i> oder <i>jenes</i> ersetzen? Dann schreibt man <b>das</b> (Relativpronomen/Artikel), z. B. <i>„Das Buch, <u>das</u> du liest...“</i><br>2. Leitet es einen Nebensatz ein und lässt sich nicht durch <i>welches</i> ersetzen, schreibt man <b>dass</b>, z. B. <i>„Ich hoffe, <u>dass</u> es klappt.“</i>";
  }
  if (t.includes("konjunktiv i") || t.includes("indirekte rede")) {
    return "<b>Konjunktiv I (Indirekte Rede):</b><br>Man bildet ihn aus dem Präsensstamm + <b>-e</b> (3. Person Singular: <i>er habe, sie gehe, er komme</i>). Ist die Form im Plural identisch mit dem Indikativ (<i>sie kommen</i>), weicht man auf den <b>Konjunktiv II</b> aus (<i>sie kämen</i>).";
  }
  if (t.includes("konjunktiv ii") || t.includes("würde")) {
    return "<b>Konjunktiv II & „würde“:</b><br>Bei starken Verben nutzt man meist die Umlautform vom Präteritum (<i>wäre, hätte, käme, wüsste</i>). Bei <i>sein, haben, können, müssen, dürfen</i> klingt die direkte Form stilistisch besser als <i>„würde + Infinitiv“</i>.";
  }
  if (t.includes("komma") || t.includes("nebensatz") || t.includes("infinitiv")) {
    return "<b>Kommasetzung im Satzgefüge:</b><br>Haupt- und Nebensatz werden durch ein Komma getrennt (<i>„Weil es regnet, bleiben wir drinnen.“</i>). Eingeschobene Relativsätze bekommen zwei Kommas (vorne und hinten). Erweiterte Infinitivgruppen mit Signalwörtern (<i>um, ohne, statt, anstatt, damit, als</i>) bekommen ebenfalls ein Komma.";
  }
  if (t.includes("passiv")) {
    return "<b>Aktiv und Passiv:</b><br>Beim <b>Vorgangspassiv</b> wird das Akkusativobjekt zum Subjekt und das Prädikat besteht aus <b>werden + Partizip II</b> (Präsens: <i>wird repariert</i>, Präteritum: <i>wurde repariert</i>, Perfekt: <i>ist repariert worden</i>).";
  }
  if (t.includes("30") || t.includes("pokal") || t.includes("training")) {
    return "<b>30 Trainings & Pokale:</b><br>Jedes der 60 Unterthemen besitzt <b>30 Trainings à 10 Fragen</b>. Ein Modul (3 Unterthemen = <b>90 Trainings</b>) erhält den Pokal <b>🏆</b>, sobald alle 90 Trainings abgeschlossen sind.";
  }
  return `<b>Grammatik-Tipp zu „${escapeHtml(userText)}“:</b><br>Bestimme zuerst die Wortart oder Satzgliedfunktion (Subjekt, Prädikat, Objekt, Adverbiale, Nebensatz). Wenn du magst, nenne ein konkretes Thema wie <i>das/dass, Konjunktiv I, Konjunktiv II, Passiv, Satzglieder</i> oder <i>Kommasetzung</i> – ich erkläre es Schritt für Schritt!`;
}

function renderKiCoach(container) {
  if (!Array.isArray(appState.chatHistory) || appState.chatHistory.length === 0) {
    appState.chatHistory = [
      {
        role: "assistant",
        html: "Hallo! Ich bin dein <b>DeutschCoach</b> für Klasse 6 & 7. Frag mich nach Regeln (<i>das/dass, Kommasetzung, Konjunktiv I/II, Passiv, Satzglieder, Inhaltsangabe</i>) oder lass dir ein Beispiel erklären."
      }
    ];
  }

  const quickPrompts = [
    "Wann schreibt man das und wann dass?",
    "Wie bilde ich den Konjunktiv I?",
    "Wann steht ein Komma bei um ... zu?",
    "Unterschied Vorgangspassiv und Zustandspassiv?"
  ];

  container.innerHTML = `
    <div class="section-head-card">
      <div>
        <h1 class="page-heading">KI-Grammatik-Coach</h1>
        <p class="page-sub">Sofortige Hilfe zu Rechtschreibung, Zeichensetzung, Grammatik und Textsorten.</p>
      </div>
      <button type="button" class="duo-btn btn-outline sm" onclick="appState.chatHistory=[]; saveState(false); renderCurrentTab();">Chat leeren</button>
    </div>

    <div class="coach-quick-row">
      ${quickPrompts.map((qp) => `
        <button type="button" class="cat-chip" onclick="sendCoachMessage('${escapeHtml(qp).replace(/'/g, "\\'")}')">${escapeHtml(qp)}</button>
      `).join("")}
    </div>

    <div class="coach-chat-box">
      <div class="coach-messages" id="coach-messages">
        ${appState.chatHistory.map((m) => `
          <div class="chat-bubble ${m.role === "user" ? "is-user" : "is-bot"}">
            ${m.role === "user" ? escapeHtml(m.text) : m.html}
          </div>
        `).join("")}
      </div>
      <form class="coach-input-form" onsubmit="event.preventDefault(); const inp=document.getElementById('coach-input'); sendCoachMessage(inp.value); inp.value='';">
        <input type="text" id="coach-input" class="coach-input" placeholder="Stelle eine Frage zur deutschen Grammatik oder Rechtschreibung..." autocomplete="off" />
        <button type="submit" class="duo-btn btn-green">Senden</button>
      </form>
    </div>
  `;

  const msgList = document.getElementById("coach-messages");
  if (msgList) msgList.scrollTop = msgList.scrollHeight;
}

function sendCoachMessage(text) {
  const clean = String(text || "").trim();
  if (!clean) return;
  playUiSound("click");
  appState.chatHistory.push({ role: "user", text: clean });
  appState.chatHistory.push({ role: "assistant", html: generateCoachReply(clean) });
  saveState(false);
  renderKiCoach(document.getElementById("main-view"));
}

// --------------------------------------------------------------------------
// TAB 8: Profil & Admin (Code-Wechsel, Cloud-Sync, Export/Import)
// --------------------------------------------------------------------------
function renderProfil(container) {
  const known = listKnownProfiles();
  const cfg = appState.syncConfig || DEFAULT_SYNC_CONFIG;

  container.innerHTML = `
    <div class="section-head-card">
      <div>
        <h1 class="page-heading">Profil & Synchronisation</h1>
        <p class="page-sub">Aktiver Code: <strong>${escapeHtml(appState.profileCode)}</strong> · ${appState.xp} XP · ${appState.streak} Tage Serie</p>
      </div>
    </div>

    <div class="profile-grid">
      <section class="widget-card">
        <h3>Schüler-Code wechseln oder anlegen</h3>
        <p class="widget-desc">Über den Code werden XP, Serie und alle 30 Trainings pro Thema getrennt gespeichert.</p>
        <div class="profile-switch-row">
          <input type="text" id="profile-code-input" class="gap-text-input" value="${escapeHtml(appState.profileCode)}" placeholder="z. B. SCHUELER-7G" />
          <button type="button" class="duo-btn btn-green" onclick="switchProfileCode(document.getElementById('profile-code-input').value)">Laden / Wechseln</button>
        </div>
        <div class="known-profiles-row">
          ${known.map((c) => `
            <button type="button" class="cat-chip ${c === appState.profileCode ? "active" : ""}" onclick="switchProfileCode('${escapeHtml(c)}')">${escapeHtml(c)}</button>
          `).join("")}
        </div>
      </section>

      <section class="widget-card">
        <h3>Cloud-Sync Endpunkt (Optional)</h3>
        <p class="widget-desc">Verbinde optional einen REST-/Webhook-Endpunkt für geräteübergreifenden Abgleich.</p>
        <div class="form-stack">
          <label class="form-label">Endpoint-URL</label>
          <input type="url" id="sync-endpoint-input" class="gap-text-input" value="${escapeHtml(cfg.endpoint || "")}" placeholder="https://.../rest/v1/progress" />
          <label class="form-label">API-Key (optional)</label>
          <input type="password" id="sync-apikey-input" class="gap-text-input" value="${escapeHtml(cfg.apiKey || "")}" placeholder="Bearer / anon key" />
          <label class="checkbox-row">
            <input type="checkbox" id="sync-auto-input" ${cfg.autoSync ? "checked" : ""} />
            <span>Nach jedem Training automatisch synchronisieren</span>
          </label>
          <div class="widget-action-row">
            <button type="button" class="duo-btn btn-blue flex-1" onclick="saveSyncSettings()">Einstellungen speichern</button>
            <button type="button" class="duo-btn btn-outline" onclick="syncNow(false)">Jetzt testen</button>
          </div>
        </div>
      </section>

      <section class="widget-card">
        <h3>Backup & Zurücksetzen</h3>
        <p class="widget-desc">Sichere deinen Fortschritt als JSON oder setze das aktuelle Profil zurück.</p>
        <div class="widget-action-row">
          <button type="button" class="duo-btn btn-outline flex-1" onclick="exportProgressJson()">JSON exportieren</button>
          <button type="button" class="duo-btn btn-coral-soft" onclick="resetCurrentProfile()">Profil zurücksetzen</button>
        </div>
      </section>
    </div>
  `;
}

function saveSyncSettings() {
  const ep = document.getElementById("sync-endpoint-input");
  const key = document.getElementById("sync-apikey-input");
  const auto = document.getElementById("sync-auto-input");
  appState.syncConfig = {
    provider: "custom",
    endpoint: ep ? ep.value.trim() : "",
    apiKey: key ? key.value.trim() : "",
    autoSync: auto ? auto.checked : true
  };
  saveState(false);
  showToast("Synchronisations-Einstellungen gespeichert.", "success");
  syncNow(false);
}

function exportProgressJson() {
  const blob = new Blob([JSON.stringify(appState, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${appState.profileCode.toLowerCase()}-deutschcoach.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast("Fortschritt als JSON exportiert.", "success");
}

function resetCurrentProfile() {
  if (!confirm(`Möchtest du den gesamten Fortschritt für „${appState.profileCode}“ wirklich zurücksetzen?`)) return;
  const code = appState.profileCode;
  try {
    localStorage.removeItem(storageKeyFor(code));
  } catch (_) {}
  loadStateForProfile(code);
  saveState(false);
  renderCurrentTab();
  showToast(`Profil „${code}“ wurde zurückgesetzt.`, "info");
}

// --------------------------------------------------------------------------
// Tastaturnavigation in Modalen (#exercise-modal & #theory-modal)
// --------------------------------------------------------------------------
function initModalKeyboardNavigation() {
  window.addEventListener("keydown", (e) => {
    const exerciseModal = document.getElementById("exercise-modal");
    const theoryModal = document.getElementById("theory-modal");
    const modeModal = document.getElementById("mode-selection-modal");
    const isExerciseOpen = exerciseModal && !exerciseModal.classList.contains("hidden");
    const isTheoryOpen = theoryModal && !theoryModal.classList.contains("hidden");
    const isModeOpen = modeModal && !modeModal.classList.contains("hidden");

    if (!isExerciseOpen && !isTheoryOpen && !isModeOpen) return;

    // Taste Escape: schließt das aktive Modal
    if (e.key === "Escape") {
      e.preventDefault();
      if (isExerciseOpen) {
        closeExerciseModal();
      } else if (isTheoryOpen) {
        closeTheoryModal();
      } else if (isModeOpen) {
        closeModeSelection();
      }
      return;
    }

    if (isExerciseOpen) {
      const activeEl = document.activeElement;
      const isInputFocused =
        activeEl &&
        (activeEl.tagName === "INPUT" ||
          activeEl.tagName === "TEXTAREA" ||
          activeEl.tagName === "SELECT" ||
          activeEl.isContentEditable);

      // Taste Enter: Primäraktion im Übungsmodal ausführen
      if (e.key === "Enter") {
        e.preventDefault();
        handleExercisePrimaryAction();
        return;
      }

      // Tasten 1–4 und A–D (ohne Beachtung von Groß-/Kleinschreibung) für MC-Aufgaben
      if (!isInputFocused && sessionState && !sessionState.checked) {
        const q = sessionState.questions && sessionState.questions[sessionState.index];
        if (q && q.type === "mc" && Array.isArray(q.options)) {
          let targetIndex = -1;
          const keyUpper = e.key.toUpperCase();
          if (e.key === "1" || keyUpper === "A") targetIndex = 0;
          else if (e.key === "2" || keyUpper === "B") targetIndex = 1;
          else if (e.key === "3" || keyUpper === "C") targetIndex = 2;
          else if (e.key === "4" || keyUpper === "D") targetIndex = 3;

          if (targetIndex >= 0 && targetIndex < q.options.length) {
            e.preventDefault();
            selectMcOption(targetIndex);
          }
        }
      }
    }
  });
}

// --------------------------------------------------------------------------
// Initialisierung
// --------------------------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
  loadPreferences();
  initModalKeyboardNavigation();
  let initialCode = "SCHUELER-7G";
  try {
    const savedActive = localStorage.getItem(`${STORAGE_PREFIX}active_profile`);
    if (savedActive) initialCode = savedActive;
  } catch (_) {}
  loadStateForProfile(initialCode);
  activePathGrade = appState.gradeFocus || "kl7";
  activeTheoryGrade = appState.gradeFocus || "kl7";
  activeInhaltGrade = appState.gradeFocus || "kl7";
  saveState(false);
  renderCurrentTab();
});

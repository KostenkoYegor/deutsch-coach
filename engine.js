// ============================================================================
// Daniel DeutschCoach · Lern-Engine, Themenfortschritt & Cloud-Sync
// ============================================================================

const STORAGE_PREFIX = "deutschcoach_v6_";
const THEME_PREF_KEY = "daniel_deutschcoach_theme_v1";
const BACKUP_SIGNATURE = "daniel-deutschcoach-progress";
const DAILY_GOAL_XP_OPTIONS = [240, 480, 720, 960];
const DEFAULT_DAILY_GOAL_XP = 480;
const WEEKLY_TEAM_GOAL_XP = 4800;

function normalizeDailyGoalXp(value) {
  const numeric = Number(value);
  return DAILY_GOAL_XP_OPTIONS.includes(numeric) ? numeric : DEFAULT_DAILY_GOAL_XP;
}

const VOCAB_THEME_CATEGORIES = [
  "Schule & Lernen",
  "Sprache & Kommunikation",
  "Denken & Analyse",
  "Gefühle & Beziehungen",
  "Gesellschaft & Politik",
  "Wirtschaft & Handel",
  "Natur & Tiere",
  "Medien & Journalismus",
  "Körper & Gesundheit",
  "Alltag & Familie",
  "Reisen, Verkehr & Geografie",
  "Kultur & Kunst",
  "Zeit, Menge & Veränderung",
  "Konnektoren, Präpositionen & Satzbau",
  "Wohnen & Mietrecht",
  "Behörden & Bürokratie",
  "Arbeit & Bewerbung",
  "Finanzen & Bankwesen",
  "Technik & Industrie",
  "Charakter & Eigenschaften",
  "Hochschule & Wissenschaft",
  "Literatur & Text",
  "Planen, Handeln & Entscheiden",
  "Umwelt, Energie & Klima",
  "Digitales & Informatik",
  "Sport & Freizeit",
  "Geschichte & Zeitgeschichte",
  "Recht, Justiz & Grundrechte",
  "Werkstoffkunde & Mechanik",
  "Bewerbung & Karriere",
  "Pronomen & Begleiter",
  "Redewendungen & Sprichwörter"
];
const VOCAB_THEME_CATEGORY_ALIASES = {
  schule: "Schule & Lernen",
  sprache: "Sprache & Kommunikation",
  denken: "Denken & Analyse",
  gefuehle: "Gefühle & Beziehungen",
  gesellschaft: "Gesellschaft & Politik",
  wirtschaft: "Wirtschaft & Handel",
  natur: "Natur & Tiere",
  medien: "Medien & Journalismus",
  technik: "Digitales & Informatik",
  gesundheit: "Körper & Gesundheit",
  alltag: "Alltag & Familie",
  reisen: "Reisen, Verkehr & Geografie",
  kultur: "Kultur & Kunst",
  zeit: "Zeit, Menge & Veränderung",
  konnektoren: "Konnektoren, Präpositionen & Satzbau",
  wohnen: "Wohnen & Mietrecht",
  behoerden: "Behörden & Bürokratie",
  arbeit: "Arbeit & Bewerbung",
  finanzen: "Finanzen & Bankwesen",
  industrie: "Technik & Industrie",
  charakter: "Charakter & Eigenschaften",
  wissenschaft: "Hochschule & Wissenschaft",
  literatur: "Literatur & Text",
  planung: "Planen, Handeln & Entscheiden",
  umwelt: "Umwelt, Energie & Klima",
  digital: "Digitales & Informatik",
  sport: "Sport & Freizeit",
  geschichte: "Geschichte & Zeitgeschichte",
  recht: "Recht, Justiz & Grundrechte",
  mechanik: "Werkstoffkunde & Mechanik",
  karriere: "Bewerbung & Karriere",
  pronomen: "Pronomen & Begleiter",
  redewendungen: "Redewendungen & Sprichwörter"
};
const FOOTBALL_LEAGUES = DinoCore.LEAGUES;
const EXTRA_TROPHIES = [
  ["xp_3000", "Ligen", "der Liga-Anwärter", "bronze", 50, "xp", 60000, "60.000 Gesamt-XP erreicht"],
  ["xp_10000", "Ligen", "der Aufstiegsjäger", "silver", 100, "xp", 210000, "210.000 Gesamt-XP erreicht"],
  ["xp_25000", "Ligen", "der Liga-Stratege", "gold", 160, "xp", 520000, "520.000 Gesamt-XP erreicht"],
  ["xp_40000", "Ligen", "der Meisterschaftsanwärter", "gold", 200, "xp", 830000, "830.000 Gesamt-XP erreicht"],
  ["xp_60000", "Ligen", "die Liga-Legende", "platinum", 750, "xp", 1250000, "1.250.000 Gesamt-XP erreicht"],
  ["vocab_25", "Wortschatz", "der Wort-Pass", "bronze", 40, "vocab", 25, "25 Wörter gelernt"],
  ["vocab_75", "Wortschatz", "die Wort-Flanke", "bronze", 60, "vocab", 75, "75 Wörter gelernt"],
  ["vocab_150", "Wortschatz", "der Vokabel-Spielmacher", "silver", 100, "vocab", 150, "150 Wörter gelernt"],
  ["vocab_200", "Wortschatz", "die Sprachstaffel", "silver", 120, "vocab", 200, "200 Wörter gelernt"],
  ["vocab_350", "Wortschatz", "der Wort-Angreifer", "gold", 160, "vocab", 350, "350 Wörter gelernt"],
  ["vocab_400", "Wortschatz", "die Vokabel-Elf", "gold", 180, "vocab", 400, "400 Wörter gelernt"],
  ["vocab_750", "Wortschatz", "der Wort-Taktiker", "gold", 200, "vocab", 750, "750 Wörter gelernt"],
  ["vocab_1000", "Wortschatz", "das Wörter-Tausend", "platinum", 600, "vocab", 1000, "1.000 Wörter gelernt"],
  ["vocab_1250", "Wortschatz", "der Sprach-Regisseur", "platinum", 600, "vocab", 1250, "1.250 Wörter gelernt"],
  ["vocab_1500", "Wortschatz", "die Wort-Gala", "platinum", 650, "vocab", 1500, "1.500 Wörter gelernt"],
  ["vocab_1750", "Wortschatz", "der Vokabel-Stratege", "platinum", 650, "vocab", 1750, "1.750 Wörter gelernt"],
  ["vocab_2000", "Wortschatz", "die Sprach-Meisterschaft", "platinum", 700, "vocab", 2000, "2.000 Wörter gelernt"],
  ["vocab_3000", "Wortschatz", "der Wort-Rekordhalter", "platinum", 750, "vocab", 3000, "3.000 Wörter gelernt"],
  ["subtopic_2", "Lernpfad", "der Doppelpass", "bronze", 40, "subtopics", 2, "2 Unterthemen gemeistert"],
  ["subtopic_10", "Lernpfad", "die Taktiktafel", "silver", 100, "subtopics", 10, "10 Unterthemen gemeistert"],
  ["subtopic_20", "Lernpfad", "der Themen-Kapitän", "silver", 140, "subtopics", 20, "20 Unterthemen gemeistert"],
  ["subtopic_30", "Lernpfad", "die Lernpfad-Elf", "gold", 180, "subtopics", 30, "30 Unterthemen gemeistert"],
  ["subtopic_40", "Lernpfad", "der Themen-Meister", "gold", 200, "subtopics", 40, "40 Unterthemen gemeistert"],
  ["subtopic_50", "Lernpfad", "die Lernpfad-Krone", "platinum", 625, "subtopics", 50, "50 Unterthemen gemeistert"],
  ["subtopic_60", "Lernpfad", "der Themen-Champion", "platinum", 750, "subtopics", 60, "60 Unterthemen gemeistert"],
  ["module_2", "Lernpfad", "die Etappen-Serie", "silver", 100, "modules", 2, "2 Etappen komplett"],
  ["module_3", "Lernpfad", "der Etappen-Kapitän", "silver", 120, "modules", 3, "3 Etappen komplett"],
  ["module_7", "Lernpfad", "die Taktik-Meisterin", "gold", 200, "modules", 7, "7 Etappen komplett"],
  ["round_5", "Training", "der Trainingspass", "bronze", 40, "roundsCompleted", 5, "5 Runden abgeschlossen"],
  ["round_25", "Training", "die Trainingself", "silver", 100, "roundsCompleted", 25, "25 Runden abgeschlossen"],
  ["round_200", "Training", "der Runden-Kapitän", "gold", 200, "roundsCompleted", 200, "200 Runden abgeschlossen"],
  ["round_500", "Training", "die Trainingslegende", "platinum", 750, "roundsCompleted", 500, "500 Runden abgeschlossen"],
  ["perfect_5", "Training", "der Präzisionspass", "bronze", 60, "perfectRounds", 5, "5 fehlerfreie Runden"],
  ["perfect_25", "Training", "die Treffer-Serie", "gold", 180, "perfectRounds", 25, "25 fehlerfreie Runden"],
  ["perfect_50", "Training", "der Volltreffer", "gold", 600, "perfectRounds", 50, "50 fehlerfreie Runden"],
  ["perfect_100", "Training", "die Präzisionskrone", "platinum", 750, "perfectRounds", 100, "100 fehlerfreie Runden"],
  ["grammatik_25", "Training", "der Grammatik-Kapitän", "silver", 120, "grammatikRounds", 25, "25 Grammatik-Runden abgeschlossen"],
  ["grammatik_50", "Training", "die Grammatik-Elf", "gold", 180, "grammatikRounds", 50, "50 Grammatik-Runden abgeschlossen"],
  ["grammatik_100", "Training", "der Grammatik-Champion", "platinum", 750, "grammatikRounds", 100, "100 Grammatik-Runden abgeschlossen"],
  ["streak_5", "Streak", "der Serien-Pass", "bronze", 50, "streak", 5, "5 Tage Serie"],
  ["streak_21", "Streak", "die Drei-Wochen-Serie", "gold", 200, "streak", 21, "21 Tage Serie"],
  ["streak_45", "Streak", "der Ausdauer-Kapitän", "gold", 750, "streak", 45, "45 Tage Serie"],
  ["streak_90", "Streak", "die Saison-Serie", "platinum", 1000, "streak", 90, "90 Tage Serie"],
  ["daily_goal_30", "Streak", "der Missions-Kapitän", "gold", 200, "dailyGoals", 30, "30 Tagesmissionen erfüllt"],
  ["daily_goal_100", "Streak", "die Missions-Legende", "platinum", 750, "dailyGoals", 100, "100 Tagesmissionen erfüllt"],
  ["error_fix_5", "Fehler", "der Abwehr-Pass", "bronze", 40, "errorsFixed", 5, "5 Fehler behoben"],
  ["error_fix_25", "Fehler", "die Abwehrreihe", "silver", 100, "errorsFixed", 25, "25 Fehler behoben"],
  ["error_fix_200", "Fehler", "der Abwehr-Champion", "platinum", 750, "errorsFixed", 200, "200 Fehler behoben"],
  ["rescue_1", "Fehler", "der Rettungspass", "bronze", 30, "rescueCompleted", 1, "1 Drei-Minuten-Rettung abgeschlossen"],
  ["rescue_10", "Fehler", "die Rettungsserie", "gold", 160, "rescueCompleted", 10, "10 Drei-Minuten-Rettungen abgeschlossen"],
  ["theorie_5", "Extra", "der Theorie-Pass", "bronze", 50, "theory", 5, "5 verschiedene Theorie-Einheiten gelesen"],
  ["theorie_25", "Extra", "die Regelmeisterin", "gold", 160, "theory", 25, "25 verschiedene Theorie-Einheiten gelesen"],
  ["ki_25", "Extra", "der Fragen-Kapitän", "silver", 100, "kiQuestions", 25, "25 Fragen an den KI-Coach"],
  ["dict_25", "Extra", "die Wörterbuch-Flanke", "silver", 80, "dictLookups", 25, "25 Wörter im Wörterbuch nachgeschlagen"],
  ["dict_100", "Extra", "der Wörterbuch-Champion", "gold", 200, "dictLookups", 100, "100 Wörter im Wörterbuch nachgeschlagen"]
].map(([id, category, title, rarity, bonusXP, metric, target, conditionText]) => ({
  id, category, title, rarity, bonusXP, metric, target, conditionText,
  congratsMessage: `Stark, Daniel! ${conditionText}!`
}));
const ALL_ACHIEVEMENT_TROPHIES = [...DinoCore.ACHIEVEMENT_TROPHIES, ...EXTRA_TROPHIES];
const TRAININGS_PER_SUBTOPIC = 30;
const B2C1_PACK_IDS = new Set();
let b2c1RuntimeModules = null;
let b2c1RuntimeAnhang = null;

const DEFAULT_SYNC_CONFIG = {
  provider: "supabase",
  endpoint: "",
  apiKey: "",
  autoSync: true
};

let appState = {
  profileCode: "NO_PROFILE",
  studentName: "",
  gradeFocus: "kl7",
  xp: 0,
  streak: 1,
  dailyGoalXp: DEFAULT_DAILY_GOAL_XP,
  todayXp: 0,
  lastActiveDate: getTodayStr(),
  dailyStats: {},
  perfectRounds: 0,
  achievementDates: {},
  completedTrainings: {}, // subId -> array of completed training numbers (1..30)
  subtopicStars: {},      // subId -> best stars (0..3)
  claimedPathChests: [],
  mistakes: {},           // questionId -> mistake record
  chatHistory: [],
  syncConfig: { ...DEFAULT_SYNC_CONFIG },
  lastSyncAt: null,
  lastSyncStatus: "local",
  resetAt: 0,
  vocabMastery: {},
  vocabMasteryDeletedAt: {},
  vocabMasteryUpdatedAt: {},
  vocabMasteryResetEpoch: 0,
  dino: DinoCore.defaultDino()
};

let soundEnabled = true;
let darkModeEnabled = true;
let audioCtx = null;

let activeTab = "lernpfad";
let activePathGrade = "kl7";
let activeTheoryGrade = "kl7";
let activeInhaltGrade = "kl7";
let activeInhaltStatus = "all";
let activeVocabGrade = "all";
let activeVocabCategory = "all";
let activeVocabTheme = "all";
let activeVocabMeaning = "all";
let activeVocabSearch = "";
let activeCoachGrammarSearch = "";
let activeCoachVocabSearch = "";
let activeCoachVocabCategory = "all";
let activeStatisticsPeriod = "7-days";
let activeStatisticsSelection = null;
let activeInhaltCefr = "all";

let sessionState = null;
let pendingTrainingSession = null;
let lastUserActionAt = 0;
let studyTimer = null;
let engineInitialized = false;
let engineLifecycleInitialized = false;
let engineResizeInitialized = false;
let activeProfileKey = null;
let engineStudyListenersInitialized = false;
let lastCloudQueuedSignature = null;
let activeSecondsAtLastCloudQueue = 0;

window.isCloudHydrated = false;
window.currentAuthProfile = null;

if ("scrollRestoration" in history) history.scrollRestoration = "manual";

const DeutschCoachHistory = (() => {
  const overlayElements = {
    theory: "theory-modal",
    mode: "mode-selection-modal",
    exercise: "exercise-modal",
    more: "mobile-more-backdrop",
    lernpfad: "lp-layer",
    greeting: "daily-greeting-modal"
  };
  let sessionEpoch = createSessionEpoch();
  let rootSeq = 1;
  let seq = 1;
  let initialized = false;
  let pendingPop = null;
  let pendingFallback = null;
  let queuedHistorySnapshot = false;
  let replacementSource = null;
  let overlayOrder = [];

  function createSessionEpoch() {
    return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
  }

  function stateIsCurrent(state) {
    return state?.dcNav === true && state.sessionEpoch === sessionEpoch;
  }

  function visibleOverlays() {
    return Object.keys(overlayElements).filter((name) => {
      const element = document.getElementById(overlayElements[name]);
      return element && !element.classList.contains("hidden");
    });
  }

  function snapshot() {
    const visible = visibleOverlays();
    const orderedOverlays = overlayOrder.filter((name) => visible.includes(name));
    visible.forEach((name) => {
      if (!orderedOverlays.includes(name)) orderedOverlays.push(name);
    });
    return {
      dcNav: true,
      sessionEpoch,
      seq,
      tab: activeTab || "lernpfad",
      trainingSection: activeTrainingNavSection || "grammar",
      overlays: orderedOverlays
    };
  }

  function safeReplaceState(state) {
    try {
      history.replaceState(state, "");
      return true;
    } catch (_) {
      return false;
    }
  }

  function safePushState(state) {
    try {
      history.pushState(state, "");
      return true;
    } catch (_) {
      return false;
    }
  }

  function sameRoute(state, next = snapshot()) {
    return stateIsCurrent(state) &&
      state.tab === next.tab &&
      state.trainingSection === next.trainingSection &&
      JSON.stringify(state.overlays || []) === JSON.stringify(next.overlays);
  }

  function pushSnapshot() {
    if (pendingPop) {
      queuedHistorySnapshot = true;
      return;
    }
    const current = history.state;
    const next = snapshot();
    if (sameRoute(current, next)) return;
    seq += 1;
    next.seq = seq;
    if (!safePushState(next)) seq -= 1;
  }

  function replaceSnapshot() {
    const next = snapshot();
    next.seq = seq;
    safeReplaceState(next);
  }

  function resetSession() {
    sessionEpoch = createSessionEpoch();
    rootSeq = 1;
    seq = 1;
    pendingPop = null;
    queuedHistorySnapshot = false;
    replacementSource = null;
    overlayOrder = [];
    if (pendingFallback) clearTimeout(pendingFallback);
    pendingFallback = null;
    activeTab = "lernpfad";
    activeTrainingNavSection = "grammar";
    Object.values(overlayElements).forEach((id) => {
      const element = document.getElementById(id);
      if (element) element.classList.add("hidden");
    });
    const layer = document.getElementById("lp-layer");
    if (layer) layer.innerHTML = "";
    document.body.classList.remove("mobile-more-open", "lp-layer-open", "is-training-active");
    document.documentElement.classList.remove("is-training-active");
    document.querySelectorAll(".side-nav-item").forEach((item) => {
      item.classList.toggle("active", item.dataset.tab === "lernpfad");
    });
    document.querySelectorAll(".mobile-nav-item").forEach((item) => {
      item.classList.toggle("active", item.dataset.tab === "lernpfad");
    });
    safeReplaceState(snapshot());
  }

  function initialize() {
    if (initialized) return;
    initialized = true;
    resetSession();
    window.addEventListener("popstate", onPopState);
    window.addEventListener("pageshow", (event) => {
      if (event.persisted) reconcile(history.state, { bfcache: true });
    });
  }

  function openOverlay(name) {
    if (!initialized) initialize();
    overlayOrder = overlayOrder.filter((overlay) => overlay !== name);
    overlayOrder.push(name);
    if (replacementSource) {
      replacementSource = null;
      replaceSnapshot();
      return;
    }
    pushSnapshot();
  }

  function replaceTopOverlay(sourceName) {
    const current = history.state;
    if (stateIsCurrent(current) &&
        Array.isArray(current.overlays) &&
        current.overlays[current.overlays.length - 1] === sourceName) {
      replacementSource = sourceName;
      return true;
    }
    return false;
  }

  function closeOverlay(name, performClose) {
    const current = history.state;
    performClose();
    overlayOrder = overlayOrder.filter((overlay) => overlay !== name);
    if (!stateIsCurrent(current) ||
        current.seq <= rootSeq ||
        current.overlays?.[current.overlays.length - 1] !== name ||
        pendingPop) {
      return false;
    }
    pendingPop = { seq: current.seq, targetSeq: current.seq - 1 };
    try {
      history.back();
    } catch (_) {
      pendingPop = null;
      replaceSnapshot();
      return false;
    }
    pendingFallback = setTimeout(() => {
      if (!pendingPop) return;
      pendingPop = null;
      if (queuedHistorySnapshot) {
        queuedHistorySnapshot = false;
        replaceSnapshot();
      } else {
        seq -= 1;
        replaceSnapshot();
      }
    }, 120);
    return true;
  }

  function closeAllManagedOverlays() {
    closeTheoryModal({ fromHistory: true, restoreFocus: false, skipConfirm: true });
    closeModeSelection({ fromHistory: true, restoreFocus: false });
    closeExerciseModal({ fromHistory: true, restoreFocus: false, skipConfirm: true, skipRender: true });
    closeMobileMore(false, { fromHistory: true });
    closeLernpfadLayer(false, { fromHistory: true });
    closeDailyGreeting({ fromHistory: true });
  }

  function hideOverlay(name, options = {}) {
    const fromHistory = options.fromHistory === true;
    if (name === "theory") closeTheoryModal({ ...options, fromHistory });
    else if (name === "mode") closeModeSelection({ ...options, fromHistory });
    else if (name === "exercise") return closeExerciseModal({ ...options, fromHistory, skipRender: true });
    else if (name === "more") closeMobileMore(false, { ...options, fromHistory });
    else if (name === "lernpfad") closeLernpfadLayer(false, { ...options, fromHistory });
    else if (name === "greeting") closeDailyGreeting({ ...options, fromHistory });
    return true;
  }

  function canOpenTab(tabName) {
    if (tabName === "admin") return window.currentAuthProfile?.role === "admin";
    if (tabName === "activity") {
      return window.currentAuthProfile?.role !== "student" &&
        typeof window.canViewProfile === "function" &&
        window.canViewProfile("daniel");
    }
    return true;
  }

  function resetToSafeRoot() {
    closeAllManagedOverlays();
    activeTab = "lernpfad";
    activeTrainingNavSection = "grammar";
    switchTab("lernpfad", null, { fromHistory: true, noHistory: true });
    seq = rootSeq;
    replaceSnapshot();
  }

  function reconcile(state, options = {}) {
    if (!stateIsCurrent(state) || !state.seq) {
      if (initialized && (!state || !state.dcNav)) {
        resetToSafeRoot();
      }
      return;
    }
    seq = state.seq;
    if (!canOpenTab(state.tab)) {
      resetToSafeRoot();
      return;
    }

    const targetTab = state.tab || "lernpfad";
    const targetSection = state.trainingSection === "vocabulary" ? "vocabulary" : "grammar";
    const targetOverlays = Array.isArray(state.overlays) ? state.overlays : [];
    overlayOrder = targetOverlays.filter((name) => overlayElements[name]);
    const visible = visibleOverlays();

    for (const name of visible.slice().reverse()) {
      if (targetOverlays.includes(name)) continue;
      if (hideOverlay(name, { fromHistory: true, restoreFocus: false }) === false) {
        restoreAfterCanceledClose();
        return;
      }
    }
    if (!options.bfcache || activeTab !== targetTab || activeTrainingNavSection !== targetSection) {
      switchTab(targetTab, targetSection, { fromHistory: true, noHistory: true });
    }
    activeTrainingNavSection = targetSection;
  }

  function restoreAfterCanceledClose() {
    queuedHistorySnapshot = false;
    seq = Math.max(rootSeq, seq + 1);
    safePushState(snapshot());
  }

  function finishPendingPop(state) {
    if (pendingFallback) clearTimeout(pendingFallback);
    pendingFallback = null;
    pendingPop = null;
    if (queuedHistorySnapshot) {
      queuedHistorySnapshot = false;
      pushSnapshot();
      return true;
    }
    if (stateIsCurrent(state)) seq = state.seq;
    return false;
  }

  function onPopState(event) {
    window.VocabTrainers?.suspend?.();
    stopGermanSpeech();
    if (pendingPop && finishPendingPop(event.state)) return;
    if (!stateIsCurrent(event.state)) {
      resetToSafeRoot();
      return;
    }
    reconcile(event.state);
  }

  function recordTab() {
    if (!initialized) initialize();
    pushSnapshot();
  }

  window.DeutschCoachHistory = {
    initialize,
    resetSession,
    recordTab,
    openOverlay,
    replaceTopOverlay,
    closeOverlay,
    restoreAfterCanceledClose,
    getState: () => ({
      sessionEpoch,
      rootSeq,
      seq,
      pendingPop: pendingPop && { ...pendingPop },
      state: history.state
    })
  };

  return window.DeutschCoachHistory;
})();

function cloneTrainingSnapshot(value) {
  if (typeof structuredClone === "function") return structuredClone(value);
  return JSON.parse(JSON.stringify(value));
}

function resetAppScrollTop(targetEl = null) {
  const reset = () => {
    if (targetEl) {
      try {
        targetEl.scrollIntoView({ block: "start", behavior: "instant" });
      } catch (_) {
        targetEl.scrollTop = 0;
      }
      return;
    }
    try {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    } catch (_) {
      window.scrollTo(0, 0);
    }
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  };
  reset();
}

function setTrainingFocusMode(active) {
  document.body.classList.toggle("is-training-active", Boolean(active));
  document.documentElement.classList.toggle("is-training-active", Boolean(active));
  document.body.style.overflow = active ? "hidden" : "";
  document.documentElement.style.overflow = active ? "hidden" : "";
}

function resetTrainingRoundState(state) {
  state.answersHistory = [];
  state.frontierIndex = 0;
  state.reviewIndex = null;
  state.completed = false;
  state.returnToResults = false;
  state.answeredAt = 0;
  state.checkedAt = 0;
  state.lastAdvanceAt = 0;
}

function recordTrainingSnapshot(state, snapshot) {
  const entry = cloneTrainingSnapshot({
    ...snapshot,
    question: snapshot.question,
    renderedOptions: Array.isArray(snapshot.renderedOptions) ? snapshot.renderedOptions.slice() : []
  });
  state.answersHistory[state.answersHistory.length] = entry;
  state.frontierIndex = state.answersHistory.length;
  state.answeredAt = Date.now();
  state.checkedAt = Date.now();
  return entry;
}

function getTrainingAdvanceDelay(state) {
  const now = Date.now();
  return now - (state.answeredAt || 0) < 300 ||
    now - (state.checkedAt || 0) < 300 ||
    now - (state.lastAdvanceAt || 0) < 300;
}

function markTrainingAdvanced(state) {
  if (getTrainingAdvanceDelay(state)) return false;
  state.lastAdvanceAt = Date.now();
  return true;
}

function speakerButton(text, label = "Anhören", className = "audio-mini-btn") {
  return `<button type="button" class="${className} training-audio-button" data-no-advance data-speak="${escapeHtml(text)}" onclick="speakGermanWord(this.dataset.speak, this)" aria-label="${escapeHtml(label)}">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4Z" fill="currentColor"/><path d="M16 9c1.2 1.7 1.2 4.3 0 6M19 6c2.7 3.3 2.7 8.7 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
    <span>${escapeHtml(label)}</span>
  </button>`;
}

function renderTrainingProgress(state, options) {
  const total = Math.max(1, Number(options.total || state.answersHistory.length + 1));
  const historyLength = state.answersHistory.length;
  const current = state.completed ? total : Math.min(state.frontierIndex + 1, total);
  const reviewing = state.reviewIndex !== null;
  const progressButtons = Array.from({ length: total }, (_, index) => {
    const item = state.answersHistory[index];
    const isCurrent = reviewing ? state.reviewIndex === index : !state.completed && state.frontierIndex === index;
    const isFrontier = !state.completed && state.frontierIndex === index;
    const status = item ? item.status : "future";
    const label = item
      ? `Frage ${index + 1} von ${total} – ${item.status === "correct" ? "richtig" : "falsch"}`
      : isFrontier
        ? `Aktuelle Frage ${index + 1} von ${total}`
        : `Frage ${index + 1} von ${total} – noch nicht beantwortet`;
    return `<button type="button" class="training-progress-segment is-${status}${isCurrent ? " is-viewing" : ""}${isFrontier ? " is-frontier" : ""}" data-no-advance
      onclick="${item ? options.reviewAction : options.currentAction || options.reviewAction}(${index})"
      aria-label="${escapeHtml(label)}" ${item || isFrontier ? "" : "disabled"}><span aria-hidden="true"></span></button>`;
  }).join("");
  const reviewBar = reviewing
    ? `<div class="training-review-bar is-${state.answersHistory[state.reviewIndex]?.status || "future"}" data-no-advance>
        <button type="button" class="training-review-step" onclick="${options.reviewAction}(${Math.max(0, state.reviewIndex - 1)})" ${state.reviewIndex <= 0 ? "disabled" : ""} aria-label="Vorherige Frage">‹</button>
        <span>Rückblick · Frage ${state.reviewIndex + 1} / ${total}</span>
        <button type="button" class="training-review-step" onclick="${options.reviewAction}(${state.reviewIndex + 1})" ${state.reviewIndex >= historyLength - 1 ? "disabled" : ""} aria-label="Nächste Frage">›</button>
        <button type="button" class="training-review-return" onclick="${options.returnAction}()">${state.completed ? "Zurück zum Ergebnis →" : `Zur aktuellen Frage (${Math.min(state.frontierIndex, total - 1) + 1}) →`}</button>
      </div>`
    : "";
  return `<div class="training-compact-header" data-no-advance>
      <button type="button" class="training-exit-button" onclick="${options.exitAction}()" aria-label="Training beenden">×</button>
      <div class="training-segmented-progress" role="group" aria-label="Fragenübersicht">${progressButtons}</div>
      <span class="training-compact-counter tabular-nums">${current} / ${total}</span>
      <span class="training-compact-score" aria-label="${options.scoreLabel || "Richtige Antworten"}">${options.scoreIcon || "✓"} ${Number(options.score || 0)}</span>
    </div>${reviewBar}`;
}

function centerTrainingProgressSegment() {
  const bar = document.querySelector(".training-segmented-progress");
  const active = bar?.querySelector(".is-viewing, .is-frontier");
  if (!bar || !active) return;
  bar.scrollLeft = active.offsetLeft - (bar.clientWidth - active.clientWidth) / 2;
}

function canAdvanceFromInteraction(event) {
  return !(event.target.closest("button, a, input, textarea, select, [data-no-advance]") ||
    window.getSelection()?.toString());
}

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

function openMobileTraining() {
  switchTab("training", activeTrainingNavSection || "grammar");
}

function toggleMobileMore(event) {
  const backdrop = document.getElementById("mobile-more-backdrop");
  if (!backdrop) return;
  if (!backdrop.classList.contains("hidden")) {
    closeMobileMore(true);
    return;
  }
  closeLernpfadLayer(false);
  mobileMoreLastTrigger = event?.currentTarget || document.getElementById("mobile-more-btn");
  backdrop.classList.remove("hidden");
  document.body.classList.add("mobile-more-open");
  mobileMoreLastTrigger?.setAttribute("aria-expanded", "true");
  document.querySelector("#mobile-more-sheet button")?.focus({ preventScroll: true });
  DeutschCoachHistory.openOverlay("more");
}

function closeMobileMore(restoreFocus = true, options = {}) {
  const backdrop = document.getElementById("mobile-more-backdrop");
  if (!backdrop || backdrop.classList.contains("hidden")) return;
  const close = () => {
    backdrop.classList.add("hidden");
    document.body.classList.remove("mobile-more-open");
    mobileMoreLastTrigger?.setAttribute("aria-expanded", "false");
    if (restoreFocus && document.contains(mobileMoreLastTrigger)) mobileMoreLastTrigger.focus({ preventScroll: true });
  };
  if (options.fromHistory) close();
  else DeutschCoachHistory.closeOverlay("more", close);
}

function openFromMobileMore(tabName, trainingSection = null) {
  closeMobileMore(false);
  switchTab(tabName, trainingSection);
}

function getDailyStats(date = getTodayStr()) {
  if (!appState.dailyStats || typeof appState.dailyStats !== "object") appState.dailyStats = {};
  if (!appState.dailyStats[date] || typeof appState.dailyStats[date] !== "object" || Array.isArray(appState.dailyStats[date])) {
    appState.dailyStats[date] = {
      activeSeconds: 0,
      tasksTotal: 0,
      tasksCorrect: 0,
      topics: {},
      modes: {}
    };
  }
  const stats = appState.dailyStats[date];
  if (!Number.isFinite(stats.activeSeconds) || stats.activeSeconds < 0) stats.activeSeconds = 0;
  if (!Number.isFinite(stats.tasksTotal) || stats.tasksTotal < 0) stats.tasksTotal = 0;
  if (!Number.isFinite(stats.tasksCorrect) || stats.tasksCorrect < 0) stats.tasksCorrect = 0;
  if (!Number.isFinite(stats.trainingsCompleted) || stats.trainingsCompleted < 0) stats.trainingsCompleted = 0;
  if (!stats.topics || typeof stats.topics !== "object" || Array.isArray(stats.topics)) stats.topics = {};
  if (!stats.modes || typeof stats.modes !== "object" || Array.isArray(stats.modes)) stats.modes = {};
  return stats;
}

function isStudyActive() {
  return document.visibilityState === "visible" &&
    document.hasFocus() &&
    lastUserActionAt > 0 &&
    Date.now() - lastUserActionAt <= 30000;
}

function updateActiveTimeIndicator() {
  const active = isStudyActive();
  const seconds = getDailyStats().activeSeconds || 0;
  document.querySelectorAll(".active-time-indicator").forEach((label) => {
    label.textContent = `${active ? "●" : "Ⅱ"} ⏱ ${Math.floor(seconds / 60)} Min. aktiv`;
    label.classList.toggle("is-active", active);
    label.classList.toggle("is-paused", !active);
    label.title = active ? "Aktive Lernzeit läuft." : "Lernzeit pausiert bis zur nächsten Aktivität.";
    label.setAttribute("aria-label", `${Math.floor(seconds / 60)} Minuten aktive Lernzeit, ${active ? "läuft" : "pausiert"}`);
  });
}

function recordTaskResult(isCorrect, topicTitle, mode) {
  const today = getDailyStats();
  today.tasksTotal += 1;
  if (isCorrect) today.tasksCorrect += 1;
  const topic = String(topicTitle || "Grammatik");
  const modeName = String(mode || "standard");
  today.topics[topic] = (today.topics[topic] || 0) + 1;
  today.modes[modeName] = (today.modes[modeName] || 0) + 1;
}

function getYesterdayStr() {
  return DinoCore.shiftLocalDate(getTodayStr(), -1);
}

function touchDino() {
  appState.dino.updatedAt = Date.now();
}

function showFreezeSavedBanner(date) {
  if (!date) return;
  const profileKey = window.currentAuthProfile?.profileKey || activeProfileKey || "none";
  const key = `deutschcoach_dino_freeze_saved_${profileKey}_${date}`;
  try {
    if (localStorage.getItem(key)) return;
    localStorage.setItem(key, "1");
  } catch (_) {}
  showToast("Dein Spielfrei-Joker hat deinen Streak gestern gerettet!", "success");
}

function reconcileStreak(lessonCompleted = false) {
  appState.dino = DinoCore.migrateDino(appState.xp, appState.dino);
  const result = DinoCore.calculateStreak(appState, { today: getTodayStr(), lessonCompleted });
  if (!result.changed && !result.savedByFreeze) return false;
  appState.streak = result.streak;
  appState.dino.streakFreeze = result.streakFreeze;
  if (result.lastActiveDate) appState.lastActiveDate = result.lastActiveDate;
  if (result.freezeConsumed || result.streakChanged) touchDino();
  if (result.savedByFreeze) showFreezeSavedBanner(result.streakFreeze.lastConsumedDate);
  return true;
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "\u0026amp;")
    .replace(/</g, "\u0026lt;")
    .replace(/>/g, "\u0026gt;")
    .replace(/"/g, "\u0026quot;")
    .replace(/'/g, "\u0026#39;");
}

function formatDayCount(days) {
  const count = Math.max(0, Number(days) || 0);
  return `${count} ${count === 1 ? "Tag" : "Tage"}`;
}

function replaceDinoImage(image) {
  if (!image) return;
  image.hidden = true;
  image.parentElement?.classList.add("image-unavailable");
}

function normalizeAnswer(str) {
  return String(str ?? "")
    .toLowerCase()
    .replace(/[.,!?;:„“"']/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function normalizeDisplaySentence(str) {
  return String(str ?? "")
    .replace(/\s+([,.!?;:])/g, "$1")
    .replace(/\.+$/g, ".")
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
function normalizeTrackKey(raw) {
  const key = String(raw ?? "").trim().toLowerCase();
  if (key === "kl6" || key === "6") return "kl6";
  if (key === "b2c1" || key === "b2/c1") return "b2c1";
  return "kl7";
}

function getTrackFromModuleOrSubtopicId(id) {
  const key = String(id ?? "").trim().toLowerCase();
  if (key.startsWith("b2c1-")) return "b2c1";
  if (key.startsWith("k6-")) return "kl6";
  return "kl7";
}

function getTrackMeta(trackKey) {
  const key = normalizeTrackKey(trackKey);
  if (key === "kl6") {
    return { key, gradeValue: "6", label: "Klasse 6", shortLabel: "Kl. 6", description: "Gymnasium · Klasse 6" };
  }
  if (key === "b2c1") {
    return { key, gradeValue: "b2c1", label: "B2/C1", shortLabel: "B2/C1", description: "Sprachniveau B2 bis C1" };
  }
  return { key: "kl7", gradeValue: "7", label: "Klasse 7", shortLabel: "Kl. 7", description: "Gymnasium · Klasse 7" };
}

function getSchoolModules() {
  return (
    (typeof MODULES !== "undefined" && Array.isArray(MODULES) && MODULES) ||
    (typeof window.MODULES !== "undefined" && Array.isArray(window.MODULES) && window.MODULES) ||
    []
  );
}

function clonePlainRecord(value) {
  if (!value || typeof value !== "object") return value;
  if (typeof structuredClone === "function") return structuredClone(value);
  return JSON.parse(JSON.stringify(value));
}

function isUsableTheory(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  return [
    value.rule,
    value.merksatz,
    value.probe,
    value.typicalTrap,
    ...(Array.isArray(value.signalWords) ? value.signalWords : []),
    ...(Array.isArray(value.examples) ? value.examples : []),
    ...(Array.isArray(value.tables) ? value.tables : [])
  ].some((item) => item !== undefined && item !== null && String(
    typeof item === "object" ? JSON.stringify(item) : item
  ).trim() !== "");
}

function isUsableQuestion(question) {
  if (!question || typeof question !== "object" || Array.isArray(question)) return false;
  const type = String(question.type || "").toLowerCase();
  if (!["mc", "gap", "words"].includes(type) || !String(question.prompt || question.question || question.q || "").trim()) return false;
  if (type === "mc") return Array.isArray(question.options) && question.options.length > 1 &&
    Number.isInteger(Number(question.correct)) &&
    Number(question.correct) >= 0 && Number(question.correct) < question.options.length;
  if (type === "gap") return question.answer !== undefined && question.answer !== null &&
    String(question.answer).trim() !== "";
  return Array.isArray(question.words) && question.words.length > 1 &&
    question.answer !== undefined && question.answer !== null && String(question.answer).trim() !== "";
}

function getB2C1Modules() {
  if (!b2c1RuntimeModules) {
    b2c1RuntimeModules = clonePlainRecord(
      Array.isArray(window.B2C1_MODULES) ? window.B2C1_MODULES : []
    );
    b2c1RuntimeAnhang = clonePlainRecord(
      Array.isArray(window.B2C1_ANHANG_INDEX) ? window.B2C1_ANHANG_INDEX : []
    );
  }
  return b2c1RuntimeModules;
}

function getB2C1AnhangIndex() {
  getB2C1Modules();
  return b2c1RuntimeAnhang || [];
}

function mergeDefinedFields(target, patch) {
  if (!patch || typeof patch !== "object" || Array.isArray(patch)) return;
  Object.entries(patch).forEach(([key, value]) => {
    if (value === undefined) return;
    if (value && typeof value === "object" && !Array.isArray(value) &&
        target[key] && typeof target[key] === "object" && !Array.isArray(target[key])) {
      mergeDefinedFields(target[key], value);
      return;
    }
    target[key] = clonePlainRecord(value);
  });
}

function registerB2C1Pack(pack) {
  if (!pack || typeof pack !== "object" || Array.isArray(pack) || typeof pack.id !== "string" || !pack.id.trim()) {
    console.warn("B2/C1-Pack wurde ignoriert: ungültige Pack-ID.", pack);
    return false;
  }
  const packId = pack.id.trim();
  if (B2C1_PACK_IDS.has(packId)) return false;
  B2C1_PACK_IDS.add(packId);
  if (!window.B2C1_PACKS.includes(pack)) window.B2C1_PACKS.push(pack);
  const modules = getB2C1Modules();
  const anhang = getB2C1AnhangIndex();
  const banks = (window.TRAINING_BANKS = window.TRAINING_BANKS || {});

  Object.entries(pack.chapters || {}).forEach(([subId, patch]) => {
    if (getTrackFromModuleOrSubtopicId(subId) !== "b2c1" || !patch || typeof patch !== "object") return;
    const foundSub = modules.flatMap((mod) => mod.subtopics || []).find((sub) => sub.id === subId);
    if (!foundSub) return;
    const { bank, ...chapterPatch } = patch;
    mergeDefinedFields(foundSub, chapterPatch);
    if (Array.isArray(bank) && bank.length > 0 && !Object.prototype.hasOwnProperty.call(banks, subId)) {
      banks[subId] = clonePlainRecord(bank);
    }
    const availableQuestions = Array.isArray(banks[subId])
      ? banks[subId].some(isUsableQuestion)
      : false;
    const availableSeeds = Array.isArray(foundSub.seedQuestions)
      ? foundSub.seedQuestions.some(isUsableQuestion)
      : false;
    foundSub.status = isUsableTheory(foundSub.theory) && (availableQuestions || availableSeeds)
      ? "ready"
      : "planned";
  });

  Object.entries(pack.partnerseiten || {}).forEach(([moduleId, patch]) => {
    if (getTrackFromModuleOrSubtopicId(moduleId) !== "b2c1") return;
    const foundModule = modules.find((mod) => mod.id === moduleId);
    if (!foundModule || !patch || typeof patch !== "object") return;
    foundModule.partnerseite = clonePlainRecord({
      ...(foundModule.partnerseite || {}),
      ...Object.fromEntries(Object.entries(patch).filter(([, value]) => value !== undefined))
    });
  });

  Object.entries(pack.anhang || {}).forEach(([anhangId, patch]) => {
    const foundEntry = anhang.find((entry) => entry.id === anhangId);
    if (!foundEntry || !patch || typeof patch !== "object") return;
    mergeDefinedFields(foundEntry, patch);
    const content = [foundEntry.intro, foundEntry.notes, foundEntry.tables, foundEntry.items];
    foundEntry.status = content.some((value) =>
      Array.isArray(value) ? value.length > 0 :
        value !== undefined && value !== null && String(value).trim() !== ""
    ) ? "ready" : "planned";
  });
  return true;
}

window.registerB2C1Pack = registerB2C1Pack;
window.B2C1_PACKS = Array.isArray(window.B2C1_PACKS) ? window.B2C1_PACKS : [];
window.B2C1_PACKS.slice().forEach(registerB2C1Pack);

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
  const track = normalizeTrackKey(gradeKey);
  if (track === "b2c1") {
    return getB2C1Modules().map((m) => ({
      ...m,
      goal: m.goal || m.subtitle || "",
      theorySummary: m.theorySummary || m.subtitle || "",
      subtopics: (m.subtopics || []).map(normalizeSubtopicObject)
    }));
  }
  const rawList = getSchoolModules();
  const target = getTrackMeta(track).gradeValue;
  return rawList
    .filter((m) => String(m.grade) === target)
    .map((m) => ({
      ...m,
      goal: m.goal || m.subtitle || "",
      theorySummary: m.theorySummary || m.subtitle || "",
      subtopics: (m.subtopics || []).map(normalizeSubtopicObject)
    }));
}

function getAllModules() {
  return [...getSchoolModules(), ...getB2C1Modules()];
}

function findSubtopicById(subId) {
  const rawList = getAllModules();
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

function getSubtopicTargetRounds(sub) {
  const target = Number(sub?.targetRounds);
  return Number.isFinite(target) && target > 0 ? Math.max(1, Math.round(target)) : 30;
}

function getSubtopicTargetRoundsById(subId) {
  return getSubtopicTargetRounds(findSubtopicById(subId)?.sub);
}

function isSubtopicPlanned(sub) {
  if (sub?.status === "planned") return true;
  return getTrackFromModuleOrSubtopicId(sub?.id) === "b2c1" && sub?.status !== "ready";
}

function isSubtopicCompleted(sub) {
  return Boolean(sub && !isSubtopicPlanned(sub)) &&
    getSubtopicTrainingCount(sub.id) >= getSubtopicTargetRounds(sub);
}

function isModulePlanned(mod) {
  return Array.isArray(mod?.subtopics) && mod.subtopics.length > 0 &&
    mod.subtopics.every(isSubtopicPlanned);
}

function isModuleFullyCompleted(mod) {
  return Array.isArray(mod?.subtopics) && mod.subtopics.length > 0 &&
    mod.subtopics.every((sub) => !isSubtopicPlanned(sub) && isSubtopicCompleted(sub));
}

function syncActiveTrackFromState() {
  const key = normalizeTrackKey(appState?.gradeFocus);
  appState.gradeFocus = key;
  activePathGrade = key;
  activeTheoryGrade = key;
  activeInhaltGrade = key;
}

function setActiveTrackGrade(raw, shouldSave = true) {
  const key = normalizeTrackKey(raw);
  appState.gradeFocus = key;
  activePathGrade = key;
  activeTheoryGrade = key;
  activeInhaltGrade = key;
  activeTheoryModuleId = null;
  if (shouldSave && window.isCloudHydrated) saveState(false);
  return key;
}

function getActiveTrackGrade() {
  return normalizeTrackKey(appState?.gradeFocus);
}

window.getActiveTrackGrade = getActiveTrackGrade;

function normalizeMistakeRecord(key, raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return raw;
  const rawQuestion = raw.question;
  const question = typeof rawQuestion === "string"
    ? { prompt: rawQuestion }
    : rawQuestion && typeof rawQuestion === "object" && !Array.isArray(rawQuestion)
      ? { ...rawQuestion }
      : null;
  if (!question || typeof question.prompt !== "string") return raw;

  const inferredSubId = String(key).split("__")[0];
  const subId = raw.subId || question.subId ||
    (inferredSubId.startsWith("k") || inferredSubId.startsWith("b2c1-") ? inferredSubId : "");
  const classLevel = raw.classLevel || question.classLevel ||
    (String(subId).startsWith("k6-") ? "k6" : String(subId).startsWith("k7-") ? "k7" : String(subId).startsWith("b2c1-") ? "b2c1" : String(subId).startsWith("vocab:") ? "vocab" : undefined);
  const options = Array.isArray(question.options)
    ? question.options.slice()
    : Array.isArray(raw.options)
      ? raw.options.slice()
      : undefined;
  const answer = question.answer !== undefined ? question.answer : raw.answer;
  const type = question.type || raw.type || (options && options.length ? "mc" : "gap");
  const correct = Number.isInteger(question.correct)
    ? question.correct
    : Number.isInteger(raw.correct)
      ? raw.correct
      : options && answer !== undefined
        ? options.findIndex((option) => normalizeAnswer(option) === normalizeAnswer(answer))
        : undefined;
  const stage = [0, 1, 2, 3, "mastered"].includes(raw.stage) ? raw.stage : 0;
  const firstSeenAt = normalizePracticeTimestamp(raw.firstSeenAt) ||
    normalizePracticeTimestamp(raw.updatedAt) || new Date().toISOString();
  const normalizedRuleLabel = raw.ruleLabel || question.ruleLabel || question.rule || question.explanation || question.why || "";
  const normalizedWhy = question.why || raw.why || question.explanation || raw.explanation || question.rule || raw.rule;

  return {
    ...raw,
    ...(subId ? { subId } : {}),
    ...(classLevel ? { classLevel } : {}),
    ...(raw.source || question.source ? { source: raw.source || question.source } : {}),
    ...(normalizedRuleLabel ? { ruleLabel: normalizedRuleLabel } : {}),
    stage,
    wrongCount: Math.max(0, Number(raw.wrongCount) || 1),
    correctStreak: Math.max(0, Number(raw.correctStreak) || 0),
    firstSeenAt,
    lastPracticedAt: normalizePracticeTimestamp(raw.lastPracticedAt),
    nextReviewAt: stage === "mastered" ? null : normalizeReviewDate(raw.nextReviewAt, getTodayStr()),
    rootKey: normalizeMistakeRootKey(
      raw.rootKey,
      getMistakeRootKey(subId, raw.topic || question.topic, normalizedRuleLabel)
    ),
    question: {
      ...question,
      id: question.id || String(key),
      type,
      ...(answer !== undefined ? { answer } : {}),
      ...(options ? { options } : {}),
      ...(correct !== undefined && correct >= 0 ? { correct } : {}),
      ...(raw.source || question.source ? { source: raw.source || question.source } : {}),
      ...(subId ? { subId } : {}),
      ...(normalizedWhy ? { why: normalizedWhy } : {})
    }
  };
}

function normalizeMistakes(rawMistakes) {
  if (!rawMistakes || typeof rawMistakes !== "object" || Array.isArray(rawMistakes)) return {};
  return Object.fromEntries(Object.entries(rawMistakes).map(([key, value]) => [
    key,
    normalizeMistakeRecord(key, value)
  ]));
}

function getMistakeRootKey(subId, topic, ruleLabel) {
  const normalizedSubId = String(subId || "").trim().toLowerCase();
  const safeSubId = normalizedSubId
    .replace(/[^a-z0-9:_-]+/g, "-")
    .replace(/^-|-$/g, "");
  if (safeSubId && !["weakness_drill", "minigame"].includes(safeSubId)) {
    return `subtopic:${safeSubId}`;
  }
  const found = normalizedSubId && findSubtopicById(normalizedSubId);
  const label = (found && found.sub.title) || ruleLabel || topic || "allgemeine regel";
  const normalizedLabel = normalizeAnswer(label)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return `rule:${normalizedLabel || "allgemein"}`;
}

function normalizeReviewDate(value, fallback = getTodayStr()) {
  const text = String(value || "");
  if (/^\d{4}-\d{2}-\d{2}$/.test(text)) return text;
  const parsed = new Date(text);
  return Number.isNaN(parsed.getTime()) ? fallback : getLocalDateString(parsed);
}

function normalizePracticeTimestamp(value) {
  if (value === null || value === undefined || value === "") return null;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed.toISOString();
}

function normalizeMistakeRootKey(value, fallback) {
  const key = String(value || "").trim().toLowerCase();
  if (/^(subtopic|rule):[a-z0-9:_-]+$/.test(key)) return key;
  const safeFallback = String(fallback || "rule:allgemein")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9:_-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  return /^(subtopic|rule):[a-z0-9:_-]+$/.test(safeFallback) ? safeFallback : "rule:allgemein";
}

function addReviewDays(dateKey, days) {
  const date = new Date(`${dateKey}T12:00:00`);
  date.setDate(date.getDate() + days);
  return getLocalDateString(date);
}

function buildWrongSrsState(previous, rootKey, now = new Date()) {
  const today = getLocalDateString(now);
  const hadPrevious = Boolean(previous);
  return {
    stage: 0,
    wrongCount: Math.max(0, Number(previous && previous.wrongCount) || 0) + 1,
    correctStreak: 0,
    firstSeenAt: (previous && normalizePracticeTimestamp(previous.firstSeenAt)) || now.toISOString(),
    lastPracticedAt: hadPrevious ? now.toISOString() : null,
    nextReviewAt: addReviewDays(today, hadPrevious ? 1 : 0),
    rootKey: (previous && previous.rootKey) || rootKey
  };
}

function advanceMistakeAfterCorrect(mistake, now = new Date()) {
  if (!mistake || mistake.stage === "mastered") return mistake;
  const today = getLocalDateString(now);
  const stage = Math.max(0, Math.min(3, Number(mistake.stage) || 0));
  const lastPracticeDate = mistake.lastPracticedAt
    ? getLocalDateString(new Date(mistake.lastPracticedAt))
    : null;
  const due = normalizeReviewDate(mistake.nextReviewAt, today) <= today;
  const firstAttempt = stage === 0 && !lastPracticeDate;
  const eligible = due && (firstAttempt || lastPracticeDate !== today);
  const updated = {
    ...mistake,
    correctStreak: (Number(mistake.correctStreak) || 0) + 1,
    lastPracticedAt: now.toISOString()
  };
  if (!eligible) return updated;
  if (stage < 3) {
    const nextStage = stage + 1;
    return {
      ...updated,
      stage: nextStage,
      nextReviewAt: addReviewDays(today, [0, 1, 3, 7][nextStage])
    };
  }
  // Future reward hook: connect a mastered card to Dino when that game is implemented.
  return { ...updated, stage: "mastered", nextReviewAt: null };
}

function selectMistakeRound(items, limit = 5, rootKey = null, dueOnly = false, today = getTodayStr()) {
  return items
    .filter((item) => item && item.question && item.stage !== "mastered" &&
      (!rootKey || item.rootKey === rootKey) &&
      (!dueOnly || normalizeReviewDate(item.nextReviewAt, today) <= today))
    .sort((a, b) => {
      const aDue = normalizeReviewDate(a.nextReviewAt, today) <= today;
      const bDue = normalizeReviewDate(b.nextReviewAt, today) <= today;
      if (aDue !== bDue) return aDue ? -1 : 1;
      const wrongDifference = (Number(b.wrongCount) || 0) - (Number(a.wrongCount) || 0);
      if (wrongDifference) return wrongDifference;
      return normalizeReviewDate(a.nextReviewAt, today).localeCompare(normalizeReviewDate(b.nextReviewAt, today));
    })
    .slice(0, Math.max(0, limit));
}

function getMistakeRootLabel(mistake) {
  const found = mistake.subId && findSubtopicById(mistake.subId);
  return (found && found.sub.title) || mistake.ruleLabel || mistake.topic || "Allgemeine Regel";
}

function groupMistakesByRoot(items) {
  const grouped = new Map();
  for (const item of items) {
    const rootKey = item.rootKey || getMistakeRootKey(item.subId, item.topic, item.ruleLabel);
    if (!grouped.has(rootKey)) {
      grouped.set(rootKey, { rootKey, label: getMistakeRootLabel(item), items: [] });
    }
    grouped.get(rootKey).items.push(item);
  }
  return [...grouped.values()].sort((a, b) => {
    const aNext = a.items.reduce((earliest, item) => item.nextReviewAt < earliest ? item.nextReviewAt : earliest, "9999-12-31");
    const bNext = b.items.reduce((earliest, item) => item.nextReviewAt < earliest ? item.nextReviewAt : earliest, "9999-12-31");
    return aNext.localeCompare(bNext) ||
      b.items.reduce((sum, item) => sum + (Number(item.wrongCount) || 0), 0) -
        a.items.reduce((sum, item) => sum + (Number(item.wrongCount) || 0), 0);
  });
}

function getMistakeStatusLabel(mistake, today = getTodayStr()) {
  const daysUntilReview = Math.round(
    (new Date(`${normalizeReviewDate(mistake.nextReviewAt, today)}T12:00:00`) -
      new Date(`${today}T12:00:00`)) / 86400000
  );
  const dueLabel = daysUntilReview <= 0 ? "heute fällig" : daysUntilReview === 1 ? "in 1 Tag" : `in ${daysUntilReview} Tagen`;
  return mistake.stage === 3 ? `fast geschafft · ${dueLabel}` : dueLabel;
}

function getActiveMistakes() {
  return Object.entries(appState.mistakes || {})
    .map(([key, value]) => ({ key, ...normalizeMistakeRecord(key, value) }))
    .filter((mistake) => mistake.question && typeof mistake.question.prompt === "string" && mistake.stage !== "mastered");
}

function hashWeaknessIdentity(value) {
  let first = 2166136261;
  let second = 0x9e3779b9;
  for (let index = 0; index < value.length; index += 1) {
    const code = value.charCodeAt(index);
    first = Math.imul(first ^ code, 16777619);
    second = Math.imul(second ^ (code + index), 2246822519);
  }
  return `${(first >>> 0).toString(36)}_${(second >>> 0).toString(36)}`;
}

window.playSoundEffect = (kind) => playUiSound(kind);

function showDinoPromotion(league) {
  if (!league) return;
  enqueueAwardNotification({
    id: `league:${league.tier}`,
    kind: "league",
    title: league.name,
    message: `Stark, ${appState.studentName || "Daniel"}! Aufstieg in die ${league.name}!`,
    rarity: league.tier === 7 ? "gold" : league.tier >= 5 ? "silver" : "bronze",
    bonusXP: 0
  });
}

function processLeaguePromotion(grantPromotionBonus = true) {
  const reached = DinoCore.currentLeagueTier(appState.xp);
  if (reached <= appState.dino.claimedLeagueTier) return false;
  for (let tier = appState.dino.claimedLeagueTier + 1; tier <= reached; tier += 1) {
    const trophy = FOOTBALL_LEAGUES[tier].trophy;
    if (trophy && !appState.dino.unlocked.trophies.includes(trophy)) appState.dino.unlocked.trophies.push(trophy);
    appState.dino.unseenRewards.push(`league:${tier}`);
    if (grantPromotionBonus) appState.dino.bonusPenalties += 2;
    showDinoPromotion(FOOTBALL_LEAGUES[tier]);
  }
  appState.dino.claimedLeagueTier = reached;
  touchDino();
  return true;
}

let awardNotificationQueue = [];
let activeAwardNotification = null;
let awardNotificationTimer = null;
let awardNotificationStartedAt = 0;
let awardNotificationRemaining = 6000;

function trophySvg(color = "currentColor") {
  return `<svg viewBox="0 0 64 64" class="award-toast-trophy" aria-hidden="true"><path d="M18 8h28v12c0 12-6 20-14 20s-14-8-14-20V8Z" fill="none" stroke="${color}" stroke-width="5" stroke-linejoin="round"/><path d="M18 14H8v4c0 12 6 17 15 18M46 14h10v4c0 12-6 17-15 18M32 40v12M21 57h22" fill="none" stroke="${color}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M23 14h18v7c0 8-4 14-9 14s-9-6-9-14v-7Z" fill="${color}" opacity=".25"/></svg>`;
}

function enqueueAwardNotification(notification) {
  if (!notification) return;
  awardNotificationQueue.push(notification);
  if (!activeAwardNotification) showNextAwardNotification();
}

function pauseAwardNotification() {
  if (!awardNotificationTimer) return;
  clearTimeout(awardNotificationTimer);
  awardNotificationRemaining = Math.max(0, awardNotificationRemaining - (Date.now() - awardNotificationStartedAt));
  awardNotificationTimer = null;
}

function resumeAwardNotification() {
  if (!activeAwardNotification || awardNotificationTimer) return;
  awardNotificationStartedAt = Date.now();
  awardNotificationTimer = setTimeout(closeAwardNotification, awardNotificationRemaining);
}

function showNextAwardNotification() {
  if (activeAwardNotification || !awardNotificationQueue.length) return;
  activeAwardNotification = awardNotificationQueue.shift();
  const item = activeAwardNotification;
  const root = document.getElementById("award-notification-root") || (() => {
    const element = document.createElement("div");
    element.id = "award-notification-root";
    element.className = "award-notification-root";
    document.body.appendChild(element);
    return element;
  })();
  const league = item.kind === "league";
  root.innerHTML = `<article class="award-toast rarity-${item.rarity || "bronze"} ${league ? "is-league" : ""}" role="status" aria-live="polite" tabindex="-1">
    <button type="button" class="award-toast-close" onclick="closeAwardNotification()" aria-label="Benachrichtigung schließen">×</button>
    <div class="award-toast-art">${trophySvg()}</div>
    <div class="award-toast-copy">
      <span class="award-toast-badge">${league ? "AUFSTIEG!" : `NEUER POKAL · ${(item.rarity || "bronze").toUpperCase()}`}</span>
      <strong>${escapeHtml(item.title)}</strong>
      <p>${escapeHtml(item.message)}</p>
      ${item.bonusXP > 0 ? `<span class="award-toast-bonus">+${item.bonusXP} XP Bonus</span>` : ""}
      <button type="button" class="award-toast-shelf" onclick="openProfileLeagues()">Pokalschrank</button>
    </div>
    ${(item.rarity === "gold" || item.rarity === "platinum")
      ? `<div class="award-toast-sparks" aria-hidden="true">${Array.from({ length: 8 }, (_, index) => `<i style="--spark:${index}"></i>`).join("")}</div>`
      : ""}
  </article>`;
  document.body.classList.add("has-award-toast");
  const toast = root.querySelector(".award-toast");
  toast.addEventListener("mouseenter", pauseAwardNotification);
  toast.addEventListener("mouseleave", resumeAwardNotification);
  toast.addEventListener("focusin", pauseAwardNotification);
  toast.addEventListener("focusout", (event) => {
    if (!toast.contains(event.relatedTarget)) resumeAwardNotification();
  });
  root.querySelectorAll(".award-toast-sparks i").forEach((spark) =>
    spark.addEventListener("animationend", () => spark.remove(), { once: true })
  );
  awardNotificationRemaining = 6000;
  awardNotificationStartedAt = Date.now();
  awardNotificationTimer = setTimeout(closeAwardNotification, awardNotificationRemaining);
}

function closeAwardNotification() {
  const root = document.getElementById("award-notification-root");
  const toast = root?.querySelector(".award-toast");
  if (awardNotificationTimer) clearTimeout(awardNotificationTimer);
  awardNotificationTimer = null;
  activeAwardNotification = null;
  if (!toast) {
    document.body.classList.remove("has-award-toast");
    if (awardNotificationQueue.length) setTimeout(showNextAwardNotification, 0);
    return;
  }
  toast.classList.add("is-leaving");
  setTimeout(() => {
    if (root) root.innerHTML = "";
    document.body.classList.remove("has-award-toast");
    if (awardNotificationQueue.length) setTimeout(showNextAwardNotification, 120);
  }, 180);
}

function renderDinoArena(container) {
  if (!container) return;
  const tier = DinoCore.currentLeagueTier(appState.xp);
  const league = FOOTBALL_LEAGUES[tier];
  const next = FOOTBALL_LEAGUES[tier + 1];
  const stars = DinoCore.championStars(appState.xp);
  const clubName = String(window.currentAuthProfile?.displayName || appState.studentName || "").trim().toLocaleUpperCase("de");
  const allTrophyIds = new Set([
    ...FOOTBALL_LEAGUES.slice(1).map((entry) => entry.trophy),
    ...ALL_ACHIEVEMENT_TROPHIES.map((entry) => entry.id)
  ]);
  const trophies = new Set(appState.dino.unlocked.trophies.filter((id) => allTrophyIds.has(id))).size;
  const progress = next
    ? Math.max(0, Math.min(100, Math.round(((appState.xp - league.xp) / (next.xp - league.xp)) * 100)))
    : 100;
  container.innerHTML = `
    <section class="arena-shell">
      <div class="section-head-card arena-heading">
        <div>
          <span class="arena-eyebrow">${escapeHtml(clubName)} CLUB</span>
          <h1 class="page-heading">Dino-Arena — in Entwicklung</h1>
          <p class="page-sub">Dein Lernfortschritt bleibt vollständig aktiv.</p>
        </div>
        <svg class="arena-heading-emblem" viewBox="0 0 96 96" aria-hidden="true">
          <defs>
            <linearGradient id="arena-emblem-gradient" x1="10" y1="12" x2="86" y2="84" gradientUnits="userSpaceOnUse">
              <stop stop-color="#34d399"/><stop offset=".58" stop-color="#38bdf8"/><stop offset="1" stop-color="#f59e0b"/>
            </linearGradient>
          </defs>
          <circle cx="48" cy="48" r="38" fill="rgba(6,78,59,.72)" stroke="#86efac" stroke-width="3"/>
          <path d="M48 16 78 48 48 80 18 48Z" fill="none" stroke="url(#arena-emblem-gradient)" stroke-width="3"/>
          <circle cx="48" cy="48" r="19" fill="#0f766e" stroke="#a7f3d0" stroke-width="2"/>
          <path d="m48 34 4.1 8.4 9.2 1.3-6.7 6.5 1.6 9.2-8.2-4.3-8.2 4.3 1.6-9.2-6.7-6.5 9.2-1.3Z" fill="#fbbf24"/>
        </svg>
      </div>
      <article class="arena-placeholder">
        <div class="arena-placeholder-image">
          <img src="assets/dino-welcome.webp" alt="Dino begrüßt dich in der Dino-Arena" onerror="replaceDinoImage(this)">
        </div>
        <div class="arena-placeholder-copy">
          <span class="arena-status-badge"><i aria-hidden="true"></i> IN ENTWICKLUNG</span>
          <h2>Die Arena bekommt noch ihren Anstoß.</h2>
          <p>Hier entsteht bald dein eigenes Fußball-Stadion mit Trikots, Kabine und Minispielen. Alle deine XP, Ligen, Pokale und Streak-Boni werden schon jetzt sicher gespeichert.</p>
          <div class="arena-live-stats">
            <div class="arena-kpi arena-kpi-xp"><span class="arena-kpi-icon" aria-hidden="true">⚡</span><span>Gesamt-XP</span><strong>${appState.xp.toLocaleString("de-DE")} XP</strong></div>
            <div class="arena-kpi arena-kpi-league"><span class="arena-kpi-icon" aria-hidden="true">🛡</span><span>Aktuelle Liga</span><strong>${escapeHtml(league.name)}${stars ? ` ${"★".repeat(stars)}` : ""}</strong></div>
            <div class="arena-kpi arena-kpi-cups"><span class="arena-kpi-icon" aria-hidden="true">🏆</span><span>Pokale</span><strong>${trophies}</strong></div>
            <div class="arena-kpi arena-kpi-streak"><span class="arena-kpi-icon" aria-hidden="true">🔥</span><span>Streak</span><strong>${formatDayCount(appState.streak)}</strong></div>
          </div>
          <div class="arena-progress">
            <span>${next ? `${Math.max(0, next.xp - appState.xp).toLocaleString("de-DE")} XP bis ${escapeHtml(next.name)}` : "Höchste Liga erreicht"}</span>
            <div class="league-progress large" style="--league-progress:${progress}%"></div>
          </div>
          ${appState.dino.bonusPenalties > 0 ? `<p class="arena-safe-bonus"><span aria-hidden="true">🏟</span><b>${appState.dino.bonusPenalties} Bonus-Versuche</b> sind sicher gespeichert und warten auf den Release.</p>` : ""}
          <div class="arena-placeholder-actions">
            <button type="button" class="duo-btn btn-green arena-primary-cta" onclick="switchTab('lernpfad')">Weiter lernen (Lernpfad)</button>
            <button type="button" class="duo-btn btn-blue arena-secondary-cta" onclick="openProfileLeagues()">Ligen &amp; Pokale ansehen</button>
          </div>
        </div>
      </article>
    </section>`;
}

function openDinoArena() {
  switchTab("arena");
}

function openProfileLeagues() {
  if (appState.dino.unseenRewards.length > 0) {
    appState.dino.unseenRewards = [];
    touchDino();
    saveState(true);
  }
  switchTab("profil");
  setTimeout(() => {
    document.getElementById("profile-pokalschrank")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 0);
}

function showStatisticsFocus(focus) {
  activeStatisticsPeriod = focus === "today" ? "today" : "7-days";
  switchTab("statistik");
}

function closeDailyGreeting(options = {}) {
  const modal = document.getElementById("daily-greeting-modal");
  if (!modal || modal.classList.contains("hidden")) return;
  const close = () => modal.classList.add("hidden");
  if (options.fromHistory) close();
  else DeutschCoachHistory.closeOverlay("greeting", close);
}

function showDailyGreeting(force = false) {
  if (!window.isCloudHydrated || !window.currentAuthProfile) {
    if (typeof window.hideAppSplash === "function") window.hideAppSplash();
    return;
  }
  try {
    const today = DinoCore.localDate();
    if (!force && appState.dino.lastGreetingDate === today) return;
    if (!force) {
      appState.dino.lastGreetingDate = today;
      touchDino();
      saveState(true);
    }
    const due = getActiveMistakes().filter((mistake) => mistake.nextReviewAt <= today).length;
    const league = FOOTBALL_LEAGUES[DinoCore.currentLeagueTier(appState.xp)];
    const modal = document.getElementById("daily-greeting-modal");
    if (!modal) return;
    const displayName = window.currentAuthProfile.displayName || appState.studentName || "";
    modal.innerHTML = `<div class="modal-card daily-greeting-card">
      <div class="daily-greeting-visual">
        <img class="daily-greeting-backdrop" src="assets/dino-welcome.webp" alt="" aria-hidden="true" onerror="this.hidden=true">
        <div class="daily-greeting-scrim" aria-hidden="true"></div>
        <img class="daily-greeting-foreground" src="assets/dino-welcome.webp" alt="Dino" onerror="replaceDinoImage(this)">
        <div class="daily-greeting-fade" aria-hidden="true"></div>
      </div>
      <div>
        <span class="arena-eyebrow">ANSTOSS</span>
        <h2 id="daily-greeting-title">Hallo, ${escapeHtml(displayName)}! Bereit für den Anstoß?</h2>
        <p class="greeting-status"><span>🔥 ${formatDayCount(appState.streak)}</span><span>🛡 ${escapeHtml(league.name)}</span><span>${due} Fehler heute fällig</span></p>
        <div class="greeting-actions">
          <button type="button" class="duo-btn btn-green" onclick="closeDailyGreeting();switchTab('lernpfad')">Los geht’s (Lernpfad)</button>
          <button type="button" class="duo-btn btn-blue" onclick="closeDailyGreeting();openProfileLeagues()">Ligen &amp; Pokale ansehen</button>
        </div>
      </div>
    </div>`;
    modal.classList.remove("hidden");
    DeutschCoachHistory.openOverlay("greeting");
  } finally {
    if (typeof window.hideAppSplash === "function") window.hideAppSplash();
  }
}

window.awardXP = (amount, completedTraining = false, options = {}) => {
  const pts = Number(amount) || 0;
  const countsForDailyGoal = options.countsForDailyGoal !== false;
  const skipAchievementCheck = options.skipAchievementCheck === true;
  const skipSave = options.skipSave === true;
  if (completedTraining && countsForDailyGoal) reconcileStreak(true);
  appState.xp = (appState.xp || 0) + pts;
  if (countsForDailyGoal) {
    appState.todayXp = (appState.todayXp || 0) + pts;
    if (appState.todayXp >= normalizeDailyGoalXp(appState.dailyGoalXp)) {
      appState.dino.stats.dailyGoalDates = [...new Set([...(appState.dino.stats.dailyGoalDates || []), getTodayStr()])];
    }
  }
  if (completedTraining && countsForDailyGoal) {
    appState.lastActiveDate = getTodayStr();
    appState.dino.bonusPenalties += 1;
    touchDino();
  }
  if (skipAchievementCheck) processLeaguePromotion(countsForDailyGoal);
  else checkAchievements();
  if (!skipSave) saveState(true);
};

window.WEEKLY_TEAM_GOAL_XP = WEEKLY_TEAM_GOAL_XP;

window.awardWeeklyCupXP = (amount) => {
  const bonusXp = Number(amount);
  if (![3000, 1500, 500].includes(bonusXp)) return false;
  window.awardXP(bonusXp, false, {
    countsForDailyGoal: false,
    skipAchievementCheck: false,
    skipSave: false
  });
  return true;
};

window.recordWeakness = (record = {}) => {
  const {
    topic, answer, explanation, why, ruleLabel, source, subId, classLevel,
    userWrongAnswer, options, altAnswers, type
  } = record;
  const rawQuestion = record.question;
  const question = rawQuestion && typeof rawQuestion === "object" && !Array.isArray(rawQuestion)
    ? { ...rawQuestion }
    : { prompt: String(rawQuestion || "") };
  const prompt = String(question.prompt || "");
  const resolvedSource = source || question.source || "minigame";
  const resolvedSubId = subId || question.subId ||
    (String(topic || "").toLocaleLowerCase("de-DE").includes("artikel") ? "vocab:artikel" :
      String(topic || "").toLocaleLowerCase("de-DE").includes("unregelmäßige") ? "vocab:unregelm-verben" :
        String(topic || "").toLocaleLowerCase("de-DE").includes("präposition") ? "vocab:verben-praep" :
          String(topic || "").toLocaleLowerCase("de-DE").includes("tetris") ? "vocab:unregelm-verben" : "minigame");
  if (resolvedSource === "wort-memory" || resolvedSubId === "vocab:wort-memory") return;
  const resolvedClass = classLevel || question.classLevel ||
    (String(resolvedSubId).startsWith("k6-") ? "k6" : String(resolvedSubId).startsWith("k7-") ? "k7" : String(resolvedSubId).startsWith("b2c1-") ? "b2c1" : String(resolvedSubId).startsWith("vocab:") ? "vocab" : undefined);
  const questionOptions = Array.isArray(options) ? options.slice() : Array.isArray(question.options) ? question.options.slice() : undefined;
  const expectedAnswer = answer !== undefined ? answer : question.answer;
  const questionType = type || question.type || (questionOptions && questionOptions.length ? "mc" : "gap");
  const resolvedRule = ruleLabel || explanation || why || question.rule || question.explanation || question.why || "";
  const identity = question.id
    ? `${resolvedSource}|${resolvedSubId}|${question.id}`
    : `${resolvedSource}|${resolvedSubId}|${prompt.trim().toLocaleLowerCase("de-DE")}|${String(expectedAnswer ?? "").trim().toLocaleLowerCase("de-DE")}`;
  const key = `weak_${hashWeaknessIdentity(identity)}`;
  const correct = Number.isInteger(question.correct)
    ? question.correct
    : questionOptions && expectedAnswer !== undefined
      ? questionOptions.findIndex((option) => normalizeAnswer(option) === normalizeAnswer(expectedAnswer))
      : undefined;
  const normalizedQuestion = {
    ...question,
    id: question.id || key,
    type: questionType,
    topic: question.topic || topic || "Lernspiel",
    prompt,
    ...(expectedAnswer !== undefined ? { answer: expectedAnswer } : {}),
    ...(questionOptions ? { options: questionOptions } : {}),
    ...(correct !== undefined && correct >= 0 ? { correct } : {}),
    ...(resolvedRule ? { rule: question.rule || resolvedRule, explanation: question.explanation || resolvedRule, why: question.why || why || resolvedRule } : {}),
    ...(Array.isArray(altAnswers || question.altAnswers) ? { altAnswers: (altAnswers || question.altAnswers).slice() } : {}),
    ...(userWrongAnswer !== undefined ? { userWrongAnswer } : {})
  };
  const previous = normalizeMistakeRecord(key, appState.mistakes[key]);
  const rootKey = (previous && previous.rootKey) ||
    getMistakeRootKey(resolvedSubId, topic || question.topic, ruleLabel || resolvedRule);
  appState.mistakes[key] = {
    ...(previous || {}),
    subId: previous && previous.subId && previous.subId !== "weakness_drill" ? previous.subId : resolvedSubId,
    ...(resolvedClass ? { classLevel: (previous && previous.classLevel) || resolvedClass } : {}),
    source: (previous && previous.source) || resolvedSource,
    topic: (previous && previous.topic) || topic || question.topic || "Lernspiel",
    ruleLabel: (previous && previous.ruleLabel) || ruleLabel || resolvedRule,
    question: { ...((previous && previous.question) || {}), ...normalizedQuestion },
    ...buildWrongSrsState(previous, rootKey),
    updatedAt: getTodayStr()
  };
  saveState(true);
};

const germanSpeech = {
  voices: [],
  activeButton: null,
  requestTimer: null
};
let activeUtterance = null;
let activeSpeechResolve = null;

function refreshGermanVoices() {
  if (!("speechSynthesis" in window)) return;
  germanSpeech.voices = window.speechSynthesis.getVoices();
}

function getPreferredGermanVoice() {
  const germanVoices = germanSpeech.voices.filter((voice) =>
    String(voice.lang || "").toLowerCase().startsWith("de")
  );
  const preferredNames = /microsoft (katja|hedda|stefan)|google deutsch|(?:apple )?(anna|helena|viktor)/i;
  return germanVoices.sort((a, b) => {
    const score = (voice) =>
      (String(voice.lang).toLowerCase() === "de-de" ? 100 : 0) +
      (preferredNames.test(voice.name || "") ? 10 : 0);
    return score(b) - score(a);
  })[0] || null;
}

function setSpeechButtonState(button, isSpeaking) {
  if (!button) return;
  button.classList.toggle("is-speaking", isSpeaking);
  button.setAttribute("aria-pressed", String(isSpeaking));
}

function stopGermanSpeech() {
  const hadActiveSpeech = Boolean(activeUtterance || germanSpeech.requestTimer);
  const synthesis = "speechSynthesis" in window ? window.speechSynthesis : null;
  const shouldCancel = Boolean(synthesis && (synthesis.speaking || synthesis.pending || activeUtterance));
  if (synthesis && shouldCancel) synthesis.cancel();
  setSpeechButtonState(germanSpeech.activeButton, false);
  germanSpeech.activeButton = null;
  if (germanSpeech.requestTimer) {
    clearTimeout(germanSpeech.requestTimer);
    germanSpeech.requestTimer = null;
  }
  activeUtterance = null;
  if (activeSpeechResolve) {
    const resolve = activeSpeechResolve;
    activeSpeechResolve = null;
    resolve({ spoken: false, reason: "cancelled" });
  }
  return Boolean(shouldCancel || hadActiveSpeech);
}

function speakGermanWhenReady(cleaned, button, delayStart = false, options = {}) {
  return new Promise((resolve) => {
    refreshGermanVoices();
    const voice = getPreferredGermanVoice();
    const utterance = new SpeechSynthesisUtterance(cleaned);
    activeSpeechResolve = resolve;
    const finish = (result) => {
      if (activeUtterance !== utterance) return;
      setSpeechButtonState(button, false);
      if (germanSpeech.activeButton === button) germanSpeech.activeButton = null;
      activeUtterance = null;
      activeSpeechResolve = null;
      resolve(result);
    };
    utterance.lang = "de-DE";
    utterance.voice = voice || null;
    utterance.rate = 0.94;
    utterance.pitch = 1.0;
    utterance.onstart = () => {
      if (activeUtterance === utterance) setSpeechButtonState(button, true);
    };
    utterance.onend = () => finish({ spoken: true, reason: "ended" });
    utterance.onerror = () => {
      finish({ spoken: false, reason: "error" });
      if (!options.silent) showToast("Die deutsche Sprachausgabe konnte nicht gestartet werden.", "info");
    };
    germanSpeech.activeButton = button || null;
    activeUtterance = utterance;
    setSpeechButtonState(button, true);
    const speak = () => {
      germanSpeech.requestTimer = null;
      try {
        if (window.speechSynthesis.paused) window.speechSynthesis.resume();
        window.speechSynthesis.speak(utterance);
      } catch (error) {
        finish({ spoken: false, reason: "exception" });
        if (!options.silent) showToast("Die deutsche Sprachausgabe konnte nicht gestartet werden.", "info");
      }
    };
    if (delayStart) {
      germanSpeech.requestTimer = setTimeout(speak, 40);
    } else {
      speak();
    }
  });
}

if ("speechSynthesis" in window) {
  refreshGermanVoices();
  if (typeof window.speechSynthesis.addEventListener === "function") {
    window.speechSynthesis.addEventListener("voiceschanged", refreshGermanVoices);
  } else {
    window.speechSynthesis.onvoiceschanged = refreshGermanVoices;
  }
}

window.speakGermanWord = (text, button = null, options = {}) => {
  if (!soundEnabled) {
    if (!options.silent) showToast("Sound ist derzeit stummgeschaltet.", "info");
    return Promise.resolve({ spoken: false, reason: "muted" });
  }
  if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") {
    if (!options.silent) showToast("Sprachausgabe wird von diesem Browser leider nicht unterstützt.", "info");
    return Promise.resolve({ spoken: false, reason: "unsupported" });
  }
  try {
    const delayStart = stopGermanSpeech();
    let cleaned = String(text ?? "")
      .replace(/\*{1,3}/g, "")
      .replace(/\[([^\]]+)\]/g, "$1")
      .replace(/\(\s*\+\s*(?:Akk\.?|Dat\.?)\s*\)|\(\s*Pl\.\s*\)|\bPl\.(?=[\s,;:]|$)/gi, " ")
      .replace(/_+/g, " ")
      .replace(/[„“"‚‘»«]/g, " ")
      .replace(/\s+/g, " ")
      .trim();

    if (!cleaned) return Promise.resolve({ spoken: false, reason: "empty" });
    return speakGermanWhenReady(cleaned, button, delayStart, options);
  } catch (error) {
    setSpeechButtonState(button, false);
    if (!options.silent) showToast("Die deutsche Sprachausgabe konnte nicht gestartet werden.", "info");
    return Promise.resolve({ spoken: false, reason: "exception" });
  }
};
window.stopGermanSpeech = stopGermanSpeech;
window.isSoundEnabled = () => soundEnabled;

// --------------------------------------------------------------------------
// Ton- und Design-Einstellungen (Hell-/Dunkelmodus + Web Audio)
// --------------------------------------------------------------------------
function loadPreferences() {
  try {
    const profileKey = window.currentAuthProfile?.profileKey || activeProfileKey;
    const soundKey = profileKey ? `deutschcoach_sound_v1_${profileKey}` : null;
    const savedSound = soundKey ? localStorage.getItem(soundKey) : null;
    if (savedSound !== null) soundEnabled = savedSound === "true";
    const savedTheme = localStorage.getItem(THEME_PREF_KEY);
    if (savedTheme === "light" || savedTheme === "false") darkModeEnabled = false;
    else if (savedTheme === "dark" || savedTheme === "true") darkModeEnabled = true;
    else darkModeEnabled = true;
  } catch (_) {
    darkModeEnabled = true;
  }
  applyTheme();
  updateSoundButtons();
}

function applyTheme() {
  const root = document.documentElement;
  const themeName = darkModeEnabled ? "dark" : "light";
  root.classList.toggle("dark-mode", darkModeEnabled);
  root.classList.toggle("dark", darkModeEnabled);
  root.classList.toggle("light-mode", !darkModeEnabled);
  root.setAttribute("data-theme", themeName);
  root.style.colorScheme = themeName;
  if (document.body) {
    document.body.classList.toggle("dark-mode", darkModeEnabled);
    document.body.classList.toggle("dark", darkModeEnabled);
    document.body.classList.toggle("light-mode", !darkModeEnabled);
    document.body.setAttribute("data-theme", themeName);
    document.body.style.colorScheme = themeName;
  }
  const rootStyles = getComputedStyle(root);
  const themeHex = darkModeEnabled
    ? (rootStyles.getPropertyValue("--theme-dark").trim() || "#131f24")
    : (rootStyles.getPropertyValue("--theme-light").trim() || "#ffffff");
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) themeMeta.setAttribute("content", themeHex);
  const iconEl = document.getElementById("sidebar-theme-icon");
  const labelEl = document.getElementById("sidebar-theme-label");
  if (iconEl) iconEl.textContent = darkModeEnabled ? "☀️" : "🌙";
  if (labelEl) labelEl.textContent = darkModeEnabled ? "Hell" : "Dunkel";
  document.querySelectorAll(".mobile-theme-icon").forEach((el) => {
    el.textContent = darkModeEnabled ? "☀️" : "🌙";
  });
  document.querySelectorAll("#sidebar-theme-btn, .mobile-utility-button[onclick*=\"toggleDarkMode\"], [data-theme-toggle]").forEach((button) => {
    button.setAttribute("aria-pressed", String(darkModeEnabled));
    button.setAttribute("aria-label", darkModeEnabled ? "Hellmodus aktivieren" : "Dunkelmodus aktivieren");
    button.setAttribute("title", darkModeEnabled ? "Hellmodus aktivieren" : "Dunkelmodus aktivieren");
  });
}

function toggleDarkMode() {
  darkModeEnabled = !darkModeEnabled;
  try {
    localStorage.setItem(THEME_PREF_KEY, darkModeEnabled ? "dark" : "light");
  } catch (_) {}
  applyTheme();
  playUiSound("click");
  showToast(darkModeEnabled ? "Dunkelmodus aktiviert 🌙" : "Hellmodus aktiviert ☀️", "info");
}

function updateSoundButtons() {
  const iconEl = document.getElementById("sidebar-sound-icon");
  const labelEl = document.getElementById("sidebar-sound-label");
  if (iconEl) iconEl.textContent = soundEnabled ? "🔊" : "🔇";
  if (labelEl) labelEl.textContent = soundEnabled ? "Ton an" : "Ton aus";
  document.querySelectorAll(".top-sound-icon, .mobile-sound-icon").forEach((el) => {
    el.textContent = soundEnabled ? "🔊" : "🔇";
  });
}

function toggleSoundEffects() {
  soundEnabled = !soundEnabled;
  if (!soundEnabled) stopGermanSpeech();
  try {
    const profileKey = window.currentAuthProfile?.profileKey || activeProfileKey;
    if (profileKey) localStorage.setItem(`deutschcoach_sound_v1_${profileKey}`, String(soundEnabled));
  } catch (_) {}
  updateSoundButtons();
  if (soundEnabled) playUiSound("correct");
  showToast(soundEnabled ? "Soundeffekte eingeschaltet 🔊" : "Soundeffekte stummgeschaltet 🔇", "info");
}

window.toggleDarkMode = toggleDarkMode;
window.toggleSoundEffects = toggleSoundEffects;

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
// Fortschrittskennzahlen (zielabhängige Trainings pro Unterthema)
// --------------------------------------------------------------------------
function getCompletedRoundsForSubtopic(subId) {
  const arr = appState.completedTrainings && appState.completedTrainings[subId];
  if (!Array.isArray(arr)) return [];
  const targetRounds = getSubtopicTargetRoundsById(subId);
  return [...new Set(arr.map((n) => Number(n)).filter((n) => Number.isInteger(n) && n >= 1 && n <= targetRounds))].sort((a, b) => a - b);
}

function getSubtopicTrainingCount(subId) {
  return Math.min(getSubtopicTargetRoundsById(subId), getCompletedRoundsForSubtopic(subId).length);
}

function getNextRecommendedRound(subId) {
  const done = new Set(getCompletedRoundsForSubtopic(subId));
  for (let r = 1; r <= getSubtopicTargetRoundsById(subId); r++) {
    if (!done.has(r)) return r;
  }
  return 1;
}

function getModuleCompletedTrainings(mod) {
  if (!mod || !Array.isArray(mod.subtopics)) return 0;
  return mod.subtopics.reduce((sum, sub) => sum + getSubtopicTrainingCount(sub.id), 0);
}

function getModuleMaxTrainings(mod) {
  if (!mod || !Array.isArray(mod.subtopics)) return 0;
  return mod.subtopics.reduce((sum, sub) => sum + getSubtopicTargetRounds(sub), 0);
}

function isModuleMastered(mod) {
  return isModuleFullyCompleted(mod);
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
  return `${STORAGE_PREFIX}${String(code || "").toLowerCase().replace(/[^a-z0-9_-]/g, "")}`;
}

function migrateCompletedTrainings(rawCompleted, rawStars) {
  const migrated = {};
  if (rawCompleted && typeof rawCompleted === "object") {
    for (const [subId, val] of Object.entries(rawCompleted)) {
      if (Array.isArray(val)) {
        migrated[subId] = [...new Set(val.map(Number).filter((n) =>
          Number.isInteger(n) && n >= 1 && n <= getSubtopicTargetRoundsById(subId)
        ))];
      } else if (typeof val === "number" && val > 0) {
        const count = Math.min(getSubtopicTargetRoundsById(subId), Math.round(val));
        migrated[subId] = Array.from({ length: count }, (_, i) => i + 1);
      } else if (val === true) {
        const stars = (rawStars && rawStars[subId]) || 1;
        const targetRounds = getSubtopicTargetRoundsById(subId);
        const count = stars >= 3 ? targetRounds : Math.min(targetRounds, stars * 10);
        migrated[subId] = Array.from({ length: count }, (_, i) => i + 1);
      }
    }
  }
  return migrated;
}

function loadStateForProfile(profileKey, remoteState = null, legacyData = null) {
  const safeProfileKey = String(profileKey || "").toLowerCase().replace(/[^a-z0-9_-]/g, "");
  if (!safeProfileKey) return false;
  activeProfileKey = safeProfileKey;
  const profile = window.PROFILE_ACCOUNTS?.[safeProfileKey] || window.currentAuthProfile;
  const safeCode = safeProfileKey === "daniel"
    ? "SCHUELER-7G"
    : sanitizeProfileCode(profile?.displayName || safeProfileKey);
  const fresh = {
    profileCode: safeCode,
    studentName: profile?.displayName || "",
    gradeFocus: "kl7",
    xp: 0,
    streak: 1,
    dailyGoalXp: DEFAULT_DAILY_GOAL_XP,
    todayXp: 0,
    lastActiveDate: getTodayStr(),
    dailyStats: {},
    perfectRounds: 0,
    achievementDates: {},
    completedTrainings: {},
    subtopicStars: {},
    claimedPathChests: [],
    mistakes: {},
    chatHistory: [],
    syncConfig: { ...DEFAULT_SYNC_CONFIG },
    lastSyncAt: null,
    lastSyncStatus: "local",
    resetAt: 0,
    vocabMastery: {},
    vocabMasteryDeletedAt: {},
    vocabMasteryUpdatedAt: {},
    vocabMasteryResetEpoch: 0,
    dino: DinoCore.defaultDino()
  };

  let hadStoredState = false;
  let storedDino = null;
  let parsed = null;
  try {
    const namespacedRaw = localStorage.getItem(storageKeyFor(safeProfileKey));
    if (namespacedRaw) {
      parsed = JSON.parse(namespacedRaw);
      hadStoredState = true;
      storedDino = parsed.dino || null;
    } else if (legacyData?.appState && safeProfileKey === "daniel") {
      parsed = legacyData.appState;
      hadStoredState = true;
      storedDino = parsed.dino || null;
    }
  } catch (_) {
    parsed = null;
  }

  appState = fresh;
  if (parsed) {
    appState = {
      ...fresh,
      ...parsed,
      profileCode: safeCode,
      studentName: profile?.displayName || parsed.studentName || "",
      syncConfig: { ...DEFAULT_SYNC_CONFIG, ...(parsed.syncConfig || {}) },
      subtopicStars: parsed.subtopicStars || {},
      dailyGoalXp: normalizeDailyGoalXp(parsed.dailyGoalXp),
      claimedPathChests: [...new Set(Array.isArray(parsed.claimedPathChests)
        ? parsed.claimedPathChests.filter((id) => typeof id === "string" && /^(?:k[67]|b2c1):/.test(id))
        : [])],
      mistakes: normalizeMistakes(parsed.mistakes),
      chatHistory: Array.isArray(parsed.chatHistory) ? parsed.chatHistory : [],
      dailyStats: parsed.dailyStats && typeof parsed.dailyStats === "object" ? parsed.dailyStats : {},
      perfectRounds: Number.isFinite(parsed.perfectRounds) ? parsed.perfectRounds : 0,
      achievementDates: parsed.achievementDates && typeof parsed.achievementDates === "object" ? parsed.achievementDates : {},
      vocabMastery: normalizeVocabMastery(parsed, false),
      vocabMasteryDeletedAt: normalizeVocabTimestampMap(parsed.vocabMasteryDeletedAt),
      vocabMasteryUpdatedAt: normalizeVocabTimestampMap(parsed.vocabMasteryUpdatedAt),
      vocabMasteryResetEpoch: Math.max(0, Number(parsed.vocabMasteryResetEpoch) || 0)
    };
    appState.completedTrainings = migrateCompletedTrainings(parsed.completedTrainings, appState.subtopicStars);
  }

  if (remoteState && typeof remoteState === "object") {
    const localConfig = appState.syncConfig;
    const remoteCanonical = deserializeVocabMasteryState(remoteState);
    const merged = DinoCore.mergeResetAware(appState, remoteCanonical);
    Object.assign(merged, mergeVocabMasteryState(appState, remoteCanonical));
    appState = merged;
    invalidateVocabMasteryCaches();
    appState.profileCode = safeCode;
    appState.studentName = profile?.displayName || appState.studentName || "";
    appState.syncConfig = localConfig;
    appState.dino = DinoCore.migrateDino(appState.xp, appState.dino, getAchievementMetricValues());
  }
  appState.dailyGoalXp = normalizeDailyGoalXp(appState.dailyGoalXp);
  appState.gradeFocus = normalizeTrackKey(appState.gradeFocus);

  appState.resetAt = Math.max(0, Number(appState.resetAt) || 0);
  const quietAchievementMigration = hadStoredState && storedDino?.achievementsMigrated !== true;
  appState.dino = DinoCore.migrateDino(appState.xp, appState.dino || (hadStoredState ? storedDino || {} : undefined), getAchievementMetricValues());
  const today = getTodayStr();
  if (reconcileStreak(false)) {}
  if (appState.lastActiveDate !== today) appState.todayXp = 0;
  if (quietAchievementMigration) {
    appState.dino.updatedAt = 0;
  }

  loadPreferences();
  try {
    localStorage.setItem(storageKeyFor(safeProfileKey), JSON.stringify(appState));
  } catch (_) {}
  if (safeProfileKey === "daniel" && legacyData?.favorites !== undefined) {
    try { localStorage.setItem(`deutschcoach_vocab_favorites_v1_${safeProfileKey}`, String(legacyData.favorites)); } catch (_) {}
  }
  if (legacyData?.trainingMode !== undefined) {
    try { localStorage.setItem(`deutschcoach_training_mode_v1_${safeProfileKey}`, String(legacyData.trainingMode)); } catch (_) {}
  }
  if (legacyData?.sound !== undefined) {
    try { localStorage.setItem(`deutschcoach_sound_v1_${safeProfileKey}`, String(legacyData.sound)); } catch (_) {}
  }
  return true;
}

function saveState(triggerCloud = true) {
  if (!window.isCloudHydrated || !window.currentAuthProfile) return;
  const profileKey = window.currentAuthProfile.profileKey;
  try {
    localStorage.setItem(storageKeyFor(profileKey), JSON.stringify(appState));
  } catch (_) {}
  updateShellStats();
  document.dispatchEvent(new CustomEvent("DinoStateChanged"));
  if (triggerCloud && typeof window.scheduleProfileCloudSave === "function") {
    const currentSignature = getLocalCloudStateSignature();
    const activeSeconds = getDailyStats().activeSeconds || 0;
    if (currentSignature !== lastCloudQueuedSignature ||
        activeSeconds !== activeSecondsAtLastCloudQueue) {
      window.scheduleProfileCloudSave(appState);
      lastCloudQueuedSignature = currentSignature;
      activeSecondsAtLastCloudQueue = activeSeconds;
    }
  }
}

function getLocalCloudStateSignature() {
  if (typeof window.getCloudStateSignature === "function") {
    return window.getCloudStateSignature(appState);
  }
  return "";
}

window.getLocalCloudStateSignature = getLocalCloudStateSignature;

window.getTeamAppStateSnapshot = function getTeamAppStateSnapshot() {
  const snapshotDailyStats = {};
  if (appState.dailyStats && typeof appState.dailyStats === "object") {
    Object.keys(appState.dailyStats).sort().forEach((date) => {
      const row = appState.dailyStats[date];
      if (!row || typeof row !== "object" || Array.isArray(row)) return;
      snapshotDailyStats[date] = {
        activeSeconds: Number.isFinite(row.activeSeconds) ? Math.max(0, row.activeSeconds) : 0,
        tasksTotal: Number.isFinite(row.tasksTotal) ? Math.max(0, row.tasksTotal) : 0,
        trainingsCompleted: Number.isFinite(row.trainingsCompleted) ? Math.max(0, row.trainingsCompleted) : 0
      };
    });
  }
  return {
    xp: Math.max(0, Number(appState.xp) || 0),
    todayXp: Math.max(0, Number(appState.todayXp) || 0),
    streak: Math.max(0, Number(appState.streak) || 0),
    resetAt: Math.max(0, Number(appState.resetAt) || 0),
    lastActiveDate: typeof appState.lastActiveDate === "string" ? appState.lastActiveDate : "",
    dailyStats: snapshotDailyStats
  };
};

function switchProfileCode(newCode) {
  showToast("Der Profilwechsel erfolgt über Abmelden / Profil wechseln.", "info");
}

function listKnownProfiles() {
  const codes = new Set([appState.profileCode]);
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith(STORAGE_PREFIX)) {
        codes.add(k.slice(STORAGE_PREFIX.length));
      }
    }
  } catch (_) {}
  return [...codes];
}

// --------------------------------------------------------------------------
// Cloud-Synchronisation (Supabase REST / Custom Webhook)
// --------------------------------------------------------------------------
async function syncNow(silent = false, directOverwrite = false) {
  if (!window.isCloudHydrated || !window.currentAuthProfile) return;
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
    if (!silent) showToast("Lokaler Speicher aktiv. Für Cloud-Sync URL in Admin eintragen.", "info");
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
      reset_at: appState.resetAt,
      dino: appState.dino,
      updated_at: new Date().toISOString(),
      direct_overwrite: directOverwrite,
      state_json: appState
    };

    const res = await fetch(cfg.endpoint, {
      method: "POST",
      headers,
      body: JSON.stringify(payload)
    });

    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    let responseBody = null;
    try {
      responseBody = await res.clone().json();
    } catch (_) {}
    const remoteCandidate = responseBody && (
      responseBody.state_json ||
      responseBody.state ||
      (Array.isArray(responseBody) && responseBody[0] && responseBody[0].state_json)
    );
    if (!directOverwrite && remoteCandidate && typeof remoteCandidate === "object") {
      const localConfig = appState.syncConfig;
      const merged = DinoCore.mergeResetAware(appState, remoteCandidate);
      merged.profileCode = appState.profileCode;
      merged.syncConfig = localConfig;
      merged.dino = DinoCore.migrateDino(merged.xp, merged.dino);
      appState = merged;
      if (Number(remoteCandidate.resetAt || 0) <= appState.resetAt) {
        try {
          await fetch(cfg.endpoint, {
            method: "POST",
            headers,
            body: JSON.stringify({ ...payload, xp: appState.xp, streak: appState.streak, reset_at: appState.resetAt, dino: appState.dino, state_json: appState })
          });
        } catch (_) {}
      }
      updateShellStats();
      renderCurrentTab();
    }
    appState.lastSyncAt = new Date().toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" });
    appState.lastSyncStatus = "synced";
    try {
      const profileKey = window.currentAuthProfile?.profileKey || activeProfileKey || "none";
      localStorage.setItem(storageKeyFor(profileKey), JSON.stringify(appState));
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

  const goalXp = normalizeDailyGoalXp(appState.dailyGoalXp);
  const pct = Math.max(4, Math.min(100, Math.round((appState.todayXp / goalXp) * 100)));
  const goalPill = document.getElementById("daily-goal-pill");
  const goalBar = document.getElementById("daily-goal-bar");
  const goalCap = document.getElementById("daily-goal-caption");
  if (goalPill) goalPill.textContent = `${appState.todayXp} / ${goalXp} XP`;
  if (goalBar) goalBar.style.width = `${pct}%`;
  if (goalCap) {
    goalCap.textContent = appState.todayXp >= goalXp
      ? "Matchziel erreicht! Starke Leistung!"
      : `Noch ${goalXp - appState.todayXp} XP bis zum Matchziel`;
  }

  const kl7Done = countCompletedModules("kl7");
  const kl6Done = countCompletedModules("kl6");
  const kl7Total = getModulesByGrade("kl7").length;
  const kl6Total = getModulesByGrade("kl6").length;
  const moduleCountLabel = document.getElementById("curriculum-module-count");
  const statKl7 = document.getElementById("stat-kl7");
  const statKl6 = document.getElementById("stat-kl6");
  if (moduleCountLabel) moduleCountLabel.textContent = "Inhalt";
  if (statKl7) statKl7.textContent = `${kl7Done} / ${kl7Total}`;
  if (statKl6) statKl6.textContent = `${kl6Done} / ${kl6Total}`;

  const activeTopics = getAllModules().flatMap((mod) => mod.subtopics || [])
    .filter(isSubtopicCompleted).length;
  const leagueIndex = DinoCore.currentLeagueTier(appState.xp);
  const league = FOOTBALL_LEAGUES[leagueIndex];
  const nextLeague = FOOTBALL_LEAGUES[leagueIndex + 1];
  const leagueElements = document.querySelectorAll(".league-chip");
  const profile = window.currentAuthProfile;
  const shieldLetter = profile?.avatarLetter || "";
  const shield = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 20 5v6c0 5-3.4 9-8 11-4.6-2-8-6-8-11V5l8-3Z" fill="${profile?.avatarColor || "currentColor"}"/><text x="11.5" y="15" text-anchor="middle" font-size="9" font-weight="900" fill="${profile?.avatarTextColor || "#111814"}">${escapeHtml(shieldLetter)}</text><circle cx="17.5" cy="17.5" r="3" fill="var(--bg-card)"/><polygon points="17.5,15.9 18.8,16.9 18.3,18.3 16.7,18.3 16.2,16.9" fill="currentColor"/></svg>`;
  leagueElements.forEach((element) => {
    element.innerHTML = `${shield}<span>${escapeHtml(league.name)}</span>`;
  });
  const leagueProgress = document.getElementById("league-progress-indicator");
  if (leagueProgress) {
    if (nextLeague) {
      const xpProgress = nextLeague.xp <= league.xp ? 1 : (appState.xp - league.xp) / (nextLeague.xp - league.xp);
      leagueProgress.title = `Aufstieg: ${Math.max(0, nextLeague.xp - appState.xp)} XP`;
      leagueProgress.style.setProperty("--league-progress", `${Math.max(0, Math.min(100, Math.round(xpProgress * 100)))}%`);
    } else {
      leagueProgress.title = "Höchste Liga erreicht";
      leagueProgress.style.setProperty("--league-progress", "100%");
    }
  }
  updateActiveTimeIndicator();

  const activeMistakes = getActiveMistakes();
  const today = getTodayStr();
  const dueMistakes = activeMistakes.filter((mistake) => mistake.nextReviewAt <= today);
  const inProgressMistakes = activeMistakes.filter((mistake) => mistake.nextReviewAt > today);
  const badge = document.getElementById("nav-error-badge");
  const mobileBadge = document.getElementById("mobile-nav-error-badge");
  const wPill = document.getElementById("weakness-count-pill");
  const wText = document.getElementById("weakness-radar-text");
  const wBtn = document.getElementById("weakness-practice-btn");
  const wTopics = document.getElementById("weakness-radar-topics");

  if (badge) {
    badge.textContent = String(activeMistakes.length);
    badge.classList.toggle("hidden", activeMistakes.length === 0);
  }
  if (mobileBadge) {
    mobileBadge.textContent = String(activeMistakes.length);
    mobileBadge.classList.toggle("hidden", activeMistakes.length === 0);
  }
  if (wPill) {
    wPill.textContent = `${dueMistakes.length} heute fällig`;
    wPill.className = `pill-badge ${dueMistakes.length ? "pill-orange" : "pill-green"}`;
  }
  if (wText) {
    wText.textContent = activeMistakes.length === 0
      ? "Alles für heute gesichert!"
      : `${dueMistakes.length} heute fällig · ${inProgressMistakes.length} auf dem Weg.`;
  }
  if (wBtn) {
    wBtn.textContent = dueMistakes.length
      ? `3-Minuten-Rettung (${Math.min(dueMistakes.length, 5)}) ▶`
      : "Alles für heute gesichert!";
    wBtn.disabled = dueMistakes.length === 0;
    wBtn.style.opacity = dueMistakes.length === 0 ? "0.6" : "1";
  }
  if (wTopics) {
    const topGroups = groupMistakesByRoot(activeMistakes)
      .sort((a, b) =>
        b.items.reduce((sum, item) => sum + item.wrongCount, 0) -
          a.items.reduce((sum, item) => sum + item.wrongCount, 0) ||
        b.items.length - a.items.length
      )
      .slice(0, 3);
    wTopics.innerHTML = topGroups.map((group) => {
      const targetSubId = group.items.find((item) => item.subId && findSubtopicById(item.subId))?.subId;
      return `
        <div class="radar-topic-row">
          <div class="radar-topic-copy">
            <strong>${escapeHtml(group.label)}</strong>
            <span>${group.items.length} ${group.items.length === 1 ? "Aufgabe" : "Aufgaben"} · ${group.items.reduce((sum, item) => sum + item.wrongCount, 0)} Fehlversuche</span>
          </div>
          <div class="radar-topic-actions">
            ${targetSubId ? `<button type="button" class="radar-link-btn" onclick="openTheorySubtopic('${escapeHtml(targetSubId)}')" aria-label="Regel zu ${escapeHtml(group.label)} ansehen">📖 Regel</button>` : ""}
            <button type="button" class="radar-link-btn" onclick="startWeaknessDrill('${escapeHtml(group.rootKey)}', false)" aria-label="Übungsrunde zu ${escapeHtml(group.label)}">▶ Runde</button>
          </div>
        </div>
      `;
    }).join("");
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
let activeTrainingNavSection = "grammar";
let mobileMoreLastTrigger = null;

function syncTrainingNavigation() {
  document.querySelectorAll(".training-section-tab").forEach((tab) => {
    tab.textContent = tab.getAttribute("onclick")?.includes("'grammar'") ? "Grammatik" : "Wortschatz";
  });
  const activeSectionButton = document.querySelector(".training-section-tab.active");
  if (activeSectionButton) {
    activeTrainingNavSection = activeSectionButton.textContent.includes("Grammatik")
      ? "grammar"
      : "vocabulary";
  }
  document.querySelectorAll(".side-nav-item[data-tab='training']").forEach((btn) => {
    btn.classList.toggle("active", activeTab === "training" &&
      btn.dataset.trainingSection === activeTrainingNavSection);
  });
  document.querySelectorAll(".mobile-nav-item[data-tab='training']").forEach((btn) => {
    btn.classList.toggle("active", activeTab === "training");
  });
}

function switchTab(tabName, requestedTrainingSection = null, options = {}) {
  const nextTrainingSection = requestedTrainingSection === "grammar" ||
    requestedTrainingSection === "vocabulary"
    ? requestedTrainingSection
    : activeTrainingNavSection;
  if (activeTab === tabName && activeTab !== "training" && !options.fromHistory) return;
  if (activeTab === tabName && activeTab === "training" &&
      nextTrainingSection === activeTrainingNavSection &&
      !options.fromHistory) return;
  if (activeTab !== "team" && tabName === "team") {
    // The Team tab initializes itself lazily through TeamLeaderboard.render().
  } else if (activeTab === "team" && tabName !== "team") {
    window.TeamLeaderboard?.leaveTab?.();
  }
  if (tabName === "admin" && window.currentAuthProfile?.role !== "admin") {
    showToast("Dieser Bereich ist nur für Admins verfügbar.", "info");
    return;
  }
  if (tabName === "activity" &&
      !(window.currentAuthProfile?.role !== "student" &&
        typeof window.canViewProfile === "function" &&
        window.canViewProfile("daniel"))) {
    showToast("Dieser Bereich ist nicht für dieses Profil verfügbar.", "info");
    return;
  }
  if (!options.fromHistory) playUiSound("click");
  const mainView = options.fromHistory ? document.getElementById("main-view") : null;
  mainView?.classList.add("no-view-anim");
  setTrainingFocusMode(false);
  if (!document.getElementById("mobile-more-backdrop")?.classList.contains("hidden")) closeMobileMore(false);
  if (activeTab === "training" && tabName !== "training" &&
      window.VocabTrainers && typeof window.VocabTrainers.suspend === "function") {
    window.abortActiveVocabRound?.();
    window.VocabTrainers.suspend();
  }
  if (!options.fromHistory) stopGermanSpeech();
  if (tabName === "training" &&
      (requestedTrainingSection === "grammar" || requestedTrainingSection === "vocabulary")) {
    activeTrainingNavSection = requestedTrainingSection;
  }
  activeTab = tabName;
  document.querySelectorAll(".side-nav-item").forEach((btn) => {
    const section = btn.dataset.trainingSection;
    btn.classList.toggle("active", btn.dataset.tab === tabName &&
      (!section || section === activeTrainingNavSection));
  });
  document.querySelectorAll(".mobile-nav-item").forEach((btn) => {
    const moreTabs = ["wortschatz", "theorie", "kicoach", "statistik", "arena", "admin", "activity", "team"];
    btn.classList.toggle("active", btn.dataset.tab === "more" ? moreTabs.includes(tabName) : btn.dataset.tab === tabName);
  });
  if (tabName === "training" &&
      (requestedTrainingSection === "grammar" || requestedTrainingSection === "vocabulary") &&
      typeof window.setTrainingSection === "function") {
    updateShellStats();
    window.setTrainingSection(requestedTrainingSection);
  } else {
    if (!window.consumePendingCloudFullRender?.()) renderCurrentTab();
  }
  if (tabName === "lernpfad") {
    window.setTimeout(() => autoscrollLernpfadOnEntry(), 0);
  } else if (tabName === "training") {
    window.setTimeout(syncTrainingNavigation, 0);
  }
  resetAppScrollTop();
  if (!options.noHistory && !options.fromHistory) DeutschCoachHistory.recordTab();
  if (mainView) {
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => mainView.classList.remove("no-view-anim"));
    });
  }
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
    case "statistik":
      renderStatistics(container);
      break;
    case "profil":
      renderProfil(container);
      break;
    case "activity":
      if (window.currentAuthProfile?.role !== "student" &&
          typeof window.canViewProfile === "function" &&
          window.canViewProfile("daniel")) {
        window.ActivityTracker?.renderDanielsActivity?.(container);
      } else {
        container.innerHTML = `<div class="section-head-card"><div><h1 class="page-heading">Daniels Aktivität</h1><p class="page-sub">Zugriff verweigert</p></div></div><div class="empty-state activity-empty"><strong>Nicht verfügbar</strong><p>Dieses Profil darf Daniels Aktivität nicht ansehen.</p></div>`;
      }
      break;
    case "team":
      window.TeamLeaderboard?.render?.(container);
      break;
    case "admin":
      renderAdmin(container);
      break;
    case "arena":
      renderDinoArena(container);
      break;
    default:
      renderLernpfad(container);
  }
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

const LCS_DIFF_PUNCTUATION = new Set([",", ".", ";", ":", "!", "?", "„", "“", "\"", "(", ")", "-", "–", "—"]);

function isLcsWordChar(char) {
  return /^[\p{L}\p{N}_]$/u.test(String(char || ""));
}

function tokenizeLcsText(text) {
  const chars = Array.from(String(text || ""));
  const tokens = [];
  let index = 0;
  while (index < chars.length) {
    const char = chars[index];
    if (/^\s$/u.test(char)) {
      let whitespace = "";
      while (index < chars.length && /^\s$/u.test(chars[index])) {
        whitespace += chars[index];
        index += 1;
      }
      tokens.push({ text: whitespace, type: "space" });
      continue;
    }
    if (LCS_DIFF_PUNCTUATION.has(char) && char !== "-" && char !== "—" && char !== "–") {
      tokens.push({ text: char, type: "punct" });
      index += 1;
      continue;
    }
    if (char === "-" && !(index > 0 && index + 1 < chars.length && isLcsWordChar(chars[index - 1]) && isLcsWordChar(chars[index + 1]))) {
      tokens.push({ text: char, type: "punct" });
      index += 1;
      continue;
    }
    if (char === "–" || char === "—") {
      tokens.push({ text: char, type: "punct" });
      index += 1;
      continue;
    }
    if (isLcsWordChar(char)) {
      let word = "";
      while (index < chars.length) {
        if (isLcsWordChar(chars[index])) {
          word += chars[index];
          index += 1;
        } else if ((chars[index] === "'" || chars[index] === "’") && (word.length > 0) &&
          (index + 1 >= chars.length || isLcsWordChar(chars[index + 1]) || /^\s$/u.test(chars[index + 1]) || LCS_DIFF_PUNCTUATION.has(chars[index + 1]))) {
          word += chars[index];
          index += 1;
        } else if (chars[index] === "-" && index > 0 && index + 1 < chars.length &&
          isLcsWordChar(chars[index - 1]) && isLcsWordChar(chars[index + 1])) {
          word += chars[index];
          index += 1;
        } else {
          break;
        }
      }
      tokens.push({ text: word, type: "word" });
      continue;
    }
    if (char === "'" || char === "’") {
      if (index + 1 < chars.length && isLcsWordChar(chars[index + 1])) {
        let word = char;
        index += 1;
        while (index < chars.length && isLcsWordChar(chars[index])) {
          word += chars[index];
          index += 1;
        }
        tokens.push({ text: word, type: "word" });
      } else {
        tokens.push({ text: char, type: "punct" });
        index += 1;
      }
      continue;
    }
    let word = char;
    index += 1;
    while (index < chars.length && !/^\s$/u.test(chars[index]) && !LCS_DIFF_PUNCTUATION.has(chars[index])) {
      word += chars[index];
      index += 1;
    }
    tokens.push({ text: word, type: "word" });
  }
  return tokens;
}

function getNonWhitespaceLcsTokens(tokens) {
  return tokens.filter((token) => token.type !== "space");
}

function buildLcsPairs(a, b) {
  const dp = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
  for (let i = 1; i <= a.length; i += 1) {
    for (let j = 1; j <= b.length; j += 1) {
      const strictCaseMatch = a[i - 1].type === "word" && b[j - 1].type === "word" &&
        a[i - 1].text.toLowerCase() === b[j - 1].text.toLowerCase() &&
        a[i - 1].text !== b[j - 1].text &&
        a[i - 1].text.length === b[j - 1].text.length;
      dp[i][j] = a[i - 1].text === b[j - 1].text || strictCaseMatch
        ? dp[i - 1][j - 1] + 1
        : Math.max(dp[i - 1][j], dp[i][j - 1]);
    }
  }

  const pairs = [];
  let i = a.length;
  let j = b.length;
  while (i > 0 && j > 0) {
    const strictCaseMatch = a[i - 1].type === "word" && b[j - 1].type === "word" &&
      a[i - 1].text.toLowerCase() === b[j - 1].text.toLowerCase() &&
      a[i - 1].text !== b[j - 1].text &&
      a[i - 1].text.length === b[j - 1].text.length;
    if (a[i - 1].text === b[j - 1].text || strictCaseMatch) {
      pairs.push([i - 1, j - 1]);
      i -= 1;
      j -= 1;
    } else if (dp[i - 1][j] >= dp[i][j - 1]) {
      i -= 1;
    } else {
      j -= 1;
    }
  }
  pairs.reverse();
  return { pairs, matchCount: dp[a.length][b.length] };
}

function renderLcsCaseChange(wordA, wordB, side) {
  const charsA = Array.from(wordA);
  const charsB = Array.from(wordB);
  const chars = side === "bad" ? charsA : charsB;
  const other = side === "bad" ? charsB : charsA;
  const className = side === "bad" ? "diff-token diff-case diff-bad" : "diff-token diff-case diff-good";
  return `<span class="${className}">${chars.map((char, index) => {
    const differs = char.toLowerCase() !== String(other[index] || "").toLowerCase();
    return differs ? `<span class="diff-char-hit">${escapeHtml(char)}</span>` : escapeHtml(char);
  }).join("")}</span>`;
}

function renderLcsReplacementToken(token, counterpart, side) {
  if (token.type === "word" && counterpart && counterpart.type === "word") {
    if (token.text.toLowerCase() === counterpart.text.toLowerCase() &&
      token.text !== counterpart.text &&
      token.text.length === counterpart.text.length) {
      return renderLcsCaseChange(token.text, counterpart.text, side);
    }
  }
  const className = side === "bad"
    ? "diff-token diff-replace diff-bad"
    : "diff-token diff-replace diff-good";
  return `<span class="${className}">${escapeHtml(token.text)}</span>`;
}

function renderLcsDiffText(badText, goodText, side) {
  const badTokens = tokenizeLcsText(badText);
  const goodTokens = tokenizeLcsText(goodText);
  const badNoSpace = getNonWhitespaceLcsTokens(badTokens);
  const goodNoSpace = getNonWhitespaceLcsTokens(goodTokens);
  const { pairs, matchCount } = buildLcsPairs(badNoSpace, goodNoSpace);
  const denominator = Math.max(badNoSpace.length, goodNoSpace.length);
  const isSingleWordReplacement = badNoSpace.length === 1 && goodNoSpace.length === 1;
  if (denominator === 0 || (!isSingleWordReplacement && matchCount / denominator < 0.4)) {
    return escapeHtml(side === "bad" ? String(badText || "") : String(goodText || ""));
  }

  const badMarks = new Map();
  const goodMarks = new Map();
  const badInsertBefore = new Map();
  const badInsertAfter = new Map();
  let badCursor = 0;
  let goodCursor = 0;

  const processGap = (badEnd, goodEnd) => {
    const badGap = [];
    const goodGap = [];
    for (let i = badCursor; i < badEnd; i += 1) badGap.push(i);
    for (let i = goodCursor; i < goodEnd; i += 1) goodGap.push(i);
    const pairCount = Math.min(badGap.length, goodGap.length);

    for (let index = 0; index < pairCount; index += 1) {
      badMarks.set(badGap[index], { kind: "replace", counterpart: goodNoSpace[goodGap[index]] });
      goodMarks.set(goodGap[index], { kind: "replace", counterpart: badNoSpace[badGap[index]] });
    }
    for (let index = pairCount; index < badGap.length; index += 1) {
      badMarks.set(badGap[index], { kind: "extra" });
    }
    for (let index = pairCount; index < goodGap.length; index += 1) {
      goodMarks.set(goodGap[index], { kind: "insert" });
      if (badCursor > 0) {
        const afterIndex = badCursor - 1;
        badInsertAfter.set(afterIndex, (badInsertAfter.get(afterIndex) || 0) + 1);
      } else {
        badInsertBefore.set(0, (badInsertBefore.get(0) || 0) + 1);
      }
    }
  };

  pairs.forEach(([badIndex, goodIndex]) => {
    processGap(badIndex, goodIndex);
    if (badNoSpace[badIndex].text !== goodNoSpace[goodIndex].text &&
      badNoSpace[badIndex].type === "word" &&
      goodNoSpace[goodIndex].type === "word" &&
      badNoSpace[badIndex].text.toLowerCase() === goodNoSpace[goodIndex].text.toLowerCase() &&
      badNoSpace[badIndex].text.length === goodNoSpace[goodIndex].text.length) {
      badMarks.set(badIndex, { kind: "replace", counterpart: goodNoSpace[goodIndex] });
      goodMarks.set(goodIndex, { kind: "replace", counterpart: badNoSpace[badIndex] });
    }
    badCursor = badIndex + 1;
    goodCursor = goodIndex + 1;
  });
  processGap(badNoSpace.length, goodNoSpace.length);

  const sourceTokens = side === "bad" ? badTokens : goodTokens;
  const sourceNoSpace = side === "bad" ? badNoSpace : goodNoSpace;
  const marks = side === "bad" ? badMarks : goodMarks;
  let nonSpaceIndex = 0;
  let html = "";

  if (side === "bad" && (badInsertBefore.get(0) || 0) > 0) {
    for (let i = 0; i < badInsertBefore.get(0); i += 1) {
      html += `<span class="diff-token diff-missing diff-bad" aria-hidden="true">∅</span>`;
    }
  }

  for (let tokenIndex = 0; tokenIndex < sourceTokens.length; tokenIndex += 1) {
    const token = sourceTokens[tokenIndex];
    if (token.type === "space") {
      html += `<span class="diff-space">${escapeHtml(token.text)}</span>`;
      continue;
    }

    const mark = marks.get(nonSpaceIndex);
    const nextToken = sourceTokens[tokenIndex + 1];
    if (token.type === "word" && nextToken && nextToken.type === "punct") {
      const nextMark = marks.get(nonSpaceIndex + 1);
      let leftHtml;
      let rightHtml = escapeHtml(nextToken.text);
      if (mark?.kind === "replace") leftHtml = renderLcsReplacementToken(token, mark.counterpart, side);
      else if (mark?.kind === "extra") leftHtml = `<span class="diff-token diff-extra diff-bad" aria-hidden="true">${escapeHtml(token.text)}</span>`;
      else leftHtml = escapeHtml(token.text);

      if (side === "bad" && nextMark?.kind === "extra") {
        rightHtml = `<span class="diff-token diff-extra diff-bad" aria-hidden="true">${escapeHtml(nextToken.text)}</span>`;
      } else if (side === "bad" && nextMark?.kind === "replace") {
        rightHtml = renderLcsReplacementToken(nextToken, nextMark.counterpart, "bad");
      } else if (side === "good" && nextMark?.kind === "replace") {
        rightHtml = renderLcsReplacementToken(nextToken, nextMark.counterpart, "good");
      } else if (side === "good" && nextMark?.kind === "insert") {
        rightHtml = `<span class="diff-token diff-insert diff-good">${escapeHtml(nextToken.text)}</span>`;
      }

      const isLong = Array.from(token.text).length >= 28;
      if (side === "bad" && (badInsertAfter.get(nonSpaceIndex) || 0) > 0) {
        let missingHtml = "";
        for (let i = 0; i < badInsertAfter.get(nonSpaceIndex); i += 1) {
          missingHtml += `<span class="diff-token diff-missing diff-bad" aria-hidden="true">∅</span>`;
        }
        html += `<span class="diff-nowrap diff-with-punctuation${isLong ? " diff-wrap-long" : ""}">${leftHtml}${rightHtml}${missingHtml}</span>`;
      } else {
        html += `<span class="diff-nowrap diff-with-punctuation${isLong ? " diff-wrap-long" : ""}">${leftHtml}${rightHtml}</span>`;
      }
      nonSpaceIndex += 2;
      tokenIndex += 1;
      continue;
    }

    let currentHtml;
    if (mark?.kind === "replace") {
      currentHtml = renderLcsReplacementToken(token, mark.counterpart, side);
    } else if (mark?.kind === "extra" && side === "bad") {
      currentHtml = `<span class="diff-token diff-extra diff-bad" aria-hidden="true">${escapeHtml(token.text)}</span>`;
    } else if (mark?.kind === "insert" && side === "good") {
      currentHtml = `<span class="diff-token diff-insert diff-good">${escapeHtml(token.text)}</span>`;
    } else {
      currentHtml = escapeHtml(token.text);
    }
    if (side === "bad" && (badInsertAfter.get(nonSpaceIndex) || 0) > 0) {
      let missingHtml = "";
      for (let i = 0; i < badInsertAfter.get(nonSpaceIndex); i += 1) {
        missingHtml += `<span class="diff-token diff-missing diff-bad" aria-hidden="true">∅</span>`;
      }
      const isLong = Array.from(token.text).length >= 28;
      html += `<span class="diff-nowrap${isLong ? " diff-wrap-long" : ""}">${currentHtml}${missingHtml}</span>`;
    } else {
      html += currentHtml;
    }
    nonSpaceIndex += 1;
  }

  return html;
}

function renderLcsDiffBlock(badText, goodText, side) {
  const bad = String(badText || "");
  const good = String(goodText || "");
  const label = side === "bad" ? "Gelbe Karte" : "Richtig";
  const source = side === "bad" ? bad : good;
  return `<span class="diff-text diff-text-${side}" aria-label="${escapeHtml(label + ": " + source)}">${renderLcsDiffText(bad, good, side)}</span>`;
}

function getSubtopicTheoryData(sub, mod) {
  const t = sub.theory || {};
  const rule = t.rule || sub.rule || mod?.theorySummary || sub.focus || "";
  const merksatz = t.merksatz || sub.merksatz || "";
  const probe = t.probe || t.practice || t.trial || sub.probe || sub.practice || sub.trial || "";
  const signalWords = t.signalWords || t.signals || sub.signalWords || sub.signals || [];
  const typicalTrap = t.typicalTrap || t.trap || sub.typicalTrap || sub.trap || "";
  let examples = [];
  if (Array.isArray(t.examples) && t.examples.length > 0) {
    examples = t.examples;
  } else if (Array.isArray(sub.examples) && sub.examples.length > 0) {
    examples = sub.examples;
  } else if (sub.example) {
    examples = [{ ok: sub.example }];
  }
  return {
    rule,
    merksatz,
    examples,
    probe: String(probe || ""),
    signalWords: Array.isArray(signalWords) ? signalWords.map((item) => String(item)).filter(Boolean) : String(signalWords).split(/[;,|]/).map((item) => item.trim()).filter(Boolean),
    typicalTrap: String(typicalTrap || ""),
    tables: Array.isArray(t.tables) ? t.tables : []
  };
}

function renderTheoryTables(tables) {
  if (!Array.isArray(tables) || !tables.length) return "";
  return `<section class="theory-tables">
    ${tables.map((table) => {
      const headers = Array.isArray(table?.headers) ? table.headers : [];
      const rows = Array.isArray(table?.rows) ? table.rows : [];
      if (!headers.length || !rows.length) return "";
      return `<article class="theory-table-card">
        ${table.title ? `<h3>${escapeHtml(table.title)}</h3>` : ""}
        <div class="theory-table-scroll">
          <table><thead><tr>${headers.map((header) => `<th>${escapeHtml(header)}</th>`).join("")}</tr></thead>
          <tbody>${rows.map((row) => `<tr>${(Array.isArray(row) ? row : []).map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table>
        </div>
      </article>`;
    }).join("")}
  </section>`;
}

function hasPartnerseiteContent(partnerseite) {
  return Boolean(partnerseite?.prompt || partnerseite?.prompts?.length || partnerseite?.redemittel?.length);
}

function renderPartnerseiteContent(partnerseite) {
  if (!hasPartnerseiteContent(partnerseite)) return "";
  return `<section class="b2c1-partner-content">
    <h3>Partnerseite ${escapeHtml(partnerseite.number || "")}</h3>
    ${partnerseite.prompt ? `<p>${escapeHtml(partnerseite.prompt)}</p>` : ""}
    ${Array.isArray(partnerseite.prompts) && partnerseite.prompts.length ? `<ul>${partnerseite.prompts.map((prompt) => `<li>${escapeHtml(prompt)}</li>`).join("")}</ul>` : ""}
    ${Array.isArray(partnerseite.redemittel) && partnerseite.redemittel.length ? `<div>${partnerseite.redemittel.map((item) => `<span class="pill-badge pill-blue">${escapeHtml(item)}</span>`).join("")}</div>` : ""}
  </section>`;
}

function getTheoryTheme(mod) {
  return window.DeutschCoachVisuals?.getGrammarModule(mod.id)?.domain || "syntax";
}

function anhangMatchesTheorySearch(entry, terms) {
  if (!terms.length) return true;
  const searchable = [
    entry.title,
    entry.intro,
    ...(Array.isArray(entry.notes) ? entry.notes : [entry.notes]),
    ...(Array.isArray(entry.items) ? entry.items.map((item) => typeof item === "string" ? item : item.text || item.term || "") : []),
    ...(Array.isArray(entry.tables) ? entry.tables.flatMap((table) => [
      table.title,
      ...(Array.isArray(table.headers) ? table.headers : []),
      ...(Array.isArray(table.rows) ? table.rows.flatMap((row) => Array.isArray(row) ? row : []) : [])
    ]) : [])
  ].join(" ").toLocaleLowerCase("de-DE");
  return terms.every((term) => searchable.includes(term));
}

function getAnhangStats(entry) {
  const tables = Array.isArray(entry?.tables) ? entry.tables : [];
  return {
    tableCount: tables.filter((table) => Array.isArray(table?.headers) && Array.isArray(table?.rows) && table.headers.length).length,
    rowCount: tables.reduce((sum, table) => sum + (Array.isArray(table?.rows) ? table.rows.length : 0), 0)
  };
}

function renderTheoryRule(rule) {
  const source = String(rule || "");
  const parts = source.split(/(\s*(?:→|=|\+|\/|vs\.?)\s*)/giu);
  const hasOperators = parts.some((part) => /^(?:→|=|\+|\/|vs\.?)$/iu.test(part.trim()));
  if (!hasOperators) return `<div class="theory-formula-copy">${formatGrammarText(source)}</div>`;
  return `<div class="theory-formula" aria-label="Formel: ${escapeHtml(source)}">${parts.filter(Boolean).map((part) => {
    const operator = part.trim();
    return /^(?:→|=|\+|\/|vs\.?)$/iu.test(operator)
      ? `<span class="theory-formula-operator">${escapeHtml(operator)}</span>`
      : `<span class="theory-formula-chip">${formatGrammarText(part.trim())}</span>`;
  }).join("")}</div>`;
}

function coachSvgIcon(index, kind = "module") {
  const paths = [
    '<path d="M7 5.5h8l4 4V20H7z"/><path d="M15 5.5v4h4M10 13h6M10 16h6"/>',
    '<path d="M6 19l2.2-5.5L17 4.7l3.3 3.3-8.8 8.8L6 19z"/><path d="M14.5 7.2l3.3 3.3"/>',
    '<circle cx="12" cy="12" r="8"/><path d="M8.5 12l2.2 2.2 4.8-5"/>',
    '<path d="M6 7h12M6 12h12M6 17h8"/><circle cx="19" cy="17" r="2"/>',
    '<path d="M12 4v16M6 9h12M7.5 6.5l9 11M16.5 6.5l-9 11"/>',
    '<path d="M6 6h12v12H6z"/><path d="M9 10h6M9 14h4"/>',
    '<path d="M12 3.5l2.5 5.2 5.8.8-4.2 4.1 1 5.8-5.1-2.7-5.1 2.7 1-5.8-4.2-4.1 5.8-.8z"/>',
    '<path d="M4 5h16v12H9l-5 4z"/><path d="M8 9h8M8 13h5"/>',
    '<path d="M4 6c3-1.5 5.7-1 8 1.2C14.3 5 17 4.5 20 6v13c-3-1.5-5.7-1-8 1.2C9.7 18 7 17.5 4 19z"/><path d="M12 7v13"/>',
    '<circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 2"/>',
    '<circle cx="6" cy="6" r="2"/><circle cx="18" cy="6" r="2"/><circle cx="12" cy="18" r="2"/><path d="M8 7l3 9M16 7l-3 9M8 6h8"/>',
    '<path d="M5 5h6v6H5zM13 5h6v6h-6zM9 13h6v6H9z"/><path d="M8 8h.1M16 8h.1M12 16h.1"/>',
    '<path d="M4 18l5-6 3 3 7-9"/><path d="M15 6h4v4"/>'
  ];
  const icon = paths[Math.abs(index) % paths.length];
  const color = kind === "hero" || kind === "stage" ? "#ffffff" : `hsl(${(Math.abs(index) * 37 + 195) % 360} 72% 46%)`;
  const colorStyle = kind === "hub" || kind === "studio" ? "" : ` style="color:${color}"`;
  return `<svg class="coach-svg-icon coach-svg-icon-${kind}"${colorStyle} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icon}</svg>`;
}

// --------------------------------------------------------------------------
// TAB 1: Saison-Spielplan / interaktiver Lernpfad
// --------------------------------------------------------------------------
let lernpfadObserver = null;
let lernpfadStageObserver = null;
let lernpfadLastTrigger = null;
let lernpfadRenderNonce = 0;
let lernpfadResizeTimer = null;

function getLernpfadModel(viewportWidth = window.innerWidth || 1440) {
  const modules = getModulesByGrade(activePathGrade);
  const completedCounts = {};
  const targetRounds = {};
  const plannedSubIds = [];
  modules.forEach((mod) => mod.subtopics.forEach((sub) => {
    completedCounts[sub.id] = getSubtopicTrainingCount(sub.id);
    targetRounds[sub.id] = getSubtopicTargetRounds(sub);
    if (isSubtopicPlanned(sub)) plannedSubIds.push(sub.id);
  }));
  const dueSubIds = getActiveMistakes()
    .filter((mistake) => mistake.nextReviewAt <= getTodayStr())
    .map((mistake) => mistake.subId)
    .filter(Boolean);
  return LernpfadMap.buildPathModel(modules, {
    grade: activePathGrade,
    trainingsPerSubtopic: TRAININGS_PER_SUBTOPIC,
    targetRounds,
    plannedSubIds,
    viewportWidth,
    completedCounts,
    claimedPathChests: appState.claimedPathChests,
    dueSubIds
  });
}

function renderLernpfad(container) {
  if (!window.LernpfadMap) {
    container.innerHTML = `<div class="empty-state">Der Lernpfad kann nicht geladen werden.</div>`;
    return;
  }
  if (lernpfadObserver) lernpfadObserver.disconnect();
  lernpfadRenderNonce += 1;
  const model = getLernpfadModel();
  const nextStep = model.activeLesson;
  const dueCount = getActiveMistakes().filter((mistake) => mistake.nextReviewAt <= getTodayStr()).length;
  container.innerHTML = `
    <div class="path-page lp-page" data-lp-render="${lernpfadRenderNonce}">
      <header class="lp-page-header">
        <div>
          <span class="lp-page-kicker">Dein Saison-Spielplan</span>
          <h1 class="page-heading">Lernpfad · ${model.gradeLabel}</h1>
        </div>
        <div class="grade-switch-row compact" aria-label="Klassenstufe wählen">
          <button type="button" class="grade-pill ${activePathGrade === "kl7" ? "active" : ""}" onclick="setPathGrade('kl7')">Klasse 7</button>
          <button type="button" class="grade-pill ${activePathGrade === "kl6" ? "active" : ""}" onclick="setPathGrade('kl6')">Klasse 6</button>
          <button type="button" class="grade-pill ${activePathGrade === "b2c1" ? "active" : ""}" onclick="setPathGrade('b2c1')">B2/C1</button>
        </div>
      </header>
      <div class="lp-quick-start">
        ${dueCount ? `<button type="button" class="lp-rescue" onclick="startWeaknessDrill(null, true)">
          <span class="lp-rescue-icon" aria-hidden="true">!</span><span><strong>3-Minuten-Rettung (${Math.min(dueCount, 5)})</strong><small>Heute fällige Fehler im Schnell-Check</small></span><b>▶</b>
        </button>` : ""}
        ${activePathGrade === "b2c1" && !modulesHaveReadySubtopics(getModulesByGrade(activePathGrade)) ? `<section class="lp-today is-complete"><span>📚</span><div><strong>B2/C1 · Inhalte in Vorbereitung</strong><small>Die Kapitel werden nach und nach freigeschaltet.</small></div></section>` : nextStep ? `<section class="lp-today">
          <span class="lp-today-label">⚽ HEUTE DRAN</span>
          <div><small>${escapeHtml(model.activeStage.title)} · Schritt ${nextStep.step}</small><strong>${escapeHtml(nextStep.title)}</strong><span>${escapeHtml(nextStep.subtitle || "Dein nächster Schritt wartet.")} · Runde ${getNextRecommendedRound(nextStep.id)}</span></div>
          <button type="button" class="duo-btn btn-green" onclick="startExerciseSession('${escapeHtml(nextStep.id)}', ${getNextRecommendedRound(nextStep.id)})">Jetzt üben ▶</button>
        </section>` : `<section class="lp-today is-complete"><span>🏆</span><div><strong>Saison geschafft!</strong><small>Alle Etappen in ${model.gradeLabel} sind gemeistert.</small></div></section>`}
      </div>
      ${LernpfadMap.renderMap(model)}
      <div class="lp-floating-controls">
        <button type="button" class="lp-top-button" onclick="scrollLernpfadTop()" aria-label="Nach oben">↑</button>
        <button type="button" class="lp-current-button hidden" id="lp-current-button" onclick="scrollToCurrentLernpfadStep()" aria-label="Zum aktuellen Schritt"><span class="lp-current-long">Zum aktuellen Schritt</span><span class="lp-current-short">Aktuell</span></button>
      </div>
    </div>
  `;
  positionLernpfadDinos();
  observeLernpfadStages();
  observeCurrentLernpfadStep();
}

function positionLernpfadDinos() {
  const track = document.querySelector(".lp-stage.is-active .lp-track") || document.querySelector(".lp-track:has(.lp-node-active)");
  if (!track) return;
  const activeNode = track.querySelector(".lp-node-active");
  const dino = track.querySelector(".lp-dino.is-active");
  if (!activeNode || !dino) return;
  const trackRect = track.getBoundingClientRect();
  const nodeRect = activeNode.getBoundingClientRect();
  dino.style.top = `${Math.max(76, Math.round(nodeRect.top - trackRect.top - 54))}px`;
  dino.classList.toggle("lp-dino-left", activeNode.closest(".lp-node-row")?.getBoundingClientRect().left < trackRect.left + trackRect.width / 2);
  dino.classList.toggle("lp-dino-right", !dino.classList.contains("lp-dino-left"));
}

function observeLernpfadStages() {
  if (!("IntersectionObserver" in window)) return;
  lernpfadStageObserver?.disconnect();
  lernpfadStageObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => entry.target.classList.toggle("lp-stage--inview", entry.isIntersecting));
  }, { threshold: 0.02 });
  document.querySelectorAll(".lp-stage").forEach((stage) => lernpfadStageObserver.observe(stage));
}

function autoscrollLernpfadOnEntry() {
  if (activeTab !== "lernpfad") return;
  const dueCount = getActiveMistakes().filter((mistake) => mistake.nextReviewAt <= getTodayStr()).length;
  if (dueCount) {
    window.scrollTo({ top: 0, behavior: "auto" });
    return;
  }
  const activeStage = document.querySelector(".lp-stage:has(.lp-node-active)");
  if (activeStage) {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    activeStage.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  } else {
    window.scrollTo({ top: 0, behavior: "auto" });
  }
}

function observeCurrentLernpfadStep() {
  const node = document.querySelector(".lp-node-active");
  const currentButton = document.getElementById("lp-current-button");
  if (!node || !currentButton || !("IntersectionObserver" in window)) return;
  if (lernpfadObserver) lernpfadObserver.disconnect();
  lernpfadObserver = new IntersectionObserver((entries) => {
    const entry = entries[0];
    currentButton.classList.toggle("hidden", entry.isIntersecting);
  }, { rootMargin: "-90px 0px -90px 0px", threshold: 0.2 });
  lernpfadObserver.observe(node);
}

function openLernpfadLayer(content, trigger) {
  closeMobileMore(false);
  const layer = document.getElementById("lp-layer");
  if (!layer) return;
  lernpfadLastTrigger = trigger || document.activeElement;
  layer.innerHTML = content;
  layer.classList.remove("hidden");
  document.body.classList.add("lp-layer-open");
  const focusTarget = layer.querySelector(".lp-layer-close, button");
  if (focusTarget) focusTarget.focus({ preventScroll: true });
  DeutschCoachHistory.openOverlay("lernpfad");
}

function closeLernpfadLayer(restoreFocus = true, options = {}) {
  const layer = document.getElementById("lp-layer");
  if (!layer || layer.classList.contains("hidden")) return;
  const close = () => {
    layer.classList.add("hidden");
    layer.innerHTML = "";
    document.body.classList.remove("lp-layer-open");
    if (restoreFocus && lernpfadLastTrigger && document.contains(lernpfadLastTrigger)) lernpfadLastTrigger.focus({ preventScroll: true });
    lernpfadLastTrigger = null;
  };
  if (options.fromHistory) close();
  else DeutschCoachHistory.closeOverlay("lernpfad", close);
}

function closeLernpfadLayerFromBackdrop(event) {
  if (event.target === event.currentTarget) closeLernpfadLayer();
}

function openLernpfadNode(event, subId) {
  event?.stopPropagation();
  const found = findSubtopicById(subId);
  if (!found) return;
  const model = getLernpfadModel();
  const lesson = model.lessons.find((item) => item.id === subId);
  if (!lesson) return;
  if (isSubtopicPlanned(found.sub)) {
    showToast("Dieses Kapitel ist noch in Vorbereitung.", "info");
    return;
  }
  const due = lesson.due ? getSubtopicMistakes(subId).filter((mistake) => mistake.nextReviewAt <= getTodayStr()) : [];
  const status = lesson.mastered ? "Gemeistert" : lesson.active ? "Anstoß" : lesson.completedCount > 0 ? "In Arbeit" : "Nicht begonnen";
  const targetRounds = getSubtopicTargetRounds(found.sub);
  openLernpfadLayer(`<article class="lp-node-popover" role="dialog" aria-modal="true" aria-labelledby="lp-node-title">
    <button type="button" class="lp-layer-close" onclick="closeLernpfadLayer()" aria-label="Schließen">✕</button>
    <span class="lp-layer-kicker">Etappe ${lesson.moduleIndex + 1} · Schritt ${lesson.step}</span>
    <h2 id="lp-node-title">${escapeHtml(found.sub.title)}</h2>
    <p>${escapeHtml(found.sub.subtitle || found.sub.focus || found.sub.example || "Trainiere dieses Thema im Matchplan.")}</p>
    <div class="lp-node-status"><b>${status}</b><span>Runde ${getNextRecommendedRound(subId)}/${targetRounds} · ${lesson.completedCount}/${targetRounds} gemeistert</span>${due.length ? `<span class="is-due">${due.length} Fehler heute fällig</span>` : ""}</div>
    <div class="lp-node-actions">
      <button type="button" class="duo-btn btn-green" onclick="closeLernpfadLayer(false);startExerciseSession('${escapeHtml(subId)}', ${getNextRecommendedRound(subId)})">${lesson.mastered ? "Wiederholen" : "Jetzt üben"} ▶</button>
      <button type="button" class="duo-btn btn-blue" onclick="closeLernpfadLayer(false);openTheorySubtopic('${escapeHtml(subId)}')">Regeln</button>
      ${due.length ? `<button type="button" class="duo-btn btn-coral-soft" onclick="closeLernpfadLayer(false);startWeaknessDrill('subtopic:${escapeHtml(subId)}', false)">Fehler üben</button>` : ""}
    </div>
  </article>`, event?.currentTarget);
}

function openLernpfadOverview() {
  const model = getLernpfadModel();
  openLernpfadLayer(LernpfadMap.renderOverview(model), document.activeElement);
}

function jumpToLernpfadStage(moduleId) {
  closeLernpfadLayer(false);
  focusPathStage(moduleId);
}

function openLernpfadRules(moduleId, subId = null) {
  if (subId) {
    openTheorySubtopic(subId);
    return;
  }
  openTheoryModule(moduleId);
}

function showLernpfadStageStats(moduleId) {
  const model = getLernpfadModel();
  const stage = model.stages.find((item) => item.id === moduleId);
  if (!stage) return;
  const doneRounds = stage.lessons.reduce((sum, lesson) => sum + lesson.completedCount, 0);
  const sourceModule = getModulesByGrade(activePathGrade).find((mod) => mod.id === moduleId);
  const maxRounds = getModuleMaxTrainings(sourceModule);
  openLernpfadLayer(`<article class="lp-node-popover lp-stage-stats-popover" role="dialog" aria-modal="true" aria-labelledby="lp-stage-stats-title">
    <button type="button" class="lp-layer-close" onclick="closeLernpfadLayer()" aria-label="Schließen">✕</button>
    <span class="lp-layer-kicker">Etappe ${stage.number}</span>
    <h2 id="lp-stage-stats-title">${stage.complete ? "Etappe geschafft!" : escapeHtml(stage.title)}</h2>
    <p>${stage.masteredCount}/${stage.totalCount} Schritte gemeistert · ${doneRounds}/${maxRounds} Trainings</p>
    <div class="lp-stage-stat-grid"><span><b>${Math.round((doneRounds / Math.max(1, maxRounds)) * 100)}%</b>Etappenfortschritt</span><span><b>${stage.hasDueMistakes ? "fällig" : "klar"}</b>Schwachstellen</span></div>
    <button type="button" class="duo-btn btn-blue" onclick="closeLernpfadLayer()">Weiter</button>
  </article>`, document.activeElement);
}

function claimLernpfadChest(event, moduleId) {
  const model = getLernpfadModel();
  const stage = model.stages.find((item) => item.id === moduleId);
  if (!stage || !stage.complete || stage.chestClaimed) return;
  appState.claimedPathChests = [...new Set([...(Array.isArray(appState.claimedPathChests) ? appState.claimedPathChests : []), stage.chestId])];
  saveState(true);
  window.awardXP(15, false, { countsForDailyGoal: false, skipAchievementCheck: true });
  checkAchievements();
  const chest = event?.currentTarget;
  if (!chest) return;
  chest.classList.remove("is-ready", "is-locked");
  chest.classList.add("is-claimed", "is-celebrating");
  chest.querySelector(".lp-chest-label").textContent = "Etappen-Bonus erhalten";
  const badge = document.createElement("span");
  badge.className = "lp-xp-burst";
  badge.textContent = "+15 XP";
  chest.appendChild(badge);
  for (let index = 0; index < 8; index += 1) {
    const particle = document.createElement("i");
    particle.className = "lp-xp-particle";
    particle.style.setProperty("--particle-index", index);
    particle.addEventListener("animationend", () => particle.remove(), { once: true });
    chest.appendChild(particle);
  }
  badge.addEventListener("animationend", () => badge.remove(), { once: true });
  showToast("Etappe geschafft! +15 XP", "success");
  playUiSound("complete");
}

function scrollLernpfadTop() {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
}

function scrollToCurrentLernpfadStep() {
  const node = document.querySelector(".lp-node-active");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  node?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
}

function getSelectedRound(subId) {
  const sel = document.getElementById(`round-select-${subId}`);
  if (sel && sel.value) return Number(sel.value);
  return getNextRecommendedRound(subId);
}

function setPathGrade(gradeKey) {
  playUiSound("click");
  setActiveTrackGrade(gradeKey);
  renderLernpfad(document.getElementById("main-view"));
  window.scrollTo({ top: 0, behavior: "auto" });
}

function modulesHaveReadySubtopics(modules) {
  return (Array.isArray(modules) ? modules : []).some((mod) =>
    (mod.subtopics || []).some((sub) => !isSubtopicPlanned(sub))
  );
}

function focusPathStage(moduleId) {
  const stage = document.getElementById(`path-stage-${moduleId}`);
  if (stage) {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    stage.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  }
}

// --------------------------------------------------------------------------
// TAB 2: Inhalt (vollständiger Katalog mit Statusfiltern)
// --------------------------------------------------------------------------
function getSubtopicMistakes(subId) {
  return getActiveMistakes().filter((mistake) => mistake.subId === subId);
}

function getInhaltStatusCount(modules, status) {
  return modules.reduce((sum, mod) => sum + mod.subtopics.filter((sub) => {
    if (activeInhaltGrade === "b2c1" && activeInhaltCefr !== "all" && sub.cefr !== activeInhaltCefr) return false;
    if (status === "all") return true;
    if (isSubtopicPlanned(sub)) return false;
    const practiced = getSubtopicTrainingCount(sub.id) > 0;
    const hasMistakes = getSubtopicMistakes(sub.id).length > 0;
    if (status === "open") return !practiced;
    if (status === "mistakes") return hasMistakes;
    if (status === "practiced") return practiced;
    return true;
  }).length, 0);
}

function setInhaltStatus(status) {
  activeInhaltStatus = ["all", "open", "mistakes", "practiced"].includes(status) ? status : "all";
  renderCurrentTab();
}

function renderInhalt(container) {
  const modules = getModulesByGrade(activeInhaltGrade);
  const topicCount = modules.reduce((sum, mod) => sum + mod.subtopics.length, 0);
  const track = getTrackMeta(activeInhaltGrade);
  const statusOptions = [
    { id: "all", label: "Alle" },
    { id: "open", label: "Offen" },
    { id: "mistakes", label: "Mit Fehlern" },
    { id: "practiced", label: "Geübt" }
  ];
  const filteredModules = modules.map((mod) => ({
    ...mod,
    subtopics: mod.subtopics.filter((sub) => {
      if (activeInhaltGrade === "b2c1" && activeInhaltCefr !== "all" && sub.cefr !== activeInhaltCefr) return false;
      const practiced = getSubtopicTrainingCount(sub.id) > 0;
      const hasMistakes = getSubtopicMistakes(sub.id).length > 0;
      if (activeInhaltStatus === "open") return !isSubtopicPlanned(sub) && !practiced;
      if (activeInhaltStatus === "mistakes") return hasMistakes;
      if (activeInhaltStatus === "practiced") return practiced;
      return true;
    })
  })).filter((mod) => mod.subtopics.length);

  const html = `
    <div class="section-head-card inhalt-hero">
      <div>
        <h1 class="page-heading">Inhalt · ${escapeHtml(track.label)}</h1>
        <p class="page-sub">${modules.length} Module · ${topicCount} Unterthemen${activeInhaltGrade === "b2c1" ? ` · ${modules.flatMap((mod) => mod.subtopics).filter((sub) => !isSubtopicPlanned(sub)).length} bereit` : ""}.</p>
      </div>
      <svg class="inhalt-hero-emblem" viewBox="0 0 96 96" aria-hidden="true">
        <defs><linearGradient id="inhalt-book-gradient" x1="12" y1="10" x2="84" y2="86" gradientUnits="userSpaceOnUse"><stop stop-color="#2dd4bf"/><stop offset=".55" stop-color="#38bdf8"/><stop offset="1" stop-color="#fbbf24"/></linearGradient></defs>
        <circle cx="48" cy="48" r="39" fill="rgba(15,118,110,.28)" stroke="#fde68a" stroke-width="2"/>
        <path d="M20 28c10-5 20-3 28 4v42c-8-7-18-9-28-4Z" fill="#164e63" stroke="url(#inhalt-book-gradient)" stroke-width="3" stroke-linejoin="round"/>
        <path d="M76 28c-10-5-20-3-28 4v42c8-7 18-9 28-4Z" fill="#0f766e" stroke="#a7f3d0" stroke-width="3" stroke-linejoin="round"/>
        <path d="M48 32v42" stroke="#fef3c7" stroke-width="2"/>
      </svg>
      <div class="grade-switch-row compact inhalt-grade-switch">
        <button type="button" class="grade-pill ${activeInhaltGrade === "kl7" ? "active" : ""}" onclick="setInhaltGrade('kl7')">Klasse 7</button>
        <button type="button" class="grade-pill ${activeInhaltGrade === "kl6" ? "active" : ""}" onclick="setInhaltGrade('kl6')">Klasse 6</button>
        <button type="button" class="grade-pill ${activeInhaltGrade === "b2c1" ? "active" : ""}" onclick="setInhaltGrade('b2c1')">B2/C1</button>
      </div>
    </div>

    ${activeInhaltGrade === "b2c1" ? `<div class="inhalt-filter-row inhalt-cefr-row" aria-label="Sprachniveau filtern">
      ${["all", "B2", "C1", "B2/C1"].map((cefr) => `<button type="button" class="inhalt-filter-chip cefr-filter-${cefr === "all" ? "all" : cefr.toLowerCase().replace("/", "-")} ${activeInhaltCefr === cefr ? "is-active" : ""}" onclick="activeInhaltCefr='${cefr}';renderCurrentTab()">${cefr === "all" ? "Alle" : cefr}</button>`).join("")}
    </div>` : ""}

    <div class="inhalt-filter-row inhalt-status-row" aria-label="Unterthemen filtern">
      ${statusOptions.map((option) => `
        <button type="button" class="inhalt-filter-chip status-filter-${option.id} ${activeInhaltStatus === option.id ? "is-active" : ""}" onclick="setInhaltStatus('${option.id}')">
          ${option.label}<span>${getInhaltStatusCount(modules, option.id)}</span>
        </button>
      `).join("")}
    </div>

    <div class="curriculum-grid">
      ${filteredModules.map((mod) => {
        const idx = modules.findIndex((item) => item.id === mod.id);
        const completeModule = modules[idx];
        const modDone = getModuleCompletedTrainings(completeModule);
        const modMax = getModuleMaxTrainings(completeModule);
        const cup = isModuleMastered(completeModule);
        return `
          <article class="curriculum-card">
            <div class="curr-card-top">
              <span class="module-pill">Modul ${String(idx + 1).padStart(2, "0")}</span>
              <span class="pill-badge tabular-nums ${cup ? "pill-green" : "pill-blue"}">${modDone}/${modMax} ${cup ? "🏆" : ""}</span>
            </div>
            <div class="module-card-progress" aria-label="${modDone}/${modMax} abgeschlossen"><i style="width:${modMax ? Math.round((modDone / modMax) * 100) : 0}%"></i></div>
            <h3 class="curr-card-title">${escapeHtml(mod.title)}</h3>
            <p class="curr-card-desc">${escapeHtml(mod.goal)}</p>
            <ul class="curr-sub-list">
              ${mod.subtopics.map((s) => {
                const c = getSubtopicTrainingCount(s.id);
                const targetRounds = getSubtopicTargetRounds(s);
                const pct = Math.min(100, Math.round((c / targetRounds) * 100));
                const rec = getNextRecommendedRound(s.id);
                const planned = isSubtopicPlanned(s);
                const mistakes = getSubtopicMistakes(s.id);
                const rootKey = mistakes[0] && mistakes[0].rootKey;
                return `
                  <li class="curr-sub-row catalog-subtopic-row ${planned ? "is-planned" : ""}">
                    <div class="curr-sub-top">
                      <div class="curr-sub-name">
                        ${activeInhaltGrade === "b2c1" ? `<small class="curr-chapter-label">Kap. ${escapeHtml(String(s.chapterNumber))}</small>` : ""}
                        <span class="curr-sub-title">${escapeHtml(s.title)}</span>
                      </div>
                      ${activeInhaltGrade === "b2c1" ? `<div class="curr-sub-meta" aria-label="Status und Sprachniveau">
                        <span class="pill-badge pill-blue">${escapeHtml(s.cefr)}</span>
                      </div>` : ""}
                    </div>
                    <div class="curr-sub-bottom">
                      <span class="curr-mini-progress catalog-subtopic-progress" title="${c}/${targetRounds} Trainings">
                        <span class="curr-mini-bar"><i style="width:${pct}%"></i></span>
                        <small class="curr-count-tag tabular-nums">${c}/${targetRounds}</small>
                      </span>
                      <span class="curr-sub-actions catalog-subtopic-actions">
                        <button type="button" class="curr-regel-icon-btn" onclick="event.stopPropagation(); openTheoryModal('${escapeHtml(s.id)}', ${rec})" title="Regel ansehen" aria-label="Regel zu ${escapeHtml(s.title)}">📖</button>
                        <button type="button" class="link-btn strong catalog-practice-btn" onclick="event.stopPropagation(); startExerciseSession('${escapeHtml(s.id)}', ${rec})" ${planned ? "disabled" : ""}>${planned ? "Folgt" : "Üben ▶"}</button>
                        ${planned ? "" : `<button type="button" class="link-btn catalog-error-link" onclick="startWeaknessDrill('${escapeHtml(rootKey || getMistakeRootKey(s.id, s.title, s.rule))}', false)" ${mistakes.length ? "" : "disabled"} title="${mistakes.length ? `Fehler aus diesem Thema (${mistakes.length})` : "Keine offenen Fehler in diesem Thema"}">Fehler${mistakes.length ? ` (${mistakes.length})` : ""}</button>`}
                      </span>
                    </div>
                  </li>
                `;
              }).join("")}
            </ul>
            ${activeInhaltGrade === "b2c1" && mod.partnerseite ? `<section class="b2c1-partner-card" role="button" tabindex="0" aria-label="Partnerseite ${escapeHtml(String(mod.partnerseite.number || ""))} öffnen" onclick="openPartnerseiteModal('${escapeHtml(mod.id)}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openPartnerseiteModal('${escapeHtml(mod.id)}')}">
              <strong>Partnerseite ${escapeHtml(mod.partnerseite.number || "")}</strong>
              <span>${escapeHtml(mod.partnerseite.title || "In Vorbereitung")}</span>
              ${hasPartnerseiteContent(mod.partnerseite) ? "" : `<span class="pill-badge pill-gray">Folgt</span>`}
            </section>` : ""}
          </article>
        `;
      }).join("")}
    </div>
    ${filteredModules.length ? "" : `<div class="empty-card catalog-empty"><div class="empty-icon">⚽</div><h3>Hier ist gerade alles im grünen Bereich.</h3><p>Für diesen Filter gibt es in ${escapeHtml(track.label)} noch keine passenden Unterthemen.</p><button type="button" class="duo-btn btn-outline" onclick="setInhaltStatus('all')">Alle Themen anzeigen</button></div>`}
  `;
  container.innerHTML = html;
}

function setInhaltGrade(grade) {
  setActiveTrackGrade(grade);
  activeInhaltStatus = "all";
  activeInhaltCefr = "all";
  renderCurrentTab();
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
  KONJ: { code: "KONJ", label: "Konjunktion", badgeClass: "pos-KONJ" },
  PRON: { code: "PRON", label: "Pronomen", badgeClass: "pos-PRON" },
  PHR: { code: "PHR", label: "Wendung", badgeClass: "pos-PHR" }
};

const POS_ORDER = ["N", "V", "ADJ", "ADV", "PRAEP", "KONJ", "PRON", "PHR"];
const VOCAB_MASTERY_MODES = Object.freeze([
  { id: "ab", gameId: "artikel-blitz", label: "Artikel-Blitz" },
  { id: "wj", gameId: "wortarten-jaeger", label: "Wortarten-Jäger" },
  { id: "vd", gameId: "vokabel-duell", label: "Vokabel-Duell" },
  { id: "wm", gameId: "wort-memory", label: "Wort-Memory" },
  { id: "lm", gameId: "lueckentext-meister", label: "Lückentext-Meister" },
  { id: "wf", gameId: "wahr-oder-falsch", label: "Wahr oder Falsch?" },
  { id: "pc", trainerMode: "prep-context", label: "Präposition & Kasus" },
  { id: "pp", trainerMode: "prep-pronominal", label: "Pronominaladverbien" },
  { id: "id", trainerMode: "irregular-drill", label: "Stammformen-Drill" },
  { id: "it", trainerMode: "irregular-tempus", label: "Tempus-Werkstatt" },
  { id: "vt", trainerMode: "irregular-tetris", label: "Verben-Tetris" }
]);
const VOCAB_WORD_SEPARATOR = "\u001f";
const VOCAB_RTB64_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
const VOCAB_MASTERY_MODE_IDS = new Set(VOCAB_MASTERY_MODES.map((mode) => mode.id));
let vocabModeMap = null;
let vocabItemById = null;
let vocabIdByNormalizedLemmaPos = null;
let vocabCategorySummaryCache = null;
let vocabRoundBuffers = new Map();
let vocabMasteryPopover = null;
let vocabCardsDelegationInstalled = false;
let vocabPointerType = "mouse";
const VOCAB_POS_ICONS = { N: "📚", V: "⚡", ADJ: "🎨", ADV: "🪄", PRAEP: "🧭", KONJ: "🔗", PRON: "🧩", PHR: "🪶" };
const VOCAB_THEME_ICONS = ["🎓", "💬", "🧠", "💛", "🗳️", "📈", "🌿", "📰", "🩺", "🏠", "🧭", "🎭", "⏳", "🔗", "🏡", "🏛️", "💼", "🏦", "⚙️", "🌟", "🔬", "📖", "🎯", "🌍", "💻", "🏃", "🏛️", "⚖️", "📐", "🗂️", "🧩", "📜"];
let vocabFavorites = null;

function getVocabFavorites() {
  if (vocabFavorites) return vocabFavorites;
  try {
    const profileKey = window.currentAuthProfile?.profileKey || activeProfileKey || "none";
    const stored = JSON.parse(localStorage.getItem(`deutschcoach_vocab_favorites_v1_${profileKey}`) || "[]");
    vocabFavorites = new Set(Array.isArray(stored) ? stored.map(String) : []);
  } catch (_) {
    vocabFavorites = new Set();
  }
  return vocabFavorites;
}

function toggleVocabFavorite(button) {
  const term = button.dataset.term || "";
  const favorites = getVocabFavorites();
  if (favorites.has(term)) favorites.delete(term);
  else favorites.add(term);
  try {
    const profileKey = window.currentAuthProfile?.profileKey || activeProfileKey || "none";
    localStorage.setItem(`deutschcoach_vocab_favorites_v1_${profileKey}`, JSON.stringify([...favorites]));
  } catch (_) {}
  const isFavorite = favorites.has(term);
  button.textContent = isFavorite ? "★" : "☆";
  button.classList.toggle("is-favorite", isFavorite);
  button.setAttribute("aria-pressed", String(isFavorite));
  button.setAttribute("aria-label", `${isFavorite ? "Aus Favoriten entfernen" : "Zu Favoriten hinzufügen"}: ${term}`);
}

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
  if (key === "PRON" || key === "PRONOMEN" || key === "DETERMINATIV" || key === "DET") return "PRON";
  if (key === "PHR" || key === "WENDUNG" || key === "REDEWENDUNG") return "PHR";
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
    typeof WORTSCHATZ_PART5 !== "undefined" ? WORTSCHATZ_PART5 : window.WORTSCHATZ_PART5,
    typeof VOCAB_PART1 !== "undefined" ? VOCAB_PART1 : window.VOCAB_PART1,
    typeof VOCAB_PART2 !== "undefined" ? VOCAB_PART2 : window.VOCAB_PART2,
    typeof VOCAB_PART3 !== "undefined" ? VOCAB_PART3 : window.VOCAB_PART3,
    typeof VOCAB_PART4 !== "undefined" ? VOCAB_PART4 : window.VOCAB_PART4,
    typeof VOCAB_PART5 !== "undefined" ? VOCAB_PART5 : window.VOCAB_PART5,
    typeof VOCAB_PART6 !== "undefined" ? VOCAB_PART6 : window.VOCAB_PART6,
    typeof VOCAB_PART7 !== "undefined" ? VOCAB_PART7 : window.VOCAB_PART7,
    typeof VOCAB_PART8 !== "undefined" ? VOCAB_PART8 : window.VOCAB_PART8,
    typeof VOCAB_PART9 !== "undefined" ? VOCAB_PART9 : window.VOCAB_PART9,
    typeof VOCAB_PART10 !== "undefined" ? VOCAB_PART10 : window.VOCAB_PART10,
    typeof VOCAB_PART11 !== "undefined" ? VOCAB_PART11 : window.VOCAB_PART11,
    typeof VOCAB_PART12 !== "undefined" ? VOCAB_PART12 : window.VOCAB_PART12,
    typeof VOCAB_PART13 !== "undefined" ? VOCAB_PART13 : window.VOCAB_PART13,
    typeof VOCAB_PART14 !== "undefined" ? VOCAB_PART14 : window.VOCAB_PART14,
    typeof VOCAB_PART15 !== "undefined" ? VOCAB_PART15 : window.VOCAB_PART15
  ];
  const seen = new Set();
  const list = [];
  for (const src of sources) {
    if (!Array.isArray(src)) continue;
    for (const item of src) {
      if (!item) continue;
      const term = item.term || item.word;
      const definition = item.definition || item.meaning || item.translation;
      if (!term || !definition) continue;
      const rawPos = item.pos || item.category || "";
      const posMeta = getPosMeta(rawPos);
      const key = String(term).trim().toLowerCase() + "\u001f" + posMeta.code;
      if (seen.has(key)) continue;
      seen.add(key);

      const forms = String(item.forms || item.grammar || item.inflection || item.plural || "").trim();
      const theme = String(item.theme || item.topic || item.sachfeld || item.bereich || "").trim();
      const example = String(item.example || item.sentence || "").trim();
      const rawThemeCategory = String(item.themeCategory || item.cat || item.theme || "").trim();
      const resolvedThemeCategory =
        VOCAB_THEME_CATEGORY_ALIASES[rawThemeCategory] ||
        (VOCAB_THEME_CATEGORIES.includes(rawThemeCategory) ? rawThemeCategory : "Alltag & Familie");

      list.push({
        ...item,
        term,
        wordId: String(term).trim().toLowerCase() + VOCAB_WORD_SEPARATOR + posMeta.code,
        definition,
        forms,
        theme,
        example,
        themeCategory: resolvedThemeCategory,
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

function encodeVocabWordId(wordId) {
  const text = String(wordId);
  const bytes = [];
  for (let index = 0; index < text.length; index += 1) {
    let codePoint = text.charCodeAt(index);
    if (codePoint >= 0xD800 && codePoint <= 0xDBFF && index + 1 < text.length) {
      const low = text.charCodeAt(index + 1);
      if (low >= 0xDC00 && low <= 0xDFFF) {
        codePoint = 0x10000 + ((codePoint - 0xD800) << 10) + (low - 0xDC00);
        index += 1;
      }
    }
    if (codePoint < 0x80) bytes.push(codePoint);
    else if (codePoint < 0x800) bytes.push(0xC0 | (codePoint >> 6), 0x80 | (codePoint & 0x3F));
    else if (codePoint < 0x10000) bytes.push(0xE0 | (codePoint >> 12), 0x80 | ((codePoint >> 6) & 0x3F), 0x80 | (codePoint & 0x3F));
    else bytes.push(0xF0 | (codePoint >> 18), 0x80 | ((codePoint >> 12) & 0x3F), 0x80 | ((codePoint >> 6) & 0x3F), 0x80 | (codePoint & 0x3F));
  }
  let encoded = "";
  for (let index = 0; index < bytes.length; index += 3) {
    const first = bytes[index];
    const second = bytes[index + 1];
    const third = bytes[index + 2];
    encoded += VOCAB_RTB64_ALPHABET[first >> 2];
    encoded += VOCAB_RTB64_ALPHABET[((first & 3) << 4) | ((second || 0) >> 4)];
    if (second !== undefined) encoded += VOCAB_RTB64_ALPHABET[((second & 15) << 2) | ((third || 0) >> 6)];
    if (third !== undefined) encoded += VOCAB_RTB64_ALPHABET[third & 63];
  }
  return encoded;
}

function decodeVocabWordId(encoded) {
  const input = String(encoded || "");
  const bytes = [];
  let accumulator = 0;
  let bitCount = 0;
  for (const character of input) {
    const value = VOCAB_RTB64_ALPHABET.indexOf(character);
    if (value < 0) return "";
    accumulator = (accumulator << 6) | value;
    bitCount += 6;
    if (bitCount >= 8) {
      bitCount -= 8;
      bytes.push((accumulator >> bitCount) & 0xFF);
    }
  }
  let escaped = "";
  for (const byte of bytes) escaped += `%${byte.toString(16).padStart(2, "0")}`;
  try {
    return decodeURIComponent(escaped);
  } catch (_) {
    return "";
  }
}

function ensureVocabMasteryIndex() {
  if (vocabModeMap && vocabItemById) return;
  const items = getAllVocabItems();
  vocabItemById = new Map(items.map((item) => [item.wordId, item]));
  vocabIdByNormalizedLemmaPos = new Map(items.map((item) => [
    String(item.term).trim().normalize("NFC").toLowerCase() + VOCAB_WORD_SEPARATOR + item.posCode,
    item.wordId
  ]));
  vocabModeMap = new Map(items.map((item) => [item.wordId, new Set()]));
  const gameEligibility = window.getVocabGameEligibilityItems?.(items) || {};
  const trainerEligibility = window.getVocabTrainerEligibilityItems?.(items, resolveVocabWordId) || {};
  VOCAB_MASTERY_MODES.forEach((mode) => {
    const eligible = mode.gameId ? gameEligibility[mode.gameId] : trainerEligibility[mode.id];
    (eligible || []).forEach((wordId) => {
      if (vocabModeMap.has(wordId)) vocabModeMap.get(wordId).add(mode.id);
    });
  });
}

function resolveVocabWordId(term, pos) {
  ensureVocabMasteryIndex();
  const normalizedTerm = String(term || "").trim().normalize("NFC").toLowerCase();
  const normalizedPos = normalizePosCode(pos);
  return vocabIdByNormalizedLemmaPos.get(normalizedTerm + VOCAB_WORD_SEPARATOR + normalizedPos) || null;
}

function normalizeVocabModeMap(value) {
  const result = {};
  if (!value || typeof value !== "object") return result;
  const entries = Array.isArray(value) ? value.map((modeId) => [modeId, 1]) : Object.entries(value);
  entries.forEach(([modeId, passed]) => {
    if (VOCAB_MASTERY_MODE_IDS.has(String(modeId)) && passed) result[String(modeId)] = 1;
  });
  return result;
}

function normalizeVocabMastery(state, decodeKeys = false) {
  ensureVocabMasteryIndex();
  const normalized = {};
  const source = state?.vocabMastery;
  if (!source || typeof source !== "object") return normalized;
  Object.entries(source).forEach(([rawId, rawEntry]) => {
    const wordId = vocabItemById.has(rawId) ? rawId : decodeKeys ? decodeVocabWordId(rawId) : "";
    if (!vocabItemById.has(wordId) || !rawEntry || typeof rawEntry !== "object") return;
    const p = normalizeVocabModeMap(rawEntry.p);
    const e = normalizeVocabModeMap(rawEntry.e);
    Object.keys(p).forEach((modeId) => delete e[modeId]);
    if (Object.keys(p).length || Object.keys(e).length) normalized[wordId] = {
      ...(Object.keys(p).length ? { p } : {}),
      ...(Object.keys(e).length ? { e } : {})
    };
  });
  return normalized;
}

function normalizeVocabTimestampMap(source) {
  ensureVocabMasteryIndex();
  const result = {};
  if (!source || typeof source !== "object") return result;
  Object.entries(source).forEach(([encodedId, rawValue]) => {
    const wordId = vocabItemById.has(encodedId) ? encodedId : decodeVocabWordId(encodedId);
    const timestamp = Number(rawValue);
    if (vocabItemById.has(wordId) && Number.isFinite(timestamp) && timestamp > 0) {
      result[encodeVocabWordId(wordId)] = timestamp;
    }
  });
  return result;
}

function deserializeVocabMasteryState(state) {
  if (!state || typeof state !== "object") return state;
  return {
    ...state,
    vocabMastery: normalizeVocabMastery(state, true),
    vocabMasteryDeletedAt: normalizeVocabTimestampMap(state.vocabMasteryDeletedAt),
    vocabMasteryUpdatedAt: normalizeVocabTimestampMap(state.vocabMasteryUpdatedAt),
    vocabMasteryResetEpoch: Math.max(0, Number(state.vocabMasteryResetEpoch) || 0)
  };
}

function serializeVocabMasteryState(state) {
  if (!state || typeof state !== "object") return state;
  const mastery = normalizeVocabMastery(state, false);
  const encodedMastery = {};
  Object.entries(mastery).forEach(([wordId, entry]) => {
    encodedMastery[encodeVocabWordId(wordId)] = entry;
  });
  return {
    ...state,
    vocabMastery: encodedMastery,
    vocabMasteryDeletedAt: normalizeVocabTimestampMap(state.vocabMasteryDeletedAt),
    vocabMasteryUpdatedAt: normalizeVocabTimestampMap(state.vocabMasteryUpdatedAt),
    vocabMasteryResetEpoch: Math.max(0, Number(state.vocabMasteryResetEpoch) || 0)
  };
}

function mergeVocabMasteryState(localState, remoteState) {
  const local = deserializeVocabMasteryState(localState || {});
  const remote = deserializeVocabMasteryState(remoteState || {});
  const localEpoch = Math.max(0, Number(local.vocabMasteryResetEpoch) || 0);
  const remoteEpoch = Math.max(0, Number(remote.vocabMasteryResetEpoch) || 0);
  if (localEpoch !== remoteEpoch) {
    const winner = remoteEpoch > localEpoch ? remote : local;
    return {
      vocabMastery: normalizeVocabMastery(winner),
      vocabMasteryDeletedAt: normalizeVocabTimestampMap(winner.vocabMasteryDeletedAt),
      vocabMasteryUpdatedAt: normalizeVocabTimestampMap(winner.vocabMasteryUpdatedAt),
      vocabMasteryResetEpoch: Math.max(localEpoch, remoteEpoch)
    };
  }
  const mastery = {};
  const deletedAt = {
    ...normalizeVocabTimestampMap(local.vocabMasteryDeletedAt),
    ...normalizeVocabTimestampMap(remote.vocabMasteryDeletedAt)
  };
  Object.keys(deletedAt).forEach((key) => {
    deletedAt[key] = Math.max(
      Number(local.vocabMasteryDeletedAt?.[key]) || 0,
      Number(remote.vocabMasteryDeletedAt?.[key]) || 0
    );
  });
  const updatedAt = {
    ...normalizeVocabTimestampMap(local.vocabMasteryUpdatedAt),
    ...normalizeVocabTimestampMap(remote.vocabMasteryUpdatedAt)
  };
  Object.keys(updatedAt).forEach((key) => {
    updatedAt[key] = Math.max(
      Number(local.vocabMasteryUpdatedAt?.[key]) || 0,
      Number(remote.vocabMasteryUpdatedAt?.[key]) || 0
    );
  });
  const ids = new Set([
    ...Object.keys(normalizeVocabMastery(local)),
    ...Object.keys(normalizeVocabMastery(remote))
  ]);
  ids.forEach((wordId) => {
    const encodedId = encodeVocabWordId(wordId);
    const tombstone = Number(deletedAt[encodedId]) || 0;
    const leftVersion = Number(local.vocabMasteryUpdatedAt?.[encodedId]) || 0;
    const rightVersion = Number(remote.vocabMasteryUpdatedAt?.[encodedId]) || 0;
    const left = local.vocabMastery?.[wordId] || {};
    const right = remote.vocabMastery?.[wordId] || {};
    const leftValid = Object.keys(left).length > 0 && (leftVersion > tombstone || (!leftVersion && !tombstone));
    const rightValid = Object.keys(right).length > 0 && (rightVersion > tombstone || (!rightVersion && !tombstone));
    if (!leftValid && !rightValid) return;
    const mergedP = {
      ...(leftValid ? normalizeVocabModeMap(left.p) : {}),
      ...(rightValid ? normalizeVocabModeMap(right.p) : {})
    };
    const e = {
      ...(leftValid ? normalizeVocabModeMap(left.e) : {}),
      ...(rightValid ? normalizeVocabModeMap(right.e) : {})
    };
    Object.keys(mergedP).forEach((modeId) => delete e[modeId]);
    if (Object.keys(mergedP).length || Object.keys(e).length) mastery[wordId] = {
      ...(Object.keys(mergedP).length ? { p: mergedP } : {}),
      ...(Object.keys(e).length ? { e } : {})
    };
    updatedAt[encodedId] = Math.max(leftValid ? leftVersion : 0, rightValid ? rightVersion : 0);
  });
  return {
    vocabMastery: mastery,
    vocabMasteryDeletedAt: deletedAt,
    vocabMasteryUpdatedAt: updatedAt,
    vocabMasteryResetEpoch: localEpoch
  };
}

function invalidateVocabMasteryCaches() {
  vocabCategorySummaryCache = null;
}

function persistVocabMasteryLocally() {
  const profileKey = window.currentAuthProfile?.profileKey || activeProfileKey;
  if (!profileKey) return;
  try {
    localStorage.setItem(storageKeyFor(profileKey), JSON.stringify(appState));
  } catch (error) {
    showToast(`Wortfortschritt konnte lokal nicht gespeichert werden: ${error.message}`, "error");
  }
}

function getVocabWordProgress(wordId) {
  ensureVocabMasteryIndex();
  const modes = [...(vocabModeMap.get(wordId) || [])];
  const entry = appState.vocabMastery?.[wordId] || {};
  const passedIds = normalizeVocabModeMap(entry.p);
  const passed = modes.filter((modeId) => passedIds[modeId]).length;
  const total = modes.length;
  return {
    wordId,
    modes,
    passed,
    total,
    percentage: total === 0 ? null : passed === total ? 100 : Math.min(99, Math.round((passed / total) * 100))
  };
}

function getVocabCategorySummaries() {
  if (vocabCategorySummaryCache) return vocabCategorySummaryCache;
  ensureVocabMasteryIndex();
  const rows = Object.fromEntries(VOCAB_THEME_CATEGORIES.map((category) => [category, {
    learned: 0,
    total: 0,
    eligibleTotal: 0,
    naCount: 0
  }]));
  let learned = 0;
  getAllVocabItems().forEach((item) => {
    const row = rows[item.themeCategory] || rows["Alltag & Familie"];
    const progress = getVocabWordProgress(item.wordId);
    row.total += 1;
    if (progress.total === 0) row.naCount += 1;
    else {
      row.eligibleTotal += 1;
      if (progress.percentage === 100) {
        row.learned += 1;
        learned += 1;
      }
    }
  });
  vocabCategorySummaryCache = {
    categories: rows,
    all: {
      learned,
      total: getAllVocabItems().length,
      eligibleTotal: Object.values(rows).reduce((sum, row) => sum + row.eligibleTotal, 0),
      naCount: Object.values(rows).reduce((sum, row) => sum + row.naCount, 0)
    }
  };
  return vocabCategorySummaryCache;
}

function getVocabCategoryProgress(category = "all") {
  const summaries = getVocabCategorySummaries();
  return summaries.categories[category] || summaries.all;
}

function isVocabCategoryComplete(summary) {
  return Number(summary?.eligibleTotal) > 0 && summary.learned === summary.eligibleTotal;
}

function getVocabMasteryRound(roundToken) {
  const token = String(roundToken || "");
  return token ? vocabRoundBuffers.get(token) : null;
}

function beginVocabMasteryRound(modeId, roundToken) {
  ensureVocabMasteryIndex();
  if (!VOCAB_MASTERY_MODE_IDS.has(modeId) || !roundToken) return;
  vocabRoundBuffers.set(String(roundToken), { modeId, outcomes: new Map() });
}

function recordVocabMasteryOutcome(wordId, modeId, wasCorrect, roundToken) {
  ensureVocabMasteryIndex();
  if (!vocabItemById.has(wordId) || !vocabModeMap.get(wordId)?.has(modeId)) return;
  const token = String(roundToken || "");
  if (!token) return;
  let round = getVocabMasteryRound(token);
  if (!round || round.modeId !== modeId) {
    beginVocabMasteryRound(modeId, token);
    round = getVocabMasteryRound(token);
  }
  const outcome = round.outcomes.get(wordId) || { hadMistake: false };
  if (!wasCorrect) outcome.hadMistake = true;
  round.outcomes.set(wordId, outcome);
}

function commitVocabMasteryRound(roundToken, keepMistakesOnly = false) {
  const token = String(roundToken || "");
  const round = getVocabMasteryRound(token);
  if (!round) return false;
  const mastery = appState.vocabMastery || (appState.vocabMastery = {});
  const updatedAt = appState.vocabMasteryUpdatedAt || (appState.vocabMasteryUpdatedAt = {});
  const deletedAt = appState.vocabMasteryDeletedAt || (appState.vocabMasteryDeletedAt = {});
  let changed = false;
  round.outcomes.forEach(({ hadMistake }, wordId) => {
    if (keepMistakesOnly && !hadMistake) return;
    const entry = mastery[wordId] || {};
    const passed = normalizeVocabModeMap(entry.p);
    const errors = normalizeVocabModeMap(entry.e);
    if (hadMistake) {
      if (passed[round.modeId]) delete errors[round.modeId];
      else errors[round.modeId] = 1;
    } else {
      passed[round.modeId] = 1;
      delete errors[round.modeId];
    }
    mastery[wordId] = {
      ...(Object.keys(passed).length ? { p: passed } : {}),
      ...(Object.keys(errors).length ? { e: errors } : {})
    };
    if (!Object.keys(mastery[wordId]).length) delete mastery[wordId];
    const encodedId = encodeVocabWordId(wordId);
    updatedAt[encodedId] = Math.max(Date.now(), (Number(deletedAt[encodedId]) || 0) + 1);
    changed = true;
  });
  vocabRoundBuffers.delete(token);
  if (changed) {
    invalidateVocabMasteryCaches();
    persistVocabMasteryLocally();
    saveState(true);
    renderVocabMasteryViews();
  }
  return changed;
}

function abortVocabMasteryRound(roundToken) {
  return commitVocabMasteryRound(roundToken, true);
}

function abortAllVocabMasteryRounds() {
  [...vocabRoundBuffers.keys()].forEach(abortVocabMasteryRound);
}

function renderVocabMasteryViews() {
  if (!window.isCloudHydrated) return;
  if (activeTab === "wortschatz") renderCurrentTab();
  else if (activeTab === "training" && !document.querySelector("#training-active-stage, .vocab-trainer-stage, .verb-tetris-stage")) {
    window.renderTrainingView?.();
  }
}

function masteryRingMarkup(wordId, progress = getVocabWordProgress(wordId)) {
  const label = progress.total === 0 ? "N/A" : `${progress.percentage}%`;
  const text = progress.total === 0 ? "—" : progress.percentage === 100 ? "✓" : label;
  const circumference = 2 * Math.PI * 15;
  const offset = progress.total === 0 ? circumference : circumference * (1 - progress.percentage / 100);
  const title = progress.total === 0 ? "Lernfortschritt: kein passendes Training" : `Lernfortschritt: ${label}`;
  return `<button type="button" class="vocab-mastery-ring ${progress.total === 0 ? "is-na" : progress.percentage === 100 ? "is-complete" : ""}" data-vocab-key="${encodeVocabWordId(wordId)}" aria-label="${escapeHtml(title)}" title="${escapeHtml(title)}" aria-expanded="false"><svg viewBox="0 0 36 36" aria-hidden="true"><circle class="vocab-mastery-track" cx="18" cy="18" r="15"></circle><circle class="vocab-mastery-arc" cx="18" cy="18" r="15" stroke-dasharray="${circumference.toFixed(2)}" stroke-dashoffset="${offset.toFixed(2)}"></circle></svg><span>${text}</span></button>`;
}

function closeVocabMasteryPopover(restoreFocus = false) {
  if (!vocabMasteryPopover) return;
  const { element, trigger } = vocabMasteryPopover;
  element.remove();
  trigger?.setAttribute("aria-expanded", "false");
  vocabMasteryPopover = null;
  if (restoreFocus && trigger?.isConnected) trigger.focus();
}

function renderVocabMasteryPopoverContent() {
  if (!vocabMasteryPopover) return;
  const { element, wordId, trigger } = vocabMasteryPopover;
  const item = vocabItemById?.get(wordId);
  if (!item) return closeVocabMasteryPopover();
  const progress = getVocabWordProgress(wordId);
  const entry = appState.vocabMastery?.[wordId] || {};
  const passed = normalizeVocabModeMap(entry.p);
  const errors = normalizeVocabModeMap(entry.e);
  const hasProgress = Object.keys(passed).length + Object.keys(errors).length > 0;
  const summary = progress.total === 0
    ? "Kein passendes Training (N/A)"
    : `Gelernt: ${progress.passed}/${progress.total} (${progress.percentage}%)`;
  const list = progress.modes.map((modeId) => {
    const mode = VOCAB_MASTERY_MODES.find((candidate) => candidate.id === modeId);
    const symbol = passed[modeId] ? "✓" : errors[modeId] ? "✗" : "○";
    const state = passed[modeId] ? "bestanden" : errors[modeId] ? "mit Fehler versucht" : "noch nicht versucht";
    const stateClass = passed[modeId] ? "is-passed" : errors[modeId] ? "is-error" : "is-untried";
    return `<li class="${stateClass}"><span aria-hidden="true">${symbol}</span> ${escapeHtml(mode?.label || modeId)} <span class="vocab-mastery-state">${state}</span></li>`;
  }).join("");
  const controls = !hasProgress || progress.total === 0
    ? ""
    : vocabMasteryPopover.confirming
      ? `<div class="vocab-mastery-reset-confirm"><strong>Wirklich zurücksetzen?</strong><button type="button" class="vocab-mastery-reset-confirm-button">Bestätigen</button><button type="button" class="vocab-mastery-reset-cancel">Abbrechen</button></div>`
      : `<button type="button" class="vocab-mastery-reset-button">Fortschritt zurücksetzen</button>`;
  element.innerHTML = `<strong class="vocab-mastery-popover-title">${escapeHtml(item.term)}</strong><p class="vocab-mastery-summary">${escapeHtml(summary)}</p>${progress.modes.length ? `<ul class="vocab-mastery-mode-list">${list}</ul>` : ""}${controls}`;
  trigger?.setAttribute("aria-expanded", "true");
  positionVocabMasteryPopover();
}

function positionVocabMasteryPopover() {
  if (!vocabMasteryPopover) return;
  const rect = vocabMasteryPopover.trigger.getBoundingClientRect();
  const popover = vocabMasteryPopover.element;
  const margin = 12;
  const width = Math.min(320, window.innerWidth - margin * 2);
  popover.style.width = `${width}px`;
  const height = popover.offsetHeight;
  let left = Math.min(Math.max(margin, rect.left + rect.width / 2 - width / 2), window.innerWidth - width - margin);
  let top = rect.bottom + 8;
  if (top + height > window.innerHeight - margin) top = Math.max(margin, rect.top - height - 8);
  left = Math.max(margin, left);
  popover.style.left = `${left}px`;
  popover.style.top = `${top}px`;
}

function openVocabMasteryPopover(trigger) {
  ensureVocabMasteryIndex();
  const wordId = decodeVocabWordId(trigger.dataset.vocabKey);
  if (!vocabItemById.has(wordId)) return;
  closeVocabMasteryPopover();
  const element = document.createElement("section");
  element.className = "vocab-mastery-popover";
  element.setAttribute("role", "dialog");
  element.setAttribute("aria-label", "Wortfortschritt");
  element.addEventListener("click", (event) => {
    event.stopPropagation();
    if (event.target.closest(".vocab-mastery-reset-button")) {
      vocabMasteryPopover.confirming = true;
      renderVocabMasteryPopoverContent();
      element.querySelector(".vocab-mastery-reset-confirm-button")?.focus();
    } else if (event.target.closest(".vocab-mastery-reset-cancel")) {
      vocabMasteryPopover.confirming = false;
      renderVocabMasteryPopoverContent();
      trigger.focus();
    } else if (event.target.closest(".vocab-mastery-reset-confirm-button")) {
      resetWordMastery(wordId, trigger);
    }
  });
  document.body.appendChild(element);
  vocabMasteryPopover = { element, trigger, wordId, confirming: false };
  renderVocabMasteryPopoverContent();
}

function resetWordMastery(wordId, trigger = null) {
  ensureVocabMasteryIndex();
  if (!vocabItemById.has(wordId)) return false;
  const encodedId = encodeVocabWordId(wordId);
  delete appState.vocabMastery?.[wordId];
  delete appState.vocabMasteryUpdatedAt?.[encodedId];
  const now = Math.max(Date.now(), (Number(appState.vocabMasteryDeletedAt?.[encodedId]) || 0) + 1);
  appState.vocabMasteryDeletedAt = appState.vocabMasteryDeletedAt || {};
  appState.vocabMasteryDeletedAt[encodedId] = now;
  vocabRoundBuffers.forEach((round) => round.outcomes.delete(wordId));
  vocabRoundBuffers.forEach((round, token) => {
    if (!round.outcomes.size) vocabRoundBuffers.delete(token);
  });
  invalidateVocabMasteryCaches();
  appState.vocabMasteryResetEpoch = Math.max(0, Number(appState.vocabMasteryResetEpoch) || 0);
  persistVocabMasteryLocally();
  saveState(false);
  closeVocabMasteryPopover(false);
  renderVocabMasteryViews();
  const focusTarget = trigger?.isConnected ? trigger : document.querySelector(`[data-vocab-key="${encodedId}"]`);
  focusTarget?.focus();
  showToast("Wortfortschritt wurde zurückgesetzt.", "success");
  if (typeof window.removeVocabMasteryCloudEntry === "function") {
    window.removeVocabMasteryCloudEntry(encodedId, now, appState.vocabMasteryResetEpoch, appState)
      .catch((error) => showToast(`Cloud-Löschung fehlgeschlagen: ${error.message}`, "error"));
  } else {
    saveState(true);
  }
  return true;
}

function installVocabCardsDelegation() {
  const container = document.getElementById("vocab-cards-container");
  if (container && !container.__vocabMasteryDelegated) {
    container.__vocabMasteryDelegated = true;
    container.addEventListener("pointerdown", (event) => {
      vocabPointerType = event.pointerType || "mouse";
    });
    container.addEventListener("click", (event) => {
      const trigger = event.target.closest?.(".vocab-mastery-ring");
      if (!trigger) return;
      event.preventDefault();
      event.stopPropagation();
      const sameTrigger = vocabMasteryPopover?.trigger === trigger;
      const hoverDevice = window.matchMedia?.("(hover: hover)").matches;
      if (sameTrigger) {
        if (vocabPointerType !== "mouse" || !hoverDevice) closeVocabMasteryPopover();
      } else openVocabMasteryPopover(trigger);
    });
    container.addEventListener("pointerover", (event) => {
      if ((event.pointerType || vocabPointerType) !== "mouse" ||
        !window.matchMedia?.("(hover: hover)").matches) return;
      const trigger = event.target.closest?.(".vocab-mastery-ring");
      if (trigger && vocabMasteryPopover?.trigger !== trigger) openVocabMasteryPopover(trigger);
    });
  }
  if (vocabCardsDelegationInstalled) return;
  vocabCardsDelegationInstalled = true;
  document.addEventListener("click", (event) => {
    if (vocabMasteryPopover &&
      !event.target.closest?.("#vocab-cards-container .vocab-mastery-ring, .vocab-mastery-popover")) {
      closeVocabMasteryPopover();
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && vocabMasteryPopover) closeVocabMasteryPopover(true);
  });
  window.addEventListener("resize", () => closeVocabMasteryPopover());
  document.addEventListener("scroll", () => closeVocabMasteryPopover(), { capture: true, passive: true });
}

function resetVocabMasteryProfileCaches() {
  closeVocabMasteryPopover();
  vocabRoundBuffers.clear();
  vocabModeMap = null;
  vocabItemById = null;
  vocabIdByNormalizedLemmaPos = null;
  invalidateVocabMasteryCaches();
}

window.VocabMastery = {
  modes: VOCAB_MASTERY_MODES,
  encodeWordId: encodeVocabWordId,
  decodeWordId: decodeVocabWordId,
  resolveWordId: resolveVocabWordId,
  getModeMap() {
    ensureVocabMasteryIndex();
    return new Map([...vocabModeMap].map(([wordId, ids]) => [wordId, [...ids]]));
  },
  getProgress: getVocabWordProgress,
  renderRing: masteryRingMarkup,
  getTerm(wordId) {
    ensureVocabMasteryIndex();
    return vocabItemById.get(wordId)?.term || "";
  },
  getCategoryProgress: getVocabCategoryProgress,
  getCategorySummaries: getVocabCategorySummaries,
  isCategoryComplete: isVocabCategoryComplete,
  beginRound: beginVocabMasteryRound,
  recordOutcome: recordVocabMasteryOutcome,
  commitRound: commitVocabMasteryRound,
  abortRound: abortVocabMasteryRound,
  abortAllRounds: abortAllVocabMasteryRounds,
  resetWord: resetWordMastery,
  mergeState: mergeVocabMasteryState,
  serializeState: serializeVocabMasteryState,
  deserializeState: deserializeVocabMasteryState,
  resetProfile: resetVocabMasteryProfileCaches,
  invalidate: invalidateVocabMasteryCaches
};
window.serializeVocabMasteryState = serializeVocabMasteryState;
window.deserializeVocabMasteryState = deserializeVocabMasteryState;

window.getVocabularyTrainingFilters = () => {
  const items = getAllVocabItems();
  const inPosition = (item) => activeVocabCategory === "all" || item.posCode === activeVocabCategory;
  const inCategory = (item) => activeVocabMeaning === "all" || item.themeCategory === activeVocabMeaning;
  return {
    category: activeVocabMeaning,
    pos: activeVocabCategory,
    categories: VOCAB_THEME_CATEGORIES.map((category) => ({
      value: category,
      count: items.filter((item) => item.themeCategory === category && inPosition(item)).length
    })),
    positions: [{ value: "all", label: "Alle Wortarten", count: items.filter(inCategory).length }, ...POS_ORDER.map((code) => ({
      value: code,
      label: POS_METADATA[code].label,
      count: items.filter((item) => inCategory(item) && item.posCode === code).length
    }))]
  };
};

window.getVocabularyTrainingPool = (category = activeVocabMeaning, pos = activeVocabCategory) =>
  getAllVocabItems().filter((item) =>
    (category === "all" || item.themeCategory === category) &&
    (pos === "all" || item.posCode === pos)
  );

window.setVocabularyTrainingFilters = (category, pos = activeVocabCategory, shouldRender = true) => {
  if (category !== "all" && !VOCAB_THEME_CATEGORIES.includes(category)) return;
  if (pos !== "all" && !POS_ORDER.includes(pos)) return;
  activeVocabMeaning = category;
  activeVocabCategory = pos;
  if (shouldRender) renderCurrentTab();
};

function getFilteredVocabItems(allItems) {
  const q = activeVocabSearch.trim().toLowerCase();
  return allItems.filter((item) => {
    const catMatch =
      activeVocabCategory === "all" ||
      item.posCode === activeVocabCategory ||
      item.posLabel === activeVocabCategory;
    const themeMatch = activeVocabTheme === "all" || item.theme === activeVocabTheme;
    const meaningMatch = activeVocabMeaning === "all" || item.themeCategory === activeVocabMeaning;
    const searchMatch =
      !q ||
      String(item.term || "").toLowerCase().includes(q) ||
      String(item.definition || "").toLowerCase().includes(q) ||
      String(item.forms || "").toLowerCase().includes(q) ||
      String(item.example || "").toLowerCase().includes(q) ||
      String(item.theme || "").toLowerCase().includes(q) ||
      String(item.posLabel || "").toLowerCase().includes(q);
    return catMatch && themeMatch && meaningMatch && searchMatch;
  });
}

function renderVocabCardsHtml(items) {
  if (!Array.isArray(items) || items.length === 0) {
    return `
      <div class="empty-card">
        <div class="empty-icon">📘</div>
        <h3>Keine passenden Wörter gefunden</h3>
        <p>Passe die Suche oder die Filter für Wortart und Thema an.</p>
      </div>
    `;
  }

  return `
    <div class="vocab-grid">
      ${items.slice(0, 120).map((item) => `
        <article class="vocab-card">
          <div class="vocab-card-top">
            <span class="vocab-pos-badge ${escapeHtml(item.posBadgeClass)}"><span aria-hidden="true">${VOCAB_POS_ICONS[item.posCode] || "✨"}</span> ${escapeHtml(item.posLabel)}</span>
            <span class="vocab-category-badge"><span aria-hidden="true">${VOCAB_THEME_ICONS[VOCAB_THEME_CATEGORIES.indexOf(item.themeCategory)] || "✨"}</span> ${escapeHtml(item.themeCategory)}</span>
            <div class="vocab-top-actions">
              ${masteryRingMarkup(item.wordId)}
              <button type="button" class="vocab-favorite-btn ${getVocabFavorites().has(item.term) ? "is-favorite" : ""}" data-term="${escapeHtml(item.term)}" onclick="toggleVocabFavorite(this)" aria-label="${getVocabFavorites().has(item.term) ? "Aus Favoriten entfernen" : "Zu Favoriten hinzufügen"}: ${escapeHtml(item.term)}" aria-pressed="${getVocabFavorites().has(item.term)}">${getVocabFavorites().has(item.term) ? "★" : "☆"}</button>
              <button type="button" class="audio-mini-btn" data-speak="${escapeHtml(item.term)}" onclick="speakGermanWord(this.dataset.speak, this)" title="Wort anhören" aria-label="Wort anhören">🔊</button>
            </div>
          </div>
          <h3 class="vocab-term">${escapeHtml(item.term)}</h3>
          ${item.forms ? `<div class="vocab-forms">${escapeHtml(item.forms)}</div>` : ""}
          <p class="vocab-def">${escapeHtml(item.definition)}</p>
          ${item.example ? `
            <div class="vocab-example">
              <span class="vocab-example-text">„${escapeHtml(item.example)}“</span>
              <button type="button" class="audio-mini-btn" data-speak="${escapeHtml(item.example)}" onclick="speakGermanWord(this.dataset.speak, this)" title="Beispiel anhören" aria-label="Beispiel anhören">🔊</button>
            </div>
          ` : ""}
          ${item.theme ? `<span class="vocab-theme-tag">${escapeHtml(item.theme)}</span>` : ""}
          <button type="button" class="vocab-lookup-btn" data-term="${escapeHtml(item.term)}" onclick="recordDictionaryLookup(this.dataset.term)">Wort nachschlagen</button>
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
    subEl.textContent = `${filtered.length} von ${all.length} Fachbegriffen und Wendungen.`;
  }
  if (listEl) {
    listEl.innerHTML = renderVocabCardsHtml(filtered);
    installVocabCardsDelegation();
  }
}

function renderWortschatz(container) {
  activeVocabGrade = "all";
  const all = getAllVocabItems();
  const filtered = getFilteredVocabItems(all);

  const posCounts = Object.fromEntries(POS_ORDER.map((code) => [
    code,
    all.filter((item) => item.posCode === code).length
  ]));
  const themeCounts = Object.fromEntries(VOCAB_THEME_CATEGORIES.map((category) => [
    category,
    all.filter((item) => item.themeCategory === category).length
  ]));
  const posFilterItems = POS_ORDER.map((code) => POS_METADATA[code]);
  const themes = [...new Set(all.map((i) => i.theme).filter(Boolean))];
  const categoryProgress = getVocabCategorySummaries();

  container.innerHTML = `
    <div class="section-head-card">
      <div>
        <h1 class="page-heading">Wörterbuch & Lexikon</h1>
        <p class="page-sub" id="vocab-count-sub">${filtered.length} von ${all.length} Fachbegriffen und Wendungen.</p>
      </div>
      <div class="grade-switch-row compact">
        <button type="button" class="grade-pill active" onclick="activeVocabGrade='all'; renderCurrentTab();">Alle</button>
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
              <span aria-hidden="true">${VOCAB_POS_ICONS[meta.code]}</span> ${escapeHtml(meta.label)} (${posCounts[meta.code]})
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
      <div class="vocab-filter-group">
        <span class="vocab-filter-label">Thematische Kategorie</span>
        <div class="vocab-theme-pills">
          <button type="button" class="theme-chip vocab-progress-chip ${isVocabCategoryComplete(categoryProgress.all) ? "is-complete" : ""} ${activeVocabMeaning === "all" ? "active" : ""}" title="${categoryProgress.all.naCount ? `inkl. ${categoryProgress.all.naCount} ohne Training` : `${categoryProgress.all.total} Wörter`}" aria-label="Alle Themen: ${categoryProgress.all.learned}/${categoryProgress.all.total}${categoryProgress.all.naCount ? `, inkl. ${categoryProgress.all.naCount} ohne Training` : ""}" onclick="activeVocabMeaning='all'; renderCurrentTab();">Alle Themen (${categoryProgress.all.learned}/${categoryProgress.all.total})</button>
          ${VOCAB_THEME_CATEGORIES.map((category) => `
            <button type="button" class="theme-chip vocab-progress-chip ${isVocabCategoryComplete(categoryProgress.categories[category]) ? "is-complete" : ""} ${activeVocabMeaning === category ? "active" : ""}" title="${categoryProgress.categories[category].naCount ? `inkl. ${categoryProgress.categories[category].naCount} ohne Training` : `${themeCounts[category]} Wörter`}" aria-label="${escapeHtml(category)}: ${categoryProgress.categories[category].learned}/${categoryProgress.categories[category].total}${categoryProgress.categories[category].naCount ? `, inkl. ${categoryProgress.categories[category].naCount} ohne Training` : ""}" onclick="activeVocabMeaning='${escapeHtml(category)}'; renderCurrentTab();"><span aria-hidden="true">${VOCAB_THEME_ICONS[VOCAB_THEME_CATEGORIES.indexOf(category)]}</span> ${escapeHtml(category)} (${categoryProgress.categories[category].learned}/${categoryProgress.categories[category].total})</button>
          `).join("")}
        </div>
      </div>
    </div>

    <div id="vocab-cards-container">
      ${renderVocabCardsHtml(filtered)}
    </div>
  `;
  installVocabCardsDelegation();
}

// --------------------------------------------------------------------------
// TAB 5: Theorie & Merkwissen
// --------------------------------------------------------------------------
let activeTheoryModuleId = null;
let activeTheorySubtopicIndex = 0;
let activeTheorySearch = "";
const theoryCheckResults = {};

function renderTheorie(container) {
  const modules = getModulesByGrade(activeTheoryGrade);
  const activeModule = modules.find((mod) => mod.id === activeTheoryModuleId);
  if (activeModule) {
    renderTheoryStudio(container, activeModule);
    return;
  }
  activeTheoryModuleId = null;
  const query = activeTheorySearch.trim().toLocaleLowerCase("de-DE");
  const searchTerms = query.split(/\s+/).filter(Boolean);
  const visibleModules = modules.filter((mod) => {
    const searchable = [
      mod.title,
      mod.subtitle,
      mod.unit,
      ...mod.subtopics.flatMap((sub) => [
        sub.title,
        sub.subtitle,
        sub.rule,
        sub.merksatz,
        sub.theory?.rule,
        sub.theory?.merksatz,
        ...(Array.isArray(sub.theory?.examples) ? sub.theory.examples.flatMap((item) => [item.ok, item.bad, item.why]) : []),
        ...(Array.isArray(sub.examples) ? sub.examples.flatMap((item) => [item.ok, item.bad, item.why]) : []),
        ...(Array.isArray(sub.seedQuestions) ? sub.seedQuestions.flatMap((item) => [
          item.prompt, item.q, item.question, item.rule, item.explanation, item.why,
          ...(Array.isArray(item.options) ? item.options : [])
        ]) : [])
      ])
    ].join(" ").toLocaleLowerCase("de-DE").replace(/[^a-z0-9äöüß]+/g, " ");
    return searchTerms.every((term) => searchable.includes(term));
  });
  const visibleAppendices = activeTheoryGrade === "b2c1"
    ? getB2C1AnhangIndex().filter((entry) => anhangMatchesTheorySearch(entry, searchTerms))
    : [];

  container.innerHTML = `
    <div class="theory-page">
      <div class="section-head-card theory-hub-header">
        <div>
        <h1 class="page-heading">Theorie & Merkwissen</h1>
        <p class="page-sub">Wähle ein Modul und entdecke die Regeln Schritt für Schritt.</p>
        </div>
        <div class="grade-switch-row compact">
          <button type="button" class="grade-pill ${activeTheoryGrade === "kl7" ? "active" : ""}" onclick="setTheoryGrade('kl7')">Klasse 7</button>
          <button type="button" class="grade-pill ${activeTheoryGrade === "kl6" ? "active" : ""}" onclick="setTheoryGrade('kl6')">Klasse 6</button>
          <button type="button" class="grade-pill ${activeTheoryGrade === "b2c1" ? "active" : ""}" onclick="setTheoryGrade('b2c1')">B2/C1</button>
        </div>
      </div>
      <label class="theory-search-wrap">
        <span class="theory-search-icon" aria-hidden="true">⌕</span>
        <input type="search" id="theory-search-input" value="${escapeHtml(activeTheorySearch)}" placeholder="Regel oder Thema suchen..." oninput="updateTheorySearch(this.value)" aria-label="Regeln durchsuchen">
        <kbd>Ctrl K</kbd>
      </label>
      <div class="theory-hub-count tabular-nums">${visibleModules.length} Module · ${escapeHtml(getTrackMeta(activeTheoryGrade).label)}</div>
      <div class="theory-module-grid">
        ${visibleModules.map((mod) => {
          const idx = modules.findIndex((item) => item.id === mod.id);
          const ruleCount = mod.subtopics.length;
          const visual = window.DeutschCoachVisuals?.getGrammarModule(mod.id);
          return `<button type="button" class="theory-hub-card domain-${visual?.domain || "syntax"} theme-${getTheoryTheme(mod)}" onclick="selectTheoryModule('${mod.id}')">
            <div class="theory-hub-top">
              <span class="theory-hub-icon">${visual ? window.DeutschCoachVisuals.renderSvg(visual.archetype, "theory-module-glyph") : ""}</span>
              <span class="module-pill">Modul ${String(idx + 1).padStart(2, "0")}</span>
            </div>
            <strong class="theory-hub-title" lang="de">${escapeHtml(mod.title)}</strong>
            <p class="theory-hub-description">${escapeHtml(mod.subtitle || mod.goal || mod.theorySummary || "")}</p>
            <div class="theory-hub-tags">
              ${mod.subtopics.map((sub) => `<span class="theory-subtopic-pill ${isSubtopicPlanned(sub) ? "is-planned" : ""}">${activeTheoryGrade === "b2c1" ? `<span class="theory-status-dot ${isSubtopicPlanned(sub) ? "is-planned" : "is-ready"}" aria-label="${isSubtopicPlanned(sub) ? "Geplant" : "Bereit"}"></span>Kap. ${sub.chapterNumber} · ` : ""}${escapeHtml(sub.title)}</span>`).join("")}
            </div>
            <div class="theory-hub-footer">
              <span class="theory-hub-meta tabular-nums">${ruleCount} Regeln · ~2 Min.</span>
              <span class="theory-hub-open">Entdecken →</span>
            </div>
          </button>`;
        }).join("")}
        ${visibleModules.length ? "" : `<div class="theory-no-results">Keine passende Regel gefunden. Prüfe deinen Suchbegriff.</div>`}
      </div>
      ${activeTheoryGrade === "b2c1" ? `<section class="b2c1-anhang-section">
        <div class="section-head-card"><div><h2>Anhang (Nachschlagewerk)</h2><p class="page-sub">Strukturierte Nachschlagehilfen für B2/C1.</p></div></div>
        <div class="b2c1-anhang-grid">${visibleAppendices.map((entry) => {
          const visual = window.DeutschCoachVisuals?.getAnhang(entry.id);
          const stats = getAnhangStats(entry);
          const shouldOpen = Boolean(query) || entry.id === "b2c1-anhang-01";
          return `<details class="widget-card b2c1-anhang-card domain-${visual?.domain || "syntax"}" ${shouldOpen ? "open" : ""}>
            <summary>
              <span class="b2c1-anhang-heading">
                <span class="b2c1-anhang-icon">${visual ? window.DeutschCoachVisuals.renderSvg(visual.archetype, "anhang-glyph") : ""}</span>
                <span class="b2c1-anhang-copy"><span class="b2c1-anhang-number">Anhang ${String(entry.number).padStart(2, "0")}</span><strong lang="de">${escapeHtml(entry.title)}</strong></span>
              </span>
              <span class="b2c1-anhang-meta">
                <span class="b2c1-anhang-count tabular-nums">${stats.tableCount} ${stats.tableCount === 1 ? "Tabelle" : "Tabellen"} · ${stats.rowCount} Zeilen</span>
                <span class="pill-badge ${entry.status === "ready" ? "anhang-ready" : "pill-gray"}">${entry.status === "ready" ? "Bereit" : "Folgt"}</span>
                <span class="b2c1-anhang-chevron" aria-hidden="true">▸</span>
              </span>
            </summary>
            <div class="b2c1-anhang-body">
              ${entry.intro ? `<p>${escapeHtml(entry.intro)}</p>` : ""}
              ${renderTheoryTables(entry.tables)}
              ${Array.isArray(entry.items) && entry.items.length ? `<ul>${entry.items.map((item) => `<li>${escapeHtml(typeof item === "string" ? item : item.text || item.term || "")}</li>`).join("")}</ul>` : ""}
              ${entry.notes ? `<p>${escapeHtml(Array.isArray(entry.notes) ? entry.notes.join(" ") : entry.notes)}</p>` : ""}
            </div>
          </details>`;
        }).join("")}</div>
        ${visibleAppendices.length ? "" : `<div class="theory-no-results">Keine passende Nachschlagehilfe gefunden.</div>`}
      </section>` : ""}
    </div>
  `;
}

function updateTheorySearch(value) {
  const input = document.querySelector(".theory-search-wrap input");
  const selectionStart = input ? input.selectionStart : null;
  activeTheorySearch = String(value || "");
  renderTheorie(document.getElementById("main-view"));
  const nextInput = document.querySelector(".theory-search-wrap input");
  if (nextInput) {
    if (!window.matchMedia("(pointer: coarse)").matches) nextInput.focus({ preventScroll: true });
    if (selectionStart !== null) nextInput.setSelectionRange(selectionStart, selectionStart);
  }
}

function setTheoryGrade(grade) {
  setActiveTrackGrade(grade);
  activeTheoryModuleId = null;
  activeTheorySearch = "";
  renderCurrentTab();
}

function getTheoryCheckQuestions(sub) {
  const seeds = (Array.isArray(sub.seedQuestions) ? sub.seedQuestions : [])
    .filter((question) => question && (question.prompt || question.q || question.question));
  const seedAnswers = seeds.map((question) => {
    if (Array.isArray(question.options) && question.options.length > 1) {
      return Number.isInteger(question.correct)
        ? question.options[question.correct]
        : question.answer;
    }
    return question.answer;
  }).filter((answer) => answer !== undefined && answer !== null && String(answer).trim());
  return seeds.map((question, index) => {
    const prompt = question.prompt || question.q || question.question || "Welche Antwort passt?";
    const answer = Number.isInteger(question.correct) && Array.isArray(question.options)
      ? question.options[question.correct]
      : question.answer;
    let options = Array.isArray(question.options) && question.options.length > 1
      ? question.options.map(String)
      : [String(answer ?? "")];
    if (options.length < 2) {
      const distractors = seedAnswers
        .filter((candidate) => normalizeAnswer(candidate) !== normalizeAnswer(answer))
        .map(String);
      options = [...options, ...distractors, "Die Regel wird hier nicht angewendet."];
      options = [...new Set(options)].slice(0, 4);
    }
    const answerIndex = Array.isArray(question.options) && Number.isInteger(question.correct)
      ? question.correct
      : options.findIndex((option) => normalizeAnswer(option) === normalizeAnswer(answer));
    return {
      prompt,
      options,
      correct: Math.max(0, answerIndex),
      why: question.why || question.explanation || question.rule || "",
      seedIndex: index
    };
  });
}

function selectTheoryModule(moduleId) {
  activeTheoryModuleId = moduleId;
  activeTheorySubtopicIndex = 0;
  recordTheoryRead(getModulesByGrade(activeTheoryGrade).find((item) => item.id === moduleId)?.subtopics?.[0]?.id);
  renderTheorie(document.getElementById("main-view"));
}

function openTheoryModule(moduleId) {
  setActiveTrackGrade(getTrackFromModuleOrSubtopicId(moduleId));
  activeTheoryModuleId = moduleId;
  activeTheorySubtopicIndex = 0;
  recordTheoryRead(getModulesByGrade(activeTheoryGrade).find((item) => item.id === moduleId)?.subtopics?.[0]?.id);
  switchTab("theorie");
}

function openTheorySubtopic(subId) {
  const found = findSubtopicById(subId);
  if (!found) {
    showToast("Die passende Regel wurde nicht gefunden.", "error");
    return;
  }
  setActiveTrackGrade(getTrackFromModuleOrSubtopicId(found.mod.id));
  activeTheoryModuleId = found.mod.id;
  activeTheorySubtopicIndex = found.mod.subtopics.findIndex((topic) => topic.id === subId);
  recordTheoryRead(subId);
  switchTab("theorie");
}

function renderTheoryStudio(container, mod) {
  const index = mod.subtopics.length
    ? Math.max(0, Math.min(activeTheorySubtopicIndex, mod.subtopics.length - 1))
    : 0;
  activeTheorySubtopicIndex = index;
  const sub = mod.subtopics[index];
  const visual = window.DeutschCoachVisuals?.getGrammarModule(mod.id);
  if (!sub) {
    container.innerHTML = `<div class="empty-state">Für dieses Modul sind noch keine Regeln verfügbar.</div>`;
    return;
  }
  if (isSubtopicPlanned(sub)) {
    container.innerHTML = `<div class="theory-studio domain-${visual?.domain || "syntax"} theme-${getTheoryTheme(mod)}">
      <button type="button" class="theory-back-btn" onclick="backToTheoryHub()">← Alle Module</button>
      <article class="theory-rule-studio b2c1-planned-card">
        <span class="pill-badge pill-gray">Folgt</span>
        <h1>${escapeHtml(sub.title)}</h1>
        <p>Dieses B2/C1-Kapitel ist in Vorbereitung. Sobald Regel und Trainingsfragen vorliegen, wird es automatisch freigeschaltet.</p>
      </article>
    </div>`;
    return;
  }
  const { rule, merksatz, examples, probe, signalWords, typicalTrap, tables } = getSubtopicTheoryData(sub, mod);
  const rec = getNextRecommendedRound(sub.id);
  const count = getSubtopicTrainingCount(sub.id);
  const checkQuestions = getTheoryCheckQuestions(sub);
  const example = examples.find((item) => item && item.ok) || null;
  if (!checkQuestions.length && example && example.bad) {
    checkQuestions.push({ prompt: "Welcher Satz ist korrekt?", options: [example.ok, example.bad], correct: 0, why: example.why || rule });
  }
  if (!checkQuestions.length) {
    checkQuestions.push({
      prompt: "Welche Aussage passt zur Regel?",
      options: [merksatz || rule, "Die Regel wird in diesem Fall nicht angewendet."],
      correct: 0,
      why: rule
    });
  }
  const checkState = theoryCheckResults[sub.id] && typeof theoryCheckResults[sub.id] === "object"
    ? theoryCheckResults[sub.id]
    : { questionIndex: 0, answer: null };
  const questionIndex = Math.max(0, Math.min(Number(checkState.questionIndex) || 0, checkQuestions.length - 1));
  const quiz = checkQuestions[questionIndex];
  const selectedAnswer = checkState.answer;
  const checkDone = selectedAnswer !== null && selectedAnswer !== undefined;
  const checkCorrect = checkDone && Number(selectedAnswer) === Math.max(0, quiz.correct);
  const shortRule = merksatz || rule;
  const targetRounds = getSubtopicTargetRounds(sub);

  container.innerHTML = `
    <div class="theory-studio domain-${visual?.domain || "syntax"} theme-${getTheoryTheme(mod)}">
      <button type="button" class="theory-back-btn" onclick="backToTheoryHub()">← Alle Module</button>
      <header class="theory-studio-header">
        <span class="theory-studio-icon">${visual ? window.DeutschCoachVisuals.renderSvg(visual.archetype, "theory-module-glyph") : ""}</span>
        <div><span class="module-pill">Modul ${String(getModulesByGrade(activeTheoryGrade).findIndex((item) => item.id === mod.id) + 1).padStart(2, "0")}</span>
          <h1>${escapeHtml(mod.title)}</h1><p>${escapeHtml(mod.subtitle || mod.goal || "")}</p></div>
      </header>
      <nav class="theory-step-tabs" aria-label="Regeln dieses Moduls">
        ${mod.subtopics.map((topic, topicIndex) => `<button type="button" class="theory-step-tab ${topicIndex === index ? "is-active" : ""} ${getSubtopicTrainingCount(topic.id) >= getSubtopicTargetRounds(topic) ? "is-done" : ""} ${isSubtopicPlanned(topic) ? "is-planned" : ""}" onclick="selectTheoryStep(${topicIndex})">
          <span>${topicIndex + 1}</span><strong>${escapeHtml(topic.title)}</strong><small>${getSubtopicTrainingCount(topic.id)}/${getSubtopicTargetRounds(topic)}</small>
        </button>`).join("")}
      </nav>
      <article class="theory-rule-studio">
        <div class="theory-rule-heading"><span>Regel ${index + 1} von ${mod.subtopics.length}</span><span>${count}/${targetRounds} Trainings</span></div>
        <h2>${escapeHtml(sub.title)}</h2>
        ${shortRule ? `<section class="theory-merksatz"><span>💡 Merksatz</span><p>${formatGrammarText(shortRule)}</p></section>` : ""}
        ${rule && merksatz ? `<section class="theory-rule-copy"><h3>Regel &amp; Formel</h3>${renderTheoryRule(rule)}</section>` : ""}
        ${probe || signalWords.length || typicalTrap ? `
          <section class="theory-extra-fields">
            ${probe ? `<p class="theory-extra-probe"><b>Probe:</b> ${formatGrammarText(probe)}</p>` : ""}
            ${signalWords.length ? `<p class="theory-extra-signals"><b>Signalwörter:</b> ${signalWords.map((word) => `<span>${formatGrammarText(word)}</span>`).join(" · ")}</p>` : ""}
            ${typicalTrap ? `<p class="theory-extra-trap"><b>Typische Falle:</b> ${formatGrammarText(typicalTrap)}</p>` : ""}
          </section>
        ` : ""}
        <section class="theory-signals">
          <h3>Beispiele &amp; Stolperfallen</h3>
          <div class="theory-example-list">
            ${examples.map((item) => `<article class="theory-example-card">
              <div class="theory-example-meta">
                <strong class="theory-example-status is-right">✓ Richtig</strong>
                ${speakerButton(item.ok || "", "Satz anhören", "audio-mini-btn theory-example-audio")}
              </div>
              <div class="theory-example-copy">
                <div class="theory-example-choice is-right"><p>${renderLcsDiffBlock(item.bad || "", item.ok || "", "good")}</p></div>
                ${item.bad ? `<div class="theory-example-choice is-wrong"><strong>✗ Gelbe Karte!</strong><p>${renderLcsDiffBlock(item.bad, item.ok || "", "bad")}</p></div>` : ""}
                ${item.why ? `<p class="theory-example-why"><b>Warum?</b> ${formatGrammarText(item.why)}</p>` : ""}
              </div>
            </article>`).join("")}
            ${!examples.length ? `<p class="theory-example-fallback">${formatGrammarText(sub.subtitle || sub.focus || "Achte auf die Regel im Satz.")}</p>` : ""}
          </div>
        </section>
        ${renderTheoryTables(tables)}
        <section class="theory-quick-check">
          <div class="theory-check-title"><span>⚽ Elfmeter · Schnell-Check ${questionIndex + 1}/${checkQuestions.length}</span><strong>Zeig, was du verstanden hast</strong></div>
          <p>${formatGrammarText(quiz.prompt || "Welche Antwort passt?")}</p>
          <div class="theory-check-options">
            ${quiz.options.map((option, optionIndex) => `<button type="button" class="theory-check-option ${checkDone && optionIndex === Math.max(0, quiz.correct) ? "is-correct" : ""} ${checkDone && optionIndex === Number(selectedAnswer) && !checkCorrect ? "is-wrong" : ""}" onclick="answerTheoryCheck('${sub.id}', ${optionIndex})" ${checkCorrect ? "disabled" : ""}>${formatGrammarText(option)}</button>`).join("")}
          </div>
          ${checkDone ? `<div class="theory-check-feedback ${checkCorrect ? "is-correct" : "is-wrong"}"><strong>${checkCorrect ? "Genau! Die Regel sitzt. ✨" : "Noch nicht ganz."}</strong>${quiz.why ? `<span>${formatGrammarText(quiz.why)}</span>` : ""}</div>` : ""}
          ${checkDone && !checkCorrect ? `<button type="button" class="duo-btn btn-outline btn-sm theory-check-retry" onclick="retryTheoryCheck('${sub.id}')">Nochmal versuchen</button>` : ""}
          ${checkDone && checkCorrect && checkQuestions.length > 1 ? `<button type="button" class="duo-btn btn-blue btn-sm theory-check-next" onclick="nextTheoryCheck('${sub.id}')">Nächste Frage →</button>` : ""}
        </section>
        ${renderPartnerseiteContent(mod.partnerseite)}
        <button type="button" class="duo-btn btn-green theory-start-training" onclick="startExerciseSession('${sub.id}', ${rec})">Training ${rec}/${targetRounds} starten ▶</button>
      </article>
    </div>
  `;
}

function selectTheoryStep(index) {
  activeTheorySubtopicIndex = Number(index) || 0;
  const mod = getModulesByGrade(activeTheoryGrade).find((item) => item.id === activeTheoryModuleId);
  recordTheoryRead(mod?.subtopics?.[activeTheorySubtopicIndex]?.id);
  renderTheorie(document.getElementById("main-view"));
}

function backToTheoryHub() {
  activeTheoryModuleId = null;
  renderTheorie(document.getElementById("main-view"));
}

function answerTheoryCheck(subId, answerIndex) {
  const found = findSubtopicById(subId);
  if (!found) return;
  const questions = getTheoryCheckQuestions(found.sub);
  const examples = getSubtopicTheoryData(found.sub, found.mod).examples;
  const questionCount = questions.length || (examples.some((item) => item && item.bad) ? 1 : 1);
  const previous = theoryCheckResults[subId] && typeof theoryCheckResults[subId] === "object"
    ? theoryCheckResults[subId]
    : { questionIndex: 0, answer: null };
  const questionIndex = Math.max(0, Math.min(Number(previous.questionIndex) || 0, questionCount - 1));
  const correct = questions[questionIndex] ? questions[questionIndex].correct : 0;
  if (previous.answer !== null && previous.answer !== undefined && Number(previous.answer) === Math.max(0, correct)) return;
  theoryCheckResults[subId] = { questionIndex, answer: Number(answerIndex) };
  renderTheorie(document.getElementById("main-view"));
}

function retryTheoryCheck(subId) {
  const previous = theoryCheckResults[subId];
  if (!previous || typeof previous !== "object") return;
  theoryCheckResults[subId] = { ...previous, answer: null };
  renderTheorie(document.getElementById("main-view"));
}

function nextTheoryCheck(subId) {
  const found = findSubtopicById(subId);
  if (!found) return;
  const questions = getTheoryCheckQuestions(found.sub);
  if (questions.length < 2) return;
  const previous = theoryCheckResults[subId] || { questionIndex: 0, answer: null };
  theoryCheckResults[subId] = { questionIndex: (Number(previous.questionIndex || 0) + 1) % questions.length, answer: null };
  renderTheorie(document.getElementById("main-view"));
}
// --------------------------------------------------------------------------
// Theorie-Modal öffnen & schließen
// --------------------------------------------------------------------------
function openTheoryModal(subId, roundNumber = null) {
  playUiSound("click");
  const found = findSubtopicById(subId);
  if (!found) return;
  recordTheoryRead(subId);
  const { mod, sub } = found;
  const chosenRound = roundNumber || getNextRecommendedRound(subId);
  const doneRounds = getCompletedRoundsForSubtopic(subId);
  const planned = isSubtopicPlanned(sub);
  const targetRounds = getSubtopicTargetRounds(sub);

  const modal = document.getElementById("theory-modal");
  const badge = document.getElementById("theory-modal-badge");
  const title = document.getElementById("theory-modal-title");
  const body = document.getElementById("theory-modal-body");
  const startBtn = document.getElementById("theory-start-btn");

  if (badge) badge.textContent = `${getTrackMeta(getTrackFromModuleOrSubtopicId(mod.id)).label} · ${mod.title}`;
  if (title) title.textContent = sub.title;

  const roundPills = Array.from({ length: targetRounds }, (_, idx) => {
    const r = idx + 1;
    const isDone = doneRounds.includes(r);
    const isSelected = r === chosenRound;
    return `
      <button type="button" class="round-chip ${isSelected ? "active" : ""} ${isDone ? "done" : ""}" onclick="selectModalRound('${sub.id}', ${r})">
        ${r}${isDone ? "✓" : ""}
      </button>
    `;
  }).join("");

  const { rule, merksatz, examples, probe, signalWords, typicalTrap, tables } = getSubtopicTheoryData(sub, mod);

  if (body) {
    body.innerHTML = `
      ${planned ? `<div class="theory-card-block b2c1-planned-card"><span class="pill-badge pill-gray">Folgt</span><p>Diese Regel und das Training sind in Vorbereitung.</p></div>` : rule ? `
        <div class="theory-card-block theory-block-rule">
          <div class="theory-block-header">
            <span class="theory-block-icon">📜</span>
            <span class="theory-block-title">Regel & Formel</span>
          </div>
          ${renderTheoryRule(rule)}
          ${probe || signalWords.length || typicalTrap ? `
            <div class="theory-extra-fields">
              ${probe ? `<p class="theory-extra-probe"><b>Probe:</b> ${formatGrammarText(probe)}</p>` : ""}
              ${signalWords.length ? `<p class="theory-extra-signals"><b>Signalwörter:</b> ${signalWords.map((word) => `<span>${formatGrammarText(word)}</span>`).join(" · ")}</p>` : ""}
              ${typicalTrap ? `<p class="theory-extra-trap"><b>Typische Falle:</b> ${formatGrammarText(typicalTrap)}</p>` : ""}
            </div>
          ` : ""}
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
                  <div class="ex-meta">
                    <span class="ex-pill pill-ok">✅ Richtig</span>
                    ${speakerButton(ex.ok, "Satz anhören", "audio-mini-btn")}
                  </div>
                  <span class="ex-de-text">${renderLcsDiffBlock(ex.bad || "", ex.ok, "good")}</span>
                </div>
                ${ex.bad ? `
                  <div class="ex-row ex-bad">
                    <span class="ex-pill pill-bad">✗ Gelbe Karte!</span>
                    <span class="ex-de-text">${renderLcsDiffBlock(ex.bad, ex.ok, "bad")}</span>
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

      ${renderTheoryTables(tables)}

      ${merksatz ? `
        <div class="theory-card-block theory-block-merksatz">
          <div class="theory-block-header">
            <span class="theory-block-icon">💡</span>
            <span class="theory-block-title">Merksatz · Teamtipp</span>
          </div>
          <div class="theory-block-body merksatz-text">${formatGrammarText(merksatz)}</div>
        </div>
      ` : ""}

      ${planned ? "" : `<div class="theory-card-block theory-block-rounds">
        <div class="theory-block-header">
          <span class="theory-block-icon">🎯</span>
          <span class="theory-block-title">Training wählen (${doneRounds.length}/${targetRounds} erledigt)</span>
        </div>
        <div class="round-chips-grid" id="modal-round-chips">${roundPills}</div>
      </div>
      <p class="theory-tip">Jedes Training umfasst 10 Fragen. Nach allen ${targetRounds} Trainings in diesem Thema ist es gemeistert.</p>`}
    `;
    body.scrollTop = 0;
  }

  if (startBtn) {
    startBtn.hidden = false;
    startBtn.dataset.selectedRound = String(chosenRound);
    startBtn.textContent = planned ? "In Vorbereitung" : `Training ${chosenRound}/${targetRounds} starten ▶`;
    startBtn.disabled = planned;
    startBtn.onclick = () => {
      const r = Number(startBtn.dataset.selectedRound || chosenRound);
      closeTheoryModal({ replace: true });
      startExerciseSession(sub.id, r);
    };
  }

  if (modal) {
    modal.classList.remove("hidden");
    const content = modal.querySelector(".theory-modal-content");
    if (content) content.scrollTop = 0;
    DeutschCoachHistory.openOverlay("theory");
  }
}

function openPartnerseiteModal(moduleId) {
  const mod = getModulesByGrade("b2c1").find((item) => item.id === moduleId);
  if (!hasPartnerseiteContent(mod?.partnerseite)) {
    showToast("Diese Partnerseite ist noch in Vorbereitung.", "info");
    return;
  }
  playUiSound("click");
  const modal = document.getElementById("theory-modal");
  const badge = document.getElementById("theory-modal-badge");
  const title = document.getElementById("theory-modal-title");
  const body = document.getElementById("theory-modal-body");
  const startBtn = document.getElementById("theory-start-btn");

  if (badge) badge.textContent = `B2/C1 · ${mod.title}`;
  if (title) title.textContent = `Partnerseite ${mod.partnerseite.number || ""}: ${mod.partnerseite.title || mod.title}`;
  if (body) {
    body.innerHTML = renderPartnerseiteContent(mod.partnerseite);
    body.scrollTop = 0;
  }
  if (startBtn) startBtn.hidden = true;

  if (modal) {
    modal.classList.remove("hidden");
    const content = modal.querySelector(".theory-modal-content");
    if (content) content.scrollTop = 0;
    DeutschCoachHistory.openOverlay("theory");
  }
}

function selectModalRound(subId, roundNum) {
  playUiSound("click");
  const startBtn = document.getElementById("theory-start-btn");
  const theoryBody = document.getElementById("theory-modal-body");
  if (theoryBody) theoryBody.scrollTop = 0;
  if (startBtn) {
    startBtn.dataset.selectedRound = String(roundNum);
    startBtn.textContent = `Training ${roundNum}/${getSubtopicTargetRoundsById(subId)} starten ▶`;
  }
  const grid = document.getElementById("modal-round-chips");
  if (!grid) return;
  const doneRounds = getCompletedRoundsForSubtopic(subId);
  grid.innerHTML = Array.from({ length: getSubtopicTargetRoundsById(subId) }, (_, idx) => {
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

function closeTheoryModal(options = {}) {
  const modal = document.getElementById("theory-modal");
  if (!modal || modal.classList.contains("hidden")) return;
  if (options.replace === true) {
    DeutschCoachHistory.replaceTopOverlay("theory");
    modal.classList.add("hidden");
    return;
  }
  const close = () => modal.classList.add("hidden");
  if (options.fromHistory) close();
  else DeutschCoachHistory.closeOverlay("theory", close);
}

// --------------------------------------------------------------------------
// Interaktiver Übungs-Player (10 Fragen pro Training, zielabhängige Runden)
// --------------------------------------------------------------------------
function startExerciseSession(subId, roundNumber = null, customQuestions = null, customLabel = null) {
  playUiSound("click");
  setTrainingFocusMode(false);
  const foundSubtopic = findSubtopicById(subId);
  if (foundSubtopic && isSubtopicPlanned(foundSubtopic.sub)) {
    showToast("Dieses Kapitel ist noch in Vorbereitung.", "info");
    return;
  }
  const targetRounds = getSubtopicTargetRounds(foundSubtopic?.sub);
  let title = "Training";
  let badge = "Klasse 7";
  let roundNum = Number(roundNumber) || getNextRecommendedRound(subId || "k7-m01-s1");
  roundNum = Math.max(1, Math.min(targetRounds, roundNum));

  if (Array.isArray(customQuestions) && customQuestions.length > 0) {
    title = customLabel || "Fehlertraining";
    const rawSubId = String(subId || "").toLowerCase();
    badge = rawSubId.startsWith("k6-") ? "Klasse 6 · Wiederholung"
      : rawSubId.startsWith("b2c1-") ? "B2/C1 · Wiederholung"
        : rawSubId.startsWith("k7-") ? "Klasse 7 · Wiederholung"
          : "Wiederholung";
  } else {
    const found = foundSubtopic;
    title = found ? found.sub.title : subId;
    badge = found ? `${getTrackMeta(getTrackFromModuleOrSubtopicId(found.mod.id)).label} · Training ${roundNum}/${targetRounds}` : `Training ${roundNum}/${targetRounds}`;
  }

  const domain = foundSubtopic
    ? window.DeutschCoachVisuals?.getGrammarModule(foundSubtopic.mod.id)?.domain
    : "";
  const accentByDomain = {
    prep: "#C04A60",
    spelling: "#F5A623",
    syntax: "#1CB0F6",
    mode: "#6342D6",
    verb: "#58CC02",
    word: "#1CB0F6"
  };
  const titleKey = String(title).toLocaleLowerCase("de-DE");
  let trainerAccent = accentByDomain[domain] || "#1CB0F6";
  if (!domain) {
    trainerAccent = titleKey.includes("präposition")
      ? "#C04A60"
      : titleKey.includes("artikel")
        ? "#F5A623"
        : "#1CB0F6";
  }

  pendingTrainingSession = {
    subId,
    roundNumber: roundNum,
    targetRounds,
    isMistakeDrill: Array.isArray(customQuestions),
    isMicroRound: Boolean(Array.isArray(customQuestions) && customLabel && String(customLabel).includes("3-Minuten-Rettung")),
    title,
    badge,
    trainerAccent,
    customQuestions,
    isRoundMistakeDrill: false,
    startedAt: new Date().toISOString(),
    roundToken: `exercise-${Date.now()}-${Math.random().toString(36).slice(2)}`,
    index: 0,
    streakCount: 0
  };
  const modal = document.getElementById("mode-selection-modal");
  if (modal) {
    let lastMode = "standard";
    try {
      const profileKey = window.currentAuthProfile?.profileKey || activeProfileKey || "none";
      lastMode = localStorage.getItem(`deutschcoach_training_mode_v1_${profileKey}`) || lastMode;
    } catch (_) {}
    modal.querySelectorAll(".training-mode-card").forEach((card) => {
      card.classList.toggle("is-last-used", card.dataset.mode === lastMode);
    });
    modal.classList.remove("hidden");
    DeutschCoachHistory.openOverlay("mode");
  } else {
    launchExerciseSession("standard");
  }
  resetAppScrollTop();
}

function closeModeSelection(options = {}) {
  const modal = document.getElementById("mode-selection-modal");
  if (!modal || modal.classList.contains("hidden")) return;
  const close = () => {
    modal.classList.add("hidden");
    pendingTrainingSession = null;
    resetAppScrollTop();
  };
  if (options.replace === true) {
    DeutschCoachHistory.replaceTopOverlay("mode");
    close();
  } else if (options.fromHistory) {
    close();
  } else {
    DeutschCoachHistory.closeOverlay("mode", close);
  }
}

function chooseTrainingMode(mode) {
  if (!pendingTrainingSession) return;
  const validModes = ["standard", "satzbau", "schnell", "detektiv"];
  const selectedMode = validModes.includes(mode) ? mode : "standard";
  try {
    const profileKey = window.currentAuthProfile?.profileKey || activeProfileKey || "none";
    localStorage.setItem(`deutschcoach_training_mode_v1_${profileKey}`, selectedMode);
  } catch (_) {}
  const modal = document.getElementById("mode-selection-modal");
  if (modal) {
    DeutschCoachHistory.replaceTopOverlay("mode");
    modal.classList.add("hidden");
  }
  launchExerciseSession(selectedMode);
}

function getTopicExamples(subId) {
  const found = findSubtopicById(subId);
  return found && found.sub.theory && Array.isArray(found.sub.theory.examples)
    ? found.sub.theory.examples.filter((example) => example && example.ok && example.bad)
    : [];
}

function createFallbackTrainingSession(subId, roundNumber) {
  const found = findSubtopicById(subId);
  if (!found) return [];
  const { sub } = found;
  const seeds = Array.isArray(sub.seedQuestions) ? sub.seedQuestions : [];
  const examples = Array.isArray(sub.theory?.examples)
    ? sub.theory.examples.filter((example) => example && example.ok)
    : Array.isArray(sub.examples)
      ? sub.examples.filter((example) => example && example.ok)
      : sub.example
        ? [{ ok: sub.example }]
        : [];
  const rule = sub.theory?.rule || sub.rule || sub.subtitle || "Prüfe die Regel und den Satz genau.";
  const questions = [];
  const seenPrompts = new Set();
  const add = (question) => {
    if (!question || !question.prompt || seenPrompts.has(question.prompt)) return;
    seenPrompts.add(question.prompt);
    questions.push({
      ...question,
      id: `${subId}_fallback_r${roundNumber}_q${questions.length + 1}`,
      trainingIndex: roundNumber,
      topic: sub.title,
      rule: question.rule || question.why || rule,
      hint: question.hint || question.rule || question.why || rule
    });
  };

  seeds.forEach((seed) => add({ ...seed }));
  examples.forEach((example, index) => {
    const correct = cleanSentenceForBuilder(example.ok);
    const incorrect = example.bad ? cleanSentenceForBuilder(example.bad) : "";
    const mcOptions = [correct, incorrect];
    if (correct && incorrect && correct !== incorrect) {
      add({
        type: "mc",
        prompt: `Welche Fassung ist richtig? ${example.why ? `(${example.why}) ` : ""}„${incorrect}“`,
        options: mcOptions,
        correct: 0,
        rule: example.why || rule
      });
    }

    const sentenceWords = sentenceTokens(correct);
    if (sentenceWords.length >= 4) {
      add({
        type: "words",
        prompt: `Baue den Beispielsatz ${index + 1} in der richtigen Reihenfolge.`,
        answer: correct,
        words: sentenceWords,
        scrambled: shuffledSentenceTokens(sentenceWords, index + roundNumber)
      });
    }

    const incorrectWords = sentenceTokens(incorrect);
    const correctWords = sentenceTokens(correct);
    const changedAt = incorrect ? findChangedTokenIndex(incorrect, correct) : -1;
    const grammarTargets = /^(der|die|das|den|dem|des|ein|eine|einen|einem|einer|eines|in|an|auf|aus|bei|durch|für|gegen|mit|nach|über|um|unter|von|vor|zu|zwischen)[,.;:!?]*$/i;
    correctWords.forEach((word, wordIndex) => {
      if (!grammarTargets.test(word) && wordIndex !== changedAt) return;
      const cleanWord = word.replace(/[,.;:!?]+$/, "");
      const blanked = correctWords.slice();
      blanked[wordIndex] = "____";
      add({
        type: "gap",
        prompt: `Ergänze die passende Form im Beispielsatz: „${blanked.join(" ")}“`,
        answer: cleanWord,
        altAnswers: [word],
        rule: example.why || rule
      });
    });
    if (correctWords[changedAt] && incorrectWords[changedAt]) {
      const correctToken = correctWords[changedAt].replace(/[.,!?;:]+$/, "");
      const before = incorrectWords.slice(0, changedAt).join(" ");
      const after = incorrectWords.slice(changedAt + 1).join(" ");
      add({
        type: "gap",
        prompt: `Ergänze die passende Form: „${[before, "____", after].filter(Boolean).join(" ")}“`,
        answer: correctToken,
        altAnswers: [correctWords[changedAt]],
        rule: example.why || rule
      });
    }
  });

  const distractors = ["der", "die", "das", "den", "dem", "ein", "eine", "einen", "im", "in", "am", "an", "e", "en", "er", "es"];
  for (let index = 0; questions.length < 10 && seeds.length; index += 1) {
    const seed = seeds[index % seeds.length];
    const originalOptions = Array.isArray(seed.options) ? seed.options.slice() : [];
    let answer = seed.type === "mc" ? originalOptions[seed.correct || 0] : seed.answer;
    let options = originalOptions.length ? originalOptions : [answer, ...distractors.filter((word) => word !== answer).slice(0, 3)];
    if (!options.includes(answer)) options.unshift(answer);
    options = [...new Set(options)];
    for (let step = 0; step < distractors.length && options.length < 4; step += 1) {
      const candidate = distractors[(index + step) % distractors.length];
      if (!options.includes(candidate) && candidate !== answer) options.push(candidate);
    }
    const shift = (index + 1) % options.length;
    options = options.slice(shift).concat(options.slice(0, shift));
    add({
      type: "mc",
      prompt: `Runde ${roundNumber}, Aufgabe ${index + 1}: ${String(seed.prompt || "Wähle die richtige Form.")}`,
      options,
      correct: options.indexOf(answer),
      rule: seed.rule || rule
    });
  }
  for (let index = 0; questions.length < 10; index += 1) {
    add({
      type: "mc",
      prompt: `Thema „${sub.title}“, Regelrunde ${index + 1}: Welche Aussage hilft dir beim Prüfen?`,
      options: [rule, "Die Regel wird im Satz nicht beachtet.", "Das Satzzeichen ist immer entscheidend.", "Die Wortstellung spielt keine Rolle."],
      correct: 0,
      rule
    });
  }
  return questions.slice(0, 10).map((question, index) => ({
    ...question,
    id: `${subId}_fallback_r${roundNumber}_q${index + 1}`,
    trainingIndex: roundNumber
  }));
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
  let fallbackExample = null;
  if (blankMatch && answer) {
    const filledPrompt = prompt.replace(/_{2,}/, answer);
    sentence = cleanSentenceForBuilder(quotedSentence(filledPrompt) || filledPrompt);
  } else {
    sentence = cleanSentenceForBuilder(quotedSentence(prompt));
  }
  if (!isCompleteSentence(sentence)) {
    fallbackExample = examples[index % examples.length] || null;
    sentence = fallbackExample ? cleanSentenceForBuilder(fallbackExample.ok) : "";
  }
  if (!sentence) {
    sentence = cleanSentenceForBuilder(prompt.replace(/_{2,}/g, answer || "…"));
  }
  const words = sentenceTokens(sentence);
  return {
    ...q,
    type: "words",
    prompt: "Ordne die Wörter zu einem grammatisch korrekten Satz. Achte auf die Satzklammer.",
    answer: normalizeDisplaySentence(sentence),
    rule: fallbackExample?.why || q.rule || q.why || "",
    words,
    scrambled: shuffledSentenceTokens(words, index + (q.trainingIndex || 1))
  };
}

function buildQuickCheckQuestion(q, bank, index) {
  if (q.type === "mc" && Array.isArray(q.options) && q.options.length >= 2) {
    return { ...q };
  }
  const answer = getQuestionCorrectText(q);
  const acceptedAnswers = [answer, ...(Array.isArray(q.altAnswers) ? q.altAnswers : [])].map(normalizeAnswer);
  const candidates = (Array.isArray(q.options) ? q.options : [])
    .filter((option) => !acceptedAnswers.includes(normalizeAnswer(option)));
  const mistakeSubId = String(q._mistakeKey || "").split("__")[0];
  const sourceBank = window.TRAINING_BANKS && window.TRAINING_BANKS[q.subId || mistakeSubId];
  (sourceBank || bank || []).forEach((item) => {
    if (item.type === "mc" && Array.isArray(item.options)) {
      item.options.forEach((option, optionIndex) => {
        if (optionIndex !== item.correct) candidates.push(option);
      });
    } else if (item.answer) {
      candidates.push(item.answer);
      if (Array.isArray(item.altAnswers)) candidates.push(...item.altAnswers);
    }
  });
  if (!candidates.length && !String(answer).includes("|")) {
    ["der", "die", "das", "den", "dem", "ein", "eine", "einen", "im", "in", "am", "an"].forEach((candidate) => {
      if (candidate !== answer && !candidates.includes(candidate)) candidates.push(candidate);
    });
  }
  const options = [answer];
  for (const candidate of candidates) {
    if (candidate && !acceptedAnswers.includes(normalizeAnswer(candidate)) &&
      !options.some((option) => normalizeAnswer(option) === normalizeAnswer(candidate))) options.push(candidate);
    if (options.length === 4) break;
  }
  if (options.length < 2) {
    const components = String(answer).split(/\s+\|\s+/);
    if (components.length > 1) {
      for (let componentIndex = 0; componentIndex < components.length && options.length < 4; componentIndex += 1) {
        const distractor = components.slice();
        distractor[componentIndex] = components[(componentIndex + 1) % components.length];
        const candidate = distractor.join(" | ");
        if (!options.some((option) => normalizeAnswer(option) === normalizeAnswer(candidate))) options.push(candidate);
      }
    }
  }
  if (options.length < 2) throw new Error(`Keine passenden Auswahlmöglichkeiten für Aufgabe "${q.id || q.prompt}".`);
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
  } else {
    const answer = String(getQuestionCorrectText(q) || "");
    const match = prompt.match(/_{2,}/);
    const options = Array.isArray(q.options) ? q.options : [];
    wrongForm = options.find((option) => option !== answer) || "falsche Form";
    correctForm = answer;
    const source = quotedSentence(prompt) || prompt;
    targetIndex = match
      ? sentenceTokens(source.slice(0, source.search(/_{2,}/))).length
      : Math.max(0, sentenceTokens(source).length - 1);
    wrongSentence = match
      ? source.replace(/_{2,}/, wrongForm)
      : `${source.replace(/[.!?]$/, "")} ${wrongForm}`;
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
    const selectableQuestion = q.type === "gap" ? buildQuickCheckQuestion(q, bank, index) : q;
    if (mode === "satzbau") return buildSentenceQuestion(selectableQuestion, subId, index);
    if (mode === "schnell") return buildQuickCheckQuestion(selectableQuestion, bank, index);
    if (mode === "detektiv") return buildDetectiveQuestion(selectableQuestion, subId, index);
    return selectableQuestion;
  });
}

function launchExerciseSession(mode) {
  if (!pendingTrainingSession) return;
  const pending = pendingTrainingSession;
  const trainerAccent = typeof pending.trainerAccent === "string" && /^#[0-9A-Fa-f]{6}$/.test(pending.trainerAccent)
    ? pending.trainerAccent
    : "#1CB0F6";
  pendingTrainingSession = null;
  const bank = window.TRAINING_BANKS && window.TRAINING_BANKS[pending.subId];
  let questions = Array.isArray(pending.customQuestions) && pending.customQuestions.length > 0
    ? pending.customQuestions
    : Array.isArray(bank) && bank.length && window.TrainingAggregator
      ? window.TrainingAggregator.buildTrainingSession(pending.subId, pending.roundNumber)
      : createFallbackTrainingSession(pending.subId, pending.roundNumber);
  if (!questions.length && !pending.isMistakeDrill) {
    questions = createFallbackTrainingSession(pending.subId, pending.roundNumber);
  }
  if (!questions.length) {
    showToast("Für dieses Thema sind gerade keine Aufgaben verfügbar.", "error");
    setTrainingFocusMode(false);
    return;
  }
  if (!pending.isMistakeDrill) {
    questions = adaptQuestionsForMode(questions, mode, pending.subId);
  } else {
    questions = questions.map((question, index) => question.type === "gap"
      ? buildQuickCheckQuestion(question, window.TRAINING_BANKS && window.TRAINING_BANKS[question.subId || pending.subId], index)
      : question);
  }
  if (pending.isRoundMistakeDrill) questions = shuffleQuestions(questions);

  sessionState = {
    subId: pending.subId,
    roundNumber: pending.roundNumber,
    targetRounds: pending.targetRounds || getSubtopicTargetRoundsById(pending.subId),
    startedAt: pending.startedAt || new Date().toISOString(),
    roundToken: pending.roundToken || `exercise-${Date.now()}-${Math.random().toString(36).slice(2)}`,
    activityLogged: false,
    isMistakeDrill: pending.isMistakeDrill,
    isMicroRound: pending.isMicroRound,
    isRoundMistakeDrill: pending.isRoundMistakeDrill,
    title: pending.title,
    badge: pending.badge,
    trainerAccent,
    mode,
    questions,
    index: 0,
    correctCount: 0,
    wrongIds: [],
    roundMistakes: [],
    selectedOption: null,
    wordOrder: [],
    selectedErrorIndex: null,
    hintLevel: 0,
    formulaOpen: false,
    quickStreak: 0,
    checked: false,
  };
  resetTrainingRoundState(sessionState);

  prepareQuestionState();
  const modal = document.getElementById("exercise-modal");
  if (modal) {
    modal.classList.remove("hidden");
    const card = modal.querySelector(".modal-exercise");
    if (card) {
      ["standard", "satzbau", "schnell", "detektiv"].forEach((name) => card.classList.toggle(`mode-${name}`, name === mode));
      card.style.setProperty("--trainer-accent", sessionState?.trainerAccent || trainerAccent || "#1CB0F6");
    }
    DeutschCoachHistory.openOverlay("exercise");
  }
  setTrainingFocusMode(true);
  renderExerciseQuestion();
}

function getMistakeDrillQuestion(mistake, key) {
  const question = { ...mistake.question, _mistakeKey: key };
  if (!question.subId && mistake.subId) question.subId = mistake.subId;
  if (!question.source && mistake.source) question.source = mistake.source;
  if (!Array.isArray(question.options) && Array.isArray(mistake.options)) question.options = mistake.options.slice();
  if (!question.why && mistake.why) question.why = mistake.why;
  return question;
}

function startWeaknessDrill(rootKey = null, dueOnly = true) {
  const activeMistakes = getActiveMistakes();
  const selected = selectMistakeRound(activeMistakes, 5, rootKey, dueOnly);
  if (!selected.length) {
    showToast(dueOnly ? "Heute ist keine Wiederholung fällig." : "Zu diesem Thema gibt es keine offenen Fehler.", "info");
    return;
  }
  const drillQuestions = selected.map((mistake) => getMistakeDrillQuestion(mistake, mistake.key));
  const groupLabel = rootKey
    ? (groupMistakesByRoot(selected).find((group) => group.rootKey === rootKey)?.label || "Thema")
    : "";
  const roundTitle = `3-Minuten-Rettung${groupLabel ? ` · ${groupLabel}` : ""}`;
  startExerciseSession("weakness_drill", 1, drillQuestions, roundTitle);
}

function startRoundMistakeDrill() {
  if (!sessionState || !sessionState.roundMistakes.length) return;
  const failedQuestions = shuffleQuestions(sessionState.roundMistakes);
  const subId = sessionState.subId;
  const roundNumber = sessionState.roundNumber;
  const title = sessionState.title;
  startExerciseSession(subId, roundNumber, failedQuestions, title);
  if (pendingTrainingSession) pendingTrainingSession.isRoundMistakeDrill = true;
}

function shuffleQuestions(items) {
  const shuffled = items.slice();
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

function prepareQuestionState() {
  const q = sessionState.questions[sessionState.index];
  sessionState.selectedOption = null;
  sessionState.selectedErrorIndex = null;
  sessionState.checked = false;
  sessionState.checkedAt = 0;
  sessionState.hintLevel = 0;
  sessionState.formulaOpen = false;
  if (q.type === "words") {
    sessionState.wordOrder = [];
  }
}

function getMcCorrectIndex(q) {
  if (!q || q.type !== "mc" || !Array.isArray(q.options) || !q.options.length) return -1;
  if (Number.isInteger(q.correct)) {
    const index = Number(q.correct);
    if (index >= 0 && index < q.options.length) return index;
  }
  if (typeof q.correct === "string" && q.correct.trim()) {
    const numericIndex = Number(q.correct);
    if (Number.isInteger(numericIndex) && numericIndex >= 0 && numericIndex < q.options.length) {
      return numericIndex;
    }
  }
  const answerCandidates = [q.answer, q.correct, q.correctAnswer, q.expected, q.solution]
    .filter((value) => typeof value === "string" && value.trim());
  for (const candidate of answerCandidates) {
    const optionIndex = q.options.findIndex((option) => normalizeAnswer(option) === normalizeAnswer(candidate));
    if (optionIndex >= 0) return optionIndex;
  }
  return -1;
}

function normalizeMcQuestionForSession(q) {
  if (!q || q.type !== "mc" || !Array.isArray(q.options) || !q.options.length) return q;
  const correctIndex = getMcCorrectIndex(q);
  if (correctIndex >= 0) q.correct = correctIndex;
  return q;
}

function renderExerciseChrome() {
  const top = document.querySelector("#exercise-modal .exercise-top-bar");
  if (!top || !sessionState) return;
  top.innerHTML = renderTrainingProgress(sessionState, {
    total: sessionState.questions.length,
    score: sessionState.correctCount,
    scoreIcon: sessionState.mode === "schnell" ? "🔥" : "✓",
    scoreLabel: sessionState.mode === "schnell" ? "Serie" : "Richtige Antworten",
    reviewAction: "openExerciseReview",
    currentAction: "returnFromExerciseReview",
    returnAction: "returnFromExerciseReview",
    exitAction: "closeExerciseModal"
  });
  centerTrainingProgressSegment();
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
      const inner = token.slice(1, -1).trim();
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
  let q = sessionState.questions[idx];
  if (q.type === "mc") q = normalizeMcQuestionForSession(q);
  if (q.type === "gap") {
    q = buildQuickCheckQuestion(q, window.TRAINING_BANKS && window.TRAINING_BANKS[q.subId || sessionState.subId], idx);
    sessionState.questions[idx] = q;
  }

  const body = document.getElementById("exercise-body");
  const fb = document.getElementById("exercise-feedback");
  const checkBtn = document.getElementById("exercise-check-btn");
  const hintBtn = document.getElementById("exercise-hint-btn");
  const formulaBtn = document.getElementById("exercise-formula-btn");

  renderExerciseChrome();
  if (fb) {
    fb.className = "exercise-feedback hidden";
    fb.innerHTML = "";
  }
  if (checkBtn) {
    checkBtn.textContent = "Prüfen";
    checkBtn.className = "duo-btn btn-green";
    checkBtn.title = "Taste Enter";
    checkBtn.onclick = handleExercisePrimaryAction;
    checkBtn.classList.remove("hidden");
    updateExerciseCheckButtonState();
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
      <p class="detective-step">${sessionState.selectedErrorIndex === null ? "1. Tippe auf das falsche Wort." : "2. Wähle die richtige Form."}</p>
      <div class="mc-options-grid detective-options">
        ${(q.options || []).map((opt, i) => `
          <button type="button" class="mc-option-btn ${sessionState.selectedOption === i ? "selected" : ""}" ${sessionState.selectedErrorIndex === null ? "disabled" : ""} onclick="selectDetectiveCorrection(${i})">
            <span class="mc-key">${String.fromCharCode(65 + i)}</span>
            <span>${escapeHtml(opt)}</span>
          </button>
        `).join("")}
      </div>
    `;
  }

  if (body) {
    const modeNames = { standard: "Standard-Mix", satzbau: "Satzbau-Trainer", schnell: "Schnell-Check", detektiv: "Fehler-Detektiv" };
    body.innerHTML = `
      <div class="q-meta-row">
        <span class="pill-badge q-category-pill">${escapeHtml(sessionState.badge)}</span>
        <span class="q-topic-label">${escapeHtml(q.topic || sessionState.title)}</span>
        <span class="exercise-mode-label">${escapeHtml(modeNames[sessionState.mode] || modeNames.standard)}</span>
        ${speakerButton(q.prompt || "", "Anhören", "duo-btn btn-outline btn-sm speak-btn")}
      </div>
      <h2 class="q-prompt">${formatExercisePromptHtml(q)}</h2>
      <div id="exercise-formula-card" class="exercise-formula-card ${sessionState.formulaOpen ? "" : "hidden"}">${getExerciseFormulaHtml()}</div>
      <div id="q-hint-box" class="q-hint-box hidden">${escapeHtml(q.hint || "")}</div>
      ${interactionHtml}
    `;
  }
  const questionCard = body?.querySelector(".q-prompt")?.parentElement;
  if (questionCard) questionCard.classList.add("training-result-card");
  resetAppScrollTop();
}

function selectMcOption(i) {
  if (!sessionState) return;
  if (sessionState.checked) {
    advanceExerciseSession();
    return;
  }
  const q = sessionState.questions[sessionState.index];
  if (!q || q.type !== "mc" || !Array.isArray(q.options) || i < 0 || i >= q.options.length) return;
  playUiSound("click");
  sessionState.selectedOption = i;
  document.querySelectorAll(".mc-option-btn").forEach((btn, idx) => {
    btn.classList.toggle("selected", idx === i);
  });
  updateExerciseCheckButtonState();
  handleExercisePrimaryAction();
}

function updateExerciseCheckButtonState() {
  const checkBtn = document.getElementById("exercise-check-btn");
  if (!checkBtn || !sessionState || sessionState.checked) return;
  const q = sessionState.questions[sessionState.index];
  const selected = q && q.type === "mc"
    ? sessionState.selectedOption !== null
    : q && q.type === "words"
      ? sessionState.wordOrder.length > 0
      : q && q.type === "detective"
        ? sessionState.selectedErrorIndex !== null && sessionState.selectedOption !== null
        : false;
  checkBtn.classList.toggle("is-awaiting-selection", !selected);
  checkBtn.classList.toggle("is-ready", selected);
  checkBtn.textContent = "Prüfen";
  checkBtn.setAttribute("aria-disabled", "false");
}

function selectDetectiveWord(index) {
  if (!sessionState) return;
  if (sessionState.checked) return advanceExerciseSession();
  playUiSound("click");
  sessionState.selectedErrorIndex = index;
  document.querySelectorAll(".detective-word").forEach((word, wordIndex) => {
    word.classList.toggle("is-selected", wordIndex === index);
  });
  document.querySelectorAll(".detective-options .mc-option-btn").forEach((button) => {
    button.disabled = false;
  });
}

function selectDetectiveCorrection(index) {
  if (!sessionState) return;
  if (sessionState.checked) return advanceExerciseSession();
  if (sessionState.selectedErrorIndex === null) return;
  playUiSound("click");
  sessionState.selectedOption = index;
  document.querySelectorAll(".detective-options .mc-option-btn").forEach((button, buttonIndex) => {
    button.classList.toggle("selected", buttonIndex === index);
  });
  updateExerciseCheckButtonState();
}

function placeBankWord(wIdx) {
  if (sessionState.checked) return advanceExerciseSession();
  playUiSound("click");
  if (!sessionState.wordOrder.includes(wIdx)) {
    sessionState.wordOrder.push(wIdx);
    renderExerciseQuestion();
  }
}

function removePlacedWord(wIdx) {
  if (sessionState.checked) return advanceExerciseSession();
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
  const theoryData = getSubtopicTheoryData(found.sub, found.mod);
  const formula = String(theory.merksatz || theory.rule || found.sub.subtitle || "").split(/[.!?]\s/)[0];
  let signals = theoryData.signalWords.slice();
  const signalRegex = /[„"]([^„“”"]{1,40})[“”"]/g;
  let signalMatch;
  while ((signalMatch = signalRegex.exec(String(theory.rule || ""))) !== null && signals.length < 4) {
    const signal = signalMatch[1].trim();
    if (signal && !signals.includes(signal)) signals.push(signal);
  }
  if (!signals.length && found.sub.subtitle) {
    found.sub.subtitle.split(/[,&·]/).map((part) => part.trim()).filter(Boolean).slice(0, 4).forEach((part) => signals.push(part));
  }
  const examples = theoryData.examples.slice(0, 2);
  return `
    <div class="formula-card-heading">💡 Formel</div>
    <div class="formula-card-rule">${formatGrammarText(formula || found.sub.title)}</div>
    ${signals.length ? `<div class="formula-signals"><strong>Signalwörter:</strong> ${signals.map(escapeHtml).join(" · ")}</div>` : ""}
    ${theoryData.probe ? `<div class="formula-probe"><strong>Probe:</strong> ${formatGrammarText(theoryData.probe)}</div>` : ""}
    ${theoryData.typicalTrap ? `<div class="formula-trap"><strong>Typische Falle:</strong> ${formatGrammarText(theoryData.typicalTrap)}</div>` : ""}
    ${examples.length ? `<div class="formula-examples">${examples.map((example) => `
      <article class="example-card-item formula-example-card">
        <div class="ex-meta">
          <span class="ex-pill pill-ok">✅ Richtig</span>
          ${speakerButton(example.ok || "", "Satz anhören", "audio-mini-btn")}
        </div>
        <div class="ex-de-text">${renderLcsDiffBlock(example.bad || "", example.ok || "", "good")}</div>
        ${example.bad ? `<div class="ex-row ex-bad">
          <span class="ex-pill pill-bad">✗ Gelbe Karte!</span>
          <span class="ex-de-text">${renderLcsDiffBlock(example.bad, example.ok || "", "bad")}</span>
        </div>` : ""}
        ${example.why ? `<div class="ex-row ex-why">
          <span class="why-badge">💡 Warum?</span>
          <span class="why-text">${formatGrammarText(example.why)}</span>
        </div>` : ""}
      </article>
    `).join("")}</div>` : ""}
    ${renderTheoryTables(theoryData.tables)}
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
    if (sessionState.selectedOption === null) return null;
    const correctIndex = getMcCorrectIndex(q);
    if (correctIndex < 0) return false;
    q.correct = correctIndex;
    return sessionState.selectedOption === correctIndex;
  }
  if (q.type === "words") {
    const bankWords = q.scrambled || q.words || [];
    if (!sessionState.wordOrder.length) return null;
    const built = sessionState.wordOrder.map((i) => bankWords[i]).join(" ");
    return normalizeAnswer(built) === normalizeAnswer(q.answer);
  }
  if (q.type === "detective") {
    if (sessionState.selectedErrorIndex === null) return null;
    if (sessionState.selectedOption !== null) return sessionState.selectedOption === q.correct;
    return null;
  }
  return false;
}

function getExpectedAnswerText(q) {
  if (q.type === "mc") {
    const correctIndex = getMcCorrectIndex(q);
    return (q.options && correctIndex >= 0 ? q.options[correctIndex] : "") || "";
  }
  if (q.type === "detective") return normalizeDisplaySentence(q.answer || "");
  return normalizeDisplaySentence(q.answer || "");
}

function handleExercisePrimaryAction() {
  if (!sessionState) return;

  if (!sessionState.checked) {
    const q = sessionState.questions[sessionState.index];
    if (q.type === "mc" && sessionState.selectedOption === null) {
      const fb = document.getElementById("exercise-feedback");
      if (fb) {
        fb.className = "exercise-feedback";
        fb.innerHTML = "<strong>Wähle zuerst eine Antwort</strong>";
      }
      return;
    }
    const verdict = isAnswerCorrect(q);
    if (verdict === null) {
      showToast("Bitte gib eine Antwort ein oder wähle Wörter aus.", "info");
      return;
    }

    sessionState.checked = true;
    sessionState.checkedAt = Date.now();
    const topicForStats = findSubtopicById(sessionState.subId)?.sub.title || sessionState.title;
    recordTaskResult(verdict, topicForStats, sessionState.mode);
    const fb = document.getElementById("exercise-feedback");
    const checkBtn = document.getElementById("exercise-check-btn");
    const hintBtn = document.getElementById("exercise-hint-btn");
    if (hintBtn) hintBtn.classList.add("hidden");
    if (checkBtn) checkBtn.classList.remove("hidden");
    document.querySelectorAll("#exercise-body .mc-option-btn").forEach((button) => {
      button.disabled = false;
    });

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
      const matchedMistakeKey = q._mistakeKey || `${sessionState.subId}__${q.id}`;
      if (appState.mistakes[matchedMistakeKey]) {
        const previousMistake = normalizeMistakeRecord(matchedMistakeKey, appState.mistakes[matchedMistakeKey]);
        const wasMastered = previousMistake.stage === "mastered";
        appState.mistakes[matchedMistakeKey] = advanceMistakeAfterCorrect(previousMistake);
        if (!wasMastered && appState.mistakes[matchedMistakeKey].stage === "mastered") {
          appState.dino.stats.errorsFixed += 1;
          touchDino();
        }
      }
      if (fb) {
        const resolvedMistake = appState.mistakes[matchedMistakeKey];
        const reviewFeedback = resolvedMistake
          ? resolvedMistake.stage === "mastered"
            ? " · Fehlerkarte gemeistert!"
            : ` · ${getMistakeStatusLabel(resolvedMistake)}`
          : "";
        fb.className = "exercise-feedback is-correct";
        fb.innerHTML = q.type === "words"
          ? `
            <strong>Richtig!</strong>
            <div class="exercise-solution-block">
              <span class="exercise-solution-label">Richtige Lösung</span>
              <strong class="exercise-solution-sentence">${escapeHtml(normalizeDisplaySentence(getExpectedAnswerText(q)))}</strong>
            </div>
            <span class="exercise-explanation">${escapeHtml(q.rule || "Sehr gut gemacht.")}${reviewFeedback}${sessionState.mode === "schnell" ? ` · 🔥 Serie: ${sessionState.quickStreak}` : ""}</span>
          `
          : `<strong>Richtig!</strong> <span>${escapeHtml(q.rule || "Sehr gut gemacht.")}${reviewFeedback}${sessionState.mode === "schnell" ? ` · 🔥 Serie: ${sessionState.quickStreak}` : ""}</span>`;
      }
      if (checkBtn) {
        checkBtn.textContent = sessionState.index === sessionState.questions.length - 1 ? "Ergebnis ansehen" : "Weiter ▶";
        checkBtn.className = "duo-btn btn-green";
      }
    } else {
      playUiSound("wrong");
      if (sessionState.mode === "schnell") sessionState.quickStreak = 0;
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
      if (!sessionState.roundMistakes.some((item) => item.id === q.id)) {
        sessionState.roundMistakes.push({ ...q, _mistakeKey: mKey });
      }
      const previousMistake = normalizeMistakeRecord(mKey, appState.mistakes[mKey]);
      const savedSubId = (previousMistake && previousMistake.subId) || q.subId || sessionState.subId;
      const savedClassLevel = (previousMistake && previousMistake.classLevel) || q.classLevel ||
        (String(savedSubId).startsWith("k6-") ? "k6" : String(savedSubId).startsWith("k7-") ? "k7" : String(savedSubId).startsWith("b2c1-") ? "b2c1" : String(savedSubId).startsWith("vocab:") ? "vocab" : undefined);
      appState.mistakes[mKey] = {
        ...(previousMistake || {}),
        subId: savedSubId,
        ...(savedClassLevel ? { classLevel: savedClassLevel } : {}),
        source: (previousMistake && previousMistake.source) || q.source || "training",
        topic: (previousMistake && previousMistake.topic) || q.topic || sessionState.title,
        ruleLabel: (previousMistake && previousMistake.ruleLabel) || q.ruleLabel || q.explanation || q.why || q.rule || "",
        question: { ...((previousMistake && previousMistake.question) || {}), ...q },
        ...buildWrongSrsState(
          previousMistake,
          (previousMistake && previousMistake.rootKey) ||
            getMistakeRootKey(savedSubId, q.topic || sessionState.title, q.ruleLabel || q.rule || q.why)
        ),
        updatedAt: getTodayStr()
      };
      saveState(true);
      const expected = getExpectedAnswerText(q);
      if (fb) {
        fb.className = "exercise-feedback is-wrong";
        fb.innerHTML = `
          <strong>Fast richtig!</strong>
          <div class="exercise-solution-block">
            <span class="exercise-solution-label">Richtige Lösung</span>
            <strong class="exercise-solution-sentence">${escapeHtml(normalizeDisplaySentence(expected))}</strong>
          </div>
          <span class="exercise-explanation">${escapeHtml(q.rule || q.why || "")}${sessionState.mode === "schnell" ? " · Serie zurück auf 0." : ""}</span>
        `;
      }
      if (checkBtn) {
        checkBtn.textContent = sessionState.index === sessionState.questions.length - 1 ? "Ergebnis ansehen" : "Weiter ▶";
        checkBtn.className = "duo-btn btn-coral";
      }
    }
    const selectedAnswer = q.type === "words"
      ? sessionState.wordOrder.map((wordIndex) => (q.scrambled || q.words || [])[wordIndex]).join(" ")
      : q.type === "detective"
        ? `${sessionState.selectedErrorIndex === null ? "" : sentenceTokens(q.detectiveSentence)[sessionState.selectedErrorIndex]} → ${q.options?.[sessionState.selectedOption] || ""}`
        : q.options?.[sessionState.selectedOption] ?? "";
    recordTrainingSnapshot(sessionState, {
      index: sessionState.index,
      question: q,
      renderedOptions: q.options || q.scrambled || q.words || [],
      selectedAnswer,
      correctAnswer: getExpectedAnswerText(q),
      status: verdict ? "correct" : "wrong",
      feedback: fb?.textContent?.trim() || "",
      rule: q.rule || q.why || "",
      hint: q.hint || ""
    });
    sessionState.frontierIndex = sessionState.index;
    renderExerciseChrome();
    document.querySelectorAll("#exercise-body .mc-option-btn, #exercise-body .detective-word").forEach((button) => {
      button.classList.add("is-answered");
      button.setAttribute("aria-label", `${button.getAttribute("aria-label") || button.textContent.trim()} – Weiter oder Antwort tippen`);
    });
    if (fb) {
      fb.classList.add("is-advanceable");
      fb.setAttribute("role", "button");
      fb.setAttribute("tabindex", "0");
      fb.setAttribute("aria-label", "Rückmeldung. Tippe hier, um zur nächsten Aufgabe zu gelangen.");
      fb.insertAdjacentHTML("beforeend", `<span class="training-advance-hint">Weiter oder Antwort tippen</span>`);
      fb.onclick = () => advanceExerciseSession();
    }
    saveState(true);
    return;
  }

  advanceExerciseSession();
}

function advanceExerciseSession() {
  if (!sessionState || sessionState.completed) return;
  if (!sessionState || !sessionState.checked || !markTrainingAdvanced(sessionState)) return;
  sessionState.reviewIndex = null;
  if (sessionState.index < sessionState.questions.length - 1) {
    sessionState.index += 1;
    sessionState.frontierIndex = sessionState.index;
    prepareQuestionState();
    renderExerciseQuestion();
  } else {
    finishExerciseSession();
  }
}

function finishExerciseSession() {
  if (!sessionState || sessionState.completed) return;
  playUiSound("complete");
  sessionState.completed = true;
  setTrainingFocusMode(false);
  const total = sessionState.questions.length;
  const correct = sessionState.correctCount;
  const accuracy = Math.round((correct / total) * 100);
  const baseXp = Math.max(10, correct * 5 + (accuracy === 100 ? 10 : 0));
  const rescueBonusXp = sessionState.isMicroRound ? 5 : 0;
  const earnedXp = baseXp + rescueBonusXp;
  if (accuracy === 100) appState.perfectRounds = (appState.perfectRounds || 0) + 1;

  let subCompletedCount = 0;
  let nextRound = sessionState.roundNumber;
  let modDoneCount = 0;
  let modMaxCount = 0;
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
      getDailyStats().trainingsCompleted += 1;
    }
    appState.completedTrainings[subId] = doneList;
    subCompletedCount = doneList.length;
    nextRound = getNextRecommendedRound(subId);

    const found = findSubtopicById(subId);
    if (found && found.mod) {
      modDoneCount = getModuleCompletedTrainings(found.mod);
      modMaxCount = getModuleMaxTrainings(found.mod);
      modCupEarned = isModuleMastered(found.mod);
    }
  }

  recordCompletedRound({
    total,
    wrong: total - correct,
    grammar: !sessionState.isMistakeDrill,
    rescue: sessionState.isMicroRound,
    perfectEligible: true
  });
  window.awardXP(earnedXp, true);
  saveState(true);
  if (!sessionState.activityLogged) {
    sessionState.activityLogged = true;
    window.ActivityTracker?.logCompletedActivity({
      type: "exercise",
      title: sessionState.title,
      startedAt: sessionState.startedAt,
      endedAt: new Date(),
      xpEarned: earnedXp,
      correct,
      total,
      mistakes: Array.isArray(sessionState.roundMistakes) ? sessionState.roundMistakes.length : Math.max(0, total - correct),
      roundToken: sessionState.roundToken,
      reviewMode: false
    });
  }

  const bar = document.getElementById("exercise-progress-bar");
  const counter = document.getElementById("exercise-counter");
  const body = document.getElementById("exercise-body");
  const fb = document.getElementById("exercise-feedback");
  const checkBtn = document.getElementById("exercise-check-btn");
  const hintBtn = document.getElementById("exercise-hint-btn");

  if (bar) bar.style.width = "100%";
  if (counter) counter.textContent = "Fertig!";
  if (fb) fb.className = "exercise-feedback hidden";
  if (hintBtn) hintBtn.classList.add("hidden");

  const progressSummaryHtml = sessionState.isMistakeDrill
    ? ""
    : `
      <div class="session-progress-banner">
        <div><strong>Thema-Fortschritt:</strong> ${subCompletedCount} / ${sessionState.targetRounds} Trainings erledigt</div>
        <div><strong>Modul-Fortschritt:</strong> ${modDoneCount} / ${modMaxCount} ${modCupEarned ? "· 🏆 Pokal freigeschaltet!" : ""}</div>
      </div>
    `;

  if (body) {
    const missedCount = sessionState.roundMistakes.length;
    const roundDrillCleared = sessionState.isRoundMistakeDrill && missedCount === 0;
    body.innerHTML = `
      <div class="session-summary-card">
        <div class="summary-trophy">${modCupEarned ? "🏆" : accuracy >= 80 ? "⚽" : "💪"}</div>
        <h2 class="summary-title">${sessionState.isMicroRound ? "3-Minuten-Rettung geschafft!" : roundDrillCleared ? "Nachspielzeit gewonnen!" : `${escapeHtml(sessionState.title)} (${sessionState.isMistakeDrill ? "Fehler-Check" : `Training ${sessionState.roundNumber}/${sessionState.targetRounds}`})`}</h2>
        <p class="summary-sub">Du hast <strong>${correct} von ${total}</strong> Aufgaben richtig gelöst (${accuracy}%).</p>
        ${sessionState.isMicroRound ? `<p class="summary-sub rescue-summary-note">${missedCount ? "Guter Einsatz – jede Wiederholung bringt dich weiter." : "Alle Karten dieser Runde sind sicherer geworden!"}</p>` : ""}
        <div class="summary-xp-pill">+${earnedXp} XP verdient!${rescueBonusXp ? ` (inkl. ${rescueBonusXp} Rettungsbonus)` : ""}</div>
        ${progressSummaryHtml}
        ${missedCount ? `<button type="button" class="duo-btn btn-coral round-mistake-cta" onclick="startRoundMistakeDrill()">⚽ Fehler der Runde sofort üben (${missedCount})</button>` : ""}
      </div>
    `;
    sessionState.resultsHtml = body.innerHTML;
  }
  renderExerciseChrome();
  resetAppScrollTop();

  if (checkBtn) {
    checkBtn.textContent = !sessionState.isMistakeDrill && subCompletedCount < sessionState.targetRounds
      ? `Training ${nextRound}/${sessionState.targetRounds} ▶`
      : "Fertig!";
    checkBtn.className = "duo-btn btn-green";
    checkBtn.onclick = () => {
      const targetSub = sessionState.subId;
      const wasDrill = sessionState.isMistakeDrill;
      const canNext = !wasDrill && subCompletedCount < sessionState.targetRounds;
      closeExerciseModal();
      renderCurrentTab();
      if (canNext) {
        startExerciseSession(targetSub, nextRound);
      }
    };
  }
  window.consumePendingCloudFullRender?.();
}

function closeExerciseModal(options = {}) {
  const modal = document.getElementById("exercise-modal");
  if (!modal || modal.classList.contains("hidden")) return true;
  if (!options.skipConfirm && sessionState && !sessionState.completed &&
      (sessionState.answersHistory.length > 0 || sessionState.index > 0) &&
      !confirm("Training wirklich abbrechen? Der aktuelle Fortschritt geht verloren.")) {
    return false;
  }
  const close = () => {
    setTrainingFocusMode(false);
    if (sessionState) sessionState.answersHistory = [];
    modal.classList.add("hidden");
    const card = modal.querySelector(".modal-exercise");
    if (card) card.classList.remove("mode-standard", "mode-satzbau", "mode-schnell", "mode-detektiv");
    sessionState = null;
    if (!options.skipRender && !window.consumePendingCloudFullRender?.()) renderCurrentTab();
    resetAppScrollTop();
  };
  if (options.fromHistory) close();
  else DeutschCoachHistory.closeOverlay("exercise", close);
  return true;
}

function openExerciseReview(index) {
  if (!sessionState) return;
  const max = sessionState.answersHistory.length - 1;
  if (!Number.isInteger(index) || index < 0 || index > max) {
    return returnFromExerciseReview();
  }
  sessionState.reviewIndex = index;
  const entry = sessionState.answersHistory[index];
  const body = document.getElementById("exercise-body");
  const footer = document.querySelector("#exercise-modal .exercise-footer");
  if (body) {
    body.innerHTML = `<section class="training-review-card">
      <span class="training-review-verdict is-${entry.status}">${entry.status === "correct" ? "Richtig" : "Falsch"}</span>
      <h2>${formatExercisePromptHtml(entry.question)}</h2>
      ${(entry.renderedOptions || []).length ? `<div class="game-options-grid">${entry.renderedOptions.map((option) => `<button type="button" class="game-option-btn ${String(option) === String(entry.selectedAnswer) ? entry.status === "correct" ? "correct" : "wrong" : ""} ${String(option) === String(entry.correctAnswer) ? "correct" : ""}" data-no-advance>${escapeHtml(option)}</button>`).join("")}</div>` : ""}
      <dl class="training-answer-summary">
        <div><dt>Deine Antwort</dt><dd>${escapeHtml(entry.selectedAnswer || "—")}</dd></div>
        <div><dt>Richtige Antwort</dt><dd>${escapeHtml(entry.correctAnswer || "—")}</dd></div>
      </dl>
      ${entry.rule ? `<p class="training-review-rule">${escapeHtml(entry.rule)}</p>` : ""}
      ${entry.hint ? `<p class="training-review-rule">${escapeHtml(entry.hint)}</p>` : ""}
      ${entry.question?.prompt ? speakerButton(entry.question.prompt) : ""}
    </section>`;
  }
  if (footer) footer.classList.add("hidden");
  renderExerciseChrome();
  resetAppScrollTop();
}

function returnFromExerciseReview() {
  if (!sessionState) return;
  sessionState.reviewIndex = null;
  const footer = document.querySelector("#exercise-modal .exercise-footer");
  if (sessionState.completed) {
    const body = document.getElementById("exercise-body");
    if (body) body.innerHTML = sessionState.resultsHtml || "";
  } else {
    renderExerciseQuestion();
    return;
  }
  if (footer) footer.classList.remove("hidden");
  renderExerciseChrome();
  resetAppScrollTop();
}

// --------------------------------------------------------------------------
// TAB 6: Fehlertraining
// --------------------------------------------------------------------------
function renderFehlertraining(container) {
  const items = getActiveMistakes();
  const dueItems = items.filter((mistake) => mistake.nextReviewAt <= getTodayStr());
  const groups = groupMistakesByRoot(items);
  const overdueItems = items.filter((mistake) => mistake.nextReviewAt < getTodayStr());
  const masteredItems = items.filter((mistake) => mistake.stage === 3);

  container.innerHTML = `
    <div class="section-head-card mistake-hero">
      <div>
        <h1 class="page-heading">Fehlertraining</h1>
        <p class="page-sub">${items.length === 0 ? "Dein Wiederholungsplan ist frei." : `${dueItems.length} heute fällig · ${items.length - dueItems.length} auf dem Weg.`}</p>
        <div class="mistake-summary-pills" aria-label="Fehlertraining-Übersicht">
          <span class="mistake-summary-pill is-due"><i aria-hidden="true"></i><b>${dueItems.length}</b> fällig</span>
          <span class="mistake-summary-pill is-overdue"><i aria-hidden="true"></i><b>${overdueItems.length}</b> überfällig</span>
          <span class="mistake-summary-pill is-mastered"><i aria-hidden="true"></i><b>${masteredItems.length}</b> gemeistert</span>
        </div>
      </div>
      <svg class="mistake-hero-emblem" viewBox="0 0 96 96" aria-hidden="true">
        <defs><linearGradient id="mistake-radar-gradient" x1="12" y1="12" x2="84" y2="84" gradientUnits="userSpaceOnUse"><stop stop-color="#fb7185"/><stop offset=".55" stop-color="#f43f5e"/><stop offset="1" stop-color="#fbbf24"/></linearGradient></defs>
        <circle cx="48" cy="48" r="39" fill="rgba(127,29,29,.32)" stroke="#fecaca" stroke-width="2"/>
        <circle cx="48" cy="48" r="27" fill="none" stroke="#fb7185" stroke-width="3"/>
        <circle cx="48" cy="48" r="16" fill="rgba(244,63,94,.16)" stroke="#fecdd3" stroke-width="2"/>
        <circle cx="48" cy="48" r="5" fill="#fbbf24"/>
        <path d="M48 48l25-14" stroke="url(#mistake-radar-gradient)" stroke-width="4" stroke-linecap="round"/>
        <path d="M48 48l-16 22" stroke="#fecaca" stroke-width="2" stroke-linecap="round"/>
      </svg>
      ${dueItems.length > 0 ? `
        <button type="button" class="duo-btn btn-green mistake-rescue-button" onclick="startWeaknessDrill(null, true)">⚽ 3-Minuten-Rettung (${Math.min(dueItems.length, 5)}) ▶</button>
      ` : ""}
    </div>

    ${dueItems.length === 0 ? `
      <div class="empty-card mistake-empty-card">
        <div class="empty-icon mistake-empty-icon" aria-hidden="true">
          <svg viewBox="0 0 96 96">
            <defs><linearGradient id="mistake-empty-gradient" x1="12" y1="12" x2="84" y2="84"><stop stop-color="#34d399"/><stop offset=".55" stop-color="#22d3ee"/><stop offset="1" stop-color="#fbbf24"/></linearGradient></defs>
            <circle cx="48" cy="48" r="38" fill="rgba(16,185,129,.12)" stroke="#86efac" stroke-width="3"/>
            <circle cx="48" cy="48" r="22" fill="#0f766e" stroke="url(#mistake-empty-gradient)" stroke-width="3"/>
            <path d="m36 49 8 8 17-20" fill="none" stroke="#ecfeff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <h3>Alles für heute gesichert!</h3>
        <p>${items.length ? `Deine ${items.length} ${items.length === 1 ? "Karte wartet" : "Karten warten"} nach dem Lernplan auf den nächsten Termin.` : "Deine Fehlerkarten erscheinen hier und helfen dir, Regeln dauerhaft zu festigen."}</p>
        <button type="button" class="duo-btn btn-blue" onclick="switchTab('lernpfad')">Zum Matchplan</button>
      </div>
    ` : ""}
    ${groups.length ? `
      <div class="mistake-groups">
        ${groups.map((group) => `
          <section class="mistake-group">
            <header class="mistake-group-heading">
              <div><h2>${escapeHtml(group.label)}</h2><span>${group.items.length} ${group.items.length === 1 ? "Aufgabe" : "Aufgaben"}</span></div>
              <button type="button" class="duo-btn btn-outline btn-sm" onclick="startWeaknessDrill('${escapeHtml(group.rootKey)}', false)">Themenrunde ▶</button>
            </header>
            <div class="mistakes-list">
              ${group.items.map((m) => `
                <article class="mistake-card ${m.nextReviewAt < getTodayStr() ? "is-overdue" : (m.stage === 3 ? "is-near-mastered" : "is-due")}">
                  <div class="mistake-top">
                    <span class="pill-badge ${m.classLevel === "vocab" || String(m.subId || "").startsWith("vocab:") ? "pill-blue" : "pill-green"}">${escapeHtml(getMistakeSourceLabel(m))}</span>
                    <div class="mistake-badges">
                      <span class="mistake-review-badge ${m.stage === 3 ? "is-near-mastered" : ""}">${escapeHtml(getMistakeStatusLabel(m))}</span>
                      <span class="mistake-count">${m.wrongCount || 1}× falsch</span>
                    </div>
                  </div>
                  <p class="mistake-prompt">${escapeHtml(m.question.prompt)}</p>
                  <div class="mistake-solution">Lösung: <strong>${escapeHtml(getExpectedAnswerText(m.question))}</strong></div>
                  ${m.question.userWrongAnswer !== undefined ? `<div class="mistake-user-answer">Deine Antwort: <span>${escapeHtml(m.question.userWrongAnswer)}</span></div>` : ""}
                  ${(m.question.why || m.question.explanation || m.ruleLabel || m.question.rule) ? `<p class="mistake-explanation">${escapeHtml(m.question.why || m.question.explanation || m.ruleLabel || m.question.rule)}</p>` : ""}
                  <div class="mistake-actions">
                    <button type="button" class="duo-btn btn-outline btn-sm" data-speak="${escapeHtml(m.question.prompt || m.question.answer || "")}" onclick="speakGermanWord(this.dataset.speak,this)" title="Aufgabe anhören" aria-label="Aufgabe anhören">🔊</button>
                    ${m.subId && !String(m.subId).startsWith("vocab:") && findSubtopicById(m.subId) ? `<button type="button" class="duo-btn btn-outline btn-sm" onclick="openTheorySubtopic('${escapeHtml(m.subId)}')">📖 Regel</button>` : ""}
                    <button type="button" class="duo-btn btn-blue btn-sm" onclick="retryMistake('${escapeHtml(m.key)}')">Nochmal üben</button>
                  </div>
                </article>
              `).join("")}
            </div>
          </section>
        `).join("")}
      </div>
    ` : ""}
  `;
}

function getMistakeSourceLabel(mistake) {
  const subId = String(mistake.subId || "");
  if (subId.startsWith("k6-") || subId.startsWith("k7-") || subId.startsWith("b2c1-")) {
    return getTrackMeta(getTrackFromModuleOrSubtopicId(subId)).label;
  }
  if (mistake.classLevel === "vocab" || subId.startsWith("vocab:")) {
    return mistake.topic || ({
      "vocab:verben-praep": "Verben mit Präpositionen",
      "vocab:unregelm-verben": "Unregelmäßige Verben",
      "vocab:artikel": "Artikel-Training"
    }[subId] || "Wortschatz-Training");
  }
  return mistake.topic || "Lernspiel";
}

function retryMistake(key) {
  const mistake = normalizeMistakeRecord(key, appState.mistakes[key]);
  if (!mistake || !mistake.question) return;
  startExerciseSession(mistake.subId || "weakness_drill", 1, [
    getMistakeDrillQuestion(mistake, key)
  ], mistake.topic || "Fehlertraining");
}

function getDateOffset(offset) {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return getLocalDateString(date);
}

function getLocalDateString(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

const STATISTICS_PERIODS = [
  { id: "today", label: "Heute", days: 1 },
  { id: "7-days", label: "7 Tage", days: 7 },
  { id: "30-days", label: "1 Monat", days: 30 },
  { id: "90-days", label: "3 Monate", days: 90 },
  { id: "180-days", label: "6 Monate", days: 180 }
];

function setStatisticsPeriod(periodId) {
  if (!STATISTICS_PERIODS.some((period) => period.id === periodId)) return;
  activeStatisticsPeriod = periodId;
  activeStatisticsSelection = null;
  renderCurrentTab();
}

function formatStatisticsDuration(seconds) {
  const minutes = Math.floor(seconds / 60);
  const hours = (minutes / 60).toLocaleString("de-DE", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  return `${minutes} Min. · ${hours} Std.`;
}

function selectStatisticsDay(index) {
  activeStatisticsSelection = index;
  renderCurrentTab();
}

function renderStatistics(container) {
  const period = STATISTICS_PERIODS.find((item) => item.id === activeStatisticsPeriod) || STATISTICS_PERIODS[1];
  const numberOrZero = (value) => Number.isFinite(Number(value)) ? Math.max(0, Number(value)) : 0;
  const allPeriodDays = Array.from({ length: 180 }, (_, index) => {
    const date = getDateOffset(index - 179);
    const raw = appState.dailyStats?.[date] || {};
    return {
      date,
      activeSeconds: numberOrZero(raw.activeSeconds),
      tasksTotal: numberOrZero(raw.tasksTotal),
      tasksCorrect: numberOrZero(raw.tasksCorrect),
      trainingsCompleted: numberOrZero(raw.trainingsCompleted),
      topics: raw.topics && typeof raw.topics === "object" && !Array.isArray(raw.topics) ? raw.topics : {},
      modes: raw.modes && typeof raw.modes === "object" && !Array.isArray(raw.modes) ? raw.modes : {}
    };
  });
  const days = allPeriodDays.slice(-period.days);
  const sumDays = (range) => range.reduce((totals, day) => ({
    activeSeconds: totals.activeSeconds + day.activeSeconds,
    tasksTotal: totals.tasksTotal + day.tasksTotal,
    tasksCorrect: totals.tasksCorrect + day.tasksCorrect,
    trainingsCompleted: totals.trainingsCompleted + day.trainingsCompleted
  }), { activeSeconds: 0, tasksTotal: 0, tasksCorrect: 0, trainingsCompleted: 0 });
  const totalsForDays = (rangeDays) => sumDays(allPeriodDays.slice(-rangeDays));
  const totals = sumDays(days);
  const formatTaskCount = (count) => `${count} ${count === 1 ? "Aufgabe" : "Aufgaben"}`;
  const unifiedPeriodSwitch = STATISTICS_PERIODS.map((item) => {
    const range = totalsForDays(item.days);
    return `<button type="button" class="statistics-period-tab ${item.id === period.id ? "is-selected" : ""}" aria-pressed="${item.id === period.id}" onclick="setStatisticsPeriod('${item.id}')">
      <span class="period-tab-label">${item.label}</span>
      <strong class="period-tab-val tabular-nums">${Math.floor(range.activeSeconds / 60)} Min.</strong>
    </button>`;
  }).join("");
  const aggregateDays = (ranges) => ranges.map((range) => ({
    ...sumDays(range),
    date: range[0].date,
    endDate: range[range.length - 1].date
  }));
  let chartDays = days;
  let chartGrouping = "days";
  if (period.id === "90-days") {
    chartGrouping = "weeks";
    chartDays = aggregateDays(Array.from({ length: Math.ceil(days.length / 7) }, (_, index) =>
      days.slice(index * 7, (index + 1) * 7)));
  } else if (period.id === "180-days") {
    chartGrouping = "months";
    const monthRanges = [];
    days.forEach((day) => {
      const month = day.date.slice(0, 7);
      const currentRange = monthRanges[monthRanges.length - 1];
      if (!currentRange || currentRange[0].date.slice(0, 7) !== month) monthRanges.push([day]);
      else currentRange.push(day);
    });
    chartDays = aggregateDays(monthRanges);
  }
  const chartDayMinutes = chartDays.map((day) => Math.floor(day.activeSeconds / 60));
  const rawMaxMin = Math.max(30, ...chartDayMinutes);
  const maxMinutes = Math.max(30, Math.ceil(rawMaxMin / 15) * 15);
  const selectedIndex = Math.min(
    Math.max(activeStatisticsSelection ?? chartDays.length - 1, 0),
    chartDays.length - 1
  );
  const selectedDay = chartDays[selectedIndex];
  const selectedMinutes = chartDayMinutes[selectedIndex] || 0;
  const selectedAccuracy = selectedDay.tasksTotal
    ? Math.round((selectedDay.tasksCorrect / selectedDay.tasksTotal) * 100)
    : 0;
  const formatShortDate = (date) => new Date(`${date}T12:00:00`).toLocaleDateString("de-DE", {
    weekday: "short", day: "2-digit", month: "2-digit"
  });
  const selectedDateLabel = selectedDay.endDate && selectedDay.endDate !== selectedDay.date
    ? `${formatShortDate(selectedDay.date)} – ${formatShortDate(selectedDay.endDate)}`
    : formatShortDate(selectedDay.date);
  const selectedSummary = `${formatTaskCount(selectedDay.tasksTotal)} · ${selectedAccuracy}% Genauigkeit · ${selectedDay.trainingsCompleted} Trainings`;
  const yTicks = [...new Set([0, 15, 30, ...(maxMinutes > 30 ? [maxMinutes] : [])])].sort((a, b) => a - b);
  const gridLines = yTicks.map((tick) => {
    const bottom = 38 + Math.round((tick / maxMinutes) * 182);
    return `<div class="activity-grid-line ${tick === 15 || tick === 30 ? "is-goal" : ""}" style="bottom:${bottom}px"><span>${tick}<small> Min.</small></span></div>`;
  }).join("");
  const labelIndexes = new Set();
  if (period.id === "30-days") {
    chartDays.forEach((_, index) => {
      if (index % 5 === 0 || index === chartDays.length - 1) labelIndexes.add(index);
    });
  } else if (period.id === "90-days") {
    chartDays.forEach((_, index) => {
      if (index % 2 === 0 || index === chartDays.length - 1) labelIndexes.add(index);
    });
  } else {
    chartDays.forEach((_, index) => labelIndexes.add(index));
  }
  const getChartLabel = (day, index) => {
    if (period.id === "today") return "";
    if (period.id === "7-days") {
      const date = new Date(`${day.date}T12:00:00`);
      return `<span>${date.toLocaleDateString("de-DE", { weekday: "short" })}</span><strong>${date.getDate()}</strong>`;
    }
    if (period.id === "180-days") {
      return new Date(`${day.date}T12:00:00`).toLocaleDateString("de-DE", { month: "short" });
    }
    if (period.id === "90-days") return new Date(`${day.endDate}T12:00:00`).toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit" });
    return labelIndexes.has(index) ? new Date(`${day.date}T12:00:00`).toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit" }) : "";
  };
  const todayGoalClass = selectedMinutes >= 30 ? "is-green" : selectedMinutes >= 15 ? "is-cyan" : selectedMinutes > 0 ? "is-amber" : "is-empty";
  const chart = period.id === "today"
    ? `<button type="button" class="today-meter-control" aria-label="Heute: ${selectedMinutes} Minuten, ${selectedSummary}" aria-pressed="true" onclick="selectStatisticsDay(0)">
        <span class="today-meter-scale"><span>0 Min.</span><span>15 Min.</span><span>30 Min.</span>${maxMinutes > 30 ? `<span>${maxMinutes} Min.</span>` : ""}</span>
        <span class="today-meter-track">
          <span class="today-meter-progress ${todayGoalClass}" style="width:${Math.min(100, (selectedMinutes / maxMinutes) * 100)}%"></span>
          <span class="today-meter-goal" style="left:${Math.min(100, (15 / maxMinutes) * 100)}%"></span>
          <span class="today-meter-goal is-high" style="left:${Math.min(100, (30 / maxMinutes) * 100)}%"></span>
        </span>
        <span class="today-meter-caption">Tagesziel · 15 Min. <span>30 Min.</span></span>
      </button>`
    : `<div class="activity-chart" style="--activity-columns:${chartDays.length}" aria-label="Lernminuten im Zeitraum ${period.label}">
        ${gridLines}
        <div class="activity-bars">
          ${chartDays.map((day, index) => {
            const minutes = chartDayMinutes[index];
            const height = minutes > 0 ? Math.max(4, Math.round((minutes / maxMinutes) * 100)) : 1;
            const goalClass = minutes >= 30 ? "is-green" : minutes >= 15 ? "is-cyan" : minutes > 0 ? "is-amber" : "is-empty";
            const rangeLabel = day.endDate && day.endDate !== day.date
              ? `${formatShortDate(day.date)} bis ${formatShortDate(day.endDate)}`
              : formatShortDate(day.date);
            return `<button type="button" class="activity-bar-column ${index === selectedIndex ? "is-selected" : ""} ${minutes > 0 ? "has-data" : ""}" aria-label="${escapeHtml(`${rangeLabel}: ${minutes} Minuten, ${formatTaskCount(day.tasksTotal)}, ${day.trainingsCompleted} Trainings`)}" aria-pressed="${index === selectedIndex}" onclick="selectStatisticsDay(${index})">
              <span class="activity-bar-value tabular-nums">${minutes || ""}</span>
              <span class="activity-bar ${goalClass}" style="height:${height}%"></span>
            </button>`;
          }).join("")}
        </div>
        <div class="activity-x-axis" style="--activity-columns:${chartDays.length}">
          ${chartDays.map((day, index) => `<span class="activity-axis-label ${labelIndexes.has(index) ? "" : "is-empty"}">${getChartLabel(day, index)}</span>`).join("")}
        </div>
      </div>`;
  const timelineDays = days.filter((day) => day.activeSeconds || day.tasksTotal || day.trainingsCompleted);
  const timeline = timelineDays.reverse().map((day) => {
    const accuracy = day.tasksTotal ? Math.round((day.tasksCorrect / day.tasksTotal) * 100) : 0;
    const topics = Object.keys(day.topics || {});
    const modeNames = { standard: "Standard-Mix", satzbau: "Satzbau-Trainer", schnell: "Schnell-Check", detektiv: "Fehler-Detektiv" };
    const modes = Object.keys(day.modes || {}).map((mode) => modeNames[mode] || mode);
    const chips = [...topics.map((item) => `<span class="stat-tag">${escapeHtml(item)}</span>`),
      ...modes.map((item) => `<span class="stat-tag mode-tag">${escapeHtml(item)}</span>`)];
    const minutes = Math.floor(day.activeSeconds / 60);
    const durationClass = minutes >= 30 ? "is-green" : minutes >= 15 ? "is-cyan" : minutes > 0 ? "is-sky" : "is-empty";
    const accuracyClass = day.tasksTotal === 0
      ? "is-no-tasks"
      : accuracy >= 100
        ? "is-perfect"
        : accuracy > 0
          ? "is-partial"
          : "is-zero";
    const accuracyLabel = day.tasksTotal === 0 ? "ohne Aufgaben" : `${accuracy}%`;
    const durationBar = Math.min(100, Math.round((minutes / 30) * 100));
    const activityLabel = minutes > 0 && day.tasksTotal === 0
      ? "Kurze Lernsitzung (ohne Aufgaben)"
      : minutes === 0 && day.tasksTotal === 0 && day.trainingsCompleted === 0
        ? "Keine Lernaktivität"
        : `${formatTaskCount(day.tasksTotal)} · ${accuracy}% Genauigkeit · ${day.trainingsCompleted} Trainings`;
    return `<article class="statistics-day ${durationClass}">
      <span class="statistics-day-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" role="img"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H11v16H6.5A2.5 2.5 0 0 0 4 21.5v-16Zm16 0A2.5 2.5 0 0 0 17.5 3H13v16h4.5A2.5 2.5 0 0 1 20 21.5v-16Z" fill="currentColor"/><path d="M8 7h1.5M14.5 7H16M8 11h1.5M14.5 11H16" stroke="var(--bg-card)" stroke-width="1.2" stroke-linecap="round"/></svg>
      </span>
      <div class="statistics-day-content">
        <strong>${escapeHtml(formatShortDate(day.date))}</strong>
        <span>${escapeHtml(activityLabel)}</span>
        <span class="statistics-day-duration-track" aria-label="${minutes} von 30 Minuten"><i style="width:${durationBar}%"></i></span>
      </div>
      <div class="statistics-day-result">
        <strong class="tabular-nums">${minutes} Min.</strong>
        <span class="statistics-accuracy-pill ${accuracyClass} tabular-nums">${accuracyLabel}</span>
        <span class="tabular-nums">${formatTaskCount(day.tasksTotal)}</span>
      </div>
      ${chips.length ? `<div class="statistics-tags">${chips.join("")}</div>` : ""}
    </article>`;
  }).join("");

  container.innerHTML = `
    <div class="section-head-card statistics-hero">
      <div><h1 class="page-heading">Statistik</h1><p class="page-sub">Deine Lernzeit, Aufgaben und Trainings im gewählten Zeitraum.</p></div>
      <svg class="statistics-hero-emblem" viewBox="0 0 96 96" aria-hidden="true">
        <defs>
          <linearGradient id="stat-emblem-bars" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stop-color="#34d399"/>
            <stop offset=".55" stop-color="#22d3ee"/>
            <stop offset="1" stop-color="#60a5fa"/>
          </linearGradient>
        </defs>
        <circle cx="48" cy="48" r="41" fill="rgba(255,255,255,.055)" stroke="rgba(165,243,252,.38)" stroke-width="1.5"/>
        <path d="M25 68V54h9v14h-9Zm16 0V42h9v26h-9Zm16 0V30h9v38h-9Z" fill="url(#stat-emblem-bars)" stroke="rgba(224,242,254,.9)" stroke-width="1"/>
        <path d="M21 72h54" stroke="#a5f3fc" stroke-width="2" stroke-linecap="round"/>
        <circle cx="70" cy="24" r="4" fill="#fbbf24" opacity=".95"/>
      </svg>
    </div>
    <div class="statistics-period-bar" role="group" aria-label="Statistikzeitraum und Vergleich">
      ${unifiedPeriodSwitch}
    </div>
    <section class="widget-card statistics-chart-card">
      <div class="statistics-chart-head">
        <h2>Aktivität · ${period.label}${chartGrouping === "weeks" ? " · Wochen" : chartGrouping === "months" ? " · Monate" : ""}</h2>
        <span class="chart-goal-legend tabular-nums"><span><i class="legend-emerald"></i>30+</span><span><i class="legend-cyan"></i>15–29</span><span><i class="legend-amber"></i>1–14</span><b>Ziele: 15 / 30 Min.</b></span>
      </div>
      <div class="statistics-selected-day" aria-live="polite">
        <strong class="tabular-nums">${selectedMinutes} Min.</strong>
        <span>${escapeHtml(selectedDateLabel)}</span>
        <small>${escapeHtml(selectedSummary)}</small>
      </div>
      ${chart}
    </section>
    <div class="statistics-metrics" aria-label="Zusammenfassung ${period.label}">
      <article class="statistics-metric metric-active">
        <span class="statistics-kpi-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 7v5l3.5 2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
        <span>Aktiv · ${period.label}</span><strong class="tabular-nums">${formatStatisticsDuration(totals.activeSeconds)}</strong>
      </article>
      <article class="statistics-metric metric-tasks">
        <span class="statistics-kpi-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3.5" y="4" width="17" height="16" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m7.5 12 3 3 6-7" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
        <span>Aufgaben gelöst</span><strong class="tabular-nums">${totals.tasksTotal}</strong>
      </article>
      ${(() => {
        const totalAccuracy = totals.tasksTotal ? Math.round((totals.tasksCorrect / totals.tasksTotal) * 100) : 0;
        const accuracyClass = totalAccuracy >= 80 ? "metric-accuracy-high" : totalAccuracy >= 50 ? "metric-accuracy-mid" : "metric-accuracy-low";
        return `<article class="statistics-metric ${accuracyClass}">
          <span class="statistics-kpi-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m8 12 2.5 2.5L16.5 8" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
          <span>Genauigkeit</span><strong class="tabular-nums">${totalAccuracy}%</strong>
          <i class="statistics-accuracy-progress"><b style="width:${Math.min(100, totalAccuracy)}%"></b></i>
        </article>`;
      })()}
      <article class="statistics-metric metric-training">
        <span class="statistics-kpi-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 20V9l6-4 6 4v11" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 20v-6h6v6M8 10h8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></span>
        <span>Trainings</span><strong class="tabular-nums">${totals.trainingsCompleted}</strong>
      </article>
    </div>
    <section class="widget-card statistics-timeline">
      <h2>Lernverlauf</h2>
      ${timeline || '<p class="statistics-empty">In diesem Zeitraum gibt es noch keine Lernaktivität.</p>'}
    </section>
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
    return "<b>Trainings & Pokale:</b><br>Die erforderliche Rundenzahl steht an jedem Unterthema. Ein Modul erhält den Pokal <b>🏆</b>, sobald alle freigeschalteten Unterthemen vollständig abgeschlossen sind.";
  }
  return `<b>Grammatik-Tipp zu „${escapeHtml(userText)}“:</b><br>Bestimme zuerst die Wortart oder Satzgliedfunktion (Subjekt, Prädikat, Objekt, Adverbiale, Nebensatz). Wenn du magst, nenne ein konkretes Thema wie <i>das/dass, Konjunktiv I, Konjunktiv II, Passiv, Satzglieder</i> oder <i>Kommasetzung</i> – ich erkläre es Schritt für Schritt!`;
}

function getCoachGrammarMatches(query) {
  const search = String(query || "").trim().toLocaleLowerCase("de");
  if (!search) return [];
  return getModulesByGrade("kl6").concat(getModulesByGrade("kl7")).flatMap((mod) =>
    mod.subtopics.map((sub) => ({ mod, sub, theory: getSubtopicTheoryData(sub, mod) }))
  ).filter(({ mod, sub, theory }) => {
    const examples = theory.examples.map((example) => [example.ok, example.bad, example.why].join(" ")).join(" ");
    const searchable = [
      mod.title, mod.goal, sub.title, sub.subtitle, sub.focus, sub.rule,
      theory.rule, theory.merksatz, examples, sub.signalWords, sub.signals
    ].join(" ").toLocaleLowerCase("de");
    return searchable.includes(search);
  });
}

function renderCoachGrammarResults(query = activeCoachGrammarSearch) {
  activeCoachGrammarSearch = query;
  const target = document.getElementById("coach-grammar-results");
  if (!target) return;
  const matches = getCoachGrammarMatches(query).slice(0, 30);
  target.innerHTML = !query.trim()
    ? '<div class="navigator-empty">Suche in Titel, Regeln, Merksätzen, Signalwörtern und Beispielen.</div>'
    : matches.length ? matches.map(({ mod, sub, theory }) => `
      <article class="coach-result-card">
        <div class="coach-result-heading"><span class="pill-badge pill-blue">${escapeHtml(mod.title)}</span><strong>${escapeHtml(sub.title)}</strong></div>
        <p>${escapeHtml(theory.merksatz || theory.rule || sub.subtitle || "").slice(0, 300)}</p>
        <div class="coach-result-actions">
          <button type="button" class="duo-btn btn-outline sm" onclick="openTheoryModal('${escapeHtml(sub.id)}')">📖 Theorie</button>
          <button type="button" class="duo-btn btn-green sm" onclick="startExerciseSession('${escapeHtml(sub.id)}')">⚡ Üben</button>
          <div class="coach-mode-links">
            <button type="button" onclick="startTrainingInMode('${escapeHtml(sub.id)}','standard')">Standard-Mix</button>
            <button type="button" onclick="startTrainingInMode('${escapeHtml(sub.id)}','satzbau')">Satzbau</button>
            <button type="button" onclick="startTrainingInMode('${escapeHtml(sub.id)}','schnell')">Schnell-Check</button>
            <button type="button" onclick="startTrainingInMode('${escapeHtml(sub.id)}','detektiv')">Fehler-Detektiv</button>
          </div>
        </div>
      </article>
    `).join("") : '<div class="navigator-empty">Keine passende Grammatik-Unterthemen gefunden.</div>';
}

function sanitizeCoachHtml(value) {
  const template = document.createElement("template");
  template.innerHTML = String(value || "");
  const allowedTags = new Set(["B", "BR", "I", "U"]);
  Array.from(template.content.querySelectorAll("*")).reverse().forEach((element) => {
    if (!allowedTags.has(element.tagName)) {
      element.replaceWith(document.createTextNode(element.textContent || ""));
      return;
    }
    Array.from(element.attributes).forEach((attribute) => element.removeAttribute(attribute.name));
  });
  return template.innerHTML;
}

function updateCoachVocabSearch(query) {
  activeCoachVocabSearch = query;
  const target = document.getElementById("coach-vocab-results");
  if (!target) return;
  const needle = query.trim().toLocaleLowerCase("de");
  const results = getAllVocabItems().filter((item) =>
    (activeCoachVocabCategory === "all" || item.themeCategory === activeCoachVocabCategory) &&
    (!needle || [item.term, item.definition, item.translation].some((value) => String(value || "").toLocaleLowerCase("de").includes(needle)))
  ).slice(0, 40);
  target.innerHTML = results.length ? results.map((item) => {
    const article = String(item.article || `${item.term} ${item.forms}`).match(/\b(der|die|das)\b/i);
    const articleClass = article ? `article-${article[1].toLowerCase()}` : "";
    const showArticle = article && !/^(der|die|das)\b/i.test(String(item.term));
    return `<article class="coach-vocab-card">
      <div class="coach-vocab-term ${articleClass}"><strong>${showArticle ? `<span class="article-label">${escapeHtml(article[1])}</span> ` : ""}${escapeHtml(item.term)}</strong>
        <button type="button" class="audio-mini-btn" data-speak="${escapeHtml(item.term)}" onclick="speakGermanWord(this.dataset.speak, this)" aria-label="Wort anhören">🔊</button>
      </div>
      ${item.forms ? `<div class="vocab-forms">${escapeHtml(item.forms)}</div>` : ""}
      <p>${escapeHtml(item.translation || item.definition)}</p>
      ${item.example ? `<small>„${escapeHtml(item.example)}“</small>` : ""}
      <span class="vocab-category-badge">${escapeHtml(item.themeCategory)}</span>
      <button type="button" class="vocab-lookup-btn" data-term="${escapeHtml(item.term)}" onclick="recordDictionaryLookup(this.dataset.term)">Wort nachschlagen</button>
    </article>`;
  }).join("") : '<div class="navigator-empty">Keine passenden Wörter gefunden.</div>';
}

function setCoachVocabCategory(category) {
  activeCoachVocabCategory = category;
  document.querySelectorAll(".coach-vocab-category").forEach((button) =>
    button.classList.toggle("active", button.dataset.category === category)
  );
  updateCoachVocabSearch(activeCoachVocabSearch);
}

function startTrainingInMode(subId, mode) {
  startExerciseSession(subId);
  if (pendingTrainingSession) chooseTrainingMode(mode);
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
  const hasRussianGlosses = getAllVocabItems().some((item) =>
    /[\u0400-\u04FF]/.test(String(item.translation || item.definition || ""))
  );

  container.innerHTML = `
    <div class="section-head-card coach-hero">
      <div>
        <h1 class="page-heading">KI-Grammatik-Coach</h1>
        <p class="page-sub">Sofortige Hilfe zu Rechtschreibung, Zeichensetzung, Grammatik und Textsorten.</p>
      </div>
      <svg class="coach-hero-emblem" viewBox="0 0 96 96" aria-hidden="true">
        <defs><linearGradient id="coach-spark-gradient" x1="12" y1="12" x2="84" y2="84" gradientUnits="userSpaceOnUse"><stop stop-color="#34d399"/><stop offset=".55" stop-color="#22d3ee"/><stop offset="1" stop-color="#38bdf8"/></linearGradient></defs>
        <circle cx="48" cy="48" r="39" fill="rgba(6,95,70,.38)" stroke="#99f6e4" stroke-width="2"/>
        <path d="M24 27h48v35H43L31 71V62h-7Z" fill="#0f766e" stroke="url(#coach-spark-gradient)" stroke-width="3" stroke-linejoin="round"/>
        <path d="M70 16l3.4 7.6L81 27l-7.6 3.4L70 38l-3.4-7.6L59 27l7.6-3.4Z" fill="#fbbf24"/>
        <path d="M35 43h26M35 51h18" stroke="#ecfeff" stroke-width="4" stroke-linecap="round"/>
      </svg>
      <button type="button" class="duo-btn btn-outline sm coach-clear-button" onclick="appState.chatHistory=[]; saveState(true); renderCurrentTab();">Chat leeren</button>
    </div>

    <section class="coach-navigator coach-navigator-grammar">
      <h2>Grammatik-Navigator</h2>
      <div class="coach-search-wrap"><span class="coach-search-icon" aria-hidden="true">⌕</span><input type="search" class="vocab-search-input" placeholder="Thema, Regel, Merksatz, Signalwort oder Beispiel suchen..." value="${escapeHtml(activeCoachGrammarSearch)}" oninput="renderCoachGrammarResults(this.value)" /></div>
      <div id="coach-grammar-results" class="coach-results-list"></div>
    </section>

    <section class="coach-navigator coach-navigator-vocab">
      <h2>Wörterbuch-Schnellsuche</h2>
      <div class="coach-search-wrap"><span class="coach-search-icon" aria-hidden="true">⌕</span><input type="search" class="vocab-search-input" placeholder="Deutsches Wort oder russische Übersetzung suchen..." value="${escapeHtml(activeCoachVocabSearch)}" oninput="updateCoachVocabSearch(this.value)" /></div>
      ${hasRussianGlosses ? "" : '<p class="page-sub">Im vorhandenen Wörterbuch sind noch keine russischen Übersetzungen hinterlegt; aktuell wird nach deutschen Wörtern und Bedeutungen gesucht.</p>'}
      <div class="coach-quick-row coach-vocab-categories">
        <button type="button" class="cat-chip coach-vocab-category ${activeCoachVocabCategory === "all" ? "active" : ""}" data-category="all" onclick="setCoachVocabCategory('all')">Alle</button>
        ${VOCAB_THEME_CATEGORIES.map((category) => `<button type="button" class="cat-chip coach-vocab-category ${activeCoachVocabCategory === category ? "active" : ""}" data-category="${escapeHtml(category)}" onclick="setCoachVocabCategory('${escapeHtml(category)}')">${escapeHtml(category)}</button>`).join("")}
      </div>
      <div id="coach-vocab-results" class="coach-vocab-results"></div>
    </section>

    <div class="coach-quick-row">
      ${quickPrompts.map((qp) => `
        <button type="button" class="cat-chip" onclick="sendCoachMessage('${escapeHtml(qp).replace(/'/g, "\\'")}')">${escapeHtml(qp)}</button>
      `).join("")}
    </div>

    <div class="coach-chat-box">
      <div class="coach-messages" id="coach-messages">
        ${appState.chatHistory.map((m) => `
          <div class="chat-bubble ${m.role === "user" ? "is-user" : "is-bot"}">
            ${m.role === "user" ? escapeHtml(m.text) : sanitizeCoachHtml(m.html)}
          </div>
        `).join("")}
      </div>
      <form class="coach-input-form" onsubmit="event.preventDefault(); const inp=document.getElementById('coach-input'); sendCoachMessage(inp.value); inp.value='';">
        <input type="text" id="coach-input" class="coach-input" placeholder="Stelle eine Frage zur deutschen Grammatik oder Rechtschreibung..." autocomplete="off" />
        <button type="submit" class="duo-btn btn-green">Senden</button>
      </form>
    </div>
  `;

  renderCoachGrammarResults(activeCoachGrammarSearch);
  updateCoachVocabSearch(activeCoachVocabSearch);
  const msgList = document.getElementById("coach-messages");
  if (msgList) msgList.scrollTop = msgList.scrollHeight;
}

function sendCoachMessage(text) {
  const clean = String(text || "").trim();
  if (!clean) return;
  playUiSound("click");
  appState.chatHistory.push({ role: "user", text: clean });
  appState.chatHistory.push({ role: "assistant", html: generateCoachReply(clean) });
  appState.dino.stats.kiQuestions += 1;
  checkAchievements();
  saveState(true);
  renderKiCoach(document.getElementById("main-view"));
}

// --------------------------------------------------------------------------
// Profil und Admin (Code-Wechsel, Cloud-Sync, Export/Import)
// --------------------------------------------------------------------------
function getMasteredTopicCount() {
  return getSchoolModules().flatMap((mod) => mod.subtopics || [])
    .filter((sub) => isSubtopicCompleted(sub)).length;
}

function getB2C1Progress() {
  const chapters = getB2C1Modules().flatMap((mod) => mod.subtopics || []);
  return {
    completed: chapters.filter((sub) => isSubtopicCompleted(sub)).length,
    ready: chapters.filter((sub) => !isSubtopicPlanned(sub)).length,
    total: chapters.length
  };
}

function recordTheoryRead(id) {
  if (!id) return;
  const before = appState.dino.stats.openedTheoryIds.length;
  appState.dino.stats.openedTheoryIds = [...new Set([...appState.dino.stats.openedTheoryIds, String(id)])];
  if (appState.dino.stats.openedTheoryIds.length !== before) {
    touchDino();
    checkAchievements();
    saveState(true);
  }
}

function recordDictionaryLookup(id) {
  const key = String(id || "").trim().toLocaleLowerCase("de-DE");
  if (!key) return;
  const before = appState.dino.stats.dictLookupIds.length;
  appState.dino.stats.dictLookupIds = [...new Set([...appState.dino.stats.dictLookupIds, key])];
  appState.dino.stats.dictLookups = appState.dino.stats.dictLookupIds.length;
  if (appState.dino.stats.dictLookupIds.length !== before) {
    touchDino();
    checkAchievements();
    saveState(true);
  }
}

function recordVocabMastery(id) {
  const key = String(id || "").trim().toLocaleLowerCase("de-DE").replace(/^(der|die|das)\s+/i, "");
  if (!key) return;
  const before = appState.dino.stats.learnedWordIds.length;
  appState.dino.stats.learnedWordIds = [...new Set([...appState.dino.stats.learnedWordIds, key])];
  if (appState.dino.stats.learnedWordIds.length !== before) {
    touchDino();
    checkAchievements();
  }
}

function recordCompletedRound({ total, wrong, grammar = false, rescue = false, perfectEligible = true } = {}) {
  appState.dino.stats.roundsCompleted += 1;
  if (grammar) appState.dino.stats.grammatikRounds += 1;
  if (rescue) appState.dino.stats.rescueCompleted += 1;
  if (perfectEligible && Number(total) >= 1 && Number(wrong) === 0) {
    appState.dino.stats.perfectRounds += 1;
  }
  touchDino();
  checkAchievements();
}

function getCurriculumSubtopicCount() {
  return (typeof MODULES !== "undefined" && Array.isArray(MODULES))
    ? MODULES.reduce((sum, module) => sum + (Array.isArray(module.subtopics) ? module.subtopics.length : 0), 0)
    : 71;
}

function getTotalActiveSeconds() {
  return Object.values(appState.dailyStats || {}).reduce((sum, day) => sum + (Number(day.activeSeconds) || 0), 0);
}

function getCurriculumAchievementProgress() {
  const modules = typeof MODULES !== "undefined" && Array.isArray(MODULES) ? MODULES : [];
  const completedModules = modules.filter(isModuleMastered);
  const grades = ["6", "7"];
  return {
    subtopics: modules.reduce((sum, mod) => sum + (Array.isArray(mod.subtopics)
      ? mod.subtopics.filter((sub) => isSubtopicCompleted(sub)).length
      : 0), 0),
    modules: completedModules.length,
    classComplete: grades.some((grade) => {
      const gradeModules = modules.filter((mod) => String(mod.grade) === grade || String(mod.id).startsWith(`k${grade}-`));
      return gradeModules.length > 0 && gradeModules.every(isModuleMastered);
    }) ? 1 : 0
  };
}

function getAchievementMetricValues() {
  const stats = appState.dino?.stats || {};
  const curriculum = getCurriculumAchievementProgress();
  const legacyRounds = Object.values(appState.completedTrainings || {}).reduce((sum, rounds) =>
    sum + (Array.isArray(rounds) ? rounds.length : 0), 0
  );
  const legacyErrorsFixed = Object.values(appState.mistakes || {}).filter((mistake) =>
    mistake?.stage === "mastered"
  ).length;
  return {
    xp: Math.max(0, Number(appState.xp) || 0),
    vocab: new Set(stats.learnedWordIds || []).size,
    subtopics: curriculum.subtopics,
    modules: curriculum.modules,
    classComplete: curriculum.classComplete,
    chests: new Set(appState.claimedPathChests || []).size,
    roundsCompleted: Math.max(legacyRounds, Number(stats.roundsCompleted) || 0),
    perfectRounds: Math.max(Number(appState.perfectRounds) || 0, Number(stats.perfectRounds) || 0),
    grammatikRounds: Math.max(legacyRounds, Number(stats.grammatikRounds) || 0),
    streak: Math.max(0, Number(appState.streak) || 0),
    dailyGoals: new Set(stats.dailyGoalDates || []).size,
    errorsFixed: Math.max(legacyErrorsFixed, Number(stats.errorsFixed) || 0),
    rescueCompleted: Math.max(0, Number(stats.rescueCompleted) || 0),
    theory: new Set(stats.openedTheoryIds || []).size,
    kiQuestions: Math.max(0, Number(stats.kiQuestions) || 0),
    dictLookups: new Set(stats.dictLookupIds || []).size
  };
}

function checkAchievements() {
  appState.dino = DinoCore.migrateDino(appState.xp, appState.dino);
  let iteration = 0;
  let changed = false;
  let openedThisPass = false;
  const notifications = [];
  do {
    openedThisPass = processLeaguePromotion(false);
    const metrics = getAchievementMetricValues();
    ALL_ACHIEVEMENT_TROPHIES.forEach((trophy) => {
      const unlocked = appState.dino.unlocked.trophies.includes(trophy.id);
      const claimed = appState.dino.claimedTrophyBonuses.includes(trophy.id);
      if (unlocked || claimed) {
        if (!unlocked) appState.dino.unlocked.trophies.push(trophy.id);
        if (!claimed) appState.dino.claimedTrophyBonuses.push(trophy.id);
        if (!unlocked || !claimed) changed = true;
        return;
      }
      if ((Number(metrics[trophy.metric]) || 0) < trophy.target) return;
      appState.dino.unlocked.trophies = [...new Set([...appState.dino.unlocked.trophies, trophy.id])];
      appState.dino.claimedTrophyBonuses = [...new Set([...appState.dino.claimedTrophyBonuses, trophy.id])];
      window.awardXP(trophy.bonusXP, false, { countsForDailyGoal: false, skipAchievementCheck: true, skipSave: true });
      notifications.push({
        id: trophy.id,
        kind: "trophy",
        title: trophy.title,
        message: trophy.congratsMessage.replace("Daniel", appState.studentName || "Daniel"),
        rarity: trophy.rarity,
        bonusXP: trophy.bonusXP
      });
      openedThisPass = true;
    });
    changed = changed || openedThisPass;
    iteration += 1;
  } while (openedThisPass && iteration < 10);
  notifications.slice(0, 2).forEach(enqueueAwardNotification);
  if (notifications.length > 2) {
    enqueueAwardNotification({
      kind: "trophy",
      title: "Weitere Pokale",
      message: `${notifications.length - 2} weitere Pokale gesammelt! Schau im Pokalschrank nach.`,
      rarity: "bronze",
      bonusXP: 0
    });
  }
  if (changed) {
    touchDino();
    updateShellStats();
    saveState(true);
  }
  return changed;
}

function getAchievementStatuses() {
  const metrics = getAchievementMetricValues();
  return ALL_ACHIEVEMENT_TROPHIES.map((trophy) => ({
    ...trophy,
    progress: Math.min(trophy.target, Math.max(0, Number(metrics[trophy.metric]) || 0)),
    condition: appState.dino.unlocked.trophies.includes(trophy.id)
  }));
}

function setDailyGoal(goal) {
  const value = Number(goal);
  if (!DAILY_GOAL_XP_OPTIONS.includes(value)) return;
  appState.dailyGoalXp = value;
  saveState(true);
  renderCurrentTab();
}

function renderTrophyGallery() {
  const metrics = getAchievementMetricValues();
  const leagueCards = FOOTBALL_LEAGUES.slice(1).map((league) => ({
    id: `league:${league.tier}`,
    title: league.trophy,
    category: "Ligen",
    rarity: league.tier === 7 ? "gold" : league.tier >= 5 ? "silver" : "bronze",
    target: league.xp,
    progress: Math.min(appState.xp, league.xp),
    conditionText: `${league.xp.toLocaleString("de-DE")} XP`,
    unit: "XP",
    bonusXP: null,
    condition: appState.dino.unlocked.trophies.includes(league.trophy),
    wide: league.tier === 7
  }));
  const achievementCards = getAchievementStatuses().map((trophy) => ({
    ...trophy,
    condition: appState.dino.unlocked.trophies.includes(trophy.id)
  }));
  const cards = [...leagueCards, ...achievementCards];
  return cards.map((trophy) => {
    const earned = Boolean(trophy.condition);
    const unit = trophy.metric === "xp" ? "XP"
      : trophy.metric === "vocab" ? "Wörter"
      : trophy.metric === "subtopics" ? (trophy.target === 1 ? "Unterthema" : "Unterthemen")
      : trophy.metric === "modules" ? (trophy.target === 1 ? "Etappe" : "Etappen")
      : trophy.metric === "chests" ? (trophy.target === 1 ? "Bonus" : "Boni")
      : trophy.metric === "roundsCompleted" || trophy.metric === "grammatikRounds" || trophy.metric === "perfectRounds" ? (trophy.target === 1 ? "Runde" : "Runden")
      : trophy.metric === "streak" ? (trophy.target === 1 ? "Tag" : "Tage")
      : trophy.metric === "errorsFixed" ? "Fehler"
      : trophy.metric === "rescueCompleted" ? (trophy.target === 1 ? "Rettung" : "Rettungen")
      : trophy.metric === "theory" ? (trophy.target === 1 ? "Einheit" : "Einheiten")
      : trophy.metric === "kiQuestions" ? (trophy.target === 1 ? "Frage" : "Fragen")
      : trophy.metric === "dictLookups" ? "Wörter"
      : trophy.metric === "dailyGoals" ? (trophy.target === 1 ? "Tag" : "Tage")
      : trophy.metric === "classComplete" ? "Klasse"
      : trophy.unit || "";
    const progress = trophy.progress ?? metrics[trophy.metric] ?? 0;
    const pct = Math.max(0, Math.min(100, Math.round((progress / Math.max(1, trophy.target)) * 100)));
    const title = escapeHtml(trophy.title);
    return `<article class="achievement-trophy-card rarity-${escapeHtml(trophy.rarity)} ${earned ? "is-earned" : "is-locked"} ${trophy.wide ? "is-wide" : ""}" data-trophy-category="${escapeHtml(trophy.category)}" ${activeTrophyFilter !== "Alle" && trophy.category !== activeTrophyFilter ? "hidden" : ""} ${earned ? `role="button" tabindex="0" onclick="replayTrophy('${escapeHtml(trophy.id)}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();replayTrophy('${escapeHtml(trophy.id)}')}"` : ""}>
      <span class="achievement-rarity">${escapeHtml(trophy.rarity[0].toUpperCase() + trophy.rarity.slice(1))}</span>
      <div class="achievement-trophy-icon">${trophySvg()}</div>
      <strong>${title}</strong>
      <span class="achievement-reward">${trophy.bonusXP === null ? "Liga-Pokal" : `+${trophy.bonusXP} XP`}</span>
      <span class="achievement-condition">${escapeHtml(trophy.conditionText)}</span>
      ${earned
        ? '<span class="achievement-collected">✓ Gesammelt</span>'
        : `<div class="achievement-progress-copy"><span>${Math.min(progress, trophy.target).toLocaleString("de-DE")} / ${trophy.target.toLocaleString("de-DE")} ${escapeHtml(unit)}</span><i><b style="--achievement-progress:${pct}%"></b></i></div>`}
      <button type="button" class="audio-mini-btn achievement-audio" onclick="event.stopPropagation();speakGermanWord('${title.replace(/'/g, "\\'")}')" aria-label="${title} anhören">🔊</button>
    </article>`;
  }).join("");
}

let activeTrophyFilter = "Alle";

function setTrophyFilter(filter) {
  activeTrophyFilter = String(filter || "Alle");
  document.querySelectorAll(".trophy-filter-chip").forEach((button) =>
    button.classList.toggle("active", button.dataset.filter === activeTrophyFilter)
  );
  document.querySelectorAll(".achievement-trophy-card").forEach((card) => {
    card.hidden = activeTrophyFilter !== "Alle" && card.dataset.trophyCategory !== activeTrophyFilter;
  });
}

function replayTrophy(id) {
  const trophy = ALL_ACHIEVEMENT_TROPHIES.find((item) => item.id === id);
  if (trophy) {
    enqueueAwardNotification({
      id,
      kind: "trophy",
      title: trophy.title,
      message: trophy.congratsMessage.replace("Daniel", appState.studentName || "Daniel"),
      rarity: trophy.rarity,
      bonusXP: trophy.bonusXP
    });
    return;
  }
  const league = FOOTBALL_LEAGUES.find((item) => `league:${item.tier}` === id);
  if (league) showDinoPromotion(league);
}

function renderProfil(container) {
  const goalOptions = [
    { xp: 240, label: "Locker" },
    { xp: 480, label: "Standard" },
    { xp: 720, label: "Gymnasium-Pro" },
    { xp: 960, label: "Champions-Modus" }
  ];
  const tier = DinoCore.currentLeagueTier(appState.xp);
  const league = FOOTBALL_LEAGUES[tier];
  const next = FOOTBALL_LEAGUES[tier + 1];
  const rating = DinoCore.ovr(appState.dino);
  const stars = DinoCore.championStars(appState.xp);
  const trophyIds = new Set([
    ...FOOTBALL_LEAGUES.slice(1).map((entry) => entry.trophy),
    ...ALL_ACHIEVEMENT_TROPHIES.map((entry) => entry.id)
  ]);
  const trophies = new Set(appState.dino.unlocked.trophies.filter((id) => trophyIds.has(id))).size;
  const joker = appState.dino.streakFreeze.count;
  const profile = window.currentAuthProfile;
  const displayName = profile?.displayName || appState.studentName || "";
  const roleBadge = profile?.badge || "";
  const b2c1Progress = getB2C1Progress();
  const hasB2C1Progress = activePathGrade === "b2c1" || b2c1Progress.completed > 0;
  const adminButton = profile?.role === "admin"
    ? `<button type="button" class="duo-btn btn-outline" onclick="switchTab('admin')">⚙ Admin</button>`
    : "";

  container.innerHTML = `
    <div class="section-head-card profile-hero">
      <div>
        <h1 class="page-heading">Profil</h1>
        <p class="page-sub">Hallo, ${escapeHtml(displayName)}! ${appState.xp.toLocaleString("de-DE")} XP · ${formatDayCount(appState.streak)} Serie</p>
      </div>
      ${adminButton}
      <svg class="profile-hero-emblem" viewBox="0 0 96 96" aria-hidden="true">
        <defs>
          <linearGradient id="profile-emblem-gradient" x1="18" y1="12" x2="78" y2="84" gradientUnits="userSpaceOnUse">
            <stop stop-color="#67e8f9"/>
            <stop offset=".55" stop-color="#818cf8"/>
            <stop offset="1" stop-color="#fde68a"/>
          </linearGradient>
        </defs>
        <circle cx="48" cy="48" r="41" fill="rgba(15,23,42,.38)" stroke="rgba(224,242,254,.72)" stroke-width="2"/>
        <path d="M48 17l24 9v18c0 16-9.5 28-24 35-14.5-7-24-19-24-35V26l24-9Z" fill="rgba(30,64,175,.62)" stroke="url(#profile-emblem-gradient)" stroke-width="3" stroke-linejoin="round"/>
        <circle cx="48" cy="40" r="9" fill="#e0f2fe" stroke="#a5b4fc" stroke-width="2"/>
        <path d="M34 64c3-10 8-14 14-14s11 4 14 14" fill="#c4b5fd" stroke="#ede9fe" stroke-width="2" stroke-linejoin="round"/>
        <path d="M48 26v7M48 50v16" stroke="#fde68a" stroke-width="2" stroke-linecap="round"/>
      </svg>
    </div>

    <section class="widget-card profile-account-card">
      <div class="profile-account-head">
        <span class="profile-account-avatar" style="background:${profile?.avatarColor || "#22c55e"};color:${profile?.avatarTextColor || "#111814"}">${escapeHtml(profile?.avatarLetter || "")}</span>
        <div>
          <span class="profile-account-name">${escapeHtml(displayName)}</span>
          <span class="pill-badge pill-gray">${escapeHtml(roleBadge)}</span>
        </div>
      </div>
      <button type="button" class="duo-btn btn-outline" onclick="window.logoutUser()">Abmelden / Profil wechseln</button>
      <form id="change-password-form" class="auth-password-form form-stack" autocomplete="off">
        <h3>Passwort ändern</h3>
        <label class="form-label" for="change-password-current">Aktuelles Passwort</label>
        <input id="change-password-current" type="password" class="gap-text-input" autocomplete="current-password" required />
        <label class="form-label" for="change-password-new">Neues Passwort</label>
        <input id="change-password-new" type="password" class="gap-text-input" autocomplete="new-password" minlength="6" required />
        <label class="form-label" for="change-password-confirm">Neues Passwort bestätigen</label>
        <input id="change-password-confirm" type="password" class="gap-text-input" autocomplete="new-password" minlength="6" required />
        <div id="change-password-feedback" class="auth-error-banner" role="status" hidden></div>
        <button type="submit" class="duo-btn btn-blue">Passwort speichern</button>
      </form>
    </section>

    <section class="player-profile-card">
      <div class="player-card-portrait"><img src="assets/dino-welcome.webp" alt="Dino" onerror="replaceDinoImage(this)" /></div>
      <div class="player-card-copy">
        <span class="player-rarity">Fußball-Karriere</span>
        <h2>${appState.xp.toLocaleString("de-DE")} Gesamt-XP</h2>
        <div class="player-rating"><span>Form</span><strong>${rating}</strong><span>OVR</span></div>
        <p>🛡 ${escapeHtml(league.name)} · 🏆 ${trophies} Pokale · 🔥 ${formatDayCount(appState.streak)}${stars ? ` · ${"★".repeat(stars)}` : ""}</p>
        <p class="player-near-miss">${next ? `Noch ${Math.max(0, next.xp - appState.xp).toLocaleString("de-DE")} XP bis ${escapeHtml(next.name)}` : `${DinoCore.championStars(appState.xp)} Champions-Sterne`}</p>
      </div>
    </section>

    <section class="widget-card profile-goal-card">
      <h2>Tagesziel & Fußball-Liga</h2>
      <div class="goal-choice-row">${goalOptions.map((option) => `
        <button type="button" class="cat-chip ${appState.dailyGoalXp === option.xp ? "active" : ""}" onclick="setDailyGoal(${option.xp})">${option.xp} XP · ${option.label}</button>
      `).join("")}</div>
      <div class="profile-league-row"><strong>${tier === 7 ? "🏆" : "🛡️"} ${escapeHtml(league.name)}</strong>
        <span class="league-progress large" title="Aufstieg" style="--league-progress:${next ? Math.max(0, Math.min(100, Math.round(((appState.xp - league.xp) / (next.xp - league.xp)) * 100))) : 100}%"></span>
        <span>${next ? `${Math.max(0, next.xp - appState.xp).toLocaleString("de-DE")} XP bis ${escapeHtml(next.name)}` : `${DinoCore.championStars(appState.xp)} ★`}</span>
        <span>${appState.todayXp.toLocaleString("de-DE")} / ${appState.dailyGoalXp.toLocaleString("de-DE")} XP heute · ${getMasteredTopicCount()} / ${getCurriculumSubtopicCount()} Themen gemeistert</span>
        ${hasB2C1Progress ? `<span class="profile-b2c1-progress">· B2/C1: ${b2c1Progress.completed} gemeistert · ${b2c1Progress.ready}/${b2c1Progress.total} Kapitel bereit</span>` : ""}
      </div>
    </section>

    <section class="widget-card league-section" id="profile-leagues">
      <div class="league-hero">
        <div><span class="player-rarity">Ligen &amp; Pokale</span><h2>${escapeHtml(league.name)}</h2><p>${appState.xp.toLocaleString("de-DE")} Gesamt-XP</p></div>
        <strong>${stars ? "★".repeat(stars) : "⚽"}</strong>
      </div>
      <div class="league-road">${FOOTBALL_LEAGUES.map((entry) => `
        <article class="${tier >= entry.tier ? "is-reached" : "is-locked"}">
          <span>${entry.tier + 1}</span>
          <div><b>${escapeHtml(entry.name)}</b><small>${entry.xp.toLocaleString("de-DE")} XP</small></div>
          <i>${tier >= entry.tier ? "✓" : "🔒"}</i>
        </article>
      `).join("")}</div>
      <div class="pokalschrank-head">
        <div><h3 id="profile-pokalschrank" class="profile-scroll-target">Pokalschrank</h3><span>${trophies} / ${trophyIds.size} Pokale gesammelt</span></div>
        <div class="pokalschrank-progress"><i style="--pokalschrank-progress:${Math.round((trophies / trophyIds.size) * 100)}%"></i></div>
      </div>
      <div class="trophy-filter-row" aria-label="Pokale filtern">
        ${["Alle", "Ligen", "Wortschatz", "Lernpfad", "Training", "Streak", "Fehler", "Extra"].map((filter) =>
          `<button type="button" class="cat-chip trophy-filter-chip ${activeTrophyFilter === filter ? "active" : ""}" data-filter="${filter}" onclick="setTrophyFilter('${filter}')">${filter}</button>`
        ).join("")}
      </div>
      <div class="achievement-trophy-grid">${renderTrophyGallery()}</div>
    </section>

    <section class="widget-card profile-extras">
      <div><h3>Spielfrei-Joker</h3><p>${joker ? "Aktiv (1/1) · schützt deinen Streak bei einem freien Tag." : "Zurzeit kein aktiver Schutz."}</p></div>
      <button type="button" class="duo-btn btn-outline" onclick="showDailyGreeting(true)">Anstoß wieder zeigen</button>
    </section>
  `;
  const passwordForm = document.getElementById("change-password-form");
  if (passwordForm) {
    passwordForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const current = document.getElementById("change-password-current");
      const newPassword = document.getElementById("change-password-new");
      const confirmPassword = document.getElementById("change-password-confirm");
      const feedback = document.getElementById("change-password-feedback");
      if (typeof window.changePassword !== "function") return;
      const error = await window.changePassword(current?.value || "", newPassword?.value || "", confirmPassword?.value || "");
      if (feedback) {
        feedback.hidden = false;
        feedback.textContent = error || "Passwort wurde erfolgreich geändert.";
        feedback.classList.toggle("auth-success-banner", !error);
      }
      if (!error) {
        if (current) current.value = "";
        if (newPassword) newPassword.value = "";
        if (confirmPassword) confirmPassword.value = "";
      }
    });
  }
}

function renderAdmin(container) {
  const known = listKnownProfiles();
  const cfg = appState.syncConfig || DEFAULT_SYNC_CONFIG;
  container.innerHTML = `
    <div class="section-head-card">
      <div><h1 class="page-heading">Admin</h1><p class="page-sub">Systemeinstellungen · aktiver Code ${escapeHtml(appState.profileCode)}</p></div>
    </div>
    <section class="widget-card activity-admin-overview" id="admin-profile-overview">
      <div class="widget-header">
        <div><h3>Profil-Übersicht (5 Konten)</h3><p class="widget-desc">Nur lesen · Übersicht über alle Profile</p></div>
        <button type="button" class="duo-btn btn-outline" id="admin-profile-refresh">Aktualisieren</button>
      </div>
      <div id="admin-profile-overview-body">
        <div class="empty-state activity-empty"><strong>Profile werden geladen…</strong></div>
      </div>
    </section>
    <div class="profile-grid admin-grid">
      <section class="widget-card" id="admin-cloud-card">
        <div class="widget-header"><h3>Cloud-Synchronisation</h3><span class="pill-badge pill-gray" id="sync-status-pill">• Lokal aktiv</span></div>
        <p class="widget-desc">REST-/Webhook-Endpunkt und sicherer Abgleich für ${escapeHtml(appState.profileCode)}.</p>
        <div class="form-stack">
          <label class="form-label" for="sync-endpoint-input">Endpoint-URL</label>
          <input type="url" id="sync-endpoint-input" class="gap-text-input" value="${escapeHtml(cfg.endpoint || "")}" />
          <label class="form-label" for="sync-apikey-input">API-Key (optional)</label>
          <input type="password" id="sync-apikey-input" class="gap-text-input" value="${escapeHtml(cfg.apiKey || "")}" />
          <label class="checkbox-row"><input type="checkbox" id="sync-auto-input" ${cfg.autoSync ? "checked" : ""} /><span>Nach jedem Training automatisch synchronisieren</span></label>
          <div class="widget-action-row"><button type="button" class="duo-btn btn-blue flex-1" onclick="saveSyncSettings()">Speichern</button><button type="button" class="duo-btn btn-outline" onclick="syncNow(false)">Jetzt abgleichen</button></div>
        </div>
      </section>
      <section class="widget-card">
        <h3>Backup & Daten</h3>
        <div class="widget-action-row">
          <button type="button" class="duo-btn btn-outline flex-1" onclick="exportProgressJson()">JSON exportieren</button>
          <button type="button" class="duo-btn btn-blue flex-1" onclick="document.getElementById('progress-import-file').click()">Fortschritt importieren (.json)</button>
          <button type="button" class="duo-btn btn-coral-soft" onclick="resetCurrentProfile()">Profil zurücksetzen</button>
        </div>
      </section>
    </div>`;
  window.ActivityTracker?.renderAdminOverview?.(container);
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
  saveState(true);
  showToast("Synchronisations-Einstellungen gespeichert.", "success");
  syncNow(false);
}

function exportProgressJson() {
  const backup = {
    signature: BACKUP_SIGNATURE,
    version: 1,
    exportedAt: new Date().toISOString(),
    profileCode: appState.profileCode,
    state: appState
  };
  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `daniel-deutschcoach-backup-${getTodayStr()}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast("Fortschritt als JSON exportiert.", "success");
}

function validateProgressBackup(value) {
  const isRecord = (item) => item !== null && typeof item === "object" && !Array.isArray(item);
  if (!isRecord(value) || value.signature !== BACKUP_SIGNATURE || value.version !== 1 ||
      typeof value.exportedAt !== "string" || !Number.isFinite(Date.parse(value.exportedAt)) ||
      !isRecord(value.state)) {
    return "Das ist keine gültige Daniel DeutschCoach-Sicherungsdatei.";
  }
  const state = value.state;
  if (typeof state.profileCode !== "string" || value.profileCode !== state.profileCode ||
      sanitizeProfileCode(state.profileCode) !== state.profileCode ||
      !Number.isFinite(state.xp) || state.xp < 0 ||
      !Number.isFinite(state.streak) || state.streak < 0 ||
      !Number.isFinite(state.todayXp) || state.todayXp < 0 ||
      (state.resetAt !== undefined && (!Number.isFinite(state.resetAt) || state.resetAt < 0)) ||
      (state.claimedPathChests !== undefined && (!Array.isArray(state.claimedPathChests) ||
        state.claimedPathChests.some((id) => typeof id !== "string" || !/^(?:k[67]|b2c1):[a-z0-9_-]+$/i.test(id)))) ||
      (state.dino !== undefined && !isRecord(state.dino)) ||
      !DAILY_GOAL_XP_OPTIONS.includes(state.dailyGoalXp) ||
      (state.gradeFocus !== undefined && !["kl6", "kl7", "b2c1"].includes(state.gradeFocus)) ||
      (state.studentName !== undefined && typeof state.studentName !== "string") ||
      (state.lastActiveDate !== undefined && (typeof state.lastActiveDate !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(state.lastActiveDate))) ||
      (state.perfectRounds !== undefined && (!Number.isInteger(state.perfectRounds) || state.perfectRounds < 0)) ||
      !isRecord(state.completedTrainings) || !isRecord(state.subtopicStars) ||
      !isRecord(state.mistakes) || !isRecord(state.dailyStats)) {
    return "Die Sicherungsdatei enthält ungültige oder unvollständige Profildaten.";
  }
  for (const [subId, rounds] of Object.entries(state.completedTrainings)) {
    if (!subId || !Array.isArray(rounds) || rounds.some((round) =>
      !Number.isInteger(round) || round < 1 || round > getSubtopicTargetRoundsById(subId)
    )) {
      return "Die Trainingsstände in der Sicherungsdatei sind fehlerhaft.";
    }
  }
  for (const stars of Object.values(state.subtopicStars)) {
    if (!Number.isInteger(stars) || stars < 0 || stars > 3) return "Die Sterne-Werte in der Sicherungsdatei sind fehlerhaft.";
  }
  for (const [key, mistake] of Object.entries(state.mistakes)) {
    const normalized = normalizeMistakeRecord(key, mistake);
    if (!isRecord(normalized) || !isRecord(normalized.question) || typeof normalized.question.prompt !== "string") {
      return "Die Fehlerliste in der Sicherungsdatei ist fehlerhaft.";
    }
  }
  for (const [date, daily] of Object.entries(state.dailyStats)) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !isRecord(daily) ||
        !Number.isFinite(daily.activeSeconds) || daily.activeSeconds < 0 ||
        !Number.isFinite(daily.tasksTotal) || daily.tasksTotal < 0 ||
        !Number.isFinite(daily.tasksCorrect) || daily.tasksCorrect < 0 ||
        daily.tasksCorrect > daily.tasksTotal ||
        (daily.trainingsCompleted !== undefined && (!Number.isInteger(daily.trainingsCompleted) || daily.trainingsCompleted < 0)) ||
        !isRecord(daily.topics) || !isRecord(daily.modes) ||
        [...Object.values(daily.topics), ...Object.values(daily.modes)].some((count) => !Number.isFinite(count) || count < 0)) {
      return "Das Statistik-Journal in der Sicherungsdatei ist fehlerhaft.";
    }
  }
  if (state.chatHistory !== undefined && (!Array.isArray(state.chatHistory) ||
      state.chatHistory.some((message) => !isRecord(message) ||
        !["assistant", "user"].includes(message.role) ||
        (message.role === "user" ? typeof message.text !== "string" : typeof message.html !== "string")))) {
    return "Der Chat-Verlauf in der Sicherungsdatei ist fehlerhaft.";
  }
  if (state.syncConfig !== undefined && (!isRecord(state.syncConfig) ||
      (state.syncConfig.provider !== undefined && typeof state.syncConfig.provider !== "string") ||
      typeof state.syncConfig.endpoint !== "string" ||
      typeof state.syncConfig.apiKey !== "string" ||
      typeof state.syncConfig.autoSync !== "boolean")) {
    return "Die Synchronisationseinstellungen in der Sicherungsdatei sind fehlerhaft.";
  }
  if (state.achievementDates !== undefined && !isRecord(state.achievementDates)) {
    return "Die Meilenstein-Daten in der Sicherungsdatei sind fehlerhaft.";
  }
  if (state.achievementDates && Object.values(state.achievementDates).some((date) =>
    typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)
  )) {
    return "Ein Datum in den Meilenstein-Daten ist fehlerhaft.";
  }
  return "";
}

function importProgressJson(file) {
  if (!file) return;
  if (file.size > 5 * 1024 * 1024) {
    showToast("Die Datei ist größer als 5 MB und wurde nicht importiert.", "error");
    return;
  }
  const reader = new FileReader();
  reader.onerror = () => showToast("Die Sicherungsdatei konnte nicht gelesen werden.", "error");
  reader.onload = () => {
    let backup;
    try {
      backup = JSON.parse(String(reader.result || ""));
    } catch (error) {
      showToast("Die Datei enthält kein gültiges JSON.", "error");
      return;
    }
    const validationError = validateProgressBackup(backup);
    if (validationError) {
      showToast(validationError, "error");
      return;
    }
    const imported = {
      ...appState,
      ...backup.state,
      syncConfig: { ...DEFAULT_SYNC_CONFIG, ...(backup.state.syncConfig || {}) },
      dailyStats: backup.state.dailyStats,
      achievementDates: backup.state.achievementDates || {},
      claimedPathChests: [...new Set(backup.state.claimedPathChests || [])],
      mistakes: normalizeMistakes(backup.state.mistakes),
      completedTrainings: migrateCompletedTrainings(backup.state.completedTrainings, backup.state.subtopicStars)
    };
    imported.resetAt = DinoCore.prepareImportState(appState, imported, Date.now()).resetAt;
    imported.dino = DinoCore.migrateDino(imported.xp, imported.dino);
    try {
      const profileKey = window.currentAuthProfile?.profileKey || activeProfileKey || "none";
      localStorage.setItem(storageKeyFor(profileKey), JSON.stringify(imported));
    } catch (error) {
      showToast(`Import fehlgeschlagen: lokaler Speicher nicht verfügbar (${error.message}).`, "error");
      return;
    }
    appState = imported;
    imported.profileCode = window.currentAuthProfile?.profileKey === "daniel"
      ? "SCHUELER-7G"
      : sanitizeProfileCode(imported.profileCode);
    appState.studentName = window.currentAuthProfile?.displayName || appState.studentName || "";
    syncActiveTrackFromState();
    updateShellStats();
    renderCurrentTab();
    saveState(true);
    syncNow(true, true);
    showToast("Fortschritt wurde sicher importiert.", "success");
  };
  reader.readAsText(file);
}

async function resetCurrentProfile() {
  if (!confirm(`Möchtest du den gesamten Fortschritt für „${appState.profileCode}“ wirklich zurücksetzen?`)) return;
  if (!confirm("Letzte Sicherheitsabfrage: Wirklich löschen und den leeren Stand in die Cloud überschreiben?")) return;
  const code = window.currentAuthProfile?.profileKey || appState.profileCode;
  const profileKey = window.currentAuthProfile?.profileKey || activeProfileKey;
  const previousResetAt = Number(appState.resetAt) || 0;
  const previousMasteryEpoch = Number(appState.vocabMasteryResetEpoch) || 0;
  if (profileKey && typeof window.cancelProfileCloudSave === "function") {
    await window.cancelProfileCloudSave(profileKey);
  }
  try {
    if (profileKey) localStorage.removeItem(storageKeyFor(profileKey));
  } catch (_) {}
  loadStateForProfile(profileKey);
  appState.resetAt = Math.max(Date.now(), previousResetAt + 1, previousMasteryEpoch + 1);
  appState.vocabMastery = {};
  appState.vocabMasteryDeletedAt = {};
  appState.vocabMasteryUpdatedAt = {};
  appState.vocabMasteryResetEpoch = appState.resetAt;
  resetVocabMasteryProfileCaches();
  saveState(true);
  renderCurrentTab();
  syncNow(true, true);
  showToast(`Profil „${code}“ wurde zurückgesetzt.`, "info");
}

// --------------------------------------------------------------------------
// Tastaturnavigation in Modalen (#exercise-modal & #theory-modal)
// --------------------------------------------------------------------------
function initModalKeyboardNavigation() {
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (activeAwardNotification) {
        e.preventDefault();
        closeAwardNotification();
        return;
      }
      const more = document.getElementById("mobile-more-backdrop");
      if (more && !more.classList.contains("hidden")) {
        e.preventDefault();
        closeMobileMore(true);
        return;
      }
    }
    if (e.key === "Escape" && activeTab === "lernpfad") {
      const layer = document.getElementById("lp-layer");
      if (layer && !layer.classList.contains("hidden")) {
        e.preventDefault();
        closeLernpfadLayer();
        return;
      }
    }
    // Ctrl+K / Cmd+K: Theorie-Suche fokussieren
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (activeTab !== "theorie") {
        activeTheoryModuleId = null;
        switchTab("theorie");
      } else if (activeTheoryModuleId) {
        activeTheoryModuleId = null;
        renderTheorie(document.getElementById("main-view"));
      }
      window.setTimeout(() => {
        const searchInput = document.getElementById("theory-search-input");
        if (searchInput) {
          searchInput.focus({ preventScroll: true });
          searchInput.select();
        }
      }, 0);
      return;
    }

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
      if (isTheoryOpen) {
        closeTheoryModal();
      } else if (isExerciseOpen) {
        closeExerciseModal();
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

      const blockedTarget = activeEl?.closest?.(
        "[data-no-advance], .speak-btn, .training-audio-button, .training-exit-button, .training-progress-segment, .training-review-step, .training-review-return, #exercise-formula-btn, #exercise-hint-btn"
      );
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        if (!isInputFocused && sessionState && sessionState.answersHistory.length) {
          e.preventDefault();
          const base = sessionState.reviewIndex ?? sessionState.answersHistory.length - 1;
          openExerciseReview(Math.max(0, Math.min(sessionState.answersHistory.length - 1,
            base + (e.key === "ArrowRight" ? 1 : -1))));
        }
        return;
      }

      if (blockedTarget || isInputFocused) return;

      if (e.key === "Enter" || e.code === "Space") {
        if (activeEl?.matches("button") && !activeEl.matches(".mc-option-btn")) return;
        e.preventDefault();
        if (sessionState?.reviewIndex !== null) {
          const next = sessionState.reviewIndex + 1;
          if (next < sessionState.answersHistory.length) openExerciseReview(next);
          else if (sessionState.completed) returnFromExerciseReview();
          return;
        }
        handleExercisePrimaryAction();
        return;
      }

      // Tasten 1–4 und A–D (ohne Beachtung von Groß-/Kleinschreibung) für MC-Aufgaben
      if (!isInputFocused && sessionState) {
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
  document.addEventListener("click", (event) => {
    if (!sessionState?.checked || sessionState.reviewIndex !== null) return;
    if (event.target.closest("#exercise-body") && canAdvanceFromInteraction(event)) {
      advanceExerciseSession();
    }
  });
}

function initActiveStudyTimer() {
  const markActive = () => {
    if (!window.isCloudHydrated || !window.currentAuthProfile) return;
    lastUserActionAt = Date.now();
    updateActiveTimeIndicator();
  };
  if (!engineStudyListenersInitialized) {
    ["pointerdown", "touchstart", "click", "keydown", "input"].forEach((eventName) => {
      document.addEventListener(eventName, markActive, { passive: true, capture: true });
    });
    document.addEventListener("visibilitychange", updateActiveTimeIndicator);
    window.addEventListener("focus", updateActiveTimeIndicator);
    window.addEventListener("blur", updateActiveTimeIndicator);
    engineStudyListenersInitialized = true;
  }
  if (studyTimer) clearInterval(studyTimer);
  studyTimer = window.setInterval(() => {
    if (!window.isCloudHydrated || !window.currentAuthProfile) return;
    if (isStudyActive()) {
      const today = getDailyStats();
      today.activeSeconds += 1;
      if (today.activeSeconds % 60 === 0) getAchievementStatuses();
      if (today.activeSeconds % 60 === 0) saveState(true);
      window.ActivityTracker?.tickActiveSeconds?.(1);
    }
    updateActiveTimeIndicator();
  }, 1000);
}

// --------------------------------------------------------------------------
// Initialisierung
// --------------------------------------------------------------------------
function initEngineDomOnce() {
  if (engineInitialized) return;
  engineInitialized = true;
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".training-section-tab") || activeTab !== "training") return;
    const selected = document.querySelector(".training-section-tab.active");
    if (!selected) return;
    activeTrainingNavSection = selected.textContent.includes("Grammatik") ? "grammar" : "vocabulary";
    syncTrainingNavigation();
  });
  loadPreferences();
  initModalKeyboardNavigation();
  const importInput = document.getElementById("progress-import-file");
  if (importInput) importInput.addEventListener("change", () => {
    if (!window.isCloudHydrated || !window.currentAuthProfile) return;
    importProgressJson(importInput.files && importInput.files[0]);
    importInput.value = "";
  });
  if (!engineResizeInitialized) {
    engineResizeInitialized = true;
    window.addEventListener("resize", () => {
      clearTimeout(lernpfadResizeTimer);
      lernpfadResizeTimer = window.setTimeout(() => {
        if (window.isCloudHydrated && activeTab === "lernpfad") {
          renderLernpfad(document.getElementById("main-view"));
        }
      }, 120);
    });
  }
}

function initEngineLifecycleOnce() {
  if (engineLifecycleInitialized) return;
  engineLifecycleInitialized = true;
  const flushLifecycleSave = (force = false) => {
    if (!window.isCloudHydrated || !window.currentAuthProfile) return;
    const currentSignature = getLocalCloudStateSignature();
    const activeSeconds = getDailyStats().activeSeconds || 0;
    const hasUnsavedChanges = currentSignature !== lastCloudQueuedSignature ||
      activeSeconds !== activeSecondsAtLastCloudQueue;
    if (!force && !hasUnsavedChanges) return;
    saveState(true);
    if (typeof window.flushPendingCloudSave === "function") window.flushPendingCloudSave(2500).catch(() => {});
  };
  window.addEventListener("beforeunload", () => flushLifecycleSave(true));
  window.addEventListener("pagehide", () => flushLifecycleSave(true));
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") flushLifecycleSave();
  });
}

window.activateEngineProfile = async function (profile, remoteState, options = {}) {
  initEngineDomOnce();
  initEngineLifecycleOnce();
  DeutschCoachHistory.resetSession();
  resetVocabMasteryProfileCaches();
  window.currentAuthProfile = profile;
  window.isCloudHydrated = false;
  activeProfileKey = profile.profileKey;
  const loaded = loadStateForProfile(profile.profileKey, remoteState, options.legacyData || null);
  if (!loaded) return false;
  getAchievementStatuses();
  syncActiveTrackFromState();
  window.isCloudHydrated = true;
  checkAchievements();
  if (typeof window.scheduleProfileCloudSave === "function") {
    window.scheduleProfileCloudSave(appState);
  }
  lastCloudQueuedSignature = getLocalCloudStateSignature();
  activeSecondsAtLastCloudQueue = getDailyStats().activeSeconds || 0;
  initActiveStudyTimer();
  renderCurrentTab();
  window.setTimeout(() => autoscrollLernpfadOnEntry(), 0);
  window.setTimeout(() => showDailyGreeting(false), 350);
  window.setSplashProgress?.(100);
  if (typeof window.hideAppSplash === "function") window.hideAppSplash();
  return true;
};

window.consumePendingCloudFullRender = function consumePendingCloudFullRender() {
  if (!window.pendingCloudFullRender) return false;
  window.pendingCloudFullRender = false;
  syncActiveTrackFromState();
  const mainView = document.getElementById("main-view");
  mainView?.classList.add("no-view-anim");
  renderCurrentTab();
  if (mainView) {
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => mainView.classList.remove("no-view-anim"));
    });
  }
  return true;
};

window.applyCloudStateUpdate = function (remoteState, schedule = false) {
  if (!window.isCloudHydrated || !window.currentAuthProfile) return;
  if (remoteState === null) {
    const profileKey = window.currentAuthProfile.profileKey;
    try { localStorage.removeItem(storageKeyFor(profileKey)); } catch (_) {}
    loadStateForProfile(profileKey);
    appState.resetAt = Date.now();
    appState.vocabMasteryResetEpoch = appState.resetAt;
    saveState(true);
    renderCurrentTab();
    return;
  }
  if (typeof remoteState !== "object") return;
  const remoteSignature = typeof window.getCloudStateSignature === "function"
    ? window.getCloudStateSignature(remoteState)
    : "";
  if (remoteSignature === getLocalCloudStateSignature()) return;
  const localConfig = appState.syncConfig;
  const remoteCanonical = deserializeVocabMasteryState(remoteState);
  const merged = DinoCore.mergeResetAware(appState, remoteCanonical);
  Object.assign(merged, mergeVocabMasteryState(appState, remoteCanonical));
  appState = merged;
  appState.profileCode = window.currentAuthProfile.profileKey === "daniel"
    ? "SCHUELER-7G"
    : sanitizeProfileCode(window.currentAuthProfile.displayName || window.currentAuthProfile.profileKey);
  appState.studentName = window.currentAuthProfile.displayName || appState.studentName || "";
  appState.syncConfig = localConfig;
  appState.dailyGoalXp = normalizeDailyGoalXp(appState.dailyGoalXp);
  appState.dino = DinoCore.migrateDino(appState.xp, appState.dino, getAchievementMetricValues());
  checkAchievements();
  syncActiveTrackFromState();
  try {
    localStorage.setItem(storageKeyFor(window.currentAuthProfile.profileKey), JSON.stringify(appState));
  } catch (_) {}
  updateShellStats();

  const exerciseModal = document.getElementById("exercise-modal");
  const exerciseOpen = exerciseModal && !exerciseModal.classList.contains("hidden");
  const activeTrainingStage = document.querySelector("#training-active-stage, .vocab-trainer-stage, .verb-tetris-stage");
  const activeInteractiveRound = exerciseOpen || Boolean(activeTrainingStage) || document.body.classList.contains("is-training-active");
  const asyncViewProtected = activeTab === "team" || activeTab === "activity" || activeTab === "admin";
  if (!activeInteractiveRound && !asyncViewProtected) {
    const mainView = document.getElementById("main-view");
    mainView?.classList.add("no-view-anim");
    renderCurrentTab();
    if (mainView) {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => mainView.classList.remove("no-view-anim"));
      });
    }
  } else {
    window.pendingCloudFullRender = true;
  }
  if (schedule) saveState(false);
};

window.resetActiveTabForProfile = function resetActiveTabForProfile(profile) {
  let resetTab = false;
  if (activeTab === "activity" &&
      !(profile?.role !== "student" &&
        typeof window.canViewProfile === "function" &&
        window.canViewProfile("daniel"))) {
    activeTab = "lernpfad";
    resetTab = true;
  }
  if (activeTab === "admin" && profile?.role !== "admin") {
    activeTab = "lernpfad";
    resetTab = true;
  }
  if (resetTab) {
    if (window.isCloudHydrated) renderCurrentTab();
    resetAppScrollTop();
  }
};

window.deactivateEngineProfile = function () {
  window.isCloudHydrated = false;
  activeProfileKey = null;
  activeTab = "lernpfad";
  lastCloudQueuedSignature = null;
  activeSecondsAtLastCloudQueue = 0;
  awardNotificationQueue = [];
  if (awardNotificationTimer) clearTimeout(awardNotificationTimer);
  awardNotificationTimer = null;
  activeAwardNotification = null;
  const awardRoot = document.getElementById("award-notification-root");
  if (awardRoot) awardRoot.innerHTML = "";
  document.body.classList.remove("has-award-toast");
  if (studyTimer) {
    clearInterval(studyTimer);
    studyTimer = null;
  }
  sessionState = null;
  pendingTrainingSession = null;
  appState = {
    profileCode: "NO_PROFILE",
    studentName: "",
    gradeFocus: "kl7",
    xp: 0,
    streak: 1,
    dailyGoalXp: DEFAULT_DAILY_GOAL_XP,
    todayXp: 0,
    lastActiveDate: getTodayStr(),
    dailyStats: {},
    perfectRounds: 0,
    achievementDates: {},
    completedTrainings: {},
    subtopicStars: {},
    claimedPathChests: [],
    mistakes: {},
    chatHistory: [],
    syncConfig: { ...DEFAULT_SYNC_CONFIG },
    lastSyncAt: null,
    lastSyncStatus: "local",
    resetAt: 0,
    vocabMastery: {},
    vocabMasteryDeletedAt: {},
    vocabMasteryUpdatedAt: {},
    vocabMasteryResetEpoch: 0,
    dino: DinoCore.defaultDino()
  };
  resetVocabMasteryProfileCaches();
  const container = document.getElementById("main-view");
  if (container) container.innerHTML = "";
  DeutschCoachHistory.resetSession();
};

document.addEventListener("DOMContentLoaded", () => {
  loadPreferences();
  DeutschCoachHistory.initialize();
});

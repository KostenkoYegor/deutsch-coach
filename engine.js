// ============================================================================
// Daniel DeutschCoach · Gymnasium Kl. 6 & 7 — Haupt-Engine, Lernpfad, Audio & KI
// ============================================================================

(function () {
  "use strict";

  // --------------------------------------------------------------------------
  // 1. Konstanten & Speicher-Schlüssel
  // --------------------------------------------------------------------------
  const STORAGE_KEYS = {
    ACTIVE_PROFILE: "dc_active_profile_v2",
    PROFILES_LIST: "dc_profiles_list_v2",
    PROFILE_PREFIX: "dc_profile_data_v2_",
    ADMIN_CONFIG: "dc_admin_config_v2",
    ADMIN_LOCKED: "dc_admin_locked_v2",
    THEME_MODE: "dc_theme_mode_v2",
    SOUND_ENABLED: "dc_sound_enabled_v2"
  };

  const DEFAULT_PROFILE_CODE = "SCHUELER-7G";
  const DEFAULT_DAILY_GOAL = 60;

  const MODEL_OPTIONS = [
    { id: "gemini-4-hydrogen", label: "gemini-4-hydrogen (Standard · Schnell & intelligent)" },
    { id: "gemini-3.8-flash", label: "gemini-3.8-flash (Schnell & kostenlos)" },
    { id: "gemini-3.5-flash", label: "gemini-3.5-flash (Schnell)" },
    { id: "gemini-2.5-pro", label: "gemini-2.5-pro (Tiefgehende Analyse)" },
    { id: "custom", label: "Benutzerdefinierter Modellname..." }
  ];

  // --------------------------------------------------------------------------
  // 2. Web Audio API Sound-Engine (Duolingo-inspirierte Töne ohne externe MP3s)
  // --------------------------------------------------------------------------
  let audioCtx = null;

  function getAudioContext() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playToneSequence(notes) {
    if (!appState.soundEnabled) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    notes.forEach((n) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = n.type || "sine";
      osc.frequency.setValueAtTime(n.freq, now + (n.delay || 0));
      if (n.endFreq) {
        osc.frequency.exponentialRampToValueAtTime(n.endFreq, now + (n.delay || 0) + (n.dur || 0.14));
      }

      const start = now + (n.delay || 0);
      const dur = n.dur || 0.14;
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(n.vol || 0.16, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, start + dur);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + dur + 0.02);
    });
  }

  window.playSoundEffect = function playSoundEffect(kind) {
    if (!appState.soundEnabled) return;
    if (kind === "correct") {
      playToneSequence([
        { freq: 523.25, delay: 0, dur: 0.11, type: "triangle", vol: 0.18 },
        { freq: 659.25, delay: 0.08, dur: 0.12, type: "triangle", vol: 0.18 },
        { freq: 783.99, delay: 0.16, dur: 0.22, type: "triangle", vol: 0.2 }
      ]);
    } else if (kind === "wrong") {
      playToneSequence([
        { freq: 240, endFreq: 195, delay: 0, dur: 0.16, type: "sawtooth", vol: 0.11 },
        { freq: 190, endFreq: 150, delay: 0.14, dur: 0.22, type: "sawtooth", vol: 0.11 }
      ]);
    } else if (kind === "complete") {
      playToneSequence([
        { freq: 523.25, delay: 0, dur: 0.1, type: "triangle", vol: 0.18 },
        { freq: 659.25, delay: 0.09, dur: 0.1, type: "triangle", vol: 0.18 },
        { freq: 783.99, delay: 0.18, dur: 0.12, type: "triangle", vol: 0.18 },
        { freq: 1046.5, delay: 0.29, dur: 0.34, type: "triangle", vol: 0.22 }
      ]);
    } else if (kind === "kick") {
      playToneSequence([
        { freq: 180, endFreq: 65, delay: 0, dur: 0.12, type: "sine", vol: 0.24 },
        { freq: 440, delay: 0.04, dur: 0.08, type: "triangle", vol: 0.1 }
      ]);
    }
  };

  function applySoundState(enabled) {
    appState.soundEnabled = Boolean(enabled);
    const sideBtn = document.getElementById("sidebar-sound-btn");
    const sideIcon = document.getElementById("sidebar-sound-icon");
    const sideLabel = document.getElementById("sidebar-sound-label");
    const topBtn = document.getElementById("top-sound-btn");

    if (sideIcon) sideIcon.textContent = appState.soundEnabled ? "🔊" : "🔇";
    if (sideLabel) sideLabel.textContent = appState.soundEnabled ? "TON AN" : "TON AUS";
    if (sideBtn) sideBtn.classList.toggle("sound-muted", !appState.soundEnabled);

    if (topBtn) {
      topBtn.classList.toggle("sound-muted", !appState.soundEnabled);
      const tIcon = topBtn.querySelector(".top-sound-icon");
      if (tIcon) tIcon.textContent = appState.soundEnabled ? "🔊" : "🔇";
    }
    document.querySelectorAll(".mobile-sound-icon").forEach((el) => {
      el.textContent = appState.soundEnabled ? "🔊" : "🔇";
    });
  }

  window.toggleSoundEffects = function toggleSoundEffects() {
    const next = !appState.soundEnabled;
    applySoundState(next);
    try {
      localStorage.setItem(STORAGE_KEYS.SOUND_ENABLED, next ? "true" : "false");
    } catch (e) {
      // ignorieren
    }
    if (next) {
      window.playSoundEffect("correct");
      window.showToast("🔊 Soundeffekte aktiviert");
    } else {
      window.showToast("🔇 Soundeffekte stummgeschaltet");
    }
  };

  window.kickBrandBall = function kickBrandBall() {
    const logo = document.getElementById("brand-d-logo");
    if (logo) {
      logo.classList.remove("kicking");
      void logo.offsetWidth;
      logo.classList.add("kicking");
    }
    window.playSoundEffect("kick");
    if (appState.activeTab !== "lernpfad") {
      switchTab("lernpfad");
    }
  };

  // --------------------------------------------------------------------------
  // 3. Eigene Vektor-Icons (Fußball- & Daniel-Branding ohne Eulen)
  // --------------------------------------------------------------------------
  const SVG_ICONS = {
    star: `<svg viewBox="0 0 28 28" width="28" height="28" aria-hidden="true"><path d="M14 3.5L17.1 9.8L24 10.8L19 15.7L20.2 22.6L14 19.3L7.8 22.6L9 15.7L4 10.8L10.9 9.8L14 3.5Z" fill="#FFFFFF"/></svg>`,
    trophy: `<svg viewBox="0 0 28 28" width="28" height="28" aria-hidden="true"><path d="M8 5H20V12C20 15.3 17.3 18 14 18C10.7 18 8 15.3 8 12V5Z" fill="#78350F"/><path d="M8 7H5C5 10.5 6.5 12.5 8.5 13M20 7H23C23 10.5 21.5 12.5 19.5 13" stroke="#78350F" stroke-width="2.2" fill="none"/><rect x="12" y="18" width="4" height="4" fill="#78350F"/><rect x="9" y="22" width="10" height="2.5" rx="1.2" fill="#78350F"/></svg>`,
    book: `<svg viewBox="0 0 28 28" width="26" height="26" aria-hidden="true"><path d="M5 6.5C5 5.7 5.7 5 6.5 5H13V22H6.5C5.7 22 5 21.3 5 20.5V6.5Z" fill="#FFFFFF" fill-opacity="0.95"/><path d="M15 5H21.5C22.3 5 23 5.7 23 6.5V20.5C23 21.3 22.3 22 21.5 22H15V5Z" fill="#FFFFFF" fill-opacity="0.8"/></svg>`,
    dumbbell: `<svg viewBox="0 0 28 28" width="27" height="27" aria-hidden="true"><rect x="4" y="9.5" width="3.5" height="9" rx="1.5" fill="#FFFFFF"/><rect x="20.5" y="9.5" width="3.5" height="9" rx="1.5" fill="#FFFFFF"/><rect x="8.5" y="12.5" width="11" height="3" rx="1.2" fill="#FFFFFF"/></svg>`,
    hints: `<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><rect x="3" y="2.5" width="14" height="15" rx="2.5" fill="#1CB0F6"/><path d="M6.5 6.5H13.5M6.5 10H13.5M6.5 13.5H10.5" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/></svg>`,
    footballBadge: `<svg viewBox="0 0 64 64" width="58" height="58" aria-hidden="true">
      <ellipse cx="32" cy="58" rx="18" ry="4" fill="rgba(0,0,0,0.18)"/>
      <circle cx="32" cy="30" r="22" fill="#FFFFFF" stroke="#1E293B" stroke-width="3"/>
      <polygon points="32,19 41,25.5 37.5,36 26.5,36 23,25.5" fill="#1E293B"/>
      <path d="M32 8V19M53 24L41 25.5M45 48L37.5 36M19 48L26.5 36M11 24L23 25.5" stroke="#1E293B" stroke-width="2.6" stroke-linecap="round"/>
    </svg>`,
    coachAvatar: `<svg viewBox="0 0 48 48" width="42" height="42" aria-hidden="true">
      <circle cx="24" cy="24" r="21" fill="#58CC02"/>
      <path d="M12 12H23C31.5 12 36.5 17 36.5 24C36.5 31 31.5 36 23 36H12V12ZM18 17.5V30.5H22.5C27.5 30.5 30 27.8 30 24C30 20.2 27.5 17.5 22.5 17.5H18Z" fill="#FFFFFF"/>
      <circle cx="35" cy="35" r="8" fill="#FFFFFF" stroke="#131F24" stroke-width="1.8"/>
      <polygon points="35,30.8 38.5,33.2 37.2,37.2 32.8,37.2 31.5,33.2" fill="#131F24"/>
    </svg>`
  };

  // --------------------------------------------------------------------------
  // 4. Globaler App-Zustand
  // --------------------------------------------------------------------------
  const appState = {
    activeTab: "lernpfad",
    gradeFilter: "all",
    darkMode: false,
    soundEnabled: true,
    activeProfileCode: DEFAULT_PROFILE_CODE,
    knownProfiles: [DEFAULT_PROFILE_CODE, "TEST-ADMIN-01"],
    adminLocked: false,
    adminConfig: {
      apiKey: "",
      firebaseUrl: "",
      vaultSecret: "",
      model: "gemini-4-hydrogen",
      customModel: "",
      systemPrompt:
        typeof DEFAULT_SYSTEM_PROMPT !== "undefined" && DEFAULT_SYSTEM_PROMPT
          ? DEFAULT_SYSTEM_PROMPT
          : "Du bist Daniel DeutschCoach, ein motivierender Deutsch-Trainer für ein deutsches Gymnasium (Klassen 6 und 7). Erkläre Grammatik, Rechtschreibung, Zeichensetzung und Textanalyse klar, freundlich und mit konkreten Beispielen."
    },
    profile: null,
    vocabCat: "all",
    vocabPos: "all",
    vocabSearch: "",
    vocabOnlyUnlearned: false,
    vocabLimit: 60,
    theoryGrade: "all",
    theorySearch: "",
    chatHistory: [
      {
        role: "ai",
        text: "Hallo Daniel! Ich bin dein persönlicher Deutsch-Coach für die 6. und 7. Klasse Gymnasium. Frag mich alles zu Grammatik (Konjunktiv, Aktiv/Passiv, Gliedsätze), Rechtschreibung, Kommasetzung oder lass dir Übungssätze erstellen!"
      }
    ],
    chatBusy: false,
    session: null
  };

  // --------------------------------------------------------------------------
  // 5. Hell- & Dunkelmodus
  // --------------------------------------------------------------------------
  function applyThemeMode(isDark) {
    appState.darkMode = Boolean(isDark);
    document.documentElement.classList.toggle("dark", appState.darkMode);

    const sideIcon = document.getElementById("sidebar-theme-icon");
    const sideLabel = document.getElementById("sidebar-theme-label");
    if (sideIcon) sideIcon.textContent = appState.darkMode ? "☀️" : "🌙";
    if (sideLabel) sideLabel.textContent = appState.darkMode ? "HELLMODUS" : "DUNKELMODUS";

    document.querySelectorAll(".mobile-theme-icon").forEach((el) => {
      el.textContent = appState.darkMode ? "☀️" : "🌙";
    });
  }

  window.toggleDarkMode = function toggleDarkMode() {
    const next = !appState.darkMode;
    applyThemeMode(next);
    try {
      localStorage.setItem(STORAGE_KEYS.THEME_MODE, next ? "dark" : "light");
    } catch (e) {
      // ignorieren
    }
    if (appState.activeTab === "profil") {
      renderProfilAdminView();
    }
  };

  // --------------------------------------------------------------------------
  // 6. Hilfsfunktionen
  // --------------------------------------------------------------------------
  function todayKey() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function yesterdayKey() {
    const d = new Date(Date.now() - 86400000);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "\x26amp;")
      .replace(/</g, "\x26lt;")
      .replace(/>/g, "\x26gt;")
      .replace(/"/g, "\x26quot;");
  }

  function formatExampleHtml(ex) {
    if (typeof ex === "string") {
      return escapeHtml(ex);
    }
    if (ex && typeof ex === "object") {
      const wrong = ex.wrong || ex.bad || ex.incorrect || ex.falsch;
      const right = ex.right || ex.good || ex.correct || ex.richtig;
      const note = ex.note || ex.explanation || ex.info || ex.hint;
      if (wrong && right) {
        return `<span style="color:#ff4b4b; text-decoration:line-through;">${escapeHtml(wrong)}</span> → <strong style="color:#58cc02;">${escapeHtml(right)}</strong>${
          note ? ` <span style="opacity:0.85;">(${escapeHtml(note)})</span>` : ""
        }`;
      }
      const mainText = ex.sentence || ex.text || ex.example || ex.beispiel || ex.q || right || wrong;
      if (mainText) {
        return `<strong>${escapeHtml(mainText)}</strong>${note ? ` — <span>${escapeHtml(note)}</span>` : ""}`;
      }
      const vals = Object.values(ex).filter((v) => typeof v === "string" || typeof v === "number");
      if (vals.length > 0) return escapeHtml(vals.join(" · "));
    }
    return "";
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  window.speakGermanWord = function speakGermanWord(text) {
    if (!("speechSynthesis" in window)) {
      window.showToast("Sprachausgabe wird von diesem Browser nicht unterstützt.");
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(String(text || ""));
    utter.lang = "de-DE";
    utter.rate = 0.95;
    window.speechSynthesis.speak(utter);
  };

  window.showToast = function showToast(msg, duration = 2800) {
    const host = document.getElementById("toast-container");
    if (!host) return;
    const el = document.createElement("div");
    el.className = "toast-msg";
    el.textContent = msg;
    host.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transition = "opacity 0.25s ease";
      setTimeout(() => el.remove(), 260);
    }, duration);
  };

  function getActiveModelName() {
    if (appState.adminConfig.model === "custom") {
      return (appState.adminConfig.customModel || "").trim() || "gemini-4-hydrogen";
    }
    return appState.adminConfig.model || "gemini-4-hydrogen";
  }

  // --------------------------------------------------------------------------
  // 7. Curriculum- & Wortschatz-Adapter
  // --------------------------------------------------------------------------
  let cachedModules = null;

  function getNormalizedModules() {
    if (cachedModules) return cachedModules;

    const rawModules =
      (typeof MODULES !== "undefined" && Array.isArray(MODULES) && MODULES) ||
      (typeof CURRICULUM_MODULES !== "undefined" && Array.isArray(CURRICULUM_MODULES) && CURRICULUM_MODULES) ||
      [];

    const extraBank =
      (typeof EXTRA_EXERCISES !== "undefined" && EXTRA_EXERCISES) ||
      (typeof TRAINING_DATA !== "undefined" && TRAINING_DATA) ||
      (typeof QUESTION_BANK !== "undefined" && QUESTION_BANK) ||
      {};

    const themes = ["theme-green", "theme-blue", "theme-purple", "theme-orange", "theme-teal"];
    const nodeColors = ["", "node-blue", "node-purple", "node-orange", "node-teal"];

    cachedModules = rawModules.map((mod, mIdx) => {
      const gradeNum = Number(mod.grade ?? mod.klasse ?? mod.class ?? (mIdx < 12 ? 7 : 6)) === 6 ? 6 : 7;
      const modId = String(mod.id || `mod_${mIdx + 1}`);
      const rawSubs = mod.subtopics || mod.topics || mod.lessons || [];

      const subtopics = rawSubs.map((st, sIdx) => {
        const subId = String(st.id || `${modId}_sub_${sIdx + 1}`);
        const baseQs = Array.isArray(st.seedQuestions)
          ? st.seedQuestions
          : Array.isArray(st.questions)
          ? st.questions
          : [];

        let extraQs = [];
        if (Array.isArray(extraBank)) {
          extraQs = extraBank.filter((item) => String(item.subtopicId || item.topicId) === subId);
        } else if (extraBank && typeof extraBank === "object") {
          if (Array.isArray(extraBank[subId])) extraQs = extraBank[subId];
          else if (Array.isArray(extraBank[modId])) extraQs = extraBank[modId];
        }

        const mergedQuestions = [...baseQs, ...extraQs].map((q, qIdx) =>
          normalizeQuestion(q, subId, st.title || mod.title, qIdx)
        );

        const theoryObj = st.theory && typeof st.theory === "object" ? st.theory : {};
        return {
          id: subId,
          moduleId: modId,
          moduleTitle: mod.title || `Modul ${mIdx + 1}`,
          grade: gradeNum,
          title: st.title || st.name || `Unterthema ${sIdx + 1}`,
          theory: {
            rule:
              theoryObj.rule ||
              st.rule ||
              "Beachte die grammatischen Regeln und Signalwörter dieses Themenbereichs.",
            merksatz: theoryObj.merksatz || st.merksatz || "",
            examples: Array.isArray(theoryObj.examples)
              ? theoryObj.examples
              : Array.isArray(st.examples)
              ? st.examples
              : []
          },
          questions: mergedQuestions
        };
      });

      return {
        id: modId,
        index: mIdx + 1,
        grade: gradeNum,
        title: mod.title || `Modul ${mIdx + 1}`,
        category: mod.category || mod.area || (gradeNum === 7 ? "Deutsch Klasse 7" : "Basiswissen Klasse 6"),
        description: mod.description || mod.desc || `${subtopics.length} Trainings-Einheiten`,
        themeClass: themes[mIdx % themes.length],
        nodeColorClass: nodeColors[mIdx % nodeColors.length],
        subtopics
      };
    });

    return cachedModules;
  }

  function normalizeQuestion(raw, subId, topicTitle, idx) {
    const prompt = raw.q || raw.question || raw.prompt || raw.text || "Löse die Aufgabe:";
    const explanation = raw.explanation || raw.tip || raw.hint || "";

    if (Array.isArray(raw.words) && raw.words.length > 0) {
      const answerStr = String(raw.answer || raw.correct || raw.words.join(" ")).trim();
      return {
        id: raw.id || `${subId}_q_${idx}`,
        subtopicId: subId,
        topic: topicTitle,
        kind: "words",
        prompt,
        words: raw.words.slice(),
        answer: answerStr,
        explanation
      };
    }

    if (Array.isArray(raw.options) && raw.options.length > 0) {
      let correctText = "";
      if (typeof raw.correct === "number" && raw.options[raw.correct] !== undefined) {
        correctText = String(raw.options[raw.correct]);
      } else if (typeof raw.correct === "string") {
        correctText = raw.correct;
      } else if (raw.answer !== undefined) {
        correctText = String(raw.answer);
      } else {
        correctText = String(raw.options[0]);
      }
      return {
        id: raw.id || `${subId}_q_${idx}`,
        subtopicId: subId,
        topic: topicTitle,
        kind: "mc",
        prompt,
        options: raw.options.map(String),
        answer: correctText,
        explanation
      };
    }

    return {
      id: raw.id || `${subId}_q_${idx}`,
      subtopicId: subId,
      topic: topicTitle,
      kind: "input",
      prompt,
      answer: String(raw.answer ?? raw.correct ?? "").trim(),
      explanation
    };
  }

  function findSubtopicById(subId) {
    for (const mod of getNormalizedModules()) {
      for (const st of mod.subtopics) {
        if (st.id === subId) return st;
      }
    }
    return null;
  }

  // Sammelt alle Wortschatz-Quellen (Part 1, Part 2, eventuelle Part 3/4 + KI-Wörter)
  function getCombinedVocabulary() {
    const seen = new Set();
    const result = [];
    const sources = [
      typeof window.ALL_VOCAB !== "undefined" ? window.ALL_VOCAB : null,
      typeof VOCAB_PART1 !== "undefined" ? VOCAB_PART1 : null,
      typeof VOCAB_PART2 !== "undefined" ? VOCAB_PART2 : null,
      typeof VOCAB_PART3 !== "undefined" ? VOCAB_PART3 : null,
      typeof VOCAB_PART4 !== "undefined" ? VOCAB_PART4 : null,
      appState.profile?.aiVocab || null
    ];

    sources.forEach((src) => {
      if (!Array.isArray(src)) return;
      src.forEach((item, idx) => {
        if (!item || !item.word) return;
        const key = String(item.id || `${item.cat}_${item.word}`).toLowerCase();
        if (seen.has(key)) return;
        seen.add(key);
        result.push({
          ...item,
          id: item.id || `v_${result.length}_${idx}`
        });
      });
    });

    return result;
  }

  function getPosLabel(posKey) {
    if (typeof POS_MAP !== "undefined" && POS_MAP && POS_MAP[posKey] !== undefined) {
      const val = POS_MAP[posKey];
      if (typeof val === "string") return val;
      if (val && typeof val === "object") {
        return val.label || val.name || val.title || val.de || String(posKey);
      }
    }
    const fallback = {
      N: "Nomen",
      V: "Verb",
      ADJ: "Adjektiv",
      ADV: "Adverb",
      KONJ: "Konjunktion",
      PRÄP: "Präposition",
      PHR: "Redewendung"
    };
    return fallback[posKey] || String(posKey || "Wort");
  }

  // --------------------------------------------------------------------------
  // 8. Profil-Verwaltung, Persistence & Firebase Cloud-Sync
  // --------------------------------------------------------------------------
  function createEmptyProfile(code) {
    return {
      code,
      xp: 0,
      dailyXP: 0,
      dailyDate: todayKey(),
      streak: 1,
      lastActiveDate: todayKey(),
      totalAnswered: 0,
      totalCorrect: 0,
      completedSubtopics: {},
      learnedVocab: {},
      weaknesses: [],
      aiGeneratedQuestions: {},
      aiVocab: [],
      updatedAt: Date.now()
    };
  }

  function loadAppStorage() {
    try {
      const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME_MODE);
      applyThemeMode(savedTheme === "dark");

      const savedSound = localStorage.getItem(STORAGE_KEYS.SOUND_ENABLED);
      applySoundState(savedSound !== "false");

      const savedList = JSON.parse(localStorage.getItem(STORAGE_KEYS.PROFILES_LIST) || "null");
      if (Array.isArray(savedList) && savedList.length > 0) {
        appState.knownProfiles = Array.from(new Set(savedList));
      }

      const activeCode = localStorage.getItem(STORAGE_KEYS.ACTIVE_PROFILE);
      if (activeCode && activeCode.trim()) {
        appState.activeProfileCode = activeCode.trim().toUpperCase();
      }

      const savedCfg = JSON.parse(localStorage.getItem(STORAGE_KEYS.ADMIN_CONFIG) || "null");
      if (savedCfg && typeof savedCfg === "object") {
        appState.adminConfig = { ...appState.adminConfig, ...savedCfg };
      }

      const lockedVal = localStorage.getItem(STORAGE_KEYS.ADMIN_LOCKED);
      appState.adminLocked = lockedVal === "true";
    } catch (e) {
      console.warn("Storage-Init Warnung:", e);
    }

    applySetupFromUrlHash();
    loadProfileData(appState.activeProfileCode);
  }

  function applySetupFromUrlHash() {
    try {
      const hash = window.location.hash || "";
      const match = hash.match(/setup=([A-Za-z0-9+/=%_-]+)/);
      if (!match) return;
      const decoded = JSON.parse(atob(decodeURIComponent(match[1])));
      if (decoded.profile) {
        appState.activeProfileCode = String(decoded.profile).trim().toUpperCase();
      }
      if (decoded.apiKey !== undefined) appState.adminConfig.apiKey = decoded.apiKey;
      if (decoded.firebaseUrl !== undefined) appState.adminConfig.firebaseUrl = decoded.firebaseUrl;
      if (decoded.vaultSecret !== undefined) appState.adminConfig.vaultSecret = decoded.vaultSecret;
      if (decoded.model) appState.adminConfig.model = decoded.model;
      saveAdminConfigToLocal();
      history.replaceState(null, "", window.location.pathname + window.location.search);
      setTimeout(() => window.showToast(`Profil ${appState.activeProfileCode} per Setup-Link geladen!`), 400);
    } catch (e) {
      console.warn("Setup-Link konnte nicht gelesen werden:", e);
    }
  }

  function loadProfileData(code) {
    const cleanCode = String(code || DEFAULT_PROFILE_CODE).trim().toUpperCase();
    appState.activeProfileCode = cleanCode;
    if (!appState.knownProfiles.includes(cleanCode)) {
      appState.knownProfiles.push(cleanCode);
    }

    let loaded = null;
    try {
      loaded = JSON.parse(localStorage.getItem(STORAGE_KEYS.PROFILE_PREFIX + cleanCode) || "null");
    } catch (e) {
      loaded = null;
    }

    const prof =
      loaded && typeof loaded === "object"
        ? { ...createEmptyProfile(cleanCode), ...loaded }
        : createEmptyProfile(cleanCode);
    prof.code = cleanCode;

    const today = todayKey();
    if (prof.dailyDate !== today) {
      prof.dailyDate = today;
      prof.dailyXP = 0;
    }
    if (prof.lastActiveDate !== today) {
      if (prof.lastActiveDate === yesterdayKey()) {
        prof.streak = (Number(prof.streak) || 1) + 1;
      } else {
        prof.streak = 1;
      }
      prof.lastActiveDate = today;
    }

    appState.profile = prof;
    saveProfileToLocal(false);
  }

  function saveProfileToLocal(triggerCloud = true) {
    if (!appState.profile) return;
    appState.profile.updatedAt = Date.now();
    try {
      localStorage.setItem(STORAGE_KEYS.ACTIVE_PROFILE, appState.activeProfileCode);
      localStorage.setItem(STORAGE_KEYS.PROFILES_LIST, JSON.stringify(appState.knownProfiles));
      localStorage.setItem(STORAGE_KEYS.PROFILE_PREFIX + appState.activeProfileCode, JSON.stringify(appState.profile));
    } catch (e) {
      console.warn("Lokales Speichern fehlgeschlagen:", e);
    }
    updateGlobalChrome();
    if (triggerCloud && appState.adminConfig.firebaseUrl) {
      pushProfileToFirebase(true);
    }
  }

  function saveAdminConfigToLocal() {
    try {
      localStorage.setItem(STORAGE_KEYS.ADMIN_CONFIG, JSON.stringify(appState.adminConfig));
      localStorage.setItem(STORAGE_KEYS.ADMIN_LOCKED, String(appState.adminLocked));
    } catch (e) {
      console.warn("Admin-Konfiguration konnte nicht gespeichert werden:", e);
    }
  }

  function buildFirebaseEndpoint(profileCode) {
    let base = (appState.adminConfig.firebaseUrl || "").trim().replace(/\/+$/, "");
    if (!base) return "";
    if (!/^https?:\/\//i.test(base)) base = "https://" + base;
    const secret = (appState.adminConfig.vaultSecret || "").trim().replace(/^\/+|\/+$/g, "");
    if (secret) {
      return `${base}/vault/${encodeURIComponent(secret)}/${encodeURIComponent(profileCode)}.json`;
    }
    return `${base}/profiles/${encodeURIComponent(profileCode)}.json`;
  }

  async function pushProfileToFirebase(silent = false) {
    const endpoint = buildFirebaseEndpoint(appState.activeProfileCode);
    if (!endpoint) return false;
    try {
      const res = await fetch(endpoint, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(appState.profile)
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      if (!silent) window.showToast(`Cloud-Sync erfolgreich (${appState.activeProfileCode}) ☁️`);
      return true;
    } catch (err) {
      if (!silent) window.showToast(`Cloud-Sync Fehler: ${err.message}`);
      return false;
    }
  }

  window.syncNow = async function syncNow() {
    const endpoint = buildFirebaseEndpoint(appState.activeProfileCode);
    if (!endpoint) {
      saveProfileToLocal(false);
      window.showToast(`Lokal unter ${appState.activeProfileCode} gespeichert (keine Firebase-URL hinterlegt).`);
      return;
    }
    try {
      window.showToast("Gleiche Lernstand mit der Cloud ab…");
      const getRes = await fetch(endpoint);
      if (getRes.ok) {
        const remote = await getRes.json();
        if (remote && typeof remote === "object" && (remote.updatedAt || 0) > (appState.profile.updatedAt || 0)) {
          appState.profile = { ...createEmptyProfile(appState.activeProfileCode), ...remote };
          saveProfileToLocal(false);
          renderCurrentTab();
          window.showToast(`Neuerer Cloud-Stand für ${appState.activeProfileCode} geladen! ⬇️`);
          return;
        }
      }
      await pushProfileToFirebase(false);
      updateGlobalChrome();
    } catch (err) {
      window.showToast(`Sync fehlgeschlagen: ${err.message}`);
    }
  };

  // --------------------------------------------------------------------------
  // 9. XP, Fortschritt & Schwachstellen-Tracker
  // --------------------------------------------------------------------------
  window.awardXP = function awardXP(amount) {
    const pts = Math.max(0, Number(amount) || 0);
    if (!pts || !appState.profile) return;
    const today = todayKey();
    if (appState.profile.dailyDate !== today) {
      appState.profile.dailyDate = today;
      appState.profile.dailyXP = 0;
    }
    appState.profile.xp += pts;
    appState.profile.dailyXP += pts;
    appState.profile.lastActiveDate = today;
    saveProfileToLocal(true);
  };

  window.recordWeakness = function recordWeakness(entry) {
    if (!appState.profile || !entry || !entry.question) return;
    const list = appState.profile.weaknesses || [];
    const existing = list.find((w) => w.question === entry.question);
    if (existing) {
      existing.wrongCount = (existing.wrongCount || 1) + 1;
      existing.answer = entry.answer || existing.answer;
      existing.explanation = entry.explanation || existing.explanation;
    } else {
      list.unshift({
        id: entry.id || "err_" + Date.now(),
        topic: entry.topic || "Übung",
        question: entry.question,
        answer: entry.answer || "",
        explanation: entry.explanation || "",
        wrongCount: 1
      });
    }
    appState.profile.weaknesses = list.slice(0, 60);
    saveProfileToLocal(true);
  };

  function resolveWeaknessByQuestion(questionText) {
    if (!appState.profile || !Array.isArray(appState.profile.weaknesses)) return;
    appState.profile.weaknesses = appState.profile.weaknesses.filter((w) => w.question !== questionText);
    saveProfileToLocal(true);
  }

  function computeModuleCompletionStats() {
    const mods = getNormalizedModules();
    const completedSubs = appState.profile?.completedSubtopics || {};
    let kl7Total = 0;
    let kl7Done = 0;
    let kl6Total = 0;
    let kl6Done = 0;

    mods.forEach((m) => {
      const allDone = m.subtopics.length > 0 && m.subtopics.every((s) => Boolean(completedSubs[s.id]));
      if (m.grade === 7) {
        kl7Total += 1;
        if (allDone) kl7Done += 1;
      } else {
        kl6Total += 1;
        if (allDone) kl6Done += 1;
      }
    });

    return { kl7Done, kl7Total: kl7Total || 12, kl6Done, kl6Total: kl6Total || 8 };
  }

  function updateGlobalChrome() {
    const prof = appState.profile;
    if (!prof) return;

    document.querySelectorAll(".profile-code-display").forEach((el) => {
      el.textContent = prof.code;
    });
    document.querySelectorAll(".streak-display").forEach((el) => {
      el.textContent = String(prof.streak || 1);
    });
    document.querySelectorAll(".xp-display").forEach((el) => {
      el.textContent = String(prof.xp || 0);
    });

    const dailyXP = prof.dailyXP || 0;
    const pct = Math.min(100, Math.max(4, Math.round((dailyXP / DEFAULT_DAILY_GOAL) * 100)));
    const pill = document.getElementById("daily-goal-pill");
    const bar = document.getElementById("daily-goal-bar");
    const cap = document.getElementById("daily-goal-caption");
    if (pill) pill.textContent = `${dailyXP} / ${DEFAULT_DAILY_GOAL} XP`;
    if (bar) bar.style.width = `${pct}%`;
    if (cap) {
      cap.textContent =
        dailyXP >= DEFAULT_DAILY_GOAL
          ? "Tagesziel erreicht! Volltreffer ⚽🎉"
          : `Sammle ${DEFAULT_DAILY_GOAL} XP pro Tag (${Math.max(1, Math.ceil((DEFAULT_DAILY_GOAL - dailyXP) / 15))} Übungen)`;
    }

    const modStats = computeModuleCompletionStats();
    const elKl7 = document.getElementById("stat-kl7");
    const elKl6 = document.getElementById("stat-kl6");
    if (elKl7) elKl7.textContent = `${modStats.kl7Done} / ${modStats.kl7Total}`;
    if (elKl6) elKl6.textContent = `${modStats.kl6Done} / ${modStats.kl6Total}`;

    const errCount = (prof.weaknesses || []).length;
    const weakPill = document.getElementById("weakness-count-pill");
    const weakText = document.getElementById("weakness-radar-text");
    const weakBtn = document.getElementById("weakness-practice-btn");
    const navBadge = document.getElementById("nav-error-badge");

    if (weakPill) {
      weakPill.textContent = `${errCount} offen`;
      weakPill.className = errCount > 0 ? "pill-badge pill-red" : "pill-badge pill-gray";
    }
    if (weakText) {
      weakText.textContent =
        errCount > 0
          ? `${errCount} Aufgabe(n) warten im Fehlerprotokoll auf Wiederholung.`
          : "Alle bisherigen Aufgaben sitzen sicher!";
    }
    if (weakBtn) {
      if (errCount > 0) weakBtn.classList.add("has-errors");
      else weakBtn.classList.remove("has-errors");
    }
    if (navBadge) {
      navBadge.textContent = String(errCount);
      if (errCount > 0) navBadge.classList.remove("hidden");
      else navBadge.classList.add("hidden");
    }

    const hasCloud = Boolean((appState.adminConfig.firebaseUrl || "").trim());
    const syncPill = document.getElementById("sync-status-pill");
    const syncText = document.getElementById("sync-status-text");
    const sideSyncLabel = document.getElementById("sidebar-sync-label");

    if (syncPill) {
      syncPill.textContent = hasCloud ? "• Cloud aktiv" : "• Lokal aktiv";
      syncPill.className = hasCloud ? "pill-badge pill-green" : "pill-badge pill-gray";
    }
    if (sideSyncLabel) {
      sideSyncLabel.textContent = hasCloud ? "• Cloud aktiv" : "• Lokal aktiv";
    }
    if (syncText) {
      syncText.innerHTML = hasCloud
        ? `Cloud-Sync mit Firebase für <strong>${escapeHtml(prof.code)}</strong> aktiv.`
        : `Fortschritt wird automatisch unter <strong>${escapeHtml(prof.code)}</strong> gespeichert.`;
    }
  }

  // --------------------------------------------------------------------------
  // 10. Navigation zwischen den 8 Hauptbereichen
  // --------------------------------------------------------------------------
  window.switchTab = function switchTab(tabName) {
    appState.activeTab = tabName;

    document.querySelectorAll(".side-nav-item").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === tabName);
    });
    document.querySelectorAll(".mobile-nav-item").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === tabName);
    });

    renderCurrentTab();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  window.jumpToModuleOnPath = function jumpToModuleOnPath(modId) {
    appState.gradeFilter = "all";
    switchTab("lernpfad");
    setTimeout(() => {
      const el = document.getElementById(`unit-${modId}`);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 60);
  };

  function renderCurrentTab() {
    updateGlobalChrome();
    switch (appState.activeTab) {
      case "lernpfad":
        renderLernpfadView();
        break;
      case "inhalt":
        renderInhaltView();
        break;
      case "wortschatz":
        renderWortschatzView();
        break;
      case "training":
        if (typeof window.renderTrainingView === "function") {
          window.renderTrainingView();
        }
        break;
      case "theorie":
        renderTheorieView();
        break;
      case "fehlertraining":
        renderFehlertrainingView();
        break;
      case "kicoach":
        renderKiCoachView();
        break;
      case "profil":
        renderProfilAdminView();
        break;
      default:
        renderLernpfadView();
    }
  }

  // --------------------------------------------------------------------------
  // 11. ANSICHT 1: LERNPFAD (Daniels Spielfeld mit Fußball-Deko & STARTEN)
  // --------------------------------------------------------------------------
  window.setGradeFilter = function setGradeFilter(filterVal) {
    appState.gradeFilter = filterVal;
    renderLernpfadView();
  };

  window.openModuleHints = function openModuleHints(modId) {
    const mod = getNormalizedModules().find((m) => m.id === modId);
    if (!mod || mod.subtopics.length === 0) return;

    const modal = document.getElementById("theory-modal");
    const badge = document.getElementById("theory-modal-badge");
    const title = document.getElementById("theory-modal-title");
    const body = document.getElementById("theory-modal-body");
    const startBtn = document.getElementById("theory-start-btn");

    if (badge) badge.textContent = `Klasse ${mod.grade} · Modul ${mod.index} · Hinweise`;
    if (title) title.textContent = mod.title;
    if (body) {
      body.innerHTML = mod.subtopics
        .map(
          (sub, i) => `
          <div style="margin-bottom:16px; padding-bottom:14px; border-bottom:1.5px solid var(--border-color);">
            <div style="font-size:16.5px; font-weight:800; margin-bottom:6px;">${i + 1}. ${escapeHtml(sub.title)}</div>
            <div class="theory-rule-box">${escapeHtml(sub.theory.rule)}</div>
            ${
              sub.theory.merksatz
                ? `<div class="theory-merksatz">💡 <strong>Merksatz:</strong> ${escapeHtml(sub.theory.merksatz)}</div>`
                : ""
            }
          </div>
        `
        )
        .join("");
    }
    if (startBtn) {
      startBtn.onclick = () => {
        closeTheoryModal();
        startSubtopicPractice(mod.subtopics[0].id);
      };
    }
    if (modal) modal.classList.remove("hidden");
  };

  function renderLernpfadView() {
    const container = document.getElementById("main-view");
    if (!container) return;

    const allMods = getNormalizedModules();
    const kl7Count = allMods.filter((m) => m.grade === 7).length;
    const kl6Count = allMods.filter((m) => m.grade === 6).length;
    const totalSubs = allMods.reduce((acc, m) => acc + m.subtopics.length, 0);
    const totalVocab = getCombinedVocabulary().length;

    const visibleMods = allMods.filter((m) => {
      if (appState.gradeFilter === "7") return m.grade === 7;
      if (appState.gradeFilter === "6") return m.grade === 6;
      return true;
    });

    const completedMap = appState.profile?.completedSubtopics || {};
    let firstOpenSubId = null;
    for (const m of visibleMods) {
      for (const s of m.subtopics) {
        if (!completedMap[s.id]) {
          firstOpenSubId = s.id;
          break;
        }
      }
      if (firstOpenSubId) break;
    }

    const snakeOffsets = [
      "offset-0",
      "offset-right-1",
      "offset-right-2",
      "offset-right-1",
      "offset-0",
      "offset-left-1",
      "offset-left-2",
      "offset-left-1"
    ];

    container.innerHTML = `
      <div class="hero-banner">
        <div class="hero-left">
          <div class="hero-mascot">⚽</div>
          <div>
            <h1 class="hero-title">Daniels Gymnasium-Lernpfad</h1>
            <p class="hero-subtitle">${allMods.length} Module · ${totalSubs} Unterthemen · Je 100 KI-Übungen pro Unterthema</p>
          </div>
        </div>
        <div class="filter-pill-group">
          <button type="button" class="filter-pill ${appState.gradeFilter === "all" ? "active" : ""}" onclick="setGradeFilter('all')">
            Alle (${allMods.length})
          </button>
          <button type="button" class="filter-pill ${appState.gradeFilter === "7" ? "active" : ""}" onclick="setGradeFilter('7')">
            Kl. 7 (${kl7Count})
          </button>
          <button type="button" class="filter-pill ${appState.gradeFilter === "6" ? "active" : ""}" onclick="setGradeFilter('6')">
            Kl. 6 (${kl6Count})
          </button>
        </div>
      </div>

      <div class="path-meta-header">
        <div>
          <h2 class="path-meta-title">
            ${
              appState.gradeFilter === "6"
                ? "Basiswissen 6. Klasse Gymnasium"
                : appState.gradeFilter === "7"
                ? "Deutsch 7. Klasse Gymnasium"
                : "Deutsch 6. & 7. Klasse Gymnasium"
            }
          </h2>
          <div class="path-meta-sub">
            Tagesmission: ${appState.profile?.dailyXP || 0} / ${DEFAULT_DAILY_GOAL} XP · Serie: ${appState.profile?.streak || 1} Tag(e)
          </div>
        </div>
        <div class="path-meta-badges">
          <button type="button" class="duo-btn btn-outline btn-sm" onclick="switchTab('inhalt')">📑 Alle 20 Module (Inhalt)</button>
          <button type="button" class="duo-btn btn-outline btn-sm" onclick="switchTab('training')">🎮 12 Lernspiele</button>
          <button type="button" class="duo-btn btn-outline btn-sm" onclick="switchTab('wortschatz')">📘 ${totalVocab.toLocaleString("de-DE")} Wörter</button>
        </div>
      </div>

      ${
        visibleMods.length === 0
          ? `<div class="duo-card"><p>Keine Module gefunden. Bitte prüfe, ob <code>curriculum.js</code> korrekt eingebunden ist.</p></div>`
          : `<div class="learning-path-stream">
              ${visibleMods
                .map((mod) => {
                  const doneInMod = mod.subtopics.filter((s) => Boolean(completedMap[s.id])).length;
                  return `
                  <section class="unit-section" id="unit-${mod.id}">
                    <div class="unit-banner ${mod.themeClass}">
                      <div>
                        <div class="unit-banner-eyebrow">KLASSE ${mod.grade} · MODUL ${mod.index} · ${escapeHtml(mod.category)}</div>
                        <h3 class="unit-banner-title">${escapeHtml(mod.title)}</h3>
                        <p class="unit-banner-desc">${escapeHtml(mod.description)} (${doneInMod}/${mod.subtopics.length} abgeschlossen)</p>
                      </div>
                      <div class="unit-banner-right">
                        <button type="button" class="unit-hints-btn" onclick="openModuleHints('${mod.id}')">
                          ${SVG_ICONS.hints}
                          <span>HINWEISE</span>
                        </button>
                      </div>
                    </div>

                    <div class="path-stage-relative">
                      ${mod.index % 2 === 1 ? `<div class="path-football-float">${SVG_ICONS.footballBadge}</div>` : ""}

                      <div class="path-nodes-column">
                        ${mod.subtopics
                          .map((sub, sIdx) => {
                            const info = completedMap[sub.id];
                            const isDone = Boolean(info);
                            const isCurrent = sub.id === firstOpenSubId;
                            const offsetCls = snakeOffsets[(mod.index + sIdx) % snakeOffsets.length];
                            const btnColor = isDone ? "node-completed" : mod.nodeColorClass;
                            const extraAiCount = (appState.profile?.aiGeneratedQuestions?.[sub.id] || []).length;
                            const totalAvailable = sub.questions.length + extraAiCount;

                            let nodeSvg = SVG_ICONS.star;
                            if (isDone) nodeSvg = SVG_ICONS.trophy;
                            else if (sIdx === 1) nodeSvg = SVG_ICONS.book;
                            else if (sIdx === 2) nodeSvg = SVG_ICONS.dumbbell;

                            return `
                            <div class="path-node-wrapper ${offsetCls}">
                              ${isCurrent ? `<div class="path-start-bubble">ANSTOSS · STARTEN</div>` : ""}
                              <div class="path-node-circle-wrap">
                                ${isCurrent ? `<div class="path-node-active-ring"></div>` : ""}
                                <button type="button" class="path-node-btn ${btnColor}"
                                  onclick="${isCurrent ? `startSubtopicPractice('${sub.id}')` : `openTheoryForSubtopic('${sub.id}')`}"
                                  title="${escapeHtml(sub.title)}">
                                  ${nodeSvg}
                                  <span class="path-node-badge">${isDone ? `✓${info.runs || 1}` : `${totalAvailable}`}</span>
                                </button>
                              </div>
                              <div class="path-node-label">${escapeHtml(sub.title)}</div>
                              <div class="path-node-actions">
                                <button type="button" class="duo-btn btn-outline btn-sm" onclick="openTheoryForSubtopic('${sub.id}')">Regeln</button>
                                <button type="button" class="duo-btn btn-green btn-sm" onclick="startSubtopicPractice('${sub.id}')">Üben ▶</button>
                              </div>
                            </div>
                          `;
                          })
                          .join("")}
                      </div>
                    </div>
                  </section>
                `;
                })
                .join("")}
            </div>`
      }
    `;
  }

  // --------------------------------------------------------------------------
  // 12. ANSICHT 2: KOMPAKTES INHALTSVERZEICHNIS (Alle 20 Module & 60 Unterthemen)
  // --------------------------------------------------------------------------
  function renderInhaltView() {
    const container = document.getElementById("main-view");
    if (!container) return;

    const allMods = getNormalizedModules();
    const completedMap = appState.profile?.completedSubtopics || {};

    container.innerHTML = `
      <div class="hero-banner">
        <div class="hero-left">
          <div class="hero-mascot">📑</div>
          <div>
            <h1 class="hero-title">Inhaltsverzeichnis · Alle ${allMods.length} Module</h1>
            <p class="hero-subtitle">Kompakte Übersicht wie im Buch: Klicke auf ein Unterthema zum direkten Üben oder springe zum Modul im Lernpfad.</p>
          </div>
        </div>
        <button type="button" class="duo-btn btn-green btn-sm" onclick="switchTab('lernpfad')">⚽ Zurück zum Lernpfad</button>
      </div>

      <div class="toc-list">
        ${allMods
          .map((mod) => {
            const doneCount = mod.subtopics.filter((s) => Boolean(completedMap[s.id])).length;
            return `
            <article class="toc-module-card ${mod.themeClass}">
              <div class="toc-module-top">
                <div>
                  <div style="font-size:12px; font-weight:800; color:var(--text-muted); text-transform:uppercase;">
                    Klasse ${mod.grade} · Modul ${mod.index} · ${escapeHtml(mod.category)} (${doneCount}/${mod.subtopics.length})
                  </div>
                  <h3 class="toc-module-title">${escapeHtml(mod.title)}</h3>
                </div>
                <div style="display:flex; gap:8px; flex-wrap:wrap;">
                  <button type="button" class="duo-btn btn-outline btn-sm" onclick="openModuleHints('${mod.id}')">Regeln</button>
                  <button type="button" class="duo-btn btn-blue btn-sm" onclick="jumpToModuleOnPath('${mod.id}')">Im Pfad zeigen ↘</button>
                </div>
              </div>

              <div class="toc-subtopics-row">
                ${mod.subtopics
                  .map((sub, i) => {
                    const isDone = Boolean(completedMap[sub.id]);
                    return `
                    <button type="button" class="toc-subtopic-chip ${isDone ? "done" : ""}" onclick="startSubtopicPractice('${sub.id}')">
                      <span>${isDone ? "🏆" : `${mod.index}.${i + 1}`}</span>
                      <span>${escapeHtml(sub.title)}</span>
                      <span style="color:#58cc02; font-weight:900;">▶</span>
                    </button>
                  `;
                  })
                  .join("")}
              </div>
            </article>
          `;
          })
          .join("")}
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // 13. Theorie-Modal & Interaktiver Übungs-Player (mit Soundeffekten)
  // --------------------------------------------------------------------------
  window.openTheoryForSubtopic = function openTheoryForSubtopic(subId) {
    const sub = findSubtopicById(subId);
    if (!sub) return;

    const modal = document.getElementById("theory-modal");
    const badge = document.getElementById("theory-modal-badge");
    const title = document.getElementById("theory-modal-title");
    const body = document.getElementById("theory-modal-body");
    const startBtn = document.getElementById("theory-start-btn");

    if (badge) badge.textContent = `Klasse ${sub.grade} · ${sub.moduleTitle}`;
    if (title) title.textContent = sub.title;
    if (body) {
      const formattedExamples = sub.theory.examples.map(formatExampleHtml).filter(Boolean);
      body.innerHTML = `
        <div class="theory-rule-box">
          <strong>Regel & Erklärung:</strong><br>
          ${escapeHtml(sub.theory.rule)}
        </div>
        ${
          sub.theory.merksatz
            ? `<div class="theory-merksatz">💡 <strong>Merksatz:</strong> ${escapeHtml(sub.theory.merksatz)}</div>`
            : ""
        }
        ${
          formattedExamples.length > 0
            ? `<div>
                <strong style="font-size:14px;">Beispiele aus dem Unterricht:</strong>
                <ul class="theory-examples">
                  ${formattedExamples.map((html) => `<li>${html}</li>`).join("")}
                </ul>
              </div>`
            : ""
        }
      `;
    }
    if (startBtn) {
      startBtn.onclick = () => {
        closeTheoryModal();
        startSubtopicPractice(subId);
      };
    }
    if (modal) modal.classList.remove("hidden");
  };

  window.closeTheoryModal = function closeTheoryModal() {
    const modal = document.getElementById("theory-modal");
    if (modal) modal.classList.add("hidden");
  };

  window.startSubtopicPractice = function startSubtopicPractice(subId) {
    const sub = findSubtopicById(subId);
    if (!sub) return;

    const savedAi = (appState.profile?.aiGeneratedQuestions?.[subId] || []).map((q, idx) =>
      normalizeQuestion(q, subId, sub.title, 1000 + idx)
    );
    const pool = [...sub.questions, ...savedAi];
    const selected = shuffle(pool).slice(0, Math.min(8, pool.length));

    if (selected.length === 0) {
      window.showToast("Für dieses Thema sind noch keine Aufgaben hinterlegt.");
      return;
    }

    openExerciseSession({
      mode: "subtopic",
      subtopicId: subId,
      title: sub.title,
      questions: selected
    });
  };

  window.startWeaknessDrill = function startWeaknessDrill() {
    const list = appState.profile?.weaknesses || [];
    if (list.length === 0) {
      window.showToast("Keine offenen Fehler im Schwachstellen-Radar! 🎉");
      return;
    }
    const questions = shuffle(list)
      .slice(0, 8)
      .map((w, idx) => ({
        id: w.id || `weak_${idx}`,
        subtopicId: null,
        topic: w.topic || "Fehlertraining",
        kind: "input",
        prompt: w.question,
        answer: w.answer,
        explanation: w.explanation || "",
        isWeaknessItem: true
      }));

    openExerciseSession({
      mode: "weakness",
      subtopicId: null,
      title: "Schwachstellen-Training",
      questions
    });
  };

  function openExerciseSession(config) {
    appState.session = {
      mode: config.mode,
      subtopicId: config.subtopicId,
      title: config.title,
      questions: config.questions,
      index: 0,
      correctCount: 0,
      earnedXP: 0,
      answered: false,
      selectedOption: null,
      selectedWords: [],
      textInput: ""
    };

    const modal = document.getElementById("exercise-modal");
    if (modal) modal.classList.remove("hidden");
    renderCurrentExerciseStep();
  }

  window.closeExerciseModal = function closeExerciseModal() {
    const modal = document.getElementById("exercise-modal");
    if (modal) modal.classList.add("hidden");
    appState.session = null;
    renderCurrentTab();
  };

  function renderCurrentExerciseStep() {
    const s = appState.session;
    if (!s) return;

    const bar = document.getElementById("exercise-progress-bar");
    const counter = document.getElementById("exercise-counter");
    const body = document.getElementById("exercise-body");
    const fb = document.getElementById("exercise-feedback");
    const checkBtn = document.getElementById("exercise-check-btn");
    const hintBtn = document.getElementById("exercise-hint-btn");

    if (s.index >= s.questions.length) {
      window.playSoundEffect("complete");
      if (bar) bar.style.width = "100%";
      if (counter) counter.textContent = "Abpfiff!";
      if (fb) fb.classList.add("hidden");
      if (hintBtn) hintBtn.classList.add("hidden");

      const pct = Math.round((s.correctCount / s.questions.length) * 100);
      if (s.mode === "subtopic" && s.subtopicId && appState.profile) {
        const prev = appState.profile.completedSubtopics[s.subtopicId] || { runs: 0, bestScore: 0 };
        appState.profile.completedSubtopics[s.subtopicId] = {
          runs: prev.runs + 1,
          bestScore: Math.max(prev.bestScore, pct)
        };
        saveProfileToLocal(true);
      }

      if (body) {
        body.innerHTML = `
          <div style="text-align:center; padding: 18px 8px;">
            <div style="font-size:52px; margin-bottom:10px;">🏆⚽</div>
            <h2 style="margin:0 0 8px; font-size:25px; font-weight:700;">Starke Leistung, Daniel!</h2>
            <p style="color:var(--text-muted); font-size:16px; margin:0 0 20px;">
              <strong>${s.correctCount} von ${s.questions.length}</strong> Treffer (${pct}%) · <strong>+${s.earnedXP} XP</strong> gesammelt!
            </p>
            ${
              s.subtopicId && appState.adminConfig.apiKey
                ? `<button type="button" class="duo-btn btn-purple" id="btn-gen-more-ai" onclick="generateMoreAiExercises('${s.subtopicId}')">
                     ✨ 5 neue KI-Übungen zu diesem Thema generieren
                   </button>`
                : ""
            }
          </div>
        `;
      }
      if (checkBtn) {
        checkBtn.textContent = "WEITER";
        checkBtn.className = "duo-btn btn-green";
      }
      return;
    }

    const q = s.questions[s.index];
    const progressPct = Math.round((s.index / s.questions.length) * 100);
    if (bar) bar.style.width = `${progressPct}%`;
    if (counter) counter.textContent = `${s.index + 1} / ${s.questions.length}`;
    if (fb && !s.answered) fb.classList.add("hidden");
    if (hintBtn) hintBtn.classList.remove("hidden");
    if (checkBtn) {
      checkBtn.textContent = s.answered ? "WEITER" : "PRÜFEN";
      checkBtn.className = s.answered ? "duo-btn btn-blue" : "duo-btn btn-green";
    }

    let interactiveHtml = "";

    if (q.kind === "mc") {
      interactiveHtml = `
        <div class="exercise-options-list">
          ${q.options
            .map((opt, i) => {
              let cls = "exercise-option";
              if (s.answered) {
                if (opt === q.answer) cls += " correct";
                else if (s.selectedOption === opt) cls += " wrong";
              } else if (s.selectedOption === opt) {
                cls += " selected";
              }
              return `<button type="button" class="${cls}" onclick="selectExerciseOption(${i})" ${
                s.answered ? "disabled" : ""
              }>
                <span class="option-key-badge">${i + 1}</span>
                <span>${escapeHtml(opt)}</span>
              </button>`;
            })
            .join("")}
        </div>
      `;
    } else if (q.kind === "words") {
      interactiveHtml = `
        <div class="sentence-dropzone">
          ${
            s.selectedWords.length === 0
              ? `<span style="color:var(--text-light); font-size:14px; font-weight:700;">Klicke unten auf die Wörter, um den Satz zu bilden…</span>`
              : s.selectedWords
                  .map(
                    (wordIdx, pos) =>
                      `<button type="button" class="word-tile" onclick="removeExerciseWord(${pos})" ${
                        s.answered ? "disabled" : ""
                      }>${escapeHtml(q.words[wordIdx])}</button>`
                  )
                  .join("")
          }
        </div>
        <div class="word-bank-pool">
          ${q.words
            .map((w, idx) => {
              const used = s.selectedWords.includes(idx);
              return `<button type="button" class="word-tile" onclick="pickExerciseWord(${idx})" ${
                used || s.answered ? "disabled" : ""
              }>${escapeHtml(w)}</button>`;
            })
            .join("")}
        </div>
      `;
    } else {
      interactiveHtml = `
        <div style="display:flex; flex-direction:column; gap:10px;">
          <input type="text" id="exercise-text-input" class="form-input" value="${escapeHtml(s.textInput)}"
            placeholder="Deine Antwort eingeben..." autocomplete="off" autocorrect="off" spellcheck="false"
            oninput="updateExerciseTextInput(this.value)"
            onkeydown="if(event.key==='Enter') handleExercisePrimaryAction()" ${s.answered ? "disabled" : ""} />
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            ${["ä", "ö", "ü", "ß", "Ä", "Ö", "Ü"]
              .map(
                (c) =>
                  `<button type="button" class="duo-btn btn-outline btn-sm" onclick="insertExerciseUmlaut('${c}')" ${
                    s.answered ? "disabled" : ""
                  }>${c}</button>`
              )
              .join("")}
          </div>
        </div>
      `;
    }

    if (body) {
      body.innerHTML = `
        <div style="font-size:12.5px; font-weight:800; color:var(--text-muted); text-transform:uppercase; letter-spacing:0.6px; margin-bottom:4px;">
          ${escapeHtml(q.topic || s.title)}
        </div>
        <div class="exercise-character-row">
          <div class="exercise-coach-avatar">${SVG_ICONS.coachAvatar}</div>
          <div class="exercise-speech-bubble">${escapeHtml(q.prompt)}</div>
        </div>
        ${interactiveHtml}
      `;
    }

    if (q.kind === "input" && !s.answered) {
      const inp = document.getElementById("exercise-text-input");
      if (inp) inp.focus();
    }
  }

  window.selectExerciseOption = function selectExerciseOption(idx) {
    const s = appState.session;
    if (!s || s.answered) return;
    const q = s.questions[s.index];
    if (!q || !q.options || q.options[idx] === undefined) return;
    s.selectedOption = q.options[idx];
    renderCurrentExerciseStep();
  };

  window.pickExerciseWord = function pickExerciseWord(idx) {
    const s = appState.session;
    if (!s || s.answered || s.selectedWords.includes(idx)) return;
    s.selectedWords.push(idx);
    renderCurrentExerciseStep();
  };

  window.removeExerciseWord = function removeExerciseWord(pos) {
    const s = appState.session;
    if (!s || s.answered) return;
    s.selectedWords.splice(pos, 1);
    renderCurrentExerciseStep();
  };

  window.updateExerciseTextInput = function updateExerciseTextInput(val) {
    if (appState.session) appState.session.textInput = val;
  };

  window.insertExerciseUmlaut = function insertExerciseUmlaut(char) {
    const inp = document.getElementById("exercise-text-input");
    if (!inp || inp.disabled || !appState.session) return;
    const start = inp.selectionStart ?? inp.value.length;
    const end = inp.selectionEnd ?? inp.value.length;
    inp.value = inp.value.slice(0, start) + char + inp.value.slice(end);
    appState.session.textInput = inp.value;
    inp.focus();
    inp.setSelectionRange(start + 1, start + 1);
  };

  window.showExerciseHint = function showExerciseHint() {
    const s = appState.session;
    if (!s || s.index >= s.questions.length) return;
    const q = s.questions[s.index];
    const hintText =
      q.explanation ||
      `Achte genau auf die Wortstellung und Endungen. Gesucht wird eine Form mit „${q.answer.charAt(0)}…“.`;
    window.showToast("💡 " + hintText, 3800);
  };

  function normalizeCompare(str) {
    return String(str || "")
      .trim()
      .replace(/\s+/g, " ")
      .replace(/[.!?]+$/, "")
      .toLowerCase();
  }

  window.handleExercisePrimaryAction = function handleExercisePrimaryAction() {
    const s = appState.session;
    if (!s) return;

    if (s.index >= s.questions.length) {
      closeExerciseModal();
      return;
    }

    if (s.answered) {
      s.index += 1;
      s.answered = false;
      s.selectedOption = null;
      s.selectedWords = [];
      s.textInput = "";
      renderCurrentExerciseStep();
      return;
    }

    const q = s.questions[s.index];
    let userAns = "";
    if (q.kind === "mc") {
      if (!s.selectedOption) {
        window.showToast("Bitte wähle zuerst eine Antwort aus.");
        return;
      }
      userAns = s.selectedOption;
    } else if (q.kind === "words") {
      if (s.selectedWords.length === 0) {
        window.showToast("Bitte setze zuerst den Satz zusammen.");
        return;
      }
      userAns = s.selectedWords.map((i) => q.words[i]).join(" ");
    } else {
      userAns = (s.textInput || "").trim();
      if (!userAns) {
        window.showToast("Bitte gib zuerst deine Antwort ein.");
        return;
      }
    }

    const isCorrect = normalizeCompare(userAns) === normalizeCompare(q.answer);
    s.answered = true;

    if (appState.profile) {
      appState.profile.totalAnswered = (appState.profile.totalAnswered || 0) + 1;
      if (isCorrect) appState.profile.totalCorrect = (appState.profile.totalCorrect || 0) + 1;
    }

    const fb = document.getElementById("exercise-feedback");
    if (isCorrect) {
      window.playSoundEffect("correct");
      s.correctCount += 1;
      s.earnedXP += 15;
      window.awardXP(15);
      if (q.isWeaknessItem) resolveWeaknessByQuestion(q.prompt);

      if (fb) {
        fb.className = "exercise-feedback ok";
        fb.innerHTML = `⚽ <strong>Volltreffer! (+15 XP)</strong>${
          q.explanation ? `<br><small>${escapeHtml(q.explanation)}</small>` : ""
        }`;
        fb.classList.remove("hidden");
      }
    } else {
      window.playSoundEffect("wrong");
      window.recordWeakness({
        id: q.id,
        topic: q.topic || s.title,
        question: q.prompt,
        answer: q.answer,
        explanation: q.explanation
      });
      if (fb) {
        fb.className = "exercise-feedback err";
        fb.innerHTML = `❌ <strong>Knapp daneben.</strong> Richtige Lösung: <strong>${escapeHtml(q.answer)}</strong>${
          q.explanation ? `<br><small>${escapeHtml(q.explanation)}</small>` : ""
        }`;
        fb.classList.remove("hidden");
      }
    }

    saveProfileToLocal(true);
    renderCurrentExerciseStep();
  };

  document.addEventListener("keydown", (e) => {
    const s = appState.session;
    if (!s) return;
    if (e.key === "Escape") {
      closeExerciseModal();
      return;
    }
    if (e.key === "Enter" && document.activeElement?.id !== "exercise-text-input") {
      e.preventDefault();
      handleExercisePrimaryAction();
      return;
    }
    if (!s.answered && ["1", "2", "3", "4"].includes(e.key)) {
      const idx = Number(e.key) - 1;
      selectExerciseOption(idx);
    }
  });

  // --------------------------------------------------------------------------
  // 14. ANSICHT 3: WORTSCHATZ (Themen-Filter repariert + KI-Erweiterung auf 1.500)
  // --------------------------------------------------------------------------
  function getNormalizedVocabCategories() {
    if (typeof VOCAB_CATEGORIES === "undefined" || !Array.isArray(VOCAB_CATEGORIES)) return [];
    return VOCAB_CATEGORIES.map((c, idx) => {
      if (typeof c === "string") return { id: String(idx), name: c };
      return {
        id: String(c.id ?? idx),
        name: c.name || c.title || `Kategorie ${idx + 1}`
      };
    });
  }

  window.renderWortschatzView = function renderWortschatzView() {
    const container = document.getElementById("main-view");
    if (!container) return;

    const allVocab = getCombinedVocabulary();
    const learnedMap = appState.profile?.learnedVocab || {};
    const learnedCount = Object.keys(learnedMap).length;
    const categories = getNormalizedVocabCategories();

    const posKeys = Array.from(new Set(allVocab.map((v) => v.pos).filter(Boolean)));
    const q = appState.vocabSearch.trim().toLowerCase();

    const filtered = allVocab.filter((item) => {
      if (appState.vocabCat !== "all" && String(item.cat) !== String(appState.vocabCat)) return false;
      if (appState.vocabPos !== "all" && String(item.pos) !== String(appState.vocabPos)) return false;
      if (appState.vocabOnlyUnlearned && learnedMap[item.id]) return false;
      if (q) {
        const hay = `${item.word} ${item.meaning} ${item.example}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const visibleItems = filtered.slice(0, appState.vocabLimit);

    container.innerHTML = `
      <div class="hero-banner">
        <div class="hero-left">
          <div class="hero-mascot">📘</div>
          <div>
            <h1 class="hero-title">Gymnasium-Wortschatz (${allVocab.length.toLocaleString("de-DE")} Wörter)</h1>
            <p class="hero-subtitle">Bereits gemeistert: <strong>${learnedCount} / ${allVocab.length}</strong> Begriffe · Mit Vorlesefunktion & Beispielsätzen</p>
          </div>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" class="duo-btn btn-blue btn-sm" onclick="switchTab('training')">🎮 Mit diesen Wörtern spielen</button>
          <button type="button" class="duo-btn btn-purple btn-sm" id="btn-expand-vocab" onclick="expandVocabWithAi()">
            ✨ +30 neue Wörter (KI)
          </button>
        </div>
      </div>

      <div class="vocab-toolbar">
        <input type="search" class="form-input vocab-search-input" placeholder="Wort, Bedeutung oder Beispielsatz suchen..."
          value="${escapeHtml(appState.vocabSearch)}" oninput="updateVocabSearch(this.value)" />
        <select class="form-select" style="width:auto;" onchange="updateVocabPos(this.value)">
          <option value="all" ${appState.vocabPos === "all" ? "selected" : ""}>Alle Wortarten</option>
          ${posKeys
            .map(
              (k) => `<option value="${escapeHtml(k)}" ${appState.vocabPos === k ? "selected" : ""}>${escapeHtml(getPosLabel(k))}</option>`
            )
            .join("")}
        </select>
        <button type="button" class="filter-pill ${appState.vocabOnlyUnlearned ? "active" : ""}" onclick="toggleVocabUnlearned()">
          ${appState.vocabOnlyUnlearned ? "✓ Nur neue Wörter" : "Nur neue Wörter"}
        </button>
      </div>

      <div class="vocab-category-pills">
        <button type="button" class="filter-pill btn-sm ${appState.vocabCat === "all" ? "active" : ""}" onclick="setVocabCategory('all')">
          Alle (${allVocab.length})
        </button>
        ${categories
          .map((c) => {
            const countInCat = allVocab.filter((v) => String(v.cat) === String(c.id)).length;
            return `
            <button type="button" class="filter-pill btn-sm ${String(appState.vocabCat) === String(c.id) ? "active" : ""}"
              onclick="setVocabCategory('${escapeHtml(c.id)}')">
              ${escapeHtml(c.name)} (${countInCat})
            </button>
          `;
          })
          .join("")}
      </div>

      <p style="font-size:13.5px; font-weight:700; color:var(--text-muted); margin:0 0 12px;">
        Zeige ${visibleItems.length} von ${filtered.length} Treffern:
      </p>

      <div class="vocab-grid">
        ${visibleItems
          .map((item) => {
            const isLearned = Boolean(learnedMap[item.id]);
            const safeWord = escapeHtml(item.word).replace(/'/g, "\\'");
            return `
            <article class="vocab-card ${isLearned ? "learned" : ""}">
              <div class="vocab-card-top">
                <span class="pos-badge">${escapeHtml(getPosLabel(item.pos))}</span>
                <button type="button" class="duo-btn btn-outline btn-sm" style="padding:4px 9px;" onclick="speakGermanWord('${safeWord}')" title="Anhören">
                  🔊
                </button>
              </div>
              <div class="vocab-word">${escapeHtml(item.word)}</div>
              <div class="vocab-meaning">${escapeHtml(item.meaning)}</div>
              <div class="vocab-example">„${escapeHtml(item.example)}“</div>
              <div class="vocab-card-footer">
                <button type="button" class="duo-btn ${isLearned ? "btn-green" : "btn-outline"} btn-sm w-full"
                  onclick="toggleLearnedVocab('${escapeHtml(item.id)}')">
                  ${isLearned ? "✓ Gelernt" : "Als gelernt markieren (+2 XP)"}
                </button>
              </div>
            </article>
          `;
          })
          .join("")}
      </div>

      ${
        filtered.length > visibleItems.length
          ? `<div style="text-align:center; margin-top:20px;">
               <button type="button" class="duo-btn btn-outline" onclick="loadMoreVocab()">Weitere 60 Wörter anzeigen (${
                 filtered.length - visibleItems.length
               } verbleibend)</button>
             </div>`
          : ""
      }
    `;
  };

  window.setVocabCategory = function setVocabCategory(catId) {
    appState.vocabCat = String(catId);
    appState.vocabLimit = 60;
    renderWortschatzView();
  };

  window.updateVocabPos = function updateVocabPos(pos) {
    appState.vocabPos = String(pos);
    appState.vocabLimit = 60;
    renderWortschatzView();
  };

  window.updateVocabSearch = function updateVocabSearch(val) {
    appState.vocabSearch = val;
    appState.vocabLimit = 60;
    renderWortschatzView();
  };

  window.toggleVocabUnlearned = function toggleVocabUnlearned() {
    appState.vocabOnlyUnlearned = !appState.vocabOnlyUnlearned;
    renderWortschatzView();
  };

  window.loadMoreVocab = function loadMoreVocab() {
    appState.vocabLimit += 60;
    renderWortschatzView();
  };

  window.toggleLearnedVocab = function toggleLearnedVocab(vocabId) {
    if (!appState.profile) return;
    if (appState.profile.learnedVocab[vocabId]) {
      delete appState.profile.learnedVocab[vocabId];
    } else {
      appState.profile.learnedVocab[vocabId] = true;
      window.playSoundEffect("correct");
      window.awardXP(2);
    }
    saveProfileToLocal(true);
    renderWortschatzView();
  };

  window.expandVocabWithAi = async function expandVocabWithAi() {
    const categories = getNormalizedVocabCategories();
    const targetCat =
      appState.vocabCat !== "all"
        ? categories.find((c) => String(c.id) === String(appState.vocabCat)) || categories[0]
        : categories[Math.floor(Math.random() * Math.max(1, categories.length))] || { id: "0", name: "Bildung & Wissen" };

    const existingWords = getCombinedVocabulary()
      .filter((v) => String(v.cat) === String(targetCat.id))
      .map((v) => v.word)
      .slice(0, 25)
      .join(", ");

    const btn = document.getElementById("btn-expand-vocab");
    if (btn) {
      btn.disabled = true;
      btn.textContent = "⏳ Generiere 30 Wörter…";
    }

    try {
      const prompt = `Erstelle genau 30 anspruchsvolle deutsche Gymnasium-Vokabeln (Klasse 6–7) für die Kategorie "${targetCat.name}".
Vermeide diese bereits vorhandenen Wörter: ${existingWords || "keine"}.
Antworte AUSSCHLIESSLICH mit einem gültigen JSON-Array ohne Markdown. Format pro Objekt:
{"word":"der Begriff (mit Artikel bei Nomen)","pos":"N","meaning":"kindgerechte Erklärung","example":"Passender Beispielsatz."}`;

      const raw = await callGeminiModel(prompt);
      const startIdx = raw.indexOf("[");
      const endIdx = raw.lastIndexOf("]");
      if (startIdx === -1 || endIdx === -1) throw new Error("Kein JSON-Array erkannt.");
      const parsed = JSON.parse(raw.slice(startIdx, endIdx + 1));
      if (!Array.isArray(parsed) || parsed.length === 0) throw new Error("Keine gültigen Wörter erhalten.");

      if (!Array.isArray(appState.profile.aiVocab)) appState.profile.aiVocab = [];
      parsed.forEach((item, i) => {
        if (item && item.word && item.meaning) {
          appState.profile.aiVocab.push({
            id: `ai_v_${Date.now()}_${i}`,
            cat: targetCat.id,
            pos: item.pos || "N",
            word: String(item.word).trim(),
            meaning: String(item.meaning).trim(),
            example: String(item.example || "").trim()
          });
        }
      });

      saveProfileToLocal(true);
      window.playSoundEffect("complete");
      window.showToast(`✨ ${parsed.length} neue Wörter zu „${targetCat.name}“ hinzugefügt!`);
      renderWortschatzView();
    } catch (err) {
      window.showToast("KI-Fehler: " + err.message, 4200);
      if (btn) {
        btn.disabled = false;
        btn.textContent = "✨ +30 neue Wörter (KI)";
      }
    }
  };

  // --------------------------------------------------------------------------
  // 15. ANSICHT 5: THEORIE-BIBLIOTHEK
  // --------------------------------------------------------------------------
  function renderTheorieView() {
    const container = document.getElementById("main-view");
    if (!container) return;

    const mods = getNormalizedModules();
    const q = appState.theorySearch.trim().toLowerCase();

    const entries = [];
    mods.forEach((m) => {
      if (appState.theoryGrade !== "all" && String(m.grade) !== appState.theoryGrade) return;
      m.subtopics.forEach((st) => {
        if (q) {
          const hay = `${m.title} ${st.title} ${st.theory.rule} ${st.theory.merksatz}`.toLowerCase();
          if (!hay.includes(q)) return;
        }
        entries.push({ mod: m, sub: st });
      });
    });

    container.innerHTML = `
      <div class="hero-banner">
        <div class="hero-left">
          <div class="hero-mascot">📒</div>
          <div>
            <h1 class="hero-title">Grammatik- & Methoden-Bibliothek</h1>
            <p class="hero-subtitle">Alle Regeln, Merksätze und Beispiele der 6. und 7. Klasse kompakt nachschlagen.</p>
          </div>
        </div>
        <div class="filter-pill-group">
          <button type="button" class="filter-pill btn-sm ${appState.theoryGrade === "all" ? "active" : ""}" onclick="setTheoryGrade('all')">Alle</button>
          <button type="button" class="filter-pill btn-sm ${appState.theoryGrade === "7" ? "active" : ""}" onclick="setTheoryGrade('7')">Kl. 7</button>
          <button type="button" class="filter-pill btn-sm ${appState.theoryGrade === "6" ? "active" : ""}" onclick="setTheoryGrade('6')">Kl. 6</button>
        </div>
      </div>

      <div style="margin-bottom:16px;">
        <input type="search" class="form-input" placeholder="Nach Regel, Zeitform, Satzglied oder Stichwort suchen..."
          value="${escapeHtml(appState.theorySearch)}" oninput="updateTheorySearch(this.value)" />
      </div>

      <div class="theory-list">
        ${entries
          .map(({ mod, sub }) => {
            const formattedExamples = sub.theory.examples.map(formatExampleHtml).filter(Boolean);
            return `
            <article class="theory-card">
              <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
                <span class="pill-badge pill-blue">Klasse ${mod.grade} · ${escapeHtml(mod.title)}</span>
                <button type="button" class="duo-btn btn-green btn-sm" onclick="startSubtopicPractice('${sub.id}')">Thema üben ▶</button>
              </div>
              <h3 style="margin:10px 0 6px; font-size:18.5px; font-weight:700;">${escapeHtml(sub.title)}</h3>
              <div class="theory-rule-box">${escapeHtml(sub.theory.rule)}</div>
              ${
                sub.theory.merksatz
                  ? `<div class="theory-merksatz">💡 <strong>Merksatz:</strong> ${escapeHtml(sub.theory.merksatz)}</div>`
                  : ""
              }
              ${
                formattedExamples.length > 0
                  ? `<ul class="theory-examples">
                      ${formattedExamples.map((html) => `<li>${html}</li>`).join("")}
                    </ul>`
                  : ""
              }
            </article>
          `;
          })
          .join("")}
      </div>
    `;
  }

  window.setTheoryGrade = function setTheoryGrade(g) {
    appState.theoryGrade = g;
    renderTheorieView();
  };

  window.updateTheorySearch = function updateTheorySearch(val) {
    appState.theorySearch = val;
    renderTheorieView();
  };

  // --------------------------------------------------------------------------
  // 16. ANSICHT 6: FEHLERTRAINING
  // --------------------------------------------------------------------------
  function renderFehlertrainingView() {
    const container = document.getElementById("main-view");
    if (!container) return;

    const list = appState.profile?.weaknesses || [];

    container.innerHTML = `
      <div class="hero-banner">
        <div class="hero-left">
          <div class="hero-mascot">🎯</div>
          <div>
            <h1 class="hero-title">Gezieltes Fehlertraining</h1>
            <p class="hero-subtitle">Falsch beantwortete Aufgaben werden hier automatisch gesammelt, bis du sie sicher beherrschst.</p>
          </div>
        </div>
        ${
          list.length > 0
            ? `<button type="button" class="duo-btn btn-red" onclick="startWeaknessDrill()">Alle ${list.length} Fehler jetzt üben ▶</button>`
            : ""
        }
      </div>

      ${
        list.length === 0
          ? `<div class="duo-card" style="text-align:center; padding:34px 20px;">
               <div style="font-size:48px; margin-bottom:10px;">⚽🏆</div>
               <h3 style="margin:0 0 6px; font-size:20px; font-weight:700;">Keine offenen Schwachstellen!</h3>
               <p style="color:var(--text-muted); margin:0 0 18px;">Alle bisherigen Aufgaben sitzen sicher. Starte neue Einheiten im Lernpfad!</p>
               <button type="button" class="duo-btn btn-green" onclick="switchTab('lernpfad')">Zum Lernpfad</button>
             </div>`
          : `<div class="theory-list">
              ${list
                .map(
                  (w, idx) => `
                  <div class="duo-card" style="display:flex; justify-content:space-between; align-items:flex-start; gap:14px; flex-wrap:wrap;">
                    <div style="flex:1; min-width:220px;">
                      <div style="display:flex; gap:8px; align-items:center; margin-bottom:6px;">
                        <span class="pill-badge pill-red">${w.wrongCount || 1}× verfehlt</span>
                        <span class="pill-badge pill-gray">${escapeHtml(w.topic)}</span>
                      </div>
                      <div style="font-size:16px; font-weight:800; margin-bottom:6px;">${escapeHtml(w.question)}</div>
                      <div style="font-size:14px; color:#58cc02; font-weight:800;">Lösung: ${escapeHtml(w.answer)}</div>
                      ${
                        w.explanation
                          ? `<div style="font-size:13px; color:var(--text-muted); margin-top:4px;">${escapeHtml(w.explanation)}</div>`
                          : ""
                      }
                    </div>
                    <button type="button" class="duo-btn btn-outline btn-sm" onclick="removeWeaknessIndex(${idx})">Abhaken ✓</button>
                  </div>
                `
                )
                .join("")}
            </div>`
      }
    `;
  }

  window.removeWeaknessIndex = function removeWeaknessIndex(idx) {
    if (!appState.profile) return;
    appState.profile.weaknesses.splice(idx, 1);
    saveProfileToLocal(true);
    renderFehlertrainingView();
  };

  // --------------------------------------------------------------------------
  // 17. ANSICHT 7: KI-COACH & KI-AUFGABENGENERATOR
  // --------------------------------------------------------------------------
  async function callGeminiModel(userPrompt, systemInstruction = null) {
    const apiKey = (appState.adminConfig.apiKey || "").trim();
    if (!apiKey) {
      throw new Error("Kein Gemini API-Schlüssel hinterlegt. Bitte unter 'Profil & Admin' eintragen.");
    }
    const model = getActiveModelName();
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;

    const body = {
      contents: [{ role: "user", parts: [{ text: userPrompt }] }],
      generationConfig: { temperature: 0.65 }
    };
    const sysText = systemInstruction || appState.adminConfig.systemPrompt;
    if (sysText) {
      body.systemInstruction = { parts: [{ text: sysText }] };
    }

    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    const data = await res.json();
    if (!res.ok) {
      const msg = data?.error?.message || `HTTP ${res.status}`;
      throw new Error(`${msg} (Modell: ${model})`);
    }
    const reply = data?.candidates?.[0]?.content?.parts?.map((p) => p.text).join("") || "";
    if (!reply) throw new Error("Leere Antwort vom KI-Modell erhalten.");
    return reply;
  }

  window.generateMoreAiExercises = async function generateMoreAiExercises(subId) {
    const sub = findSubtopicById(subId);
    if (!sub) return;
    const btn = document.getElementById("btn-gen-more-ai");
    if (btn) {
      btn.disabled = true;
      btn.textContent = "⏳ KI erstellt 5 neue Aufgaben…";
    }
    try {
      const prompt = `Erstelle genau 5 abwechslungsreiche Übungsaufgaben für das Gymnasium (Klasse ${sub.grade}) zum Thema "${sub.title}" (${sub.moduleTitle}).
Regel-Kontext: ${sub.theory.rule}
Antworte AUSSCHLIESSLICH mit einem gültigen JSON-Array ohne Markdown. Format pro Objekt:
{"q":"Aufgabentext","options":["Option A","Option B","Option C","Option D"],"correct":0,"explanation":"Kurze Erklärung"}`;

      const raw = await callGeminiModel(prompt);
      const startIdx = raw.indexOf("[");
      const endIdx = raw.lastIndexOf("]");
      if (startIdx === -1 || endIdx === -1) throw new Error("Kein JSON-Array in der KI-Antwort gefunden.");
      const parsed = JSON.parse(raw.slice(startIdx, endIdx + 1));
      if (!Array.isArray(parsed) || parsed.length === 0) throw new Error("Ungültiges Aufgabenformat.");

      if (!appState.profile.aiGeneratedQuestions) appState.profile.aiGeneratedQuestions = {};
      const existing = appState.profile.aiGeneratedQuestions[subId] || [];
      appState.profile.aiGeneratedQuestions[subId] = [...existing, ...parsed];
      saveProfileToLocal(true);

      window.showToast(`✨ ${parsed.length} neue KI-Aufgaben gespeichert!`);
      closeExerciseModal();
      startSubtopicPractice(subId);
    } catch (err) {
      window.showToast("KI-Fehler: " + err.message, 4000);
      if (btn) {
        btn.disabled = false;
        btn.textContent = "✨ 5 neue KI-Übungen generieren";
      }
    }
  };

  function renderKiCoachView() {
    const container = document.getElementById("main-view");
    if (!container) return;

    const hasKey = Boolean((appState.adminConfig.apiKey || "").trim());
    const activeModel = getActiveModelName();

    container.innerHTML = `
      <div class="hero-banner">
        <div class="hero-left">
          <div class="hero-mascot">${SVG_ICONS.coachAvatar}</div>
          <div>
            <h1 class="hero-title">Daniels persönlicher KI-Coach</h1>
            <p class="hero-subtitle">Aktives Modell: <strong>${escapeHtml(activeModel)}</strong> · ${
              hasKey ? "🟢 API verbunden" : "🟡 API-Schlüssel fehlt (unter Profil & Admin eintragen)"
            }</p>
          </div>
        </div>
        <button type="button" class="duo-btn btn-outline btn-sm" onclick="switchTab('profil')">⚙️ Modell & Key</button>
      </div>

      <div class="chat-shell">
        <div class="chat-messages" id="ki-chat-messages">
          ${appState.chatHistory
            .map(
              (m) => `
              <div class="chat-bubble ${m.role === "user" ? "user" : "ai"}">${escapeHtml(m.text)}</div>
            `
            )
            .join("")}
        </div>

        <div class="chat-quick-prompts">
          <button type="button" class="filter-pill btn-sm" onclick="sendQuickCoachPrompt('Erkläre mir den Unterschied zwischen Konjunktiv I und Konjunktiv II mit Beispielen.')">
            Konjunktiv I vs. II
          </button>
          <button type="button" class="filter-pill btn-sm" onclick="sendQuickCoachPrompt('Gib mir 3 Übungssätze zur Kommasetzung bei Relativsätzen.')">
            Kommasetzung üben
          </button>
          <button type="button" class="filter-pill btn-sm" onclick="sendQuickCoachPrompt('Wie baut man eine Erörterung in der 7. Klasse auf?')">
            Aufbau Erörterung
          </button>
        </div>

        <div class="chat-input-row">
          <input type="text" id="ki-chat-input" class="form-input" placeholder="Stelle eine Frage zu Grammatik, Rechtschreibung oder Texten..."
            onkeydown="if(event.key==='Enter') sendKiCoachMessage()" ${appState.chatBusy ? "disabled" : ""} />
          <button type="button" class="duo-btn btn-green" onclick="sendKiCoachMessage()" ${appState.chatBusy ? "disabled" : ""}>
            ${appState.chatBusy ? "…" : "Senden ➤"}
          </button>
        </div>
      </div>
    `;

    const msgBox = document.getElementById("ki-chat-messages");
    if (msgBox) msgBox.scrollTop = msgBox.scrollHeight;
  }

  window.sendQuickCoachPrompt = function sendQuickCoachPrompt(text) {
    const inp = document.getElementById("ki-chat-input");
    if (inp) inp.value = text;
    sendKiCoachMessage();
  };

  window.sendKiCoachMessage = async function sendKiCoachMessage() {
    if (appState.chatBusy) return;
    const inp = document.getElementById("ki-chat-input");
    const text = (inp?.value || "").trim();
    if (!text) return;

    appState.chatHistory.push({ role: "user", text });
    appState.chatHistory.push({ role: "ai", text: "⏳ Denke nach…" });
    appState.chatBusy = true;
    renderKiCoachView();

    try {
      const reply = await callGeminiModel(text);
      appState.chatHistory[appState.chatHistory.length - 1] = { role: "ai", text: reply };
    } catch (err) {
      appState.chatHistory[appState.chatHistory.length - 1] = {
        role: "ai",
        text: `⚠️ Hinweis: ${err.message}\n\nTipp: Hinterlege deinen Google AI Studio API-Key unter „Profil & Admin“, damit ich alle Fragen direkt beantworten kann.`
      };
    } finally {
      appState.chatBusy = false;
      renderKiCoachView();
    }
  };

  // --------------------------------------------------------------------------
  // 18. ANSICHT 8: PROFIL & ADMIN STEUERZENTRALE
  // --------------------------------------------------------------------------
  function renderProfilAdminView() {
    const container = document.getElementById("main-view");
    if (!container) return;

    const prof = appState.profile;
    const cfg = appState.adminConfig;
    const modStats = computeModuleCompletionStats();
    const accuracy =
      prof.totalAnswered > 0 ? Math.round(((prof.totalCorrect || 0) / prof.totalAnswered) * 100) : 100;
    const hasCloud = Boolean((cfg.firebaseUrl || "").trim());

    container.innerHTML = `
      <div class="admin-stack">
        <section class="duo-card">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap; margin-bottom:6px;">
            <h2 style="margin:0; font-size:20px; font-weight:700;">Schüler-Profil & Geräte-Sync</h2>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button type="button" class="duo-btn btn-outline btn-sm" onclick="toggleSoundEffects()">
                ${appState.soundEnabled ? "🔊 Ton ist an" : "🔇 Ton ist aus"}
              </button>
              <button type="button" class="duo-btn btn-outline btn-sm" onclick="toggleDarkMode()">
                ${appState.darkMode ? "☀️ Hellmodus aktivieren" : "🌙 Dunkelmodus aktivieren"}
              </button>
            </div>
          </div>
          <p style="margin:0 0 12px; font-size:14px; color:var(--text-muted);">
            Mit demselben Profilcode bleibt Daniels Lernstand auf dem iPad und später auf dem MacBook Air synchron.
          </p>

          <div style="margin-bottom:12px;">
            <span class="pill-badge ${hasCloud ? "pill-green" : "pill-gray"}">
              ${hasCloud ? "Cloud-Sync aktiv (Firebase RTDB)" : "Lokaler iPad-/Browser-Speicher aktiv"}
            </span>
          </div>

          <div style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:12px;">
            ${appState.knownProfiles
              .map(
                (pCode) => `
                <button type="button" class="filter-pill btn-sm ${pCode === prof.code ? "active" : ""}"
                  onclick="activateProfileCode('${escapeHtml(pCode)}')">
                  ${escapeHtml(pCode)}
                </button>
              `
              )
              .join("")}
          </div>

          <div style="display:flex; gap:10px; flex-wrap:wrap; margin-bottom:14px;">
            <input type="text" id="profile-code-input" class="form-input" style="flex:1; min-width:210px; text-transform:uppercase;"
              value="${escapeHtml(prof.code)}" placeholder="z. B. SCHUELER-7G oder TEST-ADMIN-01" />
            <button type="button" class="duo-btn btn-green" onclick="activateProfileFromInput()">
              Profilcode aktivieren
            </button>
          </div>

          <div style="display:flex; gap:10px; flex-wrap:wrap;">
            <button type="button" class="duo-btn btn-outline btn-sm" onclick="exportProfileBackup()">
              ⬇️ Lernstand als JSON sichern
            </button>
            <button type="button" class="duo-btn btn-outline btn-sm" onclick="document.getElementById('backup-file-input').click()">
              ⬆️ Lernstand-Backup laden
            </button>
            <input type="file" id="backup-file-input" accept=".json" class="hidden" onchange="importProfileBackup(event)" />
          </div>
        </section>

        <section class="admin-banner-dark">
          <div>
            <div class="admin-banner-eyebrow">${appState.adminLocked ? "ADMIN-MODUS GESPERRT" : "ADMIN-MODUS ENTSPERRT"}</div>
            <h2 class="admin-banner-title">Steuerzentrale · Daniel DeutschCoach</h2>
          </div>
          <button type="button" class="duo-btn btn-dark btn-sm" style="border:1.5px solid #37464f;" onclick="toggleAdminLock()">
            ${appState.adminLocked ? "Entsperren 🔓" : "Sperren"}
          </button>
        </section>

        ${
          appState.adminLocked
            ? ""
            : `<section class="duo-card">
                <h2 style="margin:0 0 14px; font-size:20px; font-weight:700;">Gemini API, Modell-Auswahl & Cloud-Sync</h2>

                <div class="form-grid-2">
                  <div class="form-field">
                    <label class="form-label" for="admin-api-key">Gemini API-Schlüssel (Google AI Studio)</label>
                    <input type="password" id="admin-api-key" class="form-input" value="${escapeHtml(cfg.apiKey)}"
                      placeholder="AIzaSy..." autocomplete="off" />
                  </div>

                  <div class="form-field">
                    <label class="form-label" for="admin-model-select">KI-Modell auswählen</label>
                    <select id="admin-model-select" class="form-select" onchange="handleAdminModelSelect(this.value)">
                      ${MODEL_OPTIONS.map(
                        (m) => `<option value="${m.id}" ${cfg.model === m.id ? "selected" : ""}>${escapeHtml(m.label)}</option>`
                      ).join("")}
                    </select>
                  </div>

                  <div class="form-field">
                    <label class="form-label" for="admin-firebase-url">Firebase Realtime Database URL (optional für Cloud-Sync)</label>
                    <input type="text" id="admin-firebase-url" class="form-input" value="${escapeHtml(cfg.firebaseUrl)}"
                      placeholder="https://dein-projekt-default-rtdb.europe-west1.firebasedatabase.app" />
                  </div>

                  <div class="form-field">
                    <label class="form-label" for="admin-vault-secret">Vault-Pfad / Secret (optional, z. B. für /vault/...)</label>
                    <input type="text" id="admin-vault-secret" class="form-input" value="${escapeHtml(cfg.vaultSecret || "")}"
                      placeholder="Leer lassen für /profiles/..." />
                  </div>
                </div>

                <div id="custom-model-row" class="form-field ${cfg.model === "custom" ? "" : "hidden"}" style="margin-top:12px;">
                  <label class="form-label" for="admin-custom-model">Benutzerdefinierter Modellname (exakte Modell-ID)</label>
                  <input type="text" id="admin-custom-model" class="form-input" value="${escapeHtml(cfg.customModel || "")}"
                    placeholder="z. B. gemini-4-hydrogen oder gemini-2.5-flash" />
                </div>

                <div class="form-field" style="margin-top:12px;">
                  <label class="form-label" for="admin-system-prompt">System-Prompt für KI-Coach & Aufgabengenerator</label>
                  <textarea id="admin-system-prompt" class="form-textarea" rows="3">${escapeHtml(cfg.systemPrompt || "")}</textarea>
                </div>

                <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:16px;">
                  <button type="button" class="duo-btn btn-green" onclick="saveAdminSettings()">
                    Alle Einstellungen speichern
                  </button>
                  <button type="button" class="duo-btn btn-outline" id="btn-test-ai" onclick="testGeminiConnection()">
                    🔌 KI-Verbindung testen
                  </button>
                  <button type="button" class="duo-btn btn-outline" onclick="copyIpadSetupLink()">
                    🔗 iPad-Setup-Link kopieren
                  </button>
                </div>

                <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:14px; padding-top:14px; border-top:2px solid var(--border-color);">
                  <button type="button" class="duo-btn btn-outline btn-sm" onclick="awardXP(100); renderProfilAdminView(); showToast('+100 Test-XP gutgeschrieben');">
                    ⚡ +100 Test-XP
                  </button>
                  <button type="button" class="duo-btn btn-outline btn-sm" onclick="resetCurrentProfileProgress()">
                    🗑️ Fortschritt von ${escapeHtml(prof.code)} zurücksetzen
                  </button>
                </div>
              </section>`
        }

        <section class="duo-card">
          <h2 style="margin:0 0 14px; font-size:20px; font-weight:700;">Lern-Analyse & Fortschritt (${escapeHtml(prof.code)})</h2>

          <div class="stats-grid-4">
            <div class="stat-tile">
              <div class="stat-tile-label">Trefferquote</div>
              <div class="stat-tile-value text-green">${accuracy}%</div>
            </div>
            <div class="stat-tile">
              <div class="stat-tile-label">Gelöste Aufgaben</div>
              <div class="stat-tile-value">${prof.totalAnswered || 0}</div>
            </div>
            <div class="stat-tile">
              <div class="stat-tile-label">Module Kl. 7</div>
              <div class="stat-tile-value text-blue">${modStats.kl7Done} / ${modStats.kl7Total}</div>
            </div>
            <div class="stat-tile">
              <div class="stat-tile-label">Module Kl. 6</div>
              <div class="stat-tile-value text-green">${modStats.kl6Done} / ${modStats.kl6Total}</div>
            </div>
          </div>

          <div style="margin-top:16px;">
            <div style="font-size:13px; font-weight:800; color:var(--text-main); margin-bottom:8px;">
              Aktuelles Fehlerprotokoll (Schwachstellen):
            </div>
            <div class="error-log-box">
              ${
                (prof.weaknesses || []).length === 0
                  ? "Keine offenen Schwachstellen im Fehlerprotokoll."
                  : (prof.weaknesses || [])
                      .slice(0, 8)
                      .map(
                        (w) =>
                          `• <strong>${escapeHtml(w.topic)}:</strong> ${escapeHtml(w.question)} → <em>${escapeHtml(w.answer)}</em>`
                      )
                      .join("<br>")
              }
            </div>
          </div>
        </section>
      </div>
    `;
  }

  window.activateProfileCode = function activateProfileCode(code) {
    const clean = String(code || "").trim().toUpperCase();
    if (!clean) return;
    loadProfileData(clean);
    renderCurrentTab();
    window.showToast(`Profil ${clean} aktiviert! 👤`);
    if (appState.adminConfig.firebaseUrl) {
      syncNow();
    }
  };

  window.activateProfileFromInput = function activateProfileFromInput() {
    const inp = document.getElementById("profile-code-input");
    const val = (inp?.value || "").trim().toUpperCase();
    if (!val) {
      window.showToast("Bitte einen gültigen Profilcode eingeben.");
      return;
    }
    activateProfileCode(val);
  };

  window.toggleAdminLock = function toggleAdminLock() {
    appState.adminLocked = !appState.adminLocked;
    saveAdminConfigToLocal();
    renderProfilAdminView();
  };

  window.handleAdminModelSelect = function handleAdminModelSelect(val) {
    appState.adminConfig.model = val;
    const row = document.getElementById("custom-model-row");
    if (row) {
      if (val === "custom") row.classList.remove("hidden");
      else row.classList.add("hidden");
    }
  };

  window.saveAdminSettings = function saveAdminSettings() {
    const apiKey = document.getElementById("admin-api-key")?.value ?? "";
    const model = document.getElementById("admin-model-select")?.value ?? "gemini-4-hydrogen";
    const customModel = document.getElementById("admin-custom-model")?.value ?? "";
    const firebaseUrl = document.getElementById("admin-firebase-url")?.value ?? "";
    const vaultSecret = document.getElementById("admin-vault-secret")?.value ?? "";
    const systemPrompt = document.getElementById("admin-system-prompt")?.value ?? "";

    appState.adminConfig = {
      apiKey: apiKey.trim(),
      model,
      customModel: customModel.trim(),
      firebaseUrl: firebaseUrl.trim(),
      vaultSecret: vaultSecret.trim(),
      systemPrompt: systemPrompt.trim()
    };

    saveAdminConfigToLocal();
    updateGlobalChrome();
    window.showToast("Alle Einstellungen gespeichert! ✅");
  };

  window.testGeminiConnection = async function testGeminiConnection() {
    saveAdminSettings();
    const btn = document.getElementById("btn-test-ai");
    if (btn) {
      btn.disabled = true;
      btn.textContent = "⏳ Teste Verbindung…";
    }
    try {
      const reply = await callGeminiModel("Antworte mit genau einem kurzen deutschen Satz: Verbindung erfolgreich.");
      window.showToast(`✅ KI verbunden (${getActiveModelName()}): ${reply}`, 4200);
    } catch (err) {
      window.showToast(`❌ Verbindung fehlgeschlagen: ${err.message}`, 4500);
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.textContent = "🔌 KI-Verbindung testen";
      }
    }
  };

  window.copyIpadSetupLink = function copyIpadSetupLink() {
    saveAdminSettings();
    const payload = {
      profile: appState.activeProfileCode,
      apiKey: appState.adminConfig.apiKey,
      firebaseUrl: appState.adminConfig.firebaseUrl,
      vaultSecret: appState.adminConfig.vaultSecret,
      model: appState.adminConfig.model
    };
    const encoded = encodeURIComponent(btoa(JSON.stringify(payload)));
    const baseUrl = window.location.href.split("#")[0];
    const setupUrl = `${baseUrl}#setup=${encoded}`;

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(setupUrl).then(
        () => window.showToast(`Setup-Link für ${appState.activeProfileCode} in die Zwischenablage kopiert! 📋`),
        () => prompt("Setup-Link kopieren:", setupUrl)
      );
    } else {
      prompt("Setup-Link kopieren:", setupUrl);
    }
  };

  window.exportProfileBackup = function exportProfileBackup() {
    const blob = new Blob([JSON.stringify(appState.profile, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `Daniel_DeutschCoach_${appState.activeProfileCode}_${todayKey()}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
    window.showToast("JSON-Backup heruntergeladen ⬇️");
  };

  window.importProfileBackup = function importProfileBackup(event) {
    const file = event.target?.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(String(reader.result || "{}"));
        const code = String(imported.code || appState.activeProfileCode).toUpperCase();
        appState.profile = { ...createEmptyProfile(code), ...imported, code };
        appState.activeProfileCode = code;
        if (!appState.knownProfiles.includes(code)) appState.knownProfiles.push(code);
        saveProfileToLocal(true);
        renderCurrentTab();
        window.showToast(`Backup für ${code} erfolgreich geladen! ⬆️`);
      } catch (e) {
        window.showToast("Fehler beim Lesen der JSON-Datei.");
      }
    };
    reader.readAsText(file);
  };

  window.resetCurrentProfileProgress = function resetCurrentProfileProgress() {
    const code = appState.activeProfileCode;
    if (!confirm(`Möchtest du wirklich den gesamten Lernstand von "${code}" auf 0 zurücksetzen?`)) return;
    appState.profile = createEmptyProfile(code);
    saveProfileToLocal(true);
    renderCurrentTab();
    window.showToast(`Lernstand von ${code} wurde zurückgesetzt.`);
  };

  // --------------------------------------------------------------------------
  // 19. Start-Initialisierung
  // --------------------------------------------------------------------------
  function bootApp() {
    loadAppStorage();
    renderCurrentTab();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootApp);
  } else {
    bootApp();
  }
})();

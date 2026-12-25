// ============================================================================
// Daniel DeutschCoach · 12 Interaktive Lernspiele mit Illustrationen & Audio
// ============================================================================

(function () {
  "use strict";

  // --------------------------------------------------------------------------
  // 1. Hilfsfunktionen & Dynamischer Daten-Zugriff
  // --------------------------------------------------------------------------
  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  const SVG_ARCHETYPES = {
    genderBolt: '<path d="M28 5 12 27h12l-4 16 17-24H25l3-14Z" fill="currentColor"/><circle class="svg-dot-blue" cx="11" cy="10" r="3.5"/><circle class="svg-dot-rose" cx="24" cy="10" r="3.5"/><circle class="svg-dot-green" cx="37" cy="10" r="3.5"/>',
    wordTypes: '<rect x="5" y="16" width="11" height="17" rx="4"/><rect x="18.5" y="10" width="11" height="17" rx="4" opacity=".72"/><rect x="32" y="19" width="11" height="17" rx="4" opacity=".48"/><text x="10.5" y="24.5" dy="0.35em">N</text><text x="24" y="18.5" dy="0.35em">V</text><text x="37.5" y="27.5" dy="0.35em">A</text>',
    cardSwap: '<rect x="7" y="9" width="22" height="25" rx="5" fill="none" stroke="currentColor" stroke-width="3"/><path d="M14 20h9M18 15l5 5-5 5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><rect x="22" y="16" width="19" height="23" rx="5" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="3 3"/><path d="M34 29h-8M29 25l-5 4 5 4" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
    memory: '<rect x="8" y="12" width="22" height="29" rx="5" transform="rotate(-8 19 26.5)"/><rect x="20" y="8" width="22" height="29" rx="5" transform="rotate(8 31 22.5)" opacity=".72"/><path d="m25 22 4 4 8-9" fill="none" stroke="var(--visual-ink, #fff)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
    gap: '<path d="M6 12h36M6 20h14M34 20h8M6 35h12" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" opacity=".55"/><rect x="21" y="25" width="14" height="10" rx="3" fill="none" stroke="currentColor" stroke-width="3"/><path d="m29 14 3 3 5-7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
    trueFalse: '<path d="M7 35A19 19 0 0 1 24 5" fill="none" stroke="currentColor" stroke-width="3" opacity=".35"/><path d="m10 19 6 6 10-12M31 28l8 8M39 28l-8 8" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>',
    opposite: '<path d="M7 16h31m-7-7 7 7-7 7M41 33H10m7-7-7 7 7 7" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M15 24c3-3 6-3 9 0s6 3 9 0" fill="none" stroke="currentColor" stroke-width="3" opacity=".55"/>',
    linkedPills: '<rect x="5" y="13" width="16" height="20" rx="8"/><rect x="27" y="13" width="16" height="20" rx="8" opacity=".72"/><path d="M17 23h14" fill="none" stroke="currentColor" stroke-width="4"/><text x="13" y="23" dy="0.35em">V</text><text x="35" y="23" dy="0.35em">P</text>',
    verbSteps: '<path d="M6 37V27h8v10m8 0V19h8v18m8 0V10h8v27" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/><text x="10" y="20" dy="0.35em">I</text><text x="26" y="12" dy="0.35em">II</text><text x="42" y="4" dy="0.35em">III</text>',
    splitJoin: '<rect x="4" y="10" width="15" height="24" rx="4"/><rect x="29" y="10" width="15" height="24" rx="4" opacity=".7"/><path d="M19 22h10m-5-5 5 5-5 5M8 38h32" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
    capitals: '<text x="16" y="25" dy="0.35em">A</text><path d="M24 8v32" stroke="currentColor" stroke-width="3"/><text x="34" y="27" dy="0.35em">a</text>',
    dasDass: '<text x="12" y="26" dy="0.35em">s</text><path d="M22 8v32" stroke="currentColor" stroke-width="3" opacity=".5"/><text x="34" y="26" dy="0.35em">ss</text>',
    length: '<path d="M5 18h27" stroke="currentColor" stroke-width="6" stroke-linecap="round"/><circle cx="38" cy="18" r="3.5"/><path d="M8 33h12" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><path d="M27 33h13" stroke="currentColor" stroke-width="4" stroke-linecap="round" opacity=".45"/>',
    comma: '<path d="M7 11h26" stroke="currentColor" stroke-width="3" stroke-linecap="round" opacity=".35"/><path d="M27 16c8 0 8 14 1 20l-6 4 2-10" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M7 37h12" stroke="currentColor" stroke-width="3" stroke-linecap="round" opacity=".35"/>',
    speech: '<path d="M6 8h36v24H20l-10 8v-8H6Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><text x="24" y="20" dy="0.35em">„…“</text>',
    hypothetical: '<path d="m24 4 4.5 11 11.5 1-9 8 3 11-10-6-10 6 3-11-9-8 11.5-1Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="m24 17 3 6h-6Z" fill="currentColor"/>',
    flip: '<path d="M8 17h29l-6-6M40 31H11l6 6" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="8" cy="17" r="4" opacity=".55"/><circle cx="40" cy="31" r="4" opacity=".55"/>',
    branch: '<path d="M24 23V11M24 23 10 36M24 23l14 13" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><circle cx="24" cy="9" r="5"/><rect x="4" y="34" width="12" height="9" rx="3"/><rect x="32" y="34" width="12" height="9" rx="3"/>',
    nested: '<rect x="5" y="9" width="38" height="29" rx="4" fill="none" stroke="currentColor" stroke-width="3"/><rect x="11" y="20" width="21" height="8" rx="2"/><rect x="20" y="30" width="16" height="5" rx="2" opacity=".65"/>',
    slots: '<rect x="4" y="12" width="11" height="23" rx="3" opacity=".45"/><rect x="18.5" y="6" width="11" height="29" rx="3"/><rect x="33" y="12" width="11" height="23" rx="3" opacity=".65"/><text x="24" y="23" dy="0.35em">V</text>',
    movable: '<rect x="5" y="27" width="11" height="11" rx="3"/><rect x="18.5" y="12" width="11" height="11" rx="3" opacity=".72"/><rect x="32" y="27" width="11" height="11" rx="3" opacity=".48"/><path d="M13 22c7-12 16-12 22 0m-5-5 5 5 1-7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
    cases: '<path d="M5 38h9V28h9v-9h9v-10h10v29H5Z" fill="currentColor"/><path d="M14 28h9m0-9h9" stroke="var(--visual-ink, #fff)" stroke-width="2" opacity=".7"/>',
    cubePin: '<path d="m24 7 15 8v17l-15 9L9 32V15Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="m9 15 15 9 15-9M24 24v17" fill="none" stroke="currentColor" stroke-width="3"/><path d="M38 7v12m-5-5 5 5 5-5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',
    hub: '<circle cx="24" cy="24" r="6"/><circle cx="8" cy="10" r="4"/><circle cx="40" cy="10" r="4"/><circle cx="8" cy="38" r="4"/><circle cx="40" cy="38" r="4"/><path d="m12 13 8 8m8 0 8-8m-24 22 8-8m8 0 8 8" stroke="currentColor" stroke-width="3"/>',
    timeline: '<path d="M5 24h38m-6-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="24" r="4"/><circle cx="24" cy="24" r="4" opacity=".72"/><circle cx="36" cy="24" r="4" opacity=".45"/>',
    lockBar: '<path d="M7 11v26M41 11v26M7 16h14v17h14M20 24h8" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><rect x="17" y="19" width="14" height="12" rx="3"/>',
    genderBars: '<rect x="5" y="9" width="38" height="7" rx="3.5" class="svg-bar-blue"/><rect x="5" y="20.5" width="38" height="7" rx="3.5" class="svg-bar-rose"/><rect x="5" y="32" width="38" height="7" rx="3.5" class="svg-bar-green"/>',
    compare: '<rect x="5" y="29" width="9" height="11" rx="3" opacity=".45"/><rect x="19.5" y="20" width="9" height="20" rx="3" opacity=".7"/><rect x="34" y="8" width="9" height="32" rx="3"/>',
    reference: '<circle cx="10" cy="34" r="5"/><path d="M10 29C10 9 38 8 38 26c0 5-4 8-10 8m6-6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
    wordBuild: '<rect x="17" y="16" width="14" height="16" rx="3"/><rect x="2" y="10" width="11" height="10" rx="3" opacity=".65"/><rect x="35" y="28" width="11" height="10" rx="3" opacity=".65"/><path d="m13 15 4 5m14 4 4 6" stroke="currentColor" stroke-width="3"/>',
    transform: '<path d="M40 17A18 18 0 1 0 41 31M41 12v10H31" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><text x="23" y="25" dy="0.35em">A→B</text>',
    content: '<rect x="6" y="8" width="36" height="32" rx="5" fill="none" stroke="currentColor" stroke-width="3"/><path d="M12 15h24M12 22h18M12 29h21" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="m34 35 4-4" stroke="currentColor" stroke-width="3"/>',
    argument: '<path d="M24 7 8 17l6 13h20l6-13Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M24 14v12m-6-6h12" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',
    style: '<path d="M8 35c8 0 8-24 18-24s7 24 15 24M8 29h33" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/><circle cx="8" cy="29" r="3"/><circle cx="41" cy="35" r="3"/>',
    story: '<path d="M6 9h13v29H6zM29 9h13v29H29zM19 14h10M19 34h10" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M11 17h3M34 17h3M11 25h3M34 25h3" stroke="currentColor" stroke-width="2.5"/>',
    wordNet: '<circle cx="12" cy="24" r="5"/><circle cx="29" cy="9" r="4"/><circle cx="38" cy="25" r="4"/><circle cx="28" cy="39" r="4"/><path d="m16 20 9-8m-9 16 9 8m-8-12h16m-1-12 6 9m-4 13 4-10" stroke="currentColor" stroke-width="3"/>',
    drill: '<path d="M8 10h20v28H8zM28 17h12v21H28z" fill="none" stroke="currentColor" stroke-width="3"/><path d="M12 17h12M12 23h8M32 24h4M32 31h4" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>',
    list: '<path d="M8 10h5v5H8zM18 10h22M8 22h5v5H8zM18 22h22M8 34h5v5H8zM18 34h22" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>'
  };

  const MODULE_VISUALS = {
    "k7-m01": ["spelling", "splitJoin", "Rechtschreibung"],
    "k7-m02": ["spelling", "capitals", "Rechtschreibung"],
    "k7-m03": ["spelling", "dasDass", "Rechtschreibung"],
    "k7-m04": ["spelling", "comma", "Zeichensetzung"],
    "k7-m05": ["mode", "speech", "Modus"],
    "k7-m06": ["mode", "hypothetical", "Modus"],
    "k7-m07": ["mode", "flip", "Passiv"],
    "k7-m08": ["syntax", "branch", "Satzbau"],
    "k7-m09": ["syntax", "nested", "Satzgefüge"],
    "k7-m10": ["syntax", "content", "Textgrammatik"],
    "k7-m11": ["syntax", "argument", "Argumentation"],
    "k7-m12": ["word", "style", "Wort & Stil"],
    "k6-m01": ["word", "wordTypes", "Wortarten"],
    "k6-m02": ["word", "cases", "Kasus"],
    "k6-m03": ["syntax", "movable", "Satzbau"],
    "k6-m04": ["verb", "timeline", "Zeiten"],
    "k6-m05": ["spelling", "length", "Rechtschreibung"],
    "k6-m06": ["spelling", "dasDass", "s-Laute"],
    "k6-m07": ["spelling", "speech", "Zeichensetzung"],
    "k6-m08": ["syntax", "reference", "Relativsätze"],
    "k6-m09": ["word", "wordBuild", "Wortbildung"],
    "k6-m10": ["word", "story", "Textsorten"],
    "b2c1-m01": ["syntax", "slots", "Satzposition"],
    "b2c1-m02": ["mode", "hypothetical", "Modus"],
    "b2c1-m03": ["mode", "flip", "Passiv"],
    "b2c1-m04": ["prep", "cubePin", "Präpositionen"],
    "b2c1-m05": ["prep", "hub", "Rektion"],
    "b2c1-m06": ["verb", "timeline", "Zeiten"],
    "b2c1-m07": ["verb", "lockBar", "Modalverben"],
    "b2c1-m08": ["word", "genderBars", "Wortarten"],
    "b2c1-m09": ["word", "compare", "Adjektive"],
    "b2c1-m10": ["mode", "speech", "Indirekte Rede"],
    "b2c1-m11": ["syntax", "nested", "Nebensätze"],
    "b2c1-m12": ["syntax", "wordNet", "Konnektoren"],
    "b2c1-m13": ["syntax", "transform", "Satzumformung"],
    "b2c1-m14": ["spelling", "comma", "Zusatzwissen"]
  };

  const ANHANG_VISUALS = {
    "b2c1-anhang-01": ["syntax", "drill", "Sprechtraining"],
    "b2c1-anhang-02": ["syntax", "slots", "Satzpositionen"],
    "b2c1-anhang-03": ["prep", "cubePin", "Präpositionen"],
    "b2c1-anhang-04": ["prep", "hub", "Rektion"],
    "b2c1-anhang-05": ["prep", "list", "Nachschlageliste"],
    "b2c1-anhang-06": ["prep", "cases", "Feste Kasus"],
    "b2c1-anhang-07": ["verb", "verbSteps", "Stammformen"],
    "b2c1-anhang-08": ["verb", "list", "Verbliste"]
  };

  const VOCAB_ARCHETYPES = {
    "artikel-blitz": "genderBolt",
    "wortarten-jaeger": "wordTypes",
    "vokabel-duell": "cardSwap",
    "wort-memory": "memory",
    "lueckentext-meister": "gap",
    "wahr-oder-falsch": "trueFalse",
    "synonym-antonym": "opposite",
    prepositions: "linkedPills",
    irregular: "verbSteps"
  };

  const B2C1_MODULE_SUBTITLES = {
    "b2c1-m01": "Verbklammer, Vorfeld und Informationsverteilung",
    "b2c1-m02": "Irreale Aussagen, Wünsche und Höflichkeit",
    "b2c1-m03": "Passivformen, Alternativen und Grenzen",
    "b2c1-m04": "Lokale, temporale und kausale Beziehungen",
    "b2c1-m05": "Feste Ergänzungen und Kasusrektion",
    "b2c1-m06": "Vergangenheit, Zukunft und Zeitgebrauch",
    "b2c1-m07": "Modalität, lassen und trennbare Verben",
    "b2c1-m08": "Genus, Artikel, Deklination und Pronomen",
    "b2c1-m09": "Deklination, Komparation und Partizipien",
    "b2c1-m10": "Konjunktiv I und sachliche Redewiedergabe",
    "b2c1-m11": "Nebensatztypen, Infinitive und Relativsätze",
    "b2c1-m12": "Konnektoren, Negation und Funktionsgefüge",
    "b2c1-m13": "Nominalisieren, verdichten und umformen",
    "b2c1-m14": "Kommaregeln und Besonderheiten der Rede"
  };

  function renderVisualSvg(archetype, className = "visual-archetype") {
    const glyph = SVG_ARCHETYPES[archetype];
    if (!glyph) return "";
    const safeGlyph = glyph.replace(/<text /g, '<text text-anchor="middle" ');
    return `<svg class="${esc(className)}" viewBox="0 0 48 48" aria-hidden="true">${safeGlyph}</svg>`;
  }

  function getGrammarModuleVisual(moduleId) {
    const key = String(moduleId || "");
    const visual = MODULE_VISUALS[key];
    if (!visual) return null;
    return { domain: visual[0], archetype: visual[1], label: visual[2] };
  }

  function getAnhangVisual(entryId) {
    const visual = ANHANG_VISUALS[String(entryId || "")];
    if (!visual) return null;
    return { domain: visual[0], archetype: visual[1], label: visual[2] };
  }

  function getVocabVisual(key) {
    return VOCAB_ARCHETYPES[String(key || "")] || null;
  }

  window.DeutschCoachVisuals = Object.freeze({
    SVG_ARCHETYPES,
    MODULE_VISUALS,
    ANHANG_VISUALS,
    VOCAB_ARCHETYPES,
    B2C1_MODULE_SUBTITLES,
    renderSvg: renderVisualSvg,
    getGrammarModule: getGrammarModuleVisual,
    getAnhang: getAnhangVisual,
    getVocab: getVocabVisual
  });

  function shuffleArr(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  const normalizedGameTextCache = new Map();

  function normalizedGameText(value) {
    const source = String(value || "");
    if (normalizedGameTextCache.has(source)) return normalizedGameTextCache.get(source);
    const normalized = source.trim().toLocaleLowerCase("de-DE").replace(/\s+/g, " ");
    normalizedGameTextCache.set(source, normalized);
    return normalized;
  }

  const shuffleBagState = new Map();

  function drawShuffleBag(key, source, count, getId = (item) => String(item.id || item.word || item.term || item.infinitiv || item.verb || "")) {
    const available = source.filter(Boolean);
    if (!available.length) return [];
    const signature = available.map(getId).join("|");
    const bagKey = `${key}|${signature}`;
    let state = shuffleBagState.get(bagKey);
    if (!state || !Array.isArray(state.remaining)) state = { remaining: [] };
    const result = [];
    const desired = Math.max(0, Math.min(Number(count) || 0, available.length));
    while (result.length < desired) {
      if (!state.remaining.length) {
        state.remaining = shuffleArr(available);
        if (state.previous && state.remaining.length > 1 &&
            getId(state.remaining[state.remaining.length - 1]) === getId(state.previous)) {
          [state.remaining[0], state.remaining[state.remaining.length - 1]] =
            [state.remaining[state.remaining.length - 1], state.remaining[0]];
        }
      }
      const next = state.remaining.pop();
      if (!next) continue;
      result.push(next);
      state.previous = next;
    }
    shuffleBagState.set(bagKey, state);
    return result;
  }

  function playSfx(type) {
    if (typeof window.playSoundEffect === "function") {
      window.playSoundEffect(type);
    }
  }

  let fallbackTrainingTrack = "kl7";

  function normalizeTrainingTrackKey(raw) {
    if (typeof window.normalizeTrackKey === "function") return window.normalizeTrackKey(raw);
    const key = String(raw ?? "").trim().toLowerCase();
    if (key === "kl6" || key === "6" || key === "k6") return "kl6";
    if (key === "b2c1" || key === "b2/c1") return "b2c1";
    return "kl7";
  }

  function getActiveTrainingTrack() {
    if (typeof window.getActiveTrackGrade === "function") {
      fallbackTrainingTrack = normalizeTrainingTrackKey(window.getActiveTrackGrade());
    }
    return fallbackTrainingTrack;
  }

  function getTrainingTrackFromId(id) {
    if (typeof window.getTrackFromModuleOrSubtopicId === "function") {
      return normalizeTrainingTrackKey(window.getTrackFromModuleOrSubtopicId(id));
    }
    const key = String(id ?? "").trim().toLowerCase();
    if (key.startsWith("b2c1-")) return "b2c1";
    if (key.startsWith("k6-")) return "kl6";
    return "kl7";
  }

  function getTrainingTrackMeta(trackKey) {
    const key = normalizeTrainingTrackKey(trackKey);
    if (typeof window.getTrackMeta === "function") return window.getTrackMeta(key);
    if (key === "kl6") return { key, label: "Klasse 6", gradeValue: "6" };
    if (key === "b2c1") return { key, label: "B2/C1", gradeValue: "b2c1" };
    return { key: "kl7", label: "Klasse 7", gradeValue: "7" };
  }

  function getTrainingClassLevel(id) {
    const track = getTrainingTrackFromId(id);
    if (track === "kl6") return "k6";
    if (track === "b2c1") return "b2c1";
    return "k7";
  }

  function getTrainingModulesForTrack(trackKey) {
    const track = normalizeTrainingTrackKey(trackKey);
    if (typeof window.getModulesByGrade === "function") {
      return window.getModulesByGrade(track).slice();
    }
    const allModules = typeof window.getAllModules === "function"
      ? window.getAllModules()
      : [
          ...(Array.isArray(window.MODULES) ? window.MODULES : typeof MODULES !== "undefined" && Array.isArray(MODULES) ? MODULES : []),
          ...(Array.isArray(window.B2C1_MODULES) ? window.B2C1_MODULES : [])
        ];
    return allModules.filter((module) => getTrainingTrackFromId(module?.id) === track).map((module) => ({
      ...module,
      subtopics: (module.subtopics || module.topics || []).map((subtopic) => ({ ...subtopic }))
    }));
  }

  function isTrainingSubtopicPlanned(subtopic) {
    if (typeof window.isSubtopicPlanned === "function") return window.isSubtopicPlanned(subtopic);
    return Boolean(subtopic?.status === "planned" ||
      (getTrainingTrackFromId(subtopic?.id) === "b2c1" && subtopic?.status !== "ready"));
  }

  function isTrainingModulePlanned(module) {
    if (typeof window.isModulePlanned === "function") return window.isModulePlanned(module);
    const subtopics = Array.isArray(module?.subtopics) ? module.subtopics : [];
    return subtopics.length > 0 && subtopics.every(isTrainingSubtopicPlanned);
  }

  function getTrainingSubtopicTargetRounds(subtopic) {
    if (typeof window.getSubtopicTargetRounds === "function") {
      return window.getSubtopicTargetRounds(subtopic);
    }
    const target = Number(subtopic?.targetRounds);
    return Number.isFinite(target) && target > 0 ? Math.max(1, Math.round(target)) : 30;
  }

  function formatGamePromptHtml(q) {
    if (q && q.promptHtml) return q.promptHtml;
    let html = esc(q && q.prompt ? q.prompt : "");
    // Lücken (___ oder ________) hervorheben
    html = html.replace(/_{3,}/g, (m) => `<span class="target-word-highlight">${m}</span>`);
    // Eingeklammerte Satzglieder [ ... ] hervorheben
    html = html.replace(/\[([^\]]{2,48})\]/g, (_, inner) => `<span class="target-word-highlight">[${inner}]</span>`);
    // Kurze hervorgehobene Zielwörter in ‚...‘ hervorheben
    html = html.replace(/‚([^‘]{2,36})‘/g, (_, inner) => `‚<span class="target-word-highlight">${inner}</span>‘`);
    return html;
  }

  function getFullVocabPool() {
    if (typeof window.getVocabularyTrainingPool === "function") {
      return window.getVocabularyTrainingPool().map((item) => ({
        ...item,
        word: item.term,
        meaning: item.definition,
        pos: item.posLabel
      }));
    }

    const seen = new Set();
    const out = [];
    const sources = [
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
      typeof VOCAB_PART15 !== "undefined" ? VOCAB_PART15 : window.VOCAB_PART15,
      typeof WORTSCHATZ_PART1 !== "undefined" ? WORTSCHATZ_PART1 : window.WORTSCHATZ_PART1,
      typeof WORTSCHATZ_PART2 !== "undefined" ? WORTSCHATZ_PART2 : window.WORTSCHATZ_PART2,
      typeof WORTSCHATZ_PART3 !== "undefined" ? WORTSCHATZ_PART3 : window.WORTSCHATZ_PART3,
      typeof WORTSCHATZ_PART4 !== "undefined" ? WORTSCHATZ_PART4 : window.WORTSCHATZ_PART4,
      typeof WORTSCHATZ_PART5 !== "undefined" ? WORTSCHATZ_PART5 : window.WORTSCHATZ_PART5,
      typeof WORTSCHATZ_PART6 !== "undefined" ? WORTSCHATZ_PART6 : window.WORTSCHATZ_PART6,
      typeof ALL_VOCAB !== "undefined" ? ALL_VOCAB : window.ALL_VOCAB
    ];
    sources.forEach((src) => {
      if (!Array.isArray(src)) return;
      src.forEach((item) => {
        if (!item) return;
        const word = item.word || item.term;
        const meaning = item.meaning || item.definition;
        if (!word || !meaning) return;
        const key = String(word).trim().toLowerCase();
        if (seen.has(key)) return;
        seen.add(key);
        out.push({
          ...item,
          word,
          meaning,
          pos: item.pos || item.category || "N"
        });
      });
    });
    return out;
  }

  function getCurriculumMcPool(trackKey = getActiveTrainingTrack()) {
    const pool = [];
    const track = normalizeTrainingTrackKey(trackKey);
    const mods = getTrainingModulesForTrack(track);

    mods.forEach((m) => {
      const subs = m.subtopics || m.topics || [];
      subs.forEach((st) => {
        if (isTrainingSubtopicPlanned(st)) return;
        const packBank = track === "b2c1" && Array.isArray(window.TRAINING_BANKS?.[st.id])
          ? window.TRAINING_BANKS[st.id]
          : [];
        const qs = [...packBank, ...(st.seedQuestions || st.questions || [])];
        qs.forEach((q) => {
          if (Array.isArray(q.options) && q.options.length >= 2) {
            const ans =
              typeof q.correct === "number" && q.options[q.correct] !== undefined
                ? String(q.options[q.correct])
                : String(q.answer || q.correct || q.options[0]);
            pool.push({
              id: q.id || `${st.id || m.id}-seed-${pool.length + 1}`,
              subId: st.id || "",
              classLevel: getTrainingClassLevel(st.id || m.id),
              source: "curriculum-minigame",
              topic: st.title || m.title || "Grammatik",
              prompt: q.q || q.question || q.prompt,
              options: q.options.map(String),
              answer: ans,
              correct: q.options.findIndex((option) => String(option) === ans),
              type: "mc",
              explanation: q.explanation || q.rule || ""
            });
          }
        });
      });
    });
    return pool;
  }

  function normalizePosName(pos) {
    const map = {
      N: "Nomen",
      NOMEN: "Nomen",
      SUBSTANTIV: "Nomen",
      V: "Verb",
      VERB: "Verb",
      ADJ: "Adjektiv",
      ADJEKTIV: "Adjektiv",
      A: "Adjektiv",
      ADV: "Adverb",
      ADVERB: "Adverb",
      D: "Adverb",
      KONJ: "Konjunktion",
      KONJUNKTION: "Konjunktion",
      PRÄP: "Präposition",
      PRÄPOSITION: "Präposition",
      P: "Präposition",
      PRON: "Pronomen",
      PRONOMEN: "Pronomen",
      DET: "Pronomen",
      DETERMINATIV: "Pronomen",
      PHR: "Wendung",
      REDEWENDUNG: "Wendung"
    };
    return map[String(pos || "").trim().toUpperCase()] || "Nomen";
  }

  // --------------------------------------------------------------------------
  // 2. Kuratierte Gymnasium-Aufgabenbänke (Kl. 6 & 7) für Spezial-Spiele
  // --------------------------------------------------------------------------
  const ANTONYM_PAIRS = [
    ["optimistisch", "pessimistisch", "adj"],
    ["abstrakt", "konkret", "adj"],
    ["tolerant", "intolerant", "adj"],
    ["konsequent", "inkonsequent", "adj"],
    ["groß", "klein", "adj"],
    ["hell", "dunkel", "adj"],
    ["warm", "kalt", "adj"],
    ["schnell", "langsam", "adj"],
    ["laut", "leise", "adj"],
    ["stark", "schwach", "adj"],
    ["reich", "arm", "adj"],
    ["glücklich", "traurig", "adj"],
    ["aktiv", "passiv", "adj"],
    ["modern", "altmodisch", "adj"],
    ["offen", "verschlossen", "adj"],
    ["genau", "ungenau", "adj"],
    ["mutig", "ängstlich", "adj"],
    ["ordentlich", "unordentlich", "adj"],
    ["höflich", "unhöflich", "adj"],
    ["ehrlich", "unehrlich", "adj"],
    ["gesund", "krank", "adj"],
    ["sicher", "gefährlich", "adj"],
    ["einfach", "schwierig", "adj"],
    ["lebendig", "tot", "adj"],
    ["scharf", "stumpf", "adj"],
    ["trocken", "nass", "adj"],
    ["dick", "dünn", "adj"],
    ["jung", "alt", "adj"],
    ["leicht", "schwer", "adj"],
    ["nah", "fern", "adj"],
    ["früh", "spät", "adj"],
    ["oben", "unten", "adv"],
    ["vorne", "hinten", "adv"],
    ["innen", "außen", "adv"],
    ["voll", "leer", "adj"],
    ["rechts", "links", "adv"],
    ["breit", "schmal", "adj"],
    ["hoch", "tief", "adj"],
    ["erlaubt", "verboten", "adj"],
    ["richtig", "falsch", "adj"],
    ["wichtig", "unwichtig", "adj"],
    ["selten", "häufig", "adj"],
    ["öffentlich", "privat", "adj"],
    ["friedlich", "aggressiv", "adj"],
    ["sauber", "schmutzig", "adj"],
    ["bekannt", "unbekannt", "adj"],
    ["süß", "bitter", "adj"],
    ["günstig", "teuer", "adj"],
    ["gerecht", "ungerecht", "adj"],
    ["frei", "besetzt", "adj"]
  ];

  const SYNONYM_PAIRS = [
    ["akribisch", "sorgfältig", "adj"],
    ["analysieren", "untersuchen", "verb"],
    ["rasch", "schnell", "adj"],
    ["reden", "sprechen", "verb"],
    ["Anfang", "Beginn", "noun"],
    ["bedeutungsvoll", "wichtig", "adj"],
    ["entdecken", "finden", "verb"],
    ["schwierig", "kompliziert", "adj"],
    ["großartig", "wunderbar", "adj"],
    ["winzig", "klein", "adj"],
    ["mutig", "tapfer", "adj"],
    ["traurig", "betrübt", "adj"],
    ["fröhlich", "heiter", "adj"],
    ["Fehler", "Irrtum", "noun"],
    ["Hilfe", "Unterstützung", "noun"],
    ["Idee", "Gedanke", "noun"],
    ["prüfen", "kontrollieren", "verb"],
    ["beenden", "abschließen", "verb"],
    ["zeigen", "darstellen", "verb"],
    ["wählen", "auswählen", "verb"],
    ["verändern", "umändern", "verb"],
    ["erklären", "erläutern", "verb"],
    ["beginnen", "anfangen", "verb"],
    ["genug", "ausreichend", "adj"],
    ["häufig", "oft", "adv"],
    ["immer", "stets", "adv"],
    ["bald", "demnächst", "adv"],
    ["zuerst", "anfangs", "adv"],
    ["wunderschön", "herrlich", "adj"],
    ["aktuell", "gegenwärtig", "adj"]
  ];

  function buildSemanticQuestions(pairs, kind) {
    return pairs.map(([word, answer, wordClass], index) => {
      const candidates = pairs
        .filter((pair) => pair[2] === wordClass && pair[1] !== answer)
        .map((pair) => pair[1]);
      let offset = (index * 3 + 1) % Math.max(1, candidates.length);
      const options = [answer];
      for (let step = 0; step < 3 && options.length < 4; step += 1) {
        const candidate = candidates[(offset + step * 5) % candidates.length];
        if (!options.includes(candidate)) options.push(candidate);
      }
      for (const candidate of candidates) {
        if (options.length >= 4) break;
        if (!options.includes(candidate)) options.push(candidate);
      }
      const isAntonym = kind === "antonym";
      const prompt = isAntonym
        ? `Was ist das Gegenteil von „${word}“?`
        : `Welches Wort ist ein Synonym für „${word}“?`;
      return {
        id: `${isAntonym ? "antonym" : "synonym"}-${index + 1}`,
        topic: isAntonym ? "Gegenteile (Antonyme)" : "Synonyme (Sinnverwandte Wörter)",
        prompt,
        promptHtml: prompt,
        options: shuffleArr(options),
        answer,
        explanation: isAntonym
          ? `„${word}“ und „${answer}“ sind Gegenteile.`
          : `„${word}“ und „${answer}“ haben dieselbe Grundbedeutung.`
      };
    });
  }

  const SPECIAL_BANKS = {
    konjunktiv: [
      {
        topic: "Konjunktiv I (Indirekte Rede)",
        prompt: "Setze in die indirekte Rede: Tim sagt: „Ich habe keine Zeit.“ → Tim sagt, er ___ keine Zeit.",
        options: ["habe", "hatte", "hätte", "hat"],
        answer: "habe",
        explanation: "In der indirekten Rede verwendet man standardsprachlich den Konjunktiv I (er habe)."
      },
      {
        topic: "Konjunktiv II (Irrealis)",
        prompt: "Welche Form drückt einen irrealen Wunsch aus? „Wenn ich doch schneller ___!“",
        options: ["wäre", "bin", "sei", "war"],
        answer: "wäre",
        explanation: "Irreale Wunschsätze stehen im Konjunktiv II (wäre)."
      },
      {
        topic: "Plusquamperfekt (Vorzeitigkeit)",
        prompt: "Nachdem der Schiedsrichter das Spiel ___, jubelten die Fans.",
        options: ["abgepfiffen hatte", "abpfiff", "abgepfiffen hat", "abpfeifen wird"],
        answer: "abgepfiffen hatte",
        explanation: "Nach ‚nachdem‘ im Hauptsatz-Präteritum steht die Vorzeitigkeit im Plusquamperfekt."
      },
      {
        topic: "Futur II (Abgeschlossene Zukunft)",
        prompt: "Bis morgen Abend ___ Daniel alle Vokabeln gelernt ___.",
        options: ["wird … haben", "hat … werden", "würde … haben", "ist … worden"],
        answer: "wird … haben",
        explanation: "Futur II = werden (Personalform) + Partizip II + haben/sein."
      },
      {
        topic: "Konjunktiv I Ersatzregel",
        prompt: "Lena behauptet: „Sie gehen ins Stadion.“ (Konjunktiv I = Indikativ) → Lena behauptet, sie ___ ins Stadion.",
        options: ["gingen", "gehen", "gegangen sind", "ging"],
        answer: "gingen",
        explanation: "Wenn Konjunktiv I und Indikativ gleich lauten (sie gehen), weicht man auf Konjunktiv II (sie gingen) aus."
      },
      {
        topic: "Aktiv & Passiv",
        prompt: "Wandle ins Vorgangspassiv (Präteritum) um: „Der Stürmer schoss das Tor.“",
        options: [
          "Das Tor wurde vom Stürmer geschossen.",
          "Das Tor wird vom Stürmer geschossen.",
          "Das Tor war vom Stürmer geschossen.",
          "Das Tor hat der Stürmer geschossen."
        ],
        answer: "Das Tor wurde vom Stürmer geschossen.",
        explanation: "Präteritum Aktiv (schoss) → Präteritum Vorgangspassiv (wurde geschossen)."
      },
      {
        topic: "Konjunktiv II ohne ‚würde‘",
        prompt: "Welche starke Konjunktiv-II-Form von ‚finden‘ ist stilistisch am besten?",
        options: ["fände", "würde finden", "fand", "finde"],
        answer: "fände",
        explanation: "Bei häufigen starken Verben bevorzugt man im Gymnasium die direkte Konjunktiv-II-Form (fände)."
      },
      {
        topic: "Tempus-Erkennung",
        prompt: "In welcher Zeitform steht der Satz: „Wir werden das Finale gewinnen“?",
        options: ["Futur I", "Futur II", "Perfekt", "Präsens"],
        answer: "Futur I",
        explanation: "werden + Infinitiv = Futur I."
      }
    ],
    komma: [
      {
        topic: "Kommasetzung · Relativsatz",
        prompt: "Wo fehlt das Komma? „Der Spieler der das Siegtor schoss wurde gefeiert.“",
        options: [
          "Der Spieler, der das Siegtor schoss, wurde gefeiert.",
          "Der Spieler der, das Siegtor schoss, wurde gefeiert.",
          "Der Spieler, der das Siegtor, schoss wurde gefeiert.",
          "Der Spieler der das Siegtor schoss, wurde gefeiert."
        ],
        answer: "Der Spieler, der das Siegtor schoss, wurde gefeiert.",
        explanation: "Eingeschobene Relativsätze werden vorne und hinten durch ein Komma eingeschlossen."
      },
      {
        topic: "das oder dass?",
        prompt: "Wähle die richtige Schreibung: „Ich hoffe, ___ wir am Samstag gewinnen.“",
        options: ["dass", "das", "daß", "dess"],
        answer: "dass",
        explanation: "Hier steht die Konjunktion ‚dass‘ (nicht durch ‚dieses/welches‘ ersetzbar)."
      },
      {
        topic: "Erweiterter Infinitiv mit ‚zu‘",
        prompt: "Welche Zeichensetzung ist richtig?",
        options: [
          "Er versuchte, den Ball ins obere Eck zu schießen.",
          "Er versuchte den Ball, ins obere Eck zu schießen.",
          "Er, versuchte den Ball ins obere Eck zu schießen.",
          "Er versuchte den Ball ins obere Eck, zu schießen."
        ],
        answer: "Er versuchte, den Ball ins obere Eck zu schießen.",
        explanation: "Erweiterte Infinitivgruppen mit ‚zu‘ werden durch ein Komma abgetrennt."
      },
      {
        topic: "Groß- und Kleinschreibung",
        prompt: "Welche Schreibweise ist korrekt?",
        options: [
          "Beim Lesen spannender Bücher vergeht die Zeit schnell.",
          "Beim Lesen und spannender Bücher vergeht die Zeit schnell.",
          "Beim Lesen der spannenden Bücher vergeht die Zeit schnell.",
          "Beim Lesen spannender Bücher vergeht die Zeit niemals schnell."
        ],
        answer: "Beim Lesen spannender Bücher vergeht die Zeit schnell.",
        explanation: "Nach ‚beim‘ (bei dem) wird das Verb nominalisiert und großgeschrieben (beim Lesen)."
      },
      {
        topic: "Getrennt- und Zusammenschreibung",
        prompt: "Was ist richtig? „Wir müssen heute noch für die Klassenarbeit ___.“",
        options: ["üben und zusammenarbeiten", "üben und zusammen arbeiten", "zusammenarbeiten und üben", "Wir üben zusammen arbeiten"],
        answer: "üben und zusammenarbeiten",
        explanation: "‚zusammenarbeiten‘ bildet eine neue Gesamtbedeutung und wird zusammengeschrieben."
      },
      {
        topic: "Nominalisierte Adjektive",
        prompt: "Welche Form ist richtig? „Wir wünschen dir alles ___ zum Geburtstag!“",
        options: ["Gute", "viel Gutes", "Gutes", "guter"],
        answer: "Gute",
        explanation: "Nach ‚alles‘ wird das Adjektiv nominalisiert und großgeschrieben: alles Gute."
      },
      {
        topic: "s-Laute (ss oder ß)",
        prompt: "Nach kurzem Vokal steht Doppel-s. Welches Wort ist richtig geschrieben?",
        options: ["der Fluss", "der Fluß", "die Straßse", "das Maßs"],
        answer: "der Fluss",
        explanation: "‚Fluss‘ hat ein kurzes u → ss. (‚Straße‘ und ‚Maß‘ haben lange Vokale → ß)."
      },
      {
        topic: "Komma bei Konjunktionen",
        prompt: "Vor welcher Konjunktion steht IMMER ein Komma?",
        options: ["obwohl", "und", "oder", "sowie"],
        answer: "obwohl",
        explanation: "‚obwohl‘ leitet einen untergeordneten Nebensatz ein und verlangt immer ein Komma."
      }
    ],
    ausdruck: [
      {
        topic: "Treffende Verben statt ‚sagen‘",
        prompt: "Ersetze ‚sagen‘ treffend: „Der Zeuge ___ vor Gericht, die Wahrheit gesehen zu haben.“",
        options: ["beteuerte", "flüsterte leise", "nuschelte", "plapperte"],
        answer: "beteuerte",
        explanation: "‚beteuern‘ bedeutet nachdrücklich und ernsthaft versichern – passend für einen Aufsatz."
      },
      {
        topic: "Treffende Verben statt ‚machen‘",
        prompt: "Ersetze ‚machen‘ im Aufsatz: „Die Wissenschaftler ___ ein wichtiges Experiment ___.“",
        options: ["führten … durch", "taten … hin", "machten … fertig", "stellten … rum"],
        answer: "führten … durch",
        explanation: "‚ein Experiment durchführen‘ ist der präzise schriftsprachliche Ausdruck."
      },
      {
        topic: "Anschauliche Adjektive",
        prompt: "Welches Adjektiv ersetzt ‚sehr groß‘ am ausdrucksstärksten? „Ein ___ Bauwerk ragte empor.“",
        options: ["gigantisches", "ziemlich großes", "mega großes", "recht hohes"],
        answer: "gigantisches",
        explanation: "‚gigantisch‘ oder ‚gewaltig‘ ersetzt blasse Steigerungen mit ‚sehr‘."
      },
      {
        topic: "Treffende Verben statt ‚gehen‘",
        prompt: "Wie bewegt sich jemand, der heimlich und leise unterwegs ist?",
        options: ["schleichen", "stampfen", "stürmen", "schlendern"],
        answer: "schleichen",
        explanation: "‚schleichen‘ beschreibt eine leise, vorsichtige Fortbewegung."
      },
      {
        topic: "Argumentieren · Überleitungen",
        prompt: "Welche Formulierung leitet in einer Erörterung ein Gegenargument elegant ein?",
        options: [
          "Demgegenüber muss jedoch bedacht werden, dass …",
          "Und dann kommt noch dazu, dass …",
          "Außerdem finde ich voll blöd, dass …",
          "Also wie gesagt, es ist so, dass …"
        ],
        answer: "Demgegenüber muss jedoch bedacht werden, dass …",
        explanation: "Sachliche Konnektoren wie ‚demgegenüber‘ verknüpfen Pro- und Kontra-Argumente."
      },
      {
        topic: "Vermeidung von Wortwiederholungen",
        prompt: "Welches Wort ersetzt ‚Problem‘ in einem Sachtext am besten?",
        options: ["Herausforderung", "Sache", "Ding", "Zeug"],
        answer: "Herausforderung",
        explanation: "‚Herausforderung‘ oder ‚Schwierigkeit‘ ist präzise und stilistisch angemessen."
      }
    ],
    satzglieder: [
      {
        topic: "Satzglieder bestimmen",
        prompt: "Welches Satzglied ist markiert? „[Den neuen Fußball] schenkte ihm sein Onkel.“",
        options: ["Akkusativobjekt", "Subjekt", "Dativobjekt", "Prädikat"],
        answer: "Akkusativobjekt",
        explanation: "Frage: Wen oder was schenkte ihm sein Onkel? → Den neuen Fußball (4. Fall = Akkusativ)."
      },
      {
        topic: "Dativobjekt erkennen",
        prompt: "Womit erfragt man das Dativobjekt?",
        options: ["Wem?", "Wen oder was?", "Wessen?", "Wer oder was?"],
        answer: "Wem?",
        explanation: "Das Dativobjekt steht im 3. Fall und wird mit ‚Wem?‘ erfragt."
      },
      {
        topic: "Adverbiale Bestimmung",
        prompt: "Welche Adverbiale liegt vor? „[Wegen des starken Regens] wurde das Training abgebrochen.“",
        options: ["Kausaladverbiale (Grund)", "Temporaladverbiale (Zeit)", "Lokaladverbiale (Ort)", "Modaladverbiale (Art und Weise)"],
        answer: "Kausaladverbiale (Grund)",
        explanation: "Frage: Warum / Aus welchem Grund? → Kausaladverbiale."
      },
      {
        topic: "Subjekt im Satz",
        prompt: "Bestimme das Subjekt: „Morgen früh fährt unsere Mannschaft nach München.“",
        options: ["unsere Mannschaft", "Morgen früh", "nach München", "fährt"],
        answer: "unsere Mannschaft",
        explanation: "Frage: Wer oder was fährt morgen früh nach München? → unsere Mannschaft."
      },
      {
        topic: "Umstellprobe",
        prompt: "Wozu nutzt man im Deutschunterricht die Umstellprobe?",
        options: [
          "Um die Grenzen von Satzgliedern zu erkennen",
          "Um Nomen von Adjektiven zu unterscheiden",
          "Um die richtige Zeitform zu bestimmen",
          "Um Fremdwörter richtig zu trennen"
        ],
        answer: "Um die Grenzen von Satzgliedern zu erkennen",
        explanation: "Alles, was gemeinsam vor das finite Verb verschoben werden kann, bildet ein Satzglied."
      },
      {
        topic: "Genitivobjekt / Attribut",
        prompt: "Wessen Rucksack liegt dort? „Der Rucksack [des Torwarts] liegt neben dem Pfosten.“",
        options: ["Genitivattribut", "Dativobjekt", "Subjekt", "Prädikativ"],
        answer: "Genitivattribut",
        explanation: "‚des Torwarts‘ gehört eng zum Nomen ‚Der Rucksack‘ und ist daher ein Genitivattribut."
      }
    ],
    antonyme: [
      ...buildSemanticQuestions(ANTONYM_PAIRS, "antonym"),
      ...buildSemanticQuestions(SYNONYM_PAIRS, "synonym")
    ]
  };

  function isArticleBlitzEligible(item) {
    return item.articleEligible !== false &&
      item.pluralOnly !== true &&
      !/^\s*nur\s+Pl\./i.test(String(item.forms || "").trim()) &&
      /^\s*(der|die|das)\s+/i.test(String(item.word || item.term || "").trim());
  }

  function isLueckentextEligible(item) {
    if (!item.example) return false;
    const bare = String(item.word || item.term || "").replace(/^(der|die|das)\s+/i, "").trim();
    return bare.length >= 4 && String(item.example).toLowerCase().includes(bare.toLowerCase());
  }

  function getWortMemoryPool(items) {
    const seenMeanings = new Set();
    return items.slice().sort((left, right) => {
      const leftId = String(left.wordId);
      const rightId = String(right.wordId);
      return leftId < rightId ? -1 : leftId > rightId ? 1 : 0;
    })
      .filter((item) => {
        const meaning = normalizedGameText(item.meaning || item.definition);
        if (!meaning || seenMeanings.has(meaning)) return false;
        seenMeanings.add(meaning);
        return true;
      });
  }

  window.getVocabGameEligibilityItems = function getVocabGameEligibilityItems(items) {
    const valid = items.filter((item) => item.term && item.definition);
    return {
      "artikel-blitz": valid.filter(isArticleBlitzEligible).map((item) => item.wordId),
      "wortarten-jaeger": valid.map((item) => item.wordId),
      "vokabel-duell": valid.map((item) => item.wordId),
      "wort-memory": getWortMemoryPool(valid).map((item) => item.wordId),
      "lueckentext-meister": valid.filter(isLueckentextEligible).map((item) => item.wordId),
      "wahr-oder-falsch": valid.map((item) => item.wordId)
    };
  };

  window.getWortschatzTrainerAudit = function getWortschatzTrainerAudit() {
    const dictionaryPool = getFullVocabPool();
    const dictionaryGames = [
      "artikel-blitz",
      "wortarten-jaeger",
      "vokabel-duell",
      "wort-memory",
      "lueckentext-meister",
      "wahr-oder-falsch"
    ];
    return {
      dictionaryPool: dictionaryPool.length,
      dictionaryGames: Object.fromEntries(dictionaryGames.map((id) => [id,
        id === "artikel-blitz"
          ? dictionaryPool.filter((item) => /^(der|die|das)\s+/i.test(item.word)).length
          : id === "wort-memory"
            ? (() => {
                const seenMeanings = new Set();
                let count = 0;
                for (const item of dictionaryPool) {
                  const meaning = normalizedGameText(item.meaning);
                  if (!meaning || seenMeanings.has(meaning)) continue;
                  seenMeanings.add(meaning);
                  count += 1;
                }
                return count;
              })()
          : id === "lueckentext-meister"
            ? dictionaryPool.filter((item) => {
                const bare = String(item.word).replace(/^(der|die|das)\s+/i, "").trim();
                return bare.length >= 4 && item.example && item.example.toLocaleLowerCase("de-DE").includes(bare.toLocaleLowerCase("de-DE"));
              }).length
            : dictionaryPool.length
      ])),
      antonyms: SPECIAL_BANKS.antonyme.filter((item) => item.id.startsWith("antonym-")).length,
      synonyms: SPECIAL_BANKS.antonyme.filter((item) => item.id.startsWith("synonym-")).length,
      semanticTotal: SPECIAL_BANKS.antonyme.length,
      semanticQuestions: SPECIAL_BANKS.antonyme.map((question) => ({
        id: question.id,
        prompt: question.prompt,
        options: [...question.options],
        answer: question.answer
      }))
    };
  };

  // --------------------------------------------------------------------------
  // 3. Definition der 12 visuellen Lernspiele (mit eigenen SVG-Illustrationen)
  // --------------------------------------------------------------------------
  const GAMES_CATALOG = [
    {
      id: "artikel-blitz",
      tag: "ARTIKEL-SPRINT",
      tagBg: "rgba(255, 150, 0, 0.16)",
      tagColor: "#FF9600",
      accentColor: "#FF9600",
      title: "Artikel-Blitz",
      desc: "Bestimme blitzschnell der, die oder das bei anspruchsvollen Nomen.",
      art: `<svg viewBox="0 0 84 84" width="76" height="76">
        <circle cx="48" cy="48" r="28" fill="#FF9600" opacity="0.18"/>
        <path d="M46 14L25 46H41L38 70L60 38H44L46 14Z" fill="#FF9600"/>
        <circle cx="24" cy="24" r="9" fill="#FFC800"/>
      </svg>`
    },
    {
      id: "wortarten-jaeger",
      tag: "WORTARTEN",
      tagBg: "rgba(28, 176, 246, 0.16)",
      tagColor: "#1CB0F6",
      accentColor: "#1CB0F6",
      title: "Wortarten-Jäger",
      desc: "Ordne Wörter sicher den Wortarten Nomen, Verb, Adjektiv & Co. zu.",
      art: `<svg viewBox="0 0 84 84" width="76" height="76">
        <rect x="14" y="18" width="26" height="24" rx="6" fill="#58CC02"/>
        <text x="27" y="34" text-anchor="middle" fill="#fff" font-weight="900" font-size="13">N</text>
        <rect x="44" y="22" width="26" height="24" rx="6" fill="#1CB0F6"/>
        <text x="57" y="38" text-anchor="middle" fill="#fff" font-weight="900" font-size="13">V</text>
        <rect x="28" y="46" width="28" height="24" rx="6" fill="#FFC800"/>
        <text x="42" y="62" text-anchor="middle" fill="#78350F" font-weight="900" font-size="12">ADJ</text>
      </svg>`
    },
    {
      id: "vokabel-duell",
      tag: "WORTSCHATZ",
      tagBg: "rgba(206, 130, 255, 0.18)",
      tagColor: "#CE82FF",
      accentColor: "#CE82FF",
      title: "Vokabel-Duell",
      desc: "Finde die exakte Bedeutung zu Begriffen aus dem Gymnasium-Wortschatz.",
      art: `<svg viewBox="0 0 84 84" width="76" height="76">
        <rect x="12" y="20" width="34" height="36" rx="9" fill="#1CB0F6"/>
        <circle cx="29" cy="34" r="6" fill="#fff"/>
        <path d="M19 48C22 42 36 42 39 48" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>
        <rect x="40" y="28" width="32" height="34" rx="9" fill="#CE82FF"/>
        <circle cx="56" cy="41" r="6" fill="#fff"/>
        <path d="M47 54C50 48 62 48 65 54" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: "wort-memory",
      tag: "GEDÄCHTNIS",
      tagBg: "rgba(88, 204, 2, 0.16)",
      tagColor: "#58CC02",
      accentColor: "#58CC02",
      title: "Wort-Memory",
      desc: "Decke 6 zusammengehörige Paare aus Begriff und Erklärung auf.",
      art: `<svg viewBox="0 0 84 84" width="76" height="76">
        <rect x="14" y="20" width="26" height="34" rx="7" fill="#FF9600" transform="rotate(-10 27 37)"/>
        <rect x="40" y="24" width="28" height="36" rx="7" fill="#58CC02" transform="rotate(8 54 42)"/>
        <circle cx="54" cy="40" r="7" fill="#fff"/>
        <path d="M51 40L53.5 42.5L58 37.5" stroke="#58CC02" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: "lueckentext-meister",
      tag: "KONTEXT",
      tagBg: "rgba(0, 205, 156, 0.16)",
      tagColor: "#00CD9C",
      accentColor: "#00CD9C",
      title: "Lückentext-Meister",
      desc: "Setze das passende Wort in den unvollständigen Beispielsatz ein.",
      art: `<svg viewBox="0 0 84 84" width="76" height="76">
        <rect x="12" y="22" width="60" height="12" rx="6" fill="#94A3B8" opacity="0.35"/>
        <rect x="12" y="42" width="24" height="12" rx="6" fill="#94A3B8" opacity="0.35"/>
        <rect x="40" y="40" width="32" height="16" rx="6" fill="#00CD9C"/>
        <path d="M52 48L55 51L61 45" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: "wahr-oder-falsch",
      tag: "REAKTION",
      tagBg: "rgba(255, 200, 0, 0.18)",
      tagColor: "#EAB308",
      accentColor: "#FFC800",
      title: "Wahr oder Falsch?",
      desc: "Prüfe im Sekundentakt, ob die angegebene Bedeutung zum Wort passt.",
      art: `<svg viewBox="0 0 84 84" width="76" height="76">
        <circle cx="44" cy="44" r="24" fill="#FFC800" opacity="0.22"/>
        <circle cx="44" cy="44" r="18" stroke="#FFC800" stroke-width="4.5" fill="none"/>
        <path d="M44 32V44L52 49" stroke="#FF9600" stroke-width="4" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: "grammatik-sprint",
      tag: "",
      tagBg: "rgba(255, 75, 75, 0.16)",
      tagColor: "#FF4B4B",
      accentColor: "#FF4B4B",
      title: "Grammatik-Sprint",
      desc: "Gemischte Prüfungsfragen aus allen Modulen der 6. und 7. Klasse.",
      art: `<svg viewBox="0 0 84 84" width="76" height="76">
        <circle cx="46" cy="46" r="24" fill="#FF4B4B"/>
        <circle cx="46" cy="46" r="15" fill="#fff"/>
        <circle cx="46" cy="46" r="7" fill="#FF4B4B"/>
        <path d="M22 22L38 38" stroke="#FFC800" stroke-width="4" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: "konjunktiv-tempus",
      tag: "ZEITFORMEN",
      tagBg: "rgba(255, 150, 0, 0.16)",
      tagColor: "#FF9600",
      accentColor: "#FF9600",
      title: "Konjunktiv & Tempus",
      desc: "Trainiere indirekte Rede, Konjunktiv I/II und alle sechs Zeitformen.",
      art: `<svg viewBox="0 0 84 84" width="76" height="76">
        <path d="M20 56L26 28L42 40L58 28L64 56H20Z" fill="#FFC800"/>
        <rect x="20" y="58" width="44" height="7" rx="3.5" fill="#FF9600"/>
        <circle cx="26" cy="24" r="4" fill="#FF9600"/>
        <circle cx="42" cy="34" r="4" fill="#FF9600"/>
        <circle cx="58" cy="24" r="4" fill="#FF9600"/>
      </svg>`
    },
    {
      id: "komma-profi",
      tag: "RECHTSCHREIBUNG",
      tagBg: "rgba(28, 176, 246, 0.16)",
      tagColor: "#1CB0F6",
      accentColor: "#1CB0F6",
      title: "Komma- & Rechtschreib-Profi",
      desc: "Meistere Relativsätze, Infinitivgruppen und Groß-/Kleinschreibung.",
      art: `<svg viewBox="0 0 84 84" width="76" height="76">
        <rect x="18" y="18" width="48" height="48" rx="14" fill="#1CB0F6" opacity="0.18"/>
        <path d="M28 54L52 30L58 36L34 60H28V54Z" fill="#1CB0F6"/>
        <circle cx="56" cy="56" r="6" fill="#58CC02"/>
      </svg>`
    },
    {
      id: "ausdruck-stil",
      tag: "AUFSATZ-STIL",
      tagBg: "rgba(206, 130, 255, 0.18)",
      tagColor: "#CE82FF",
      accentColor: "#CE82FF",
      title: "Ausdruck & Stil",
      desc: "Ersetze schwache Allerweltswörter durch präzise Gymnasium-Ausdrücke.",
      art: `<svg viewBox="0 0 84 84" width="76" height="76">
        <circle cx="40" cy="40" r="18" stroke="#CE82FF" stroke-width="6" fill="rgba(206,130,255,0.15)"/>
        <path d="M53 53L66 66" stroke="#CE82FF" stroke-width="7" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: "satzglieder-profi",
      tag: "SATZBAU",
      tagBg: "rgba(88, 204, 2, 0.16)",
      tagColor: "#58CC02",
      accentColor: "#58CC02",
      title: "Satzglieder-Detektiv",
      desc: "Erkenne Subjekt, Prädikat, Objekte und Adverbiale durch die Umstellprobe.",
      art: `<svg viewBox="0 0 84 84" width="76" height="76">
        <rect x="14" y="24" width="24" height="24" rx="6" fill="#58CC02"/>
        <rect x="44" y="24" width="26" height="24" rx="6" fill="#1CB0F6"/>
        <rect x="24" y="52" width="36" height="14" rx="6" fill="#FF9600"/>
      </svg>`
    },
    {
      id: "synonym-antonym",
      tag: "BEDEUTUNG",
      tagBg: "rgba(0, 205, 156, 0.16)",
      tagColor: "#00CD9C",
      accentColor: "#00CD9C",
      title: "Gegenteile & Synonyme",
      desc: "Finde treffende Gegenwörter und sinnverwandte Ausdrücke für Texte.",
      art: `<svg viewBox="0 0 84 84" width="76" height="76">
        <path d="M22 34H60L50 24" stroke="#00CD9C" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
        <path d="M62 52H24L34 62" stroke="#1CB0F6" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      </svg>`
    }
  ];

  GAMES_CATALOG.forEach((game) => {
    const archetype = getVocabVisual(game.id);
    if (archetype) game.art = renderVisualSvg(archetype, "vocab-card-glyph");
  });

  // --------------------------------------------------------------------------
  // 4. Spiel-Zustand & Haupt-Ansicht
  // --------------------------------------------------------------------------
  const gameState = {
    activeGame: null,
    rounds: [],
    step: 0,
    score: 0,
    answered: false,
    chosen: null,
    // Memory-spezifisch
    memoryTiles: [],
    memoryFlipped: [],
    memoryMatchedCount: 0,
    memoryPairCount: 6,
    memoryBusy: false,
    answersHistory: [],
    frontierIndex: 0,
    reviewIndex: null,
    completed: false,
    answeredAt: 0,
    lastAdvanceAt: 0,
    startedAt: null,
    roundToken: null,
    activityLogged: false,
    resultsHtml: ""
  };

  let trainingSection = "vocabulary";
  let selectedTrainingModule = null;
  let memoryMatchTimer = null;
  let memoryMismatchTimer = null;

  function clearMemoryTimers() {
    if (memoryMatchTimer) clearTimeout(memoryMatchTimer);
    if (memoryMismatchTimer) clearTimeout(memoryMismatchTimer);
    memoryMatchTimer = null;
    memoryMismatchTimer = null;
  }

  function renderActiveStageInPlace() {
    const stage = document.getElementById("training-active-stage");
    if (stage) {
      renderActiveGameStage(stage);
      return true;
    }
    return false;
  }

  const GAME_DURATIONS = {
    "artikel-blitz": "60 Sek.",
    "wortarten-jaeger": "~2 Min.",
    "vokabel-duell": "~2 Min.",
    "wort-memory": "~2 Min.",
    "lueckentext-meister": "~2 Min.",
    "wahr-oder-falsch": "60 Sek.",
    "grammatik-sprint": "~3 Min.",
    "konjunktiv-tempus": "~2 Min.",
    "komma-profi": "~2 Min.",
    "ausdruck-stil": "~2 Min.",
    "satzglieder-profi": "~2 Min.",
    "synonym-antonym": "~2 Min."
  };

  function getTrainingToolbar(section, showVocabularyFilters = false) {
    const activeTrack = getActiveTrainingTrack();
    return `
      <div class="training-section-switch ${section === "vocabulary" ? "is-vocab" : "is-grammar"}" role="tablist" aria-label="Trainingsbereich">
        <span class="training-segment-slider" aria-hidden="true"></span>
        <button type="button" class="training-section-tab ${section === "grammar" ? "active" : ""}" role="tab" aria-selected="${section === "grammar"}" onclick="setTrainingSection('grammar')">Grammatik</button>
        <button type="button" class="training-section-tab ${section === "vocabulary" ? "active" : ""}" role="tab" aria-selected="${section === "vocabulary"}" onclick="setTrainingSection('vocabulary')">Wortschatz</button>
      </div>
      ${section === "grammar" ? `
        <div class="grade-switch-row training-grade-switch" aria-label="Grammatik-Track wählen">
          <button type="button" class="grade-pill ${activeTrack === "kl7" ? "active" : ""}" data-training-track="kl7">Klasse 7</button>
          <button type="button" class="grade-pill ${activeTrack === "kl6" ? "active" : ""}" data-training-track="kl6">Klasse 6</button>
          <button type="button" class="grade-pill ${activeTrack === "b2c1" ? "active" : ""}" data-training-track="b2c1">B2/C1</button>
        </div>
      ` : ""}
      ${showVocabularyFilters ? window.renderVocabularyTrainingControls() : ""}
    `;
  }
  window.getTrainingToolbar = getTrainingToolbar;

  window.renderVocabularyTrainingControls = function renderVocabularyTrainingControls() {
    if (typeof window.getVocabularyTrainingFilters !== "function") return "";
    const filters = window.getVocabularyTrainingFilters();
    const categoryProgress = window.VocabMastery?.getCategoryProgress("all");
    const progressFor = (category) => window.VocabMastery?.getCategoryProgress(category) || {
      learned: 0,
      total: 0,
      eligibleTotal: 0,
      naCount: 0
    };
    const allProgress = categoryProgress || progressFor("all");
    return `
      <div class="training-vocab-filters">
        <label class="training-filter-label">
          <span>Thematische Kategorie</span>
          <select class="training-filter-select" id="training-vocab-category" aria-label="Thematische Kategorie" onchange="applyTrainingVocabFilters(this.value, document.getElementById('training-vocab-pos').value)">
            <option value="all" ${filters.category === "all" ? "selected" : ""}>Alle Themen (${allProgress.learned}/${allProgress.total})</option>
            ${filters.categories.map((item) => {
              const progress = progressFor(item.value);
              return `<option value="${esc(item.value)}" ${filters.category === item.value ? "selected" : ""}>${esc(item.value)} (${progress.learned}/${progress.total})</option>`;
            }).join("")}
          </select>
        </label>
        <label class="training-filter-label">
          <span>Wortart</span>
          <select class="training-filter-select" id="training-vocab-pos" aria-label="Wortart" onchange="applyTrainingVocabFilters(document.getElementById('training-vocab-category').value, this.value)">
            ${filters.positions.map((item) => `<option value="${esc(item.value)}" ${filters.pos === item.value ? "selected" : ""}>${esc(item.label)} (${Number(item.count).toLocaleString("de-DE")})</option>`).join("")}
          </select>
        </label>
      </div>
      <details class="training-vocab-progress-details">
        <summary>Themenfortschritt (${allProgress.learned}/${allProgress.total})</summary>
        <div class="training-vocab-progress-pills">
          <button type="button" class="theme-chip vocab-progress-chip ${window.VocabMastery?.isCategoryComplete(allProgress) ? "is-complete" : ""}" title="${allProgress.naCount ? `inkl. ${allProgress.naCount} ohne Training` : "Alle Wörter"}" onclick="applyTrainingVocabFilters('all', document.getElementById('training-vocab-pos').value)">Alle Themen (${allProgress.learned}/${allProgress.total})</button>
          ${filters.categories.map((item) => {
            const progress = progressFor(item.value);
            return `<button type="button" class="theme-chip vocab-progress-chip ${window.VocabMastery?.isCategoryComplete(progress) ? "is-complete" : ""}" title="${progress.naCount ? `inkl. ${progress.naCount} ohne Training` : item.value}" aria-label="${esc(item.value)}: ${progress.learned}/${progress.total}${progress.naCount ? `, inkl. ${progress.naCount} ohne Training` : ""}" onclick="applyTrainingVocabFilters('${esc(item.value).replace(/'/g, "\\'")}', document.getElementById('training-vocab-pos').value)">${esc(item.value)} (${progress.learned}/${progress.total})</button>`;
          }).join("")}
        </div>
      </details>
    `;
  };

  window.applyTrainingVocabFilters = function applyTrainingVocabFilters(category, pos) {
    if (typeof window.setVocabularyTrainingFilters !== "function") return;
    window.setVocabularyTrainingFilters(category, pos, false);
    gameState.activeGame = null;
    selectedTrainingModule = null;
    if (window.VocabTrainers && window.VocabTrainers.isOpen()) {
      window.VocabTrainers.resetRound();
    }
    if (!window.consumePendingCloudFullRender?.()) window.renderTrainingView();
  };

  window.setTrainingSection = function setTrainingSection(section) {
    if (typeof window.setTrainingFocusMode === "function") window.setTrainingFocusMode(false);
    window.abortActiveVocabRound?.();
    trainingSection = section === "grammar" ? "grammar" : "vocabulary";
    selectedTrainingModule = null;
    gameState.activeGame = null;
    if (window.VocabTrainers) window.VocabTrainers.close();
    if (!window.consumePendingCloudFullRender?.()) window.renderTrainingView();
    if (typeof window.resetAppScrollTop === "function") window.resetAppScrollTop();
  };

  window.setTrainingTrack = function setTrainingTrack(rawTrack) {
    const track = normalizeTrainingTrackKey(rawTrack);
    if (typeof window.setActiveTrackGrade === "function") {
      fallbackTrainingTrack = window.setActiveTrackGrade(track);
    } else {
      fallbackTrainingTrack = track;
      if (window.appState && typeof window.appState === "object") window.appState.gradeFocus = track;
    }
    trainingSection = "grammar";
    selectedTrainingModule = null;
    gameState.activeGame = null;
    if (window.VocabTrainers) window.VocabTrainers.close();
    if (!window.consumePendingCloudFullRender?.()) window.renderTrainingView();
    window.resetAppScrollTop?.();
  };

  window.selectTrainingModule = function selectTrainingModule(moduleId) {
    const id = String(moduleId || "");
    if (id) {
      const track = getTrainingTrackFromId(id);
      const moduleExists = getTrainingModulesForTrack(track).some((module) => module.id === id);
      if (!moduleExists) {
        window.showToast?.("Dieses Modul ist für den aktuellen Track nicht verfügbar.", "info");
        return;
      }
    }
    selectedTrainingModule = id || null;
    window.renderTrainingView();
    if (typeof window.resetAppScrollTop === "function") window.resetAppScrollTop();
  };

  document.addEventListener("click", (event) => {
    const trackButton = event.target.closest("[data-training-track]");
    if (trackButton) {
      window.setTrainingTrack(trackButton.dataset.trainingTrack);
      return;
    }
    const moduleTrigger = event.target.closest("[data-training-module-id]");
    if (moduleTrigger) {
      window.selectTrainingModule(moduleTrigger.dataset.trainingModuleId);
      return;
    }
    const subtopicButton = event.target.closest("[data-training-subtopic-id]");
    if (subtopicButton && !subtopicButton.disabled) {
      window.startExerciseSession?.(subtopicButton.dataset.trainingSubtopicId);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.code !== "Space") return;
    const moduleCard = event.target.closest(".grammar-module-card[data-training-module-id]");
    if (!moduleCard) return;
    event.preventDefault();
    window.selectTrainingModule(moduleCard.dataset.trainingModuleId);
  });

  window.renderTrainingView = function renderTrainingView(targetContainer) {
    const container = targetContainer || document.getElementById("main-view");
    if (!container) return;

    if (gameState.activeGame) {
      container.innerHTML = `${getTrainingToolbar(trainingSection)}<div id="training-active-stage"></div>`;
      renderActiveGameStage(document.getElementById("training-active-stage"));
      return;
    }

    if (window.VocabTrainers && window.VocabTrainers.isOpen()) {
      window.VocabTrainers.render(container, getTrainingToolbar("vocabulary", false));
      return;
    }

    const allVocabCount = typeof window.getVocabularyTrainingPool === "function"
      ? window.getVocabularyTrainingPool("all", "all").length
      : getFullVocabPool().length;
    const trainingContent = trainingSection === "grammar"
      ? renderGrammarTrainingContent()
      : renderVocabularyTrainingContent(allVocabCount);

    container.innerHTML = `
      <div class="hero-banner">
        <div class="hero-left">
          <div class="hero-mascot">🎮</div>
          <div>
            <h1 class="hero-title">Trainings-Arena</h1>
            <p class="hero-subtitle">${trainingSection === "grammar" ? esc(getGrammarTrackCopy().subtitle) : `Trainiere ${allVocabCount.toLocaleString("de-DE")} Gymnasium-Wörter thematisch oder in Kontexten.`}</p>
          </div>
        </div>
        ${trainingSection === "vocabulary" ? `<span class="pill-badge pill-green">${allVocabCount.toLocaleString("de-DE")} Wörter aktiv</span>` : ""}
      </div>
      ${getTrainingToolbar(trainingSection, trainingSection === "vocabulary")}
      ${trainingContent}
    `;
  };

  function renderGameLauncherCard(g) {
    const duration = GAME_DURATIONS[g.id] || "~2 Min.";
    const moduleCount = getGrammarModuleCount();
    const tagText = g.id === "grammatik-sprint"
      ? `${moduleCount} Module`
      : g.tag
      ? g.tag.toLocaleLowerCase("de-DE").replace(/(^|[\s-])([a-zäöüß])/g, (_, separator, letter) => separator + letter.toLocaleUpperCase("de-DE"))
      : "";
    const description = g.id === "grammatik-sprint"
      ? `Gemischte Fragen aus ${moduleCount} Modulen für ${getTrainingTrackMeta(getActiveTrainingTrack()).label}.`
      : g.desc;
    return `
      <article class="game-card game-launcher-card accent-${g.id}" data-accent="${g.id}" style="--card-accent: ${g.accentColor};" onclick="startMiniGame('${g.id}')">
        <div class="game-card-top-row">
          <span class="game-card-tag">${esc(tagText)}</span>
          <span class="game-duration-badge tabular-nums">⏱ ${esc(duration)}</span>
        </div>
        <div class="game-card-main">
          <div class="game-card-content">
            <h3 class="game-card-title" lang="de">${esc(g.title)}</h3>
            <p class="game-card-desc">${esc(description)}</p>
          </div>
          <div class="game-card-art" aria-hidden="true">${g.art}</div>
        </div>
        <button type="button" class="game-glass-cta" onclick="event.stopPropagation(); startMiniGame('${g.id}')">Spielen ▶</button>
      </article>
    `;
  }

  function getGrammarModuleCount() {
    return getTrainingModulesForTrack(getActiveTrainingTrack()).length;
  }

  /*
   * Retired per-module SVG catalog. MODULE_VISUALS and SVG_ARCHETYPES above
   * are the shared source for Training and Theorie.
    "k7-m01": { accent: "#F97316", svg: '<rect x="10" y="18" width="17" height="20" rx="8" fill="#FDBA74"/><rect x="29" y="18" width="17" height="20" rx="8" fill="#FB7185"/><path d="M23 28h10M28 23l5 5-5 5" fill="none" stroke="#C2410C" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' },
    "k7-m02": { accent: "#F59E0B", svg: '<path d="M12 17V12a7 7 0 0 1 14 0v5M27 17v-5a7 7 0 0 1 14 0v5" fill="none" stroke="#F59E0B" stroke-width="5" stroke-linecap="round"/><circle cx="19" cy="38" r="3" fill="#FCD34D"/><circle cx="34" cy="38" r="3" fill="#FB923C"/>' },
    "k7-m03": { accent: "#8B5CF6", svg: '<path d="M13 18h13a7 7 0 0 1 0 14H13z" fill="#C4B5FD"/><path d="M43 18H30a7 7 0 0 0 0 14h13z" fill="#A78BFA"/><path d="M27 25h3M27 31h3" stroke="#6D28D9" stroke-width="3" stroke-linecap="round"/><path d="M18 37h20" stroke="#7C3AED" stroke-width="3" stroke-linecap="round"/>' },
    "k7-m04": { accent: "#38BDF8", svg: '<path d="M15 14h25v23H15z" fill="#BAE6FD"/><path d="M20 21h15M20 27h10" stroke="#0284C7" stroke-width="3" stroke-linecap="round"/><path d="M34 33c0-3 5-3 5 0 0 2-2 2-2 4" fill="none" stroke="#0369A1" stroke-width="3" stroke-linecap="round"/><circle cx="37" cy="41" r="1.8" fill="#0369A1"/>' },
    "k7-m05": { accent: "#14B8A6", svg: '<path d="M20 13v12M36 13v12" stroke="#0F766E" stroke-width="3" stroke-linecap="round"/><rect x="14" y="23" width="28" height="19" rx="9" fill="#5EEAD4"/><circle cx="22" cy="31" r="2" fill="#0F766E"/><circle cx="34" cy="31" r="2" fill="#0F766E"/><path d="M22 36h12" stroke="#0F766E" stroke-width="2.5" stroke-linecap="round"/>' },
    "k7-m06": { accent: "#A855F7", svg: '<path d="M29 12l-12 17h9l-3 15 14-20h-9l1-12z" fill="#C084FC" stroke="#7E22CE" stroke-width="2.5" stroke-linejoin="round"/><path d="M39 13v6M36 16h6" stroke="#F0ABFC" stroke-width="2" stroke-linecap="round"/>' },
    "k7-m07": { accent: "#3B82F6", svg: '<path d="M12 22h25l-5-5M44 34H19l5 5" fill="none" stroke="#2563EB" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="13" cy="22" r="4" fill="#93C5FD"/><circle cx="43" cy="34" r="4" fill="#60A5FA"/>' },
    "k7-m08": { accent: "#06B6D4", svg: '<circle cx="28" cy="28" r="16" fill="#A5F3FC"/><circle cx="28" cy="28" r="11" fill="none" stroke="#0891B2" stroke-width="2"/><path d="M28 14l4 14-4 4-4-4z" fill="#0E7490"/><circle cx="28" cy="28" r="2" fill="#fff"/>' },
    "k7-m09": { accent: "#6366F1", svg: '<rect x="14" y="13" width="28" height="12" rx="5" fill="#A5B4FC"/><rect x="11" y="26" width="28" height="12" rx="5" fill="#818CF8"/><rect x="17" y="39" width="23" height="6" rx="3" fill="#4F46E5"/><path d="M22 18h12M19 31h12" stroke="#fff" stroke-width="2" stroke-linecap="round"/>' },
    "k7-m10": { accent: "#0EA5E9", svg: '<path d="M14 13h20l8 8v22H14z" fill="#BAE6FD"/><path d="M34 13v9h8M20 28h15M20 34h12" stroke="#0284C7" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="37" cy="37" r="7" fill="#38BDF8" stroke="#fff" stroke-width="2"/><path d="m42 42 4 4" stroke="#0369A1" stroke-width="3" stroke-linecap="round"/>' },
    "k7-m11": { accent: "#F97316", svg: '<path d="M28 17v20M17 21h22M13 22l-6 12h12l-6-12zM41 22l-6 12h12l-6-12z" fill="#FDBA74" stroke="#C2410C" stroke-width="2.5" stroke-linejoin="round"/><path d="M19 41h18" stroke="#C2410C" stroke-width="3" stroke-linecap="round"/><circle cx="28" cy="16" r="3" fill="#FB923C"/>' },
    "k7-m12": { accent: "#EC4899", svg: '<circle cx="28" cy="28" r="16" fill="#FBCFE8"/><path d="M18 35l18-18 4 4-18 18-7 3z" fill="#EC4899"/><path d="M18 35l7 4M34 19l4 4" stroke="#9D174D" stroke-width="2.5" stroke-linecap="round"/><circle cx="37" cy="19" r="2" fill="#fff"/>' },
    "k6-m01": { accent: "#8B5CF6", svg: '<rect x="10" y="14" width="15" height="13" rx="4" fill="#C4B5FD"/><rect x="29" y="12" width="16" height="13" rx="4" fill="#A78BFA"/><rect x="19" y="31" width="19" height="13" rx="4" fill="#8B5CF6"/><path d="M15 20h5M34 18h6M24 37h9" stroke="#fff" stroke-width="2" stroke-linecap="round"/>' },
    "k6-m02": { accent: "#14B8A6", svg: '<path d="M10 40h36M14 32h28M18 24h20M22 16h12" stroke="#0F766E" stroke-width="4" stroke-linecap="round"/><circle cx="14" cy="14" r="5" fill="#5EEAD4"/><circle cx="42" cy="14" r="5" fill="#2DD4BF"/><circle cx="14" cy="42" r="5" fill="#99F6E4"/><circle cx="42" cy="42" r="5" fill="#14B8A6"/>' },
    "k6-m03": { accent: "#F59E0B", svg: '<path d="M17 14h13a5 5 0 0 1 5 5v4h-8a5 5 0 0 0-5 5v7h-5z" fill="#FCD34D"/><path d="M39 42H26a5 5 0 0 1-5-5v-4h8a5 5 0 0 0 5-5v-7h5z" fill="#FB923C"/><path d="M19 20h8M31 36h7" stroke="#B45309" stroke-width="2.5" stroke-linecap="round"/>' },
    "k6-m04": { accent: "#3B82F6", svg: '<circle cx="28" cy="28" r="17" fill="#BFDBFE"/><circle cx="28" cy="28" r="12" fill="#fff"/><path d="M28 19v10l7 4" fill="none" stroke="#2563EB" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M28 11v3M45 28h-3M28 45v-3M11 28h3" stroke="#1D4ED8" stroke-width="2.5" stroke-linecap="round"/>' },
    "k6-m05": { accent: "#06B6D4", svg: '<path d="M10 29h5l4-9 7 18 7-22 6 13h7" fill="none" stroke="#0891B2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="19" cy="20" r="3" fill="#67E8F9"/><circle cx="33" cy="16" r="3" fill="#22D3EE"/>' },
    "k6-m06": { accent: "#F97316", svg: '<text x="28" y="40" text-anchor="middle" font-family="Nunito, sans-serif" font-size="32" font-weight="900" fill="#EA580C">ß</text>' },
    "k6-m07": { accent: "#EC4899", svg: '<path d="M12 14h29v21H25l-8 7v-7h-5z" fill="#FBCFE8"/><path d="M19 22h15M19 28h9" stroke="#BE185D" stroke-width="2.5" stroke-linecap="round"/><path d="M34 15l4 4-4 4" fill="none" stroke="#DB2777" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>' },
    "k6-m08": { accent: "#8B5CF6", svg: '<path d="M17 15c-5 0-5 8 0 8h17c5 0 5 8 0 8H19" fill="none" stroke="#8B5CF6" stroke-width="5" stroke-linecap="round"/><circle cx="17" cy="15" r="5" fill="#C4B5FD"/><circle cx="19" cy="31" r="5" fill="#A78BFA"/><path d="M37 18v12" stroke="#6D28D9" stroke-width="2.5" stroke-linecap="round"/>' },
    "k6-m09": { accent: "#22C55E", svg: '<rect x="12" y="17" width="17" height="12" rx="4" fill="#86EFAC"/><rect x="27" y="13" width="17" height="12" rx="4" fill="#4ADE80"/><rect x="20" y="30" width="22" height="12" rx="4" fill="#22C55E"/><path d="M18 22h5M32 19h6M25 36h12" stroke="#15803D" stroke-width="2" stroke-linecap="round"/>' },
    "k6-m10": { accent: "#F59E0B", svg: '<path d="M10 17c7-3 13-1 18 3v23c-5-4-11-6-18-3z" fill="#FDE68A"/><path d="M46 17c-7-3-13-1-18 3v23c5-4 11-6 18-3z" fill="#FCD34D"/><path d="M28 20v23" stroke="#D97706" stroke-width="2.5"/><path d="M15 24h8M34 24h8" stroke="#B45309" stroke-width="2" stroke-linecap="round"/>' }
  */

  function getGrammarTrackCopy() {
    const track = getActiveTrainingTrack();
    if (track === "kl6") {
      return {
        heading: "Grammatik-Module · Klasse 6",
        subtitle: "Grammatik aus Klasse 6 gezielt trainieren."
      };
    }
    if (track === "b2c1") {
      return {
        heading: "Grammatik-Module · B2/C1",
        subtitle: "Grammatik auf Niveau B2/C1 gezielt trainieren."
      };
    }
    return {
      heading: "Grammatik-Module · Klasse 7",
      subtitle: "Grammatik aus Klasse 7 gezielt trainieren."
    };
  }

  function getGrammarModuleArt(module) {
    return getGrammarModuleVisual(module?.id);
  }

  function renderGrammarModuleArt(module) {
    const art = getGrammarModuleArt(module);
    return art ? `<span class="grammar-module-art-frame">${renderVisualSvg(art.archetype, "grammar-module-art")}</span>` : "";
  }

  function renderVocabularyTrainingContent(totalWords) {
    const dictionaryGames = new Map(
      GAMES_CATALOG
        .filter((game) => ["artikel-blitz", "wortarten-jaeger", "vokabel-duell", "wort-memory", "lueckentext-meister", "wahr-oder-falsch", "synonym-antonym"].includes(game.id))
        .map((game) => [game.id, game])
    );
    const trainerCards = window.VocabTrainers ? window.VocabTrainers.getCards() : [];
    const cards = [
      renderGameLauncherCard(dictionaryGames.get("artikel-blitz")),
      renderGameLauncherCard(dictionaryGames.get("wortarten-jaeger")),
      renderGameLauncherCard(dictionaryGames.get("vokabel-duell")),
      renderGameLauncherCard(dictionaryGames.get("synonym-antonym")),
      trainerCards[0],
      trainerCards[1],
      renderGameLauncherCard(dictionaryGames.get("wort-memory")),
      renderGameLauncherCard(dictionaryGames.get("lueckentext-meister")),
      renderGameLauncherCard(dictionaryGames.get("wahr-oder-falsch"))
    ].filter(Boolean);
    return `
      <p class="training-results-count tabular-nums">${totalWords.toLocaleString("de-DE")} Wörter im gewählten Filter · Spiele mit kürzeren Runden passen sich automatisch an.</p>
      <div class="games-grid">${cards.join("")}</div>
    `;
  }

  function renderGrammarTrainingContent() {
    const activeTrack = getActiveTrainingTrack();
    const modules = getTrainingModulesForTrack(activeTrack);
    if (activeTrack === "b2c1") {
      modules.sort((a, b) => Number(a.moduleNumber) - Number(b.moduleNumber));
    }
    const grammarGames = GAMES_CATALOG.filter((game) =>
      activeTrack === "b2c1"
        ? game.id === "grammatik-sprint"
        : ["grammatik-sprint", "konjunktiv-tempus", "komma-profi", "ausdruck-stil", "satzglieder-profi"].includes(game.id)
    );
    if (selectedTrainingModule) {
      const selected = modules.find((module) => module.id === selectedTrainingModule);
      if (selected) {
        const selectedTrack = getTrainingTrackFromId(selected.id);
        const trackMeta = getTrainingTrackMeta(selectedTrack);
        const fullyPlanned = isTrainingModulePlanned(selected);
        if (fullyPlanned) {
          return `
            <div class="training-module-heading domain-${esc(getGrammarModuleArt(selected)?.domain || "syntax")}">
              <button type="button" class="duo-btn btn-outline btn-sm" onclick="selectTrainingModule('')">← Alle Module</button>
              <h2>${esc(selected.title)}</h2>
            </div>
            <div class="empty-card training-planned-notice">
              <span class="pill-badge pill-gray">${esc(trackMeta.label)} · In Vorbereitung</span>
              <h2>${esc(`Modul ${selected.moduleNumber || "–"} · ${trackMeta.label} — Inhalte folgen in den nächsten Schritten.`)}</h2>
              <button type="button" class="duo-btn btn-outline" onclick="selectTrainingModule('')">Zu den Modulen zurück</button>
            </div>
          `;
        }
        return `
          <div class="training-module-heading domain-${esc(getGrammarModuleArt(selected)?.domain || "syntax")}">
            <button type="button" class="duo-btn btn-outline btn-sm" onclick="selectTrainingModule('')">← Alle Module</button>
            <h2>${esc(selected.title)}</h2>
          </div>
          <div class="games-grid">
            ${(selected.subtopics || []).map((subtopic) => {
              const planned = isTrainingSubtopicPlanned(subtopic);
              const targetRounds = getTrainingSubtopicTargetRounds(subtopic);
              const topicVisual = {
                "k6-m01-s1": ["prep", "splitJoin"],
                "k6-m01-s2": ["mode", "reference"],
                "k6-m01-s3": ["verb", "compare"]
              }[subtopic.id] || [getGrammarModuleArt(selected)?.domain || "syntax", getGrammarModuleArt(selected)?.archetype || "drill"];
              const moduleArt = getGrammarModuleArt(selected);
              const completed = typeof window.getSubtopicTrainingCount === "function" ? window.getSubtopicTrainingCount(subtopic.id) : null;
              return `
                <article class="game-card game-launcher-card grammar-topic-card domain-${esc(moduleArt?.domain || topicVisual[0])} ${planned ? "is-planned" : ""}" data-accent="grammar-topic" style="--card-accent: var(--domain-accent);">
                  <div class="game-card-top-row">
                    <span class="game-card-tag">${esc(trackMeta.label)} · Grammatik</span>
                    <span class="game-duration-badge tabular-nums">${planned ? "Folgt" : `${targetRounds} ${targetRounds === 1 ? "Runde" : "Runden"}`}</span>
                  </div>
                  <div class="grammar-module-main">
                    <span class="grammar-module-art-frame">${renderVisualSvg(topicVisual[1], "grammar-module-art")}${subtopic.chapterNumber != null ? `<span class="grammar-topic-number-badge tabular-nums">${esc(subtopic.chapterNumber)}</span>` : ""}</span>
                    <div class="game-card-content grammar-module-copy">
                      <h3 class="game-card-title">${esc(subtopic.title)}</h3>
                      <p class="game-card-desc">${planned ? "Dieses Kapitel ist noch in Vorbereitung." : esc(subtopic.subtitle || subtopic.focus || subtopic.rule || "")}</p>
                    </div>
                  </div>
                  ${!planned && completed !== null ? `<div class="grammar-module-progress tabular-nums" aria-label="${completed} von ${targetRounds} Trainings abgeschlossen"><span>${completed}/${targetRounds}</span><span class="grammar-module-progress-track"><i style="width:${Math.min(100, Math.round(completed / targetRounds * 100))}%"></i></span></div>` : ""}
                  <button type="button" class="game-glass-cta" data-training-subtopic-id="${esc(subtopic.id)}" ${planned ? "disabled" : ""}>${planned ? "Folgt" : "Training starten ▶"}</button>
                </article>
              `;
            }).join("")}
          </div>
        `;
      }
      selectedTrainingModule = null;
    }
    return `
      <h2 class="training-subheading">${esc(getGrammarTrackCopy().heading)}</h2>
      <div class="games-grid">
        ${modules.map((module) => {
          const track = getTrainingTrackFromId(module.id);
          const trackMeta = getTrainingTrackMeta(track);
          const subtopics = Array.isArray(module.subtopics) ? module.subtopics : [];
          const fullyPlanned = isTrainingModulePlanned(module);
          const art = getGrammarModuleArt(module);
          const completed = typeof window.getModuleCompletedTrainings === "function"
            ? window.getModuleCompletedTrainings(module)
            : 0;
          const target = typeof window.getModuleMaxTrainings === "function"
            ? window.getModuleMaxTrainings(module)
            : subtopics.reduce((sum, subtopic) => sum + getTrainingSubtopicTargetRounds(subtopic), 0);
          const progressPct = target ? Math.min(100, Math.round(completed / target * 100)) : 0;
          const subtitle = track === "b2c1"
            ? B2C1_MODULE_SUBTITLES[module.id] || ""
            : module.subtitle || module.goal || module.theorySummary || "";
          return `
          <article class="game-card game-launcher-card grammar-module-card domain-${esc(art?.domain || "syntax")} grade-${esc(track)} ${fullyPlanned ? "is-planned" : ""}" data-accent="module-${esc(module.id)}" data-training-module-id="${esc(module.id)}" role="button" tabindex="0" aria-label="${esc(module.title)} öffnen">
            <div class="game-card-top-row">
              <div class="grammar-module-badges">
                <span class="game-card-tag domain-pill">${esc(art?.label || "Grammatik")}</span>
                <span class="game-card-tag grammar-count-tag">${subtopics.length} ${track === "b2c1" ? "Kap." : "Themen"}</span>
                ${track === "b2c1" && fullyPlanned ? `<span class="game-card-tag b2c1-status-tag is-planned">Folgt</span>` : ""}
                ${track === "b2c1" && !fullyPlanned ? `<span class="game-card-tag b2c1-cefr-tag">${esc(module.cefrRange || trackMeta.label)}</span>` : ""}
              </div>
            </div>
            <div class="grammar-module-main">
              <div class="game-card-content grammar-module-copy">
                <h3 class="game-card-title" lang="de">${esc(module.title)}</h3>
                <p class="game-card-desc">${esc(subtitle)}</p>
              </div>
              ${renderGrammarModuleArt(module)}
            </div>
            <div class="grammar-module-progress tabular-nums" aria-label="${completed} von ${target} Trainings abgeschlossen">
              <span>${completed}/${target}</span><span class="grammar-module-progress-track"><i style="width:${progressPct}%"></i></span>
            </div>
            <button type="button" class="game-glass-cta" data-training-module-id="${esc(module.id)}">${fullyPlanned ? "Bald verfügbar" : track === "b2c1" ? "Kapitel ansehen →" : "Themen ansehen →"}</button>
          </article>
        `;
        }).join("")}
        ${grammarGames.map(renderGameLauncherCard).join("")}
      </div>
    `;
  }

  window.renderTrainingGamesTab = function renderTrainingGamesTab(container) {
    window.renderTrainingView(container);
  };

  window.exitMiniGame = function exitMiniGame() {
    clearMemoryTimers();
    window.stopGermanSpeech?.();
    if (gameState.roundToken) window.VocabMastery?.abortRound(gameState.roundToken);
    gameState.answersHistory = [];
    gameState.reviewIndex = null;
    if (typeof window.setTrainingFocusMode === "function") window.setTrainingFocusMode(false);
    gameState.activeGame = null;
    if (!window.consumePendingCloudFullRender?.()) window.renderTrainingView();
    if (typeof window.resetAppScrollTop === "function") window.resetAppScrollTop();
  };
  window.abortActiveVocabRound = function abortActiveVocabRound() {
    if (gameState.activeGame && gameState.roundToken) {
      window.VocabMastery?.abortRound(gameState.roundToken);
    }
  };

  // --------------------------------------------------------------------------
  // 5. Spiel-Generator (baut 8 Runden aus Wortschatz & Grammatik)
  // --------------------------------------------------------------------------
  function renderGrammarPoolEmptyState(trackKey) {
    gameState.activeGame = null;
    gameState.rounds = [];
    const track = getTrainingTrackMeta(trackKey).label;
    const container = document.getElementById("main-view");
    if (!container) return;
    container.innerHTML = `
      ${getTrainingToolbar("grammar")}
      <div class="empty-card">
        <h2>Noch keine Übungen bereit</h2>
        <p>Für ${esc(track)} sind aktuell noch keine spielbaren Grammatikfragen freigeschaltet. Sobald Kapitel bereit sind, erscheinen sie automatisch hier.</p>
      </div>
    `;
  }

  window.startMiniGame = function startMiniGame(gameId) {
    const meta = GAMES_CATALOG.find((g) => g.id === gameId);
    if (!meta) return;
    clearMemoryTimers();
    window.stopGermanSpeech?.();

    const activeTrack = getActiveTrainingTrack();
    const grammarGameIds = ["grammatik-sprint", "konjunktiv-tempus", "komma-profi", "ausdruck-stil", "satzglieder-profi"];
    if (activeTrack === "b2c1" && grammarGameIds.includes(gameId) && gameId !== "grammatik-sprint") {
      renderGrammarPoolEmptyState(activeTrack);
      return;
    }

    const vocab = getFullVocabPool();
    const normalizedVocab = vocab.map((item) => {
      const bareWord = String(item.word).replace(/^(der|die|das)\s+/i, "").trim();
      return {
        item,
        bareWord,
        bareWordKey: normalizedGameText(bareWord),
        meaningKey: normalizedGameText(item.meaning),
        posKey: String(item.pos)
      };
    });
    const vocabularyGameIds = ["artikel-blitz", "wortarten-jaeger", "vokabel-duell", "wort-memory", "lueckentext-meister", "wahr-oder-falsch", "synonym-antonym"];
    if (vocabularyGameIds.includes(gameId) && vocab.length === 0) {
      const container = document.getElementById("main-view");
      if (container) {
        container.innerHTML = `
          ${getTrainingToolbar("vocabulary", true)}
          <div class="empty-card">
            <h2>Keine Wörter in dieser Auswahl</h2>
            <p>Wähle eine andere Wortart oder Kategorie, oder nutze den gesamten Wortschatz.</p>
            <button type="button" class="duo-btn btn-green" onclick="applyTrainingVocabFilters('all','all')">Alle Themen anzeigen</button>
          </div>
        `;
      }
      return;
    }
    gameState.activeGame = meta;
    gameState.step = 0;
    gameState.score = 0;
    gameState.answered = false;
    gameState.chosen = null;
    gameState.startedAt = new Date().toISOString();
    gameState.roundToken = `minigame-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    gameState.activityLogged = false;
    window.resetTrainingRoundState?.(gameState);
    const masteryMode = window.VocabMastery?.modes.find((mode) => mode.gameId === gameId);
    if (masteryMode) window.VocabMastery.beginRound(masteryMode.id, gameState.roundToken);

    if (gameId === "wort-memory") {
      window.setTrainingFocusMode?.(false);
      const selectedIds = new Set(vocab.map((item) => item.wordId));
      const fullPool = window.getVocabularyTrainingPool?.("all", "all").map((item) => ({
        ...item,
        word: item.term,
        meaning: item.definition,
        pos: item.posLabel
      })) || vocab;
      const memoryPool = getWortMemoryPool(fullPool).filter((item) => selectedIds.has(item.wordId));
      const pick6 = drawShuffleBag("wort-memory", memoryPool, 6, (item) => item.wordId);
      const tiles = [];
      pick6.forEach((item, idx) => {
        tiles.push({ uid: `w_${idx}`, pairId: idx, text: item.word, wordId: item.wordId, type: "word" });
        tiles.push({ uid: `m_${idx}`, pairId: idx, text: item.meaning, wordId: item.wordId, type: "meaning" });
      });
      gameState.memoryTiles = shuffleArr(tiles);
      gameState.memoryFlipped = [];
      gameState.memoryMatchedCount = 0;
      gameState.memoryPairCount = pick6.length;
      gameState.memoryBusy = false;
      window.renderTrainingView();
      window.resetAppScrollTop?.();
      return;
    }

    let rounds = [];

    if (gameId === "artikel-blitz") {
      const nouns = vocab.filter(isArticleBlitzEligible);
      rounds = drawShuffleBag("artikel-blitz", nouns, 8, (item) => item.word)
        .map((n) => {
          const match = String(n.word).trim().match(/^\s*(der|die|das)\s+(.+)$/i);
          const art = match ? match[1].toLowerCase() : "der";
          const bare = match ? match[2] : n.word;
          return {
            topic: "Artikel-Blitz",
            wordId: n.wordId,
            speakWord: n.word,
            prompt: `Welcher Artikel gehört zu „${bare}“? (${n.meaning})`,
            promptHtml: `Welcher Artikel gehört zu <span class="target-word-unit"><span class="target-word-highlight">${esc(bare)}</span>?</span> <span style="font-weight:700; color:var(--text-muted); font-size:0.86em;">(${esc(n.meaning)})</span>`,
            options: ["der", "die", "das"],
            answer: art,
            explanation: `Richtig heißt es: ${n.word}.`
          };
        });
    } else if (gameId === "wortarten-jaeger") {
      const allPos = ["Nomen", "Verb", "Adjektiv", "Adverb", "Konjunktion", "Präposition", "Pronomen", "Wendung"];
      rounds = drawShuffleBag("wortarten-jaeger", vocab, 8, (item) => item.word)
        .map((v) => {
          const correctPos = normalizePosName(v.pos);
          const distractors = shuffleArr(allPos.filter((p) => p !== correctPos)).slice(0, 3);
          return {
            topic: "Wortarten-Jäger",
            wordId: v.wordId,
            speakWord: v.word,
            prompt: `Zu welcher Wortart gehört „${v.word}“?`,
            promptHtml: `Zu welcher Wortart gehört <span class="target-word-unit"><span class="target-word-highlight">${esc(v.word)}</span>?</span>`,
            options: shuffleArr([correctPos, ...distractors]),
            answer: correctPos,
            explanation: `„${v.word}“ ist ein ${correctPos} (${v.meaning}).`
          };
        });
    } else if (gameId === "vokabel-duell") {
      const uniqueMeaningEntries = [];
      const seenMeaningKeys = new Set();
      for (const entry of normalizedVocab) {
        if (!entry.meaningKey || seenMeaningKeys.has(entry.meaningKey)) continue;
        seenMeaningKeys.add(entry.meaningKey);
        uniqueMeaningEntries.push(entry);
      }
      rounds = drawShuffleBag("vokabel-duell", vocab, 8, (item) => item.word)
        .map((v) => {
          const currentMeaningKey = normalizedGameText(v.meaning);
          const distractors = shuffleArr(uniqueMeaningEntries.filter((entry) =>
            entry.item.word !== v.word && entry.meaningKey !== currentMeaningKey))
            .slice(0, 3)
            .map((entry) => entry.item.meaning);
          return {
            topic: "Vokabel-Duell",
            wordId: v.wordId,
            speakWord: v.word,
            prompt: `Was bedeutet der Begriff „${v.word}“?`,
            promptHtml: `Was bedeutet der Begriff <span class="target-word-unit"><span class="target-word-highlight">${esc(v.word)}</span>?</span>`,
            options: shuffleArr([v.meaning, ...distractors]),
            answer: v.meaning,
            explanation: `${v.word}: ${v.meaning}.${v.example ? ` Beispiel: „${v.example}“` : ""}`
          };
        });
    } else if (gameId === "lueckentext-meister") {
      const withSentence = vocab.filter(isLueckentextEligible);
      const lueckentextEntriesByPos = new Map();
      for (const entry of normalizedVocab) {
        if (!entry.bareWordKey) continue;
        const entries = lueckentextEntriesByPos.get(entry.posKey) || [];
        entries.push(entry);
        lueckentextEntriesByPos.set(entry.posKey, entries);
      }
      rounds = drawShuffleBag("lueckentext-meister", withSentence, 8, (item) => item.word)
        .map((v) => {
          const bare = String(v.word).replace(/^(der|die|das)\s+/i, "").trim();
          const regex = new RegExp(bare.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
          const matchedToken = (v.example.match(regex) || [bare])[0];
          const matchedTokenKey = normalizedGameText(matchedToken);
          const masked = v.example.replace(regex, "________");
          const parts = masked.split("________");
          const promptHtml =
            parts.length === 2
              ? `Ergänze das fehlende Wort:<br>„${esc(parts[0])}<span class="target-word-highlight">________</span>${esc(parts[1])}“`
              : `Ergänze das fehlende Wort: „${esc(masked)}“`;
          const distractors = [];
          const distractorKeys = new Set([matchedTokenKey]);
          const posEntries = shuffleArr(lueckentextEntriesByPos.get(String(v.pos)) || []);
          for (const entry of posEntries) {
            if (distractors.length >= 3) break;
            if (entry.item.word === v.word || distractorKeys.has(entry.bareWordKey)) continue;
            distractorKeys.add(entry.bareWordKey);
            distractors.push(entry.bareWord);
          }
          const allOptions = [matchedToken, ...distractors];
          const selectedOptionKeys = new Set(allOptions.map(normalizedGameText));
          const fallbackEntries = shuffleArr(normalizedVocab);
          for (const entry of fallbackEntries) {
            if (allOptions.length >= 4) break;
            if (!entry.bareWordKey || selectedOptionKeys.has(entry.bareWordKey)) continue;
            selectedOptionKeys.add(entry.bareWordKey);
            allOptions.push(entry.bareWord);
          }
          return {
            topic: "Lückentext-Meister",
            wordId: v.wordId,
            speakWord: v.example,
            prompt: `Ergänze das fehlende Wort: „${masked}“`,
            promptHtml,
            options: shuffleArr(allOptions),
            answer: matchedToken,
            explanation: `Vollständiger Satz: „${v.example}“ (${v.meaning})`
          };
        });
    } else if (gameId === "wahr-oder-falsch") {
      rounds = drawShuffleBag("wahr-oder-falsch", vocab, 8, (item) => item.word)
        .map((v) => {
          const isTrue = Math.random() >= 0.5;
          const currentMeaningKey = normalizedGameText(v.meaning);
          const other = shuffleArr(normalizedVocab)
            .find((entry) => entry.item.word !== v.word && entry.meaningKey !== currentMeaningKey)?.item;
          const shownMeaning = isTrue ? v.meaning : other ? other.meaning : "ein Musikinstrument";
          return {
            topic: "Wahr oder Falsch?",
            wordId: v.wordId,
            speakWord: v.word,
            prompt: `Stimmt diese Erklärung?\n„${v.word}“ = ${shownMeaning}`,
            promptHtml: `Stimmt diese Erklärung?\n<span class="target-word-highlight">${esc(v.word)}</span> = ${esc(shownMeaning)}`,
            options: ["✓ Wahr", "✕ Falsch"],
            answer: isTrue ? "✓ Wahr" : "✕ Falsch",
            explanation: `„${v.word}“ bedeutet: ${v.meaning}.`
          };
        });
    } else if (gameId === "grammatik-sprint") {
      rounds = shuffleArr(getCurriculumMcPool(activeTrack)).slice(0, 8);
    } else if (gameId === "konjunktiv-tempus") {
      rounds = shuffleArr(SPECIAL_BANKS.konjunktiv).slice(0, 8);
    } else if (gameId === "komma-profi") {
      rounds = shuffleArr(SPECIAL_BANKS.komma).slice(0, 8);
    } else if (gameId === "ausdruck-stil") {
      rounds = shuffleArr(SPECIAL_BANKS.ausdruck).slice(0, 6);
    } else if (gameId === "satzglieder-profi") {
      rounds = shuffleArr(SPECIAL_BANKS.satzglieder).slice(0, 6);
    } else if (gameId === "synonym-antonym") {
      rounds = drawShuffleBag("synonym-antonym", SPECIAL_BANKS.antonyme, 6, (item) => item.id);
    }

    if ((!rounds || rounds.length === 0) && vocabularyGameIds.includes(gameId)) {
      if (gameState.roundToken) window.VocabMastery?.abortRound(gameState.roundToken);
      gameState.activeGame = null;
      const container = document.getElementById("main-view");
      if (container) {
        container.innerHTML = `
          ${getTrainingToolbar("vocabulary", true)}
          <div class="empty-card">
            <h2>Zu wenige passende Wörter</h2>
            <p>Für dieses Spiel braucht die Auswahl passende Beispielsätze. Wähle eine andere Kategorie oder alle Themen.</p>
            <button type="button" class="duo-btn btn-green" onclick="applyTrainingVocabFilters('all','all')">Alle Themen anzeigen</button>
          </div>
        `;
      }
      return;
    }
    if (!rounds || rounds.length === 0) {
      renderGrammarPoolEmptyState(activeTrack);
      return;
    }

    if (rounds.some((question) =>
      !Array.isArray(question.options) ||
      question.options.length < 2 ||
      !question.options.some((option) => String(option) === String(question.answer))
    )) {
      showToast("Für diese Runde fehlen gültige Auswahlmöglichkeiten.", "error");
      gameState.activeGame = null;
      return;
    }
    gameState.rounds = rounds.map((question) => ({ ...question, type: "mc" }));
    if (typeof window.setTrainingFocusMode === "function") window.setTrainingFocusMode(true);
    window.renderTrainingView();
    if (typeof window.resetAppScrollTop === "function") window.resetAppScrollTop();
  };

  window.getMiniGameAuditState = function getMiniGameAuditState() {
    return {
      id: gameState.activeGame?.id || null,
      rounds: gameState.rounds.map((question) => ({
        id: question.id || question.wordId || question.prompt,
        prompt: question.prompt,
        options: Array.isArray(question.options) ? [...question.options] : [],
        answer: question.answer
      }))
    };
  };

  // --------------------------------------------------------------------------
  // 6. Aktive Spiel-Bühne rendern (Quiz-Spiele & Wort-Memory)
  // --------------------------------------------------------------------------
  function renderActiveGameStage(container) {
    const g = gameState.activeGame;

    // Sonderfall: Wort-Memory
    if (g.id === "wort-memory") {
      const doneAll = gameState.memoryMatchedCount >= gameState.memoryPairCount;
      if (doneAll) {
        container.innerHTML = `
          <div class="game-stage-box" style="text-align:center; padding:34px 20px;">
            <div style="font-size:52px; margin-bottom:10px;">🏆⚽</div>
            <h2 style="margin:0 0 8px; font-size:24px;">Wort-Memory gemeistert!</h2>
            <p style="color:var(--text-muted); font-size:16px; margin:0 0 20px;">
              Alle ${gameState.memoryPairCount} Paare gefunden · <strong>+${gameState.memoryPairCount * 10} XP</strong> gutgeschrieben!
            </p>
            <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
              <button type="button" class="duo-btn btn-green" onclick="startMiniGame('wort-memory')">Nochmal spielen ↻</button>
              <button type="button" class="duo-btn btn-outline" onclick="exitMiniGame()">Zurück zur Übersicht</button>
            </div>
          </div>
        `;
        return;
      }

      container.innerHTML = `
        <div class="game-stage-box" data-accent="${g.id}" style="--trainer-accent: var(--tr-accent);">
          <div class="game-stage-header">
            <div>
              <span class="pill-badge pill-green">${gameState.memoryMatchedCount} / ${gameState.memoryPairCount} Paare</span>
              <h2 style="margin:6px 0 0; font-size:20px;">${esc(g.title)}</h2>
            </div>
            <button type="button" class="duo-btn btn-outline btn-sm" onclick="exitMiniGame()">✕ Beenden</button>
          </div>

          <div class="game-round-progress" aria-label="Fortschritt im Spiel"><i style="width:${Math.round((gameState.memoryMatchedCount / gameState.memoryPairCount) * 100)}%"></i></div>
          <div class="memory-grid">
            ${gameState.memoryTiles
              .map((tile, idx) => {
                const isMatched = Boolean(tile.matched);
                const isFlipped = isMatched || gameState.memoryFlipped.includes(idx);
                let cls = "memory-tile";
                if (isMatched) cls += " matched";
                else if (isFlipped) cls += " flipped";

                const wordStyle =
                  isFlipped && tile.type === "word"
                    ? ` style="font-family:'Inter','Nunito',sans-serif; font-weight:900; font-size:1.05em; letter-spacing:0.01em;"`
                    : "";

                return `
                  <button type="button" class="${cls}"${wordStyle} onclick="flipMemoryTile(${idx})" ${isMatched ? "disabled" : ""}>
                    ${isFlipped ? esc(tile.text) : "⚽ ?"}
                  </button>
                `;
              })
              .join("")}
          </div>
        </div>
      `;
      return;
    }

    // Abschlussbildschirm für alle Runden-Spiele
    if (gameState.step >= gameState.rounds.length) {
      gameState.completed = true;
      if (typeof window.setTrainingFocusMode === "function") window.setTrainingFocusMode(false);
      const total = gameState.rounds.length;
      const bonusXP = 20;
      container.innerHTML = `
        <div class="game-stage-box" style="text-align:center; padding:34px 20px;">
          <div style="font-size:52px; margin-bottom:10px;">🏆⚽</div>
          <h2 style="margin:0 0 8px; font-size:24px;">${esc(g.title)} beendet!</h2>
          <p style="color:var(--text-muted); font-size:16px; margin:0 0 20px;">
            <strong>${gameState.score} von ${total}</strong> richtig · <strong>+${gameState.score * 10 + bonusXP} XP</strong> gesammelt!
          </p>
          <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
            <button type="button" class="duo-btn btn-green" onclick="startMiniGame('${g.id}')">Noch eine Runde ↻</button>
            <button type="button" class="duo-btn btn-outline" onclick="exitMiniGame()">Zurück zu den Übungen</button>
          </div>
          ${window.renderTrainingProgress ? window.renderTrainingProgress(gameState, {
            total,
            score: gameState.score,
            reviewAction: "openMiniGameReview",
            currentAction: "returnFromMiniGameReview",
            returnAction: "returnFromMiniGameReview",
            exitAction: "exitMiniGame"
          }) : ""}
        </div>
      `;
      gameState.resultsHtml = container.innerHTML;
      return;
    }

    const q = gameState.rounds[gameState.step];
    const safeSpeak = q.speakWord ? esc(q.speakWord) : "";

    container.innerHTML = `
      <div class="game-stage-box" data-accent="${g.id}" style="--trainer-accent: var(--tr-accent);">
        ${window.renderTrainingProgress ? window.renderTrainingProgress(gameState, {
          total: gameState.rounds.length,
          score: gameState.score,
          reviewAction: "openMiniGameReview",
          currentAction: "returnFromMiniGameReview",
          returnAction: "returnFromMiniGameReview",
          exitAction: "exitMiniGame"
        }) : ""}
        <div class="training-module-title">
          ${esc(g.title === q.topic ? g.title : [g.title, q.topic].filter(Boolean).join(" · "))}
        </div>
        <div class="game-prompt">
          ${formatGamePromptHtml(q)}
        </div>

        <div class="game-options-grid">
          ${q.options
            .map((opt, idx) => {
              let cls = "game-option-btn";
              if (gameState.answered) {
                if (opt === q.answer) cls += " correct";
                else if (gameState.chosen === opt) cls += " wrong";
              }
              return `
                <button type="button" class="${cls}${gameState.answered ? " is-answered" : ""}" onclick="answerMiniGameOption(${idx})"
                  ${gameState.answered ? `aria-label="${esc(opt)} – Weiter oder Antwort tippen"` : ""}>
                  ${esc(opt)}
                </button>
              `;
            })
            .join("")}
        </div>

        ${
          gameState.answered
            ? `<div class="exercise-feedback ${gameState.chosen === q.answer ? "ok" : "err"}" style="margin-top:16px;">
                 ${
                   gameState.chosen === q.answer
                     ? `⚽ <strong>Richtig! (+10 XP)</strong>`
                     : `❌ <strong>Fast richtig!</strong> Richtige Antwort: <strong>${esc(q.answer)}</strong>`
                 }
                 ${q.explanation ? `<br><small>${esc(q.explanation)}</small>` : ""}
               </div>
               <span class="training-advance-hint">Weiter oder Antwort tippen</span>
               <div style="display:flex; justify-content:flex-end; margin-top:14px;">
                 <button type="button" class="duo-btn btn-blue" onclick="nextMiniGameStep()">Weiter ▶</button>
               </div>`
            : ""
        }
      </div>
    `;
    window.centerTrainingProgressSegment?.();
    if (safeSpeak) {
      const prompt = container.querySelector(".game-prompt");
      prompt?.insertAdjacentHTML("afterend", window.speakerButton ? window.speakerButton(q.speakWord) : "");
    }
  }

  window.answerMiniGameOption = function answerMiniGameOption(idx) {
    if (gameState.answered) {
      window.nextMiniGameStep();
      return;
    }
    const q = gameState.rounds[gameState.step];
    if (!q || q.options[idx] === undefined) return;

    const chosen = q.options[idx];
    gameState.chosen = chosen;
    gameState.answered = true;

    if (chosen === q.answer) {
      playSfx("correct");
      gameState.score += 1;
      const masteryMode = window.VocabMastery?.modes.find((mode) => mode.gameId === gameState.activeGame?.id);
      if (masteryMode && q.wordId) {
        window.VocabMastery.recordOutcome(q.wordId, masteryMode.id, true, gameState.roundToken);
        window.recordVocabMastery?.(window.VocabMastery.getTerm(q.wordId));
      }
      if (typeof window.awardXP === "function") window.awardXP(10);
    } else {
      playSfx("wrong");
      const masteryMode = window.VocabMastery?.modes.find((mode) => mode.gameId === gameState.activeGame?.id);
      if (masteryMode && q.wordId) window.VocabMastery.recordOutcome(q.wordId, masteryMode.id, false, gameState.roundToken);
      if (typeof window.recordWeakness === "function") {
        const title = gameState.activeGame?.title || "Lernspiel";
        const subId = q.subId || (title.toLocaleLowerCase("de-DE").includes("artikel")
          ? "vocab:artikel"
          : title.toLocaleLowerCase("de-DE").includes("unregelmäßige") || title.toLocaleLowerCase("de-DE").includes("tetris")
            ? "vocab:unregelm-verben"
            : title.toLocaleLowerCase("de-DE").includes("präposition")
              ? "vocab:verben-praep"
              : title === "Grammatik-Sprint"
                ? "minigame"
                : `vocab:${title.toLocaleLowerCase("de-DE").replace(/[^a-z0-9äöüß]+/g, "-").replace(/^-|-$/g, "")}`);
        const options = Array.isArray(q.options) ? q.options.map(String) : undefined;
        const expected = q.answer;
        const correct = options ? options.findIndex((option) => String(option) === String(expected)) : undefined;
        window.recordWeakness({
          topic: q.topic || title,
          subId,
          classLevel: q.classLevel || (subId.startsWith("vocab:") ? "vocab" : getTrainingClassLevel(subId)),
          source: q.source || "minigame",
          question: {
            id: q.id,
            type: q.type || (options && options.length ? "mc" : "gap"),
            topic: q.topic || title,
            prompt: q.prompt,
            options,
            correct: correct >= 0 ? correct : undefined,
            answer: expected,
            why: q.why || q.explanation || "",
            explanation: q.explanation || ""
          },
          answer: expected,
          userWrongAnswer: chosen,
          explanation: q.explanation || "",
          why: q.why || q.explanation || ""
        });
      }
    }
    window.recordTrainingSnapshot?.(gameState, {
      index: gameState.step,
      question: q,
      renderedOptions: q.options,
      selectedAnswer: chosen,
      correctAnswer: q.answer,
      status: chosen === q.answer ? "correct" : "wrong",
      feedback: q.explanation || "",
      rule: q.explanation || q.why || "",
      hint: q.hint || ""
    });
    gameState.frontierIndex = gameState.step;
    if (!renderActiveStageInPlace()) window.renderTrainingView();
  };

  window.nextMiniGameStep = function nextMiniGameStep() {
    if (!gameState.answered || window.getTrainingAdvanceDelay?.(gameState)) return;
    window.stopGermanSpeech?.();
    if (window.markTrainingAdvanced) window.markTrainingAdvanced(gameState);
    gameState.step += 1;
    gameState.frontierIndex = gameState.step;
    gameState.answered = false;
    gameState.chosen = null;

    if (gameState.step >= gameState.rounds.length) {
      playSfx("complete");
      if (gameState.roundToken) window.VocabMastery?.commitRound(gameState.roundToken);
      const vocabularyGameIds = ["artikel-blitz", "wortarten-jaeger", "vokabel-duell", "lueckentext-meister", "wahr-oder-falsch", "wort-memory"];
      if (typeof window.recordCompletedRound === "function") {
        window.recordCompletedRound({
          total: gameState.rounds.length,
          wrong: gameState.rounds.length - gameState.score,
          grammar: !vocabularyGameIds.includes(gameState.activeGame?.id),
          perfectEligible: true
        });
      }
      if (typeof window.awardXP === "function") window.awardXP(20, true);
      if (!gameState.activityLogged) {
        gameState.activityLogged = true;
        window.ActivityTracker?.logCompletedActivity({
          type: "minigame",
          title: gameState.activeGame?.title || "Minispiel",
          startedAt: gameState.startedAt,
          endedAt: new Date(),
          xpEarned: gameState.score * 10 + 20,
          correct: gameState.score,
          total: gameState.rounds.length,
          mistakes: Math.max(0, gameState.rounds.length - gameState.score),
          roundToken: gameState.roundToken
        });
      }
    }

    if (window.consumePendingCloudFullRender?.()) {
      window.resetAppScrollTop?.();
      return;
    }
    if (!renderActiveStageInPlace()) window.renderTrainingView();
    window.resetAppScrollTop?.();
  };

  window.openMiniGameReview = function openMiniGameReview(index) {
    const max = gameState.answersHistory.length - 1;
    if (!Number.isInteger(index) || index < 0 || index > max) return window.returnFromMiniGameReview();
    window.stopGermanSpeech?.();
    gameState.reviewIndex = index;
    const entry = gameState.answersHistory[index];
    const container = document.getElementById("training-active-stage") || document.getElementById("main-view");
    if (!container) return;
    container.innerHTML = `<div class="game-stage-box" data-accent="${gameState.activeGame?.id || "grammatik-sprint"}" style="--trainer-accent: var(--tr-accent);">
      ${window.renderTrainingProgress?.(gameState, {
        total: gameState.rounds.length,
        score: gameState.score,
        reviewAction: "openMiniGameReview",
        currentAction: "returnFromMiniGameReview",
        returnAction: "returnFromMiniGameReview",
        exitAction: "exitMiniGame"
      }) || ""}
      <section class="training-review-card">
        <span class="training-review-verdict is-${entry.status}">${entry.status === "correct" ? "Richtig" : "Falsch"}</span>
        <h2>${formatGamePromptHtml(entry.question)}</h2>
        <div class="game-options-grid">${entry.renderedOptions.map((option) => `<button type="button" class="game-option-btn ${String(option) === String(entry.correctAnswer) ? "correct" : String(option) === String(entry.selectedAnswer) ? "wrong" : ""}" data-no-advance>${esc(option)}</button>`).join("")}</div>
        <dl class="training-answer-summary"><div><dt>Deine Antwort</dt><dd>${esc(entry.selectedAnswer)}</dd></div><div><dt>Richtige Antwort</dt><dd>${esc(entry.correctAnswer)}</dd></div></dl>
        <p class="training-review-rule">${esc(entry.feedback)}</p>
        ${window.speakerButton?.(entry.question?.speakWord || entry.question?.prompt || "") || ""}
      </section>
    </div>`;
    window.resetAppScrollTop?.();
  };

  window.returnFromMiniGameReview = function returnFromMiniGameReview() {
    gameState.reviewIndex = null;
    if (gameState.completed) {
      const container = document.getElementById("training-active-stage") || document.getElementById("main-view");
      if (container && gameState.resultsHtml) container.innerHTML = gameState.resultsHtml;
    } else {
      window.renderTrainingView();
    }
    window.resetAppScrollTop?.();
  };

  window.flipMemoryTile = function flipMemoryTile(idx) {
    if (gameState.memoryBusy) return;
    if (gameState.memoryFlipped.includes(idx)) return;
    const tile = gameState.memoryTiles[idx];
    if (!tile || tile.matched) return;

    gameState.memoryFlipped.push(idx);
    renderActiveStageInPlace();

    if (gameState.memoryFlipped.length === 2) {
      const [i1, i2] = gameState.memoryFlipped;
      const t1 = gameState.memoryTiles[i1];
      const t2 = gameState.memoryTiles[i2];

      if (t1.pairId === t2.pairId) {
        playSfx("correct");
        t1.matched = true;
        t2.matched = true;
        gameState.memoryFlipped = [];
        gameState.memoryMatchedCount += 1;
        window.VocabMastery?.recordOutcome(t1.wordId, "wm", true, gameState.roundToken);
        window.recordVocabMastery?.(window.VocabMastery?.getTerm(t1.wordId));
        if (typeof window.awardXP === "function") window.awardXP(10);

        if (gameState.memoryMatchedCount >= gameState.memoryPairCount) {
          if (typeof window.recordCompletedRound === "function") {
            window.recordCompletedRound({
              total: gameState.memoryPairCount,
              wrong: 0,
              grammar: false,
              perfectEligible: false
            });
          }
          if (typeof window.awardXP === "function") window.awardXP(0, true);
          if (!gameState.activityLogged) {
            gameState.activityLogged = true;
            window.ActivityTracker?.logCompletedActivity({
              type: "minigame",
              title: gameState.activeGame?.title || "Wort-Memory",
              startedAt: gameState.startedAt,
              endedAt: new Date(),
              xpEarned: gameState.memoryPairCount * 10,
              correct: gameState.memoryPairCount,
              total: gameState.memoryPairCount,
              mistakes: 0,
              roundToken: gameState.roundToken
            });
          }
          memoryMatchTimer = setTimeout(() => playSfx("complete"), 250);
        }
        renderActiveStageInPlace();
      } else {
        playSfx("wrong");
        window.VocabMastery?.recordOutcome(t1.wordId, "wm", false, gameState.roundToken);
        window.VocabMastery?.recordOutcome(t2.wordId, "wm", false, gameState.roundToken);
        gameState.memoryBusy = true;
        memoryMismatchTimer = setTimeout(() => {
          gameState.memoryFlipped = [];
          gameState.memoryBusy = false;
          memoryMismatchTimer = null;
          renderActiveStageInPlace();
        }, 850);
      }
    }
  };

  window.addEventListener("keydown", (event) => {
    if (!gameState.activeGame || gameState.activeGame.id === "wort-memory") return;
    const active = document.activeElement;
    if (active?.closest("input, textarea, select, [data-no-advance], .training-audio-button, .training-exit-button")) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      const base = gameState.reviewIndex ?? gameState.answersHistory.length - 1;
      window.openMiniGameReview(Math.max(0, Math.min(gameState.answersHistory.length - 1,
        base + (event.key === "ArrowRight" ? 1 : -1))));
      return;
    }
    if ((event.key === "Enter" || event.code === "Space") && gameState.answered) {
      if (active?.matches("button") && !active.matches(".game-option-btn")) return;
      event.preventDefault();
      window.nextMiniGameStep();
    }
  });

  document.addEventListener("click", (event) => {
    if (!gameState.answered || gameState.reviewIndex !== null) return;
    if (event.target.closest(".game-stage-box") && window.canAdvanceFromInteraction?.(event)) {
      window.nextMiniGameStep();
    }
  });

  window.TrainingArenaPrompt3 = Object.freeze({
    getActiveTrack: getActiveTrainingTrack,
    getTrackFromId: getTrainingTrackFromId,
    getClassLevelFromId: getTrainingClassLevel,
    getModulesForTrack: getTrainingModulesForTrack,
    getCurriculumPool: getCurriculumMcPool,
    getModuleArt: getGrammarModuleArt,
    isSubtopicPlanned: isTrainingSubtopicPlanned
  });
})();

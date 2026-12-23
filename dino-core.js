(function (root, factory) {
  const api = factory();
  if (root) root.DinoCore = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const DAY_MS = 86400000;
  const LEAGUES = [
    { tier: 0, name: "Kreisliga", xp: 0, trophy: null },
    { tier: 1, name: "Bezirksliga", xp: 25000, trophy: "der Kreispokal" },
    { tier: 2, name: "Landesliga", xp: 65000, trophy: "der Bezirkspokal" },
    { tier: 3, name: "Oberliga", xp: 135000, trophy: "der Landespokal" },
    { tier: 4, name: "Regionalliga", xp: 250000, trophy: "der Regionalpokal" },
    { tier: 5, name: "2. Bundesliga", xp: 415000, trophy: "die Aufstiegs-Trophäe" },
    { tier: 6, name: "1. Bundesliga", xp: 665000, trophy: "die Meisterschale" },
    { tier: 7, name: "Champions League", xp: 1000000, trophy: "die Champions-Trophäe" }
  ];
  const ACHIEVEMENT_TROPHIES = [
    { id: "vocab_10", category: "Wortschatz", title: "der Wort-Starter", rarity: "bronze", bonusXP: 40, metric: "vocab", target: 10, conditionText: "10 Wörter gelernt", congratsMessage: "Stark, Daniel! Du hast deine ersten 10 Wörter gelernt!" },
    { id: "vocab_50", category: "Wortschatz", title: "der Wort-Sammler", rarity: "bronze", bonusXP: 80, metric: "vocab", target: 50, conditionText: "50 Wörter gelernt", congratsMessage: "Klasse, Daniel! Schon 50 Wörter sitzen richtig gut!" },
    { id: "vocab_100", category: "Wortschatz", title: "der Vokabel-Kapitän", rarity: "silver", bonusXP: 120, metric: "vocab", target: 100, conditionText: "100 Wörter gelernt", congratsMessage: "Mega, Daniel! Du hast die 100-Wörter-Marke geknackt!" },
    { id: "vocab_250", category: "Wortschatz", title: "der Sprach-Torjäger", rarity: "gold", bonusXP: 200, metric: "vocab", target: 250, conditionText: "250 Wörter gelernt", congratsMessage: "Stark gespielt, Daniel! 250 Wörter im aktiven Wortschatz!" },
    { id: "vocab_500", category: "Wortschatz", title: "das Wort-Genie", rarity: "platinum", bonusXP: 750, metric: "vocab", target: 500, conditionText: "500 Wörter gelernt", congratsMessage: "Unfassbar, Daniel! 500 Wörter gemeistert — absolutes Top-Niveau!" },

    { id: "subtopic_1", category: "Lernpfad", title: "der erste Pass", rarity: "bronze", bonusXP: 30, metric: "subtopics", target: 1, conditionText: "1 Unterthema gemeistert", congratsMessage: "Sauber gespielt, Daniel! Dein erstes Unterthema ist gemeistert!" },
    { id: "subtopic_5", category: "Lernpfad", title: "der Spielmacher", rarity: "bronze", bonusXP: 70, metric: "subtopics", target: 5, conditionText: "5 Unterthemen gemeistert", congratsMessage: "Stark, Daniel! Fünf Unterthemen sicher im Griff!" },
    { id: "module_1", category: "Lernpfad", title: "der Etappen-Sieger", rarity: "silver", bonusXP: 100, metric: "modules", target: 1, conditionText: "1 Etappe komplett", congratsMessage: "Klasse, Daniel! Du hast deine erste Etappe gewonnen!" },
    { id: "module_5", category: "Lernpfad", title: "der Taktik-Profi", rarity: "gold", bonusXP: 200, metric: "modules", target: 5, conditionText: "5 Etappen komplett", congratsMessage: "Taktisch stark, Daniel! Fünf Etappen sind komplett!" },
    { id: "module_10", category: "Lernpfad", title: "der Saison-Star", rarity: "gold", bonusXP: 750, metric: "modules", target: 10, conditionText: "10 Etappen komplett", congratsMessage: "Saisonleistung, Daniel! Schon zehn Etappen komplett gemeistert!" },
    { id: "class_complete", category: "Lernpfad", title: "der Klassen-Champion", rarity: "platinum", bonusXP: 1250, metric: "classComplete", target: 1, conditionText: "Alle Etappen einer Klasse komplett", congratsMessage: "Meisterlich, Daniel! Eine ganze Klasse vollständig abgeschlossen!" },
    { id: "chest_1", category: "Lernpfad", title: "der Bonus-Finder", rarity: "bronze", bonusXP: 30, metric: "chests", target: 1, conditionText: "1 Etappen-Bonus geöffnet", congratsMessage: "Gut entdeckt, Daniel! Dein erster Etappen-Bonus gehört dir!" },
    { id: "chest_5", category: "Lernpfad", title: "der Schatzjäger", rarity: "silver", bonusXP: 80, metric: "chests", target: 5, conditionText: "5 Etappen-Boni geöffnet", congratsMessage: "Volle Schatzkiste, Daniel! Fünf Etappen-Boni gefunden!" },

    { id: "round_1", category: "Training", title: "das Debüt", rarity: "bronze", bonusXP: 30, metric: "roundsCompleted", target: 1, conditionText: "1 Trainingsrunde abgeschlossen", congratsMessage: "Starker Auftakt, Daniel! Deine erste Trainingsrunde ist geschafft!" },
    { id: "round_10", category: "Training", title: "der Stammspieler", rarity: "bronze", bonusXP: 70, metric: "roundsCompleted", target: 10, conditionText: "10 Runden abgeschlossen", congratsMessage: "Top Einsatz, Daniel! Zehn Trainingsrunden stehen auf deinem Konto!" },
    { id: "round_50", category: "Training", title: "der Leistungsträger", rarity: "silver", bonusXP: 150, metric: "roundsCompleted", target: 50, conditionText: "50 Runden abgeschlossen", congratsMessage: "Beeindruckend, Daniel! Fünfzig Runden mit voller Leistung!" },
    { id: "round_100", category: "Training", title: "der Klub 100", rarity: "gold", bonusXP: 625, metric: "roundsCompleted", target: 100, conditionText: "100 Runden abgeschlossen", congratsMessage: "Willkommen im Klub 100, Daniel! Eine echte Trainerleistung!" },
    { id: "perfect_1", category: "Training", title: "die weiße Weste", rarity: "bronze", bonusXP: 40, metric: "perfectRounds", target: 1, conditionText: "1 fehlerfreie Runde", congratsMessage: "Weiße Weste, Daniel! Deine erste Runde ohne einen Fehler!" },
    { id: "perfect_10", category: "Training", title: "der Präzisionsschütze", rarity: "silver", bonusXP: 120, metric: "perfectRounds", target: 10, conditionText: "10 fehlerfreie Runden", congratsMessage: "Treffsicher, Daniel! Schon zehn Runden ohne Fehler!" },
    { id: "grammatik_10", category: "Training", title: "der Grammatik-Künstler", rarity: "silver", bonusXP: 80, metric: "grammatikRounds", target: 10, conditionText: "10 Grammatik-Runden abgeschlossen", congratsMessage: "Grammatik-Kunst, Daniel! Zehn starke Runden sind geschafft!" },

    { id: "streak_3", category: "Streak", title: "der Frühstarter", rarity: "bronze", bonusXP: 40, metric: "streak", target: 3, conditionText: "3 Tage Serie", congratsMessage: "Frühstart gelungen, Daniel! Drei Tage am Stück gelernt!" },
    { id: "streak_7", category: "Streak", title: "die Wochen-Serie", rarity: "silver", bonusXP: 100, metric: "streak", target: 7, conditionText: "7 Tage Serie", congratsMessage: "Eine Woche Serie, Daniel! Das ist echte Disziplin!" },
    { id: "streak_14", category: "Streak", title: "die Ausdauer-Medaille", rarity: "silver", bonusXP: 160, metric: "streak", target: 14, conditionText: "14 Tage Serie", congratsMessage: "Ausdauer pur, Daniel! Vierzehn Tage in starker Serie!" },
    { id: "streak_30", category: "Streak", title: "der Monats-Champion", rarity: "gold", bonusXP: 750, metric: "streak", target: 30, conditionText: "30 Tage Serie", congratsMessage: "Monats-Champion, Daniel! Dreißig Tage starke Lernserie!" },
    { id: "streak_60", category: "Streak", title: "der Dauerbrenner", rarity: "gold", bonusXP: 1100, metric: "streak", target: 60, conditionText: "60 Tage Serie", congratsMessage: "Dauerbrenner, Daniel! Sechzig Tage bleiben dran — Weltklasse!" },
    { id: "streak_100", category: "Streak", title: "die Serien-Legende", rarity: "platinum", bonusXP: 1750, metric: "streak", target: 100, conditionText: "100 Tage Serie", congratsMessage: "Legenden-Status, Daniel! Hundert Tage Lernserie sind unfassbar!" },
    { id: "daily_goal_1", category: "Streak", title: "das erste Tagesziel", rarity: "bronze", bonusXP: 30, metric: "dailyGoals", target: 1, conditionText: "1 Tagesmission erfüllt", congratsMessage: "Tagesziel getroffen, Daniel! Der erste Matchpunkt ist sicher!" },
    { id: "daily_goal_7", category: "Streak", title: "der Tagesziel-Profi", rarity: "silver", bonusXP: 120, metric: "dailyGoals", target: 7, conditionText: "7 Tagesmissionen erfüllt", congratsMessage: "Tagesziel-Profi, Daniel! Sieben Missionen erfolgreich abgeschlossen!" },

    { id: "error_fix_1", category: "Fehler", title: "die erste Parade", rarity: "bronze", bonusXP: 30, metric: "errorsFixed", target: 1, conditionText: "1 Fehler behoben", congratsMessage: "Starke Parade, Daniel! Dein erster Fehler ist sicher behoben!" },
    { id: "error_fix_10", category: "Fehler", title: "der Fehlerjäger", rarity: "bronze", bonusXP: 70, metric: "errorsFixed", target: 10, conditionText: "10 Fehler behoben", congratsMessage: "Gute Jagd, Daniel! Zehn Fehler sind aus dem Spiel!" },
    { id: "error_fix_50", category: "Fehler", title: "der Abwehrchef", rarity: "silver", bonusXP: 160, metric: "errorsFixed", target: 50, conditionText: "50 Fehler behoben", congratsMessage: "Abwehrchef, Daniel! Fünfzig Fehler sicher geklärt!" },
    { id: "error_fix_100", category: "Fehler", title: "die Mauer", rarity: "gold", bonusXP: 700, metric: "errorsFixed", target: 100, conditionText: "100 Fehler behoben", congratsMessage: "Die Mauer steht, Daniel! Hundert Fehler behoben!" },
    { id: "rescue_3", category: "Fehler", title: "der Retter", rarity: "silver", bonusXP: 70, metric: "rescueCompleted", target: 3, conditionText: "3× 3-Minuten-Rettung abgeschlossen", congratsMessage: "Rettung gelungen, Daniel! Drei starke Kurz-Einsätze!" },

    { id: "theorie_1", category: "Extra", title: "der Taktik-Blick", rarity: "bronze", bonusXP: 30, metric: "theory", target: 1, conditionText: "1 Theorie-Einheit gelesen", congratsMessage: "Guter Taktik-Blick, Daniel! Deine erste Theorie-Einheit ist gelesen!" },
    { id: "theorie_10", category: "Extra", title: "der Regelkenner", rarity: "silver", bonusXP: 90, metric: "theory", target: 10, conditionText: "10 verschiedene Theorie-Einheiten gelesen", congratsMessage: "Regelkenner, Daniel! Zehn verschiedene Einheiten im Blick!" },
    { id: "ki_1", category: "Extra", title: "der Team-Talk", rarity: "bronze", bonusXP: 30, metric: "kiQuestions", target: 1, conditionText: "1 Frage an den KI-Coach", congratsMessage: "Team-Talk läuft, Daniel! Deine erste Frage an den Coach!" },
    { id: "ki_10", category: "Extra", title: "der Co-Trainer", rarity: "silver", bonusXP: 80, metric: "kiQuestions", target: 10, conditionText: "10 Fragen an den KI-Coach", congratsMessage: "Co-Trainer-Niveau, Daniel! Zehn clevere Fragen gestellt!" },
    { id: "dict_10", category: "Extra", title: "der Nachschlage-Profi", rarity: "bronze", bonusXP: 40, metric: "dictLookups", target: 10, conditionText: "10 Wörter im Wörterbuch nachgeschlagen", congratsMessage: "Nachschlage-Profi, Daniel! Zehn Wörter selbstständig geklärt!" }
  ];
  const SKILL_COSTS = [60, 100, 150, 220, 310, 420, 550, 700, 880];
  const STADIUMS = [
    { id: "bolzplatz", name: "Bolzplatz", price: 0, article: "das Stadion" },
    { id: "vereinsplatz", name: "Vereinsplatz", price: 250, article: "das Stadion" },
    { id: "stadtstadion", name: "Stadtstadion", price: 600, article: "das Stadion" },
    { id: "bundesliga-arena", name: "Bundesliga-Arena", price: 1000, article: "das Stadion" },
    { id: "meister-arena", name: "Meister-Arena", price: 1500, article: "das Stadion" }
  ];
  const CATALOG = {
    kits: [
      { id: "home-8", name: "Home 8", label: "das Trikot", price: 0, rarity: "Start", colors: { primary: "#F27E24", secondary: "#311E8A", trim: "#FFFFFF", accent: "#311E8A" } },
      { id: "away", name: "Auswärts", label: "das Trikot", price: 150, rarity: "Bronze", colors: { primary: "#FFFFFF", secondary: "#311E8A", trim: "#F27E24", accent: "#F27E24" } },
      { id: "night", name: "Nachtschwarz", label: "das Trikot", price: 220, rarity: "Silber", colors: { primary: "#111827", secondary: "#38BDF8", trim: "#F8FAFC", accent: "#38BDF8" } },
      { id: "green", name: "Grün-Weiß", label: "das Trikot", price: 280, rarity: "Silber", colors: { primary: "#22C55E", secondary: "#064E3B", trim: "#FFFFFF", accent: "#064E3B" } },
      { id: "champion", name: "Champion", label: "das Trikot", price: 400, rarity: "Gold", colors: { primary: "#FACC15", secondary: "#7C3AED", trim: "#FFFFFF", accent: "#7C3AED" } },
      { id: "legend", name: "Legende", label: "das Trikot", price: 650, rarity: "Selten", colors: { primary: "#DB2777", secondary: "#1E1B4B", trim: "#FDE68A", accent: "#FDE68A" } }
    ],
    balls: [
      { id: "classic", name: "Classic", label: "der Fußball", price: 0, image: "assets/ball-classic.png" },
      { id: "street-flash", name: "Street Flash", label: "der Fußball", price: 70, color: "#22D3EE" },
      { id: "neon", name: "Neon", label: "der Fußball", price: 240, color: "#C084FC" },
      { id: "gold", name: "Gold", label: "der Fußball", price: 900, freeAtStreak: 7, color: "#FACC15" },
      { id: "feuerball", name: "Feuerball", label: "der Fußball", price: 1100, color: "#F97316" }
    ],
    accessories: [
      { id: "cap", name: "Kappe", label: "die Kappe", price: 60 },
      { id: "sunglasses", name: "Sonnenbrille", label: "die Sonnenbrille", price: 180 },
      { id: "boots", name: "Stollenschuhe (Pl.)", label: "die Stollenschuhe (Pl.)", price: 320 },
      { id: "captain", name: "Kapitänsbinde", label: "die Kapitänsbinde", price: 450, freeAtMastered: 10 },
      { id: "crown", name: "Krone", label: "die Krone", price: null, freeAtStreak: 14 }
    ],
    stadiums: STADIUMS
  };

  function isRecord(value) {
    return value !== null && typeof value === "object" && !Array.isArray(value);
  }

  function numberOr(value, fallback) {
    return Number.isFinite(Number(value)) ? Number(value) : fallback;
  }

  function clampInteger(value, min, max, fallback) {
    const numeric = Math.round(numberOr(value, fallback));
    return Math.min(max, Math.max(min, numeric));
  }

  function localDate(date) {
    const value = date instanceof Date ? date : new Date(date == null ? Date.now() : date);
    return `${value.getFullYear()}-${String(value.getMonth() + 1).padStart(2, "0")}-${String(value.getDate()).padStart(2, "0")}`;
  }

  function parseLocalDateParts(value) {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value || ""));
    return match ? [Number(match[1]), Number(match[2]), Number(match[3])] : null;
  }

  function diffDays(from, to) {
    const a = parseLocalDateParts(from);
    const b = parseLocalDateParts(to);
    if (!a || !b) return Number.NaN;
    return Math.round((Date.UTC(b[0], b[1] - 1, b[2]) - Date.UTC(a[0], a[1] - 1, a[2])) / DAY_MS);
  }

  function shiftLocalDate(value, amount) {
    const parts = parseLocalDateParts(value);
    if (!parts) return value;
    const date = new Date(parts[0], parts[1] - 1, parts[2], 12);
    date.setDate(date.getDate() + amount);
    return localDate(date);
  }

  function currentLeagueTier(totalXP) {
    const xp = Math.max(0, numberOr(totalXP, 0));
    return LEAGUES.reduce((tier, league) => xp >= league.xp ? league.tier : tier, 0);
  }

  function championStars(totalXP) {
    const xp = Math.max(0, numberOr(totalXP, 0));
    return xp < 1000000 ? 0 : Math.floor((xp - 1000000) / 100000);
  }

  function availableXP(totalXP, spentXP) {
    return Math.max(0, numberOr(totalXP, 0) - numberOr(spentXP, 0));
  }

  function defaultDino() {
    return {
      spentXP: 0,
      equipped: { kit: "home-8", ball: "classic", accessory: "none", stadium: "bolzplatz" },
      unlocked: { kits: ["home-8"], balls: ["classic"], accessories: [], stadiums: ["bolzplatz"], trophies: [] },
      skills: { technik: 1, schuss: 1, ausdauer: 1 },
      bonusPenalties: 0,
      claimedLeagueTier: 0,
      claimedTrophyBonuses: [],
      achievementsMigrated: true,
      stats: {
        roundsCompleted: 0,
        grammatikRounds: 0,
        perfectRounds: 0,
        errorsFixed: 0,
        rescueCompleted: 0,
        kiQuestions: 0,
        dictLookups: 0,
        learnedWordIds: [],
        dictLookupIds: [],
        openedTheoryIds: [],
        dailyGoalDates: []
      },
      unseenRewards: [],
      seenAffordableIds: [],
      streakFreeze: { count: 0, lastConsumedDate: null },
      lastGreetingDate: null,
      records: { jugglingBest: 0, penaltyGoals: 0 },
      updatedAt: 0
    };
  }

  function unique(values) {
    return [...new Set((Array.isArray(values) ? values : []).filter((item) => typeof item === "string" && item))];
  }

  function migrateDino(totalXP, raw, metrics = {}) {
    const base = defaultDino();
    const source = isRecord(raw) ? raw : {};
    const oldProfile = isRecord(raw) && source.achievementsMigrated !== true;
    const dino = {
      ...base,
      ...source,
      equipped: { ...base.equipped, ...(isRecord(source.equipped) ? source.equipped : {}) },
      unlocked: { ...base.unlocked, ...(isRecord(source.unlocked) ? source.unlocked : {}) },
      skills: { ...base.skills, ...(isRecord(source.skills) ? source.skills : {}) },
      streakFreeze: { ...base.streakFreeze, ...(isRecord(source.streakFreeze) ? source.streakFreeze : {}) },
      records: { ...base.records, ...(isRecord(source.records) ? source.records : {}) },
      stats: { ...base.stats, ...(isRecord(source.stats) ? source.stats : {}) }
    };
    dino.spentXP = Math.max(0, Math.round(numberOr(dino.spentXP, 0)));
    dino.unlocked.kits = unique([...base.unlocked.kits, ...unique(dino.unlocked.kits)]);
    dino.unlocked.balls = unique([...base.unlocked.balls, ...unique(dino.unlocked.balls)]);
    dino.unlocked.stadiums = unique([...base.unlocked.stadiums, ...unique(dino.unlocked.stadiums)]);
    dino.unlocked.accessories = unique(dino.unlocked.accessories);
    dino.unlocked.trophies = unique(dino.unlocked.trophies);
    dino.claimedTrophyBonuses = unique(dino.claimedTrophyBonuses);
    Object.entries(base.stats).forEach(([key, value]) => {
      dino.stats[key] = Array.isArray(value)
        ? unique(dino.stats[key])
        : Math.max(0, Math.round(numberOr(dino.stats[key], 0)));
    });
    dino.seenAffordableIds = unique(dino.seenAffordableIds);
    dino.unseenRewards = unique(dino.unseenRewards);
    dino.skills.technik = clampInteger(dino.skills.technik, 1, 10, 1);
    dino.skills.schuss = clampInteger(dino.skills.schuss, 1, 10, 1);
    dino.skills.ausdauer = clampInteger(dino.skills.ausdauer, 1, 10, 1);
    dino.bonusPenalties = Math.max(0, Math.round(numberOr(dino.bonusPenalties, 0)));
    dino.records.jugglingBest = Math.max(0, Math.round(numberOr(dino.records.jugglingBest, 0)));
    dino.records.penaltyGoals = Math.max(0, Math.round(numberOr(dino.records.penaltyGoals, 0)));
    dino.streakFreeze.count = clampInteger(dino.streakFreeze.count, 0, 1, 0);
    dino.streakFreeze.lastConsumedDate = parseLocalDateParts(dino.streakFreeze.lastConsumedDate) ? dino.streakFreeze.lastConsumedDate : null;
    dino.lastGreetingDate = parseLocalDateParts(dino.lastGreetingDate) ? dino.lastGreetingDate : null;
    dino.updatedAt = Math.max(0, numberOr(dino.updatedAt, 0));

    const migratedLegacy = !isRecord(raw) || source.claimedLeagueTier === undefined;
    const tier = currentLeagueTier(totalXP);
    for (let index = 1; index <= tier; index += 1) {
      const trophy = LEAGUES[index].trophy;
      if (trophy && !dino.unlocked.trophies.includes(trophy)) dino.unlocked.trophies.push(trophy);
    }
    if (migratedLegacy || dino.claimedLeagueTier < tier) {
      dino.claimedLeagueTier = tier;
      if (!isRecord(raw) || source.claimedLeagueTier === undefined) dino.updatedAt = 0;
    }
    dino.claimedLeagueTier = Math.max(clampInteger(dino.claimedLeagueTier, 0, 7, tier), tier);
    if (oldProfile) {
      ACHIEVEMENT_TROPHIES.forEach((trophy) => {
        if (numberOr(metrics[trophy.metric], 0) >= trophy.target) {
          dino.unlocked.trophies = unique([...dino.unlocked.trophies, trophy.id]);
          dino.claimedTrophyBonuses = unique([...dino.claimedTrophyBonuses, trophy.id]);
        }
      });
      dino.achievementsMigrated = true;
      dino.updatedAt = 0;
    } else {
      dino.achievementsMigrated = Boolean(source.achievementsMigrated) || !isRecord(raw);
    }
    for (const group of ["kit", "ball", "stadium"]) {
      const collection = group === "kit" ? dino.unlocked.kits : group === "ball" ? dino.unlocked.balls : dino.unlocked.stadiums;
      if (!collection.includes(dino.equipped[group])) dino.equipped[group] = base.equipped[group];
    }
    if (dino.equipped.accessory !== "none" && !dino.unlocked.accessories.includes(dino.equipped.accessory)) {
      dino.equipped.accessory = "none";
    }
    return dino;
  }

  function ovr(dino) {
    const normalized = migrateDino(0, dino);
    const maxStadiumIndex = STADIUMS.reduce((best, stadium, index) =>
      normalized.unlocked.stadiums.includes(stadium.id) ? index : best, 0);
    const skillValue = normalized.skills.technik + normalized.skills.schuss + normalized.skills.ausdauer - 3;
    return Math.min(99, Math.max(60, 60 + Math.round((skillValue / 27) * 31 + (maxStadiumIndex / 4) * 8)));
  }

  function rarityForOvr(value) {
    if (value >= 95) return "Legende";
    if (value >= 85) return "Hero";
    if (value >= 75) return "Gold";
    if (value >= 65) return "Silber";
    return "Bronze";
  }

  function nextOvrTarget(value) {
    const rating = ovr(value);
    const targets = [65, 75, 85, 95, 100];
    return targets.find((target) => target > rating) || 99;
  }

  function calculateStreak(input, options) {
    const source = isRecord(input) ? input : {};
    const opts = isRecord(options) ? options : {};
    const today = parseLocalDateParts(opts.today) ? opts.today : localDate();
    const yesterday = shiftLocalDate(today, -1);
    const freeze = { count: 0, lastConsumedDate: null, ...(isRecord(source.streakFreeze) ? source.streakFreeze : {}) };
    freeze.count = clampInteger(freeze.count, 0, 1, 0);
    let streak = Math.max(0, Math.round(numberOr(source.streak, 0)));
    const lastActiveDate = parseLocalDateParts(source.lastActiveDate) ? source.lastActiveDate : null;
    const beforeStreak = streak;
    let savedByFreeze = false;
    let freezeConsumed = false;
    const yesterdayCovered = freeze.lastConsumedDate === yesterday;

    if (lastActiveDate && lastActiveDate !== today && !yesterdayCovered) {
      const gap = diffDays(lastActiveDate, today);
      if (gap === 2 && streak > 0 && freeze.count > 0) {
        freeze.count -= 1;
        freeze.lastConsumedDate = yesterday;
        freezeConsumed = true;
        savedByFreeze = true;
      } else if (gap === 2) {
        streak = 0;
      } else if (gap >= 3) {
        streak = 0;
      }
    }

    let lessonRecorded = false;
    if (opts.lessonCompleted === true) {
      if (lastActiveDate !== today) {
        if (lastActiveDate === yesterday || freeze.lastConsumedDate === yesterday) {
          streak += 1;
        } else if (streak === 0 || !lastActiveDate) {
          streak = 1;
        }
        lessonRecorded = true;
      }
    }

    return {
      streak,
      streakFreeze: freeze,
      lastActiveDate: opts.lessonCompleted && lessonRecorded ? today : (source.lastActiveDate || null),
      todayXp: opts.lessonCompleted && lessonRecorded ? numberOr(source.todayXp, 0) : source.todayXp,
      savedByFreeze,
      freezeConsumed,
      streakChanged: streak !== beforeStreak,
      changed: streak !== beforeStreak || freeze.count !== source.streakFreeze?.count ||
        freeze.lastConsumedDate !== source.streakFreeze?.lastConsumedDate || lessonRecorded
    };
  }

  function mergeResetAware(local, remote) {
    const left = isRecord(local) ? local : {};
    const right = isRecord(remote) ? remote : {};
    const localReset = Math.max(0, numberOr(left.resetAt, 0));
    const remoteReset = Math.max(0, numberOr(right.resetAt, 0));
    if (remoteReset > localReset) return { ...right, resetAt: remoteReset };
    if (localReset > remoteReset) return { ...left, resetAt: localReset };

    const newerDino = numberOr(left.dino?.updatedAt, 0) >= numberOr(right.dino?.updatedAt, 0) ? left.dino : right.dino;
    const ld = migrateDino(left.xp, left.dino);
    const rd = migrateDino(right.xp, right.dino);
    const mergedDino = {
      ...defaultDino(),
      ...migrateDino(Math.max(numberOr(left.xp, 0), numberOr(right.xp, 0)), newerDino),
      spentXP: Math.max(ld.spentXP, rd.spentXP),
      claimedLeagueTier: Math.max(ld.claimedLeagueTier, rd.claimedLeagueTier),
      claimedTrophyBonuses: unique([...ld.claimedTrophyBonuses, ...rd.claimedTrophyBonuses]),
      achievementsMigrated: Boolean(ld.achievementsMigrated || rd.achievementsMigrated),
      stats: {
        roundsCompleted: Math.max(ld.stats.roundsCompleted, rd.stats.roundsCompleted),
        grammatikRounds: Math.max(ld.stats.grammatikRounds, rd.stats.grammatikRounds),
        perfectRounds: Math.max(ld.stats.perfectRounds, rd.stats.perfectRounds),
        errorsFixed: Math.max(ld.stats.errorsFixed, rd.stats.errorsFixed),
        rescueCompleted: Math.max(ld.stats.rescueCompleted, rd.stats.rescueCompleted),
        kiQuestions: Math.max(ld.stats.kiQuestions, rd.stats.kiQuestions),
        dictLookups: Math.max(ld.stats.dictLookups, rd.stats.dictLookups),
        learnedWordIds: unique([...ld.stats.learnedWordIds, ...rd.stats.learnedWordIds]),
        dictLookupIds: unique([...ld.stats.dictLookupIds, ...rd.stats.dictLookupIds]),
        openedTheoryIds: unique([...ld.stats.openedTheoryIds, ...rd.stats.openedTheoryIds]),
        dailyGoalDates: unique([...ld.stats.dailyGoalDates, ...rd.stats.dailyGoalDates])
      },
      bonusPenalties: Math.max(ld.bonusPenalties, rd.bonusPenalties),
      unseenRewards: unique([...ld.unseenRewards, ...rd.unseenRewards]),
      unlocked: {
        kits: unique([...ld.unlocked.kits, ...rd.unlocked.kits]),
        balls: unique([...ld.unlocked.balls, ...rd.unlocked.balls]),
        accessories: unique([...ld.unlocked.accessories, ...rd.unlocked.accessories]),
        stadiums: unique([...ld.unlocked.stadiums, ...rd.unlocked.stadiums]),
        trophies: unique([...ld.unlocked.trophies, ...rd.unlocked.trophies])
      },
      seenAffordableIds: unique([...ld.seenAffordableIds, ...rd.seenAffordableIds]),
      skills: {
        technik: Math.max(ld.skills.technik, rd.skills.technik),
        schuss: Math.max(ld.skills.schuss, rd.skills.schuss),
        ausdauer: Math.max(ld.skills.ausdauer, rd.skills.ausdauer)
      },
      records: {
        jugglingBest: Math.max(ld.records.jugglingBest, rd.records.jugglingBest),
        penaltyGoals: Math.max(ld.records.penaltyGoals, rd.records.penaltyGoals)
      },
      updatedAt: Math.max(ld.updatedAt, rd.updatedAt)
    };
    const newestEquipped = isRecord(newerDino?.equipped) ? newerDino.equipped : mergedDino.equipped;
    mergedDino.equipped = { ...defaultDino().equipped };
    if (mergedDino.unlocked.kits.includes(newestEquipped.kit)) mergedDino.equipped.kit = newestEquipped.kit;
    if (mergedDino.unlocked.balls.includes(newestEquipped.ball)) mergedDino.equipped.ball = newestEquipped.ball;
    if (mergedDino.unlocked.stadiums.includes(newestEquipped.stadium)) mergedDino.equipped.stadium = newestEquipped.stadium;
    if (newestEquipped.accessory === "none" || mergedDino.unlocked.accessories.includes(newestEquipped.accessory)) {
      mergedDino.equipped.accessory = newestEquipped.accessory;
    }
    mergedDino.lastGreetingDate =
      (ld.lastGreetingDate || "") > (rd.lastGreetingDate || "") ? ld.lastGreetingDate : rd.lastGreetingDate;
    const localFreezeDate = ld.streakFreeze.lastConsumedDate || "";
    const remoteFreezeDate = rd.streakFreeze.lastConsumedDate || "";
    if (remoteFreezeDate > localFreezeDate) mergedDino.streakFreeze = { ...rd.streakFreeze };
    else if (localFreezeDate > remoteFreezeDate) mergedDino.streakFreeze = { ...ld.streakFreeze };
    else mergedDino.streakFreeze = { ...(ld.updatedAt >= rd.updatedAt ? ld.streakFreeze : rd.streakFreeze) };

    const newer = numberOr(left.updatedAt, 0) >= numberOr(right.updatedAt, 0) ? left : right;
    const merged = { ...left, ...newer, resetAt: localReset };
    merged.xp = Math.max(numberOr(left.xp, 0), numberOr(right.xp, 0));
    merged.todayXp = Math.max(numberOr(left.todayXp, 0), numberOr(right.todayXp, 0));
    merged.streak = Math.max(numberOr(left.streak, 0), numberOr(right.streak, 0));
    merged.lastActiveDate = (left.lastActiveDate || "") > (right.lastActiveDate || "") ? left.lastActiveDate : right.lastActiveDate;
    merged.lastSyncAt = newer.lastSyncAt || left.lastSyncAt || right.lastSyncAt || null;
    merged.completedTrainings = mergeRoundSets(left.completedTrainings, right.completedTrainings);
    merged.subtopicStars = maxRecord(left.subtopicStars, right.subtopicStars);
    merged.claimedPathChests = unionRecordArrays(left.claimedPathChests, right.claimedPathChests);
    merged.perfectRounds = Math.max(numberOr(left.perfectRounds, 0), numberOr(right.perfectRounds, 0));
    merged.achievementDates = { ...(left.achievementDates || {}), ...(right.achievementDates || {}) };
    merged.dailyStats = mergeDailyStats(left.dailyStats, right.dailyStats);
    merged.mistakes = { ...(left.mistakes || {}), ...(right.mistakes || {}) };
    merged.completedRounds = mergeNumberRecord(left.completedRounds, right.completedRounds);
    merged.vocabMastery = { ...(isRecord(left.vocabMastery) ? left.vocabMastery : {}), ...(isRecord(right.vocabMastery) ? right.vocabMastery : {}) };
    merged.vocabMasteryDeletedAt = mergeTimestampRecord(left.vocabMasteryDeletedAt, right.vocabMasteryDeletedAt);
    merged.vocabMasteryUpdatedAt = mergeTimestampRecord(left.vocabMasteryUpdatedAt, right.vocabMasteryUpdatedAt);
    merged.vocabMasteryResetEpoch = Math.max(
      0,
      numberOr(left.vocabMasteryResetEpoch, 0),
      numberOr(right.vocabMasteryResetEpoch, 0)
    );
    merged.syncConfig = {
      ...(isRecord(left.syncConfig) ? left.syncConfig : {}),
      ...(isRecord(right.syncConfig) ? right.syncConfig : {})
    };
    merged.dino = mergedDino;
    merged.resetAt = localReset;
    merged.updatedAt = Math.max(numberOr(left.updatedAt, 0), numberOr(right.updatedAt, 0));
    return merged;
  }

  function unionRecordArrays(left, right) {
    return unique([...(Array.isArray(left) ? left : []), ...(Array.isArray(right) ? right : [])]);
  }

  function mergeNumberRecord(left, right) {
    const result = {};
    for (const key of new Set([...Object.keys(isRecord(left) ? left : {}), ...Object.keys(isRecord(right) ? right : {})])) {
      result[key] = Math.max(numberOr(left?.[key], 0), numberOr(right?.[key], 0));
    }
    return result;
  }

  function mergeTimestampRecord(left, right) {
    const result = {};
    for (const key of new Set([...Object.keys(isRecord(left) ? left : {}), ...Object.keys(isRecord(right) ? right : {})])) {
      result[key] = Math.max(numberOr(left?.[key], 0), numberOr(right?.[key], 0));
    }
    return result;
  }

  function mergeRoundSets(left, right) {
    const result = {};
    for (const key of new Set([...Object.keys(isRecord(left) ? left : {}), ...Object.keys(isRecord(right) ? right : {})])) {
      result[key] = unionRecordArrays(left?.[key], right?.[key]).map(Number).sort((a, b) => a - b);
    }
    return result;
  }

  function maxRecord(left, right) {
    const result = {};
    for (const key of new Set([...Object.keys(isRecord(left) ? left : {}), ...Object.keys(isRecord(right) ? right : {})])) {
      result[key] = Math.max(numberOr(left?.[key], 0), numberOr(right?.[key], 0));
    }
    return result;
  }

  function mergeDailyStats(left, right) {
    const result = {};
    for (const date of new Set([...Object.keys(isRecord(left) ? left : {}), ...Object.keys(isRecord(right) ? right : {})])) {
      const a = isRecord(left?.[date]) ? left[date] : {};
      const b = isRecord(right?.[date]) ? right[date] : {};
      result[date] = {
        ...a,
        ...b,
        activeSeconds: Math.max(numberOr(a.activeSeconds, 0), numberOr(b.activeSeconds, 0)),
        tasksTotal: Math.max(numberOr(a.tasksTotal, 0), numberOr(b.tasksTotal, 0)),
        tasksCorrect: Math.max(numberOr(a.tasksCorrect, 0), numberOr(b.tasksCorrect, 0)),
        trainingsCompleted: Math.max(numberOr(a.trainingsCompleted, 0), numberOr(b.trainingsCompleted, 0)),
        topics: maxRecord(a.topics, b.topics),
        modes: maxRecord(a.modes, b.modes)
      };
    }
    return result;
  }

  function isItemAffordable(item, state) {
    if (!item) return false;
    if (item.freeAtStreak && numberOr(state?.streak, 0) >= item.freeAtStreak) return true;
    if (item.freeAtMastered && numberOr(state?.masteredSrsErrors, 0) >= item.freeAtMastered) return true;
    return Number.isFinite(item.price) && availableXP(state?.xp, state?.dino?.spentXP) >= item.price;
  }

  function getAffordableIds(state) {
    const dino = migrateDino(state?.xp, state?.dino);
    const unlocked = [
      ...CATALOG.kits.map((item) => ({ ...item, group: "kits" })),
      ...CATALOG.balls.map((item) => ({ ...item, group: "balls" })),
      ...CATALOG.accessories.map((item) => ({ ...item, group: "accessories" })),
      ...CATALOG.stadiums.map((item) => ({ ...item, group: "stadiums" }))
    ];
    const ids = unlocked
      .filter((item) => !dino.unlocked[item.group].includes(item.id) && isItemAffordable(item, state))
      .map((item) => `item:${item.group}:${item.id}`);
    for (const skill of ["technik", "schuss", "ausdauer"]) {
      const level = dino.skills[skill];
      if (level < 10 && availableXP(state?.xp, dino.spentXP) >= SKILL_COSTS[level - 1]) {
        ids.push(`skill:${skill}:${level + 1}`);
      }
    }
    if (dino.streakFreeze.count < 1 && availableXP(state?.xp, dino.spentXP) >= 200) ids.push("extra:spielfrei-joker");
    return ids;
  }

  function markAffordableSeen(state) {
    const next = unionRecordArrays(state?.dino?.seenAffordableIds, getAffordableIds(state));
    const changed = next.length !== (state?.dino?.seenAffordableIds || []).length;
    if (changed) {
      state.dino.seenAffordableIds = next;
      state.dino.updatedAt = Date.now();
    }
    return changed;
  }

  return {
    LEAGUES,
    ACHIEVEMENT_TROPHIES,
    SKILL_COSTS,
    STADIUMS,
    CATALOG,
    localDate,
    diffDays,
    shiftLocalDate,
    currentLeagueTier,
    championStars,
    availableXP,
    defaultDino,
    createDefaultDino: defaultDino,
    migrateDino,
    normalizeDino: migrateDino,
    ovr,
    rarityForOvr,
    nextOvrTarget,
    calculateStreak,
    mergeResetAware,
    mergeDino: mergeResetAware,
    getAffordableIds,
    markAffordableSeen,
    isItemAffordable,
    prepareImportState(localState, importedState, now) {
      const localReset = Math.max(0, numberOr(localState?.resetAt, 0));
      const remoteReset = Math.max(0, numberOr(importedState?.resetAt, 0));
      return { ...importedState, resetAt: Math.max(localReset, remoteReset, numberOr(now, Date.now())) };
    }
  };
});

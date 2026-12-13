// ============================================================================
// DeutschCoach · Gymnasium Kl. 6 & 7 — 12 Interaktive Lernspiele & Audio
// ============================================================================

(function () {
  // --------------------------------------------------------------------------
  // 1. Deutsche Sprachausgabe (Web Speech API)
  // --------------------------------------------------------------------------
  window.speakGermanWord = function speakGermanWord(text, slow = false) {
    if (!text || typeof window === "undefined" || !("speechSynthesis" in window)) {
      if (typeof window.showToast === "function") {
        window.showToast("Sprachausgabe wird in diesem Browser nicht unterstützt.");
      }
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(String(text));
      utter.lang = "de-DE";
      utter.rate = slow ? 0.72 : 0.96;
      utter.pitch = 1.0;

      const voices = window.speechSynthesis.getVoices();
      const deVoice =
        voices.find((v) => v.lang === "de-DE" && /Google|Anna|Markus|Helena|Petra|Siri/i.test(v.name)) ||
        voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("de"));
      if (deVoice) utter.voice = deVoice;

      window.speechSynthesis.speak(utter);
    } catch (err) {
      console.warn("TTS Fehler:", err);
    }
  };

  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
  }

  // --------------------------------------------------------------------------
  // 2. Hilfsfunktionen & Vokabel-Zugriff
  // --------------------------------------------------------------------------
  const DEFAULT_POS_NAMES = {
    N: "Nomen",
    V: "Verb",
    ADJ: "Adjektiv",
    ADV: "Adverb",
    KONJ: "Konjunktion",
    PRÄP: "Präposition",
    PHR: "Redewendung"
  };

  function getPosLabel(code) {
    if (typeof POS_MAP !== "undefined" && POS_MAP[code]) return POS_MAP[code];
    return DEFAULT_POS_NAMES[code] || code || "Wort";
  }

  function getVocabPool(categoryFilter = "all") {
    const raw = Array.isArray(window.ALL_VOCAB) ? window.ALL_VOCAB : [];
    if (raw.length === 0) {
      return [
        { id: "fb_1", cat: 0, pos: "N", word: "die Erörterung", meaning: "eine sachliche Auseinandersetzung mit einer Streitfrage", example: "In der 7. Klasse schreiben wir unsere erste Erörterung." },
        { id: "fb_2", cat: 0, pos: "N", word: "das Argument", meaning: "eine begründete Aussage zur Unterstützung einer Meinung", example: "Ein starkes Argument überzeugt durch klare Belege." },
        { id: "fb_3", cat: 1, pos: "V", word: "behaupten", meaning: "etwas als Tatsache hinstellen", example: "Er behauptet, dass das Buch spannender als der Film ist." },
        { id: "fb_4", cat: 2, pos: "ADJ", word: "sachlich", meaning: "nüchtern, objektiv und ohne übertriebene Gefühle", example: "Bitte bleib in der Diskussion immer sachlich." }
      ];
    }
    if (categoryFilter === "all" || categoryFilter === null || categoryFilter === undefined) {
      return raw;
    }
    const catNum = Number(categoryFilter);
    const filtered = raw.filter((item) => Number(item.cat) === catNum);
    return filtered.length >= 6 ? filtered : raw;
  }

  function getCategoryOptions() {
    if (typeof VOCAB_CATEGORIES !== "undefined" && Array.isArray(VOCAB_CATEGORIES)) {
      return VOCAB_CATEGORIES.map((c, idx) =>
        typeof c === "string" ? { id: idx, name: c } : { id: c.id ?? idx, name: c.name || c.title || `Kategorie ${idx + 1}` }
      );
    }
    const cats = new Set(getVocabPool("all").map((v) => v.cat));
    return Array.from(cats)
      .sort((a, b) => a - b)
      .map((id) => ({ id, name: `Themenbereich ${id + 1}` }));
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function sampleItems(pool, count, excludeId = null) {
    const filtered = excludeId ? pool.filter((x) => x.id !== excludeId) : pool.slice();
    return shuffle(filtered).slice(0, count);
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&")
      .replace(/</g, "<")
      .replace(/>/g, ">")
      .replace(/"/g, """);
  }

  function stripArticle(word) {
    return String(word || "")
      .replace(/^(der|die|das)\s+/i, "")
      .trim();
  }

  function extractArticle(word) {
    const m = String(word || "").match(/^(der|die|das)\s+/i);
    return m ? m[1].toLowerCase() : null;
  }

  function grantGameXP(amount, label) {
    if (typeof window.awardXP === "function") {
      window.awardXP(amount, label);
    }
  }

  function logGameMistake(vocabItem, promptText, correctAnswer) {
    if (typeof window.recordWeakness === "function") {
      window.recordWeakness({
        id: "game_" + (vocabItem?.id || Date.now()),
        topic: "Wortschatz-Training",
        question: promptText,
        answer: correctAnswer,
        explanation: vocabItem ? `${vocabItem.word} = ${vocabItem.meaning}` : ""
      });
    }
  }

  // --------------------------------------------------------------------------
  // 3. Katalog der 12 Lernspiele
  // --------------------------------------------------------------------------
  const GAME_CATALOG = [
    {
      id: "def_match",
      icon: "🎯",
      title: "Definitionen-Match",
      desc: "Ordne präzisen deutschen Umschreibungen das treffende Oberstufen-Wort zu.",
      xpPerHit: 8,
      rounds: 8
    },
    {
      id: "article_blitz",
      icon: "📰",
      title: "Artikel-Blitz (der / die / das)",
      desc: "Trainiere blitzschnell das richtige Genus deutscher Nomen ohne Zögern.",
      xpPerHit: 7,
      rounds: 10
    },
    {
      id: "cloze_pro",
      icon: "✍️",
      title: "Lückensatz-Profi",
      desc: "Setze das passende Wort in einen echten Beispielsatz aus dem Unterricht ein.",
      xpPerHit: 9,
      rounds: 8
    },
    {
      id: "anagram",
      icon: "🔤",
      title: "Buchstaben-Salat",
      desc: "Bringe die durcheinandergewürfelten Buchstaben in die richtige Reihenfolge.",
      xpPerHit: 10,
      rounds: 6
    },
    {
      id: "memory",
      icon: "🧠",
      title: "Wort-Memory (4 Paare)",
      desc: "Finde zusammengehörige Paare aus Begriff und passender Bedeutung.",
      xpPerHit: 12,
      rounds: 4
    },
    {
      id: "true_false",
      icon: "⚡",
      title: "Richtig oder Falsch?",
      desc: "Entscheide im Schnell-Check, ob Begriff und Erklärung zusammenpassen.",
      xpPerHit: 6,
      rounds: 10
    },
    {
      id: "listening",
      icon: "🔊",
      title: "Hörverstehen & Diktat",
      desc: "Höre dir das deutsche Wort an und wähle oder schreibe es fehlerfrei.",
      xpPerHit: 10,
      rounds: 7
    },
    {
      id: "pos_detective",
      icon: "🏷️",
      title: "Wortarten-Detektiv",
      desc: "Bestimme sicher: Nomen, Verb, Adjektiv, Adverb, Konjunktion oder Präposition?",
      xpPerHit: 7,
      rounds: 8
    },
    {
      id: "sentence_builder",
      icon: "🧩",
      title: "Satz-Puzzle (Wortstellung)",
      desc: "Baue aus einzelnen Wortkarten einen grammatisch korrekten deutschen Satz.",
      xpPerHit: 11,
      rounds: 6
    },
    {
      id: "reverse_match",
      icon: "🎭",
      title: "Bedeutungs-Jäger",
      desc: "Wähle zu einem vorgegebenen Ausdruck die exakte Definition aus 4 Optionen.",
      xpPerHit: 8,
      rounds: 8
    },
    {
      id: "spelling_type",
      icon: "⌨️",
      title: "Rechtschreib-Sprint",
      desc: "Tippe das gesuchte Wort inklusive Groß-/Kleinschreibung und Umlauten ein.",
      xpPerHit: 12,
      rounds: 6
    },
    {
      id: "allround_mix",
      icon: "🏆",
      title: "Gymnasium-Allround-Mix",
      desc: "Der gemischte 10-Runden-Test aus Artikeln, Lückensätzen und Definitionen.",
      xpPerHit: 12,
      rounds: 10
    }
  ];

  window.GAME_CATALOG = GAME_CATALOG;

  // --------------------------------------------------------------------------
  // 4. Spielzustand
  // --------------------------------------------------------------------------
  const gameState = {
    selectedCategory: "all",
    activeGame: null,
    round: 0,
    totalRounds: 8,
    score: 0,
    hits: 0,
    locked: false,
    currentChallenge: null,
    // Für Anagramm / Satz-Puzzle
    selectedTiles: [],
    // Für Memory
    memoryCards: [],
    memoryFlipped: [],
    memoryMatchedCount: 0
  };

  // --------------------------------------------------------------------------
  // 5. Hauptansicht "TRAINING" rendern
  // --------------------------------------------------------------------------
  window.renderTrainingView = function renderTrainingView() {
    const container = document.getElementById("main-view");
    if (!container) return;

    if (gameState.activeGame) {
      renderActiveGameStage(container);
      return;
    }

    const cats = getCategoryOptions();
    const totalWords = getVocabPool("all").length;

    container.innerHTML = `
      <div class="hero-banner">
        <div class="hero-left">
          <div class="hero-mascot">🎮</div>
          <div>
            <h1 class="hero-title">12 Lernspiele · Wortschatz & Grammatik</h1>
            <p class="hero-subtitle">Trainiere ${totalWords.toLocaleString("de-DE")} Begriffe spielerisch und sammle dabei XP für dein Tagesziel.</p>
          </div>
        </div>
        <div style="min-width: 220px;">
          <select class="form-select" id="game-category-select" onchange="setGameCategory(this.value)" aria-label="Themenbereich wählen">
            <option value="all" ${gameState.selectedCategory === "all" ? "selected" : ""}>📚 Alle Kategorien (${totalWords} Wörter)</option>
            ${cats
              .map(
                (c) =>
                  `<option value="${c.id}" ${String(gameState.selectedCategory) === String(c.id) ? "selected" : ""}>${escapeHtml(
                    c.name
                  )}</option>`
              )
              .join("")}
          </select>
        </div>
      </div>

      <div class="games-grid">
        ${GAME_CATALOG.map(
          (g) => `
          <div class="game-card" onclick="startLearningGame('${g.id}')" role="button" tabindex="0">
            <div style="display:flex; align-items:center; justify-content:space-between;">
              <span class="game-card-icon">${g.icon}</span>
              <span class="pill-badge pill-green">+${g.xpPerHit} XP / Treffer</span>
            </div>
            <h3 class="game-card-title">${escapeHtml(g.title)}</h3>
            <p class="game-card-desc">${escapeHtml(g.desc)}</p>
            <div style="margin-top:auto; padding-top:6px;">
              <span class="duo-btn btn-blue btn-sm w-full">Jetzt spielen ▶</span>
            </div>
          </div>
        `
        ).join("")}
      </div>
    `;
  };

  window.setGameCategory = function setGameCategory(val) {
    gameState.selectedCategory = val;
  };

  window.exitLearningGame = function exitLearningGame() {
    gameState.activeGame = null;
    gameState.currentChallenge = null;
    renderTrainingView();
  };

  // --------------------------------------------------------------------------
  // 6. Spiel starten & Runden-Generator
  // --------------------------------------------------------------------------
  window.startLearningGame = function startLearningGame(gameId) {
    const meta = GAME_CATALOG.find((g) => g.id === gameId);
    if (!meta) return;

    gameState.activeGame = meta;
    gameState.round = 1;
    gameState.totalRounds = meta.rounds;
    gameState.score = 0;
    gameState.hits = 0;
    gameState.locked = false;

    if (gameId === "memory") {
      initMemoryRound();
    } else {
      prepareNextChallenge();
    }
    renderTrainingView();
  };

  function resolveEffectiveMode(gameId) {
    if (gameId !== "allround_mix") return gameId;
    const modes = ["def_match", "article_blitz", "cloze_pro", "true_false", "reverse_match", "pos_detective"];
    return modes[(gameState.round - 1) % modes.length];
  }

  function prepareNextChallenge() {
    gameState.locked = false;
    gameState.selectedTiles = [];

    const pool = getVocabPool(gameState.selectedCategory);
    const mode = resolveEffectiveMode(gameState.activeGame.id);

    if (mode === "article_blitz") {
      const nouns = pool.filter((item) => extractArticle(item.word) !== null);
      const source = nouns.length >= 4 ? nouns : getVocabPool("all").filter((item) => extractArticle(item.word) !== null);
      const target = sampleItems(source, 1)[0];
      const art = extractArticle(target.word);
      const bare = stripArticle(target.word);
      gameState.currentChallenge = {
        mode,
        item: target,
        prompt: `Welcher Artikel gehört zu „${bare}“?`,
        sub: target.meaning,
        options: ["der", "die", "das"],
        correct: art
      };
      return;
    }

    if (mode === "def_match") {
      const picks = sampleItems(pool, 4);
      const target = picks[0];
      gameState.currentChallenge = {
        mode,
        item: target,
        prompt: `Welcher Begriff passt zu dieser Erklärung?`,
        sub: `„${target.meaning}“`,
        options: shuffle(picks.map((p) => p.word)),
        correct: target.word
      };
      return;
    }

    if (mode === "reverse_match") {
      const picks = sampleItems(pool, 4);
      const target = picks[0];
      gameState.currentChallenge = {
        mode,
        item: target,
        prompt: `Was bedeutet „${target.word}“?`,
        sub: `Wortart: ${getPosLabel(target.pos)}`,
        options: shuffle(picks.map((p) => p.meaning)),
        correct: target.meaning
      };
      return;
    }

    if (mode === "cloze_pro") {
      const withEx = pool.filter((v) => v.example && stripArticle(v.word).length >= 3);
      const candidates = withEx.length >= 4 ? withEx : pool;
      const picks = sampleItems(candidates, 4);
      const target = picks[0];
      const core = stripArticle(target.word);
      const regex = new RegExp(core.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
      const maskedSentence = regex.test(target.example)
        ? target.example.replace(regex, "________")
        : `${target.example} (Gesucht: ${target.meaning})`;

      gameState.currentChallenge = {
        mode,
        item: target,
        prompt: "Welches Wort füllt die Lücke sinnvoll aus?",
        sub: maskedSentence,
        hint: target.meaning,
        options: shuffle(picks.map((p) => stripArticle(p.word))),
        correct: core
      };
      return;
    }

    if (mode === "true_false") {
      const picks = sampleItems(pool, 2);
      const target = picks[0];
      const isMatch = Math.random() >= 0.5;
      const shownMeaning = isMatch ? target.meaning : picks[1].meaning;
      gameState.currentChallenge = {
        mode,
        item: target,
        prompt: "Stimmt diese Zuordnung?",
        sub: `<strong>${escapeHtml(target.word)}</strong> = „${escapeHtml(shownMeaning)}“`,
        options: ["Richtig ✅", "Falsch ❌"],
        correct: isMatch ? "Richtig ✅" : "Falsch ❌"
      };
      return;
    }

    if (mode === "pos_detective") {
      const target = sampleItems(pool, 1)[0];
      const correctPos = getPosLabel(target.pos);
      const allPos = ["Nomen", "Verb", "Adjektiv", "Adverb", "Konjunktion", "Präposition", "Redewendung"];
      const distractors = shuffle(allPos.filter((p) => p !== correctPos)).slice(0, 3);
      gameState.currentChallenge = {
        mode,
        item: target,
        prompt: `Welche Wortart hat „${target.word}“?`,
        sub: `Beispiel: „${target.example}“`,
        options: shuffle([correctPos, ...distractors]),
        correct: correctPos
      };
      return;
    }

    if (mode === "listening") {
      const picks = sampleItems(pool, 4);
      const target = picks[0];
      gameState.currentChallenge = {
        mode,
        item: target,
        prompt: "Höre genau zu: Welches Wort wird ausgesprochen?",
        sub: `Bedeutung: ${target.meaning}`,
        options: shuffle(picks.map((p) => p.word)),
        correct: target.word
      };
      setTimeout(() => window.speakGermanWord(target.word), 250);
      return;
    }

    if (mode === "anagram") {
      const suitable = pool.filter((v) => {
        const w = stripArticle(v.word);
        return w.length >= 5 && w.length <= 14 && !w.includes(" ");
      });
      const target = sampleItems(suitable.length ? suitable : pool, 1)[0];
      const cleanWord = stripArticle(target.word);
      let letters = cleanWord.split("");
      letters = shuffle(letters);
      if (letters.join("") === cleanWord && letters.length > 1) {
        [letters[0], letters[1]] = [letters[1], letters[0]];
      }
      gameState.currentChallenge = {
        mode,
        item: target,
        prompt: "Setze das gesuchte Wort aus den Buchstaben zusammen:",
        sub: `${target.meaning} (${getPosLabel(target.pos)})`,
        letters,
        correct: cleanWord
      };
      return;
    }

    if (mode === "sentence_builder") {
      const suitable = pool.filter((v) => v.example && v.example.split(/\s+/).length >= 5 && v.example.split(/\s+/).length <= 11);
      const target = sampleItems(suitable.length ? suitable : pool, 1)[0];
      const words = target.example.trim().split(/\s+/);
      gameState.currentChallenge = {
        mode,
        item: target,
        prompt: "Bringe die Wörter in die richtige Satzstellung:",
        sub: `Schlüsselwort: ${target.word}`,
        words: shuffle(words),
        correct: words.join(" ")
      };
      return;
    }

    // spelling_type
    const suitable = pool.filter((v) => stripArticle(v.word).length <= 18);
    const target = sampleItems(suitable.length ? suitable : pool, 1)[0];
    const cleanWord = stripArticle(target.word);
    gameState.currentChallenge = {
      mode: "spelling_type",
      item: target,
      prompt: "Tippe das gesuchte deutsche Wort ein (ohne Artikel):",
      sub: `${target.meaning} · Anfangsbuchstabe: „${cleanWord.charAt(0)}…“ (${cleanWord.length} Buchstaben)`,
      correct: cleanWord
    };
  }

  function initMemoryRound() {
    const pool = getVocabPool(gameState.selectedCategory);
    const pairs = sampleItems(pool, 4);
    const cards = [];
    pairs.forEach((p, idx) => {
      cards.push({ uid: `w_${idx}`, pairId: idx, text: p.word, kind: "word" });
      cards.push({ uid: `m_${idx}`, pairId: idx, text: p.meaning, kind: "meaning" });
    });
    gameState.memoryCards = shuffle(cards);
    gameState.memoryFlipped = [];
    gameState.memoryMatchedCount = 0;
    gameState.locked = false;
  }

  // --------------------------------------------------------------------------
  // 7. Aktive Spielbühne rendern
  // --------------------------------------------------------------------------
  function renderActiveGameStage(container) {
    const meta = gameState.activeGame;
    const isFinished = gameState.round > gameState.totalRounds && meta.id !== "memory";

    if (isFinished) {
      const accuracy = Math.round((gameState.hits / gameState.totalRounds) * 100);
      container.innerHTML = `
        <div class="game-stage-box" style="text-align:center; padding: 34px 24px;">
          <div style="font-size: 54px; margin-bottom: 10px;">🏆</div>
          <h2 style="margin:0 0 8px; font-size:24px; font-weight:900;">${escapeHtml(meta.title)} abgeschlossen!</h2>
          <p style="color:var(--text-muted); font-size:15px; margin:0 0 22px;">
            Du hast <strong>${gameState.hits} von ${gameState.totalRounds}</strong> Runden richtig gelöst (${accuracy}%) und <strong>+${gameState.score} XP</strong> gesammelt.
          </p>
          <div style="display:flex; justify-content:center; gap:12px; flex-wrap:wrap;">
            <button class="duo-btn btn-green" onclick="startLearningGame('${meta.id}')">Noch einmal spielen 🔄</button>
            <button class="duo-btn btn-outline" onclick="exitLearningGame()">Zurück zur Spielübersicht</button>
          </div>
        </div>
      `;
      return;
    }

    // Memory-Spiel gesondert rendern
    if (meta.id === "memory") {
      container.innerHTML = `
        <div class="game-stage-box">
          <div class="game-stage-header">
            <div style="display:flex; align-items:center; gap:10px;">
              <button class="duo-btn btn-outline btn-sm" onclick="exitLearningGame()">← Zurück</button>
              <strong>${meta.icon} ${escapeHtml(meta.title)}</strong>
            </div>
            <div style="display:flex; align-items:center; gap:8px;">
              <span class="pill-badge pill-blue">Paare: ${gameState.memoryMatchedCount} / 4</span>
              <span class="pill-badge pill-green">+${gameState.score} XP</span>
            </div>
          </div>

          <p style="margin:0 0 14px; font-weight:700; color:var(--text-muted);">
            Decke jeweils ein deutsches Wort und seine passende Erklärung auf:
          </p>

          <div class="memory-grid">
            ${gameState.memoryCards
              .map((card, idx) => {
                const isFlipped = gameState.memoryFlipped.includes(idx);
                const isMatched = card.matched;
                const cls = isMatched ? "matched" : isFlipped ? "flipped" : "";
                return `
                  <button class="memory-tile ${cls}" onclick="flipMemoryCard(${idx})" ${isMatched ? "disabled" : ""}>
                    ${isMatched || isFlipped ? escapeHtml(card.text) : "❓"}
                  </button>
                `;
              })
              .join("")}
          </div>

          ${
            gameState.memoryMatchedCount === 4
              ? `<div style="margin-top:20px; text-align:center;">
                   <p style="font-weight:900; color:#15803d; font-size:16px;">🎉 Alle 4 Paare gefunden! (+${gameState.score} XP)</p>
                   <button class="duo-btn btn-green" onclick="startLearningGame('memory')">Neue Runde starten 🔄</button>
                 </div>`
              : ""
          }
        </div>
      `;
      return;
    }

    const ch = gameState.currentChallenge;
    const isTileMode = ch.mode === "anagram" || ch.mode === "sentence_builder";
    const isTypeMode = ch.mode === "spelling_type";

    let bodyHtml = "";

    if (isTileMode) {
      const sourceArr = ch.mode === "anagram" ? ch.letters : ch.words;
      const builtText =
        ch.mode === "anagram"
          ? gameState.selectedTiles.map((i) => sourceArr[i]).join("")
          : gameState.selectedTiles.map((i) => sourceArr[i]).join(" ");

      bodyHtml = `
        <div class="sentence-dropzone">
          ${
            gameState.selectedTiles.length === 0
              ? `<span style="color:var(--text-light); font-size:13px; font-weight:700;">Tippe unten auf die Bausteine…</span>`
              : gameState.selectedTiles
                  .map(
                    (srcIdx, posIdx) =>
                      `<button class="word-tile" onclick="removeGameTile(${posIdx})">${escapeHtml(sourceArr[srcIdx])}</button>`
                  )
                  .join("")
          }
        </div>
        <div class="word-bank-pool">
          ${sourceArr
            .map((token, idx) => {
              const used = gameState.selectedTiles.includes(idx);
              return `<button class="word-tile" onclick="pickGameTile(${idx})" ${used ? "disabled" : ""}>${escapeHtml(
                token
              )}</button>`;
            })
            .join("")}
        </div>
        <div style="margin-top:16px; display:flex; gap:10px; flex-wrap:wrap;">
          <button class="duo-btn btn-green" onclick="submitTileChallenge()" ${
            builtText.length === 0 || gameState.locked ? "disabled" : ""
          }>Antwort prüfen ✓</button>
          <button class="duo-btn btn-outline" onclick="clearGameTiles()" ${gameState.locked ? "disabled" : ""}>Zurücksetzen</button>
        </div>
      `;
    } else if (isTypeMode) {
      bodyHtml = `
        <div style="display:flex; flex-direction:column; gap:10px; max-width:440px;">
          <input type="text" id="game-spelling-input" class="form-input" placeholder="Wort hier eintippen..." autocomplete="off" autocorrect="off" spellcheck="false"
            onkeydown="if(event.key==='Enter') submitSpellingChallenge()" ${gameState.locked ? "disabled" : ""} />
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            ${["ä", "ö", "ü", "ß", "Ä", "Ö", "Ü"]
              .map(
                (chBtn) =>
                  `<button type="button" class="duo-btn btn-outline btn-sm" onclick="insertGameChar('${chBtn}')">${chBtn}</button>`
              )
              .join("")}
          </div>
          <div>
            <button class="duo-btn btn-green" onclick="submitSpellingChallenge()" ${gameState.locked ? "disabled" : ""}>Prüfen ✓</button>
          </div>
        </div>
      `;
    } else {
      bodyHtml = `
        <div class="game-options-grid">
          ${ch.options
            .map(
              (opt, idx) => `
              <button class="game-option-btn" id="gopt_${idx}" onclick="submitOptionChallenge(${idx})" ${
                gameState.locked ? "disabled" : ""
              }>
                ${escapeHtml(opt)}
              </button>
            `
            )
            .join("")}
        </div>
      `;
    }

    container.innerHTML = `
      <div class="game-stage-box">
        <div class="game-stage-header">
          <div style="display:flex; align-items:center; gap:10px;">
            <button class="duo-btn btn-outline btn-sm" onclick="exitLearningGame()">← Beenden</button>
            <strong>${meta.icon} ${escapeHtml(meta.title)}</strong>
          </div>
          <div style="display:flex; align-items:center; gap:8px;">
            <span class="pill-badge pill-blue">Runde ${gameState.round} / ${gameState.totalRounds}</span>
            <span class="pill-badge pill-green">+${gameState.score} XP</span>
          </div>
        </div>

        <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
          <h3 class="exercise-question-title" style="margin:0;">${escapeHtml(ch.prompt)}</h3>
          ${
            ch.item?.word
              ? `<button class="duo-btn btn-outline btn-sm" onclick="speakGermanWord('${escapeHtml(ch.item.word).replace(
                  /'/g,
                  "\\'"
                )}')" title="Vorlesen">🔊 Anhören</button>`
              : ""
          }
        </div>

        <p style="font-size:15px; color:#374151; margin:10px 0 16px; line-height:1.5;">${ch.sub}</p>

        ${bodyHtml}

        <div id="game-round-feedback" class="exercise-feedback hidden" style="margin-top:16px;"></div>
      </div>
    `;

    if (isTypeMode) {
      const inp = document.getElementById("game-spelling-input");
      if (inp) inp.focus();
    }
  }

  // --------------------------------------------------------------------------
  // 8. Interaktions-Handler für die Spiele
  // --------------------------------------------------------------------------
  function finishRound(isCorrect, userAnswerText) {
    gameState.locked = true;
    const ch = gameState.currentChallenge;
    const fb = document.getElementById("game-round-feedback");

    if (isCorrect) {
      const xp = gameState.activeGame.xpPerHit;
      gameState.score += xp;
      gameState.hits += 1;
      grantGameXP(xp, gameState.activeGame.title);
      if (ch.item?.word) window.speakGermanWord(ch.item.word);

      if (fb) {
        fb.className = "exercise-feedback ok";
        fb.innerHTML = `✅ <strong>Richtig! (+${xp} XP)</strong><br><small>${escapeHtml(ch.item.word)} – ${escapeHtml(
          ch.item.meaning
        )}</small>
        <div style="margin-top:10px;"><button class="duo-btn btn-green btn-sm" onclick="advanceGameRound()">Weiter ➔</button></div>`;
        fb.classList.remove("hidden");
      }
    } else {
      logGameMistake(ch.item, ch.prompt, ch.correct);
      if (fb) {
        fb.className = "exercise-feedback err";
        fb.innerHTML = `❌ <strong>Nicht ganz.</strong> Richtige Antwort: <strong>${escapeHtml(
          ch.correct
        )}</strong><br><small>${escapeHtml(ch.item.example || "")}</small>
        <div style="margin-top:10px;"><button class="duo-btn btn-blue btn-sm" onclick="advanceGameRound()">Nächste Runde ➔</button></div>`;
        fb.classList.remove("hidden");
      }
    }
  }

  window.advanceGameRound = function advanceGameRound() {
    gameState.round += 1;
    if (gameState.round <= gameState.totalRounds) {
      prepareNextChallenge();
    }
    renderTrainingView();
  };

  window.submitOptionChallenge = function submitOptionChallenge(optIndex) {
    if (gameState.locked) return;
    const ch = gameState.currentChallenge;
    const chosen = ch.options[optIndex];
    const isCorrect = chosen === ch.correct;

    ch.options.forEach((opt, i) => {
      const btn = document.getElementById("gopt_" + i);
      if (!btn) return;
      btn.disabled = true;
      if (opt === ch.correct) btn.classList.add("correct");
      else if (i === optIndex && !isCorrect) btn.classList.add("wrong");
    });

    finishRound(isCorrect, chosen);
  };

  window.pickGameTile = function pickGameTile(idx) {
    if (gameState.locked || gameState.selectedTiles.includes(idx)) return;
    gameState.selectedTiles.push(idx);
    renderTrainingView();
  };

  window.removeGameTile = function removeGameTile(posIdx) {
    if (gameState.locked) return;
    gameState.selectedTiles.splice(posIdx, 1);
    renderTrainingView();
  };

  window.clearGameTiles = function clearGameTiles() {
    if (gameState.locked) return;
    gameState.selectedTiles = [];
    renderTrainingView();
  };

  window.submitTileChallenge = function submitTileChallenge() {
    if (gameState.locked) return;
    const ch = gameState.currentChallenge;
    const sourceArr = ch.mode === "anagram" ? ch.letters : ch.words;
    const assembled =
      ch.mode === "anagram"
        ? gameState.selectedTiles.map((i) => sourceArr[i]).join("")
        : gameState.selectedTiles.map((i) => sourceArr[i]).join(" ");

    const normalize = (s) => s.replace(/\s+/g, " ").trim();
    const isCorrect = normalize(assembled) === normalize(ch.correct);
    finishRound(isCorrect, assembled);
  };

  window.insertGameChar = function insertGameChar(char) {
    const inp = document.getElementById("game-spelling-input");
    if (!inp || inp.disabled) return;
    const start = inp.selectionStart ?? inp.value.length;
    const end = inp.selectionEnd ?? inp.value.length;
    inp.value = inp.value.slice(0, start) + char + inp.value.slice(end);
    inp.focus();
    inp.setSelectionRange(start + 1, start + 1);
  };

  window.submitSpellingChallenge = function submitSpellingChallenge() {
    if (gameState.locked) return;
    const inp = document.getElementById("game-spelling-input");
    if (!inp) return;
    const val = inp.value.trim();
    if (!val) return;
    const isCorrect = val.toLowerCase() === gameState.currentChallenge.correct.toLowerCase();
    finishRound(isCorrect, val);
  };

  window.flipMemoryCard = function flipMemoryCard(idx) {
    if (gameState.locked) return;
    const card = gameState.memoryCards[idx];
    if (!card || card.matched || gameState.memoryFlipped.includes(idx)) return;

    gameState.memoryFlipped.push(idx);
    if (card.kind === "word") window.speakGermanWord(card.text);
    renderTrainingView();

    if (gameState.memoryFlipped.length === 2) {
      gameState.locked = true;
      const [i1, i2] = gameState.memoryFlipped;
      const c1 = gameState.memoryCards[i1];
      const c2 = gameState.memoryCards[i2];

      if (c1.pairId === c2.pairId) {
        c1.matched = true;
        c2.matched = true;
        gameState.memoryMatchedCount += 1;
        gameState.score += 12;
        grantGameXP(12, "Wort-Memory");
        gameState.memoryFlipped = [];
        gameState.locked = false;
        renderTrainingView();
      } else {
        setTimeout(() => {
          gameState.memoryFlipped = [];
          gameState.locked = false;
          renderTrainingView();
        }, 850);
      }
    }
  };
})();

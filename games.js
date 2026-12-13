// ============================================================================
// DeutschCoach · Gymnasium Kl. 6 & 7 — 12 Interaktive Lernspiele
// ============================================================================

(function () {
  "use strict";

  const GAMES_CATALOG = [
    { id: "artikel", icon: "⚡", title: "Artikel-Blitz", desc: "Bestimme blitzschnell der, die oder das bei anspruchsvollen Nomen.", rounds: 8 },
    { id: "wortart", icon: "🔤", title: "Wortarten-Jäger", desc: "Ordne Wörter sicher den Wortarten Nomen, Verb, Adjektiv & Co. zu.", rounds: 8 },
    { id: "bedeutung", icon: "🧠", title: "Vokabel-Duell", desc: "Finde die exakte Bedeutung zu Begriffen aus dem Gymnasium-Wortschatz.", rounds: 8 },
    { id: "memory", icon: "🃏", title: "Wort-Memory", desc: "Decke 6 zusammengehörige Paare aus Begriff und Erklärung auf.", rounds: 6 },
    { id: "luecke", icon: "✍️", title: "Lückentext-Meister", desc: "Setze das passende Wort in den unvollständigen Beispielsatz ein.", rounds: 8 },
    { id: "wahrfalsch", icon: "⚖️", title: "Wahr oder Falsch?", desc: "Prüfe im Sekundentakt, ob die angegebene Bedeutung zum Wort passt.", rounds: 8 },
    { id: "grammatik", icon: "🎯", title: "Grammatik-Sprint", desc: "Gemischte Prüfungsfragen aus allen 20 Modulen der 6. und 7. Klasse.", rounds: 8 },
    { id: "konjunktiv", icon: "👑", title: "Konjunktiv & Tempus", desc: "Trainiere indirekte Rede, Konjunktiv I/II und alle sechs Zeitformen.", rounds: 6 },
    { id: "komma", icon: "✒️", title: "Komma- & Rechtschreib-Profi", desc: "Meistere Relativsätze, Infinitivgruppen und Groß-/Kleinschreibung.", rounds: 6 },
    { id: "wortfeld", icon: "🔍", title: "Ausdruck & Stil", desc: "Ersetze schwache Allerweltswörter durch präzise Gymnasium-Ausdrücke.", rounds: 8 },
    { id: "anagramm", icon: "🧩", title: "Buchstaben-Salat", desc: "Entziffere verwürfelte Begriffe mithilfe ihres Beispielsatzes.", rounds: 6 },
    { id: "endboss", icon: "🏆", title: "Gymnasium-Endboss", desc: "10 Runden Gemischtes Finale aus Wortschatz und Grammatik (+20 XP).", rounds: 10 }
  ];

  const gameSession = {
    activeGame: null,
    round: 0,
    totalRounds: 8,
    score: 0,
    answered: false,
    currentTask: null,
    memoryCards: [],
    flippedIndices: [],
    matchedPairs: 0,
    lockBoard: false
  };

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "\x26amp;")
      .replace(/</g, "\x26lt;")
      .replace(/>/g, "\x26gt;")
      .replace(/"/g, "\x26quot;");
  }

  function shuffleArr(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function getVocabPool() {
    if (Array.isArray(window.ALL_VOCAB) && window.ALL_VOCAB.length > 0) {
      return window.ALL_VOCAB;
    }
    return [
      { id: "v1", pos: "N", word: "die Erörterung", meaning: "sachliche Untersuchung eines Problems", example: "Wir schreiben eine Erörterung." },
      { id: "v2", pos: "V", word: "analysieren", meaning: "genau untersuchen und zerlegen", example: "Wir analysieren das Gedicht." },
      { id: "v3", pos: "ADJ", word: "prägnant", meaning: "kurz und treffend formuliert", example: "Eine prägnante Zusammenfassung." },
      { id: "v4", pos: "N", word: "das Argument", meaning: "Begründung für eine Behauptung", example: "Ein überzeugendes Argument." }
    ];
  }

  function getCurriculumPool(filterKeyword = "") {
    const rawMods =
      (typeof MODULES !== "undefined" && Array.isArray(MODULES) && MODULES) ||
      (typeof CURRICULUM_MODULES !== "undefined" && Array.isArray(CURRICULUM_MODULES) && CURRICULUM_MODULES) ||
      [];
    const extraBank =
      (typeof EXTRA_EXERCISES !== "undefined" && EXTRA_EXERCISES) ||
      (typeof TRAINING_DATA !== "undefined" && TRAINING_DATA) ||
      {};

    const pool = [];
    rawMods.forEach((m) => {
      const subs = m.subtopics || m.topics || [];
      subs.forEach((s) => {
        const matchKey = !filterKeyword || `${m.title} ${s.title}`.toLowerCase().includes(filterKeyword);
        if (!matchKey) return;
        const qs = [...(s.seedQuestions || s.questions || []), ...(Array.isArray(extraBank[s.id]) ? extraBank[s.id] : [])];
        qs.forEach((q) => {
          if (Array.isArray(q.options) && q.options.length >= 2) {
            const ans = typeof q.correct === "number" ? q.options[q.correct] : (q.answer || q.options[0]);
            pool.push({
              prompt: q.q || q.question,
              options: q.options.slice(),
              answer: String(ans),
              explanation: q.explanation || "",
              topic: s.title || m.title
            });
          }
        });
      });
    });
    return pool;
  }

  window.renderTrainingView = function renderTrainingView() {
    const container = document.getElementById("main-view");
    if (!container) return;

    if (!gameSession.activeGame) {
      container.innerHTML = `
        <div class="hero-banner">
          <div class="hero-left">
            <div class="hero-mascot">🎮</div>
            <div>
              <h1 class="hero-title">Trainings-Arena · 12 Lernspiele</h1>
              <p class="hero-subtitle">Trainiere 1.500 Gymnasium-Wörter und alle Grammatik-Module spielerisch mit XP-Belohnung.</p>
            </div>
          </div>
        </div>

        <div class="games-grid">
          ${GAMES_CATALOG.map(
            (g) => `
            <article class="game-card" onclick="startMiniGame('${g.id}')">
              <div class="game-card-icon">${g.icon}</div>
              <h3 class="game-card-title">${esc(g.title)}</h3>
              <p class="game-card-desc">${esc(g.desc)}</p>
              <div style="margin-top:auto; padding-top:8px;">
                <span class="duo-btn btn-blue btn-sm w-full">Spielen ▶</span>
              </div>
            </article>
          `
          ).join("")}
        </div>
      `;
      return;
    }

    const g = gameSession.activeGame;
    if (g.id === "memory") {
      renderMemoryStage(container, g);
      return;
    }

    if (gameSession.round >= gameSession.totalRounds) {
      const xpWon = gameSession.score * (g.id === "endboss" ? 20 : 12);
      container.innerHTML = `
        <div class="game-stage-box" style="text-align:center; padding:32px 20px;">
          <div style="font-size:54px; margin-bottom:10px;">🏆</div>
          <h2 style="margin:0 0 8px; font-size:24px; font-weight:900;">${esc(g.title)} beendet!</h2>
          <p style="font-size:15.5px; color:var(--text-muted); margin:0 0 20px;">
            Treffer: <strong>${gameSession.score} / ${gameSession.totalRounds}</strong> · Verdient: <strong>+${xpWon} XP</strong>
          </p>
          <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap;">
            <button type="button" class="duo-btn btn-green" onclick="startMiniGame('${g.id}')">Nochmal spielen 🔄</button>
            <button type="button" class="duo-btn btn-outline" onclick="exitMiniGame()">Alle 12 Spiele</button>
          </div>
        </div>
      `;
      return;
    }

    const t = gameSession.currentTask;
    container.innerHTML = `
      <div class="game-stage-box">
        <div class="game-stage-header">
          <div>
            <span class="pill-badge pill-blue">${g.icon} ${esc(g.title)}</span>
            <span class="pill-badge pill-green" style="margin-left:6px;">Punkte: ${gameSession.score}</span>
          </div>
          <div style="display:flex; align-items:center; gap:10px;">
            <span style="font-size:13px; font-weight:800; color:var(--text-muted);">Runde ${gameSession.round + 1} / ${gameSession.totalRounds}</span>
            <button type="button" class="duo-btn btn-outline btn-sm" onclick="exitMiniGame()">Beenden ✕</button>
          </div>
        </div>

        <div style="font-size:12px; font-weight:800; color:var(--text-muted); text-transform:uppercase; margin-bottom:6px;">
          ${esc(t.subtitle || "")}
        </div>
        <h3 style="margin:0 0 14px; font-size:19px; font-weight:900; line-height:1.4;">${esc(t.prompt)}</h3>

        <div class="game-options-grid">
          ${t.options
            .map((opt, idx) => {
              let cls = "game-option-btn";
              if (gameSession.answered) {
                if (opt === t.answer) cls += " correct";
                else if (opt === t.picked) cls += " wrong";
              }
              return `<button type="button" class="${cls}" onclick="answerMiniGameOption(${idx})" ${
                gameSession.answered ? "disabled" : ""
              }>${esc(opt)}</button>`;
            })
            .join("")}
        </div>

        ${
          gameSession.answered
            ? `<div class="exercise-feedback ${t.picked === t.answer ? "ok" : "err"}" style="margin-top:16px;">
                 ${
                   t.picked === t.answer
                     ? `✅ <strong>Richtig!</strong> ${esc(t.explanation || "")}`
                     : `❌ <strong>Nicht ganz.</strong> Richtige Antwort: <strong>${esc(t.answer)}</strong>. ${esc(t.explanation || "")}`
                 }
               </div>
               <div style="display:flex; justify-content:flex-end; margin-top:14px;">
                 <button type="button" class="duo-btn btn-blue" onclick="nextMiniGameRound()">Nächste Runde ➔</button>
               </div>`
            : ""
        }
      </div>
    `;
  };

  window.startMiniGame = function startMiniGame(gameId) {
    const g = GAMES_CATALOG.find((x) => x.id === gameId) || GAMES_CATALOG[0];
    gameSession.activeGame = g;
    gameSession.round = 0;
    gameSession.totalRounds = g.rounds;
    gameSession.score = 0;
    gameSession.answered = false;

    if (g.id === "memory") {
      initMemoryGame();
    } else {
      gameSession.currentTask = buildTaskForGame(g.id);
    }
    window.renderTrainingView();
  };

  window.exitMiniGame = function exitMiniGame() {
    gameSession.activeGame = null;
    window.renderTrainingView();
  };

  window.answerMiniGameOption = function answerMiniGameOption(idx) {
    if (gameSession.answered || !gameSession.currentTask) return;
    const t = gameSession.currentTask;
    const chosen = t.options[idx];
    t.picked = chosen;
    gameSession.answered = true;

    if (chosen === t.answer) {
      gameSession.score += 1;
      const pts = gameSession.activeGame.id === "endboss" ? 20 : 12;
      if (typeof window.awardXP === "function") window.awardXP(pts);
    } else if (typeof window.recordWeakness === "function") {
      window.recordWeakness({
        topic: gameSession.activeGame.title,
        question: t.prompt,
        answer: t.answer,
        explanation: t.explanation || ""
      });
    }
    window.renderTrainingView();
  };

  window.nextMiniGameRound = function nextMiniGameRound() {
    gameSession.round += 1;
    gameSession.answered = false;
    if (gameSession.round < gameSession.totalRounds) {
      gameSession.currentTask = buildTaskForGame(gameSession.activeGame.id);
    }
    window.renderTrainingView();
  };

  function buildTaskForGame(gameId) {
    const vocab = getVocabPool();

    if (gameId === "artikel") {
      const nouns = vocab.filter((v) => /^(der|die|das)\s+/i.test(v.word));
      const item = nouns[Math.floor(Math.random() * nouns.length)] || { word: "das Argument", meaning: "Begründung" };
      const match = item.word.match(/^(der|die|das)\s+(.+)$/i);
      const art = match ? match[1].toLowerCase() : "das";
      const bare = match ? match[2] : item.word;
      return {
        subtitle: "Welcher bestimmte Artikel passt?",
        prompt: `___ ${bare} (${item.meaning})`,
        options: ["der", "die", "das"],
        answer: art,
        explanation: `Korrekt heißt es: „${art} ${bare}“.`
      };
    }

    if (gameId === "wortart") {
      const posLabels = { N: "Nomen", V: "Verb", ADJ: "Adjektiv", ADV: "Adverb", KONJ: "Konjunktion", PRÄP: "Präposition" };
      const valid = vocab.filter((v) => posLabels[v.pos]);
      const item = valid[Math.floor(Math.random() * valid.length)] || vocab[0];
      const correctLabel = posLabels[item.pos] || "Nomen";
      const distractors = shuffleArr(Object.values(posLabels).filter((x) => x !== correctLabel)).slice(0, 3);
      return {
        subtitle: "Bestimme die Wortart",
        prompt: `Zu welcher Wortart gehört „${item.word}“?`,
        options: shuffleArr([correctLabel, ...distractors]),
        answer: correctLabel,
        explanation: `„${item.word}“ ist ein ${correctLabel} (${item.meaning}).`
      };
    }

    if (gameId === "wahrfalsch") {
      const a = vocab[Math.floor(Math.random() * vocab.length)];
      const b = vocab[Math.floor(Math.random() * vocab.length)];
      const isTrue = Math.random() > 0.45;
      const shownMeaning = isTrue ? a.meaning : b.meaning;
      const reallyTrue = shownMeaning === a.meaning;
      return {
        subtitle: "Stimmt diese Erklärung?",
        prompt: `„${a.word}“ bedeutet: „${shownMeaning}“`,
        options: ["Stimmt (Wahr)", "Stimmt nicht (Falsch)"],
        answer: reallyTrue ? "Stimmt (Wahr)" : "Stimmt nicht (Falsch)",
        explanation: `„${a.word}“ bedeutet: ${a.meaning}.`
      };
    }

    if (gameId === "luecke") {
      const candidates = vocab.filter((v) => v.example && v.word.split(" ").length <= 2);
      const item = candidates[Math.floor(Math.random() * candidates.length)] || vocab[0];
      const bareWord = item.word.replace(/^(der|die|das)\s+/i, "");
      const masked = item.example.replace(new RegExp(bareWord.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i"), "______");
      const others = shuffleArr(vocab.filter((x) => x.id !== item.id))
        .slice(0, 3)
        .map((x) => x.word.replace(/^(der|die|das)\s+/i, ""));
      return {
        subtitle: `Bedeutung: ${item.meaning}`,
        prompt: masked !== item.example ? masked : `Welches Wort passt zu: „${item.meaning}“?`,
        options: shuffleArr([bareWord, ...others]),
        answer: bareWord,
        explanation: `Vollständiger Satz: „${item.example}“`
      };
    }

    if (gameId === "anagramm") {
      const candidates = vocab.filter((v) => {
        const w = v.word.replace(/^(der|die|das)\s+/i, "");
        return w.length >= 6 && w.length <= 12 && !w.includes(" ");
      });
      const item = candidates[Math.floor(Math.random() * candidates.length)] || { word: "Argument", meaning: "Begründung" };
      const clean = item.word.replace(/^(der|die|das)\s+/i, "");
      const scrambled = shuffleArr(clean.split("")).join(" · ").toUpperCase();
      const others = shuffleArr(candidates.filter((x) => x.id !== item.id))
        .slice(0, 3)
        .map((x) => x.word.replace(/^(der|die|das)\s+/i, ""));
      return {
        subtitle: `Hinweis: ${item.meaning}`,
        prompt: `Entziffere das Wort: ${scrambled}`,
        options: shuffleArr([clean, ...others]),
        answer: clean,
        explanation: `Gesucht war „${clean}“.`
      };
    }

    if (gameId === "grammatik" || gameId === "konjunktiv" || gameId === "komma" || gameId === "endboss") {
      const kw = gameId === "konjunktiv" ? "konjunktiv" : gameId === "komma" ? "komma" : "";
      const cPool = getCurriculumPool(kw);
      const fallbackPool = cPool.length > 0 ? cPool : getCurriculumPool("");
      if (fallbackPool.length > 0 && (gameId !== "endboss" || Math.random() > 0.45)) {
        const q = fallbackPool[Math.floor(Math.random() * fallbackPool.length)];
        return {
          subtitle: q.topic,
          prompt: q.prompt,
          options: q.options,
          answer: q.answer,
          explanation: q.explanation
        };
      }
    }

    // Standard: Vokabel-Duell / Ausdruck & Stil
    const item = vocab[Math.floor(Math.random() * vocab.length)];
    const distractors = shuffleArr(vocab.filter((v) => v.id !== item.id))
      .slice(0, 3)
      .map((v) => v.meaning);
    return {
      subtitle: "Wortschatz-Check",
      prompt: `Was bedeutet „${item.word}“?`,
      options: shuffleArr([item.meaning, ...distractors]),
      answer: item.meaning,
      explanation: `Beispiel: „${item.example}“`
    };
  }

  // --------------------------------------------------------------------------
  // Memory-Spiel (6 Paare)
  // --------------------------------------------------------------------------
  function initMemoryGame() {
    const vocab = shuffleArr(getVocabPool()).slice(0, 6);
    const cards = [];
    vocab.forEach((v, idx) => {
      cards.push({ pairId: idx, text: v.word, flipped: false, matched: false });
      cards.push({ pairId: idx, text: v.meaning, flipped: false, matched: false });
    });
    gameSession.memoryCards = shuffleArr(cards);
    gameSession.flippedIndices = [];
    gameSession.matchedPairs = 0;
    gameSession.lockBoard = false;
  }

  function renderMemoryStage(container, g) {
    const done = gameSession.matchedPairs >= 6;
    container.innerHTML = `
      <div class="game-stage-box">
        <div class="game-stage-header">
          <div>
            <span class="pill-badge pill-blue">${g.icon} ${esc(g.title)}</span>
            <span class="pill-badge pill-green" style="margin-left:6px;">Paare: ${gameSession.matchedPairs} / 6</span>
          </div>
          <button type="button" class="duo-btn btn-outline btn-sm" onclick="exitMiniGame()">Beenden ✕</button>
        </div>

        ${
          done
            ? `<div style="text-align:center; padding:24px 10px;">
                 <div style="font-size:48px; margin-bottom:8px;">🎉</div>
                 <h3 style="margin:0 0 8px; font-size:21px; font-weight:900;">Alle 6 Paare gefunden! (+60 XP)</h3>
                 <button type="button" class="duo-btn btn-green" onclick="startMiniGame('memory')">Neue Runde 🔄</button>
               </div>`
            : `<div class="memory-grid">
                 ${gameSession.memoryCards
                   .map((c, idx) => {
                     const cls = c.matched ? "memory-tile matched" : c.flipped ? "memory-tile flipped" : "memory-tile";
                     return `<button type="button" class="${cls}" onclick="flipMemoryCard(${idx})">
                       ${c.flipped || c.matched ? esc(c.text) : "❓"}
                     </button>`;
                   })
                   .join("")}
               </div>`
        }
      </div>
    `;
  }

  window.flipMemoryCard = function flipMemoryCard(idx) {
    if (gameSession.lockBoard) return;
    const card = gameSession.memoryCards[idx];
    if (!card || card.flipped || card.matched) return;

    card.flipped = true;
    gameSession.flippedIndices.push(idx);
    window.renderTrainingView();

    if (gameSession.flippedIndices.length === 2) {
      const [i1, i2] = gameSession.flippedIndices;
      const c1 = gameSession.memoryCards[i1];
      const c2 = gameSession.memoryCards[i2];
      gameSession.lockBoard = true;

      if (c1.pairId === c2.pairId) {
        setTimeout(() => {
          c1.matched = true;
          c2.matched = true;
          gameSession.matchedPairs += 1;
          gameSession.flippedIndices = [];
          gameSession.lockBoard = false;
          if (typeof window.awardXP === "function") window.awardXP(10);
          window.renderTrainingView();
        }, 350);
      } else {
        setTimeout(() => {
          c1.flipped = false;
          c2.flipped = false;
          gameSession.flippedIndices = [];
          gameSession.lockBoard = false;
          window.renderTrainingView();
        }, 850);
      }
    }
  };
})();

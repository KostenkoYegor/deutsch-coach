// ============================================================================
// Daniel DeutschCoach · Trainings-Aggregator (60 Themen × 30 Trainings à 10)
// ============================================================================

(function () {
  "use strict";

  const TOTAL_TRAININGS = 30;
  const QUESTIONS_PER_TRAINING = 10;

  function seededHash(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function shuffleWithSeed(arr, seed) {
    const copy = arr.slice();
    let s = seed >>> 0;
    for (let i = copy.length - 1; i > 0; i--) {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      const j = s % (i + 1);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function normalizeQuestion(raw, subId, trainingIndex, qIndex) {
    const q = Object.assign({}, raw);
    q.id = `${subId}_t${trainingIndex}_q${qIndex + 1}`;
    q.trainingIndex = trainingIndex;
    q.topic = q.topic || subId;
    q.hint = q.hint || (q.rule ? `Tipp: ${q.rule}` : "Lies den Satz genau durch und prüfe die Regel.");

    if (q.type === "mc" && Array.isArray(q.options)) {
      const correctText = q.options[q.correct || 0];
      const uniqueOptions = [];
      for (const opt of q.options) {
        if (!uniqueOptions.includes(opt)) uniqueOptions.push(opt);
      }
      if (!uniqueOptions.includes(correctText)) uniqueOptions.unshift(correctText);
      const shuffled = shuffleWithSeed(uniqueOptions, seededHash(q.id + "_opts"));
      q.options = shuffled;
      q.correct = shuffled.indexOf(correctText);
    }

    if (q.type === "words" && Array.isArray(q.words)) {
      const correctSentence = q.answer || q.words.join(" ");
      let scrambled = shuffleWithSeed(q.words, seededHash(q.id + "_words"));
      if (scrambled.join(" ") === correctSentence && q.words.length > 1) {
        scrambled = scrambled.slice(1).concat(scrambled.slice(0, 1));
      }
      q.scrambled = scrambled;
      q.answer = correctSentence;
    }

    return q;
  }

  function buildTrainingSession(subId, trainingIndex = 1) {
    const safeRound = Math.max(1, Math.min(TOTAL_TRAININGS, Number(trainingIndex) || 1));
    const bank = (window.TRAINING_BANKS && window.TRAINING_BANKS[subId]) || [];

    if (!bank.length) {
      return Array.from({ length: QUESTIONS_PER_TRAINING }, (_, idx) => ({
        id: `${subId}_t${safeRound}_q${idx + 1}`,
        trainingIndex: safeRound,
        topic: subId,
        type: "mc",
        prompt: `Übung ${idx + 1} (${safeRound}/${TOTAL_TRAININGS}): Wähle die richtige Form.`,
        options: ["korrekte Form", "falsche Form A", "falsche Form B", "falsche Form C"],
        correct: 0,
        rule: "Prüfe Wortart, Satzbau oder Rechtschreibregel.",
        hint: "Prüfe die Regel im Theorie-Tab."
      }));
    }

    const roundLevel = safeRound <= 10 ? 1 : safeRound <= 20 ? 2 : 3;
    const hasLevels = bank.some((item) => [1, 2, 3].includes(Number(item.level)));
    const ordered = hasLevels
      ? shuffleWithSeed(bank.filter((item) => Number(item.level) === roundLevel), seededHash(`${subId}_round_${safeRound}_level_${roundLevel}`))
        .concat(shuffleWithSeed(bank.filter((item) => Number(item.level) !== roundLevel), seededHash(`${subId}_round_${safeRound}_fallback_${roundLevel}`)))
      : shuffleWithSeed(bank, seededHash(`${subId}_round_${safeRound}`));
    const usedPrompts = new Set();
    const chosen = [];

    for (const item of ordered) {
      const key = `${item.type}::${item.prompt}`;
      if (!usedPrompts.has(key)) {
        usedPrompts.add(key);
        chosen.push(item);
      }
      if (chosen.length === QUESTIONS_PER_TRAINING) break;
    }

    for (const item of ordered) {
      if (chosen.length >= QUESTIONS_PER_TRAINING) break;
      if (!chosen.includes(item)) chosen.push(item);
    }

    return chosen.map((q, idx) => normalizeQuestion(q, subId, safeRound, idx));
  }

  function getBankSize(subId) {
    const bank = (window.TRAINING_BANKS && window.TRAINING_BANKS[subId]) || [];
    return bank.length;
  }

  window.TrainingAggregator = {
    TOTAL_TRAININGS,
    QUESTIONS_PER_TRAINING,
    buildTrainingSession,
    getBankSize
  };
})();

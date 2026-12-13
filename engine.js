function getModulesByGrade(gradeKey) {
  if (typeof MODULES === "undefined" || !Array.isArray(MODULES)) return [];
  const target = gradeKey === "kl6" || gradeKey === "6" ? "6" : "7";
  return MODULES.filter((m) => String(m.grade) === target).map((m) => ({
    ...m,
    goal: m.goal || m.subtitle || "",
    subtopics: (m.subtopics || []).map((s) => ({
      ...s,
      focus: s.focus || s.subtitle || "",
      rule: s.rule || (s.theory && s.theory.rule) || "",
      example:
        s.example ||
        (s.theory && Array.isArray(s.theory.examples) && s.theory.examples[0] && s.theory.examples[0].ok) ||
        ""
    }))
  }));
}

function findSubtopicById(subId) {
  if (typeof MODULES === "undefined" || !Array.isArray(MODULES)) return null;
  for (const rawMod of MODULES) {
    const mod = { ...rawMod, goal: rawMod.goal || rawMod.subtitle || "" };
    for (const rawSub of rawMod.subtopics || []) {
      if (rawSub.id === subId) {
        const sub = {
          ...rawSub,
          focus: rawSub.focus || rawSub.subtitle || "",
          rule: rawSub.rule || (rawSub.theory && rawSub.theory.rule) || "",
          example:
            rawSub.example ||
            (rawSub.theory && Array.isArray(rawSub.theory.examples) && rawSub.theory.examples[0] && rawSub.theory.examples[0].ok) ||
            ""
        };
        return { mod, sub };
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
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(String(text || ""));
  utter.lang = "de-DE";
  window.speechSynthesis.speak(utter);
};

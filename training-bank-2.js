// ============================================================================
// Daniel DeutschCoach · Trainingsbank 2 (Klasse 7, Module 6–10)
// 17 Unterthemen × 300 Aufgaben = 5.100 Aufgaben (30 Trainings à 10 Fragen)
// ============================================================================

(function () {
  "use strict";

  window.TRAINING_BANKS = window.TRAINING_BANKS || {};

  function answerText(question) {
    if (question.answer !== undefined && question.answer !== null) return String(question.answer);
    if (Array.isArray(question.options)) return String(question.options[question.correct || 0] || "");
    return "";
  }

  function normalizeBankQuestion(question, peers, fallbackPool) {
    const shouldBeMultipleChoice = question.type === "mc" || question.type === "gap";
    if (!shouldBeMultipleChoice) return question;

    const wasGap = question.type === "gap";
    const answer = answerText(question);
    const values = [answer, ...(Array.isArray(question.options) ? question.options : [])];
    peers.slice(0, 64).forEach((peer) => {
      const peerAnswer = answerText(peer);
      if (peerAnswer) values.push(peerAnswer);
      if (Array.isArray(peer.options)) values.push(...peer.options);
    });
    (Array.isArray(fallbackPool) ? fallbackPool : []).slice(0, 64).forEach((value) => {
      if (value !== undefined && value !== null) values.push(String(value));
    });

    const seen = new Set();
    let options = values.filter((value) => {
      if (value === undefined || value === null) return false;
      const text = String(value).trim();
      const key = text.toLocaleLowerCase("de-DE").replace(/\s+/g, " ");
      if (!text || !key || seen.has(key)) return false;
      seen.add(key);
      return true;
    }).slice(0, 4);

    const promptChoiceMatch = String(question.prompt || "").match(/\b[„“"]?([A-Za-zÄÖÜäöüß-]+)[“”"]?\s+oder\s+[„“"]?([A-Za-zÄÖÜäöüß-]+)[“”"]?(?=[?!:,\s])/i);
    if (promptChoiceMatch && [promptChoiceMatch[1], promptChoiceMatch[2]].some((option) =>
      option.toLocaleLowerCase("de-DE") === answer.toLocaleLowerCase("de-DE")
    )) {
      const paired = [promptChoiceMatch[1], promptChoiceMatch[2]];
      const pairedSeen = new Set();
      options = paired.concat(values).filter((value) => {
        if (value === undefined || value === null) return false;
        const text = String(value).trim();
        const key = text.toLocaleLowerCase("de-DE").replace(/\s+/g, " ");
        if (!text || !key || pairedSeen.has(key)) return false;
        pairedSeen.add(key);
        return true;
      }).slice(0, 4);
    }

    if (answer && !options.some((option) => option.toLocaleLowerCase("de-DE") === answer.toLocaleLowerCase("de-DE"))) {
      options.unshift(answer);
      options.length = Math.min(options.length, 4);
    }
    ["keine der genannten", "keine Angabe", "alle genannten"].forEach((filler) => {
      if (options.length >= 4) return;
      if (!options.some((option) => option.toLocaleLowerCase("de-DE") === filler.toLocaleLowerCase("de-DE")) &&
        filler.toLocaleLowerCase("de-DE") !== answer.toLocaleLowerCase("de-DE")) {
        options.push(filler);
      }
    });

    question.type = "mc";
    if (wasGap) question.tapSelect = true;
    question.answer = answer || options[0] || "";
    question.options = options;
    question.correct = options.findIndex((option) =>
      option.toLocaleLowerCase("de-DE").replace(/\s+/g, " ") === question.answer.toLocaleLowerCase("de-DE").replace(/\s+/g, " ")
    );
    question.prompt = String(question.prompt || "").replace(/\s*\([^()]*\/[^()]*\)\s*/g, " ");
    const escapedAnswer = question.answer.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    if (escapedAnswer && !/_{2,}/.test(question.prompt)) {
      const wordPattern = new RegExp(`(^|[^A-Za-zÄÖÜäöüß0-9])${escapedAnswer}(?=$|[^A-Za-zÄÖÜäöüß0-9])`, "i");
      question.prompt = question.prompt.replace(/[„“"]([^„“”"]+)[“”"]/g, (quoted) =>
        quoted.replace(wordPattern, "$1___")
      );
    }
    question.prompt = question.prompt.replace(/\s{2,}/g, " ").trim();
    return question;
  }

  function build300(subId, items, templates) {
    const out = [];
    const generated = templates.map((template, templateIndex) =>
      items.map((item, itemIndex) => template(item, itemIndex, templateIndex))
    );
    const fallbackPool = [];
    const fallbackSeen = new Set();
    generated.forEach((row) => row.forEach((candidate) => {
      const candidateAnswer = answerText(candidate);
      [candidateAnswer, ...(Array.isArray(candidate.options) ? candidate.options : [])].forEach((value) => {
        if (value === undefined || value === null) return;
        const text = String(value).trim();
        const key = text.toLocaleLowerCase("de-DE").replace(/\s+/g, " ");
        if (!text || fallbackSeen.has(key)) return;
        fallbackSeen.add(key);
        fallbackPool.push(text);
      });
    }));
    for (let t = 0; t < templates.length; t++) {
      for (let i = 0; i < items.length; i++) {
        const sourceQuestion = generated[t][i];
        const q = normalizeBankQuestion(sourceQuestion, [], fallbackPool);
        q.id = `${subId}_r${t * 3 + Math.floor(i / 10) + 1}_q${(i % 10) + 1}`;
        out.push(q);
      }
    }
    return out;
  }

  function buildTiered300(subId, topic, tiers) {
    const prompts = [
      "Welche Fassung ist korrekt?",
      "Prüfe die Regel und trage die passende Lösung ein:",
      "Stelle die Wörter zu einem fehlerfreien Satz zusammen:",
      "Wähle den Satz ohne Fehler:",
      "Ergänze die gesuchte Form:",
      "Ordne den Beispielsatz richtig:",
      "Welche Lösung passt zur Situation?",
      "Nenne die passende Form:",
      "Baue den vollständigen Satz:",
      "Entscheide dich für die richtige Variante:"
    ];
    const out = [];
    tiers.forEach((items, level) => {
      items.forEach((item, index) => {
        for (let template = 0; template < 10; template++) {
          const sourceType = template % 3 === 0 ? "mc" : template % 3 === 1 ? "gap" : "words";
          const type = sourceType === "gap" ? "mc" : sourceType;
          const q = {
            id: `${subId}_l${level + 1}_q${template * 10 + index + 1}`,
            type,
            topic,
            level: level + 1,
            ...(sourceType === "gap" ? { tapSelect: true } : {}),
            prompt: sourceType === "gap"
              ? `Welche vollständige Satzfassung passt? ${item.mcPrompt || item.focus}`
              : type === "words"
              ? `${prompts[template]} ${item.focus}`
              : `${prompts[template]} ${item.mcPrompt || item.focus}`,
            rule: item.rule,
            explanation: item.rule
          };
          if (sourceType === "gap") {
            q.answer = item.sentence;
            q.options = item.options;
            q.correct = 0;
          } else if (type === "mc") {
            q.answer = item.sentence;
            q.options = item.options;
            q.correct = 0;
          } else {
            q.words = item.sentence.split(" ");
            q.answer = item.sentence;
          }
          normalizeBankQuestion(q, []);
          out.push(q);
        }
      });
    });
    return out;
  }

  const modalItem = (sentence, answer, focus, rule, ...wrongSentences) =>
    ({ sentence, answer, focus, mcPrompt: `Welche vollständige Satzfassung passt? ${focus}`, rule, options: [sentence, ...wrongSentences] });

  // --------------------------------------------------------------------------
  // MODUL 6: Konjunktiv II (k7-m06-s1, s2, s3)
  // --------------------------------------------------------------------------
  const M06_S1_ITEMS = [
    ["wissen", "wüsste", "wusste", "weiß", "Wenn er das doch nur ___ !"],
    ["sein", "wäre", "war", "ist", "Wenn heute doch schon Freitag ___ !"],
    ["haben", "hätte", "hatte", "hat", "Wenn ich bloß mehr Zeit ___ !"],
    ["kommen", "käme", "kam", "kommt", "Wenn der Bus jetzt pünktlich ___ , wären wir froh."],
    ["gehen", "ginge", "ging", "geht", "Wenn das alles so leicht ___ , bräuchte man nicht üben."],
    ["geben", "gäbe", "gab", "gibt", "Wenn es doch nur mehr Sonne ___ !"],
    ["nehmen", "nähme", "nahm", "nimmt", "An deiner Stelle ___ ich den schnelleren Zug."],
    ["sehen", "sähe", "sah", "sieht", "Wenn er den Fehler sofort ___ , könnte er ihn korrigieren."],
    ["fahren", "führe", "fuhr", "fährt", "Wenn der Zug früher ___ , kämen wir pünktlich an."],
    ["laufen", "liefe", "lief", "läuft", "Wenn das Training besser ___ , wäre der Trainer zufrieden."],
    ["tragen", "trüge", "trug", "trägt", "Ohne Hilfe ___ niemand diese schwere Kiste allein."],
    ["schlafen", "schliefe", "schlief", "schläft", "Bei diesem Lärm ___ kein Mensch ruhig ein."],
    ["halten", "hielte", "hielt", "hält", "Wenn das Seil nicht ___ , wäre es gefährlich."],
    ["lassen", "ließe", "ließ", "lässt", "Wenn sich das Problem schnell lösen ___ , wäre es super."],
    ["bleiben", "bliebe", "blieb", "bleibt", "Wenn das Wetter so schön ___ , könnten wir grillen."],
    ["fliegen", "flöge", "flog", "fliegt", "Wenn ich ein Vogel ___ , flöge ich über die Berge."],
    ["ziehen", "zöge", "zog", "zieht", "Wenn er in unsere Stadt ___ , sähen wir uns öfter."],
    ["finden", "fände", "fand", "findet", "Ich ___ es toll, wenn du mit ins Stadion kämst."],
    ["gewinnen", "gewänne", "gewann", "gewinnt", "Wenn unsere Mannschaft heute ___ , stünde sie im Finale."],
    ["beginnen", "begänne", "begann", "begann (Ind.)", "Wenn das Konzert früher ___ , kämen wir nicht zu spät."],
    ["sprechen", "spräche", "sprach", "spricht", "Wenn sie langsamer ___ , verstünde man jedes Wort."],
    ["lesen", "läse", "las", "liest", "Wenn Daniel mehr Bücher ___ , fielen ihm Aufsätze leichter."],
    ["helfen", "hälfe", "half", "hilft", "Wenn mir jemand bei den Vokabeln ___ , ginge es schneller."],
    ["treffen", "träfe", "traf", "trifft", "Wenn der Stürmer das Tor ___ , lägen wir vorn."],
    ["bieten", "böte", "bot", "bietet", "Wenn sich eine gute Gelegenheit ___ , griffe ich zu."],
    ["schließen", "schlösse", "schloss", "schließt", "Wenn das Fenster richtig ___ , zöge es hier nicht so."],
    ["bringen", "brächte", "brachte", "bringt", "Wenn du deinen Ball mit___ , könnten wir spielen."],
    ["denken", "dächte", "dachte", "denkt", "Wer ___ schon an so eine raffinierte Lösung?"],
    ["tun", "täte", "tat", "tut", "Ein wenig Ruhe ___ dir nach dem Lauf sicher gut."],
    ["stehen", "stünde", "stand", "steht", "Wenn mein Rad nicht im Keller ___ , führe ich los."]
  ];

  const M06_S1_TEMPLATES = [
    (it) => ({ type: "mc", topic: "Starke Verben Konjunktiv II", prompt: `Ergänze den Konjunktiv II (${it[0]}): „${it[4]}“`, options: [it[1], it[2], it[3], "würde " + it[0]], correct: 0, rule: `Präteritumstamm von „${it[0]}“ (${it[2]}) + Umlaut + -e = „${it[1]}“.` }),
    (it) => ({ type: "gap", topic: "Starke Verben Konjunktiv II", prompt: `Setze die passende Konjunktiv-II-Form von „${it[0]}“ ein: „${it[4]}“`, answer: it[1], rule: `Echter Konjunktiv II von „${it[0]}“ = „${it[1]}“.` }),
    (it) => ({ type: "mc", topic: "Starke Verben Konjunktiv II", prompt: `Wie lautet die direkte Konjunktiv-II-Form (3. Pers. Sg.) von „${it[0]}“?`, options: [it[1], it[2], it[3], it[0]], correct: 0, rule: `Ableitung vom Präteritum „${it[2]}“ → „${it[1]}“.` }),
    (it) => ({ type: "mc", topic: "Starke Verben Konjunktiv II", prompt: `Korrigiere den Indikativ im Irrealis: „${it[4].replace("___", it[2])}“`, options: [it[1], it[2], it[3], "Kein Fehler"], correct: 0, rule: `Unwirkliche Bedingung verlangt Konjunktiv II: „${it[1]}“.` }),
    (it) => ({ type: "gap", topic: "Starke Verben Konjunktiv II", prompt: `Bilde den Konjunktiv II (${it[0]}): „${it[4]}“`, answer: it[1], rule: `Konjunktiv II: „${it[1]}“.` }),
    (it) => ({ type: "mc", topic: "Starke Verben Konjunktiv II", prompt: `Welche Verbform gehört in diesen Wunsch-/Bedingungssatz? „${it[4]}“`, options: [it[1], it[2], it[3], it[0]], correct: 0, rule: `Konjunktiv II von „${it[0]}“ = „${it[1]}“.` }),
    (it) => ({ type: "mc", topic: "Starke Verben Konjunktiv II", prompt: `Prüfe den Umlaut im Konjunktiv II (${it[0]}):`, options: [it[1], it[2], it[3], it[1].replace(/[äöü]/g, "a")], correct: 0, rule: `Starke Verben bilden den Konjunktiv II mit Umlaut: „${it[1]}“.` }),
    (it) => ({ type: "gap", topic: "Starke Verben Konjunktiv II", prompt: `Ergänze fehlerfrei: „${it[4]}“`, answer: it[1], rule: `Konjunktiv II: „${it[1]}“.` }),
    (it) => ({ type: "mc", topic: "Starke Verben Konjunktiv II", prompt: "Welcher Satz steht korrekt im Konjunktiv II?", options: [it[4].replace("___", it[1]), it[4].replace("___", it[2]), it[4].replace("___", it[3]), it[4].replace("___", it[0])], correct: 0, rule: `Korrekte Form: „${it[1]}“.` }),
    (it) => ({ type: "gap", topic: "Starke Verben Konjunktiv II", prompt: `Abschlusstest Konjunktiv II: „${it[4]}“`, answer: it[1], rule: `Konjunktiv II von „${it[0]}“ = „${it[1]}“.` })
  ];

  const M06_S2_ITEMS = [
    ["hätte / würde", "haben würde / würde", "hatte / werde", "Wenn ich mehr Zeit ___, ___ ich noch ein Buch lesen."],
    ["wäre / würde", "sein würde / würde", "war / werde", "Wenn das Wetter besser ___, ___ wir im See schwimmen."],
    ["könnte / würde", "können würde / würde", "konnte / werde", "Wenn ich fliegen ___, ___ ich die ganze Welt bereisen."],
    ["müsste / würde", "müssen würde / würde", "musste / werde", "Wenn ich nicht üben ___, ___ ich jetzt Fußball spielen."],
    ["dürfte / würde", "dürfen würde / würde", "durfte / werde", "Wenn ich länger aufbleiben ___, ___ ich den Film zu Ende schauen."],
    ["hätte / würde", "haben würde / würde", "hatte / werde", "Wenn wir ein Boot ___, ___ wir über den See rudern."],
    ["wäre / würde", "sein würde / würde", "war / werde", "Wenn der Weg nicht so weit ___, ___ ich zu Fuß gehen."],
    ["könnte / würde", "können würde / würde", "konnte / werde", "Wenn Daniel zaubern ___, ___ er alle Hausaufgaben weghexen."],
    ["hätte / würde", "haben würde / würde", "hatte / werde", "Wenn Mia einen Hund ___, ___ sie täglich mit ihm spazieren."],
    ["wäre / würde", "sein würde / würde", "war / werde", "Wenn heute Sonntag ___, ___ niemand zur Schule fahren."],
    ["könnte / würde", "können würde / würde", "konnte / werde", "Wenn du mir helfen ___, ___ ich dir sehr danken."],
    ["hätte / würde", "haben würde / würde", "hatte / werde", "Wenn wir Ferien ___, ___ wir in die Berge reisen."],
    ["wäre / würde", "sein würde / würde", "war / werde", "Wenn das Rätsel leichter ___, ___ es jeder sofort lösen."],
    ["müsste / würde", "müssen würde / würde", "musste / werde", "Wenn ich nicht aufräumen ___, ___ ich meine Freunde treffen."],
    ["dürfte / würde", "dürfen würde / würde", "durfte / werde", "Wenn wir im Unterricht reden ___, ___ es zu laut werden."],
    ["könnte", "würde können", "konnte", "___ du mir bitte kurz dein Lineal leihen?"],
    ["würdest", "tust", "wirst", "___ du mir bitte die Tür aufhalten?"],
    ["hätte", "würde haben", "hatte", "Ich ___ gern eine Kugel Schokoladeneis."],
    ["wäre", "würde sein", "war", "Es ___ sehr nett, wenn du pünktlich kämst."],
    ["könnten", "würden können", "konnten", "___ wir die Aufgabe noch einmal zusammen besprechen?"],
    ["müsste", "würde müssen", "musste", "Eigentlich ___ ich jetzt Vokabeln wiederholen."],
    ["dürfte", "würde dürfen", "durfte", "___ ich bitte kurz ans Fenster gehen und lüften?"],
    ["sollte", "würde sollen", "sollte (Ind.)", "Man ___ vor einer Klassenarbeit ausreichend schlafen."],
    ["wären", "würden sein", "waren", "Ohne deine Hilfe ___ wir nie rechtzeitig fertig geworden."],
    ["hätten", "würden haben", "hatten", "Wenn wir einen Kompass ___, fänden wir den Weg sofort."],
    ["könnte", "würde können", "konnte", "Mit etwas Glück ___ unser Team den Pokal holen."],
    ["würde", "täte", "wird", "An deiner Stelle ___ ich den Lehrer direkt fragen."],
    ["wäre", "würde sein", "war", "Das ___ wirklich eine großartige Überraschung!"],
    ["hätte", "würde haben", "hatte", "Wer ___ gedacht, dass das Experiment so gut gelingt?"],
    ["könntest", "würdest können", "konntest", "___ du mir bitte den Stift herüberreichen?"]
  ];

  const M06_S2_TEMPLATES = [
    (it) => ({ type: "mc", topic: "würde vs. Originalform", prompt: `Wähle die stilistisch richtige Form: „${it[3]}“`, options: [it[0], it[1], it[2], "Beides falsch"], correct: 0, rule: "Bei „sein, haben, können, müssen, dürfen“ nutzt man immer die Originalform (wäre, hätte, könnte) statt „würde“." }),
    (it) => ({ type: "mc", topic: "würde vs. Originalform", prompt: `Vermeide unschönes „würde“ bei Hilfs-/Modalverben: „${it[3]}“`, options: [it[0], it[1], it[2], "nur Indikativ"], correct: 0, rule: `Stilistisch richtig im Gymnasium: „${it[0]}“.` }),
    (it) => ({ type: "gap", topic: "würde vs. Originalform", prompt: `Ergänze die passende Konjunktiv-II-Form (${it[0]}): „${it[3]}“`, answer: it[0], rule: `Originalform bei Hilfs-/Modalverb: „${it[0]}“.` }),
    (it) => ({ type: "mc", topic: "würde vs. Originalform", prompt: "Welche Formulierung klingt im Aufsatz am besten?", options: [it[0], it[1], it[2], "würde getan haben"], correct: 0, rule: "Kein „würde sein / würde haben / würde können“ verwenden." }),
    (it) => ({ type: "mc", topic: "würde vs. Originalform", prompt: `Prüfe den Bedingungs-/Höflichkeitssatz: „${it[3]}“`, options: [it[0], it[1], it[2], "Kein Konjunktiv"], correct: 0, rule: `Richtige Kombination: „${it[0]}“.` }),
    (it) => ({ type: "gap", topic: "würde vs. Originalform", prompt: `Setze ein (${it[0]}): „${it[3]}“`, answer: it[0], rule: `Korrekt: „${it[0]}“.` }),
    (it) => ({ type: "mc", topic: "würde vs. Originalform", prompt: `Korrigiere den Stilfehler: „${it[3].replace("___", it[1].split(" / ")[0])}“`, options: [it[0], it[1], it[2], "Kein Fehler"], correct: 0, rule: `Statt „${it[1]}“ verwendet man „${it[0]}“.` }),
    (it) => ({ type: "mc", topic: "würde vs. Originalform", prompt: `Wähle die standardsprachliche Lösung: „${it[3]}“`, options: [it[0], it[1], it[2], "werde"], correct: 0, rule: `Originalform im Konjunktiv II: „${it[0]}“.` }),
    (it) => ({ type: "gap", topic: "würde vs. Originalform", prompt: `Stil-Check Konjunktiv II: „${it[3]}“`, answer: it[0], rule: `Lösung: „${it[0]}“.` }),
    (it) => ({ type: "mc", topic: "würde vs. Originalform", prompt: "Abschlusstest Stilistik Konjunktiv II:", options: [it[0], it[1], it[2], "würde gewesen sein"], correct: 0, rule: `Korrekt: „${it[0]}“.` })
  ];

  const M06_S3_ITEMS = [
    [["Wenn", "doch", "schon", "Wochenende", "wäre!"], "Wäre doch schon Wochenende!"],
    [["Wenn", "ich", "bloß", "mehr", "Zeit", "hätte!"], "Hätte ich bloß mehr Zeit!"],
    [["Wenn", "das", "Wetter", "doch", "sonnig", "wäre!"], "Wäre das Wetter doch sonnig!"],
    [["Wenn", "er", "doch", "nur", "pünktlich", "käme!"], "Käme er doch nur pünktlich!"],
    [["Wenn", "wir", "doch", "schon", "Ferien", "hätten!"], "Hätten wir doch schon Ferien!"],
    [["Wenn", "ich", "dieses", "Rätsel", "doch", "wüsste!"], "Wüsste ich dieses Rätsel doch!"],
    [["Wenn", "der", "Zug", "doch", "schneller", "führe!"], "Führe der Zug doch schneller!"],
    [["Wenn", "sie", "doch", "nur", "lauter", "spräche!"], "Spräche sie doch nur lauter!"],
    [["Wenn", "mein", "Rad", "doch", "ganz", "bliebe!"], "Bliebe mein Rad doch ganz!"],
    [["Wenn", "ich", "doch", "wie", "ein", "Vogel", "flöge!"], "Flöge ich doch wie ein Vogel!"],
    [["Wäre", "doch", "schon", "das", "Finale!"], "Wenn doch schon das Finale wäre!"],
    [["Hätte", "ich", "doch", "meinen", "Schirm", "dabei!"], "Wenn ich doch meinen Schirm dabei hätte!"],
    [["Käme", "doch", "endlich", "der", "Sommer!"], "Wenn doch endlich der Sommer käme!"],
    [["Gäbe", "es", "doch", "weniger", "Hausaufgaben!"], "Wenn es doch weniger Hausaufgaben gäbe!"],
    [["Wüsste", "ich", "bloß", "die", "richtige", "Antwort!"], "Wenn ich bloß die richtige Antwort wüsste!"],
    [["Hätte", "Daniel", "doch", "früher", "angefangen!"], "Wenn Daniel doch früher angefangen hätte!"],
    [["Wäre", "der", "Berg", "doch", "nicht", "so", "steil!"], "Wenn der Berg doch nicht so steil wäre!"],
    [["Könnte", "ich", "doch", "die", "Zeit", "anhaltend", "stoppen!"], "Wenn ich doch die Zeit stoppen könnte!"],
    [["Fände", "ich", "doch", "meinen", "Schlüssel", "wieder!"], "Wenn ich doch meinen Schlüssel wiederfände!"],
    [["Bliebe", "dieser", "schöne", "Tag", "doch", "ewig!"], "Wenn dieser schöne Tag doch ewig bliebe!"],
    [["Wenn", "du", "mir", "hülfest,", "schaffte", "ich", "es."], "Hülfest du mir, schaffte ich es."],
    [["Wenn", "es", "regnete,", "blieben", "wir", "drinnen."], "Regnete es, blieben wir drinnen."],
    [["Wenn", "ich", "du", "wäre,", "übte", "ich", "jetzt."], "Wäre ich du, übte ich jetzt."],
    [["Wenn", "wir", "gewännen,", "feierte", "die", "Klasse."], "Gewännen wir, feierte die Klasse."],
    [["Wenn", "er", "mehr", "läse,", "wüsste", "er", "mehr."], "Läse er mehr, wüsste er mehr."],
    [["Wenn", "die", "Sonne", "schiene,", "gingen", "wir", "raus."], "Schiene die Sonne, gingen wir raus."],
    [["Wenn", "du", "kämst,", "freute", "ich", "mich", "sehr."], "Kämst du, freute ich mich sehr."],
    [["Wenn", "wir", "Zeit", "hätten,", "besuchten", "wir", "dich."], "Hätten wir Zeit, besuchten wir dich."],
    [["Wenn", "das", "stimmen", "würde,", "wäre", "es", "super."], "Stimmte das, wäre es super."],
    [["Wenn", "alle", "mitmachten,", "ginge", "es", "schneller."], "Machten alle mit, ginge es schneller."]
  ];

  const M06_S3_TEMPLATES = [
    (it) => ({ type: "words", topic: "Irreale Wunsch- & Bedingungssätze", prompt: "Bringe den irrealen Wunschsatz in die richtige Reihenfolge:", words: it[0], answer: it[0].join(" "), rule: "Mit „Wenn“ steht das Verb am Satzende; ohne „Wenn“ steht es an Position 1." }),
    (it) => ({ type: "mc", topic: "Irreale Wunsch- & Bedingungssätze", prompt: `Wie lautet die gleichbedeutende Variante zu: „${it[0].join(" ")}“?`, options: [it[1], it[0].join(" ").replace("!", "?"), "Indikativ-Satz", "Falscher Satzbau"], correct: 0, rule: "Fällt „Wenn“ weg, rückt das finite Verb im Konjunktiv II an Position 1." }),
    (it) => ({ type: "gap", topic: "Irreale Wunsch- & Bedingungssätze", prompt: `Forme um (mit/ohne „Wenn“): „${it[0].join(" ")}“ →`, answer: it[1], rule: `Umformung: „${it[1]}“.` }),
    (it) => ({ type: "words", topic: "Irreale Wunsch- & Bedingungssätze", prompt: "Setze die Satzbausteine korrekt zusammen:", words: it[0], answer: it[0].join(" "), rule: "Achte auf die Verbstellung im irrealen Satz." }),
    (it) => ({ type: "mc", topic: "Irreale Wunsch- & Bedingungssätze", prompt: "Welcher Satz zeigt die richtige Verbstellung im Konjunktiv II?", options: [it[0].join(" "), it[1].replace("!", "."), it[0].slice().reverse().join(" "), "Wenn wäre doch alles gut!"], correct: 0, rule: "Mit „Wenn“ = Verb am Ende; ohne „Wenn“ = Verb vorne." }),
    (it) => ({ type: "gap", topic: "Irreale Wunsch- & Bedingungssätze", prompt: `Schreibe die Umformung ohne/mit „Wenn“: „${it[1]}“ →`, answer: it[0].join(" "), rule: `Entspricht: „${it[0].join(" ")}“.` }),
    (it) => ({ type: "words", topic: "Irreale Wunsch- & Bedingungssätze", prompt: "Ordne den Wunschsatz:", words: it[0], answer: it[0].join(" "), rule: "Konjunktiv II + Modalpartikel „doch/bloß/nur“." }),
    (it) => ({ type: "mc", topic: "Irreale Wunsch- & Bedingungssätze", prompt: `Welche Variante zu „${it[1]}“ ist grammatisch richtig?`, options: [it[0].join(" "), "Wenn " + it[1], "Ohne Konjunktiv", "Verb an Position 2"], correct: 0, rule: "Nebensatz mit „Wenn“ schickt das Verb ans Ende." }),
    (it) => ({ type: "gap", topic: "Irreale Wunsch- & Bedingungssätze", prompt: `Umformungsübung: „${it[0].join(" ")}“ →`, answer: it[1], rule: `Lösung: „${it[1]}“.` }),
    (it) => ({ type: "words", topic: "Irreale Wunsch- & Bedingungssätze", prompt: "Abschlussübung Satzbau Irrealis:", words: it[0], answer: it[0].join(" "), rule: "Korrekte Wortstellung im irrealen Satz." })
  ];

  const M06_S4_TIERS = [
    [
      modalItem("Mia kann ohne Hilfe bis zum Beckenrand schwimmen.", "kann", "Welches Modalverb drückt hier eine Fähigkeit aus?", "„Können“ bezeichnet eine Fähigkeit oder Möglichkeit.", "Mia muss ohne Hilfe bis zum Beckenrand schwimmen.", "Mia darf ohne Hilfe bis zum Beckenrand schwimmen.", "Mia soll ohne Hilfe bis zum Beckenrand schwimmen."),
      modalItem("Vor der Klassenarbeit müssen wir die Regeln wiederholen.", "müssen", "Welches Modalverb zeigt eine notwendige Handlung?", "„Müssen“ drückt Notwendigkeit oder Pflicht aus.", "Vor der Klassenarbeit dürfen wir die Regeln wiederholen.", "Vor der Klassenarbeit mögen wir die Regeln wiederholen.", "Vor der Klassenarbeit können wir die Regeln wiederholen."),
      modalItem("Im Museum darf man die Ausstellungsstücke nicht berühren.", "darf", "Welches Modalverb steht für Erlaubnis oder Verbot?", "„Dürfen“ zeigt, ob etwas erlaubt ist; mit „nicht“ entsteht ein Verbot.", "Im Museum muss man die Ausstellungsstücke nicht berühren.", "Im Museum soll man die Ausstellungsstücke nicht berühren.", "Im Museum will man die Ausstellungsstücke nicht berühren."),
      modalItem("Der Trainer sagt, wir sollen heute früher zum Platz kommen.", "sollen", "Welches Modalverb gibt einen Auftrag des Trainers wieder?", "„Sollen“ kann einen Auftrag oder eine weitergegebene Aufforderung ausdrücken.", "Der Trainer sagt, wir können heute früher zum Platz kommen.", "Der Trainer sagt, wir wollen heute früher zum Platz kommen.", "Der Trainer sagt, wir mögen heute früher zum Platz kommen."),
      modalItem("Nora will in den Ferien ihre Cousine besuchen.", "will", "Welches Modalverb bezeichnet Noras Absicht?", "„Wollen“ drückt einen Wunsch oder eine Absicht aus.", "Nora muss in den Ferien ihre Cousine besuchen.", "Nora darf in den Ferien ihre Cousine besuchen.", "Nora soll in den Ferien ihre Cousine besuchen."),
      modalItem("Ich möchte nach dem Training eine Apfelschorle trinken.", "möchte", "Welche Form drückt einen höflich formulierten Wunsch aus?", "„Möchten“ wird häufig für einen höflichen Wunsch verwendet.", "Ich muss nach dem Training eine Apfelschorle trinken.", "Ich darf nach dem Training eine Apfelschorle trinken.", "Ich soll nach dem Training eine Apfelschorle trinken."),
      modalItem("Paul mag spannende Abenteuergeschichten.", "mag", "Welches Modalverb drückt hier eine Vorliebe aus?", "„Mögen“ kann eine Vorliebe oder ein Gefallen ausdrücken.", "Paul muss spannende Abenteuergeschichten.", "Paul darf spannende Abenteuergeschichten.", "Paul soll spannende Abenteuergeschichten."),
      modalItem("Er kann den Knoten ganz allein lösen.", "kann", "Welche Präsensform passt zu „er“ und „können“?", "In der 3. Person Singular heißt es „er kann“ – ohne Endung -t.", "Er kannst den Knoten ganz allein lösen.", "Er könnet den Knoten ganz allein lösen.", "Er können den Knoten ganz allein lösen."),
      modalItem("Die Klasse muss heute die Bücher zurückgeben.", "muss", "Welche Form von „müssen“ passt zu „die Klasse“?", "„Die Klasse“ steht im Singular; die 3. Person lautet „muss“ ohne -t.", "Die Klasse müsst heute die Bücher zurückgeben.", "Die Klasse müssen heute die Bücher zurückgeben.", "Die Klasse gemusst heute die Bücher zurückgeben."),
      modalItem("Der Hausmeister darf den Raum jetzt abschließen.", "darf", "Wie lautet die 3. Person Singular von „dürfen“ im Präsens?", "Die Form lautet „er / sie / es darf“ und hat kein -t.", "Der Hausmeister dürft den Raum jetzt abschließen.", "Der Hausmeister dürfen den Raum jetzt abschließen.", "Der Hausmeister gedarf den Raum jetzt abschließen.")
    ],
    [
      modalItem("Du musst heute nicht mitkommen; es ist freiwillig.", "musst", "Welches Modalverb bedeutet hier „Du bist nicht verpflichtet“?", "„Nicht müssen“ hebt eine Pflicht auf; es ist keine Erlaubnisfrage.", "Du darfst heute nicht mitkommen; es ist freiwillig.", "Du sollst heute nicht mitkommen; es ist freiwillig.", "Du willst heute nicht mitkommen; es ist freiwillig."),
      modalItem("Du darfst im Labor die Flüssigkeit nicht probieren.", "darfst", "Welches Modalverb macht aus der Verneinung ein Verbot?", "„Nicht dürfen“ bedeutet, dass eine Handlung verboten ist.", "Du musst im Labor die Flüssigkeit nicht probieren.", "Du kannst im Labor die Flüssigkeit nicht probieren.", "Du magst im Labor die Flüssigkeit nicht probieren."),
      modalItem("Früher konnte Lara schon sehr schnell lesen.", "konnte", "Welche Präteritumform von „können“ ist richtig?", "Im Präteritum lautet „können“: „konnte“ – ohne Umlaut.", "Früher könnTe Lara schon sehr schnell lesen.", "Früher könnte Lara schon sehr schnell lesen.", "Früher gekonnt Lara schon sehr schnell lesen."),
      modalItem("Als Kind musste Ben früh ins Bett gehen.", "musste", "Ergänze das Präteritum von „müssen“ ohne Umlaut.", "Das Präteritum lautet „musste“, nicht „müßte“.", "Als Kind müßte Ben früh ins Bett gehen.", "Als Kind müsst Ben früh ins Bett gehen.", "Als Kind gemusst Ben früh ins Bett gehen."),
      modalItem("Gestern durfte die Klasse länger auf dem Pausenhof bleiben.", "durfte", "Welche Form ist das Präteritum von „dürfen“?", "Das Präteritum heißt „durfte“ – ohne Umlaut und ohne -t.", "Gestern dürfte die Klasse länger auf dem Pausenhof bleiben.", "Gestern dürft die Klasse länger auf dem Pausenhof bleiben.", "Gestern gedurft die Klasse länger auf dem Pausenhof bleiben."),
      modalItem("Die Lehrerin sagte, wir sollten leise arbeiten.", "sollten", "Wie lautet das Präteritum von „sollen“ für „wir“?", "Die Präteritumform lautet „sollten“ und wird ohne Umlaut gebildet.", "Die Lehrerin sagte, wir söllten leise arbeiten.", "Die Lehrerin sagte, wir solltet leise arbeiten.", "Die Lehrerin sagte, wir gesollt leise arbeiten."),
      modalItem("Er wollte nach dem Unterricht noch mit dem Lehrer sprechen.", "wollte", "Welche Präteritumform gehört zu „wollen“?", "Im Präteritum heißt es „wollte“; der Vokal erhält keinen Umlaut.", "Er wöllte nach dem Unterricht noch mit dem Lehrer sprechen.", "Er wollt nach dem Unterricht noch mit dem Lehrer sprechen.", "Er gewollt nach dem Unterricht noch mit dem Lehrer sprechen."),
      modalItem("Früher mochte ich keinen Spinat.", "mochte", "Wie heißt das Präteritum von „mögen“?", "Das Präteritum lautet „mochte“ ohne Umlaut.", "Früher möchte ich keinen Spinat.", "Früher mögt ich keinen Spinat.", "Früher gemocht ich keinen Spinat."),
      modalItem("Sie hat gestern länger bleiben dürfen.", "dürfen", "Welcher Ersatzinfinitiv steht im Perfekt nach „hat“?", "Bei Modalverb + Vollverb steht im Perfekt der Ersatzinfinitiv „dürfen“ statt „gedurft“.", "Sie hat gestern länger bleiben gedurft.", "Sie hat gestern länger bleiben durfte.", "Sie ist gestern länger bleiben dürfen."),
      modalItem("Wir haben den Weg allein finden können.", "können", "Welche Form verlangt das Perfekt mit Vollverb + Modalverb?", "Im Perfekt mit zwei Verben steht der Ersatzinfinitiv „können“.", "Wir haben den Weg allein finden gekonnt.", "Wir haben den Weg allein finden konnten.", "Wir sind den Weg allein finden können.")
    ],
    [
      modalItem("Er muss krank sein; er liegt mit Fieber im Bett.", "muss", "Welche Bedeutung hat „muss“ in diesem Satz?", "Hier bezeichnet „muss“ eine starke Vermutung, nicht eine Pflicht.", "Er darf krank sein; er liegt mit Fieber im Bett.", "Er soll krank sein; er liegt mit Fieber im Bett.", "Er will krank sein; er liegt mit Fieber im Bett."),
      modalItem("Sie soll besonders gut Klavier spielen, erzählt man.", "soll", "Welche Bedeutung hat „soll“ in diesem Satz?", "„Soll“ gibt hier eine nicht selbst überprüfte oder weitergesagte Information wieder.", "Sie muss besonders gut Klavier spielen, erzählt man.", "Sie darf besonders gut Klavier spielen, erzählt man.", "Sie kann besonders gut Klavier spielen, erzählt man."),
      modalItem("Der Schlüssel könnte noch im Klassenraum liegen.", "könnte", "Welches Modalverb drückt eine unsichere Möglichkeit aus?", "„Könnte“ formuliert hier eine Vermutung oder Möglichkeit.", "Der Schlüssel muss noch im Klassenraum liegen.", "Der Schlüssel soll noch im Klassenraum liegen.", "Der Schlüssel will noch im Klassenraum liegen."),
      modalItem("Du darfst die Schere benutzen, wenn du vorsichtig bist.", "darfst", "Welche Aussage erteilt eine Erlaubnis?", "„Dürfen“ bezeichnet in diesem Satz eine Erlaubnis.", "Du musst die Schere benutzen, wenn du vorsichtig bist.", "Du sollst die Schere benutzen, wenn du vorsichtig bist.", "Du willst die Schere benutzen, wenn du vorsichtig bist."),
      modalItem("Wir sollen laut Plan um neun Uhr am Bahnhof sein.", "sollen", "Welches Modalverb gibt eine Vorgabe aus dem Plan wieder?", "„Sollen“ gibt hier eine Anweisung oder einen Plan wieder.", "Wir wollen laut Plan um neun Uhr am Bahnhof sein.", "Wir mögen laut Plan um neun Uhr am Bahnhof sein.", "Wir dürfen laut Plan um neun Uhr am Bahnhof sein."),
      modalItem("Mia hat die schwere Kiste allein tragen können.", "können", "Welche Form ist im Perfekt richtig: „hat tragen ___“?", "Nach dem Vollverb steht im Perfekt der Ersatzinfinitiv „können“.", "Mia hat die schwere Kiste allein tragen gekonnt.", "Mia ist die schwere Kiste allein tragen können.", "Mia hat die schwere Kiste allein getragen gekonnt."),
      modalItem("Ihr müsst die Aufgabe heute nicht abgeben.", "müsst", "Bedeutet „nicht müsst“ ein Verbot oder fehlende Verpflichtung?", "„Ihr müsst nicht“ bedeutet: Die Abgabe ist nicht verpflichtend.", "Ihr dürft die Aufgabe heute nicht abgeben.", "Ihr sollt die Aufgabe heute nicht abgeben.", "Ihr könnt die Aufgabe heute nicht abgeben."),
      modalItem("Der Bus dürfte wegen des Schnees später kommen.", "dürfte", "Welche Bedeutung hat „dürfte“ in diesem Zusammenhang?", "„Dürfte“ drückt hier eine Vermutung aus: Wahrscheinlich kommt der Bus später.", "Der Bus muss wegen des Schnees später kommen.", "Der Bus will wegen des Schnees später kommen.", "Der Bus soll wegen des Schnees später kommen."),
      modalItem("Nach dem Training möchte ich noch etwas essen.", "möchte", "Welches Modalverb passt zu einem höflich ausgedrückten Wunsch?", "„Möchte“ bezeichnet einen Wunsch und klingt höflich.", "Nach dem Training muss ich noch etwas essen.", "Nach dem Training darf ich noch etwas essen.", "Nach dem Training soll ich noch etwas essen."),
      modalItem("Mia kann den Text flüssig lesen, aber sie muss die Aussprache noch üben.", "kann", "Welche Aussage drückt im ersten Satzteil eine Fähigkeit aus?", "„Kann“ bezeichnet Mias Fähigkeit; „muss“ im zweiten Teil drückt Notwendigkeit aus.", "Mia darf den Text flüssig lesen, aber sie muss die Aussprache noch üben.", "Mia soll den Text flüssig lesen, aber sie muss die Aussprache noch üben.", "Mia will den Text flüssig lesen, aber sie muss die Aussprache noch üben.")
    ]
  ];

  // --------------------------------------------------------------------------
  // MODUL 7: Aktiv und Vorgangspassiv (k7-m07-s1, s2, s3)
  // --------------------------------------------------------------------------
  const M07_S1_ITEMS = [
    ["Der Hausmeister repariert das Fenster.", "Das Fenster wird vom Hausmeister repariert."],
    ["Die Lehrerin lobt den fleißigen Schüler.", "Der fleißige Schüler wird von der Lehrerin gelobt."],
    ["Der Mechaniker wechselt den platten Reifen.", "Der platte Reifen wird vom Mechaniker gewechselt."],
    ["Der Bäcker backt frische Brötchen.", "Frische Brötchen werden vom Bäcker gebacken."],
    ["Die Schüler lesen den spannenden Roman.", "Der spannende Roman wird von den Schülern gelesen."],
    ["Der Trainer erklärt die neue Taktik.", "Die neue Taktik wird vom Trainer erklärt."],
    ["Der Sturm entwurzelt viele alte Bäume.", "Viele alte Bäume werden durch den Sturm entwurzelt."],
    ["Die Ärztin untersucht den verletzten Spieler.", "Der verletzte Spieler wird von der Ärztin untersucht."],
    ["Der Koch bereitet eine leckere Suppe zu.", "Eine leckere Suppe wird vom Koch zubereitet."],
    ["Die Klasse schmückt das Klassenzimmer.", "Das Klassenzimmer wird von der Klasse geschmückt."],
    ["Der Gärtner gießt die durstigen Blumen.", "Die durstigen Blumen werden vom Gärtner gegossen."],
    ["Der Postbote bringt das schwere Paket.", "Das schwere Paket wird vom Postboten gebracht."],
    ["Die Feuerwehr löscht den kleinen Brand.", "Der kleine Brand wird von der Feuerwehr gelöscht."],
    ["Der Autor schreibt ein neues Jugendbuch.", "Ein neues Jugendbuch wird vom Autor geschrieben."],
    ["Die Jury bewertet alle eingereichten Bilder.", "Alle eingereichten Bilder werden von der Jury bewertet."],
    ["Der Kapitän steuert das große Schiff.", "Das große Schiff wird vom Kapitän gesteuert."],
    ["Der Chor singt ein mehrstimmiges Lied.", "Ein mehrstimmiges Lied wird vom Chor gesungen."],
    ["Die Sonne schmilzt den letzten Schnee.", "Der letzte Schnee wird durch die Sonne geschmolzen."],
    ["Der Polizist regelt den dichten Verkehr.", "Der dichte Verkehr wird vom Polizisten geregelt."],
    ["Die Technik-AG baut die Bühne auf.", "Die Bühne wird von der Technik-AG aufgebaut."],
    ["Der Hund bewacht den großen Garten.", "Der große Garten wird vom Hund bewacht."],
    ["Die Eltern planen das nächste Sommerfest.", "Das nächste Sommerfest wird von den Eltern geplant."],
    ["Der Torwart hält den scharfen Schuss.", "Der scharfe Schuss wird vom Torwart gehalten."],
    ["Die Künstlerin malt ein buntes Wandbild.", "Ein buntes Wandbild wird von der Künstlerin gemalt."],
    ["Der Fahrer lenkt den Bus sicher ans Ziel.", "Der Bus wird vom Fahrer sicher ans Ziel gelenkt."],
    ["Die Bibliothek bestellt neue Sachbücher.", "Neue Sachbücher werden von der Bibliothek bestellt."],
    ["Der Wind treibt die Segelboote voran.", "Die Segelboote werden durch den Wind vorangetrieben."],
    ["Die Schülerin löst die knifflige Gleichung.", "Die knifflige Gleichung wird von der Schülerin gelöst."],
    ["Der Hausarzt verschreibt das richtige Mittel.", "Das richtige Mittel wird vom Hausarzt verschrieben."],
    ["Die Mannschaft gewinnt das wichtige Spiel.", "Das wichtige Spiel wird von der Mannschaft gewonnen."]
  ];

  const M07_S1_TEMPLATES = [
    (it) => ({ type: "mc", topic: "Vorgangspassiv Präsens", prompt: `Forme ins Vorgangspassiv um: „${it[0]}“`, options: [it[1], it[1].replace("wird", "wurde").replace("werden", "wurden"), it[1].replace("wird", "ist").replace("werden", "sind"), it[0]], correct: 0, rule: "Akkusativobjekt wird zum Subjekt; Prädikat = werden (Präsens) + Partizip II." }),
    (it) => ({ type: "gap", topic: "Vorgangspassiv Präsens", prompt: `Setze ins Vorgangspassiv Präsens: „${it[0]}“`, answer: it[1], rule: `Passiv Präsens: „${it[1]}“.` }),
    (it) => ({ type: "mc", topic: "Vorgangspassiv Präsens", prompt: `Welcher Satz ist das korrekte Vorgangspassiv zu „${it[0]}“?`, options: [it[1], it[0], it[1].replace("wird", "wurde").replace("werden", "wurden"), it[1] + " worden"], correct: 0, rule: "Vorgangspassiv Präsens = wird/werden + Partizip II." }),
    (it) => ({ type: "mc", topic: "Vorgangspassiv Präsens", prompt: `Erkenne den Aktivsatz zu: „${it[1]}“`, options: [it[0], it[1], it[0].replace(".", "!"), "Kein Aktivsatz möglich"], correct: 0, rule: "Rückformung ins Aktiv: Täter wird wieder Subjekt." }),
    (it) => ({ type: "gap", topic: "Vorgangspassiv Präsens", prompt: `Wandle ins Vorgangspassiv um: „${it[0]}“`, answer: it[1], rule: `Lösung: „${it[1]}“.` }),
    (it) => ({ type: "mc", topic: "Vorgangspassiv Präsens", prompt: `Prüfe die Passiv-Umformung von „${it[0]}“:`, options: [it[1], it[1].replace("wird", "ist").replace("werden", "sind"), it[0], it[1].replace("vom", "bei").replace("durch", "bei")], correct: 0, rule: "Täterangabe mit „von“ (Person) oder „durch“ (Sache/Naturkraft)." }),
    (it) => ({ type: "mc", topic: "Vorgangspassiv Präsens", prompt: "Welche Form steht im Vorgangspassiv Präsens?", options: [it[1], it[1].replace("wird", "wurde").replace("werden", "wurden"), it[0], it[1].replace("wird", "war").replace("werden", "waren")], correct: 0, rule: "Präsens: wird / werden + Partizip II." }),
    (it) => ({ type: "gap", topic: "Vorgangspassiv Präsens", prompt: `Forme um (Vorgangspassiv Präsens): „${it[0]}“`, answer: it[1], rule: `Vorgangspassiv: „${it[1]}“.` }),
    (it) => ({ type: "mc", topic: "Vorgangspassiv Präsens", prompt: `Wähle die richtige Passivform zu „${it[0]}“:`, options: [it[1], it[0], it[1].replace("wird", "wurde").replace("werden", "wurden"), it[1].replace("wird", "hat").replace("werden", "haben")], correct: 0, rule: "Vorgangspassiv mit „werden“ + Partizip II." }),
    (it) => ({ type: "gap", topic: "Vorgangspassiv Präsens", prompt: `Meisterprobe Vorgangspassiv: „${it[0]}“`, answer: it[1], rule: `Lösung: „${it[1]}“.` })
  ];

  const M07_S2_ITEMS = [
    ["Die Brücke wurde im letzten Jahr gebaut.", "Vorgangspassiv Präteritum", "wurde + Partizip II = Präteritum."],
    ["Das Paket ist gestern geliefert worden.", "Vorgangspassiv Perfekt", "ist + Partizip II + worden = Perfekt."],
    ["Die Straße wird morgen gesperrt werden.", "Vorgangspassiv Futur I", "wird + Partizip II + werden = Futur I."],
    ["Der Brief war schon abgeschickt worden.", "Vorgangspassiv Plusquamperfekt", "war + Partizip II + worden = Plusquamperfekt."],
    ["Das Lied wird vom Chor gesungen.", "Vorgangspassiv Präsens", "wird + Partizip II = Präsens."],
    ["Alle Fenster wurden gründlich geputzt.", "Vorgangspassiv Präteritum", "wurden + Partizip II = Präteritum."],
    ["Der Fehler ist rechtzeitig bemerkt worden.", "Vorgangspassiv Perfekt", "ist + Partizip II + worden = Perfekt."],
    ["Die Gäste werden am Bahnhof abgeholt werden.", "Vorgangspassiv Futur I", "werden + Partizip II + werden = Futur I."],
    ["Der Kuchen war von Oma gebacken worden.", "Vorgangspassiv Plusquamperfekt", "war + Partizip II + worden = Plusquamperfekt."],
    ["Die Aufgaben werden gemeinsam besprochen.", "Vorgangspassiv Präsens", "werden + Partizip II = Präsens."],
    ["Das Tor wurde in der letzten Minute erzielt.", "Vorgangspassiv Präteritum", "wurde + Partizip II = Präteritum."],
    ["Die Einladungen sind bereits verschickt worden.", "Vorgangspassiv Perfekt", "sind + Partizip II + worden = Perfekt."],
    ["Das neue Stadion wird im Herbst eröffnet werden.", "Vorgangspassiv Futur I", "wird + Partizip II + werden = Futur I."],
    ["Das Zelt war vor dem Regen aufgebaut worden.", "Vorgangspassiv Plusquamperfekt", "war + Partizip II + worden = Plusquamperfekt."],
    ["Der Patient wird vom Arzt untersucht.", "Vorgangspassiv Präsens", "wird + Partizip II = Präsens."],
    ["Die Bücher wurden in die Regale geräumt.", "Vorgangspassiv Präteritum", "wurden + Partizip II = Präteritum."],
    ["Der Schlüssel ist im Flur gefunden worden.", "Vorgangspassiv Perfekt", "ist + Partizip II + worden = Perfekt."],
    ["Die Ergebnisse werden nächste Woche bekannt gegeben werden.", "Vorgangspassiv Futur I", "werden + Partizip II + werden = Futur I."],
    ["Die Tür war versehentlich offen gelassen worden.", "Vorgangspassiv Plusquamperfekt", "war + Partizip II + worden = Plusquamperfekt."],
    ["Der Rasen wird jeden Freitag gemäht.", "Vorgangspassiv Präsens", "wird + Partizip II = Präsens."],
    ["Das Museum wurde von vielen Touristen besucht.", "Vorgangspassiv Präteritum", "wurde + Partizip II = Präteritum."],
    ["Die Rechnung ist schon bezahlt worden.", "Vorgangspassiv Perfekt", "ist + Partizip II + worden = Perfekt."],
    ["Der Film wird im Fernsehen gezeigt werden.", "Vorgangspassiv Futur I", "wird + Partizip II + werden = Futur I."],
    ["Das Fahrrad war am Bahnhof gestohlen worden.", "Vorgangspassiv Plusquamperfekt", "war + Partizip II + worden = Plusquamperfekt."],
    ["Die Tafel wird nach der Stunde gewischt.", "Vorgangspassiv Präsens", "wird + Partizip II = Präsens."],
    ["Der Baum wurde vom Blitz getroffen.", "Vorgangspassiv Präteritum", "wurde + Partizip II = Präteritum."],
    ["Alle Tickets sind innerhalb einer Stunde verkauft worden.", "Vorgangspassiv Perfekt", "sind + Partizip II + worden = Perfekt."],
    ["Die Aula wird für das Konzert dekoriert werden.", "Vorgangspassiv Futur I", "wird + Partizip II + werden = Futur I."],
    ["Der Brief war sorgfältig geschrieben worden.", "Vorgangspassiv Plusquamperfekt", "war + Partizip II + worden = Plusquamperfekt."],
    ["Die Regeln werden von allen eingehalten.", "Vorgangspassiv Präsens", "werden + Partizip II = Präsens."]
  ];

  const M07_S2_TEMPLATES = [
    (it) => ({ type: "mc", topic: "Passiv Zeitformen", prompt: `Welche Zeitform liegt vor? „${it[0]}“`, options: [it[1], "Aktiv Präsens", "Aktiv Präteritum", "Konjunktiv I"], correct: 0, rule: it[2] }),
    (it) => ({ type: "mc", topic: "Passiv Zeitformen", prompt: `Bestimme das Tempus im Passiv: „${it[0]}“`, options: [it[1], "Vorgangspassiv Präsens", "Vorgangspassiv Präteritum", "Vorgangspassiv Perfekt"].filter((v, idx, a) => a.indexOf(v) === idx).concat(["Aktiv Perfekt"]).slice(0, 4), correct: 0, rule: it[2] }),
    (it) => ({ type: "gap", topic: "Passiv Zeitformen", prompt: `Nenne die genaue Zeitform (z. B. Vorgangspassiv Präteritum): „${it[0]}“`, answer: it[1], rule: it[2] }),
    (it) => ({ type: "mc", topic: "Passiv Zeitformen", prompt: `Erkenne die Zeitform: „${it[0]}“`, options: [it[1], "Zustandspassiv", "Aktiv Futur I", "Imperativ"], correct: 0, rule: it[2] }),
    (it) => ({ type: "mc", topic: "Passiv Zeitformen", prompt: `Wie lautet die grammatische Bestimmung von „${it[0]}“?`, options: [it[1], "Aktiv Plusquamperfekt", "Konjunktiv II", "Infinitivgruppe"], correct: 0, rule: it[2] }),
    (it) => ({ type: "gap", topic: "Passiv Zeitformen", prompt: `Bestimme das Tempus: „${it[0]}“`, answer: it[1], rule: it[2] }),
    (it) => ({ type: "mc", topic: "Passiv Zeitformen", prompt: `Tempus-Check Passiv: „${it[0]}“`, options: [it[1], "Aktiv Präsens", "Vorgangspassiv Futur II", "Konjunktiv I"], correct: 0, rule: it[2] }),
    (it) => ({ type: "mc", topic: "Passiv Zeitformen", prompt: `Ordne den Satz zeitlich ein: „${it[0]}“`, options: [it[1], "Aktiv Präteritum", "Aktiv Perfekt", "Infinitiv"], correct: 0, rule: it[2] }),
    (it) => ({ type: "gap", topic: "Passiv Zeitformen", prompt: `Schreibe die Passiv-Zeitform auf: „${it[0]}“`, answer: it[1], rule: it[2] }),
    (it) => ({ type: "mc", topic: "Passiv Zeitformen", prompt: `Abschlusstest Passiv-Tempora: „${it[0]}“`, options: [it[1], "Aktiv Präsens", "Aktiv Futur I", "Konjunktiv II"], correct: 0, rule: it[2] })
  ];

  const M07_S3_ITEMS = [
    ["In der Bibliothek ___ leise gesprochen.", "wird", "Unpersönliches Vorgangspassiv (kein Subjekt, 3. Pers. Sg.): wird."],
    ["Das Fenster ___ schon seit heute Morgen geöffnet.", "ist", "Zustandspassiv (fertiges Ergebnis): ist geöffnet."],
    ["Am Sonntag ___ in vielen Vereinen Fußball gespielt.", "wird", "Unpersönliches Vorgangspassiv im Singular: wird gespielt."],
    ["Die Hausaufgaben ___ bereits erledigt.", "sind", "Zustandspassiv im Plural (Ergebnis): sind erledigt."],
    ["Auf der Autobahn ___ oft zu schnell gefahren.", "wird", "Unpersönliches Vorgangspassiv: wird gefahren."],
    ["Die Tür ___ fest verschlossen.", "ist", "Zustandspassiv (Zustand nach dem Abschließen): ist verschlossen."],
    ["Auf dem Schulfest ___ viel gelacht und getanzt.", "wird", "Unpersönliches Vorgangspassiv im Singular: wird gelacht."],
    ["Der Tisch ___ für das Abendessen gedeckt.", "ist", "Zustandspassiv (Ergebnis): ist gedeckt."],
    ["In der Pause ___ auf dem Schulhof laut geredet.", "wird", "Unpersönliches Vorgangspassiv: wird geredet."],
    ["Alle Briefe ___ ordentlich sortiert.", "sind", "Zustandspassiv Plural: sind sortiert."],
    ["Bei Rot ___ an der Ampel gewartet.", "wird", "Unpersönliches Vorgangspassiv: wird gewartet."],
    ["Das Fahrrad ___ frisch repariert.", "ist", "Zustandspassiv: ist repariert."],
    ["Im Unterricht ___ aufmerksam zugehört.", "wird", "Unpersönliches Vorgangspassiv: wird zugehört."],
    ["Die Kuchen ___ fertig gebacken.", "sind", "Zustandspassiv Plural: sind gebacken."],
    ["Hier ___ nicht geraucht!", "wird", "Unpersönliches Vorgangspassiv als Aufforderung: wird geraucht."],
    ["Das Licht im Flur ___ ausgeschaltet.", "ist", "Zustandspassiv: ist ausgeschaltet."],
    ["Am Abend ___ gemeinsam gesungen.", "wird", "Unpersönliches Vorgangspassiv: wird gesungen."],
    ["Die Bücher ___ im Rucksack verpackt.", "sind", "Zustandspassiv Plural: sind verpackt."],
    ["Im Wald ___ auf die Tiere Rücksicht genommen.", "wird", "Unpersönliches Vorgangspassiv: wird genommen."],
    ["Der Raum ___ frisch gelüftet.", "ist", "Zustandspassiv: ist gelüftet."],
    ["Jetzt ___ endlich angepackt!", "wird", "Unpersönliches Vorgangspassiv: wird angepackt."],
    ["Die Tafel ___ sauber gewischt.", "ist", "Zustandspassiv: ist gewischt."],
    ["Während der Prüfung ___ nicht abgeschrieben.", "wird", "Unpersönliches Vorgangspassiv: wird abgeschrieben."],
    ["Die Koffer ___ schon gepackt.", "sind", "Zustandspassiv Plural: sind gepackt."],
    ["In der Turnhalle ___ kräftig trainiert.", "wird", "Unpersönliches Vorgangspassiv: wird trainiert."],
    ["Das Museum ___ heute geschlossen.", "ist", "Zustandspassiv: ist geschlossen."],
    ["Nach dem Spiel ___ fair gratuliert.", "wird", "Unpersönliches Vorgangspassiv: wird gratuliert."],
    ["Die Aufgaben ___ richtig gelöst.", "sind", "Zustandspassiv Plural: sind gelöst."],
    ["Im Stadion ___ laut gejubelt.", "wird", "Unpersönliches Vorgangspassiv: wird gejubelt."],
    ["Der Weg ___ gut ausgeschildert.", "ist", "Zustandspassiv: ist ausgeschildert."]
  ];

  const M07_S3_TEMPLATES = [
    (it) => ({ type: "mc", topic: "Unpersönliches & Zustandspassiv", prompt: `Ergänze das passende Hilfsverb: „${it[0]}“`, options: [it[1], it[1] === "wird" ? "ist" : "wird", "hat", "haben"], correct: 0, rule: it[2] }),
    (it) => ({ type: "gap", topic: "Unpersönliches & Zustandspassiv", prompt: `Setze das richtige Hilfsverb ein: „${it[0]}“`, answer: it[1], rule: it[2] }),
    (it) => ({ type: "mc", topic: "Unpersönliches & Zustandspassiv", prompt: `Vorgang (wird) oder Zustand (ist/sind)? „${it[0]}“`, options: [it[1], it[1] === "wird" ? "ist" : "wird", "wurde", "waren"], correct: 0, rule: it[2] }),
    (it) => ({ type: "mc", topic: "Unpersönliches & Zustandspassiv", prompt: `Welche Verbform passt hier? „${it[0]}“`, options: [it[1], "hat", "haben", "seid"], correct: 0, rule: it[2] }),
    (it) => ({ type: "gap", topic: "Unpersönliches & Zustandspassiv", prompt: `Fülle die Lücke aus: „${it[0]}“`, answer: it[1], rule: it[2] }),
    (it) => ({ type: "mc", topic: "Unpersönliches & Zustandspassiv", prompt: `Prüfe den Satzbau: „${it[0]}“`, options: [it[1], "hat", "wirst", "bin"], correct: 0, rule: it[2] }),
    (it) => ({ type: "mc", topic: "Unpersönliches & Zustandspassiv", prompt: `Wähle die richtige Form für: „${it[0]}“`, options: [it[1], it[1] === "wird" ? "sind" : "werden", "hatte", "hätte"], correct: 0, rule: it[2] }),
    (it) => ({ type: "gap", topic: "Unpersönliches & Zustandspassiv", prompt: `Ergänze das Hilfsverb: „${it[0]}“`, answer: it[1], rule: it[2] }),
    (it) => ({ type: "mc", topic: "Unpersönliches & Zustandspassiv", prompt: "Welcher Satz ist grammatisch korrekt?", options: [it[0].replace("___", it[1]), it[0].replace("___", "hat"), it[0].replace("___", "haben"), it[0].replace("___", "seid")], correct: 0, rule: it[2] }),
    (it) => ({ type: "gap", topic: "Unpersönliches & Zustandspassiv", prompt: `Abschlusstest Passiv-Formen: „${it[0]}“`, answer: it[1], rule: it[2] })
  ];

  // --------------------------------------------------------------------------
  // MODUL 8: Adverbialsätze bestimmen (k7-m08-s1, s2, s3)
  // --------------------------------------------------------------------------
  const M08_S1_ITEMS = [
    ["Obwohl der Berg sehr steil war, erreichten wir den Gipfel.", "Konzessivsatz", "„obwohl“ nennt einen Gegengrund (trotzdem) → Konzessivsatz."],
    ["Weil Daniel fleißig gelernt hatte, bestand er den Test problemlos.", "Kausalsatz", "„weil“ nennt den Grund (Warum?) → Kausalsatz."],
    ["Da der Zug Verspätung hatte, verpassten wir den Anschluss.", "Kausalsatz", "„da“ gibt einen bekannten Grund an → Kausalsatz."],
    ["Obgleich es stark regnete, fand das Fußballspiel statt.", "Konzessivsatz", "„obgleich“ drückt einen Gegengrund aus → Konzessivsatz."],
    ["Wir blieben zu Hause, weil ein heftiges Gewitter aufzog.", "Kausalsatz", "Frage: Warum blieben wir zu Hause? → Kausalsatz."],
    ["Sie lächelte freundlich, obwohl sie selbst sehr müde war.", "Konzessivsatz", "Trotz Müdigkeit lächelte sie → Konzessivsatz."],
    ["Da alle gut mitgearbeitet hatten, lobte die Lehrerin die Klasse.", "Kausalsatz", "„da“ leitet einen Begründungssatz ein → Kausalsatz."],
    ["Wenngleich die Aufgabe schwer schien, löste Tim sie schnell.", "Konzessivsatz", "„wenngleich“ = obwohl → Konzessivsatz."],
    ["Er zog eine dicke Jacke an, weil es draußen fror.", "Kausalsatz", "„weil“ nennt die Ursache → Kausalsatz."],
    ["Obwohl der Wecker klingelte, schlief Jonas noch fünf Minuten weiter.", "Konzessivsatz", "Gegengrund mit „obwohl“ → Konzessivsatz."],
    ["Wir konnten nicht schwimmen gehen, da das Freibad geschlossen war.", "Kausalsatz", "Grund mit „da“ → Kausalsatz."],
    ["Obgleich er wenig Zeit hatte, half er seinem Freund sofort.", "Konzessivsatz", "Gegengrund → Konzessivsatz."],
    ["Mia freute sich sehr, weil ihr Aufsatz gelobt wurde.", "Kausalsatz", "Begründung → Kausalsatz."],
    ["Obwohl die Strecke lang war, radelten wir bis zum See.", "Konzessivsatz", "„obwohl“ → Konzessivsatz."],
    ["Da morgen ein Feiertag ist, fällt der Unterricht aus.", "Kausalsatz", "„da“ → Kausalsatz."],
    ["Sie ging ohne Schirm los, obwohl dunkle Wolken am Himmel standen.", "Konzessivsatz", "„obwohl“ → Konzessivsatz."],
    ["Wir mussten umkehren, weil der Wanderweg gesperrt war.", "Kausalsatz", "„weil“ → Kausalsatz."],
    ["Obgleich der Torwart alles gab, ging der Ball ins Netz.", "Konzessivsatz", "„obgleich“ → Konzessivsatz."],
    ["Da es schon dunkel wurde, schalteten wir das Licht ein.", "Kausalsatz", "„da“ → Kausalsatz."],
    ["Obwohl ich den Film schon kannte, schaute ich ihn noch einmal.", "Konzessivsatz", "„obwohl“ → Konzessivsatz."],
    ["Er trank viel Wasser, weil er nach dem Lauf durstig war.", "Kausalsatz", "„weil“ → Kausalsatz."],
    ["Wenngleich es kalt war, schien die Sonne strahlend hell.", "Konzessivsatz", "„wenngleich“ → Konzessivsatz."],
    ["Da der Akku leer war, ging das Tablet plötzlich aus.", "Kausalsatz", "„da“ → Kausalsatz."],
    ["Obwohl viele Zuschauer fehlten, herrschte tolle Stimmung.", "Konzessivsatz", "„obwohl“ → Konzessivsatz."],
    ["Wir beeilten uns, weil der Film gleich begann.", "Kausalsatz", "„weil“ → Kausalsatz."],
    ["Obgleich sie nervös war, trug Lena das Gedicht fehlerfrei vor.", "Konzessivsatz", "„obgleich“ → Konzessivsatz."],
    ["Da niemand widersprach, wurde der Vorschlag angenommen.", "Kausalsatz", "„da“ → Kausalsatz."],
    ["Obwohl das Eis kalt war, aßen wir es mit Begeisterung.", "Konzessivsatz", "„obwohl“ → Konzessivsatz."],
    ["Er sparte sein Geld, weil er sich ein Teleskop wünschte.", "Kausalsatz", "„weil“ → Kausalsatz."],
    ["Obwohl der Start misslang, gewann die Staffel noch Bronze.", "Konzessivsatz", "„obwohl“ → Konzessivsatz."]
  ];

  const M08_S1_TEMPLATES = [
    (it) => ({ type: "mc", topic: "Kausal- & Konzessivsätze", prompt: `Bestimme die Art des Nebensatzes: „${it[0]}“`, options: [it[1], it[1] === "Kausalsatz" ? "Konzessivsatz" : "Kausalsatz", "Finalsatz", "Temporalsatz"], correct: 0, rule: it[2] }),
    (it) => ({ type: "gap", topic: "Kausal- & Konzessivsätze", prompt: `Kausalsatz oder Konzessivsatz? „${it[0]}“`, answer: it[1], rule: it[2] }),
    (it) => ({ type: "mc", topic: "Kausal- & Konzessivsätze", prompt: `Grund (Kausal) oder Gegengrund (Konzessiv)? „${it[0]}“`, options: [it[1], it[1] === "Kausalsatz" ? "Konzessivsatz" : "Kausalsatz", "Modalsatz", "Konditionalsatz"], correct: 0, rule: it[2] }),
    (it) => ({ type: "mc", topic: "Kausal- & Konzessivsätze", prompt: `Welcher Adverbialsatz liegt hier vor? „${it[0]}“`, options: [it[1], "Konsekutivsatz", "Finalsatz", "Lokalsatz"], correct: 0, rule: it[2] }),
    (it) => ({ type: "gap", topic: "Kausal- & Konzessivsätze", prompt: `Nenne den Fachbegriff (Kausalsatz / Konzessivsatz): „${it[0]}“`, answer: it[1], rule: it[2] }),
    (it) => ({ type: "mc", topic: "Kausal- & Konzessivsätze", prompt: `Analyse des Satzgefüges: „${it[0]}“`, options: [it[1], it[1] === "Kausalsatz" ? "Konzessivsatz" : "Kausalsatz", "Relativsatz", "Subjektsatz"], correct: 0, rule: it[2] }),
    (it) => ({ type: "mc", topic: "Kausal- & Konzessivsätze", prompt: `Frageprobe: Warum oder Trotz welchen Umstands? „${it[0]}“`, options: [it[1], it[1] === "Kausalsatz" ? "Konzessivsatz" : "Kausalsatz", "Temporalsatz", "Modalsatz"], correct: 0, rule: it[2] }),
    (it) => ({ type: "gap", topic: "Kausal- & Konzessivsätze", prompt: `Bestimme den Nebensatztyp: „${it[0]}“`, answer: it[1], rule: it[2] }),
    (it) => ({ type: "mc", topic: "Kausal- & Konzessivsätze", prompt: `Fachbegriff-Check: „${it[0]}“`, options: [it[1], it[1] === "Kausalsatz" ? "Konzessivsatz" : "Kausalsatz", "Finalsatz", "Attributsatz"], correct: 0, rule: it[2] }),
    (it) => ({ type: "gap", topic: "Kausal- & Konzessivsätze", prompt: `Abschluss-Check: „${it[0]}“`, answer: it[1], rule: it[2] })
  ];

  const M08_S2_ITEMS = [
    ["Lena lernt täglich Vokabeln, damit sie im Austausch sicher spricht.", "Finalsatz", "Wozu lernt sie? Absicht/Ziel mit „damit“ → Finalsatz."],
    ["Es regnete so stark, dass alle Straßen überflutet wurden.", "Konsekutivsatz", "Mit welcher Folge? „so ..., dass“ → Konsekutivsatz."],
    ["Wir stehen früh auf, damit wir den Sonnenaufgang sehen.", "Finalsatz", "Ziel/Absicht mit „damit“ → Finalsatz."],
    ["Der Sturm war so heftig, dass mehrere Bäume umstürzten.", "Konsekutivsatz", "Tatsächliche Folge → Konsekutivsatz."],
    ["Der Lehrer spricht deutlich, damit auch die letzte Reihe alles versteht.", "Finalsatz", "Absicht mit „damit“ → Finalsatz."],
    ["Tim rannte so schnell, dass er einen neuen Schulrekord aufstellte.", "Konsekutivsatz", "Wirkung/Folge → Konsekutivsatz."],
    ["Ich schreibe mir eine Liste, damit ich beim Einkaufen nichts vergesse.", "Finalsatz", "Zweck mit „damit“ → Finalsatz."],
    ["Das Buch war so fesselnd, dass ich es an einem Tag auslas.", "Konsekutivsatz", "Folge → Konsekutivsatz."],
    ["Wir trainieren Standardsituationen, damit wir im Spiel gefährlicher werden.", "Finalsatz", "Absicht → Finalsatz."],
    ["Der Weg war vereist, sodass alle sehr vorsichtig gehen mussten.", "Konsekutivsatz", "„sodass“ leitet eine Folge ein → Konsekutivsatz."],
    ["Er spart sein Taschengeld, damit er sich ein neues Rad kaufen kann.", "Finalsatz", "Ziel → Finalsatz."],
    ["Die Musik war so laut, dass man sein eigenes Wort nicht verstand.", "Konsekutivsatz", "Folge → Konsekutivsatz."],
    ["Sie öffnet das Fenster, damit frische Luft ins Zimmer kommt.", "Finalsatz", "Absicht → Finalsatz."],
    ["Daniel hatte gut geübt, sodass er die Aufgaben mühelos löste.", "Konsekutivsatz", "„sodass“ → Konsekutivsatz."],
    ["Wir nehmen eine Karte mit, damit wir uns im Wald nicht verlaufen.", "Finalsatz", "Zweck → Finalsatz."],
    ["Der Nebel war so dicht, dass man kaum zehn Meter weit sah.", "Konsekutivsatz", "Folge → Konsekutivsatz."],
    ["Der Trainer wechselt zwei Spieler ein, damit frischer Schwung ins Spiel kommt.", "Finalsatz", "Absicht → Finalsatz."],
    ["Der Kuchen schmeckte so gut, dass kein einziges Stück übrig blieb.", "Konsekutivsatz", "Folge → Konsekutivsatz."],
    ["Ich stelle mir den Wecker, damit ich morgen nicht verschlafe.", "Finalsatz", "Zweck → Finalsatz."],
    ["Es schneite die ganze Nacht, sodass morgens alles weiß war.", "Konsekutivsatz", "„sodass“ → Konsekutivsatz."],
    ["Sie erklärt die Regel zweimal, damit wirklich jeder sie anwenden kann.", "Finalsatz", "Absicht → Finalsatz."],
    ["Der Rucksack war so schwer, dass mir die Schultern wehtaten.", "Konsekutivsatz", "Folge → Konsekutivsatz."],
    ["Wir gießen die Pflanzen, damit sie in der Hitze nicht vertrocknen.", "Finalsatz", "Ziel → Finalsatz."],
    ["Der Torwart reagierte blitzschnell, sodass der Ball nicht ins Tor ging.", "Konsekutivsatz", "„sodass“ → Konsekutivsatz."],
    ["Er schreibt sauber, damit der Lehrer alles gut lesen kann.", "Finalsatz", "Absicht → Finalsatz."],
    ["Das Rätsel war so knifflig, dass wir lange darüber nachdachten.", "Konsekutivsatz", "Folge → Konsekutivsatz."],
    ["Mia nimmt ihren Schirm mit, damit sie nicht nass wird.", "Finalsatz", "Zweck → Finalsatz."],
    ["Die Sonne schien den ganzen Tag, sodass das Wasser im See warm wurde.", "Konsekutivsatz", "„sodass“ → Konsekutivsatz."],
    ["Wir packen abends die Tasche, damit morgens keine Hektik entsteht.", "Finalsatz", "Absicht → Finalsatz."],
    ["Er sprach so leise, dass man genau hinhören musste.", "Konsekutivsatz", "Folge → Konsekutivsatz."]
  ];

  const M08_S2_TEMPLATES = [
    (it) => ({ type: "mc", topic: "Final- & Konsekutivsätze", prompt: `Welcher Adverbialsatz liegt vor? „${it[0]}“`, options: [it[1], it[1] === "Finalsatz" ? "Konsekutivsatz" : "Finalsatz", "Kausalsatz", "Temporalsatz"], correct: 0, rule: it[2] }),
    (it) => ({ type: "gap", topic: "Final- & Konsekutivsätze", prompt: `Finalsatz (Absicht) oder Konsekutivsatz (Folge)? „${it[0]}“`, answer: it[1], rule: it[2] }),
    (it) => ({ type: "mc", topic: "Final- & Konsekutivsätze", prompt: `Wozu (Final) oder Mit welcher Folge (Konsekutiv)? „${it[0]}“`, options: [it[1], it[1] === "Finalsatz" ? "Konsekutivsatz" : "Finalsatz", "Konzessivsatz", "Modalsatz"], correct: 0, rule: it[2] }),
    (it) => ({ type: "mc", topic: "Final- & Konsekutivsätze", prompt: `Bestimme den Nebensatz: „${it[0]}“`, options: [it[1], "Konditionalsatz", "Kausalsatz", "Relativsatz"], correct: 0, rule: it[2] }),
    (it) => ({ type: "gap", topic: "Final- & Konsekutivsätze", prompt: `Nenne den Fachbegriff (Finalsatz / Konsekutivsatz): „${it[0]}“`, answer: it[1], rule: it[2] }),
    (it) => ({ type: "mc", topic: "Final- & Konsekutivsätze", prompt: `Satzanalyse: „${it[0]}“`, options: [it[1], it[1] === "Finalsatz" ? "Konsekutivsatz" : "Finalsatz", "Subjektsatz", "Objektsatz"], correct: 0, rule: it[2] }),
    (it) => ({ type: "mc", topic: "Final- & Konsekutivsätze", prompt: `Erkenne Absicht vs. Folge: „${it[0]}“`, options: [it[1], it[1] === "Finalsatz" ? "Konsekutivsatz" : "Finalsatz", "Temporalsatz", "Lokalsatz"], correct: 0, rule: it[2] }),
    (it) => ({ type: "gap", topic: "Final- & Konsekutivsätze", prompt: `Bestimme den Nebensatztyp: „${it[0]}“`, answer: it[1], rule: it[2] }),
    (it) => ({ type: "mc", topic: "Final- & Konsekutivsätze", prompt: `Fachbegriff wählen: „${it[0]}“`, options: [it[1], it[1] === "Finalsatz" ? "Konsekutivsatz" : "Finalsatz", "Konzessivsatz", "Attributsatz"], correct: 0, rule: it[2] }),
    (it) => ({ type: "gap", topic: "Final- & Konsekutivsätze", prompt: `Abschluss-Check: „${it[0]}“`, answer: it[1], rule: it[2] })
  ];

  const M08_S3_ITEMS = [
    ["Als ich gestern nach Hause kam, lag schon Schnee.", "Temporalsatz", "Zeitangabe (Wann? einmalig in der Vergangenheit) → Temporalsatz."],
    ["Falls es morgen regnet, verlegen wir das Training in die Halle.", "Konditionalsatz", "Bedingung (Unter welcher Bedingung?) → Konditionalsatz."],
    ["Indem man laut vorliest, erkennt man eigene Fehler schneller.", "Modalsatz", "Art und Weise (Wie? Wodurch?) → Modalsatz."],
    ["Nachdem wir gegessen hatten, gingen wir noch spazieren.", "Temporalsatz", "Zeitliche Abfolge mit „nachdem“ → Temporalsatz."],
    ["Wenn du regelmäßig übst, wirst du bald viel sicherer.", "Konditionalsatz", "Bedingung → Konditionalsatz."],
    ["Er öffnete das Schloss, indem er den Code eingab.", "Modalsatz", "Mittel / Art und Weise mit „indem“ → Modalsatz."],
    ["Während Mia das Referat hielt, machten sich alle Notizen.", "Temporalsatz", "Gleichzeitigkeit mit „während“ → Temporalsatz."],
    ["Sofern alle einverstanden sind, starten wir am Montag.", "Konditionalsatz", "Bedingung mit „sofern“ → Konditionalsatz."],
    ["Sie sparte viel Zeit, dadurch dass sie eine Tabelle anlegte.", "Modalsatz", "Art und Weise → Modalsatz."],
    ["Bevor der Unterricht beginnt, lüften wir das Klassenzimmer.", "Temporalsatz", "Vorzeitigkeit mit „bevor“ → Temporalsatz."],
    ["Wenn die Sonne scheint, fahren wir mit dem Rad an den See.", "Konditionalsatz", "Bedingung → Konditionalsatz."],
    ["Man verbessert seinen Stil, indem man abwechslungsreiche Verben nutzt.", "Modalsatz", "Wodurch? → Modalsatz."],
    ["Sobald der Schlusspfiff ertönte, jubelten die Fans.", "Temporalsatz", "Zeitpunkt mit „sobald“ → Temporalsatz."],
    ["Falls du Hilfe brauchst, kannst du mich jederzeit anrufen.", "Konditionalsatz", "Bedingung → Konditionalsatz."],
    ["Er beruhigte den Hund, indem er leise mit ihm sprach.", "Modalsatz", "Wie beruhigte er ihn? → Modalsatz."],
    ["Seitdem Daniel im Verein spielt, hat er viele neue Freunde.", "Temporalsatz", "Zeitdauer mit „seitdem“ → Temporalsatz."],
    ["Wenn wir den Zug verpassen, nehmen wir den nächsten Bus.", "Konditionalsatz", "Bedingung → Konditionalsatz."],
    ["Sie löste das Rätsel, ohne dass ihr jemand geholfen hätte.", "Modalsatz", "Begleitumstand / Art und Weise → Modalsatz."],
    ["Als wir im Museum waren, sahen wir eine alte Ritterrüstung.", "Temporalsatz", "Einmalig in der Vergangenheit → Temporalsatz."],
    ["Falls kein Sturm aufzieht, findet das Schulfest draußen statt.", "Konditionalsatz", "Bedingung → Konditionalsatz."],
    ["Indem man Kommas setzt, gliedert man lange Sätze übersichtlich.", "Modalsatz", "Art und Weise → Modalsatz."],
    ["Ehe du das Heft abgibst, kontrolliere noch einmal alle Endungen.", "Temporalsatz", "Zeitpunkt mit „ehe“ → Temporalsatz."],
    ["Wenn alle zusammenarbeiten, schaffen wir die Aufgabe schnell.", "Konditionalsatz", "Bedingung → Konditionalsatz."],
    ["Der Sportler gewann das Rennen, indem er am Ende sprintete.", "Modalsatz", "Wodurch gewann er? → Modalsatz."],
    ["Bis der Regen aufhörte, warteten wir unter dem Vordach.", "Temporalsatz", "Zeitdauer mit „bis“ → Temporalsatz."],
    ["Falls die Bibliothek geschlossen ist, bestellen wir das Buch.", "Konditionalsatz", "Bedingung → Konditionalsatz."],
    ["Man schont die Umwelt, indem man öfter mit dem Fahrrad fährt.", "Modalsatz", "Art und Weise → Modalsatz."],
    ["Als der Gong ertönte, packten alle ihre Sachen ein.", "Temporalsatz", "Zeitpunkt → Temporalsatz."],
    ["Wenn du die Regel kennst, macht dir die Übung Spaß.", "Konditionalsatz", "Bedingung → Konditionalsatz."],
    ["Sie lernte die Vokabeln, indem sie kleine Karteikarten schrieb.", "Modalsatz", "Wie lernte sie? → Modalsatz."]
  ];

  const M08_S3_TEMPLATES = [
    (it) => ({ type: "mc", topic: "Temporal-, Konditional- & Modalsätze", prompt: `Bestimme den Adverbialsatz: „${it[0]}“`, options: [it[1], "Temporalsatz", "Konditionalsatz", "Modalsatz", "Kausalsatz"].filter((v, i, a) => a.indexOf(v) === i).slice(0, 4), correct: 0, rule: it[2] }),
    (it) => ({ type: "gap", topic: "Temporal-, Konditional- & Modalsätze", prompt: `Temporalsatz, Konditionalsatz oder Modalsatz? „${it[0]}“`, answer: it[1], rule: it[2] }),
    (it) => ({ type: "mc", topic: "Temporal-, Konditional- & Modalsätze", prompt: `Frageprobe: Wann? / Unter welcher Bedingung? / Wie? „${it[0]}“`, options: [it[1], "Temporalsatz", "Konditionalsatz", "Modalsatz", "Finalsatz"].filter((v, i, a) => a.indexOf(v) === i).slice(0, 4), correct: 0, rule: it[2] }),
    (it) => ({ type: "mc", topic: "Temporal-, Konditional- & Modalsätze", prompt: `Welcher Nebensatz liegt vor? „${it[0]}“`, options: [it[1], "Konzessivsatz", "Konsekutivsatz", "Subjektsatz"].concat(["Temporalsatz"]).filter((v, i, a) => a.indexOf(v) === i).slice(0, 4), correct: 0, rule: it[2] }),
    (it) => ({ type: "gap", topic: "Temporal-, Konditional- & Modalsätze", prompt: `Nenne den Fachbegriff: „${it[0]}“`, answer: it[1], rule: it[2] }),
    (it) => ({ type: "mc", topic: "Temporal-, Konditional- & Modalsätze", prompt: `Satzgefüge bestimmen: „${it[0]}“`, options: [it[1], "Temporalsatz", "Konditionalsatz", "Modalsatz", "Kausalsatz"].filter((v, i, a) => a.indexOf(v) === i).slice(0, 4), correct: 0, rule: it[2] }),
    (it) => ({ type: "mc", topic: "Temporal-, Konditional- & Modalsätze", prompt: `Welche Art von Adverbialsatz ist hier enthalten? „${it[0]}“`, options: [it[1], "Finalsatz", "Konzessivsatz", "Attributsatz"].concat(["Modalsatz"]).filter((v, i, a) => a.indexOf(v) === i).slice(0, 4), correct: 0, rule: it[2] }),
    (it) => ({ type: "gap", topic: "Temporal-, Konditional- & Modalsätze", prompt: `Bestimme den Nebensatztyp: „${it[0]}“`, answer: it[1], rule: it[2] }),
    (it) => ({ type: "mc", topic: "Temporal-, Konditional- & Modalsätze", prompt: `Fachbegriff-Check: „${it[0]}“`, options: [it[1], "Temporalsatz", "Konditionalsatz", "Modalsatz", "Kausalsatz"].filter((v, i, a) => a.indexOf(v) === i).slice(0, 4), correct: 0, rule: it[2] }),
    (it) => ({ type: "gap", topic: "Temporal-, Konditional- & Modalsätze", prompt: `Abschluss-Check Adverbialsätze: „${it[0]}“`, answer: it[1], rule: it[2] })
  ];

  // --------------------------------------------------------------------------
  // MODUL 9: Gliedsätze & Satzgefüge (k7-m09-s1, s2, s3)
  // --------------------------------------------------------------------------
  const M09_S1_ITEMS = [
    ["Wer zuletzt lacht, lacht am besten.", "Wer oder was lacht am besten? → Subjektsatz."],
    ["Dass du pünktlich kommst, freut mich sehr.", "Wer oder was freut mich sehr? → Subjektsatz."],
    ["Ob morgen die Sonne scheint, ist noch unsicher.", "Wer oder was ist noch unsicher? → Subjektsatz."],
    ["Wer regelmäßig übt, wird bald große Fortschritte machen.", "Wer oder was wird Fortschritte machen? → Subjektsatz."],
    ["Dass Sport gesund ist, weiß heute jedes Kind.", "Wer oder was ist heute bekannt / steht hier als Subjekt? → Subjektsatz."],
    ["Was du heute kannst besorgen, das verschiebe nicht auf morgen.", "Wer oder was soll nicht verschoben werden? → Subjektsatz."],
    ["Ob wir das Finale erreichen, hängt vom nächsten Spiel ab.", "Wer oder was hängt vom nächsten Spiel ab? → Subjektsatz."],
    ["Dass alle zusammenhalten, ist in einer Klasse besonders wichtig.", "Wer oder was ist besonders wichtig? → Subjektsatz."],
    ["Wer anderen eine Grube gräbt, fällt selbst hinein.", "Wer oder was fällt selbst hinein? → Subjektsatz."],
    ["Wie das Rätsel gelöst wird, bleibt noch ein Geheimnis.", "Wer oder was bleibt ein Geheimnis? → Subjektsatz."],
    ["Dass der Zug Verspätung hat, wurde gerade durchgesagt.", "Wer oder was wurde durchgesagt? → Subjektsatz."],
    ["Wer die Regel beherrscht, macht im Diktat kaum Fehler.", "Wer oder was macht kaum Fehler? → Subjektsatz."],
    ["Ob der Ausflug stattfindet, entscheidet sich morgen früh.", "Wer oder was entscheidet sich morgen früh? → Subjektsatz."],
    ["Dass du mir geholfen hast, war wirklich sehr nett.", "Wer oder was war sehr nett? → Subjektsatz."],
    ["Wann der Bus abfährt, steht auf dem Fahrplan.", "Wer oder was steht auf dem Fahrplan? → Subjektsatz."],
    ["Wer gut zuhört, versteht die Aufgabe sofort.", "Wer oder was versteht die Aufgabe sofort? → Subjektsatz."],
    ["Dass Lesen die Fantasie anregt, ist längst bewiesen.", "Wer oder was ist längst bewiesen? → Subjektsatz."],
    ["Ob er die Einladung annimmt, wird sich bald zeigen.", "Wer oder was wird sich bald zeigen? → Subjektsatz."],
    ["Was im Buch passiert, fesselt alle Leser.", "Wer oder was fesselt alle Leser? → Subjektsatz."],
    ["Dass niemand verletzt wurde, ist das Wichtigste.", "Wer oder was ist das Wichtigste? → Subjektsatz."],
    ["Wer zuerst kommt, mahlt zuerst.", "Wer oder was mahlt zuerst? → Subjektsatz."],
    ["Wo der Schlüssel liegt, weiß leider niemand.", "Wer oder was ist niemandem bekannt? → Subjektsatz."],
    ["Dass wir gewonnen haben, feierte die ganze Schule.", "Ersatzprobe „Das“ als Subjekt → Subjektsatz."],
    ["Ob das Experiment gelingt, wird sich gleich zeigen.", "Wer oder was wird sich gleich zeigen? → Subjektsatz."],
    ["Wer sich anstrengt, erreicht seine Ziele.", "Wer oder was erreicht seine Ziele? → Subjektsatz."],
    ["Dass Wasser bei null Grad gefriert, lernt man in Physik.", "Ersatzprobe „Es/Das“ → Subjektsatz."],
    ["Wie der Film endet, wird hier noch nicht verraten.", "Wer oder was wird noch nicht verraten? → Subjektsatz."],
    ["Wer einen Freund hat, ist niemals allein.", "Wer oder was ist niemals allein? → Subjektsatz."],
    ["Dass du so fleißig trainierst, zahlt sich bald aus.", "Wer oder was zahlt sich bald aus? → Subjektsatz."],
    ["Ob wir im See baden dürfen, hängt von der Wassertemperatur ab.", "Wer oder was hängt von der Temperatur ab? → Subjektsatz."]
  ];

  const M09_S1_TEMPLATES = [
    (it) => ({ type: "mc", topic: "Subjektsätze", prompt: `Welche Satzgliedfunktion übernimmt der Nebensatz? „${it[0]}“`, options: ["Subjektsatz", "Objektsatz", "Attributsatz", "Finalsatz"], correct: 0, rule: it[1] }),
    (it) => ({ type: "gap", topic: "Subjektsätze", prompt: `Bestimme den Gliedsatz (Subjektsatz / Objektsatz / Attributsatz): „${it[0]}“`, answer: "Subjektsatz", rule: it[1] }),
    (it) => ({ type: "mc", topic: "Subjektsätze", prompt: `Frageprobe „Wer oder was?“: „${it[0]}“`, options: ["Subjektsatz", "Objektsatz", "Attributsatz", "Kausalsatz"], correct: 0, rule: it[1] }),
    (it) => ({ type: "mc", topic: "Subjektsätze", prompt: `Welcher Gliedsatz liegt hier vor? „${it[0]}“`, options: ["Subjektsatz", "Temporalsatz", "Objektsatz", "Attributsatz"], correct: 0, rule: it[1] }),
    (it) => ({ type: "gap", topic: "Subjektsätze", prompt: `Nenne die Gliedsatzart: „${it[0]}“`, answer: "Subjektsatz", rule: it[1] }),
    (it) => ({ type: "mc", topic: "Subjektsätze", prompt: `Ersetze den Nebensatz durch „es/das“ → Satzgliedfunktion? „${it[0]}“`, options: ["Subjektsatz", "Objektsatz", "Attributsatz", "Modalsatz"], correct: 0, rule: it[1] }),
    (it) => ({ type: "mc", topic: "Subjektsätze", prompt: `Satzanalyse Gliedsatz: „${it[0]}“`, options: ["Subjektsatz", "Objektsatz", "Attributsatz", "Konzessivsatz"], correct: 0, rule: it[1] }),
    (it) => ({ type: "gap", topic: "Subjektsätze", prompt: `Bestimme den Nebensatz: „${it[0]}“`, answer: "Subjektsatz", rule: it[1] }),
    (it) => ({ type: "mc", topic: "Subjektsätze", prompt: `Fachbegriff-Check: „${it[0]}“`, options: ["Subjektsatz", "Objektsatz", "Attributsatz", "Finalsatz"], correct: 0, rule: it[1] }),
    (it) => ({ type: "gap", topic: "Subjektsätze", prompt: `Abschluss-Check Subjektsätze: „${it[0]}“`, answer: "Subjektsatz", rule: it[1] })
  ];

  const M09_S2_ITEMS = [
    ["Alle wissen, dass Wasser bei 100 Grad kocht.", "Wen oder was wissen alle? → Objektsatz."],
    ["Ich hoffe sehr, dass du bald wieder gesund wirst.", "Wen oder was hoffe ich? → Objektsatz."],
    ["Daniel fragt, wann das nächste Training beginnt.", "Wen oder was fragt Daniel? → Objektsatz."],
    ["Wir sehen, dass sich die Mühe wirklich gelohnt hat.", "Wen oder was sehen wir? → Objektsatz."],
    ["Mia erzählt, was sie in den Ferien erlebt hat.", "Wen oder was erzählt Mia? → Objektsatz."],
    ["Der Lehrer erklärt, wie man Kommas richtig setzt.", "Wen oder was erklärt der Lehrer? → Objektsatz."],
    ["Niemand weiß, ob der Schatz jemals gefunden wurde.", "Wen oder was weiß niemand? → Objektsatz."],
    ["Tim hat vergessen, wo er sein Heft hingelegt hat.", "Wen oder was hat Tim vergessen? → Objektsatz."],
    ["Wir glauben fest, dass unsere Mannschaft gewinnen kann.", "Wen oder was glauben wir? → Objektsatz."],
    ["Die Zuschauer merken sofort, dass das Spiel spannend wird.", "Wen oder was merken die Zuschauer? → Objektsatz."],
    ["Ich verspreche dir, dass ich pünktlich am Bahnhof bin.", "Wen oder was verspreche ich dir? → Objektsatz."],
    ["Sie überlegt lange, welche Antwort am besten passt.", "Wen oder was überlegt sie? → Objektsatz."],
    ["Der Trainer lobt, wie fair alle heute gespielt haben.", "Wen oder was lobt der Trainer? → Objektsatz."],
    ["Alle wünschen sich, dass das Schulfest ein Erfolg wird.", "Wen oder was wünschen sich alle? → Objektsatz."],
    ["Jonas erkennt sofort, dass in der Rechnung ein Fehler steckt.", "Wen oder was erkennt Jonas? → Objektsatz."],
    ["Wir bedauern, dass das Konzert verschoben werden musste.", "Wen oder was bedauern wir? → Objektsatz."],
    ["Die Zeitung berichtet, dass ein neuer Radweg gebaut wird.", "Wen oder was berichtet die Zeitung? → Objektsatz."],
    ["Ich erinnere mich gut, wie wir damals im See geschwommen sind.", "Woran / was erinnere ich mich? → Objektsatz."],
    ["Er behauptet, dass er das Rätsel ganz allein gelöst habe.", "Wen oder was behauptet er? → Objektsatz."],
    ["Wir prüfen genau, ob alle Angaben richtig sind.", "Wen oder was prüfen wir? → Objektsatz."],
    ["Lena fragt ihre Freundin, ob sie mit ins Kino kommt.", "Wen oder was fragt Lena? → Objektsatz."],
    ["Der Kapitän sieht, dass am Horizont ein Gewitter aufzieht.", "Wen oder was sieht der Kapitän? → Objektsatz."],
    ["Alle hören gespannt zu, was der Gastredner berichtet.", "Wen oder was hören alle? → Objektsatz."],
    ["Ich finde, dass dieses Buch einen Preis verdient hat.", "Wen oder was finde ich? → Objektsatz."],
    ["Sie bestätigt, dass der Termin am Freitag stattfindet.", "Wen oder was bestätigt sie? → Objektsatz."],
    ["Wir ahnten nicht, wie hoch der Berg wirklich ist.", "Wen oder was ahnten wir nicht? → Objektsatz."],
    ["Der Arzt empfiehlt, dass man viel Wasser trinkt.", "Wen oder was empfiehlt der Arzt? → Objektsatz."],
    ["Er zeigt uns, wie der neue Trick funktioniert.", "Wen oder was zeigt er uns? → Objektsatz."],
    ["Alle hoffen, dass der Schnee bis Weihnachten liegen bleibt.", "Wen oder was hoffen alle? → Objektsatz."],
    ["Ich merke mir, dass nach „beim“ großgeschrieben wird.", "Wen oder was merke ich mir? → Objektsatz."]
  ];

  const M09_S2_TEMPLATES = [
    (it) => ({ type: "mc", topic: "Objektsätze", prompt: `Welche Satzgliedfunktion übernimmt der Nebensatz? „${it[0]}“`, options: ["Objektsatz", "Subjektsatz", "Attributsatz", "Temporalsatz"], correct: 0, rule: it[1] }),
    (it) => ({ type: "gap", topic: "Objektsätze", prompt: `Bestimme den Gliedsatz (Subjektsatz / Objektsatz / Attributsatz): „${it[0]}“`, answer: "Objektsatz", rule: it[1] }),
    (it) => ({ type: "mc", topic: "Objektsätze", prompt: `Frageprobe „Wen oder was?“: „${it[0]}“`, options: ["Objektsatz", "Subjektsatz", "Attributsatz", "Kausalsatz"], correct: 0, rule: it[1] }),
    (it) => ({ type: "mc", topic: "Objektsätze", prompt: `Welcher Gliedsatz liegt vor? „${it[0]}“`, options: ["Objektsatz", "Subjektsatz", "Attributsatz", "Finalsatz"], correct: 0, rule: it[1] }),
    (it) => ({ type: "gap", topic: "Objektsätze", prompt: `Nenne die Gliedsatzart: „${it[0]}“`, answer: "Objektsatz", rule: it[1] }),
    (it) => ({ type: "mc", topic: "Objektsätze", prompt: `Satzanalyse: „${it[0]}“`, options: ["Objektsatz", "Subjektsatz", "Attributsatz", "Konzessivsatz"], correct: 0, rule: it[1] }),
    (it) => ({ type: "mc", topic: "Objektsätze", prompt: `Erkenne den Gliedsatz: „${it[0]}“`, options: ["Objektsatz", "Subjektsatz", "Attributsatz", "Modalsatz"], correct: 0, rule: it[1] }),
    (it) => ({ type: "gap", topic: "Objektsätze", prompt: `Bestimme den Nebensatz: „${it[0]}“`, answer: "Objektsatz", rule: it[1] }),
    (it) => ({ type: "mc", topic: "Objektsätze", prompt: `Fachbegriff-Check: „${it[0]}“`, options: ["Objektsatz", "Subjektsatz", "Attributsatz", "Lokalsatz"], correct: 0, rule: it[1] }),
    (it) => ({ type: "gap", topic: "Objektsätze", prompt: `Abschluss-Check Objektsätze: „${it[0]}“`, answer: "Objektsatz", rule: it[1] })
  ];

  const M09_S3_ITEMS = [
    ["Die Hoffnung, dass das Wetter besser wird, gaben wir nicht auf.", "Beschreibt das Nomen „die Hoffnung“ näher → Attributsatz."],
    ["Das Buch, das ich gestern gekauft habe, ist sehr dick.", "Beschreibt das Nomen „das Buch“ näher → Attributsatz."],
    ["Der Gedanke, dass wir bald Ferien haben, motiviert alle.", "Beschreibt „der Gedanke“ näher → Attributsatz."],
    ["Die Frage, ob der Zug pünktlich fährt, blieb offen.", "Beschreibt „die Frage“ näher → Attributsatz."],
    ["Der Freund, dem ich vertrauen kann, hilft mir immer.", "Beschreibt „der Freund“ näher → Attributsatz."],
    ["Die Nachricht, dass unser Team gewonnen hat, verbreitete sich schnell.", "Beschreibt „die Nachricht“ näher → Attributsatz."],
    ["Das Haus, in dem meine Großeltern wohnen, hat einen großen Garten.", "Beschreibt „das Haus“ näher → Attributsatz."],
    ["Die Angst, dass man im Test etwas vergisst, ist oft unbegründet.", "Beschreibt „die Angst“ näher → Attributsatz."],
    ["Der Plan, den wir gemeinsam entworfen haben, funktioniert super.", "Beschreibt „der Plan“ näher → Attributsatz."],
    ["Die Freude, dass alle gesund zurückgekehrt sind, war riesig.", "Beschreibt „die Freude“ näher → Attributsatz."],
    ["Der Vorschlag, dass wir ins Museum gehen, fand viel Zustimmung.", "Beschreibt „der Vorschlag“ näher → Attributsatz."],
    ["Die Stadt, aus der mein Trainer stammt, liegt an der Küste.", "Beschreibt „die Stadt“ näher → Attributsatz."],
    ["Die Gewissheit, dass wir gut vorbereitet sind, gibt uns Ruhe.", "Beschreibt „die Gewissheit“ näher → Attributsatz."],
    ["Das Lied, dessen Melodie alle mitsingen, läuft im Radio.", "Beschreibt „das Lied“ näher → Attributsatz."],
    ["Der Beweis, dass die Erde rund ist, wurde schon früh erbracht.", "Beschreibt „der Beweis“ näher → Attributsatz."],
    ["Die Aufgabe, die an der Tafel steht, lösen wir zusammen.", "Beschreibt „die Aufgabe“ näher → Attributsatz."],
    ["Der Wunsch, dass einmal Frieden auf der Welt herrscht, bewegt viele.", "Beschreibt „der Wunsch“ näher → Attributsatz."],
    ["Die Brücke, über die wir radeln, wurde neu gebaut.", "Beschreibt „die Brücke“ näher → Attributsatz."],
    ["Die Tatsache, dass Wasser Leben ermöglicht, ist faszinierend.", "Beschreibt „die Tatsache“ näher → Attributsatz."],
    ["Der Schüler, der das Gedicht vortrug, bekam viel Applaus.", "Beschreibt „der Schüler“ näher → Attributsatz."],
    ["Die Sorge, dass der Regen nicht aufhört, war zum Glück unnötig.", "Beschreibt „die Sorge“ näher → Attributsatz."],
    ["Das Fahrrad, das vor der Tür steht, gehört Daniel.", "Beschreibt „das Fahrrad“ näher → Attributsatz."],
    ["Die Idee, dass wir einen Schulgarten anlegen, begeistert alle.", "Beschreibt „die Idee“ näher → Attributsatz."],
    ["Der Berg, den wir im Urlaub bestiegen haben, war sehr hoch.", "Beschreibt „der Berg“ näher → Attributsatz."],
    ["Die Erinnerung, wie wir am Lagerfeuer saßen, bleibt lebendig.", "Beschreibt „die Erinnerung“ näher → Attributsatz."],
    ["Das Geschenk, über das sich Mia am meisten freute, war ein Buch.", "Beschreibt „das Geschenk“ näher → Attributsatz."],
    ["Die Entscheidung, dass wir heute trainieren, war goldrichtig.", "Beschreibt „die Entscheidung“ näher → Attributsatz."],
    ["Der Tag, an dem die Ferien beginnen, rückt immer näher.", "Beschreibt „der Tag“ näher → Attributsatz."],
    ["Die Regel, die wir heute gelernt haben, ist leicht zu merken.", "Beschreibt „die Regel“ näher → Attributsatz."],
    ["Der Moment, als der Schlusspfiff ertönte, war unvergesslich.", "Beschreibt „der Moment“ näher → Attributsatz."]
  ];

  const M09_S3_TEMPLATES = [
    (it) => ({ type: "mc", topic: "Attributsätze", prompt: `Welche Funktion hat der Nebensatz? „${it[0]}“`, options: ["Attributsatz", "Subjektsatz", "Objektsatz", "Finalsatz"], correct: 0, rule: it[1] }),
    (it) => ({ type: "gap", topic: "Attributsätze", prompt: `Bestimme den Gliedsatz (Subjektsatz / Objektsatz / Attributsatz): „${it[0]}“`, answer: "Attributsatz", rule: it[1] }),
    (it) => ({ type: "mc", topic: "Attributsätze", prompt: `Bezieht sich auf ein Nomen im Hauptsatz → Fachbegriff? „${it[0]}“`, options: ["Attributsatz", "Subjektsatz", "Objektsatz", "Kausalsatz"], correct: 0, rule: it[1] }),
    (it) => ({ type: "mc", topic: "Attributsätze", prompt: `Welcher Gliedsatz liegt vor? „${it[0]}“`, options: ["Attributsatz", "Subjektsatz", "Objektsatz", "Temporalsatz"], correct: 0, rule: it[1] }),
    (it) => ({ type: "gap", topic: "Attributsätze", prompt: `Nenne die Gliedsatzart: „${it[0]}“`, answer: "Attributsatz", rule: it[1] }),
    (it) => ({ type: "mc", topic: "Attributsätze", prompt: `Satzanalyse Gliedsatz: „${it[0]}“`, options: ["Attributsatz", "Subjektsatz", "Objektsatz", "Konzessivsatz"], correct: 0, rule: it[1] }),
    (it) => ({ type: "mc", topic: "Attributsätze", prompt: `Erkenne den Gliedsatz: „${it[0]}“`, options: ["Attributsatz", "Subjektsatz", "Objektsatz", "Modalsatz"], correct: 0, rule: it[1] }),
    (it) => ({ type: "gap", topic: "Attributsätze", prompt: `Bestimme den Nebensatz: „${it[0]}“`, answer: "Attributsatz", rule: it[1] }),
    (it) => ({ type: "mc", topic: "Attributsätze", prompt: `Fachbegriff-Check: „${it[0]}“`, options: ["Attributsatz", "Subjektsatz", "Objektsatz", "Konsekutivsatz"], correct: 0, rule: it[1] }),
    (it) => ({ type: "gap", topic: "Attributsätze", prompt: `Abschluss-Check Attributsätze: „${it[0]}“`, answer: "Attributsatz", rule: it[1] })
  ];

  const attributeItem = (sentence, answer, focus, rule, ...wrongTypes) =>
    ({ sentence, answer, focus, mcPrompt: focus, rule, options: [answer, ...wrongTypes] });

  const M09_S4_TIERS = [
    [
      attributeItem("Der freundliche Hausmeister öffnet die Turnhalle.", "Adjektivattribut", "Welcher Attributtyp ist „freundliche“ in „der freundliche Hausmeister“?", "Das Adjektiv „freundliche“ beschreibt das Nomen „Hausmeister“ näher.", "Genitivattribut", "Präpositionalattribut", "Apposition"),
      attributeItem("Das Heft der Schülerin liegt auf dem Tisch.", "Genitivattribut", "Wie heißt das Attribut „der Schülerin“?", "„Der Schülerin“ steht im Genitiv und beschreibt das Nomen „Heft“.", "Adjektivattribut", "Präpositionalattribut", "Attributsatz"),
      attributeItem("Die Angst vor der Prüfung ist verständlich.", "Präpositionalattribut", "Welcher Typ ist „vor der Prüfung“ in diesem Satz?", "Die Präpositionalgruppe ergänzt das Nomen „Angst“ und ist deshalb ein Präpositionalattribut.", "Präpositionalobjekt", "Adverbiale Bestimmung", "Genitivattribut"),
      attributeItem("Frau Meier, unsere neue Lehrerin, begrüßt die Klasse.", "Apposition", "Wie heißt der Zusatz „unsere neue Lehrerin“?", "Der Zusatz erläutert das Nomen „Frau Meier“ näher: eine Apposition.", "Adjektivattribut", "Genitivattribut", "Attributsatz"),
      attributeItem("Der Junge, der vorne sitzt, liest ein Buch.", "Attributsatz", "Welcher Typ ist der Relativsatz „der vorne sitzt“?", "Der Relativsatz beschreibt das Nomen „Junge“ näher und ist ein Attributsatz.", "Subjektsatz", "Objektsatz", "Adverbialsatz"),
      attributeItem("Die alte Eiche steht mitten im Park.", "Adjektivattribut", "Welches Attribut steckt in „die alte Eiche“?", "„Alte“ ist ein Adjektiv, das das Nomen „Eiche“ näher bestimmt.", "Genitivattribut", "Apposition", "Präpositionalattribut"),
      attributeItem("Die Farbe des Fahrrads ist besonders leuchtend.", "Genitivattribut", "Welche Art Attribut ist „des Fahrrads“?", "„Des Fahrrads“ steht im Genitiv und hängt vom Nomen „Farbe“ ab.", "Adjektivattribut", "Präpositionalattribut", "Attributsatz"),
      attributeItem("Der Weg durch den Wald ist heute gesperrt.", "Präpositionalattribut", "Was ist „durch den Wald“ in „der Weg durch den Wald“?", "Die Präpositionalgruppe beschreibt das Nomen „Weg“ genauer.", "Präpositionalobjekt", "Adverbiale Bestimmung", "Apposition"),
      attributeItem("Berlin, die Hauptstadt Deutschlands, zieht viele Besucher an.", "Apposition", "Welche Bezeichnung passt zu „die Hauptstadt Deutschlands“?", "Der Nachtrag erläutert „Berlin“ und ist eine Apposition.", "Adjektivattribut", "Genitivattribut", "Attributsatz"),
      attributeItem("Das Buch, das auf dem Fensterbrett liegt, gehört mir.", "Attributsatz", "Wie heißt der Relativsatz „das auf dem Fensterbrett liegt“?", "Der Relativsatz bezieht sich auf „Buch“ und ist ein Attributsatz.", "Objektsatz", "Subjektsatz", "Kausalsatz")
    ],
    [
      attributeItem("Die Vorfreude auf die Ferien wächst.", "Präpositionalattribut", "Welche Funktion hat „auf die Ferien“ beim Nomen „Vorfreude“?", "Die Präpositionalgruppe beschreibt das Nomen „Vorfreude“ näher: Präpositionalattribut.", "Präpositionalobjekt", "Adverbiale Bestimmung", "Apposition"),
      attributeItem("Sie wartet auf den Bus.", "Präpositionalobjekt", "Was ist „auf den Bus“ in „Sie wartet auf den Bus“?", "Die Präposition „auf“ wird vom Verb „warten“ verlangt: Präpositionalobjekt.", "Präpositionalattribut", "Adverbiale Bestimmung", "Genitivattribut"),
      attributeItem("Sie liest im Garten.", "Adverbiale Bestimmung", "Welche Funktion hat „im Garten“ für die Handlung „liest“?", "„Im Garten“ nennt den Ort der Handlung und ist eine lokale Adverbiale Bestimmung.", "Präpositionalattribut", "Präpositionalobjekt", "Apposition"),
      attributeItem("Die Sorge um den verletzten Vogel ließ sie nicht los.", "Präpositionalattribut", "Welches Nomen wird durch „um den verletzten Vogel“ näher bestimmt?", "Die Wortgruppe ergänzt das Nomen „Sorge“: Präpositionalattribut.", "Präpositionalobjekt", "Adverbiale Bestimmung", "Attributsatz"),
      attributeItem("Er denkt an den Bus.", "Präpositionalobjekt", "Welche Satzgliedfunktion hat „an den Bus“ nach „denken“?", "Die Verbindung „denken an“ verlangt diese Präposition: Präpositionalobjekt.", "Präpositionalattribut", "Adverbiale Bestimmung", "Adjektivattribut"),
      attributeItem("Der Bericht über das Schulfest erscheint morgen.", "Präpositionalattribut", "Was ist „über das Schulfest“ beim Nomen „Bericht“?", "Die Präpositionalgruppe bezieht sich auf das Nomen „Bericht“ und ist ein Attribut.", "Präpositionalobjekt", "Adverbiale Bestimmung", "Attributsatz"),
      attributeItem("Am Abend spielt die Band auf dem Schulhof.", "Adverbiale Bestimmung", "Welche Funktion hat „am Abend“ im Satz?", "„Am Abend“ nennt den Zeitpunkt der Handlung und ist eine temporale Adverbiale.", "Präpositionalattribut", "Präpositionalobjekt", "Genitivattribut"),
      attributeItem("Die Hoffnung auf einen Sieg blieb bestehen.", "Präpositionalattribut", "Welches Nomen wird durch „auf einen Sieg“ ergänzt?", "„Auf einen Sieg“ hängt vom Nomen „Hoffnung“ ab: Präpositionalattribut.", "Präpositionalobjekt", "Adverbiale Bestimmung", "Apposition"),
      attributeItem("Der Schüler aus Nürnberg gewinnt den Vorlesewettbewerb.", "Präpositionalattribut", "Welches Attribut beschreibt „der Schüler“ näher?", "„Aus Nürnberg“ gehört zur Nomengruppe „der Schüler“ und ist ein Präpositionalattribut.", "Präpositionalobjekt", "Adverbiale Bestimmung", "Genitivattribut"),
      attributeItem("Im Garten wartet sie auf ihren Bruder.", "Adverbiale Bestimmung", "Was ist „Im Garten“ in diesem Satz?", "Die Wortgruppe nennt den Ort des Wartens und ist eine lokale Adverbiale Bestimmung.", "Präpositionalattribut", "Präpositionalobjekt", "Apposition")
    ],
    [
      attributeItem("Der Schüler aus Nürnberg löst die Aufgabe.", "kein eigenes Satzglied", "Was zeigt die Umstellprobe bei „Der Schüler aus Nürnberg“?", "Die ganze Nomengruppe kann gemeinsam ins Vorfeld rücken; „aus Nürnberg“ bleibt beim Nomen und ist kein eigenes Satzglied.", "ein eigenes Satzglied", "Präpositionalobjekt", "Adverbiale Bestimmung"),
      attributeItem("Die Angst vor dem Gewitter macht dem Hund zu schaffen.", "Präpositionalattribut", "Woran erkennst du „vor dem Gewitter“ als Attribut?", "Die Präpositionalgruppe gehört zum Nomen „Angst“; sie beschreibt nicht die Handlung „macht zu schaffen“.", "Präpositionalobjekt", "Adverbiale Bestimmung", "Attributsatz"),
      attributeItem("Der Hund fürchtet sich vor dem Gewitter.", "Präpositionalobjekt", "Welche Rolle spielt „vor dem Gewitter“ nach „sich fürchten“?", "Das Verb „sich fürchten“ verlangt „vor“: Präpositionalobjekt, kein Attribut.", "Präpositionalattribut", "Adverbiale Bestimmung", "Apposition"),
      attributeItem("Der Ordner mit den Arbeitsblättern steht im Regal.", "Präpositionalattribut", "Welches Wort wird durch „mit den Arbeitsblättern“ näher beschrieben?", "Die Präpositionalgruppe gehört zum Nomen „Ordner“ und ist ein Präpositionalattribut.", "Präpositionalobjekt", "Adverbiale Bestimmung", "Attributsatz"),
      attributeItem("Mia arbeitet mit den Arbeitsblättern am Fenster.", "Adverbiale Bestimmung", "Welche Funktion hat „am Fenster“ bei „arbeitet“?", "„Am Fenster“ gibt den Ort der Handlung an: lokale Adverbiale Bestimmung.", "Präpositionalattribut", "Präpositionalobjekt", "Genitivattribut"),
      attributeItem("Der Wunsch, die Mannschaft zu unterstützen, ist groß.", "Attributsatz", "Welchen Typ hat „die Mannschaft zu unterstützen“ zum Nomen „Wunsch“?", "Die Infinitivgruppe ergänzt das Nomen „Wunsch“ und funktioniert als Attributsatz.", "Objektsatz", "Präpositionalattribut", "Adverbiale Bestimmung"),
      attributeItem("Meine Freundin aus der Parallelklasse hilft mir.", "Präpositionalattribut", "Welche Wortgruppe bewegt sich bei der Umstellprobe mit „Freundin“?", "„Aus der Parallelklasse“ gehört zur Nomengruppe „meine Freundin“.", "Präpositionalobjekt", "Adverbiale Bestimmung", "Apposition"),
      attributeItem("Der Bericht des Reporters über das Finale war spannend.", "Genitivattribut", "Welcher Attributtyp ist „des Reporters“?", "„Des Reporters“ steht im Genitiv und bestimmt „Bericht“ näher.", "Adjektivattribut", "Präpositionalattribut", "Attributsatz"),
      attributeItem("Der Bericht des Reporters über das Finale war spannend.", "Präpositionalattribut", "Welcher Attributtyp ist „über das Finale“ zum Nomen „Bericht“?", "Die Präpositionalgruppe bezieht sich auf „Bericht“ und ist ein Präpositionalattribut.", "Präpositionalobjekt", "Adverbiale Bestimmung", "Genitivattribut"),
      attributeItem("Die Schülerin, die den Preis gewonnen hat, bedankt sich.", "Attributsatz", "Worauf bezieht sich der Relativsatz „die den Preis gewonnen hat“?", "Der Relativsatz beschreibt die Nomengruppe „die Schülerin“ genauer.", "Subjektsatz", "Objektsatz", "Temporalsatz")
    ]
  ];

  // --------------------------------------------------------------------------
  // MODUL 10: Die Inhaltsangabe (k7-m10-s1, s2, s3)
  // --------------------------------------------------------------------------
  const M10_S1_ITEMS = [
    ["Autor, Titel, Textsorte, Erscheinungsjahr und Kernthema", "Eigene Meinung und Bewertung des Schlusses", "Wörtliche Zitate aus der spannendsten Szene", "Welche Angaben gehören zwingend in den Einleitungssatz einer Inhaltsangabe?"],
    ["TATTE (Textsorte, Autor, Titel, Thema, Erscheinungsjahr)", "ABCDE (Anfang, Bewertung, Charakter, Datum, Ende)", "WORT (Wertung, Ort, Rede, Temperatur)", "Welche Merkformel hilft beim Schreiben des Einleitungssatzes?"],
    ["Sachlich und knapp in 1 bis 2 Sätzen", "Spannend und geheimnisvoll über eine ganze Seite", "In der Ich-Form als persönlicher Brief", "Wie wird der Einleitungssatz einer Inhaltsangabe formuliert?"],
    ["In der Kurzgeschichte „Nachts schlafen die Ratten doch“ (1947) von Wolfgang Borchert geht es um...", "Ich fand die Geschichte von Wolfgang Borchert total traurig und spannend...", "Es war einmal ein kleiner Junge namens Jürgen, der in den Trümmern saß...", "Welcher Einstieg ist ein vorbildlicher Einleitungssatz?"],
    ["Das zentrale Thema / die Kernaussage des Textes", "Die Auflösung jeder einzelnen Nebenhandlung", "Eine Liste aller vorkommenden Adjektive", "Was fasst der „Thema“-Teil des Einleitungssatzes zusammen?"],
    ["In Anführungszeichen (z. B. „Die Küchenuhr“)", "In Großbuchstaben ohne Satzzeichen", "In runden Klammern", "Wie wird der Titel einer Kurzgeschichte im Einleitungssatz geschrieben?"],
    ["Die genaue Textsorte (z. B. Kurzgeschichte, Fabel, Ballade, Erzählung)", "Immer das Wort „Buch“", "Gar keine Textsortenbezeichnung", "Was muss im Einleitungssatz vor oder nach dem Titel genannt werden?"],
    ["In der Fabel „Der Fuchs und der Rabe“ von Gotthold Ephraim Lessing handelt es sich um...", "Heute schreibe ich eine Inhaltsangabe über einen schlauen Fuchs...", "Der Rabe saß auf einem Baum und hatte ein Stück Käse im Schnabel...", "Welcher Satz eignet sich als Einleitung einer Fabel-Inhaltsangabe?"],
    ["Nein, das Ende wird im Einleitungssatz noch nicht vorweggenommen", "Ja, die genaue Schlusspointe steht immer im ersten Satz", "Ja, zusammen mit der eigenen Note für den Autor", "Wird die überraschende Schlusspointe schon im Einleitungssatz verraten?"],
    ["In der Ballade „Der Handschuh“ (1797) von Friedrich Schiller geht es um...", "Friedrich Schiller schrieb viele Gedichte, und eines davon heißt Handschuh...", "Ich möchte euch heute erzählen, was in dem Gedicht passiert...", "Welcher Einleitungssatz erfüllt alle Gymnasium-Kriterien?"]
  ];

  const M10_S1_TEMPLATES = Array.from({ length: 30 }, (_, r) => (it) => ({
    type: r % 3 === 1 ? "gap" : "mc",
    topic: "Einleitungssatz Inhaltsangabe",
    prompt: r % 3 === 1 ? `Wie lautet die 5-Buchstaben-Merkformel für den Einleitungssatz (Textsorte, Autor, Titel, Thema, Erscheinungsjahr)?` : `${it[3]} (Runde ${r + 1})`,
    options: [it[0], it[1], it[2], "Nur der Vorname der Hauptfigur"],
    correct: 0,
    answer: r % 3 === 1 ? "TATTE" : it[0],
    rule: "TATTE-Regel: Textsorte, Autor, Titel, Thema und Erscheinungsjahr gehören sachlich in den Einleitungssatz."
  }));

  const M10_S2_ITEMS = [
    ["Nachdem Jürgen die Schule geschwänzt hat, trifft er auf einen älteren Mann.", "Nachdem Jürgen die Schule schwänzte, traf er auf einen älteren Mann.", "Präsens für die Haupthandlung + Perfekt für Vorzeitigkeit."],
    ["Als die Mutter das Zimmer betritt, bemerkt sie sofort den zerbrochenen Teller.", "Als die Mutter das Zimmer betrat, bemerkte sie sofort den zerbrochenen Teller.", "Haupthandlung steht konsequent im Präsens."],
    ["Nachdem der Junge seinen Fehler eingesehen hat, entschuldigt er sich.", "Nachdem der Junge seinen Fehler einsah, entschuldigte er sich.", "Vorzeitigkeit im Perfekt („eingesehen hat“), Haupthandlung im Präsens."],
    ["Der Wanderer setzt seinen Weg fort, obwohl ein Sturm aufzieht.", "Der Wanderer setzte seinen Weg fort, obwohl ein Sturm aufzog.", "Im Präsens formulierte Inhaltsangabe."],
    ["Nachdem das Schiff den Hafen verlassen hat, gerät es in dichten Nebel.", "Nachdem das Schiff den Hafen verließ, geriet es in dichten Nebel.", "Perfekt für das Vorherige + Präsens für das Aktuelle."],
    ["Die Schülerin öffnet den Brief, den sie am Morgen erhalten hat.", "Die Schülerin öffnete den Brief, den sie am Morgen erhielt.", "Präsens + Perfekt statt Präteritum."],
    ["Obwohl er große Angst hat, betritt der Junge das dunkle Haus.", "Obwohl er große Angst hatte, betrat der Junge das dunkle Haus.", "Präsens-Pflicht in der Inhaltsangabe."],
    ["Nachdem der Fuchs den Raben gelobt hat, lässt dieser den Käse fallen.", "Nachdem der Fuchs den Raben lobte, ließ dieser den Käse fallen.", "Vorzeitigkeit im Perfekt + Präsens."],
    ["Der Vater liest die Nachricht und ruft sofort seinen Sohn an.", "Der Vater las die Nachricht und rief sofort seinen Sohn an.", "Konsequentes Präsens."],
    ["Nachdem alle Gäste gegangen sind, räumt die Familie den Tisch ab.", "Nachdem alle Gäste gingen, räumte die Familie den Tisch ab.", "Perfekt („gegangen sind“) + Präsens („räumt ab“)."]
  ];

  const M10_S2_TEMPLATES = Array.from({ length: 30 }, (_, r) => (it) => ({
    type: r % 3 === 2 ? "gap" : "mc",
    topic: "Präsens & Vorzeitigkeit",
    prompt: r % 3 === 2
      ? `Welche Zeitform wird für die Haupthandlung einer Inhaltsangabe verwendet (Präsens / Präteritum)?`
      : `Welcher Satz nutzt die richtige Zeitform für eine Inhaltsangabe? (Übung ${r + 1})`,
    options: [it[0], it[1], it[1].replace("te", "en wird"), "Nur Futur I"],
    correct: 0,
    answer: r % 3 === 2 ? "Präsens" : it[0],
    rule: it[2]
  }));

  const M10_S3_ITEMS = [
    ["Der Protagonist entscheidet sich schließlich, seinem Freund die Wahrheit zu sagen.", "„Ich sage dir jetzt die Wahrheit!“, rief er plötzlich total aufgeregt.", "Sachlicher Stil ohne wörtliche Rede und ohne „plötzlich“."],
    ["Die Mutter erklärt ihrem Sohn im Konjunktiv I, sie habe keine Zeit.", "Die Mutter sagte: „Ich habe heute leider überhaupt keine Zeit für dich!“", "Wörtliche Rede wird in indirekte Rede umgewandelt."],
    ["Am Ende erkennt die Hauptfigur, dass Ehrlichkeit wichtiger ist als Stolz.", "Ich finde, die Hauptfigur hat am Ende echt super gehandelt!", "Keine eigene Bewertung oder Ich-Form im Hauptteil."],
    ["Der Junge wartet mehrere Stunden am Bahnhof auf die Rückkehr seines Vaters.", "Stundenlang stand der arme, verlassene Junge traurig am kalten Bahnhof.", "Keine ausschmückenden, wertenden Adjektive."],
    ["Der Händler behauptet, er habe die Ware bereits am Vortag geliefert.", "„Ich habe alles schon gestern geliefert!“, schrie der wütende Händler.", "Sachliche Wiedergabe im Konjunktiv I."],
    ["Die Handlung spielt in einer kleinen Hafenstadt kurz nach dem Krieg.", "Die Geschichte spielt an einem mega spannenden Ort direkt am Meer.", "Sachliche, präzise Ausdrucksweise."],
    ["Als der Freund nicht erscheint, kehrt Lena enttäuscht nach Hause zurück.", "Plötzlich kam niemand und Lena ging total traurig wieder heim.", "Kein „plötzlich“ und keine Umgangssprache."],
    ["Der König verlangt, dass der Ritter den Handschuh aus der Arena holt.", "„Hol mir sofort meinen Handschuh wieder!“, befahl der König.", "Indirekte Wiedergabe statt direktem Zitat."],
    ["Die Kurzgeschichte zeigt, wie Vorurteile das Zusammenleben erschweren.", "Mir hat die Kurzgeschichte gut gefallen, weil sie sehr lehrreich ist.", "Analytisch-sachliche Formulierung."],
    ["Der Reisende bemerkt den Verlust seiner Geldbörse erst am Abend.", "Oh Schreck! Erst am Abend merkte er, dass sein Geld weg war!", "Keine Ausrufe oder Spannungsmache."]
  ];

  const M10_S3_TEMPLATES = Array.from({ length: 30 }, (_, r) => (it) => ({
    type: r % 3 === 2 ? "gap" : "mc",
    topic: "Sachlicher Stil & Indirekte Rede",
    prompt: r % 3 === 2
      ? `In welchem Modus wird wörtliche Rede in einer Inhaltsangabe wiedergegeben (Konjunktiv I / Imperativ)?`
      : `Welcher Satz entspricht dem sachlichen Stil einer Inhaltsangabe? (Übung ${r + 1})`,
    options: [it[0], it[1], "Ich fand den Text super spannend!", "„Hilfe!“, schrie er plötzlich."],
    correct: 0,
    answer: r % 3 === 2 ? "Konjunktiv I" : it[0],
    rule: it[2]
  }));

  window.TRAINING_BANKS["k7-m06-s1"] = build300("k7-m06-s1", M06_S1_ITEMS, M06_S1_TEMPLATES);
  window.TRAINING_BANKS["k7-m06-s2"] = build300("k7-m06-s2", M06_S2_ITEMS, M06_S2_TEMPLATES);
  window.TRAINING_BANKS["k7-m06-s3"] = build300("k7-m06-s3", M06_S3_ITEMS, M06_S3_TEMPLATES);
  window.TRAINING_BANKS["k7-m06-s4"] = buildTiered300("k7-m06-s4", "Modalverben & Modalität", M06_S4_TIERS);

  window.TRAINING_BANKS["k7-m07-s1"] = build300("k7-m07-s1", M07_S1_ITEMS, M07_S1_TEMPLATES);
  window.TRAINING_BANKS["k7-m07-s2"] = build300("k7-m07-s2", M07_S2_ITEMS, M07_S2_TEMPLATES);
  window.TRAINING_BANKS["k7-m07-s3"] = build300("k7-m07-s3", M07_S3_ITEMS, M07_S3_TEMPLATES);

  window.TRAINING_BANKS["k7-m08-s1"] = build300("k7-m08-s1", M08_S1_ITEMS, M08_S1_TEMPLATES);
  window.TRAINING_BANKS["k7-m08-s2"] = build300("k7-m08-s2", M08_S2_ITEMS, M08_S2_TEMPLATES);
  window.TRAINING_BANKS["k7-m08-s3"] = build300("k7-m08-s3", M08_S3_ITEMS, M08_S3_TEMPLATES);

  window.TRAINING_BANKS["k7-m09-s1"] = build300("k7-m09-s1", M09_S1_ITEMS, M09_S1_TEMPLATES);
  window.TRAINING_BANKS["k7-m09-s2"] = build300("k7-m09-s2", M09_S2_ITEMS, M09_S2_TEMPLATES);
  window.TRAINING_BANKS["k7-m09-s3"] = build300("k7-m09-s3", M09_S3_ITEMS, M09_S3_TEMPLATES);
  window.TRAINING_BANKS["k7-m09-s4"] = buildTiered300("k7-m09-s4", "Attribute & Attributtypen", M09_S4_TIERS);

  window.TRAINING_BANKS["k7-m10-s1"] = build300("k7-m10-s1", M10_S1_ITEMS, M10_S1_TEMPLATES);
  window.TRAINING_BANKS["k7-m10-s2"] = build300("k7-m10-s2", M10_S2_ITEMS, M10_S2_TEMPLATES);
  window.TRAINING_BANKS["k7-m10-s3"] = build300("k7-m10-s3", M10_S3_ITEMS, M10_S3_TEMPLATES);
})();

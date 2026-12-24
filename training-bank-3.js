// ============================================================================
// Daniel DeutschCoach · Trainingsbank 3 (Kl. 7 Mod. 11–12 & Kl. 6 Mod. 1–3)
// 15 Unterthemen × 300 Aufgaben = 4.500 Aufgaben (30 Trainings à 10 Fragen)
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

  // --------------------------------------------------------------------------
  // KLASSE 7 · MODUL 11: Argumentieren & Stellungnahme (k7-m11-s1, s2, s3)
  // --------------------------------------------------------------------------
  const M11_S1_ITEMS = [
    ["Behauptung (These) → Begründung → Beispiel / Beleg", "Beispiel → Grußformel → Thema", "Nur eine persönliche Meinung ohne Beleg", "In welcher Reihenfolge wird ein vollständiges Argument im 3-B-Modell aufgebaut?"],
    ["Behauptung", "Begründung", "Beispiel", "Welcher Baustein des 3-B-Modells liegt vor? „Ein längerer Schulweg mit dem Fahrrad fördert die Gesundheit.“"],
    ["Begründung", "Behauptung", "Beispiel", "Welcher Baustein liegt vor? „...weil regelmäßige Bewegung an der frischen Luft das Herz-Kreislauf-System stärkt.“"],
    ["Beispiel", "Behauptung", "Begründung", "Welcher Baustein liegt vor? „An unserer Schule kommen bereits über 60 Prozent der Siebtklässler täglich mit dem Rad.“"],
    ["Weil eine Behauptung ohne Begründung und Beispiel nicht überzeugend wirkt", "Weil Beispiele nur in Gedichten erlaubt sind", "Weil man sonst zu wenig Wörter schreibt", "Warum reicht eine bloße Behauptung in einer Stellungnahme nicht aus?"],
    ["Ein Schulgarten ist sinnvoll, weil Schüler dort praktische Naturerfahrungen sammeln, wie etwa beim Anbau von Gemüse.", "Ich finde einen Schulgarten cool, weil er irgendwie schön aussieht.", "Ein Schulgarten hat Beete und Wege.", "Welches Beispiel zeigt ein vollständiges 3-B-Argument?"],
    ["Konkrete Erfahrungen aus dem Schulalltag, Studien oder nachvollziehbare Alltagssituationen", "Erfundene Fantasiegeschichten ohne Bezug zum Thema", "Beleidigungen der Gegenseite", "Was eignet sich als guter Beleg / gutes Beispiel im 3-B-Modell?"],
    ["weil, da, denn", "obwohl, trotzdem, dennoch", "gestern, dort, bald", "Welche Konjunktionen leiten typischerweise den zweiten Schritt (die Begründung) ein?"],
    ["Beispielsweise, So zeigt sich etwa, Ein deutliches Beispiel dafür ist", "Im Gegensatz dazu, Andererseits", "Zusammenfassend lässt sich festhalten", "Welche Formulierung leitet den dritten Schritt (das Beispiel) am besten ein?"],
    ["3-B-Modell (Behauptung – Begründung – Beispiel)", "5-W-Modell", "TATTE-Regel", "Wie heißt das Standardmodell für den Aufbau eines Arguments?"]
  ];

  const M11_S1_TEMPLATES = Array.from({ length: 30 }, (_, r) => (it) => ({
    type: r % 3 === 2 ? "gap" : "mc",
    topic: "3-B-Modell Argumentation",
    prompt: r % 3 === 2
      ? `Aus welchen drei Schritten besteht das 3-B-Modell? (Behauptung – Begründung – ___)`
      : `${it[3]} (Runde ${r + 1})`,
    options: [it[0], it[1], it[2], "Einleitung – Hauptteil – Schluss"],
    correct: 0,
    answer: r % 3 === 2 ? "Beispiel" : it[0],
    rule: "3-B-Modell: 1. Behauptung (These) → 2. Begründung → 3. Beispiel / Beleg."
  }));

  const M11_S2_ITEMS = [
    ["Demgegenüber ist jedoch zu bedenken, dass...", "Außerdem kommt hinzu, dass...", "Beispielsweise zeigt sich dies...", "Welcher Konnektor leitet ein starkes Gegenargument ein?"],
    ["Darüber hinaus lässt sich anführen, dass...", "Im Gegensatz dazu steht...", "Abschließend bleibt festzuhalten...", "Welcher Konnektor dient zur Steigerung / Ergänzung eines weiteren Arguments?"],
    ["Folglich / Aus diesen Gründen...", "Andererseits...", "Zum Beispiel...", "Welcher Konnektor leitet eine logische Schlussfolgerung ein?"],
    ["Dennoch überwiegen die Vorteile deutlich, weil...", "Erstens gibt es viele Nachteile...", "Wie bereits erwähnt...", "Mit welcher Formulierung entkräftet man ein Gegenargument und kehrt zum eigenen Standpunkt zurück?"],
    ["Einerseits ..., andererseits ...", "Weder ..., noch ...", "Je ..., desto ...", "Welches Konnektorenpaar stellt Pro und Contra ausgewogen gegenüber?"],
    ["Hinzu kommt als weiterer wichtiger Aspekt, dass...", "Trotzdem bin ich dagegen...", "Und dann noch...", "Wie leitet man das stärkste eigene Argument stilistisch sicher ein?"],
    ["Im Hinblick auf die Kosten muss allerdings berücksichtigt werden, dass...", "Geld ist auch noch ein Punkt...", "Übrigens kostet das viel...", "Welche Überleitung entspricht dem standardsprachlichen Stil des Gymnasiums?"],
    ["Zusammenfassend lässt sich somit festhalten, dass...", "Das war meine Meinung dazu...", "Also finde ich es gut...", "Welcher Konnektor eignet sich für den Schlussteil einer Stellungnahme?"],
    ["Konnektoren (Bindewörter und Überleitungen)", "Interjektionen (Ausrufewörter)", "Artikel", "Wie nennt man sprachliche Verknüpfungsmittel wie „darüber hinaus“ oder „demgegenüber“?"],
    ["Andererseits darf nicht übersehen werden, dass...", "Genauso verhält es sich bei...", "Daraus folgt unmittelbar, dass...", "Welche Überleitung markiert einen Perspektivwechsel von Pro zu Contra?"]
  ];

  const M11_S2_TEMPLATES = Array.from({ length: 30 }, (_, r) => (it) => ({
    type: r % 4 === 3 ? "gap" : "mc",
    topic: "Konnektoren & Überleitungen",
    prompt: r % 4 === 3
      ? `Ergänze den passenden Gegensatz-Konnektor: „Einerseits spart ein Tablet Papier, ___ (andererseits / folglich) kostet die Anschaffung viel Geld.“`
      : `${it[3]} (Übung ${r + 1})`,
    options: [it[0], it[1], it[2], "Und dann..."],
    correct: 0,
    answer: r % 4 === 3 ? "andererseits" : it[0],
    rule: "Konnektoren verknüpfen Argumente logisch (Steigerung, Gegensatz, Folge)."
  }));

  const M11_S3_ITEMS = [
    [["Ein", "Schulgarten", "ist", "sinnvoll,", "weil", "Schüler", "Praxis", "erleben."], "Vom schwächsten zum stärksten Argument steigern (Sanduhr-Prinzip)"],
    [["Sport", "im", "Verein", "stärkt", "den", "Teamgeist,", "da", "alle", "zusammenarbeiten."], "Einleitung → Hauptteil (Contra → Pro) → begründetes Fazit"],
    [["Handys", "im", "Unterricht", "lenken", "ab,", "sodass", "die", "Konzentration", "sinkt."], "Das stärkste eigene Argument steht immer am Ende des Hauptteils"],
    [["Lesen", "fördert", "die", "Sprache,", "weil", "man", "neue", "Wörter", "entdeckt."], "Im Schlussteil wird das eigene Fazit klar begründet"],
    [["Schuluniformen", "sparen", "morgens", "Zeit,", "da", "niemand", "lange", "auswählen", "muss."], "In der Einleitung wird der Anlass und die Streitfrage genannt"],
    [["Hausaufgaben", "festigen", "den", "Stoff,", "indem", "man", "Regeln", "selbst", "anwendet."], "Argumente werden sachlich und nicht beleidigend formuliert"],
    [["Klassenfahrten", "verbessern", "das", "Klassenklima,", "weil", "man", "einander", "besser", "kennenlernt."], "Das Sanduhr-Prinzip ordnet die Argumente nach ihrer Überzeugungskraft"],
    [["Öffentliche", "Verkehrsmittel", "schonen", "das", "Klima,", "da", "weniger", "Autos", "fahren."], "Jeder Absatz im Hauptteil behandelt genau ein Argument"],
    [["Eine", "Schülerzeitung", "gibt", "Schülern", "eine", "Stimme,", "weil", "sie", "Themen", "mitbestimmen."], "Im Fazit werden keine völlig neuen Argumente mehr eingeführt"],
    [["Gesundes", "Pausenbrot", "gibt", "Energie,", "sodass", "man", "bis", "mittags", "wach", "bleibt."], "Klare Gliederung macht jede Stellungnahme überzeugend"]
  ];

  const M11_S3_TEMPLATES = Array.from({ length: 30 }, (_, r) => (it) => {
    const isWordsQuestion = r % 2 === 0;
    return {
      type: isWordsQuestion ? "words" : "mc",
      topic: "Aufbau der Stellungnahme",
      prompt: isWordsQuestion
        ? "Setze den Argumentationssatz korrekt zusammen:"
        : `Welche Aufbau-Regel gilt für die schriftliche Stellungnahme? (Check ${r + 1})`,
      ...(isWordsQuestion
        ? { words: it[0], answer: it[0].join(" ") }
        : {
            options: [it[1], "Das stärkste Argument steht ganz am Anfang und wird danach vergessen", "Im Schluss werden drei neue Themen eröffnet", "Es gibt keine Einleitung"],
            correct: 0
          }),
      rule: it[1]
    };
  });

  // --------------------------------------------------------------------------
  // KLASSE 7 · MODUL 12: Fremdwörter & Stilmittel (k7-m12-s1, s2, s3)
  // --------------------------------------------------------------------------
  const M12_S1_ITEMS = [
    ["Die Zeit rennt wie ein geölter Blitz.", "Vergleich", "Mit Vergleichswort „wie“ → Vergleich."],
    ["Ein Meer aus Tränen überflutete ihr Gesicht.", "Metapher", "Bildhafte Übertragung ohne „wie“ → Metapher."],
    ["Der kalte Herbstwind flüstert geheimnisvoll durch die Bäume.", "Personifikation", "Vermenschlichung (flüstert) → Personifikation."],
    ["Er ist so stark wie ein Bär.", "Vergleich", "Vergleichswort „wie“ → Vergleich."],
    ["Am Himmel lacht die goldene Sonne auf die Stadt herab.", "Personifikation", "Menschliche Handlung (lacht) für die Sonne → Personifikation."],
    ["Dieser Torwart ist eine unüberwindbare Mauer.", "Metapher", "Bedeutungsübertragung ohne „wie“ → Metapher."],
    ["Sie schwimmt so elegant wie ein Delfin.", "Vergleich", "Vergleichswort „wie“ → Vergleich."],
    ["Die Stadt schläft noch tief unter einer weißen Schneedecke.", "Personifikation", "Vermenschlichung (die Stadt schläft) → Personifikation."],
    ["In seinem Kopf herrschte ein dichter Nebel aus Gedanken.", "Metapher", "Bildhafter Ausdruck ohne „wie“ → Metapher."],
    ["Der Läufer war schneller als der Wind.", "Vergleich", "Vergleichswort „als“ → Vergleich."],
    ["Die alten Häuser blicken müde auf die leere Gasse.", "Personifikation", "Vermenschlichung (blicken müde) → Personifikation."],
    ["Das Wissen ist der Schlüssel zur Welt.", "Metapher", "Übertragene Bedeutung ohne „wie“ → Metapher."],
    ["Seine Stimme klang weich wie Samt.", "Vergleich", "Vergleichswort „wie“ → Vergleich."],
    ["Die Uhr tickt ungeduldig an der Wand.", "Personifikation", "Menschliche Eigenschaft (ungeduldig) → Personifikation."],
    ["Ein Feuerwerk der Ideen begeisterte die Jury.", "Metapher", "Bildhafte Übertragung ohne „wie“ → Metapher."],
    ["Der Schnee glitzerte wie tausend kleine Diamanten.", "Vergleich", "Vergleichswort „wie“ → Vergleich."],
    ["Der Frühling weckt die schlafenden Blumen.", "Personifikation", "Vermenschlichung → Personifikation."],
    ["Er hat ein Herz aus Gold.", "Metapher", "Metapher ohne „wie“."],
    ["Das Wasser war so klar wie Kristall.", "Vergleich", "Mit „wie“ → Vergleich."],
    ["Die Wolken weinen dicke Regentropfen.", "Personifikation", "Vermenschlichung (weinen) → Personifikation."],
    ["Die Prüfung war ein harter Brocken.", "Metapher", "Bildliche Übertragung → Metapher."],
    ["Er sprang so hoch wie ein Känguru.", "Vergleich", "Vergleichswort „wie“ → Vergleich."],
    ["Der Mond schaut neugierig durch das Dachfenster.", "Personifikation", "Vermenschlichung (schaut neugierig) → Personifikation."],
    ["Ein Berg von Hausaufgaben wartete auf dem Schreibtisch.", "Metapher", "Metapher ohne „wie“."],
    ["Die Nacht war schwarz wie Pech.", "Vergleich", "Mit „wie“ → Vergleich."],
    ["Die Bäume tanzen im starken Sommerwind.", "Personifikation", "Vermenschlichung (tanzen) → Personifikation."],
    ["Sie ist der Sonnenschein unserer Klasse.", "Metapher", "Übertragung ohne „wie“ → Metapher."],
    ["Der Zug schlich so langsam wie eine Schnecke.", "Vergleich", "Vergleichswort „wie“ → Vergleich."],
    ["Die Angst packte ihn an der Schulter.", "Personifikation", "Vermenschlichung → Personifikation."],
    ["Ein Strom von Menschen bewegte sich zum Stadion.", "Metapher", "Metapher ohne „wie“."]
  ];

  const M12_S1_TEMPLATES = Array.from({ length: 10 }, (_, t) => (it) => ({
    type: t % 3 === 2 ? "gap" : "mc",
    topic: "Vergleich, Metapher, Personifikation",
    prompt: t % 3 === 2
      ? `Bestimme das Stilmittel (Vergleich / Metapher / Personifikation): „${it[0]}“`
      : `Welches sprachliche Bild liegt vor? „${it[0]}“`,
    options: [it[1], "Vergleich", "Metapher", "Personifikation", "Alliteration"].filter((v, i, a) => a.indexOf(v) === i).slice(0, 4),
    correct: 0,
    answer: it[1],
    rule: it[2]
  }));

  const M12_S2_ITEMS = [
    ["Wind und Wetter", "Alliteration", "Gleicher Anfangslaut (W... W...) → Alliteration."],
    ["Über den Dächern, über den Wäldern, über den Wolken.", "Anapher", "Wiederholung am Satz-/Versanfang („Über den...“) → Anapher."],
    ["Heiß wie Feuer und kalt wie Eis.", "Antithese", "Gegenüberstellung gegensätzlicher Begriffe → Antithese."],
    ["Milch macht müde Männer munter.", "Alliteration", "Gleicher Anlaut M → Alliteration."],
    ["Ich sehe dich. Ich höre dich. Ich verstehe dich.", "Anapher", "Wiederholung von „Ich“ am Satzanfang → Anapher."],
    ["Krieg und Frieden, Licht und Schatten.", "Antithese", "Gegensatzpaar → Antithese."],
    ["Kind und Kegel", "Alliteration", "Gleicher Anfangsbuchstabe K → Alliteration."],
    ["Wer kämpft, kann verlieren. Wer nicht kämpft, hat schon verloren.", "Anapher", "Wiederholung von „Wer“ am Satzanfang → Anapher."],
    ["Reden ist Silber, Schweigen ist Gold.", "Antithese", "Gegensatz (Reden vs. Schweigen) → Antithese."],
    ["Haus und Hof", "Alliteration", "Gleicher Anlaut H → Alliteration."],
    ["Kein Weg ist zu weit, kein Berg ist zu hoch, kein Ziel ist zu fern.", "Anapher", "Wiederholung von „kein“ → Anapher."],
    ["Groß und Klein, Alt und Jung.", "Antithese", "Gegensätze → Antithese."],
    ["Feuer und Flamme", "Alliteration", "Gleicher Anlaut F → Alliteration."],
    ["Wir wollen lernen, wir wollen lachen, wir wollen leben.", "Anapher", "Wiederholung von „wir wollen“ → Anapher."],
    ["Himmel und Hölle", "Antithese", "Gegensatzpaar → Antithese."],
    ["Samt und Seide", "Alliteration", "Gleicher Anlaut S → Alliteration."],
    ["Jeder Tag bringt Neues, jeder Tag bringt Chancen.", "Anapher", "Wiederholung von „jeder Tag“ → Anapher."],
    ["Sieg oder Niederlage", "Antithese", "Gegensatzpaar → Antithese."],
    ["Null und nichtig", "Alliteration", "Gleicher Anlaut N → Alliteration."],
    ["Warum schweigt er? Warum antwortet niemand?", "Anapher", "Wiederholung von „Warum“ am Anfang → Anapher."],
    ["Arm und Reich", "Antithese", "Gegensatzpaar → Antithese."],
    ["Ross und Reiter", "Alliteration", "Gleicher Anlaut R → Alliteration."],
    ["Komm mit uns, komm in unser Team!", "Anapher", "Wiederholung von „komm“ am Anfang → Anapher."],
    ["Anfang und Ende", "Antithese", "Gegensatzpaar → Antithese."],
    ["Stock und Stein", "Alliteration", "Gleicher Anlaut St → Alliteration."],
    ["Alles glänzt, alles blüht, alles erwacht.", "Anapher", "Wiederholung von „alles“ am Anfang → Anapher."],
    ["Freund und Feind", "Antithese", "Gegensatzpaar → Antithese."],
    ["fix und fertig", "Alliteration", "Gleicher Anlaut f → Alliteration."],
    ["Nie wieder Streit, nie wieder Angst!", "Anapher", "Wiederholung von „nie wieder“ → Anapher."],
    ["Tag und Nacht", "Antithese", "Gegensatzpaar → Antithese."]
  ];

  const M12_S2_TEMPLATES = Array.from({ length: 10 }, (_, t) => (it) => ({
    type: t % 3 === 2 ? "gap" : "mc",
    topic: "Klang- & Wiederholungsfiguren",
    prompt: t % 3 === 2
      ? `Bestimme die rhetorische Figur (Alliteration / Anapher / Antithese): „${it[0]}“`
      : `Welches Stilmittel zeigt sich hier? „${it[0]}“`,
    options: [it[1], "Alliteration", "Anapher", "Antithese", "Metapher"].filter((v, i, a) => a.indexOf(v) === i).slice(0, 4),
    correct: 0,
    answer: it[1],
    rule: it[2]
  }));

  const M12_S3_ITEMS = [
    ["Rhythmus", "Rythmus", "Rhytmus", "Rithmus", "Griechischer Wortstamm mit rh + th: Rhythmus."],
    ["Atmosphäre", "Athmosphäre", "Atmosfäre", "Atmossphäre", "atmo + sphäre (kein th am Anfang!): Atmosphäre."],
    ["Bibliothek", "Bibliotek", "Biblothek", "Biblioteck", "Griechisch „theke“ mit th: Bibliothek."],
    ["Sympathie", "Sympatie", "Simpathie", "Sympathiehe", "Mit y und th: Sympathie."],
    ["Katastrophe", "Katastrofe", "Kathastrophe", "Katasthrophe", "Mit ph am Ende: Katastrophe."],
    ["Gymnasium", "Gimnasium", "Gymnasjum", "Gymnasiun", "Mit y nach G: Gymnasium."],
    ["Analyse", "Analise", "Anallyse", "Anahlyse", "Mit y: Analyse."],
    ["System", "Sistem", "Systhem", "Süsstem", "Mit y ohne h: System."],
    ["Theater", "Teater", "Theather", "Theatter", "Mit th am Anfang: Theater."],
    ["Apotheke", "Apoteke", "Apothecke", "Appotheke", "Mit th: Apotheke."],
    ["Thermometer", "Termometer", "Thermometter", "Thärmometer", "Mit th (thermo = Wärme): Thermometer."],
    ["Phantasie", "Fantasie (alt)", "Phantasi", "Pantasi", "Griechische Schreibweise mit Ph: Phantasie."],
    ["Physik", "Fysik", "Phisik", "Physick", "Mit Ph und y: Physik."],
    ["Alphabet", "Alfabet", "Alphabeth", "Alfhabet", "Mit ph: Alphabet."],
    ["Strophe", "Strofe", "Stropfe", "Strohfe", "Mit ph: Strophe."],
    ["Metapher", "Metafer", "Metapfer", "Methapher", "Mit ph (meta-pher): Metapher."],
    ["Anapher", "Anafer", "Anapfer", "Annapher", "Mit ph: Anapher."],
    ["Rhetorik", "Retorik", "Rhetorick", "Rhethorik", "Mit rh am Anfang: Rhetorik."],
    ["Rhabarber", "Rabarber", "Rhababer", "Rhabarbar", "Mit rh am Anfang: Rhabarber."],
    ["Rhinoceros", "Rinoceros", "Rhinozeros (alt)", "Rhynoceros", "Mit rh: Rhinoceros."],
    ["Labyrinth", "Labirinth", "Labyrint", "Labirynt", "Mit y und th: Labyrinth."],
    ["Pyramide", "Piramide", "Pyramiede", "Püramide", "Mit y: Pyramide."],
    ["Zylinder", "Zilinder", "Zülinder", "Zyllinder", "Mit y: Zylinder."],
    ["Typisch", "Tipisch", "Tüpisch", "Typpisch", "Mit y: Typisch."],
    ["Kategorie", "Kathegorie", "Kategrie", "Kattegorie", "Ohne h: Kategorie."],
    ["Methode", "Metode", "Methohde", "Mettode", "Mit th: Methode."],
    ["Hypothese", "Hipothese", "Hypotese", "Hüpothese", "Mit y und th: Hypothese."],
    ["Chronik", "Kronik", "Chrohnick", "Chonik", "Mit Ch: Chronik."],
    ["Charakter", "Karacter", "Charackter", "Charrakter", "Mit Ch und einfachem k: Charakter."],
    ["Orchester", "Orkester", "Orchesster", "Orchäster", "Mit ch: Orchester."]
  ];

  const M12_S3_TEMPLATES = Array.from({ length: 10 }, (_, t) => (it) => ({
    type: t % 3 === 2 ? "gap" : "mc",
    topic: "Fremdwörter Rechtschreibung",
    prompt: t % 3 === 2
      ? `Schreibe das Fremdwort richtig auf (${it[0]} / ${it[1]}):`
      : `Welche Schreibweise des Fremdworts ist korrekt?`,
    options: [it[0], it[1], it[2], it[3]],
    correct: 0,
    answer: it[0],
    rule: it[4]
  }));

  // --------------------------------------------------------------------------
  // KLASSE 6 · MODUL 1: Wortarten sicher bestimmen (k6-m01-s1, s2, s3)
  // --------------------------------------------------------------------------
  const K6_M01_S1_ITEMS = [
    ["Wir treffen uns vor dem Kino.", "vor", "Präposition", "„vor“ steht vor dem Nomen „Kino“ und verlangt den Dativ → Präposition."],
    ["Wir gehen ins Haus, weil es regnet.", "weil", "Konjunktion", "„weil“ verbindet Haupt- und Nebensatz → Konjunktion."],
    ["Das Heft liegt auf dem Schreibtisch.", "auf", "Präposition", "„auf“ bestimmt den Fall von „Schreibtisch“ → Präposition."],
    ["Tim liest ein Buch und Mia malt ein Bild.", "und", "Konjunktion", "„und“ verbindet zwei Hauptsätze → Konjunktion."],
    ["Wegen des Sturms fiel der Zug aus.", "Wegen", "Präposition", "„wegen“ steht vor dem Nomen im Genitiv → Präposition."],
    ["Obwohl es kalt war, gingen wir spazieren.", "Obwohl", "Konjunktion", "„obwohl“ leitet einen Nebensatz ein → Konjunktion."],
    ["Der Ball rollte unter das Sofa.", "unter", "Präposition", "„unter“ steht vor „das Sofa“ (Akkusativ) → Präposition."],
    ["Beeil dich, denn der Bus fährt gleich ab!", "denn", "Konjunktion", "„denn“ verbindet zwei Hauptsätze → Konjunktion."],
    ["Nach dem Training trinken wir viel Wasser.", "Nach", "Präposition", "„nach“ verlangt den Dativ → Präposition."],
    ["Ich weiß, dass du gut vorbereitet bist.", "dass", "Konjunktion", "„dass“ leitet einen Nebensatz ein → Konjunktion."],
    ["Seit gestern liegt Schnee auf den Dächern.", "Seit", "Präposition", "„seit“ steht vor einer Zeitangabe (Dativ) → Präposition."],
    ["Möchtest du Tee oder lieber Kakao?", "oder", "Konjunktion", "„oder“ verbindet zwei Wörter → Konjunktion."],
    ["Während der Pause spielen wir auf dem Hof.", "Während", "Präposition", "„während“ steht hier vor einem Nomen (Genitiv) → Präposition."],
    ["Während wir spielten, fing es an zu regnen.", "Während", "Konjunktion", "Hier verbindet „während“ zwei Teilsätze mit Verb → Konjunktion."],
    ["Mit meinem neuen Fahrrad fahre ich schnell.", "Mit", "Präposition", "„mit“ verlangt immer den Dativ → Präposition."],
    ["Er kam zu spät, aber er entschuldigte sich sofort.", "aber", "Konjunktion", "„aber“ verbindet zwei Hauptsätze → Konjunktion."],
    ["Durch den Tunnel fährt der Zug in zwei Minuten.", "Durch", "Präposition", "„durch“ verlangt den Akkusativ → Präposition."],
    ["Sobald der Gong ertönt, beginnt die Stunde.", "Sobald", "Konjunktion", "„sobald“ leitet einen Nebensatz ein → Konjunktion."],
    ["Für meine Oma backe ich einen Kuchen.", "Für", "Präposition", "„für“ verlangt immer den Akkusativ → Präposition."],
    ["Falls du Zeit hast, komm gerne vorbei.", "Falls", "Konjunktion", "„falls“ leitet einen Bedingungssatz ein → Konjunktion."],
    ["Gegen den starken Wind kamen wir kaum voran.", "Gegen", "Präposition", "„gegen“ verlangt den Akkusativ → Präposition."],
    ["Damit alle mitkommen, sprechen wir langsam.", "Damit", "Konjunktion", "„damit“ leitet einen Finalsatz ein → Konjunktion."],
    ["Aus dem Fenster sah man die schneebedeckten Berge.", "Aus", "Präposition", "„aus“ verlangt immer den Dativ → Präposition."],
    ["Nachdem wir gegessen hatten, spielten wir Schach.", "Nachdem", "Konjunktion", "„nachdem“ verbindet zwei Teilsätze → Konjunktion."],
    ["Ohne meinen Schirm wäre ich nass geworden.", "Ohne", "Präposition", "„ohne“ verlangt den Akkusativ → Präposition."],
    ["Weder Tim noch Lena wussten die Antwort.", "noch", "Konjunktion", "„weder ... noch“ ist eine mehrteilige Konjunktion."],
    ["Bei schönem Wetter sitzen wir im Garten.", "Bei", "Präposition", "„bei“ verlangt den Dativ → Präposition."],
    ["Als ich ankam, warteten schon alle.", "Als", "Konjunktion", "„als“ leitet einen Temporalsatz ein → Konjunktion."],
    ["Trotz des Regens fand das Turnier statt.", "Trotz", "Präposition", "„trotz“ steht vor einem Nomen im Genitiv → Präposition."],
    ["Sodass alle zufrieden waren, teilten wir den Gewinn.", "Sodass", "Konjunktion", "„sodass“ leitet einen Konsekutivsatz ein → Konjunktion."]
  ];

  const K6_M01_S1_TEMPLATES = Array.from({ length: 10 }, (_, t) => (it) => ({
    type: t % 3 === 2 ? "gap" : "mc",
    topic: "Präpositionen vs. Konjunktionen",
    prompt: t % 3 === 2
      ? `Präposition oder Konjunktion? Bestimme „${it[1]}“ in: „${it[0]}“`
      : `Zu welcher Wortart gehört „${it[1]}“? „${it[0]}“`,
    options: [it[2], it[2] === "Präposition" ? "Konjunktion" : "Präposition", "Adverb", "Pronomen"],
    correct: 0,
    answer: it[2],
    rule: it[3]
  }));

  const K6_M01_S2_ITEMS = [
    ["Ist das dein Heft?", "dein", "Possessivpronomen", "„dein“ zeigt Besitz/Zugehörigkeit an → Possessivpronomen."],
    ["Wir fahren morgen ans Meer.", "Wir", "Personalpronomen", "„wir“ vertritt Personen → Personalpronomen."],
    ["Dieser Weg führt direkt zum Gipfel.", "Dieser", "Demonstrativpronomen", "„dieser“ weist auf etwas hin → Demonstrativpronomen."],
    ["Der Hund, der laut bellt, gehört unserem Nachbarn.", "der", "Relativpronomen", "„der“ leitet einen Relativsatz ein → Relativpronomen."],
    ["Ich freue mich sehr über das Geschenk.", "mich", "Reflexivpronomen", "„mich“ bezieht sich auf das Subjekt „ich“ zurück → Reflexivpronomen."],
    ["Mein Bruder spielt gerne Schach.", "Mein", "Possessivpronomen", "Besitzanzeigend → Possessivpronomen."],
    ["Sie hat ihm das Buch geliehen.", "ihm", "Personalpronomen", "„ihm“ = 3. Person Singular Dativ → Personalpronomen."],
    ["Jenes Haus dort drüben steht unter Denkmalschutz.", "Jenes", "Demonstrativpronomen", "Hinweisend → Demonstrativpronomen."],
    ["Das Lied, das wir singen, gefällt allen.", "das", "Relativpronomen", "Bezieht sich auf „das Lied“ → Relativpronomen."],
    ["Daniel beeilt sich, damit er den Bus erreicht.", "sich", "Reflexivpronomen", "Rückbezüglich → Reflexivpronomen."],
    ["Unsere Klasse macht nächste Woche einen Ausflug.", "Unsere", "Possessivpronomen", "Besitzanzeigend → Possessivpronomen."],
    ["Euch wird das neue Theaterstück bestimmt gefallen.", "Euch", "Personalpronomen", "2. Person Plural Dativ → Personalpronomen."],
    ["Genau denselben Film habe ich gestern gesehen.", "denselben", "Demonstrativpronomen", "Hinweisend → Demonstrativpronomen."],
    ["Die Schülerin, die das Gedicht vortrug, bekam Applaus.", "die", "Relativpronomen", "Leitet Relativsatz ein → Relativpronomen."],
    ["Wir setzen uns in die erste Reihe.", "uns", "Reflexivpronomen", "Bezieht sich auf „wir“ zurück → Reflexivpronomen."],
    ["Sein Fahrrad steht abgeschlossen im Keller.", "Sein", "Possessivpronomen", "Besitzanzeigend → Possessivpronomen."],
    ["Du kannst mir jederzeit eine Nachricht schreiben.", "Du", "Personalpronomen", "2. Person Singular → Personalpronomen."],
    ["Solche Aufgaben lösen wir jetzt im Schlaf.", "Solche", "Demonstrativpronomen", "Hinweisend → Demonstrativpronomen."],
    ["Der Autor, dessen Buch wir lesen, kommt zu Besuch.", "dessen", "Relativpronomen", "Genitiv Relativpronomen → Relativpronomen."],
    ["Du musst dich vor dem Spiel gut aufwärmen.", "dich", "Reflexivpronomen", "Rückbezüglich → Reflexivpronomen."],
    ["Euer Hund ist wirklich sehr gut erzogen.", "Euer", "Possessivpronomen", "Besitzanzeigend → Possessivpronomen."],
    ["Es regnet heute schon den ganzen Vormittag.", "Es", "Personalpronomen", "3. Person Singular Neutrum → Personalpronomen."],
    ["Diese Aufgabe war besonders knifflig.", "Diese", "Demonstrativpronomen", "Hinweisend → Demonstrativpronomen."],
    ["Die Kinder, denen das Spiel gefiel, lachten laut.", "denen", "Relativpronomen", "Plural Dativ Relativpronomen → Relativpronomen."],
    ["Ihr müsst euch beeilen!", "euch", "Reflexivpronomen", "Rückbezüglich auf „ihr“ → Reflexivpronomen."],
    ["Ihre Jacke hängt noch an der Garderobe.", "Ihre", "Possessivpronomen", "Besitzanzeigend → Possessivpronomen."],
    ["Ihnen gehört dieses wunderschöne Grundstück.", "Ihnen", "Personalpronomen", "Höflichkeitsform → Personalpronomen."],
    ["Derjenige, der das Rätsel löst, bekommt einen Punkt.", "Derjenige", "Demonstrativpronomen", "Hinweisend → Demonstrativpronomen."],
    ["Das Fenster, welches offen stand, schlug zu.", "welches", "Relativpronomen", "Relativpronomen."],
    ["Er erinnert sich gerne an die Klassenfahrt.", "sich", "Reflexivpronomen", "Rückbezüglich → Reflexivpronomen."]
  ];

  const K6_M01_S2_TEMPLATES = Array.from({ length: 10 }, (_, t) => (it) => ({
    type: t % 3 === 2 ? "gap" : "mc",
    topic: "Pronomenarten",
    prompt: t % 3 === 2
      ? `Welche Pronomenart ist „${it[1]}“ (Personalpronomen / Possessivpronomen / Demonstrativpronomen / Relativpronomen / Reflexivpronomen)? „${it[0]}“`
      : `Bestimme die Pronomenart von „${it[1]}“: „${it[0]}“`,
    options: [it[2], "Personalpronomen", "Possessivpronomen", "Demonstrativpronomen", "Relativpronomen", "Reflexivpronomen"].filter((v, i, a) => a.indexOf(v) === i).slice(0, 4),
    correct: 0,
    answer: it[2],
    rule: it[3]
  }));

  const K6_M01_S3_ITEMS = [
    ["Gestern regnete es stark.", "Gestern", "Adverb", "„gestern“ ist unveränderlich (nicht deklinierbar) → Adverb."],
    ["Der schnelle Läufer gewann das Rennen.", "schnelle", "Adjektiv", "„schnelle“ steht zwischen Artikel und Nomen und ist deklinierbar → Adjektiv."],
    ["Wir treffen uns dort vor dem Eingang.", "dort", "Adverb", "„dort“ ist nicht deklinierbar → Lokaladverb."],
    ["Ein spannendes Buch liegt auf dem Tisch.", "spannendes", "Adjektiv", "Deklinierbar und steigerbar → Adjektiv."],
    ["Daniel spielt gern Fußball im Verein.", "gern", "Adverb", "„gern“ lässt sich nicht deklinieren → Adverb."],
    ["Das kalte Wasser erfrischt uns im Sommer.", "kalte", "Adjektiv", "Deklinierbar (kalt, kälter, am kältesten) → Adjektiv."],
    ["Deshalb haben wir noch einmal genau nachgerechnet.", "Deshalb", "Adverb", "Unveränderliches Kausaladverb → Adverb."],
    ["Die fleißige Schülerin löste alle Aufgaben.", "fleißige", "Adjektiv", "Deklinierbares Adjektiv → Adjektiv."],
    ["Morgen schreiben wir den Vokabeltest.", "Morgen", "Adverb", "Unveränderliches Temporaladverb → Adverb."],
    ["Ein riesiger Baum steht mitten auf dem Marktplatz.", "riesiger", "Adjektiv", "Deklinierbar → Adjektiv."],
    ["Leider konnten wir den Gipfel wegen Nebels nicht sehen.", "Leider", "Adverb", "Unveränderliches Modaladverb → Adverb."],
    ["Das helle Licht blendete den Autofahrer.", "helle", "Adjektiv", "Deklinierbar → Adjektiv."],
    ["Draußen weht ein kräftiger Herbstwind.", "Draußen", "Adverb", "Unveränderliches Lokaladverb → Adverb."],
    ["Der kräftige Herbstwind wirbelt die Blätter auf.", "kräftige", "Adjektiv", "Deklinierbar → Adjektiv."],
    ["Oft lesen wir abends noch ein Kapitel.", "Oft", "Adverb", "Unveränderliches Temporaladverb → Adverb."],
    ["Ein leises Flüstern war im Flur zu hören.", "leises", "Adjektiv", "Deklinierbar → Adjektiv."],
    ["Trotzdem gaben die Spieler nicht auf.", "Trotzdem", "Adverb", "Unveränderliches Konzessivadverb → Adverb."],
    ["Der freundliche Busfahrer grüßte alle Kinder.", "freundliche", "Adjektiv", "Deklinierbar → Adjektiv."],
    ["Bald beginnen die großen Sommerferien.", "Bald", "Adverb", "Unveränderliches Temporaladverb → Adverb."],
    ["Die großen Sommerferien dauern sechs Wochen.", "großen", "Adjektiv", "Deklinierbar → Adjektiv."],
    ["Überall blühten bunte Frühlingsblumen.", "Überall", "Adverb", "Unveränderliches Lokaladverb → Adverb."],
    ["Bunte Frühlingsblumen schmückten den Garten.", "Bunte", "Adjektiv", "Deklinierbar → Adjektiv."],
    ["Manchmal hilft eine kleine Pause beim Nachdenken.", "Manchmal", "Adverb", "Unveränderliches Temporaladverb → Adverb."],
    ["Eine kleine Pause hilft beim Nachdenken.", "kleine", "Adjektiv", "Deklinierbar → Adjektiv."],
    ["Darum prüfe ich jedes Komma doppelt.", "Darum", "Adverb", "Unveränderliches Kausaladverb → Adverb."],
    ["Der mutige Rettungsschwimmer sprang ins Wasser.", "mutige", "Adjektiv", "Deklinierbar → Adjektiv."],
    ["Sofort eilten alle Helfer herbei.", "Sofort", "Adverb", "Unveränderliches Temporaladverb → Adverb."],
    ["Die steile Treppe führte hinauf zum Turm.", "steile", "Adjektiv", "Deklinierbar → Adjektiv."],
    ["Hier darf man sein Fahrrad abstellen.", "Hier", "Adverb", "Unveränderliches Lokaladverb → Adverb."],
    ["Das neue Fahrrad hat eine Gangschaltung.", "neue", "Adjektiv", "Deklinierbar → Adjektiv."]
  ];

  const K6_M01_S3_TEMPLATES = Array.from({ length: 10 }, (_, t) => (it) => ({
    type: t % 3 === 2 ? "gap" : "mc",
    topic: "Adjektiv vs. Adverb",
    prompt: t % 3 === 2
      ? `Adjektiv oder Adverb? Bestimme „${it[1]}“ in: „${it[0]}“`
      : `Zu welcher Wortart gehört „${it[1]}“? „${it[0]}“`,
    options: [it[2], it[2] === "Adjektiv" ? "Adverb" : "Adjektiv", "Präposition", "Pronomen"],
    correct: 0,
    answer: it[2],
    rule: it[3]
  }));

  // --------------------------------------------------------------------------
  // KLASSE 6 · MODUL 2: Die vier Fälle / Kasus (k6-m02-s1, s2, s3)
  // --------------------------------------------------------------------------
  const K6_M02_S1_ITEMS = [
    ["Das Fell des kleinen Hundes ist weich.", "des kleinen Hundes", "Genitiv", "Wessen Fell? → Genitiv."],
    ["Die Lehrerin lobt den fleißigen Schüler.", "den fleißigen Schüler", "Akkusativ", "Wen oder was lobt sie? → Akkusativ."],
    ["Der mutige Torwart hält den Ball.", "Der mutige Torwart", "Nominativ", "Wer oder was hält den Ball? → Nominativ."],
    ["Ich gebe meinem besten Freund das Heft.", "meinem besten Freund", "Dativ", "Wem gebe ich das Heft? → Dativ."],
    ["Das Dach des alten Hauses wird repariert.", "des alten Hauses", "Genitiv", "Wessen Dach? → Genitiv."],
    ["Wir besuchen am Sonntag unsere liebe Oma.", "unsere liebe Oma", "Akkusativ", "Wen oder was besuchen wir? → Akkusativ."],
    ["Ein schneller Zug fährt in den Bahnhof ein.", "Ein schneller Zug", "Nominativ", "Wer oder was fährt ein? → Nominativ."],
    ["Die Geschichte gefällt den gespannten Kindern.", "den gespannten Kindern", "Dativ", "Wem gefällt die Geschichte? → Dativ."],
    ["Die Stimme der bekannten Sängerin klingt klar.", "der bekannten Sängerin", "Genitiv", "Wessen Stimme? → Genitiv."],
    ["Daniel findet seinen verlorenen Schlüssel wieder.", "seinen verlorenen Schlüssel", "Akkusativ", "Wen oder was findet Daniel? → Akkusativ."],
    ["Die helle Sonne wärmt die Erde.", "Die helle Sonne", "Nominativ", "Wer oder was wärmt? → Nominativ."],
    ["Der Arzt hilft dem verletzten Sportler.", "dem verletzten Sportler", "Dativ", "Wem hilft der Arzt? → Dativ."],
    ["Die Blätter der hohen Bäume rascheln im Wind.", "der hohen Bäume", "Genitiv", "Wessen Blätter? → Genitiv."],
    ["Mia schreibt einen langen Brief.", "einen langen Brief", "Akkusativ", "Wen oder was schreibt Mia? → Akkusativ."],
    ["Das neue Fahrrad steht vor der Tür.", "Das neue Fahrrad", "Nominativ", "Wer oder was steht vor der Tür? → Nominativ."],
    ["Wir danken unseren netten Nachbarn.", "unseren netten Nachbarn", "Dativ", "Wem danken wir? → Dativ."],
    ["Der Gipfel des steilen Berges ist schneebedeckt.", "des steilen Berges", "Genitiv", "Wessen Gipfel? → Genitiv."],
    ["Der Sturm entwurzelt einen alten Baum.", "einen alten Baum", "Akkusativ", "Wen oder was entwurzelt der Sturm? → Akkusativ."],
    ["Alle Schüler freuen sich auf die Ferien.", "Alle Schüler", "Nominativ", "Wer oder was freut sich? → Nominativ."],
    ["Das Buch gehört meiner jüngeren Schwester.", "meiner jüngeren Schwester", "Dativ", "Wem gehört das Buch? → Dativ."],
    ["Die Farbe des neuen Autos glänzt.", "des neuen Autos", "Genitiv", "Wessen Farbe? → Genitiv."],
    ["Der Bäcker backt frische Brötchen.", "frische Brötchen", "Akkusativ", "Wen oder was backt er? → Akkusativ."],
    ["Ein lauter Donner erschreckte den Hund.", "Ein lauter Donner", "Nominativ", "Wer oder was erschreckte? → Nominativ."],
    ["Der Trainer erklärt der gesamten Mannschaft den Plan.", "der gesamten Mannschaft", "Dativ", "Wem erklärt er den Plan? → Dativ."],
    ["Die Lösung der kniffligen Aufgabe steht an der Tafel.", "der kniffligen Aufgabe", "Genitiv", "Wessen Lösung? → Genitiv."],
    ["Ich sehe einen bunten Regenbogen.", "einen bunten Regenbogen", "Akkusativ", "Wen oder was sehe ich? → Akkusativ."],
    ["Das spannende Spiel endete unentschieden.", "Das spannende Spiel", "Nominativ", "Wer oder was endete? → Nominativ."],
    ["Sie gratuliert ihrem kleinen Bruder zum Geburtstag.", "ihrem kleinen Bruder", "Dativ", "Wem gratuliert sie? → Dativ."],
    ["Die Seiten des dicken Buches sind vergilbt.", "des dicken Buches", "Genitiv", "Wessen Seiten? → Genitiv."],
    ["Wir hören ein schönes Lied.", "ein schönes Lied", "Akkusativ", "Wen oder was hören wir? → Akkusativ."]
  ];

  const K6_M02_S1_TEMPLATES = Array.from({ length: 10 }, (_, t) => (it) => ({
    type: t % 3 === 2 ? "gap" : "mc",
    topic: "Die vier Fälle (Kasus)",
    prompt: t % 3 === 2
      ? `Bestimme den Fall (Nominativ / Genitiv / Dativ / Akkusativ) von „${it[1]}“: „${it[0]}“`
      : `In welchem Kasus steht „${it[1]}“? „${it[0]}“`,
    options: [it[2], "Nominativ", "Genitiv", "Dativ", "Akkusativ"].filter((v, i, a) => a.indexOf(v) === i).slice(0, 4),
    correct: 0,
    answer: it[2],
    rule: it[3]
  }));

  const K6_M02_S2_ITEMS = [
    ["___ des starken Regens fiel das Spiel aus.", "Wegen", "„wegen“ verlangt standardsprachlich den Genitiv."],
    ["___ des schlechten Wetters wanderten wir bis zum Gipfel.", "Trotz", "„trotz“ verlangt den Genitiv."],
    ["___ des Unterrichts bleiben alle Handys ausgeschaltet.", "Während", "„während“ verlangt den Genitiv."],
    ["___ einer Baustelle fährt der Bus eine Umleitung.", "Aufgrund", "„aufgrund“ verlangt den Genitiv."],
    ["___ des Stadions gilt ein strenges Parkverbot.", "Innerhalb", "„innerhalb“ verlangt den Genitiv."],
    ["___ der Schulzeit dürfen wir den Schulhof nicht verlassen.", "Außerhalb", "„außerhalb“ verlangt den Genitiv."],
    ["___ eines Briefes schickte sie eine E-Mail.", "Anstelle", "„anstelle“ verlangt den Genitiv."],
    ["Wegen ___ (der Sturm) blieben die Schiffe im Hafen.", "des Sturms", "Genitiv Maskulinum: des Sturms."],
    ["Trotz ___ (die Kälte) gingen wir Schlittschuh laufen.", "der Kälte", "Genitiv Femininum: der Kälte."],
    ["Während ___ (die Ferien) besuchen wir unsere Verwandten.", "der Ferien", "Genitiv Plural: der Ferien."],
    ["Aufgrund ___ (das Gewitter) wurde das Freibad geräumt.", "des Gewitters", "Genitiv Neutrum: des Gewitters."],
    ["Wegen ___ (ein Fehler) mussten wir neu beginnen.", "eines Fehlers", "Genitiv Maskulinum: eines Fehlers."],
    ["Trotz ___ (große Müdigkeit) lernte Daniel weiter.", "großer Müdigkeit", "Genitiv Femininum ohne Artikel: großer Müdigkeit."],
    ["Während ___ (das Konzert) herrschte absolute Stille.", "des Konzerts", "Genitiv Neutrum: des Konzerts."],
    ["Aufgrund ___ (hohe Wellen) fiel die Bootsfahrt aus.", "hoher Wellen", "Genitiv Plural ohne Artikel: hoher Wellen."],
    ["Wegen ___ (die Verspätung) verpassten wir den Anfang.", "der Verspätung", "Genitiv Femininum: der Verspätung."],
    ["Trotz ___ (der Nebel) fanden wir die Berghütte.", "des Nebels", "Genitiv Maskulinum: des Nebels."],
    ["Während ___ (die Pause) unterhalten sich die Schüler.", "der Pause", "Genitiv Femininum: der Pause."],
    ["Aufgrund ___ (ein Missverständnis) kam er zu spät.", "eines Missverständnisses", "Genitiv Neutrum: eines Missverständnisses."],
    ["Innerhalb ___ (eine Woche) war das Buch ausgelesen.", "einer Woche", "Genitiv Femininum: einer Woche."],
    ["Außerhalb ___ (die Stadt) beginnt der Naturpark.", "der Stadt", "Genitiv Femininum: der Stadt."],
    ["Wegen ___ (der Lärm) schloss Mia das Fenster.", "des Lärms", "Genitiv Maskulinum: des Lärms."],
    ["Trotz ___ (viel Arbeit) blieb der Lehrer geduldig.", "vieler Arbeit", "Genitiv Femininum: vieler Arbeit."],
    ["Während ___ (der Lauf) regnete es ununterbrochen.", "des Laufes", "Genitiv Maskulinum: des Laufes / des Laufs."],
    ["Aufgrund ___ (die Hitze) bekamen wir hitzefrei.", "der Hitze", "Genitiv Femininum: der Hitze."],
    ["Wegen ___ (das Eis) war der Gehweg sehr glatt.", "des Eises", "Genitiv Neutrum: des Eises."],
    ["Trotz ___ (der Gegenwind) erreichten die Radler das Ziel.", "des Gegenwinds", "Genitiv Maskulinum: des Gegenwinds."],
    ["Während ___ (die Prüfung) darf nicht gesprochen werden.", "der Prüfung", "Genitiv Femininum: der Prüfung."],
    ["Aufgrund ___ (starker Schneefall) fielen Züge aus.", "starken Schneefalls", "Genitiv Maskulinum: starken Schneefalls."],
    ["Wegen ___ (die Krankheit) fehlte Jonas drei Tage.", "der Krankheit", "Genitiv Femininum: der Krankheit."]
  ];

  const GENITIVE_FULL_PHRASE_OPTIONS = {
    "des Sturms": ["des Sturms", "dem Sturm", "den Sturm", "ein Sturm"],
    "der Kälte": ["der Kälte", "die Kälte", "einer Kälte", "eine Kälte"],
    "der Ferien": ["der Ferien", "die Ferien", "den langen Ferien", "viele Ferien"],
    "des Gewitters": ["des Gewitters", "dem Gewitter", "das Gewitter", "ein Gewitter"],
    "eines Fehlers": ["eines Fehlers", "einem Fehler", "einen Fehler", "ein Fehler"],
    "großer Müdigkeit": ["großer Müdigkeit", "große Müdigkeit", "großer Mühe", "viel Mühe"],
    "des Konzerts": ["des Konzerts", "dem Konzert", "das Konzert", "ein Konzert"],
    "hoher Wellen": ["hoher Wellen", "hohe Wellen", "hohen Wellen", "starke Wellen"],
    "der Verspätung": ["der Verspätung", "die Verspätung", "einer Verspätung", "eine Verspätung"],
    "des Nebels": ["des Nebels", "dem Nebel", "den Nebel", "ein Nebel"],
    "der Pause": ["der Pause", "die Pause", "einer Pause", "eine Pause"],
    "eines Missverständnisses": ["eines Missverständnisses", "einem Missverständnis", "ein Missverständnis", "ein anderes Missverständnis"],
    "einer Woche": ["einer Woche", "eine Woche", "einem Monat", "einen Tag"],
    "der Stadt": ["der Stadt", "die Stadt", "einer Stadt", "eine Stadt"],
    "des Lärms": ["des Lärms", "dem Lärm", "den Lärm", "ein Lärm"],
    "vieler Arbeit": ["vieler Arbeit", "viele Arbeit", "viel Arbeit", "mehr Arbeit"],
    "des Laufes": ["des Laufes", "dem Lauf", "den Lauf", "ein Lauf"],
    "der Hitze": ["der Hitze", "die Hitze", "einer Hitze", "eine Hitze"],
    "des Eises": ["des Eises", "dem Eis", "das Eis", "ein Eis"],
    "des Gegenwinds": ["des Gegenwinds", "dem Gegenwind", "den Gegenwind", "ein Gegenwind"],
    "der Prüfung": ["der Prüfung", "die Prüfung", "einer Prüfung", "eine Prüfung"],
    "starken Schneefalls": ["starken Schneefalls", "starker Schneefall", "starke Schneefälle", "viel Schneefall"],
    "der Krankheit": ["der Krankheit", "die Krankheit", "einer Krankheit", "eine Krankheit"]
  };

  const K6_M02_S2_TEMPLATES = Array.from({ length: 10 }, (_, t) => (it) => ({
    type: t % 2 === 1 ? "gap" : "mc",
    topic: "Präpositionen mit Genitiv",
    prompt: `Ergänze standardsprachlich korrekt (Genitiv): „${it[0]}“`,
    options: GENITIVE_FULL_PHRASE_OPTIONS[it[1]] || [it[1], "der richtige Kasus", "die passende Form", "ein vollständiger Ausdruck"],
    correct: 0,
    answer: it[1],
    rule: it[2]
  }));

  const K6_M02_S3_ITEMS = [
    ["Ich helfe ___ (der) neuen Mitschüler bei den Hausaufgaben.", "dem", "„helfen“ verlangt den Dativ (Wem?) → dem."],
    ["Wir danken ___ (unsere) Trainerin für das tolle Training.", "unserer", "„danken“ verlangt den Dativ Femininum → unserer."],
    ["Der kleine Hund folgt ___ (sein) Herrchen auf Schritt und Tritt.", "seinem", "„folgen“ verlangt den Dativ Neutrum → seinem."],
    ["Die ganze Klasse gratuliert ___ (der) Sieger des Wettbewerbs.", "dem", "„gratulieren“ verlangt den Dativ → dem."],
    ["Das neue Fahrrad gehört ___ (mein) älteren Bruder.", "meinem", "„gehören“ verlangt den Dativ → meinem."],
    ["Der spannende Film gefällt ___ (alle) Zuschauern sehr gut.", "allen", "„gefallen“ verlangt den Dativ Plural → allen."],
    ["Zu viel Zucker schadet ___ (die) Zähnen.", "den", "„schaden“ verlangt den Dativ Plural → den."],
    ["Ich vertraue ___ (mein) besten Freund blind.", "meinem", "„vertrauen“ verlangt den Dativ → meinem."],
    ["Die Jacke passt ___ (das) Kind perfekt.", "dem", "„passen“ verlangt den Dativ Neutrum → dem."],
    ["Der Schüler antwortet ___ (die) Lehrerin höflich.", "der", "„antworten“ verlangt den Dativ Femininum → der."],
    ["Wir begegnen ___ (der) Nachbarn morgens am Bäcker.", "dem", "„begegnen“ verlangt den Dativ → dem."],
    ["Das Essen schmeckt ___ (die) Gästen hervorragend.", "den", "„schmecken“ verlangt den Dativ Plural → den."],
    ["Der Torwart weicht ___ (der) scharfen Schuss nicht aus.", "dem", "„ausweichen“ verlangt den Dativ → dem."],
    ["Diese Aufgabe fällt ___ (ich) heute besonders leicht.", "mir", "„fallen (leicht)“ verlangt den Dativ → mir."],
    ["Wir winken ___ (unsere) Freunden am Bahnsteig zu.", "unseren", "„zuwinken“ verlangt den Dativ Plural → unseren."],
    ["Der Polizist hilft ___ (eine) älteren Dame über die Straße.", "einer", "„helfen“ verlangt den Dativ Femininum → einer."],
    ["Ich glaube ___ (du) jedes einzelne Wort.", "dir", "„glauben“ verlangt den Dativ → dir."],
    ["Der Kuchen gelingt ___ (meine) Oma immer.", "meiner", "„gelingen“ verlangt den Dativ Femininum → meiner."],
    ["Die neue Regel nützt ___ (alle) Schülern beim Schreiben.", "allen", "„nützen“ verlangt den Dativ Plural → allen."],
    ["Der Regenschirm gehört ___ (ein) Besucher.", "einem", "„gehören“ verlangt den Dativ → einem."],
    ["Ich lobe ___ (der) fleißigen Schüler. (Akkusativ!)", "den", "„loben“ verlangt den Akkusativ → den."],
    ["Wir besuchen ___ (unser) Großvater am Wochenende. (Akkusativ!)", "unseren", "„besuchen“ verlangt den Akkusativ → unseren."],
    ["Sie fragt ___ (der) Busfahrer nach dem Weg. (Akkusativ!)", "den", "„fragen“ verlangt den Akkusativ → den."],
    ["Daniel sucht ___ (sein) blauen Kugelschreiber. (Akkusativ!)", "seinen", "„suchen“ verlangt den Akkusativ → seinen."],
    ["Der Arzt untersucht ___ (der) verletzten Spieler. (Akkusativ!)", "den", "„untersuchen“ verlangt den Akkusativ → den."],
    ["Wir gratulieren ___ (die) Gewinnerin herzlich.", "der", "„gratulieren“ verlangt den Dativ Femininum → der."],
    ["Das Buch gefällt ___ (mein) Vater sehr.", "meinem", "„gefallen“ verlangt den Dativ → meinem."],
    ["Er hilft ___ (die) Kindern beim Tragen.", "den", "„helfen“ verlangt den Dativ Plural → den."],
    ["Wir danken ___ (ihr) für eure schnelle Unterstützung.", "euch", "„danken“ verlangt den Dativ → euch."],
    ["Die Antwort fällt ___ (er) sofort ein.", "ihm", "„einfallen“ verlangt den Dativ → ihm."]
  ];

  const K6_M02_S3_TEMPLATES = Array.from({ length: 10 }, (_, t) => (it) => ({
    type: t % 2 === 0 ? "gap" : "mc",
    topic: "Verben mit Dativ vs. Akkusativ",
    prompt: `Ergänze die richtige Begleiter-/Pronomenform: „${it[0]}“`,
    options: [it[1], "den", "dem", "der", "des"].filter((v, i, a) => a.indexOf(v) === i).slice(0, 4),
    correct: 0,
    answer: it[1],
    rule: it[2]
  }));

  // --------------------------------------------------------------------------
  // KLASSE 6 · MODUL 3: Satzglieder & Umstellprobe (k6-m03-s1, s2, s3)
  // --------------------------------------------------------------------------
  const K6_M03_S1_ITEMS = [
    ["Morgen wird unsere Klasse ins Museum fahren.", "wird ... fahren", "Mehrteiliges Prädikat (Satzklammer): Hilfsverb „wird“ + Infinitiv „fahren“."],
    ["Daniel hat gestern alle Vokabeln gelernt.", "hat ... gelernt", "Mehrteiliges Prädikat: Hilfsverb „hat“ + Partizip II „gelernt“."],
    ["Am Wochenende wollen wir im See schwimmen.", "wollen ... schwimmen", "Modalverb „wollen“ + Infinitiv „schwimmen“ bilden das Prädikat."],
    ["Der Zug ist pünktlich am Bahnhof angekommen.", "ist ... angekommen", "Hilfsverb „ist“ + Partizip II „angekommen“ = Prädikat."],
    ["Mia räumt nach der Schule ihr Zimmer auf.", "räumt ... auf", "Trennbares Verb: „räumt“ und Vorsilbe „auf“ bilden das Prädikat."],
    ["Wir müssen für die Arbeit noch viel üben.", "müssen ... üben", "Modalverb + Infinitiv bilden die Satzklammer."],
    ["Der Ball flog hoch über die Latte hinweg.", "flog", "Einteiliges Prädikat im Präteritum: „flog“."],
    ["Gestern hatte es den ganzen Tag geregnet.", "hatte ... geregnet", "Plusquamperfekt-Satzklammer: „hatte ... geregnet“."],
    ["Du darfst dein Heft nicht zu Hause vergessen.", "darfst ... vergessen", "Modalverb + Infinitiv = mehrteiliges Prädikat."],
    ["Der Lehrer schreibt die Regel an die Tafel.", "schreibt", "Einteiliges Prädikat im Präsens: „schreibt“."]
  ];

  const K6_M03_S1_TEMPLATES = Array.from({ length: 30 }, (_, r) => (it) => ({
    type: r % 3 === 2 ? "gap" : "mc",
    topic: "Prädikat & Satzklammer",
    prompt: r % 3 === 2
      ? `Schreibe das gesamte Prädikat (z. B. wird ... fahren) heraus: „${it[0]}“`
      : `Was bildet in diesem Satz das Prädikat? „${it[0]}“`,
    options: [it[1], it[1].split(" ")[0], "Morgen / Gestern", "unsere Klasse / Daniel"],
    correct: 0,
    answer: it[1],
    rule: it[2]
  }));

  const K6_M03_S2_ITEMS = [
    ["Die Lehrerin lobt den fleißigen Schüler.", "den fleißigen Schüler", "Akkusativobjekt", "Wen oder was lobt sie? → Akkusativobjekt."],
    ["Wir warten schon seit zehn Minuten auf den Bus.", "auf den Bus", "Präpositionalobjekt", "„warten auf“ verlangt fest die Präposition „auf“ → Präpositionalobjekt."],
    ["Der Arzt hilft dem verletzten Läufer.", "dem verletzten Läufer", "Dativobjekt", "Wem hilft der Arzt? → Dativobjekt."],
    ["Die Polizei gedachte der mutigen Helfer.", "der mutigen Helfer", "Genitivobjekt", "Wessen gedachte sie? → Genitivobjekt."],
    ["Mia schenkt ihrer Freundin ein spannendes Buch.", "ihrer Freundin", "Dativobjekt", "Wem schenkt sie das Buch? → Dativobjekt."],
    ["Mia schenkt ihrer Freundin ein spannendes Buch.", "ein spannendes Buch", "Akkusativobjekt", "Wen oder was schenkt sie? → Akkusativobjekt."],
    ["Alle freuen sich über das gute Ergebnis.", "über das gute Ergebnis", "Präpositionalobjekt", "„sich freuen über“ → Präpositionalobjekt."],
    ["Der Hund bewacht das große Haus.", "das große Haus", "Akkusativobjekt", "Wen oder was bewacht der Hund? → Akkusativobjekt."],
    ["Ich denke oft an unsere schöne Klassenfahrt.", "an unsere schöne Klassenfahrt", "Präpositionalobjekt", "„denken an“ → Präpositionalobjekt."],
    ["Das neue Fahrrad gehört meinem Bruder.", "meinem Bruder", "Dativobjekt", "Wem gehört das Fahrrad? → Dativobjekt."]
  ];

  const K6_M03_S2_TEMPLATES = Array.from({ length: 30 }, (_, r) => (it) => ({
    type: r % 3 === 2 ? "gap" : "mc",
    topic: "Objekte bestimmen",
    prompt: r % 3 === 2
      ? `Bestimme das Objekt (Akkusativobjekt / Dativobjekt / Genitivobjekt / Präpositionalobjekt) von „${it[1]}“: „${it[0]}“`
      : `Welches Satzglied ist „${it[1]}“? „${it[0]}“`,
    options: [it[2], "Akkusativobjekt", "Dativobjekt", "Genitivobjekt", "Präpositionalobjekt", "Subjekt"].filter((v, i, a) => a.indexOf(v) === i).slice(0, 4),
    correct: 0,
    answer: it[2],
    rule: it[3]
  }));

  const K6_M03_S3_ITEMS = [
    ["Nach der Schule spielt Tim mit seinen Freunden.", "Nach der Schule", "Temporaladverbiale", "Frage: Wann? → Temporaladverbiale."],
    ["Im Stadtpark blühen jetzt die ersten Krokusse.", "Im Stadtpark", "Lokaladverbiale", "Frage: Wo? → Lokaladverbiale."],
    ["Mit großer Begeisterung sang der Chor das Lied.", "Mit großer Begeisterung", "Modaladverbiale", "Frage: Wie? → Modaladverbiale."],
    ["Wegen des starken Regens blieben wir im Zelt.", "Wegen des starken Regens", "Kausaladverbiale", "Frage: Warum? → Kausaladverbiale."],
    ["Am frühen Morgen fuhr der Zug pünktlich ab.", "Am frühen Morgen", "Temporaladverbiale", "Frage: Wann? → Temporaladverbiale."],
    ["Auf dem Sportplatz trainiert die Mannschaft zweimal pro Woche.", "Auf dem Sportplatz", "Lokaladverbiale", "Frage: Wo? → Lokaladverbiale."],
    ["Blitzschnell fing der Torwart den scharfen Ball.", "Blitzschnell", "Modaladverbiale", "Frage: Wie? → Modaladverbiale."],
    ["Aus purer Freude sprang der kleine Hund hoch.", "Aus purer Freude", "Kausaladverbiale", "Frage: Warum? → Kausaladverbiale."],
    ["Seit drei Jahren lernt Lena Querflöte.", "Seit drei Jahren", "Temporaladverbiale", "Frage: Seit wann? → Temporaladverbiale."],
    ["In die Bibliothek gehen wir heute nach dem Unterricht.", "In die Bibliothek", "Lokaladverbiale", "Frage: Wohin? → Lokaladverbiale."]
  ];

  const K6_M03_S3_TEMPLATES = Array.from({ length: 30 }, (_, r) => (it) => ({
    type: r % 3 === 2 ? "gap" : "mc",
    topic: "Adverbiale Bestimmungen",
    prompt: r % 3 === 2
      ? `Bestimme die adverbiale Bestimmung (Temporaladverbiale / Lokaladverbiale / Modaladverbiale / Kausaladverbiale) von „${it[1]}“: „${it[0]}“`
      : `Welches Satzglied ist „${it[1]}“? „${it[0]}“`,
    options: [it[2], "Temporaladverbiale", "Lokaladverbiale", "Modaladverbiale", "Kausaladverbiale"].filter((v, i, a) => a.indexOf(v) === i).slice(0, 4),
    correct: 0,
    answer: it[2],
    rule: it[3]
  }));

  window.TRAINING_BANKS["k7-m11-s1"] = build300("k7-m11-s1", M11_S1_ITEMS, M11_S1_TEMPLATES);
  window.TRAINING_BANKS["k7-m11-s2"] = build300("k7-m11-s2", M11_S2_ITEMS, M11_S2_TEMPLATES);
  window.TRAINING_BANKS["k7-m11-s3"] = build300("k7-m11-s3", M11_S3_ITEMS, M11_S3_TEMPLATES);

  window.TRAINING_BANKS["k7-m12-s1"] = build300("k7-m12-s1", M12_S1_ITEMS, M12_S1_TEMPLATES);
  window.TRAINING_BANKS["k7-m12-s2"] = build300("k7-m12-s2", M12_S2_ITEMS, M12_S2_TEMPLATES);
  window.TRAINING_BANKS["k7-m12-s3"] = build300("k7-m12-s3", M12_S3_ITEMS, M12_S3_TEMPLATES);

  window.TRAINING_BANKS["k6-m01-s1"] = build300("k6-m01-s1", K6_M01_S1_ITEMS, K6_M01_S1_TEMPLATES);
  window.TRAINING_BANKS["k6-m01-s2"] = build300("k6-m01-s2", K6_M01_S2_ITEMS, K6_M01_S2_TEMPLATES);
  window.TRAINING_BANKS["k6-m01-s3"] = build300("k6-m01-s3", K6_M01_S3_ITEMS, K6_M01_S3_TEMPLATES);

  window.TRAINING_BANKS["k6-m02-s1"] = build300("k6-m02-s1", K6_M02_S1_ITEMS, K6_M02_S1_TEMPLATES);
  window.TRAINING_BANKS["k6-m02-s2"] = build300("k6-m02-s2", K6_M02_S2_ITEMS, K6_M02_S2_TEMPLATES);
  window.TRAINING_BANKS["k6-m02-s3"] = build300("k6-m02-s3", K6_M02_S3_ITEMS, K6_M02_S3_TEMPLATES);

  window.TRAINING_BANKS["k6-m03-s1"] = build300("k6-m03-s1", K6_M03_S1_ITEMS, K6_M03_S1_TEMPLATES);
  window.TRAINING_BANKS["k6-m03-s2"] = build300("k6-m03-s2", K6_M03_S2_ITEMS, K6_M03_S2_TEMPLATES);
  window.TRAINING_BANKS["k6-m03-s3"] = build300("k6-m03-s3", K6_M03_S3_ITEMS, K6_M03_S3_TEMPLATES);
})();

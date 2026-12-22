// ============================================================================
// Daniel DeutschCoach · Trainingsbank 4 (Klasse 6, Module 4–8)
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

  // --------------------------------------------------------------------------
  // KLASSE 6 · MODUL 6: s-Laute, s/ss/ß (k6-m06-s1, s2, s3)
  // --------------------------------------------------------------------------
  const K6_SLAUTE_S1_ITEMS = [
    ["Hase", "Hase", "Hasse", "Stimmhaftes s in „Hase“ bleibt einfach."],
    ["Rose", "Rose", "Rosse", "Stimmhaftes s bleibt einfach."],
    ["lesen", "lesen", "lessen", "Stimmhaftes s bleibt einfach."],
    ["Häuser", "Häuser", "Häusser", "Stimmhaftes s bleibt einfach."],
    ["Wiese", "Wiese", "Wisse", "Der lange ie-Laut folgt dem einfachen s."],
    ["reisen", "reisen", "reissen", "Stimmhaftes s: einfach schreiben."],
    ["Musik", "Musik", "Mussik", "Das s ist hier stimmhaft und einfach."],
    ["Wiese", "Wiese", "Wiße", "Langer ie-Laut ist kein scharfes s."],
    ["Sonne", "Sonne", "Zone", "Nach kurzem Vokal kein stimmhaftes s."],
    ["Sandra", "Sandra", "Ssandra", "Anlautendes s ist einfach."]
  ];
  const K6_SLAUTE_S1_TEMPLATES = Array.from({ length: 30 }, (_, r) => (it) => ({
    type: r % 4 === 3 ? "gap" : "mc",
    topic: "Stimmhaftes s",
    prompt: r % 4 === 3 ? `Schreibe das Wort mit stimmhaftem s korrekt: (${it[0]})` : `Welche Schreibweise ist richtig?`,
    options: [it[1], it[2], it[1].replace("H", "Hh"), it[1].replace("s", "ß")].filter((v, i, a) => a.indexOf(v) === i).slice(0, 4),
    correct: 0,
    answer: it[1],
    rule: it[3]
  }));

  const K6_SLAUTE_S2_ITEMS = [
    ["Messer", "Messer", "Meser", "Kurzer e-Laut → ss."],
    ["Fluss", "Fluss", "Fluß", "Kurzer u-Laut → ss."],
    ["Kuss", "Kuss", "Kuß", "Kurzer u-Laut → ss."],
    ["Schloss", "Schloss", "Schloß", "Kurzer o-Laut → ss."],
    ["flossen", "flossen", "floßen", "Kurzes o → ss."],
    ["muss", "muss", "muß", "Kurzes u → ss."],
    ["nass", "nass", "naß", "Kurzes a → ss."],
    ["biss", "biss", "biß", "Kurzes i → ss."],
    ["dass", "dass", "das", "Die Konjunktion dass schreibt man mit ss."],
    ["Fass", "Fass", "Faß", "Kurzes a → ss."]
  ];
  const K6_SLAUTE_S2_TEMPLATES = Array.from({ length: 30 }, (_, r) => (it) => ({
    type: r % 4 === 3 ? "gap" : "mc",
    topic: "Kurzer Vokal ss",
    prompt: r % 4 === 3 ? `Ergänze die korrekte Schreibung: „${it[0]}“` : `Welche Schreibung ist nach kurzem Vokal richtig?`,
    options: [it[1], it[2], it[1].replace("ss", "ß"), it[1].replace("ss", "s")].filter((v, i, a) => a.indexOf(v) === i).slice(0, 4),
    correct: 0,
    answer: it[1],
    rule: it[3]
  }));

  const K6_SLAUTE_S3_ITEMS = [
    ["Straße", "Straße", "Strasse", "Langer a-Laut → ß."],
    ["Fuß", "Fuß", "Fuss", "Langer u-Laut → ß."],
    ["süß", "süß", "süss", "Langer ü-Laut → ß."],
    ["heißen", "heißen", "heissen", "Diphthong ei → ß."],
    ["draußen", "draußen", "draussen", "Diphthong au → ß."],
    ["heute", "heute", "heüsse", "Nach kurzem Selbstlaut kommt kein ß."],
    ["groß", "groß", "gross", "Langer o-Laut → ß."],
    ["weiß", "weiß", "weiss", "Diphthong ei → ß."],
    ["das", "das", "dass", "Artikel, Pronomen oder Demonstrativ steht mit einem s."],
    ["dass", "dass", "das", "Die Konjunktion dass steht mit Doppel-s."]
  ];
  const K6_SLAUTE_S3_TEMPLATES = Array.from({ length: 30 }, (_, r) => (it) => ({
    type: r % 4 === 3 ? "gap" : "mc",
    topic: "Langer Vokal ß / das-dass",
    prompt: r % 4 === 3 ? `Setze die korrekte Schreibung ein: „${it[0]}“` : `Welche Schreibung ist richtig?`,
    options: [it[1], it[2], "das", "dass"].filter((v, i, a) => a.indexOf(v) === i).slice(0, 4),
    correct: 0,
    answer: it[1],
    rule: it[3]
  }));

  // --------------------------------------------------------------------------
  // KLASSE 6 · MODUL 8: Relativpronomen (k6-m08-s1, s2, s3)
  // --------------------------------------------------------------------------
  const K6_RELATIV_S1_ITEMS = [
    ["Der Junge, der das Tor schoss, jubelte.", "der", "Maskulinum Nominativ"],
    ["Die Lehrerin, die das Gedicht vortrug, lächelte.", "die", "Femininum Nominativ"],
    ["Das Buch, das auf dem Tisch liegt, gehört Mia.", "das", "Neutrum Nominativ"],
    ["Den Hund, den ich sehe, kenne ich.", "den", "Maskulinum Akkusativ"],
    ["Die Katze, die ich sehe, gehört uns.", "die", "Femininum Akkusativ"],
    ["Das Fahrrad, das Tim repariert, ist schnell.", "das", "Neutrum Akkusativ"],
    ["Die Kinder, die spielen, lachen.", "die", "Plural Nominativ"],
    ["Die Häuser, die alt sind, stehen noch.", "die", "Plural Nominativ"],
    ["Die Bilder, die wir betrachten, sind bunt.", "die", "Plural Akkusativ"],
    ["Das Konzert, das gestern stattfand, war ausverkauft.", "das", "Neutrum Nominativ"]
  ];
  const K6_RELATIV_S1_TEMPLATES = Array.from({ length: 30 }, (_, r) => (it) => ({
    type: r % 4 === 3 ? "gap" : "mc",
    topic: "Relativpronomen Nom./Akk.",
    prompt: r % 4 === 3 ? `Ergänze das Relativpronomen: „${it[0]}“` : `Welches Relativpronomen passt?`,
    options: [it[1], "dem", "den", "deren"].filter((v, i, a) => a.indexOf(v) === i).slice(0, 4),
    correct: 0,
    answer: it[1],
    rule: `${it[2]}: „${it[1]}“ ist das passende Relativpronomen.`
  }));

  const K6_RELATIV_S2_ITEMS = [
    ["Der Mann, dem ich helfe, dankt mir.", "dem", "Maskulinum Dativ"],
    ["Die Frau, der ich danke, lächelt.", "der", "Femininum Dativ"],
    ["Das Kind, dem wir folgen, läuft schnell.", "dem", "Neutrum Dativ"],
    ["Die Schüler, denen das Projekt gefällt, arbeiten weiter.", "denen", "Plural Dativ"],
    ["Die Freunde, denen wir vertrauen, helfen uns.", "denen", "Plural Dativ"],
    ["Der Lehrer, dem die Klasse vertraut, erklärt die Aufgabe.", "dem", "Maskulinum Dativ"],
    ["Die Lehrerin, der wir zuhören, spricht deutlich.", "der", "Femininum Dativ"],
    ["Das Tier, dem ich füttere, ist hungrig.", "dem", "Neutrum Dativ"],
    ["Die Leute, denen wir begegnen, sind freundlich.", "denen", "Plural Dativ"],
    ["Der Mitschüler, dem das Heft gehört, sucht es.", "dem", "Maskulinum Dativ"]
  ];
  const K6_RELATIV_S2_TEMPLATES = Array.from({ length: 30 }, (_, r) => (it) => ({
    type: r % 4 === 3 ? "gap" : "mc",
    topic: "Relativpronomen Dativ",
    prompt: r % 4 === 3 ? `Ergänze das Dativpronomen: „${it[0]}“` : `Welches Pronomen ist im Dativ richtig?`,
    options: [it[1], "der", "den", "dessen"].filter((v, i, a) => a.indexOf(v) === i).slice(0, 4),
    correct: 0,
    answer: it[1],
    rule: `${it[2]} → „${it[1]}“.`
  }));

  const K6_RELATIV_S3_ITEMS = [
    ["Der Autor, dessen Buch wir lesen, besucht uns.", "dessen", "Maskulinum Genitiv"],
    ["Das Kind, dessen Ball rollt, rennt hinterher.", "dessen", "Neutrum Genitiv"],
    ["Die Autorin, deren Roman wir besprechen, liest vor.", "deren", "Femininum Genitiv"],
    ["Die Schüler, deren Arbeiten wir prüfen, warten.", "deren", "Plural Genitiv"],
    ["Der Sportler, dessen Rekord bleibt, wird gefeiert.", "dessen", "Maskulinum Genitiv"],
    ["Das Haus, dessen Dach repariert wird, steht am Park.", "dessen", "Neutrum Genitiv"],
    ["Die Familie, deren Garten blüht, lädt uns ein.", "deren", "Femininum Genitiv"],
    ["Die Teams, deren Ergebnisse zählen, treten an.", "deren", "Plural Genitiv"],
    ["Der Lehrer, dessen Aufgabe schwierig ist, erklärt sie.", "dessen", "Maskulinum Genitiv"],
    ["Die Kinder, deren Pausenhof neu ist, spielen dort.", "deren", "Plural Genitiv"]
  ];
  const K6_RELATIV_S3_TEMPLATES = Array.from({ length: 30 }, (_, r) => (it) => ({
    type: r % 4 === 3 ? "gap" : "mc",
    topic: "Relativpronomen Genitiv",
    prompt: r % 4 === 3 ? `Ergänze das Genitivpronomen: „${it[0]}“` : `Welches Relativpronomen zeigt den Genitiv?`,
    options: [it[1], "der", "dem", "denen"].filter((v, i, a) => a.indexOf(v) === i).slice(0, 4),
    correct: 0,
    answer: it[1],
    rule: `${it[2]} → „${it[1]}“.`
  }));

  // --------------------------------------------------------------------------
  // MODUL 4: Zeitformen / Tempora im Aktiv (k6-m04-s1, s2, s3)
  // --------------------------------------------------------------------------
  const K6_M04_S1_ITEMS = [
    ["laufen", "läuft", "lief", "ist gelaufen", "war gelaufen", "wird laufen", "Er ___ jeden Morgen fünf Kilometer."],
    ["fahren", "fährt", "fuhr", "ist gefahren", "war gefahren", "wird fahren", "Mia ___ mit dem Rad zur Schule."],
    ["schreiben", "schreibt", "schrieb", "hat geschrieben", "hatte geschrieben", "wird schreiben", "Daniel ___ einen langen Aufsatz."],
    ["lesen", "liest", "las", "hat gelesen", "hatte gelesen", "wird lesen", "Sie ___ abends noch zwanzig Seiten."],
    ["sehen", "sehen", "sahen", "haben gesehen", "hatten gesehen", "werden sehen", "Wir ___ den hohen Turm schon von weitem.", "3. Pers. Pl."],
    ["geben", "gibt", "gab", "hat gegeben", "hatte gegeben", "wird geben", "Der Kapitän ___ das Startsignal."],
    ["nehmen", "nimmt", "nahm", "hat genommen", "hatte genommen", "wird nehmen", "Tim ___ den nächsten Zug."],
    ["helfen", "hilft", "half", "hat geholfen", "hatte geholfen", "wird helfen", "Lena ___ ihrem kleinen Bruder."],
    ["sprechen", "spricht", "sprach", "hat gesprochen", "hatte gesprochen", "wird sprechen", "Der Redner ___ sehr deutlich."],
    ["tragen", "trägt", "trug", "hat getragen", "hatte getragen", "wird tragen", "Er ___ den schweren Rucksack."],
    ["fallen", "fallen", "fielen", "sind gefallen", "waren gefallen", "werden fallen", "Die bunten Blätter ___ im Herbst von den Bäumen.", "3. Pers. Pl."],
    ["halten", "hält", "hielt", "hat gehalten", "hatte gehalten", "wird halten", "Der Torwart ___ den Ball sicher."],
    ["lassen", "lässt", "ließ", "hat gelassen", "hatte gelassen", "wird lassen", "Sie ___ das Fahrrad im Hof."],
    ["schlafen", "schläft", "schlief", "hat geschlafen", "hatte geschlafen", "wird schlafen", "Der Hund ___ ruhig auf der Decke."],
    ["wachsen", "wächst", "wuchs", "ist gewachsen", "war gewachsen", "wird wachsen", "Der Baum ___ jedes Jahr ein Stück."],
    ["waschen", "wäscht", "wusch", "hat gewaschen", "hatte gewaschen", "wird waschen", "Er ___ sich vor dem Essen die Hände."],
    ["rufen", "ruft", "rief", "hat gerufen", "hatte gerufen", "wird rufen", "Die Trainerin ___ alle zusammen."],
    ["ziehen", "zieht", "zog", "hat gezogen", "hatte gezogen", "wird ziehen", "Sie ___ den Schlitten über den Schnee."],
    ["fliegen", "fliegt", "flog", "ist geflogen", "war geflogen", "wird fliegen", "Das Flugzeug ___ über die Wolken."],
    ["steigen", "steigt", "stieg", "ist gestiegen", "war gestiegen", "wird steigen", "Der Wanderer ___ langsam auf den Berg."],
    ["bleiben", "bleiben", "blieben", "sind geblieben", "waren geblieben", "werden bleiben", "Wir ___ heute noch eine Stunde hier.", "3. Pers. Pl."],
    ["scheinen", "scheint", "schien", "hat geschienen", "hatte geschienen", "wird scheinen", "Die Sonne ___ hell auf den See."],
    ["treffen", "trifft", "traf", "hat getroffen", "hatte getroffen", "wird treffen", "Jonas ___ seine Freunde am Marktplatz."],
    ["gewinnen", "gewinnt", "gewann", "hat gewonnen", "hatte gewonnen", "wird gewinnen", "Unser Team ___ heute das Freundschaftsspiel."],
    ["beginnen", "beginnt", "begann", "hat begonnen", "hatte begonnen", "wird beginnen", "Der Unterricht ___ pünktlich um acht Uhr."],
    ["finden", "findet", "fand", "hat gefunden", "hatte gefunden", "wird finden", "Mia ___ ihren Schlüssel in der Jackentasche."],
    ["singen", "singt", "sang", "hat gesungen", "hatte gesungen", "wird singen", "Der Chor ___ ein fröhliches Lied."],
    ["springen", "springt", "sprang", "ist gesprungen", "war gesprungen", "wird springen", "Der Sportler ___ weit über die Grube."],
    ["trinken", "trinkt", "trank", "hat getrunken", "hatte getrunken", "wird trinken", "Nach dem Lauf ___ er ein großes Glas Wasser."],
    ["essen", "essen", "aßen", "haben gegessen", "hatten gegessen", "werden essen", "Wir ___ zum Frühstück frisches Obst.", "3. Pers. Pl."]
  ];

  const K6_M04_S1_TEMPLATES = [
    (it) => ({ type: "mc", topic: "Präsens & Präteritum", prompt: `Ergänze im Präteritum (${it[0]}): „${it[6]}“`, options: [it[2], it[1], it[3], it[5]], correct: 0, rule: `Präteritum (${it[7] || "3. Pers. Sg."}) von „${it[0]}“ lautet „${it[2]}“.` }),
    (it) => ({ type: "gap", topic: "Präsens & Präteritum", prompt: `Schreibe das Präteritum von „${it[0]}“: „${it[6]}“`, answer: it[2], rule: `Präteritum: „${it[2]}“.` }),
    (it) => ({ type: "mc", topic: "Präsens & Präteritum", prompt: `Ergänze im Präsens (${it[0]}): „${it[6]}“`, options: [it[1], it[2], it[3], it[4]], correct: 0, rule: `Präsens (${it[7] || "3. Pers. Sg."}) von „${it[0]}“ lautet „${it[1]}“.` }),
    (it) => ({ type: "gap", topic: "Präsens & Präteritum", prompt: `Setze das Präsens von „${it[0]}“ ein: „${it[6]}“`, answer: it[1], rule: `Präsens: „${it[1]}“.` }),
    (it) => ({ type: "mc", topic: "Präsens & Präteritum", prompt: `Welche Form gehört ins Präteritum (Erzählzeit)? (${it[0]})`, options: [it[2], it[1], it[5], it[0] + "te"], correct: 0, rule: `Starke Präteritumform von „${it[0]}“ = „${it[2]}“.` }),
    (it) => ({ type: "mc", topic: "Präsens & Präteritum", prompt: `Prüfe die Stammform im Präteritum (${it[0]}):`, options: [it[2], it[1], it[3], it[0]], correct: 0, rule: `Präteritum: „${it[2]}“.` }),
    (it) => ({ type: "gap", topic: "Präsens & Präteritum", prompt: `Erzählzeit Präteritum (${it[0]}): „${it[6]}“`, answer: it[2], rule: `Präteritum von „${it[0]}“ = „${it[2]}“.` }),
    (it) => ({ type: "mc", topic: "Präsens & Präteritum", prompt: `Wähle die richtige Präsensform (${it[0]}):`, options: [it[1], it[2], it[4], it[0] + "t"], correct: 0, rule: `Präsens: „${it[1]}“.` }),
    (it) => ({ type: "gap", topic: "Präsens & Präteritum", prompt: `Präsens-Check (${it[0]}): „${it[6]}“`, answer: it[1], rule: `Präsens: „${it[1]}“.` }),
    (it) => ({ type: "mc", topic: "Präsens & Präteritum", prompt: `Abschlusstest Präsens/Präteritum (${it[0]}):`, options: [it[2], it[1], it[3], it[5]], correct: 0, rule: `Präteritum: „${it[2]}“.` })
  ];

  const K6_M04_S2_ITEMS = K6_M04_S1_ITEMS;
  const K6_M04_S2_TEMPLATES = [
    (it) => ({ type: "mc", topic: "Perfekt & Plusquamperfekt", prompt: `Ergänze im Perfekt (${it[0]}): „${it[6]}“`, options: [it[3], it[4], it[2], it[5]], correct: 0, rule: `Perfekt von „${it[0]}“ = „${it[3]}“.` }),
    (it) => ({ type: "gap", topic: "Perfekt & Plusquamperfekt", prompt: `Schreibe das Perfekt (${it[0]}): „${it[6]}“`, answer: it[3], rule: `Perfekt: „${it[3]}“.` }),
    (it) => ({ type: "mc", topic: "Perfekt & Plusquamperfekt", prompt: `Ergänze im Plusquamperfekt (${it[0]}): „${it[6]}“`, options: [it[4], it[3], it[1], it[2]], correct: 0, rule: `Plusquamperfekt = hatte/war + Partizip II → „${it[4]}“.` }),
    (it) => ({ type: "gap", topic: "Perfekt & Plusquamperfekt", prompt: `Schreibe das Plusquamperfekt (${it[0]}): „${it[6]}“`, answer: it[4], rule: `Plusquamperfekt: „${it[4]}“.` }),
    (it) => ({ type: "mc", topic: "Perfekt & Plusquamperfekt", prompt: `Welches Hilfsverb bildet das Perfekt von „${it[0]}“?`, options: [it[3].split(" ")[0], it[3].split(" ")[0] === "hat" ? "ist" : "hat", "wird", "wurde"], correct: 0, rule: `Perfekt von „${it[0]}“ wird mit „${it[3].split(" ")[0]}“ gebildet.` }),
    (it) => ({ type: "mc", topic: "Perfekt & Plusquamperfekt", prompt: `Vorzeitigkeit ausdrücken – Plusquamperfekt (${it[0]}):`, options: [it[4], it[3], it[2], it[1]], correct: 0, rule: `Plusquamperfekt: „${it[4]}“.` }),
    (it) => ({ type: "gap", topic: "Perfekt & Plusquamperfekt", prompt: `Perfekt-Übung (${it[0]}): „${it[6]}“`, answer: it[3], rule: `Perfekt: „${it[3]}“.` }),
    (it) => ({ type: "mc", topic: "Perfekt & Plusquamperfekt", prompt: `Welche Form steht im Perfekt? (${it[0]})`, options: [it[3], it[4], it[2], it[5]], correct: 0, rule: `Perfekt: „${it[3]}“.` }),
    (it) => ({ type: "gap", topic: "Perfekt & Plusquamperfekt", prompt: `Plusquamperfekt-Übung (${it[0]}): „${it[6]}“`, answer: it[4], rule: `Plusquamperfekt: „${it[4]}“.` }),
    (it) => ({ type: "mc", topic: "Perfekt & Plusquamperfekt", prompt: `Abschlusstest Perfekt/Plusquamperfekt (${it[0]}):`, options: [it[3], it[4], it[1], it[2]], correct: 0, rule: `Perfekt: „${it[3]}“.` })
  ];

  const K6_M04_S3_ITEMS = K6_M04_S1_ITEMS;
  const futurIIForm = (it) => {
    const [auxiliary, participle] = it[3].split(" ");
    return `wird ${participle} ${auxiliary === "ist" ? "sein" : "haben"}`;
  };
  const K6_M04_S3_TEMPLATES = [
    (it) => ({ type: "mc", topic: "Futur I & Futur II", prompt: `Welche Futur-I-Form (${it[7] || "3. Pers. Sg."}) hat „${it[0]}“?`, options: [it[5], it[1], it[2], it[3]], correct: 0, rule: `Futur I = werden + Infinitiv → „${it[5]}“.` }),
    (it) => ({ type: "gap", topic: "Futur I & Futur II", prompt: `Schreibe Futur I (${it[7] || "3. Pers. Sg."}) von „${it[0]}“:`, answer: it[5], rule: `Futur I: werden + Infinitiv → „${it[5]}“.` }),
    (it) => ({ type: "mc", topic: "Futur I & Futur II", prompt: `Welche Zeitform liegt in der Verbform „${futurIIForm(it)}“ vor?`, options: ["Futur II", "Perfekt", "Futur I", "Plusquamperfekt"], correct: 0, rule: `„werden“ + Partizip II + „haben/sein“ = Futur II: „${futurIIForm(it)}“.` }),
    (it) => ({ type: "mc", topic: "Futur I & Futur II", prompt: `Welche Futur-II-Form (3. Pers. Sg.) gehört zu „${it[0]}“?`, options: [futurIIForm(it), it[3], it[4], `wird ${it[0]}`], correct: 0, rule: `Futur II = werden + Partizip II + haben/sein: „${futurIIForm(it)}“.` }),
    (it) => ({ type: "gap", topic: "Futur I & Futur II", prompt: `Bilde Futur II (3. Pers. Sg.) von „${it[0]}“: „wird ___“`, answer: futurIIForm(it).replace(/^wird /, ""), rule: `Futur II: werden + Partizip II + haben/sein; „${futurIIForm(it)}“ kann eine Vermutung über Vergangenes ausdrücken.` }),
    (it) => ({ type: "mc", topic: "Futur I & Zeitwechsel", prompt: `Welche Zeitform liegt in „${it[4]}“ vor?`, options: ["Plusquamperfekt", "Perfekt", "Präteritum", "Futur I"], correct: 0, rule: `hatte/war + Partizip II = Plusquamperfekt.` }),
    (it) => ({ type: "mc", topic: "Futur I & Futur II", prompt: `Welche Zeitform liegt in der Verbform „${it[5]}“ vor?`, options: ["Futur I", "Präsens", "Präteritum", "Perfekt"], correct: 0, rule: `werden + Infinitiv = Futur I: „${it[5]}“.` }),
    (it) => ({ type: "gap", topic: "Futur I & Futur II", prompt: `Futur-I-Form (${it[7] || "3. Pers. Sg."}) von „${it[0]}“:`, answer: it[5], rule: `Futur I: werden + Infinitiv → „${it[5]}“.` }),
    (it) => ({ type: "mc", topic: "Futur I & Futur II", prompt: "„Lena wird den Zug wohl verpasst haben.“ Was drückt Futur II hier aus?", options: ["Eine Vermutung über ein vergangenes Ereignis", "Eine Handlung, die gerade stattfindet", "Eine sichere Zukunftsplanung", "Eine Vorzeitigkeit zum Präteritum"], correct: 0, rule: "Futur II kann eine Vermutung über ein vergangenes Ereignis ausdrücken." }),
    (it) => ({ type: "mc", topic: "Futur I & Futur II", prompt: "„Bis morgen wird Mia den Brief geschrieben haben.“ Was drückt Futur II hier aus?", options: ["Eine bis zu einem zukünftigen Zeitpunkt abgeschlossene Handlung", "Eine Vermutung über ein vergangenes Ereignis", "Eine gerade laufende Handlung", "Eine Vorzeitigkeit zum Präteritum"], correct: 0, rule: "Futur II kann eine bis zu einem zukünftigen Zeitpunkt abgeschlossene Handlung ausdrücken." })
  ];

  // --------------------------------------------------------------------------
  // MODUL 5: Zeichensetzung & Wörtliche Rede (k6-m05-s1, s2, s3)
  // --------------------------------------------------------------------------
  const K6_M05_S1_ITEMS = [
    ["Wir kaufen Äpfel, Birnen, Bananen und Trauben.", "Vor „und“ bei gleichrangigen Aufzählungen steht kein Komma."],
    ["Der Zug fährt pünktlich, schnell und leise.", "Zwischen gleichrangigen Adjektiven stehen Kommas, außer vor „und“."],
    ["Daniel packt Heft, Lineal, Füller und Zirkel ein.", "Aufzählung mit Komma getrennt, vor „und“ kein Komma."],
    ["Es war ein kalter, windiger und regnerischer Tag.", "Gleichrangige Adjektive mit Komma, vor „und“ kein Komma."],
    ["Mia liest Bücher, malt Bilder und spielt Klavier.", "Aufzählung von Verben: vor „und“ kein Komma."],
    ["Der Hund bellt, springt hoch und wedelt mit dem Schwanz.", "Aufzählung von Prädikaten: vor „und“ kein Komma."],
    ["Auf dem Tisch liegen Teller, Gabeln, Messer und Gläser.", "Aufzählung mit Komma, kein Komma vor „und“."],
    ["Sie sprach ruhig, freundlich und geduldig mit dem Kind.", "Gleichrangige Adjektive: Komma, vor „und“ kein Komma."],
    ["Wir wanderten durch Wälder, über Wiesen und an Bächen entlang.", "Aufzählung von Ortsangaben: kein Komma vor „und“."],
    ["Der Kuchen schmeckt süß, frisch und nach Zimt.", "Aufzählung: vor „und“ kein Komma."]
  ];

  const K6_M05_S1_TEMPLATES = Array.from({ length: 30 }, (_, r) => (it) => ({
    type: r % 3 === 2 ? "gap" : "mc",
    topic: "Komma bei Aufzählungen",
    prompt: r % 3 === 2
      ? `Schreibe den Aufzählungssatz mit den richtigen Kommas: „${it[0].replace(/,/g, "")}“`
      : `Welcher Satz setzt die Kommas bei der Aufzählung richtig? (Übung ${r + 1})`,
    options: [it[0], it[0].replace(" und ", ", und "), it[0].replace(/,/g, ""), it[0].replace(/,/g, ";")],
    correct: 0,
    answer: it[0],
    rule: it[1]
  }));

  const K6_M05_S2_ITEMS = [
    ["Daniel ruft: „Das Tor war super!“", "Begleitsatz vorangestellt: Doppelpunkt, Anführungszeichen unten/oben, Satzzeichen innen."],
    ["„Das Tor war super!“, ruft Daniel.", "Begleitsatz nachgestellt: Anführungszeichen oben, Komma, dann Begleitsatz."],
    ["„Das Tor“, ruft Daniel, „war super!“", "Begleitsatz eingeschoben: zweimal Anführungszeichen und Kommas."],
    ["Mia fragt: „Wann beginnt das Training?“", "Fragezeichen steht innerhalb der Anführungszeichen."],
    ["„Wann beginnt das Training?“, fragt Mia.", "Fragezeichen bleibt innen, danach Komma und Begleitsatz."],
    ["Der Lehrer erklärt: „Wir üben heute die Satzglieder.“", "Begleitsatz vorne → Doppelpunkt vor der wörtlichen Rede."],
    ["„Wir üben heute die Satzglieder“, erklärt der Lehrer.", "Kein Punkt vor dem schließenden Anführungszeichen bei nachgestelltem Begleitsatz."],
    ["„Heute“, sagt Tim, „schreiben wir einen Test.“", "Eingeschobener Begleitsatz wird von Kommas eingerahmt."],
    ["Oma freut sich: „Schön, dass ihr da seid!“", "Ausrufezeichen gehört zur wörtlichen Rede und steht innen."],
    ["„Schön, dass ihr da seid!“, freut sich Oma.", "Ausrufezeichen bleibt innen, danach Komma."],
    ["Jonas flüstert: „Psst, der Film fängt gleich an!“", "Nach „flüstert“ steht ein Doppelpunkt."],
    ["„Psst, der Film fängt gleich an!“, flüstert Jonas.", "Komma nach den schließenden Anführungszeichen."],
    ["Die Trainerin betont: „Fairplay zählt immer.“", "Doppelpunkt nach „betont“."],
    ["„Fairplay zählt immer“, betont die Trainerin.", "Kein doppelter Punkt/Komma-Fehler."],
    ["„Wenn es regnet“, meint Lena, „bleiben wir drinnen.“", "Eingeschobener Begleitsatz mit Kommas auf beiden Seiten."],
    ["Der Schaffner ruft: „Nächster Halt Hauptbahnhof!“", "Doppelpunkt vor der direkten Rede."],
    ["„Nächster Halt Hauptbahnhof!“, ruft der Schaffner.", "Ausrufezeichen innen, Komma außen."],
    ["„Hast du mein Heft gesehen?“, fragt Lukas.", "Fragezeichen innen, Komma nach den Anführungszeichen."],
    ["Lukas fragt: „Hast du mein Heft gesehen?“", "Doppelpunkt nach „fragt“."],
    ["„Morgen“, verspricht Papa, „gehen wir ins Schwimmbad.“", "Eingeschobener Begleitsatz sauber abgetrennt."],
    ["Die Kapitänin sagt: „Wir geben niemals auf!“", "Doppelpunkt vor der wörtlichen Rede."],
    ["„Wir geben niemals auf!“, sagt die Kapitänin.", "Ausrufezeichen innen, Komma nach den Anführungszeichen."],
    ["„Dieser Weg“, erklärt der Führer, „ist sehr steil.“", "Eingeschobener Begleitsatz mit Kommas."],
    ["Anna antwortet: „Das Rätsel habe ich gelöst.“", "Doppelpunkt nach „antwortet“."],
    ["„Das Rätsel habe ich gelöst“, antwortet Anna.", "Kein Punkt vor den Anführungszeichen bei nachgestelltem Begleitsatz."],
    ["„Darf ich mitkommen?“, bittet der kleine Bruder.", "Fragezeichen innen, Komma nach den Anführungszeichen."],
    ["Der kleine Bruder bittet: „Darf ich mitkommen?“", "Doppelpunkt nach „bittet“."],
    ["„Endlich“, jubeln alle, „haben wir Ferien!“", "Eingeschobener Begleitsatz mit Kommas."],
    ["Der Reporter berichtet: „Das Spiel endet unentschieden.“", "Doppelpunkt nach „berichtet“."],
    ["„Das Spiel endet unentschieden“, berichtet der Reporter.", "Korrekte Zeichensetzung bei nachgestelltem Begleitsatz."]
  ];

  const K6_M05_S2_TEMPLATES = Array.from({ length: 10 }, (_, t) => (it) => ({
    type: t % 3 === 2 ? "gap" : "mc",
    topic: "Wörtliche Rede Zeichensetzung",
    prompt: t % 3 === 2
      ? `Schreibe die wörtliche Rede mit allen Satzzeichen korrekt auf: ${it[0].replace(/[„“:.,!?]/g, " ")}`
      : `Welcher Satz hat die richtige Zeichensetzung bei der wörtlichen Rede?`,
    options: [it[0], it[0].replace(":", ";"), it[0].replace("„", "").replace("“", ""), it[0].replace("!", "!?")],
    correct: 0,
    answer: it[0],
    rule: it[1]
  }));

  const K6_M05_S3_ITEMS = K6_M05_S2_ITEMS;
  const K6_M05_S3_TEMPLATES = [
    (it) => ({ type: "mc", topic: "Begleitsatz-Stellungen", prompt: `Welche Stellung des Begleitsatzes liegt vor? „${it[0]}“`, options: [it[0].startsWith("„") && it[0].indexOf("„", 1) > -1 ? "Begleitsatz eingeschoben" : it[0].startsWith("„") ? "Begleitsatz nachgestellt" : "Begleitsatz vorangestellt", "Begleitsatz vorangestellt", "Begleitsatz nachgestellt", "Begleitsatz eingeschoben"].filter((v, i, a) => a.indexOf(v) === i).slice(0, 4), correct: 0, rule: it[1] }),
    (it) => ({ type: "gap", topic: "Begleitsatz-Stellungen", prompt: `Bestimme die Stellung (vorangestellt / nachgestellt / eingeschoben): „${it[0]}“`, answer: it[0].startsWith("„") && it[0].indexOf("„", 1) > -1 ? "eingeschoben" : it[0].startsWith("„") ? "nachgestellt" : "vorangestellt", rule: it[1] }),
    (it) => ({ type: "mc", topic: "Begleitsatz-Stellungen", prompt: `Korrigiere die Zeichensetzung: „${it[0].replace(":", ",")}“`, options: [it[0], it[0].replace(":", ","), "Kein Fehler", it[0].replace("„", "")], correct: 0, rule: it[1] }),
    (it) => ({ type: "gap", topic: "Begleitsatz-Stellungen", prompt: `Schreibe fehlerfrei mit Doppelpunkt/Komma/Anführungszeichen: ${it[0].replace(/[„“:.,!?]/g, " ")}`, answer: it[0], rule: it[1] }),
    (it) => ({ type: "mc", topic: "Begleitsatz-Stellungen", prompt: "Wann steht ein Doppelpunkt vor der wörtlichen Rede?", options: ["Wenn der Begleitsatz vorangestellt ist", "Immer am Satzende", "Wenn der Begleitsatz nachgestellt ist", "Niemals"], correct: 0, rule: "Vorangestellter Begleitsatz + Doppelpunkt leitet die wörtliche Rede ein." }),
    (it) => ({ type: "mc", topic: "Begleitsatz-Stellungen", prompt: "Wo stehen Frage- und Ausrufezeichen am Ende der wörtlichen Rede?", options: ["Innerhalb der Anführungszeichen", "Außerhalb der Anführungszeichen", "Gar nicht", "Vor dem Begleitsatz"], correct: 0, rule: "Frage- und Ausrufezeichen der wörtlichen Rede stehen immer innen." }),
    (it) => ({ type: "gap", topic: "Begleitsatz-Stellungen", prompt: `Ergänze korrekt: ${it[0].replace(/[„“:.,!?]/g, " ")}`, answer: it[0], rule: it[1] }),
    (it) => ({ type: "mc", topic: "Begleitsatz-Stellungen", prompt: "Welche Variante ist orthografisch einwandfrei?", options: [it[0], it[0].replace("„", "»").replace("“", "«"), it[0].replace(":", ""), it[0] + "."], correct: 0, rule: it[1] }),
    (it) => ({ type: "gap", topic: "Begleitsatz-Stellungen", prompt: `Diktat-Check Wörtliche Rede: ${it[0].replace(/[„“:.,!?]/g, " ")}`, answer: it[0], rule: it[1] }),
    (it) => ({ type: "mc", topic: "Begleitsatz-Stellungen", prompt: "Abschlusstest Wörtliche Rede:", options: [it[0], it[0].replace(":", "."), "Ohne Satzzeichen", "Falsch gesetzt"], correct: 0, rule: it[1] })
  ];

  // --------------------------------------------------------------------------
  // MODUL 6: Rechtschreibung – Dehnung & Schärfung (k6-m06-s1, s2, s3)
  // --------------------------------------------------------------------------
  const K6_M06_S1_ITEMS = [
    ["Löffel", "Löffel", "Löfel", "Löfffel", "Nach kurzem betontem Selbstlaut (ö) folgt Doppelkonsonant ff."],
    ["Koffer", "Koffer", "Kofer", "Kofffer", "Kurzer Vokal o → Doppelkonsonant ff."],
    ["Ballon", "Ballon", "Balon", "Balllon", "Kurzer Vokal a → Doppelkonsonant ll."],
    ["Brille", "Brille", "Brile", "Brillle", "Kurzer Vokal i → Doppelkonsonant ll."],
    ["Treppe", "Treppe", "Trepe", "Trepppe", "Kurzer Vokal e → Doppelkonsonant pp."],
    ["Mitte", "Mitte", "Mite", "Mittte", "Kurzer Vokal i → Doppelkonsonant tt."],
    ["Wasser", "Wasser", "Waser", "Wassser", "Kurzer Vokal a → Doppelkonsonant ss."],
    ["Sommer", "Sommer", "Somer", "Sommmer", "Kurzer Vokal o → Doppelkonsonant mm."],
    ["Zimmer", "Zimmer", "Zimer", "Zimmmer", "Kurzer Vokal i → Doppelkonsonant mm."],
    ["Suppe", "Suppe", "Supe", "Supppe", "Kurzer Vokal u → Doppelkonsonant pp."],
    ["Kappe", "Kappe", "Kape", "Kapppe", "Kurzer Vokal a → Doppelkonsonant pp."],
    ["Hütte", "Hütte", "Hüte", "Hüttte", "Kurzer Vokal ü → Doppelkonsonant tt."],
    ["Mutter", "Mutter", "Muter", "Muttter", "Kurzer Vokal u → Doppelkonsonant tt."],
    ["Butter", "Butter", "Buter", "Buttter", "Kurzer u-Laut → Doppelkonsonant tt."],
    ["Wetter", "Wetter", "Weter", "Wettter", "Kurzer e-Laut → Doppelkonsonant tt."],
    ["Bett", "Bett", "Bet", "Bettt", "Kurzer e-Laut → Doppelkonsonant tt (Betten)."],
    ["nett", "nett", "net", "nettt", "Kurzer e-Laut → Doppelkonsonant tt (netter)."],
    ["satt", "satt", "sat", "sattt", "Kurzer a-Laut → Doppelkonsonant tt (satter)."],
    ["dünn", "dünn", "dün", "dünnn", "Kurzer ü-Laut → Doppelkonsonant nn (dünner)."],
    ["voll", "voll", "vol", "volll", "Kurzer o-Laut → Doppelkonsonant ll (voller)."],
    ["hell", "hell", "hel", "helll", "Kurzer e-Laut → Doppelkonsonant ll (heller)."],
    ["schnell", "schnell", "schnel", "schnelll", "Kurzer e-Laut → Doppelkonsonant ll (schneller)."],
    ["stumm", "stumm", "stum", "stummm", "Kurzer u-Laut → Doppelkonsonant mm (stumme)."],
    ["dumm", "dumm", "dum", "dummm", "Kurzer u-Laut → Doppelkonsonant mm (dumme)."],
    ["schlaff", "schlaff", "schlaf", "schlafff", "Kurzer a-Laut → Doppelkonsonant ff (schlaffe)."],
    ["Riff", "Riff", "Rif", "Rifff", "Kurzer i-Laut → Doppelkonsonant ff (Riffe)."],
    ["Kamm", "Kamm", "Kam", "Kammm", "Kurzer a-Laut → Doppelkonsonant mm (Kämme)."],
    ["Lamm", "Lamm", "Lam", "Lammm", "Kurzer a-Laut → Doppelkonsonant mm (Lämmer)."],
    ["Rennen", "Rennen", "Renen", "Rennnen", "Kurzer e-Laut → Doppelkonsonant nn."],
    ["Gewinn", "Gewinn", "Gewin", "Gewinnn", "Kurzer i-Laut → Doppelkonsonant nn (Gewinne)."]
  ];

  const K6_M06_S1_TEMPLATES = Array.from({ length: 10 }, (_, t) => (it) => ({
    type: t % 3 === 2 ? "gap" : "mc",
    topic: "Konsonantenverdopplung (Schärfung)",
    prompt: t % 3 === 2
      ? `Schreibe das Wort mit korrekter Schärfung (Doppelkonsonant): (${it[0]} / ${it[2]})`
      : `Welche Schreibweise mit Schärfung (kurzer Selbstlaut) ist richtig?`,
    options: [it[1], it[2], it[3], it[0].toLowerCase()],
    correct: 0,
    answer: it[1],
    rule: it[4]
  }));

  const K6_M06_S2_ITEMS = [
    ["Fahrrad", "Fahrrad", "Farad", "Fahrad", "Fahrt + Rad → Doppel-r (Fahrräder)."],
    ["Stuhl", "Stuhl", "Stul", "Stuhll", "Langer u-Laut mit Dehnungs-h: Stuhl."],
    ["Wohnung", "Wohnung", "Wonung", "Wohnnung", "Langer o-Laut mit Dehnungs-h: Wohnung."],
    ["Lehrer", "Lehrer", "Lerer", "Lehrrer", "Langer e-Laut mit Dehnungs-h: Lehrer."],
    ["Stahl", "Stahl", "Stal", "Stahll", "Langer a-Laut mit Dehnungs-h: Stahl."],
    ["Zahl", "Zahl", "Zal", "Zahll", "Langer a-Laut mit Dehnungs-h: Zahl."],
    ["Wahl", "Wahl", "Wal", "Wahll", "Langer a-Laut mit Dehnungs-h: Wahl."],
    ["Mehl", "Mehl", "Mel", "Mehll", "Langer e-Laut mit Dehnungs-h: Mehl."],
    ["Befehl", "Befehl", "Befel", "Befehll", "Langer e-Laut mit Dehnungs-h: Befehl."],
    ["Höhle", "Höhle", "Höle", "Höhlle", "Langer ö-Laut mit Dehnungs-h: Höhle."],
    ["Söhne", "Söhne", "Söne", "Söhnne", "Langer ö-Laut mit Dehnungs-h: Söhne."],
    ["Ruhe", "Ruhe", "Rue", "Ruhhe", "Langer u-Laut mit Dehnungs-h: Ruhe."],
    ["Schuhe", "Schuhe", "Schue", "Schuhhe", "Langer u-Laut mit Dehnungs-h: Schuhe."],
    ["Kuh", "Kuh", "Ku", "Khh", "Langer u-Laut mit Dehnungs-h: Kuh."],
    ["früh", "früh", "frü", "frühh", "Langer ü-Laut mit Dehnungs-h: früh."],
    ["kühl", "kühl", "kül", "kühll", "Langer ü-Laut mit Dehnungs-h: kühl."],
    ["roh", "roh", "ro", "rohh", "Langer o-Laut mit Dehnungs-h: roh."],
    ["froh", "froh", "fro", "frohh", "Langer o-Laut mit Dehnungs-h: froh."],
    ["wahr", "wahr", "war", "wahrr", "Langer a-Laut mit Dehnungs-h: wahr."],
    ["stehlen", "stehlen", "stelen", "stehllen", "Langer e-Laut mit Dehnungs-h: stehlen."],
    ["empfehlen", "empfehlen", "empfelen", "empfehllen", "Langer e-Laut mit Dehnungs-h: empfehlen."],
    ["dehnen", "dehnen", "denen", "dehnnen", "Langer e-Laut mit Dehnungs-h: dehnen."],
    ["sehnen", "sehnen", "senen", "sehnnen", "Langer e-Laut mit Dehnungs-h: sehnen."],
    ["bohren", "bohren", "boren", "bohrren", "Langer o-Laut mit Dehnungs-h: bohren."],
    ["fahren", "fahren", "faren", "fahrren", "Langer a-Laut mit Dehnungs-h: fahren."],
    ["nähren", "nähren", "nären", "nährren", "Langer ä-Laut mit Dehnungs-h: nähren."],
    ["währen", "währen", "wären", "währren", "Langer ä-Laut mit Dehnungs-h: währen."],
    ["führen", "führen", "füren", "fürrhen", "Langer ü-Laut mit Dehnungs-h: führen."],
    ["rühren", "rühren", "rüren", "rürrhen", "Langer ü-Laut mit Dehnungs-h: rühren."],
    ["berühren", "berühren", "berüren", "berürrhen", "Langer ü-Laut mit Dehnungs-h: berühren."]
  ];

  const K6_M06_S2_TEMPLATES = Array.from({ length: 10 }, (_, t) => (it) => ({
    type: t % 3 === 2 ? "gap" : "mc",
    topic: "Dehnungs-h",
    prompt: t % 3 === 2
      ? `Schreibe das Wort mit richtigem Dehnungs-h (${it[0]} / ${it[2]}):`
      : `Welche Schreibweise mit Dehnungs-h ist korrekt?`,
    options: [it[1], it[2], it[3], it[0].toLowerCase()],
    correct: 0,
    answer: it[1],
    rule: it[4]
  }));

  const K6_M06_S3_ITEMS = [
    ["spielen", "spielen", "spilen", "spiehlen", "Langer ie-Laut → ie: spielen."],
    ["Biene", "Biene", "Bine", "Biehne", "Langer ie-Laut → ie: Biene."],
    ["Wiese", "Wiese", "Wise", "Wiehse", "Langer ie-Laut → ie: Wiese."],
    ["Tiefe", "Tiefe", "Tife", "Tiehfe", "Langer ie-Laut → ie: Tiefe."],
    ["Brief", "Brief", "Brif", "Briehf", "Langer ie-Laut → ie: Brief."],
    ["Dieb", "Dieb", "Dib", "Diehb", "Langer ie-Laut → ie: Dieb."],
    ["Sieb", "Sieb", "Sib", "Siehb", "Langer ie-Laut → ie: Sieb."],
    ["liegen", "liegen", "ligen", "liehgen", "Langer ie-Laut → ie: liegen."],
    ["fliegen", "fliegen", "fligen", "fliehgen", "Langer ie-Laut → ie: fliegen."],
    ["siegen", "siegen", "sigen", "siehgen", "Langer ie-Laut → ie: siegen."],
    ["mieten", "mieten", "miten", "miehten", "Langer ie-Laut → ie: mieten."],
    ["bieten", "bieten", "biten", "biehten", "Langer ie-Laut → ie: bieten."],
    ["riechen", "riechen", "richen", "riehchen", "Langer ie-Laut → ie: riechen."],
    ["schieben", "schieben", "schiben", "schiehben", "Langer ie-Laut → ie: schieben."],
    ["schließen", "schließen", "schlißen", "schliehßen", "Langer ie-Laut → ie: schließen."],
    ["genießen", "genießen", "genißen", "geniehßen", "Langer ie-Laut → ie: genießen."],
    ["gießen", "gießen", "gißen", "giehßen", "Langer ie-Laut → ie: gießen."],
    ["Tier", "Tier", "Tir", "Tiehr", "Langer ie-Laut → ie: Tier."],
    ["Stier", "Stier", "Stir", "Stiehr", "Langer ie-Laut → ie: Stier."],
    ["vier", "vier", "vir", "viehr", "Langer ie-Laut → ie: vier."],
    ["Ziegel", "Ziegel", "Ziggel", "Ziehgel", "Langer ie-Laut → ie: Ziegel."],
    ["Spiegel", "Spiegel", "Spiggel", "Spiehgel", "Langer ie-Laut → ie: Spiegel."],
    ["Knie", "Knie", "Kni", "Knieh", "Langer ie-Laut → ie: Knie."],
    ["schrie", "schrie", "schri", "schrieh", "Langer ie-Laut → ie: schrie."],
    ["sprießen", "sprießen", "sprißen", "spriehßen", "Langer ie-Laut → ie: sprießen."],
    ["stehlen", "stehlen", "stelen", "stehlenn", "Dehnungs-h bei langem e (nicht ie): stehlen."],
    ["nehmen", "nehmen", "nemen", "nehmm", "Dehnungs-h bei langem e: nehmen."],
    ["sehen", "sehen", "seen", "sehhen", "Dehnungs-h: sehen."],
    ["gehen", "gehen", "geen", "gehhen", "Dehnungs-h: gehen."],
    ["stehen", "stehen", "steen", "stehhen", "Dehnungs-h: stehen."]
  ];

  const K6_M06_S3_TEMPLATES = Array.from({ length: 10 }, (_, t) => (it) => ({
    type: t % 3 === 2 ? "gap" : "mc",
    topic: "Langvokal ie vs. Dehnungs-h",
    prompt: t % 3 === 2
      ? `Schreibe das Wort richtig (${it[0]} / ${it[2]}):`
      : `Welche Schreibweise ist richtig?`,
    options: [it[1], it[2], it[3], it[0].toLowerCase()],
    correct: 0,
    answer: it[1],
    rule: it[4]
  }));

  // --------------------------------------------------------------------------
  // MODUL 7: Nachsilben / Wortbildung (k6-m07-s1, s2, s3)
  // --------------------------------------------------------------------------
  const K6_M07_S1_ITEMS = [
    ["Freundschaft", "-schaft", "Nomen durch Nachsilbe -schaft (Femininum: die Freundschaft)."],
    ["Mannschaft", "-schaft", "Nomen durch Nachsilbe -schaft (Femininum: die Mannschaft)."],
    ["Landschaft", "-schaft", "Nomen durch Nachsilbe -schaft (Femininum: die Landschaft)."],
    ["Wissenschaft", "-schaft", "Nomen durch Nachsilbe -schaft (Femininum: die Wissenschaft)."],
    ["Gesellschaft", "-schaft", "Nomen durch Nachsilbe -schaft (Femininum: die Gesellschaft)."],
    ["Nachbarschaft", "-schaft", "Nomen durch Nachsilbe -schaft (Femininum: die Nachbarschaft)."],
    ["Freiheit", "-heit", "Nomen durch Nachsilbe -heit (Femininum: die Freiheit)."],
    ["Sicherheit", "-heit", "Nomen durch Nachsilbe -heit (Femininum: die Sicherheit)."],
    ["Gesundheit", "-heit", "Nomen durch Nachsilbe -heit (Femininum: die Gesundheit)."],
    ["Wahrheit", "-heit", "Nomen durch Nachsilbe -heit (Femininum: die Wahrheit)."],
    ["Krankheit", "-heit", "Nomen durch Nachsilbe -heit (Femininum: die Krankheit)."],
    ["Schönheit", "-heit", "Nomen durch Nachsilbe -heit (Femininum: die Schönheit)."],
    ["Hoffnung", "-ung", "Nomen aus Verb „hoffen“ + -ung (Femininum: die Hoffnung)."],
    ["Übung", "-ung", "Nomen aus Verb „üben“ + -ung (Femininum: die Übung)."],
    ["Prüfung", "-ung", "Nomen aus Verb „prüfen“ + -ung (Femininum: die Prüfung)."],
    ["Zeitung", "-ung", "Nomen mit Nachsilbe -ung (Femininum: die Zeitung)."],
    ["Einladung", "-ung", "Nomen aus „einladen“ + -ung (Femininum: die Einladung)."],
    ["Lösung", "-ung", "Nomen aus „lösen“ + -ung (Femininum: die Lösung)."],
    ["Kindheit", "-heit", "Nomen + -heit (Femininum: die Kindheit)."],
    ["Neuigkeit", "-keit", "Nomen mit Nachsilbe -keit (Femininum: die Neuigkeit)."],
    ["Dankbarkeit", "-keit", "Nomen mit Nachsilbe -keit (Femininum: die Dankbarkeit)."],
    ["Schwierigkeit", "-keit", "Nomen mit Nachsilbe -keit (Femininum: die Schwierigkeit)."],
    ["Freundlichkeit", "-keit", "Nomen mit Nachsilbe -keit (Femininum: die Freundlichkeit)."],
    ["Aufmerksamkeit", "-keit", "Nomen mit Nachsilbe -keit (Femininum: die Aufmerksamkeit)."],
    ["Neugier", "-gier", "Nomen aus „neu“ + „Gier“ (Femininum: die Neugier)."],
    ["Bäckerei", "-erei", "Ort/Tätigkeit mit Nachsilbe -erei (Femininum: die Bäckerei)."],
    ["Malerei", "-erei", "Nomen mit Nachsilbe -erei (Femininum: die Malerei)."],
    ["Druckerei", "-erei", "Nomen mit Nachsilbe -erei (Femininum: die Druckerei)."],
    ["Königreich", "-reich", "Zusammensetzung mit „Reich“ (Neutrum: das Königreich)."],
    ["Spielplatz", "-platz", "Zusammensetzung mit „Platz“ (Maskulinum: der Spielplatz)."]
  ];

  const K6_M07_S1_TEMPLATES = Array.from({ length: 10 }, (_, t) => (it) => ({
    type: t % 3 === 2 ? "gap" : "mc",
    topic: "Nomen-Nachsilben (-ung, -heit, -keit, -schaft)",
    prompt: t % 3 === 2
      ? `Welche Nachsilbe/Endung bildet das Nomen „${it[0]}“? (${it[1]})`
      : `Mit welchem Wortbildungsmittel ist „${it[0]}“ gebildet?`,
    options: [it[1], "-ung", "-heit", "-keit", "-schaft"].filter((v, i, a) => a.indexOf(v) === i).slice(0, 4),
    correct: 0,
    answer: it[1],
    rule: it[2]
  }));

  const K6_M07_S2_ITEMS = [
    ["freundlich", "-lich", "Adjektiv durch Nachsilbe -lich."],
    ["sportlich", "-lich", "Adjektiv durch Nachsilbe -lich."],
    ["gefährlich", "-lich", "Adjektiv durch Nachsilbe -lich."],
    ["pünktlich", "-lich", "Adjektiv durch Nachsilbe -lich."],
    ["verständlich", "-lich", "Adjektiv durch Nachsilbe -lich."],
    ["möglich", "-lich", "Adjektiv durch Nachsilbe -lich."],
    ["dankbar", "-bar", "Adjektiv durch Nachsilbe -bar (fähig zu danken)."],
    ["sichtbar", "-bar", "Adjektiv durch Nachsilbe -bar (kann gesehen werden)."],
    ["brauchbar", "-bar", "Adjektiv durch Nachsilbe -bar."],
    ["essbar", "-bar", "Adjektiv durch Nachsilbe -bar."],
    ["wunderbar", "-bar", "Adjektiv durch Nachsilbe -bar."],
    ["kostbar", "-bar", "Adjektiv durch Nachsilbe -bar."],
    ["hilfreich", "-reich", "Adjektiv mit Nachsilbe -reich."],
    ["erfolgreich", "-reich", "Adjektiv mit Nachsilbe -reich."],
    ["zahlreich", "-reich", "Adjektiv mit Nachsilbe -reich."],
    ["gesundheitsschädlich", "-schädlich", "Zusammengesetztes Adjektiv mit -schädlich."],
    ["schmerzlos", "-los", "Adjektiv mit Nachsilbe -los (ohne Schmerz)."],
    ["sprachlos", "-los", "Adjektiv mit Nachsilbe -los (ohne Worte)."],
    ["arbeitslos", "-los", "Adjektiv mit Nachsilbe -los."],
    ["fehlerlos", "-los", "Adjektiv mit Nachsilbe -los (ohne Fehler)."],
    ["hoffnungsvoll", "-voll", "Adjektiv mit Nachsilbe -voll."],
    ["liebevoll", "-voll", "Adjektiv mit Nachsilbe -voll."],
    ["gefühlvoll", "-voll", "Adjektiv mit Nachsilbe -voll."],
    ["stimmungsvoll", "-voll", "Adjektiv mit Nachsilbe -voll."],
    ["steinig", "-ig", "Adjektiv durch Nachsilbe -ig."],
    ["sandig", "-ig", "Adjektiv durch Nachsilbe -ig."],
    ["neblig", "-ig", "Adjektiv durch Nachsilbe -ig."],
    ["mutig", "-ig", "Adjektiv durch Nachsilbe -ig."],
    ["lustig", "-ig", "Adjektiv durch Nachsilbe -ig."],
    ["hungrig", "-ig", "Adjektiv durch Nachsilbe -ig."]
  ];

  const K6_M07_S2_TEMPLATES = Array.from({ length: 10 }, (_, t) => (it) => ({
    type: t % 3 === 2 ? "gap" : "mc",
    topic: "Adjektiv-Nachsilben (-lich, -ig, -bar, -los)",
    prompt: t % 3 === 2
      ? `Welche Nachsilbe trägt das Adjektiv „${it[0]}“? (${it[1]})`
      : `Welche Nachsilbe bildet das Adjektiv „${it[0]}“?`,
    options: [it[1], "-lich", "-bar", "-los", "-ig"].filter((v, i, a) => a.indexOf(v) === i).slice(0, 4),
    correct: 0,
    answer: it[1],
    rule: it[2]
  }));

  const K6_M07_S3_ITEMS = [
    ["Wörter mit demselben Wortstamm (z. B. fahren, Fahrer, Abfahrt, Fahrplan)", "Wörter mit demselben Anfangsbuchstaben", "Wörter mit derselben Endung", "Was bezeichnet eine Wortfamilie im Deutschunterricht?"],
    ["Bedeutungsverwandte Wörter zu einem Thema (z. B. gehen, laufen, sprinten, schleichen)", "Wörter mit demselben Stamm", "Nur Fremdwörter", "Was bezeichnet ein Wortfeld?"],
    ["Präziser und abwechslungsreicher schreiben statt „gehen“ oder „sagen“ immer zu wiederholen", "Um längere Sätze mit mehr Kommas zu bauen", "Um Fremdwörter zu vermeiden", "Wozu nutzt man ein Wortfeld beim Schreiben eines Aufsatzes?"],
    ["Sprinten, joggen, schlendern, marschieren", "Rennen, Renntag, Rennrad, ausrennen", "Laufen, lief, gelaufen, Läufer", "Welche Gruppe gehört zum Wortfeld „schnell/langsam gehen“?"],
    ["Fahrer, Abfahrt, umfahren, Einfahrt", "Gehen, gehen wir, gegangen", "Schwimmen, baden, tauchen", "Welche Gruppe gehört zur Wortfamilie „fahren“?"],
    ["Flüstern, rufen, berichten, murmeln", "Sagen, Aussage, ansagen, versagen", "Reden, redete, geredet", "Welche Wörter bereichern das Wortfeld „sprechen“?"],
    ["Leser, vorlesen, Lesebuch, lesbar", "Blick, schauen, gucken, starren", "Buch, Heft, Blatt, Stift", "Welche Gruppe gehört zur Wortfamilie „lesen“?"],
    ["Schlendern, bummeln, spazieren", "Spielen, Spieler, verspielt", "Schreiben, Schrift, handschriftlich", "Welche Wörter passen ins Wortfeld „gemütlich gehen“?"],
    ["Verbindet Wörter über den gemeinsamen Wortstamm", "Ordnet Wörter nach der Silbenzahl", "Sammelt nur Reimwörter", "Was ist das Hauptmerkmal einer Wortfamilie?"],
    ["Verbindet Wörter nach ihrer Bedeutung zu einem Thema", "Sucht nur Wörter mit Dehnungs-h", "Bildet nur Zeitformen", "Was ist das Hauptmerkmal eines Wortfelds?"]
  ];

  const K6_M07_S3_TEMPLATES = Array.from({ length: 30 }, (_, r) => (it) => ({
    type: r % 4 === 3 ? "gap" : "mc",
    topic: "Wortfamilien & Wortfelder",
    prompt: r % 4 === 3
      ? `Wie heißt die Gruppe bedeutungsverwandter Wörter zu einem Thema (Wortfeld / Wortfamilie)?`
      : `${it[3]} (Runde ${r + 1})`,
    options: [it[0], it[1], it[2], "Reimfamilie"],
    correct: 0,
    answer: r % 4 === 3 ? "Wortfeld" : it[0],
    rule: "Wortfamilie = gleicher Wortstamm; Wortfeld = bedeutungsverwandte Wörter zu einem Thema."
  }));

  // --------------------------------------------------------------------------
  // MODUL 8: Textsorten & Leseverstehen (k6-m08-s1, s2, s3)
  // --------------------------------------------------------------------------
  const K6_M08_S1_ITEMS = [
    ["Eine knappe, meist tierische Geschichte mit einer klaren Lehre / Moral", "Ein langer historischer Roman über mehrere Jahrhunderte", "Ein Zeitungsbericht über ein aktuelles Sportereignis", "Was kennzeichnet eine klassische Fabel?"],
    ["Tiere erhalten menschliche Eigenschaften und Handlungen (Vermenschlichung)", "Es kommen ausschließlich Roboter im Weltall vor", "Es gibt keine Handlung und keine Figuren", "Was ist typisch für die Figuren in einer Fabel?"],
    ["Am Ende oder in der Schlusswendung wird eine Lebensweisheit / Lehre deutlich", "Am Ende steht immer ein Kochrezept", "Die Geschichte bricht mitten im Satz ab", "Welche Funktion hat der Schluss einer Fabel?"],
    ["Eine kurze, verdichtete Prosageschichte mit offenem oder überraschendem Ende", "Ein Gedicht mit zwanzig Strophen und festem Reimschema", "Eine Gebrauchsanweisung für ein Handy", "Was ist eine Kurzgeschichte?"],
    ["Der Einstieg erfolgt oft direkt im Geschehen ohne lange Vorgeschichte", "Sie beginnt immer mit „Es war einmal vor langer Zeit...“", "Sie besteht nur aus Stichpunkten", "Wie beginnt eine Kurzgeschichte häufig?"],
    ["Wendepunkt / überraschende Einsicht oder offener Schluss zum Nachdenken", "Eine ausführliche Biografie des Autors", "Eine Zusammenfassung aller Kapitel", "Was macht das Ende einer Kurzgeschichte oft besonders?"],
    ["Vermenschlichung von Tieren (z. B. ein listiger Fuchs oder ein prahlerischer Rabe)", "Gebrauchsanweisungen für Werkzeuge", "Wettervorhersagen für die nächste Woche", "Was findet man häufig in einer Fabel?"],
    ["Alltagssituationen, innere Konflikte und knappe, treffende Sprache", "Zaubersprüche und Drachen", "Tabellen und Statistiken", "Womit beschäftigen sich Kurzgeschichten besonders gern?"],
    ["Ehrlichkeit, Bescheidenheit oder Weitsicht statt Überheblichkeit", "Dass man niemals Freunde haben sollte", "Dass Lügen immer belohnt wird", "Welche Lehre vermitteln viele Fabeln?"],
    ["Die Handlung ist straff erzählt und verzichtet auf lange Abschweifungen", "Jede Seite enthält mindestens drei Bilder", "Sie muss immer in Reimen geschrieben sein", "Was gilt für den Erzählstil von Fabel und Kurzgeschichte?"]
  ];

  const K6_M08_S1_TEMPLATES = Array.from({ length: 30 }, (_, r) => (it) => ({
    type: r % 4 === 3 ? "gap" : "mc",
    topic: "Fabeln & Kurzgeschichten",
    prompt: r % 4 === 3
      ? `Welche Textsorte vermittelt meist eine klare Lehre mithilfe tierischer Figuren (Fabel / Ballade)?`
      : `${it[3]} (Runde ${r + 1})`,
    options: [it[0], it[1], it[2], "Fahrplan"],
    correct: 0,
    answer: r % 4 === 3 ? "Fabel" : it[0],
    rule: "Fabeln zeigen meist mit vermenschlichten Tieren eine Lehre; Kurzgeschichten erzählen verdichtet aus dem Alltag."
  }));

  const K6_M08_S2_ITEMS = [
    ["Präteritum und Plusquamperfekt (Erzählzeit)", "Ausschließlich Futur II", "Nur Tabellen ohne Sätze", "Welche Zeitformen dominieren beim Erzählen einer eigenen Geschichte?"],
    ["Einleitung → Spannungsaufbau / Höhepunkt → Lösung / Schluss", "Schluss → Quellenverzeichnis → Einleitung", "Nur eine Aufzählung von Namen", "Wie ist eine spannende Erzählung sinnvoll aufgebaut?"],
    ["Treffende Verben und Adjektive statt „gehen“, „machen“ oder „gut“", "Überall das Wort „dann und dann und dann“", "Um möglichst viele Ausrufezeichen einzubauen", "Womit macht man eine Erzählung lebendig?"],
    ["Wörtliche Rede mit passendem Begleitverb (flüstern, rufen, entgegnen)", "Gar keine wörtliche Rede", "Nur Ausrufezeichen ohne Wörter", "Wie bereichert direkte Rede eine Erzählung?"],
    ["Die Figuren handeln nachvollziehbar auf ein Ziel oder Problem hin", "Nichts passiert und niemand hat ein Ziel", "Jede Figur heißt gleich", "Was sorgt für Spannungsaufbau in einer Erzählung?"],
    ["Der Höhepunkt zeigt die entscheidende Wende oder Zuspitzung der Handlung", "Der Höhepunkt steht im Impressum", "Der Höhepunkt ist immer ein langweiliger Spaziergang", "Was geschieht auf dem Höhepunkt einer Geschichte?"],
    ["Der Schluss greift das Problem auf und rundet die Handlung ab", "Der Schluss beginnt mit „Liebe Grüße“", "Der Schluss enthält eine Matheaufgabe", "Welche Aufgabe hat der Schluss einer Erzählung?"],
    ["Statt „er ging schnell“ z. B. „er sprintete los“ oder „er hastete voran“", "Statt „er ging schnell“ immer „er ging sehr schnell“", "Nur ein einziges Verb pro Seite", "Wie ersetzt man blasse Verben durch treffende Ausdrücke?"],
    ["Zeit- und Ortsangaben helfen den Lesenden, sich in die Szene hineinzuversetzen", "Ort und Zeit bleiben völlig unbekannt", "Nur Jahreszahlen ohne Handlung", "Warum sind Ort und Zeit am Anfang einer Erzählung wichtig?"],
    ["Ein roter Faden verbindet Anfang, Höhepunkt und Ende sinnvoll", "Absätze werden zufällig durcheinandergewürfelt", "Jeder Satz handelt von etwas anderem", "Was bedeutet ein „roter Faden“ beim Erzählen?"]
  ];

  const K6_M08_S2_TEMPLATES = Array.from({ length: 30 }, (_, r) => (it) => ({
    type: r % 4 === 3 ? "gap" : "mc",
    topic: "Erzählungen verfassen",
    prompt: r % 4 === 3
      ? `Welche Zeitform ist beim Schreiben einer Erzählung die typische Erzählzeit (Präteritum / Futur I)?`
      : `${it[3]} (Runde ${r + 1})`,
    options: [it[0], it[1], it[2], "Imperativ"],
    correct: 0,
    answer: r % 4 === 3 ? "Präteritum" : it[0],
    rule: "Erzählungen stehen meist im Präteritum, haben einen klaren Spannungsbogen und nutzen treffende Verben."
  }));

  const K6_M08_S3_ITEMS = [
    ["W-Fragen klären: Wer? Was geschah? Wann? Wo? Warum? Wie?", "Eigene Fantasie erfinden, was passiert sein könnte", "Spannende Gefühle und Übertreibungen einbauen", "Welche Fragen beantwortet ein sachlicher Bericht?"],
    ["Sachlich, neutral und wahrheitsgemäß ohne eigene Meinung", "Aufgeregt mit vielen Ausrufezeichen und „mega!“", "In der Ich-Form als geheimes Tagebuch", "Welcher Schreibstil ist für einen Bericht Pflicht?"],
    ["Präteritum für das Geschehen (und Perfekt/Plusquamperfekt für Vorzeitiges)", "Ausschließlich Futur I für Vergangenes", "Nur Konjunktiv II", "Welche Zeitformen verwendet man in einem Bericht?"],
    ["Überschrift → Einleitung (wichtigste W-Fragen) → Hauptteil (genauer Ablauf) → Schluss", "Schluss → Überschrift → Zufallssätze", "Nur eine Liste mit Zahlen", "Wie ist ein Bericht aufgebaut?"],
    ["Chronologisch / sachlich geordnet und nachvollziehbar", "Völlig durcheinander ohne Zeitbezug", "Mit erfundenen Zauberwesen", "Wie wird der Ablauf im Hauptteil eines Berichts dargestellt?"],
    ["Verzicht auf wertende Adjektive wie „furchtbar“ oder „wunderbar“", "Jedes Nomen bekommt drei Ausrufezeichen", "Man schreibt so, als wäre man selbst dabei gewesen und wütend", "Was vermeidet man in einem sachlichen Bericht?"],
    ["Der Schluss nennt oft Folgen, Maßnahmen oder den aktuellen Stand", "Der Schluss lautet „Und wenn sie nicht gestorben sind...“", "Der Schluss ist eine Frage an den Leser", "Was steht häufig am Ende eines Berichts?"],
    ["Klare, präzise Formulierungen, die überprüfbare Tatsachen wiedergeben", "Rätselhafte Andeutungen", "Umgangssprache und Schimpfwörter", "Was zeichnet gute Berichtssprache aus?"],
    ["Auf einen echten oder beschriebenen Vorfall (z. B. Schulturnier, Unfall, Ausflug)", "Auf ein Märchen mit sprechenden Tieren", "Auf ein Gedicht mit Reimen", "Worauf bezieht sich ein Bericht?"],
    ["Wer, was, wann, wo, warum, wie – und ggf. woraus / mit welchen Folgen", "Wie viele Buchstaben der Text hat", "Welche Farbe der Stift hat", "Welche W-Fragen helfen beim Strukturieren eines Berichts?"]
  ];

  const K6_M08_S3_TEMPLATES = Array.from({ length: 30 }, (_, r) => (it) => ({
    type: r % 4 === 3 ? "gap" : "mc",
    topic: "Sachlich berichten (W-Fragen)",
    prompt: r % 4 === 3
      ? `Wie heißt die Textsorte, die sachlich und neutral über ein Ereignis informiert (Bericht / Fabel)?`
      : `${it[3]} (Runde ${r + 1})`,
    options: [it[0], it[1], it[2], "Liebesbrief"],
    correct: 0,
    answer: r % 4 === 3 ? "Bericht" : it[0],
    rule: "Ein Bericht informiert sachlich, chronologisch und neutral und beantwortet die W-Fragen."
  }));

  window.TRAINING_BANKS["k6-m04-s1"] = build300("k6-m04-s1", K6_M04_S1_ITEMS, K6_M04_S1_TEMPLATES);
  window.TRAINING_BANKS["k6-m04-s2"] = build300("k6-m04-s2", K6_M04_S2_ITEMS, K6_M04_S2_TEMPLATES);
  window.TRAINING_BANKS["k6-m04-s3"] = build300("k6-m04-s3", K6_M04_S3_ITEMS, K6_M04_S3_TEMPLATES);

  window.TRAINING_BANKS["k6-m05-s1"] = build300("k6-m05-s1", K6_M06_S1_ITEMS, K6_M06_S1_TEMPLATES);
  window.TRAINING_BANKS["k6-m05-s2"] = build300("k6-m05-s2", K6_M06_S2_ITEMS, K6_M06_S2_TEMPLATES);
  window.TRAINING_BANKS["k6-m05-s3"] = build300("k6-m05-s3", K6_M06_S3_ITEMS, K6_M06_S3_TEMPLATES);

  window.TRAINING_BANKS["k6-m06-s1"] = build300("k6-m06-s1", K6_SLAUTE_S1_ITEMS, K6_SLAUTE_S1_TEMPLATES);
  window.TRAINING_BANKS["k6-m06-s2"] = build300("k6-m06-s2", K6_SLAUTE_S2_ITEMS, K6_SLAUTE_S2_TEMPLATES);
  window.TRAINING_BANKS["k6-m06-s3"] = build300("k6-m06-s3", K6_SLAUTE_S3_ITEMS, K6_SLAUTE_S3_TEMPLATES);

  window.TRAINING_BANKS["k6-m07-s1"] = build300("k6-m07-s1", K6_M05_S1_ITEMS, K6_M05_S1_TEMPLATES);
  window.TRAINING_BANKS["k6-m07-s2"] = build300("k6-m07-s2", K6_M05_S2_ITEMS, K6_M05_S2_TEMPLATES);
  window.TRAINING_BANKS["k6-m07-s3"] = build300("k6-m07-s3", K6_M05_S3_ITEMS, K6_M05_S3_TEMPLATES);

  window.TRAINING_BANKS["k6-m08-s1"] = build300("k6-m08-s1", K6_RELATIV_S1_ITEMS, K6_RELATIV_S1_TEMPLATES);
  window.TRAINING_BANKS["k6-m08-s2"] = build300("k6-m08-s2", K6_RELATIV_S2_ITEMS, K6_RELATIV_S2_TEMPLATES);
  window.TRAINING_BANKS["k6-m08-s3"] = build300("k6-m08-s3", K6_RELATIV_S3_ITEMS, K6_RELATIV_S3_TEMPLATES);

  window.TRAINING_BANKS["k6-m09-s1"] = build300("k6-m09-s1", K6_M07_S1_ITEMS, K6_M07_S1_TEMPLATES);
  window.TRAINING_BANKS["k6-m09-s2"] = build300("k6-m09-s2", K6_M07_S2_ITEMS, K6_M07_S2_TEMPLATES);
  window.TRAINING_BANKS["k6-m09-s3"] = build300("k6-m09-s3", K6_M07_S3_ITEMS, K6_M07_S3_TEMPLATES);

  window.TRAINING_BANKS["k6-m10-s1"] = build300("k6-m10-s1", K6_M08_S1_ITEMS, K6_M08_S1_TEMPLATES);
  window.TRAINING_BANKS["k6-m10-s2"] = build300("k6-m10-s2", K6_M08_S2_ITEMS, K6_M08_S2_TEMPLATES);
  window.TRAINING_BANKS["k6-m10-s3"] = build300("k6-m10-s3", K6_M08_S3_ITEMS, K6_M08_S3_TEMPLATES);
})();

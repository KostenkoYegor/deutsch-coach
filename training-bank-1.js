// ============================================================================
// Daniel DeutschCoach · Trainingsbank 1 (Klasse 7, Module 1–5)
// 18 Unterthemen × 300 Aufgaben = 5.400 Aufgaben (30 Trainings à 10 Fragen)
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

  const particleItem = (sentence, answer, focus, rule, ...wrongSentences) =>
    ({ sentence, answer, focus, mcPrompt: `Welche vollständige Satzfassung passt? ${focus}`, rule, options: [sentence, ...wrongSentences] });

  const M01_S4_TIERS = [
    [
      particleItem("Mia steht jeden Morgen um sieben Uhr auf.", "auf", "Welche Partikel trennt „aufstehen“ im Hauptsatz? „Mia steht jeden Morgen um sieben Uhr auf.“", "„Aufstehen“ ist trennbar: Im Hauptsatz steht „auf“ am Satzende.", "Mia aufsteht jeden Morgen um sieben Uhr.", "Mia steht jeden Morgen auf um sieben Uhr Uhr.", "Mia steht jeden Morgen um sieben Uhr aufstehen."),
      particleItem("Die Klasse tauscht die Bücher nach der Stunde aus.", "aus", "Welche Partikel trennt „austauschen“ im Hauptsatz?", "Bei „austauschen“ steht die Partikel „aus“ am Ende des Hauptsatzes.", "Die Klasse austauscht die Bücher nach der Stunde.", "Die Klasse tauscht aus die Bücher nach der Stunde.", "Die Klasse tauscht die Bücher nach der Stunde austauschen."),
      particleItem("Der Mechaniker zieht die Schraube fest.", "fest", "Welche Partikel steht bei „festziehen“ im Hauptsatz am Ende?", "„Festziehen“ ist trennbar: „zieht ... fest“.", "Der Mechaniker festzieht die Schraube.", "Der Mechaniker zieht fest die Schraube.", "Der Mechaniker zieht die Schraube festziehen."),
      particleItem("Der Zug fährt um acht Uhr ab.", "ab", "Wo steht die Partikel im Hauptsatz „Der Zug fährt um acht Uhr ab“?", "Die betonte Partikel „ab“ steht im Hauptsatz am Satzende.", "Der Zug abfährt um acht Uhr.", "Der Zug fährt ab um acht Uhr Uhr.", "Der Zug fährt um acht Uhr abfahren."),
      particleItem("Nora sieht sich den Spielplan genau an.", "an", "Welche Partikel gehört im Hauptsatz ans Ende?", "„Ansehen“ ist trennbar: „sieht ... an“.", "Nora ansieht sich den Spielplan genau.", "Nora sieht an sich den Spielplan genau.", "Nora sieht sich den Spielplan genau ansehen."),
      particleItem("Wir kaufen für das Picknick frisches Obst ein.", "ein", "Welche Partikel steht bei „einkaufen“ am Satzende?", "Die Partikel „ein“ wird im Hauptsatz abgetrennt.", "Wir einkaufen für das Picknick frisches Obst.", "Wir kaufen ein für das Picknick frisches Obst.", "Wir kaufen für das Picknick frisches Obst einkaufen."),
      particleItem("Lea nimmt zum Training ihre Trinkflasche mit.", "mit", "Welche Partikel ergänzt „mitnehmen“ im Hauptsatz?", "Bei „mitnehmen“ steht die Partikel im Hauptsatz am Ende.", "Lea mitnimmt zum Training ihre Trinkflasche.", "Lea nimmt mit zum Training ihre Trinkflasche.", "Lea nimmt zum Training ihre Trinkflasche mitnehmen."),
      particleItem("Der Trainer zeigt uns die neue Übung vor.", "vor", "Welche Partikel trennt „vorzeigen“ im Beispielsatz?", "Im Hauptsatz wird „vorzeigen“ zu „zeigt ... vor“.", "Der Trainer vorzeigt uns die neue Übung.", "Der Trainer zeigt vor uns die neue Übung.", "Der Trainer zeigt uns die neue Übung vorzeigen."),
      particleItem("Der Schüler schlägt das Wort im Wörterbuch nach.", "nach", "Welche Partikel trennt „nachschlagen“ im Hauptsatz?", "„Nachschlagen“ ist trennbar: „schlägt ... nach“.", "Der Schüler nachschlägt das Wort im Wörterbuch.", "Der Schüler schlägt nach das Wort im Wörterbuch.", "Der Schüler schlägt das Wort im Wörterbuch nachschlagen."),
      particleItem("Jonas hört dem Hörbuch im Zug weiter zu.", "zu", "Welche Partikel ergänzt das Verb „zuhören“?", "„Zuhören“ trennt die Partikel „zu“ im Hauptsatz ab.", "Jonas zuhört dem Hörbuch im Zug weiter.", "Jonas hört zu dem Hörbuch im Zug weiter.", "Jonas hört dem Hörbuch im Zug weiter zuhören.")
    ],
    [
      particleItem("Die Kinder haben den ganzen Weg mitgesungen.", "mitgesungen", "Wie lautet das Partizip II von „mitsingen“?", "Bei trennbaren Verben steht „ge“ zwischen Partikel und Verbstamm: mit + ge + sungen.", "Die Kinder haben den ganzen Weg gesingt.", "Die Kinder haben den ganzen Weg gemitsungen.", "Die Kinder haben den ganzen Weg mitgesingt."),
      particleItem("Der Hausmeister hat die Tür abgeschlossen.", "abgeschlossen", "Wie heißt das Partizip II von „abschließen“?", "Das trennbare Verb bildet das Partizip mit eingeschobenem „ge“.", "Der Hausmeister hat die Tür abschließt.", "Der Hausmeister hat die Tür geabschlossen.", "Der Hausmeister hat die Tür abschließt gehabt."),
      particleItem("Wir sind nach dem Ausflug spät zurückgekommen.", "zurückgekommen", "Welches Partizip ergänzt „Wir sind spät ___“ (zurückkommen)?", "Bei „zurückkommen“ steht „ge“ zwischen „zurück“ und „kommen“.", "Wir sind nach dem Ausflug spät zurückkommen.", "Wir sind nach dem Ausflug spät zurückgekommt.", "Wir sind nach dem Ausflug spät zurückgekommen haben."),
      particleItem("Der Vater hat das Radio leiser gestellt.", "angestellt", "Wie heißt das Partizip II von „anstellen“?", "„Anstellen“ ist trennbar; das Partizip lautet „angestellt“.", "Der Vater hat das Radio angestelltet.", "Der Vater hat das Radio geanstellt.", "Der Vater hat das Radio anstellt."),
      particleItem("Mia hat sich für den Ausflug freigenommen.", "freigenommen", "Wie lautet das Partizip II von „sich freinehmen“?", "„Freinehmen“ ist trennbar; das Partizip lautet „freigenommen“.", "Mia hat sich für den Ausflug genommen frei.", "Mia hat sich für den Ausflug gefreinehmen.", "Mia hat sich für den Ausflug freigenimmt."),
      particleItem("Mia schlägt das neue Wort im Wörterbuch nach.", "nach", "Welche Partikel steht bei „nachschlagen“ am Satzende?", "Im Hauptsatz wird „nachschlagen“ zu „schlägt ... nach“.", "Mia nachschlägt das neue Wort im Wörterbuch.", "Mia schlägt nach das neue Wort im Wörterbuch.", "Mia schlägt das neue Wort im Wörterbuch nachschlagen."),
      particleItem("Der Fahrer hat den Tank vollgetankt.", "vollgetankt", "Wie lautet das Partizip II von „volltanken“?", "Bei „volltanken“ steht „ge“ zwischen Partikel und Verbstamm: „vollgetankt“.", "Der Fahrer hat den Tank getankt voll.", "Der Fahrer hat den Tank gevolltankt.", "Der Fahrer hat den Tank volltankt."),
      particleItem("Die Familie hat gestern lange ferngesehen.", "ferngesehen", "Welches Partizip gehört zu „fernsehen“?", "Bei „fernsehen“ steht „ge“ zwischen Partikel und Stamm: „ferngesehen“.", "Die Familie hat gestern lange fern gesehen.", "Die Familie hat gestern lange geferngesehen.", "Die Familie hat gestern lange ferngesehen gehabt."),
      particleItem("Die Klasse arbeitet im nächsten Kapitel weiter.", "weiter", "Welche Partikel trennt „weiterarbeiten“ im Hauptsatz?", "„Weiterarbeiten“ ist trennbar: „arbeitet ... weiter“.", "Die Klasse weiterarbeitet im nächsten Kapitel.", "Die Klasse arbeitet weiter im nächsten Kapitel.", "Die Klasse arbeitet im nächsten Kapitel weiterarbeiten."),
      particleItem("Vor dem Nomen steht der Infinitiv zusammengeschrieben: das frühe Aufstehen.", "Aufstehen", "Wie wird das Verb in „das frühe ___“ geschrieben?", "Der Infinitiv „aufstehen“ wird zusammengeschrieben; als Nomen außerdem großgeschrieben.", "das frühe auf stehen.", "das frühe aufstehen.", "das frühe Auf stehen.")
    ],
    [
      particleItem("Der Bus fuhr den Poller um und hat ihn umgefahren.", "umgefahren", "Welches Partizip passt zu „umfahren“ im Sinn von „umstoßen“?", "„Umstoßen“ ist betont und trennbar: „fuhr ... um“, „umgefahren“.", "Der Bus fuhr den Poller um und hat ihn umfahren.", "Der Bus umfuhr den Poller und hat ihn umgefahren.", "Der Bus fuhr den Poller um und hat ihn geumfahren."),
      particleItem("Der Reisebus umfuhr die Baustelle und hat sie umfahren.", "umfahren", "Welche Form passt zu „umfahren“ im Sinn von „drumherum fahren“?", "„Drumherum fahren“ ist untrennbar: „umfuhr“, Partizip ohne zusätzliches „ge“.", "Der Reisebus fuhr die Baustelle um und hat sie umgefahren.", "Der Reisebus umfuhr die Baustelle und hat sie umgefahren.", "Der Reisebus umfuhr die Baustelle und hat sie geumfahren."),
      particleItem("Die Fähre setzte die Radfahrer über und hat sie übergesetzt.", "übergesetzt", "Welches Partizip gehört zu „übersetzen“ im Sinn von „mit einer Fähre hinüberbringen“?", "„Hinüberbringen“ ist trennbar: „setzte ... über“, „übergesetzt“.", "Die Fähre übersetzte die Radfahrer und hat sie übersetzt.", "Die Fähre setzte die Radfahrer über und hat sie übersetzt.", "Die Fähre setzte die Radfahrer über und hat sie geübersetzt."),
      particleItem("Mara übersetzte den Brief und hat ihn übersetzt.", "übersetzt", "Welches Partizip passt zu „übersetzen“ im Sinn von „in eine andere Sprache übertragen“?", "„Übertragen“ ist untrennbar: „übersetzte“, Partizip „übersetzt“ ohne ge.", "Mara setzte den Brief über und hat ihn übergesetzt.", "Mara übersetzte den Brief und hat ihn übergesetzt.", "Mara übersetzte den Brief und hat ihn geübersetzt."),
      particleItem("Der Gärtner stellte die Kübel unter und hat sie untergestellt.", "untergestellt", "Welche Form gehört zu „unterstellen“ im Sinn von „unter ein Dach stellen“?", "„Unterstellen“ mit der Bedeutung „unterbringen“ ist trennbar: „stellte ... unter“, „untergestellt“.", "Der Gärtner unterstellte die Kübel und hat sie unterstellt.", "Der Gärtner stellte die Kübel unter und hat sie unterstellt.", "Der Gärtner stellte die Kübel unter und hat sie geunterstellt."),
      particleItem("Paul unterstellte seinem Freund einen Trick und hat ihm etwas unterstellt.", "unterstellt", "Wie lautet das Partizip von „unterstellen“ im Sinn von „jemandem etwas vorwerfen“?", "„Unterstellen“ im Sinn von „jemandem etwas zuschreiben“ ist untrennbar und bildet das Partizip ohne ge.", "Paul stellte seinem Freund einen Trick unter und hat ihm etwas untergestellt.", "Paul unterstellte seinem Freund einen Trick und hat ihm etwas geunterstellt.", "Paul unterstellte seinem Freund einen Trick und hat ihm etwas untergestellt."),
      particleItem("Die Gruppe schaute die Liste durch und hat sie durchgeschaut.", "durchgeschaut", "Welche Form passt zu „durchschauen“ im Sinn von „durchsehen“?", "„Durchsehen“ ist trennbar: „schaute ... durch“, „durchgeschaut“.", "Die Gruppe durchschaute die Liste und hat sie durchschaut.", "Die Gruppe schaute die Liste durch und hat sie durchschaut.", "Die Gruppe schaute die Liste durch und hat sie gedurchschaut."),
      particleItem("Nina durchschaute den Trick und hat ihn sofort durchschaut.", "durchschaut", "Wie lautet das Partizip von „durchschauen“ im Sinn von „einen Trick erkennen“?", "„Einen Trick erkennen“ ist untrennbar: „durchschaute“, „durchschaut“ ohne ge.", "Nina schaute den Trick durch und hat ihn durchgeschaut.", "Nina durchschaute den Trick und hat ihn durchgeschaut.", "Nina durchschaute den Trick und hat ihn gedurchschaut."),
      particleItem("Die Klasse wiederholte den Versuch und hat ihn wiederholt.", "wiederholt", "Welche Partizipform gehört zu „wiederholen“ im Sinn von „noch einmal tun“?", "„Noch einmal tun“ ist untrennbar: „wiederholte“, Partizip „wiederholt“.", "Die Klasse holte den Versuch wieder und hat ihn wiedergeholt.", "Die Klasse wiederholte den Versuch und hat ihn wiedergeholt.", "Die Klasse wiederholte den Versuch und hat ihn gewiederholt."),
      particleItem("Mila holte ihre ausgeliehene Jacke wieder und hat sie wiedergeholt.", "wiedergeholt", "Welche Form passt zu „wiederholen“ im Sinn von „zurückholen“?", "„Zurückholen“ ist trennbar: „holte ... wieder“, Partizip „wiedergeholt“.", "Mila wiederholte ihre Jacke und hat sie wiederholt.", "Mila holte ihre Jacke wieder und hat sie wiederholt.", "Mila holte ihre Jacke wieder und hat sie gewiederholt.")
    ]
  ];

  const M04_S4_TIERS = [
    [
      particleItem("Ich traf meinen Lehrer, einen erfahrenen Pädagogen, im Park.", "einen erfahrenen Pädagogen", "Welche Wortgruppe ist die Apposition zu „meinen Lehrer“?", "Die Apposition erklärt das Bezugswort und steht im gleichen Fall (Akkusativ).", "Ich traf meinen Lehrer einen erfahrenen Pädagogen, im Park.", "Ich traf meinen Lehrer, einem erfahrenen Pädagogen, im Park.", "Ich traf meinen Lehrer, ein erfahrener Pädagoge, im Park."),
      particleItem("Frau Roth, unsere Klassenlehrerin, begleitet uns.", "unsere Klassenlehrerin", "Welche Wortgruppe erläutert „Frau Roth“?", "„Unsere Klassenlehrerin“ ist eine Apposition im gleichen Fall wie „Frau Roth“.", "Frau Roth unsere Klassenlehrerin, begleitet uns.", "Frau Roth, unserer Klassenlehrerin, begleitet uns.", "Frau Roth, unsere Klassenlehrerin begleitet uns."),
      particleItem("Wir besuchen Nürnberg, eine historische Stadt in Bayern.", "eine historische Stadt", "Welche Apposition erklärt den Namen „Nürnberg“?", "Der nachgestellte Zusatz erklärt das Nomen „Nürnberg“ und wird durch ein Komma abgetrennt.", "Wir besuchen Nürnberg eine historische Stadt in Bayern.", "Wir besuchen Nürnberg, einer historischen Stadt in Bayern.", "Wir besuchen Nürnberg, einer historische Stadt, in Bayern."),
      particleItem("Meine Tante, eine begeisterte Musikerin, spielt Geige.", "eine begeisterte Musikerin", "Welche Wortgruppe ist die Apposition zu „meine Tante“?", "Die Apposition steht im gleichen Fall wie das Bezugswort: Nominativ.", "Meine Tante eine begeisterte Musikerin, spielt Geige.", "Meine Tante, einer begeisterten Musikerin, spielt Geige.", "Meine Tante, eine begeisterte Musikerin spielt Geige."),
      particleItem("Ich lese den Roman „Tintenherz“, ein spannendes Jugendbuch.", "ein spannendes Jugendbuch", "Welcher Zusatz erläutert den Titel „Tintenherz“?", "Die Apposition erklärt den Titel und erhält bei Satzende nur das Komma davor.", "Ich lese den Roman „Tintenherz“ ein spannendes Jugendbuch.", "Ich lese den Roman „Tintenherz“, einem spannenden Jugendbuch.", "Ich lese den Roman „Tintenherz“, ein spannendes Jugendbuch,"),
      particleItem("Dem Trainer, einem früheren Nationalspieler, danken alle.", "einem früheren Nationalspieler", "In welchem Fall steht die Apposition zu „dem Trainer“?", "Beide Nomen stehen hier im Dativ; Apposition und Bezugswort haben denselben Fall.", "Dem Trainer, einen früheren Nationalspieler, danken alle.", "Dem Trainer einem früheren Nationalspieler, danken alle.", "Den Trainer, einem früheren Nationalspieler, danken alle."),
      particleItem("Der Hund Bello, ein junger Labrador, wartet vor der Tür.", "ein junger Labrador", "Welche Form erläutert den Namen „Bello“?", "Der Zusatz ist eine Apposition zu „Bello“ und steht im Nominativ.", "Der Hund Bello ein junger Labrador, wartet vor der Tür.", "Der Hund Bello, einem jungen Labrador, wartet vor der Tür.", "Der Hund Bello, ein junger Labrador wartet vor der Tür."),
      particleItem("Wir fahren nach Dresden, einer Stadt an der Elbe.", "einer Stadt an der Elbe", "Welche Apposition passt zu „Dresden“ in diesem Satz?", "Nach „nach Dresden“ steht der erläuternde Zusatz im Dativ: „einer Stadt“.", "Wir fahren nach Dresden, eine Stadt an der Elbe.", "Wir fahren nach Dresden einer Stadt an der Elbe.", "Wir fahren nach Dresden, einer Stadt an der Elbe,"),
      particleItem("Die Klasse schenkt Herrn Wolf, ihrem Musiklehrer, eine Karte.", "ihrem Musiklehrer", "Welche Wortgruppe erläutert „Herrn Wolf“?", "„Ihrem Musiklehrer“ ist die Apposition und steht wie „Herrn Wolf“ im Dativ.", "Die Klasse schenkt Herrn Wolf ihrem Musiklehrer, eine Karte.", "Die Klasse schenkt Herrn Wolf, ihren Musiklehrer, eine Karte.", "Die Klasse schenkt Herrn Wolf, ihrem Musiklehrer eine Karte."),
      particleItem("Am Freitag, dem letzten Schultag vor den Ferien, feiern wir.", "dem letzten Schultag vor den Ferien", "Welcher Zusatz erklärt die Zeitangabe „Am Freitag“?", "Die Apposition steht im gleichen Fall und wird beidseitig durch Kommas eingeschlossen.", "Am Freitag dem letzten Schultag vor den Ferien, feiern wir.", "Am Freitag, den letzten Schultag vor den Ferien, feiern wir.", "Am Freitag, dem letzten Schultag vor den Ferien feiern wir.")
    ],
    [
      particleItem("Für das Experiment brauchen wir drei Dinge, nämlich Wasser, Salz und ein Glas.", "nämlich", "Welches Signalwort leitet die nachgestellte Erläuterung ein?", "„Nämlich“ führt eine Erklärung oder genauere Aufzählung ein; davor steht ein Komma.", "Für das Experiment brauchen wir drei Dinge nämlich Wasser, Salz und ein Glas.", "Für das Experiment brauchen wir drei Dinge, namlich Wasser, Salz und ein Glas.", "Für das Experiment brauchen wir drei Dinge; nämlich Wasser, Salz und ein Glas."),
      particleItem("Der Ausflug ist kostenlos, das heißt, du brauchst kein Geld.", "das heißt", "Welcher Ausdruck bedeutet hier „anders gesagt“?", "„Das heißt“ leitet eine nachgestellte Erläuterung ein und wird durch Komma abgetrennt.", "Der Ausflug ist kostenlos das heißt, du brauchst kein Geld.", "Der Ausflug ist kostenlos, dass heißt, du brauchst kein Geld.", "Der Ausflug ist kostenlos: das heisst, du brauchst kein Geld."),
      particleItem("Alle freuen sich, besonders die neuen Mitschüler.", "besonders", "Welches Wort hebt eine Gruppe aus der Gesamtheit hervor?", "„Besonders“ markiert eine genauere Erläuterung; davor steht ein Komma.", "Alle freuen sich besonders, die neuen Mitschüler.", "Alle freuen sich besonders die neuen Mitschüler.", "Alle freuen sich, besonderst die neuen Mitschüler."),
      particleItem("Wir brauchen noch Sportgeräte, vor allem Bälle und Hütchen.", "vor allem", "Welcher Ausdruck leitet die Beispiele für Sportgeräte ein?", "„Vor allem“ leitet eine nachgestellte Konkretisierung ein.", "Wir brauchen noch Sportgeräte vor allem, Bälle und Hütchen.", "Wir brauchen noch Sportgeräte vorallem Bälle und Hütchen.", "Wir brauchen noch Sportgeräte, vorallem Bälle und Hütchen."),
      particleItem("Einige Tiere, zum Beispiel Igel und Fledermäuse, schlafen im Winter.", "zum Beispiel", "Welche Wörter kennzeichnen die Beispiele im Einschub?", "„Zum Beispiel“ leitet Beispiele ein; der eingeschobene Zusatz steht zwischen zwei Kommas.", "Einige Tiere zum Beispiel Igel und Fledermäuse, schlafen im Winter.", "Einige Tiere, zum Beispiel Igel und Fledermäuse schlafen im Winter.", "Einige Tiere, zum beispiel Igel und Fledermäuse, schlafen im Winter."),
      particleItem("Wir treffen uns an einem Ort, und zwar vor dem Haupteingang.", "und zwar", "Welches Signalwort präzisiert den Treffpunkt?", "„Und zwar“ kündigt eine genauere Angabe an; davor steht ein Komma.", "Wir treffen uns an einem Ort und zwar, vor dem Haupteingang.", "Wir treffen uns an einem Ort und zwar vor dem Haupteingang.", "Wir treffen uns an einem Ort, undzwar vor dem Haupteingang."),
      particleItem("Viele Tiere, wie etwa Igel und Fledermäuse, schlafen im Winter.", "wie etwa", "Welche Wörter leiten hier konkrete Beispiele ein?", "„Wie etwa“ führt Beispiele ein; der eingeschobene Zusatz steht zwischen Kommas.", "Viele Tiere wie etwa Igel und Fledermäuse schlafen im Winter.", "Viele Tiere, wie etwa Igel und Fledermäuse schlafen im Winter.", "Viele Tiere, wie etwa, Igel und Fledermäuse, schlafen im Winter."),
      particleItem("Der Workshop kostet nichts, d. h. die Teilnahme ist kostenlos.", "d. h.", "Welche Abkürzung bedeutet hier „das heißt“?", "„D. h.“ ist die Abkürzung für „das heißt“; die Erläuterung wird mit Komma angeschlossen.", "Der Workshop kostet nichts d. h., die Teilnahme ist kostenlos.", "Der Workshop kostet nichts, dh die Teilnahme ist kostenlos.", "Der Workshop kostet nichts, d. h., die Teilnahme ist kostenlos."),
      particleItem("Die Mannschaften, insbesondere die jüngeren, trainieren heute draußen.", "insbesondere", "Welches Wort hebt die jüngeren Mannschaften besonders hervor?", "„Insbesondere“ leitet eine genauere Erläuterung ein; der Einschub braucht zwei Kommas.", "Die Mannschaften insbesondere, die jüngeren trainieren heute draußen.", "Die Mannschaften, insbesondere die jüngeren trainieren heute draußen.", "Die Mannschaften, insbesonders die jüngeren, trainieren heute draußen."),
      particleItem("Wir brauchen noch Spiele, z. B. Schach und Uno.", "z. B.", "Welche Abkürzung leitet Beispiele ein?", "„Z. B.“ ist die Abkürzung für „zum Beispiel“ und steht nach einem Komma.", "Wir brauchen noch Spiele z. B., Schach und Uno.", "Wir brauchen noch Spiele, zb Schach und Uno.", "Wir brauchen noch Spiele, z. B., Schach und Uno.")
    ],
    [
      particleItem("Der Läufer war schnell wie der Wind.", "wie", "Braucht der Vergleich „wie der Wind“ hier ein Komma?", "Nein. Ein einfacher Vergleich mit „wie“ wird nicht durch Komma abgetrennt.", "Der Läufer war schnell, wie der Wind.", "Der Läufer war schnell; wie der Wind.", "Der Läufer war, schnell wie der Wind."),
      particleItem("Meine Schwester ist älter als ich.", "als", "Steht vor dem Vergleich „als ich“ ein Komma?", "Nein. Ein einfacher Vergleich mit „als“ steht ohne Komma.", "Meine Schwester ist älter, als ich.", "Meine Schwester ist, älter als ich.", "Meine Schwester ist älter; als ich."),
      particleItem("Ich traf unsere Ärztin, eine Spezialistin für Kinder, am Bahnhof.", "eine Spezialistin für Kinder", "Welche Ergänzung steht im selben Fall wie „unsere Ärztin“?", "Die Apposition „eine Spezialistin“ steht im Akkusativ wie „unsere Ärztin“ und wird beidseitig abgetrennt.", "Ich traf unsere Ärztin, einer Spezialistin für Kinder, am Bahnhof.", "Ich traf unsere Ärztin eine Spezialistin für Kinder, am Bahnhof.", "Ich traf unsere Ärztin, eine Spezialistin für Kinder am Bahnhof."),
      particleItem("Das ist ein schwieriger Weg, nämlich der steile Pfad am Bach.", "nämlich", "Welches Komma trennt die nachgestellte Erklärung ab?", "Vor der mit „nämlich“ beginnenden Erläuterung steht ein Komma.", "Das ist ein schwieriger Weg nämlich, der steile Pfad am Bach.", "Das ist ein schwieriger Weg nämlich der steile Pfad am Bach.", "Das ist ein schwieriger Weg; nämlich der steile Pfad am Bach."),
      particleItem("Der Turm, das höchste Gebäude der Stadt, ist heute geöffnet.", "das höchste Gebäude der Stadt", "Warum stehen zwei Kommas um den Zusatz?", "Der Zusatz ist eine eingeschobene Apposition zum Nominativ „der Turm“.", "Der Turm das höchste Gebäude der Stadt, ist heute geöffnet.", "Der Turm, dem höchsten Gebäude der Stadt, ist heute geöffnet.", "Der Turm, das höchste Gebäude der Stadt ist heute geöffnet."),
      particleItem("Die Kinder liefen so schnell wie möglich zum Bus.", "wie", "Wird „wie möglich“ in diesem Vergleich mit Komma abgetrennt?", "Nein. „So schnell wie möglich“ ist ein Vergleich und kein nachgestellter Zusatz.", "Die Kinder liefen so schnell, wie möglich zum Bus.", "Die Kinder liefen, so schnell wie möglich zum Bus.", "Die Kinder liefen so schnell; wie möglich zum Bus."),
      particleItem("Der Preis, also die Summe von fünf Euro, steht auf dem Schild.", "also", "Welcher Zusatz erläutert „der Preis“ genauer?", "Die Erläuterung ist eingeschoben und braucht Kommas davor und danach.", "Der Preis also, die Summe von fünf Euro, steht auf dem Schild.", "Der Preis, also der Summe von fünf Euro, steht auf dem Schild.", "Der Preis, also die Summe von fünf Euro steht auf dem Schild."),
      particleItem("Einige Vögel, etwa Amseln und Meisen, bleiben im Winter hier.", "etwa", "Wie werden die Beispiele in der Satzmitte abgetrennt?", "Die Beispiele sind eingeschoben und werden mit zwei Kommas begrenzt.", "Einige Vögel etwa Amseln und Meisen, bleiben im Winter hier.", "Einige Vögel, etwa Amseln und Meisen bleiben im Winter hier.", "Einige Vögel, etwa, Amseln und Meisen bleiben im Winter hier."),
      particleItem("Der Film war spannender als das Buch.", "als", "Ist vor „als das Buch“ ein Komma nötig?", "Nein. „Als das Buch“ vervollständigt den Vergleich „spannender als“.", "Der Film war spannender, als das Buch.", "Der Film war, spannender als das Buch.", "Der Film war spannender; als das Buch."),
      particleItem("Wir besuchten Alex, unseren Austauschschüler aus Wien, am Sonntag.", "unseren Austauschschüler aus Wien", "In welchem Fall steht die Apposition zu „Alex“?", "„Alex“ und die Apposition sind Akkusativobjekte; die Fälle stimmen überein.", "Wir besuchten Alex, unser Austauschschüler aus Wien, am Sonntag.", "Wir besuchten Alex unseren Austauschschüler aus Wien, am Sonntag.", "Wir besuchten Alex, unserem Austauschschüler aus Wien, am Sonntag.")
    ]
  ];

  const M04_S5_TIERS = [
    [
      particleItem("Gibt’s in der Pause noch frisches Obst?", "gibt’s", "Welche Schreibweise zeigt die ausgelassenen Buchstaben in „gibt es“?", "„Gibt’s“ ist eine zulässige Kurzform von „gibt es“; der Apostroph markiert die Auslassung.", "Gibts in der Pause noch frisches Obst?", "Gibt’es in der Pause noch frisches Obst?", "Gibt es’s in der Pause noch frisches Obst?"),
      particleItem("Weißt du, wie’s morgen weitergeht?", "wie’s", "Wie wird die Kurzform von „wie es“ geschrieben?", "In „wie’s“ zeigt der Apostroph die ausgelassenen Buchstaben von „wie es“.", "Weißt du, wies morgen weitergeht?", "Weißt du, wiees morgen weitergeht?", "Weißt du, wiees’ morgen weitergeht?"),
      particleItem("Geht’s nach dem Training direkt nach Hause?", "geht’s", "Welche Form markiert die Verkürzung von „geht es“?", "Der Apostroph zeigt die Auslassung in der umgangssprachlichen Kurzform „geht’s“.", "Gehts nach dem Training direkt nach Hause?", "Geht'es nach dem Training direkt nach Hause?", "Geht es’s nach dem Training direkt nach Hause?"),
      particleItem("Ich hab’ mein Heft im Klassenraum vergessen.", "hab’", "Welche Form zeigt die verkürzte Aussprache von „habe“?", "Bei „hab’“ steht der Apostroph für das ausgelassene e.", "Ich hab mein Heft im Klassenraum vergessen.", "Ich habe’ mein Heft im Klassenraum vergessen.", "Ich hab,' mein Heft im Klassenraum vergessen."),
      particleItem("Kannst du mir ’ne Nachricht schicken?", "’ne", "Welche Schreibweise markiert die umgangssprachliche Kurzform von „eine“?", "Der vorangestellte Apostroph markiert die ausgelassene Silbe in „’ne“.", "Kannst du mir ne’ Nachricht schicken?", "Kannst du mir eine’ Nachricht schicken?", "Kannst du mir ’ne’ Nachricht schicken?"),
      particleItem("Wir treffen uns am Nachmittag vor der Bibliothek.", "am", "Wie schreibt man die Verschmelzung aus „an + dem“?", "Die gewöhnliche Verschmelzung „am“ steht ohne Apostroph.", "Wir treffen uns a’m Nachmittag vor der Bibliothek.", "Wir treffen uns an’m Nachmittag vor der Bibliothek.", "Wir treffen uns am’ Nachmittag vor der Bibliothek."),
      particleItem("Das Geschenk liegt im Schrank.", "im", "Welche Form aus „in + dem“ ist richtig?", "Die Verschmelzung „im“ braucht keinen Apostroph.", "Das Geschenk liegt i’m Schrank.", "Das Geschenk liegt in’m Schrank.", "Das Geschenk liegt im’ Schrank."),
      particleItem("Stell bitte die Schuhe ins Regal.", "ins", "Wie schreibt man „in + das“ als Verschmelzung?", "„Ins“ ist eine normale Verschmelzung von Präposition und Artikel und wird ohne Apostroph geschrieben.", "Stell bitte die Schuhe in’s Regal.", "Stell bitte die Schuhe i’ns Regal.", "Stell bitte die Schuhe ins’ Regal."),
      particleItem("Morgen gehen wir ans Meer.", "ans", "Welche Verschmelzung entsteht aus „an + das“?", "„Ans“ wird ohne Apostroph geschrieben.", "Morgen gehen wir an’s Meer.", "Morgen gehen wir a’ns Meer.", "Morgen gehen wir ans’ Meer."),
      particleItem("Der Brief kam vom Sekretariat.", "vom", "Wie lautet die Verschmelzung von „von + dem“?", "„Vom“ ist eine normale Verschmelzung ohne Apostroph.", "Der Brief kam vo’m Sekretariat.", "Der Brief kam von’m Sekretariat.", "Der Brief kam vom’ Sekretariat.")
    ],
    [
      particleItem("Max’ Fahrrad steht vor dem Haus.", "Max’", "Wie lautet der Genitiv von „Max“ vor „Fahrrad“?", "Bei einem Namen auf x markiert der Apostroph den Genitiv: „Max’ Fahrrad“.", "Max's Fahrrad steht vor dem Haus.", "Maxes Fahrrad steht vor dem Haus.", "Max Fahrrad’ steht vor dem Haus."),
      particleItem("Alex’ Heft liegt auf dem Tisch.", "Alex’", "Welche Genitivform passt zum Namen „Alex“?", "Bei Namen auf x wird der Genitiv mit Apostroph ohne zusätzliches s geschrieben.", "Alex's Heft liegt auf dem Tisch.", "Alexes Heft liegt auf dem Tisch.", "Alex Heft’ liegt auf dem Tisch."),
      particleItem("Lukas’ Zimmer ist frisch gestrichen.", "Lukas’", "Wie markierst du den Genitiv bei „Lukas“?", "Bei Namen auf s steht der Genitiv-Apostroph: „Lukas’ Zimmer“.", "Lukas's Zimmer ist frisch gestrichen.", "Lukases Zimmer ist frisch gestrichen.", "Lukas Zimmer’ ist frisch gestrichen."),
      particleItem("Klaus’ Idee gefiel der ganzen Gruppe.", "Klaus’", "Welche Form zeigt den Genitiv von „Klaus“?", "Nach dem s-Laut am Namen steht im Genitiv ein Apostroph ohne zusätzliches s.", "Klaus's Idee gefiel der ganzen Gruppe.", "Klauses Idee gefiel der ganzen Gruppe.", "Klaus Idee’ gefiel der ganzen Gruppe."),
      particleItem("Franz’ Rucksack ist schwer.", "Franz’", "Wie wird der Genitiv bei „Franz“ gebildet?", "Bei Namen auf z steht der Genitiv-Apostroph direkt nach dem Namen.", "Franz's Rucksack ist schwer.", "Franzes Rucksack ist schwer.", "Franz Rucksack’ ist schwer."),
      particleItem("Das ist Daniels Buch.", "Daniels", "Braucht der Genitiv von „Daniel“ einen Apostroph?", "Nein. Bei gewöhnlichen Namen ohne s-Laut steht der Genitiv ohne Apostroph: „Daniels Buch“.", "Das ist Daniel’s Buch.", "Das ist Daniel’ Buch.", "Das ist Daniels’ Buch."),
      particleItem("Marias Tasche steht neben der Tür.", "Marias", "Welche Schreibweise ist für den Genitiv von „Maria“ richtig?", "Bei einem Namen auf Vokal steht kein Apostroph: „Marias Tasche“.", "Maria’s Tasche steht neben der Tür.", "Maria’ Tasche steht neben der Tür.", "Marias’ Tasche steht neben der Tür."),
      particleItem("Im Fundbüro liegen mehrere Handys.", "Handys", "Wie schreibt man den Plural von „Handy“?", "Der Plural wird ohne Apostroph geschrieben: „Handys“.", "Im Fundbüro liegen mehrere Handy’s.", "Im Fundbüro liegen mehrere Handys’.", "Im Fundbüro liegen mehrere Handys’s."),
      particleItem("Die Fotos hängen im Flur.", "Fotos", "Welche Schreibweise ist für den Plural von „Foto“ korrekt?", "Ein Apostroph steht nicht vor dem Plural-s: „Fotos“.", "Die Foto’s hängen im Flur.", "Die Fotos’ hängen im Flur.", "Die Fotos’s hängen im Flur."),
      particleItem("Strauß’ Gedicht wurde in der Stunde vorgelesen.", "Strauß’", "Wie wird der Genitiv bei einem Namen auf ß markiert?", "Bei Namen auf ß steht im Genitiv ein Apostroph: „Strauß’ Gedicht“.", "Strauß's Gedicht wurde in der Stunde vorgelesen.", "Straußes Gedicht wurde in der Stunde vorgelesen.", "Strauß Gedicht’ wurde in der Stunde vorgelesen.")
    ],
    [
      particleItem("Am Eingang steht Max’ Fahrrad neben Marias Tasche.", "Max’", "Welche Genitivform passt in den Satz: „Am Eingang steht ___ Fahrrad“?", "„Max“ endet auf x; sein Genitiv wird mit Apostroph geschrieben: „Max’ Fahrrad“.", "Am Eingang steht Max's Fahrrad neben Marias Tasche.", "Am Eingang steht Maxes Fahrrad neben Marias Tasche.", "Am Eingang steht Max Fahrrad’ neben Marias Tasche."),
      particleItem("Gibt’s im Laden auch neue Fotos?", "Gibt’s", "Welche Satzanfangsform zeigt die Auslassung und wird großgeschrieben?", "Der Apostroph markiert die Kurzform „gibt es“; am Satzanfang steht „Gibt’s“ groß.", "Gibts im Laden auch neue Fotos?", "Gibt’es im Laden auch neue Fotos?", "Gibt's im Laden auch neue Foto’s?"),
      particleItem("Die Klasse fährt morgen zum Museum und geht später ins Café.", "zum", "Welche Verschmelzung aus „zu + dem“ steht korrekt im Satz?", "„Zum“ ist eine reguläre Verschmelzung; ein Apostroph wäre falsch.", "Die Klasse fährt morgen zu’m Museum und geht später ins Café.", "Die Klasse fährt morgen zum’ Museum und geht später ins Café.", "Die Klasse fährt morgen zu dem’ Museum und geht später ins Café."),
      particleItem("Klaus’ Idee rettete die Fotos vor dem Regen.", "Klaus’", "Welche Schreibung verbindet den Genitiv auf s mit dem folgenden Nomen?", "Der Apostroph steht nach dem Namen auf s; der Plural „Fotos“ bleibt apostrophfrei.", "Klaus's Idee rettete die Foto’s vor dem Regen.", "Klauses Idee rettete die Fotos’ vor dem Regen.", "Klaus Idee’ rettete die Fotos vor dem Regen."),
      particleItem("Wir fahren zur Schule und gehen danach ins Museum.", "zur", "Wie schreibt man die Verschmelzung aus „zu + der“?", "„Zur“ ist eine normale Verschmelzung und wird ohne Apostroph geschrieben.", "Wir fahren zu’r Schule und gehen danach ins Museum.", "Wir fahren zur’ Schule und gehen danach ins Museum.", "Wir fahren zu der’ Schule und gehen danach ins Museum."),
      particleItem("Im Klassenraum stehen Peters Bücher neben Alex’ Heft.", "Alex’", "Welcher Name erhält hier im Genitiv einen Apostroph?", "„Alex“ endet auf x; „Peters“ dagegen wird ohne Apostroph geschrieben.", "Im Klassenraum stehen Peter’s Bücher neben Alex’s Heft.", "Im Klassenraum stehen Peters’ Bücher neben Alex’ Heft.", "Im Klassenraum stehen Peters Bücher neben Alex Heft’."),
      particleItem("Wie’s weitergeht, erfahren wir morgen.", "Wie’s", "Welche Schreibung der Kurzform steht am Satzanfang richtig?", "Der Apostroph markiert die Auslassung in „wie es“; am Satzanfang wird großgeschrieben.", "Wies weitergeht, erfahren wir morgen.", "Wiees weitergeht, erfahren wir morgen.", "Wie’s’ weitergeht, erfahren wir morgen."),
      particleItem("Wir sehen uns beim Training und danach am Eingang.", "beim", "Wie wird die Verschmelzung aus „bei + dem“ geschrieben?", "„Beim“ wird ohne Apostroph geschrieben.", "Wir sehen uns bei’m Training und danach am Eingang.", "Wir sehen uns beim’ Training und danach am Eingang.", "Wir sehen uns bei dem’ Training und danach am Eingang."),
      particleItem("Die Handys von Lukas’ Freunden liegen neben dem Fotoalbum.", "Handys", "Welche Schreibweise ist für den Plural im Satz korrekt?", "Der Plural „Handys“ bekommt keinen Apostroph; beim Namen „Lukas“ zeigt er den Genitiv.", "Die Handy’s von Lukas’ Freunden liegen neben dem Fotoalbum.", "Die Handys’ von Lukas’ Freunden liegen neben dem Fotoalbum.", "Die Handys von Lukas’s Freunden liegen neben dem Fotoalbum."),
      particleItem("Hab’ keine Sorge: Daniels Tasche liegt im Bus.", "Hab’", "Welche Form zeigt die verkürzte Aussprache von „habe“ am Satzanfang?", "Der Apostroph markiert das ausgelassene e in „hab’“; der Name „Daniels“ bleibt apostrophfrei.", "Hab keine Sorge: Daniel’s Tasche liegt im Bus.", "Habe’ keine Sorge: Daniels Tasche liegt im Bus.", "Hab’ keine Sorge: Daniels’ Tasche liegt im Bus.")
    ]
  ];

  // --------------------------------------------------------------------------
  // MODUL 1: Getrennt- und Zusammenschreibung (k7-m01-s1, s2, s3)
  // --------------------------------------------------------------------------
  const M01_S1_ITEMS = [
    ["schwimmen gehen", "schwimmengehen", "Schwimmen gehen", "Zwei Infinitive in wörtlicher Bedeutung schreibt man getrennt.", "Am Wochenende wollen wir im Freibad ___."],
    ["laufen lernen", "laufenlernen", "Laufen lernen", "Zwei wörtliche Infinitive gehen getrennte Wege.", "Kleine Kinder müssen erst langsam ___."],
    ["spazieren fahren", "spazierenfahren", "Spazieren fahren", "Verbindungen mit „spazieren“ schreibt man immer getrennt.", "Am Sonntag möchte Opa durch den Park ___."],
    ["lesen üben", "lesenüben", "Lesen üben", "Zwei Infinitive bleiben getrennt.", "In der Grundschule muss man täglich laut ___."],
    ["schlafen gehen", "schlafengehen", "Schlafen gehen", "Zwei wörtliche Verben schreibt man getrennt.", "Vor einer Klassenarbeit sollte man früh ___."],
    ["einkaufen gehen", "einkaufengehen", "Einkaufen gehen", "Zwei Infinitive werden getrennt geschrieben.", "Nach dem Training müssen wir noch kurz ___."],
    ["tanzen lernen", "tanzenlernen", "Tanzen lernen", "Wörtliche Tätigkeit aus zwei Verben → getrennt.", "Für den Abschlussball wollen viele Schüler ___."],
    ["rechnen üben", "rechnenüben", "Rechnen üben", "Zwei Infinitive schreibt man getrennt.", "Vor der Mathearbeit sollten wir noch Brüche ___."],
    ["tauchen lernen", "tauchenlernen", "Tauchen lernen", "Zwei Verben im Infinitiv → getrennt.", "Im Sommerurlaub möchte Daniel im Meer ___."],
    ["singen üben", "singenüben", "Singen üben", "Zwei Infinitive bleiben getrennt.", "Der Schulchor muss das neue Lied noch intensiv ___."],
    ["kochen lernen", "kochenlernen", "Kochen lernen", "Wörtliche Bedeutung aus zwei Verben → getrennt.", "In der Projektwoche können wir selbst ___."],
    ["wandern gehen", "wanderngehen", "Wandern gehen", "Zwei Infinitive schreibt man getrennt.", "Bei gutem Wetter wollen wir in den Alpen ___."],
    ["baden gehen", "badengehen", "Baden gehen", "Zwei wörtliche Tätigkeiten → getrennt.", "Im Hochsommer darf man im Baggersee ___."],
    ["schreiben üben", "schreibenüben", "Schreiben üben", "Zwei Infinitive schreibt man getrennt.", "Im Deutschunterricht müssen wir Aufsätze ___."],
    ["zeichnen lernen", "zeichnenlernen", "Zeichnen lernen", "Zwei Verben im Infinitiv → getrennt.", "Im Kunstunterricht will Mia realistisch ___."],
    ["sprechen üben", "sprechenüben", "Sprechen üben", "Zwei Infinitive schreibt man getrennt.", "Vor dem Referat sollte man das freie ___."],
    ["warten lassen", "wartenlassen", "Warten lassen", "Verbindungen mit „lassen“ schreibt man getrennt.", "Man sollte seine Freunde nicht zu lange ___."],
    ["fallen lassen", "fallenlassen", "Fallen lassen", "Wörtlich (etwas aus der Hand fallen lassen) → getrennt.", "Pass auf, dass du das Glas nicht ___!"],
    ["liegen lassen", "liegenlassen", "Liegen lassen", "Wörtliche Bedeutung (an einem Ort lassen) → getrennt.", "Du darfst dein Heft nicht auf dem Pult ___."],
    ["stehen bleiben", "stehenbleiben", "Stehen bleiben", "Verbindungen mit „bleiben“ in wörtlicher Bedeutung → getrennt.", "An der roten Ampel müssen alle Radfahrer ___."],
    ["hängen bleiben", "hängenbleiben", "Hängen bleiben", "Wörtliche Bedeutung → getrennt.", "Mit dem Ärmel kann man leicht am Zaun ___."],
    ["kleben bleiben", "klebenbleiben", "Kleben bleiben", "Wörtliche Bedeutung → getrennt.", "Der Sticker soll fest auf dem Umschlag ___."],
    ["stecken bleiben", "steckenbleiben", "Stecken bleiben", "Wörtliche Bedeutung → getrennt.", "Im tiefen Schlamm kann das Fahrrad leicht ___."],
    ["wohnen bleiben", "wohnenbleiben", "Wohnen bleiben", "Zwei Verben in wörtlicher Bedeutung → getrennt.", "Nach dem Umzug durfte die Oma dort ___."],
    ["sitzen bleiben", "sitzenbleiben", "Sitzen bleiben", "Wörtlich (auf dem Stuhl bleiben) → getrennt.", "Während der Fahrt müssen alle Fahrgäste ___."],
    ["sitzenbleiben", "sitzen bleiben", "Sitzenbleiben", "Übertragene Bedeutung (nicht versetzt werden) → zusammen.", "Wer nur Fünfen schreibt, kann am Ende ___."],
    ["ruhen lassen", "ruhenlassen", "Ruhen lassen", "Verbindungen mit „lassen“ schreibt man getrennt.", "Nach dem Sport sollte man die Muskeln ___."],
    ["laufen lassen", "laufenlassen", "Laufen lassen", "Verbindungen mit „lassen“ schreibt man getrennt.", "Den gefangenen Käfer wollen wir wieder ___."],
    ["kommen lassen", "kommenlassen", "Kommen lassen", "Verbindungen mit „lassen“ schreibt man getrennt.", "Bei einem Rohrbruch muss man den Klempner ___."],
    ["fahren lernen", "fahrenlernen", "Fahren lernen", "Zwei wörtliche Infinitive schreibt man getrennt.", "Mit siebzehn darf man endlich Auto ___."]
  ];

  const M01_S1_TEMPLATES = [
    (it) => ({ type: "mc", topic: "Verb + Verb", prompt: `Ergänze richtig: „${it[4]}“`, options: [it[0], it[1], it[2], it[0].replace(" ", "-")], correct: 0, rule: it[3] }),
    (it) => ({ type: "gap", topic: "Verb + Verb", prompt: `Schreibe korrekt (${it[0]} / ${it[1]}): „${it[4]}“`, answer: it[0], rule: it[3] }),
    (it) => ({ type: "mc", topic: "Verb + Verb", prompt: `Welche Schreibweise entspricht der amtlichen Rechtschreibung?`, options: [it[0], it[1], it[2], it[1].toUpperCase()], correct: 0, rule: it[3] }),
    (it) => ({ type: "mc", topic: "Verb + Verb", prompt: `Im Heft steht: „${it[4].replace("___", it[1])}“ – Wie lautet die richtige Form?`, options: [it[0], it[1], it[2], "bleibt unverändert"], correct: 0, rule: it[3] }),
    (it) => ({ type: "gap", topic: "Verb + Verb", prompt: `Verb + Verb: Setze die korrekte Infinitivverbindung ein: „${it[4]}“`, answer: it[0], rule: it[3] }),
    (it) => ({ type: "mc", topic: "Verb + Verb", prompt: `Entscheide: Getrennt oder zusammen? (${it[0]} vs. ${it[1]})`, options: [it[0], it[1], it[2], "Beides ist falsch"], correct: 0, rule: it[3] }),
    (it) => ({ type: "mc", topic: "Verb + Verb", prompt: `Korrigiere den Diktatfehler: „Man muss rechtzeitig ${it[1]}.“`, options: [it[0], it[1], it[2], it[0] + "n"], correct: 0, rule: it[3] }),
    (it) => ({ type: "gap", topic: "Verb + Verb", prompt: `Fülle die Lücke fehlerfrei aus: „Wir sollten heute noch ${it[0].split(" ")[0]} ___ (${it[0]} / ${it[1]}).“`, answer: it[0].split(" ")[1] || it[0], altAnswers: [it[0]], rule: it[3] }),
    (it) => ({ type: "mc", topic: "Verb + Verb", prompt: `Welche Variante gehört in einen fehlerfreien Aufsatz?`, options: [`… ${it[0]}.`, `… ${it[1]}.`, `… ${it[2]}.`, `… ${it[0].replace(" ", "_")}.`], correct: 0, rule: it[3] }),
    (it) => ({ type: "gap", topic: "Verb + Verb", prompt: `Abschlusstest Verb + Verb: Ergänze „${it[4]}“`, answer: it[0], rule: it[3] })
  ];

  const M01_S2_ITEMS = [
    ["frei sprechen", "freisprechen", "Freisprechen", "Wörtliche Bedeutung (ohne Zettel sprechen) → getrennt.", "Im Referat konnte Daniel völlig ___."],
    ["freisprechen", "frei sprechen", "Freisprechen", "Neue Gesamtbedeutung (für unschuldig erklären) → zusammen.", "Das Gericht musste den Angeklagten ___."],
    ["krankschreiben", "krank schreiben", "Krankschreiben", "Neue Gesamtbedeutung (Arbeitsunfähigkeit bescheinigen) → zusammen.", "Der Arzt musste Lena für drei Tage ___."],
    ["schwarzfahren", "schwarz fahren", "Schwarzfahren", "Übertragene Bedeutung (ohne Fahrschein fahren) → zusammen.", "Im Bus sollte man niemals ___."],
    ["fernsehen", "fern sehen", "Fernsehen", "Neue Gesamtbedeutung (TV schauen) → zusammen.", "Abends darf Tim nur eine halbe Stunde ___."],
    ["richtigstellen", "richtig stellen", "Richtigstellen", "Übertragene Bedeutung (einen Irrtum aufklären) → zusammen.", "Die Zeitung musste die falsche Meldung ___."],
    ["bloßstellen", "bloß stellen", "Bloßstellen", "Übertragene Bedeutung (jemanden blamieren) → zusammen.", "Niemand sollte Mitschüler vor der Klasse ___."],
    ["feststellen", "fest stellen", "Feststellen", "Übertragene Bedeutung (bemerken/ermitteln) → zusammen.", "Die Polizei konnte die Ursache schnell ___."],
    ["freihalten", "frei halten", "Freihalten", "Übertragene Bedeutung (einen Platz reservieren) → zusammen.", "Kannst du mir bitte den Platz neben dir ___?"],
    ["kleinschreiben", "klein schreiben", "Kleinschreiben", "Fachbegriff der Rechtschreibung → zusammen.", "Adjektive muss man meistens ___."],
    ["großschreiben", "groß schreiben", "Großschreiben", "Fachbegriff der Rechtschreibung → zusammen.", "Alle Nomen und Satzanfänge muss man ___."],
    ["gutschreiben", "gut schreiben", "Gutschreiben", "Übertragene Bedeutung (auf ein Konto buchen) → zusammen.", "Die Bank wird den Betrag morgen ___."],
    ["saubermachen", "sauber machen", "Saubermachen", "Verbindungen mit „machen“ + Adjektiv werden häufig zusammengeschrieben.", "Nach dem Basteln müssen wir den Tisch ___."],
    ["warmhalten", "warm halten", "Warmhalten", "Übertragene/feste Verbindung → zusammen.", "Die Suppe lässt sich auf dem Herd gut ___."],
    ["laut lesen", "lautlesen", "Lautlesen", "Wörtliche, steigerbare Eigenschaft (sehr laut) → getrennt.", "Im Unterricht sollen wir den Text ___."],
    ["schnell laufen", "schnelllaufen", "Schnelllaufen", "Wörtliche Eigenschaft (sehr schnell) → getrennt.", "Beim Sprintwettbewerb muss man besonders ___."],
    ["leise sprechen", "leisesprechen", "Leisesprechen", "Wörtliche, steigerbare Eigenschaft → getrennt.", "In der Bibliothek muss jeder ___."],
    ["deutlich schreiben", "deutlichschreiben", "Deutlichschreiben", "Wörtliche Eigenschaft → getrennt.", "In Klassenarbeiten soll man möglichst ___."],
    ["sauber arbeiten", "sauberarbeiten", "Sauberarbeiten", "Wörtliche Eigenschaft → getrennt.", "Im Werkunterricht muss man sehr ___."],
    ["tief tauchen", "tieftauchen", "Tieftauchen", "Wörtliche, steigerbare Eigenschaft → getrennt.", "Ohne Druckausgleich kann man nicht ___."],
    ["hoch springen", "hochspringen", "Hochspringen", "Wörtliche Eigenschaft → getrennt.", "Beim Basketball muss man zum Korb ___."],
    ["klar denken", "klardenken", "Klardenken", "Wörtliche Eigenschaft → getrennt.", "Bei viel Lärm kann man kaum ___."],
    ["ruhig bleiben", "ruhigbleiben", "Ruhigbleiben", "Wörtliche Eigenschaft → getrennt.", "Auch bei schweren Aufgaben sollte man ___."],
    ["wach bleiben", "wachbleiben", "Wachbleiben", "Wörtliche Eigenschaft → getrennt.", "Bis Mitternacht konnte der kleine Bruder nicht ___."],
    ["gesund bleiben", "gesundbleiben", "Gesundbleiben", "Wörtliche Eigenschaft → getrennt.", "Mit viel Bewegung kann man lange ___."],
    ["kaltstellen", "kalt stellen", "Kaltstellen", "Feste Verbindung (Getränke kühlen / entmachten) → zusammen.", "Für die Feier müssen wir die Limo noch ___."],
    ["schönreden", "schön reden", "Schönreden", "Übertragene Bedeutung (beschönigen) → zusammen.", "Eine schlechte Note kann man nicht ___."],
    ["wachrütteln", "wach rütteln", "Wachrütteln", "Übertragene Bedeutung (aufrütteln) → zusammen.", "Der Film sollte die Zuschauer wirklich ___."],
    ["sichergehen", "sicher gehen", "Sichergehen", "Übertragene Bedeutung (sich vergewissern) → zusammen.", "Um ganz ___, prüfte Mia die Rechnung zweimal."],
    ["leichtfallen", "leicht fallen", "Leichtfallen", "Übertragene Bedeutung (mühelos gelingen) → zusammen.", "Gute Vorbereitung lässt die Prüfung ___."]
  ];

  const M01_S2_TEMPLATES = [
    (it) => ({ type: "mc", topic: "Adjektiv + Verb", prompt: `Ergänze richtig: „${it[4]}“`, options: [it[0], it[1], it[2], it[0].replace(" ", "-")], correct: 0, rule: it[3] }),
    (it) => ({ type: "gap", topic: "Adjektiv + Verb", prompt: `Schreibe korrekt (${it[0]} / ${it[1]}): „${it[4]}“`, answer: it[0], rule: it[3] }),
    (it) => ({ type: "mc", topic: "Adjektiv + Verb", prompt: `Welche Schreibweise ist hier richtig? (${it[0]} vs. ${it[1]})`, options: [it[0], it[1], it[2], it[1].toUpperCase()], correct: 0, rule: it[3] }),
    (it) => ({ type: "mc", topic: "Adjektiv + Verb", prompt: `Prüfe den Satz: „${it[4].replace("___", it[1])}“ – Korrektur:`, options: [it[0], it[1], it[2], "Kein Fehler"], correct: 0, rule: it[3] }),
    (it) => ({ type: "gap", topic: "Adjektiv + Verb", prompt: `Adjektiv + Verb: Setze die richtige Form ein: „${it[4]}“`, answer: it[0], rule: it[3] }),
    (it) => ({ type: "mc", topic: "Adjektiv + Verb", prompt: `Wörtlich getrennt oder neue Bedeutung zusammen? Wähle richtig:`, options: [it[0], it[1], it[2], it[0] + "n"], correct: 0, rule: it[3] }),
    (it) => ({ type: "mc", topic: "Adjektiv + Verb", prompt: `Im Diktat steht „${it[1]}“. Wie lautet die korrekte Schreibung?`, options: [it[0], it[1], it[2], it[0].toUpperCase()], correct: 0, rule: it[3] }),
    (it) => ({ type: "gap", topic: "Adjektiv + Verb", prompt: `Ergänze fehlerfrei: „${it[4]}“`, answer: it[0], rule: it[3] }),
    (it) => ({ type: "mc", topic: "Adjektiv + Verb", prompt: `Welche Form gehört in einen Aufsatz der 7. Klasse?`, options: [`… ${it[0]}.`, `… ${it[1]}.`, `… ${it[2]}.`, `… ${it[0].replace(" ", "_")}.`], correct: 0, rule: it[3] }),
    (it) => ({ type: "gap", topic: "Adjektiv + Verb", prompt: `Meisterprobe Adjektiv + Verb: „${it[4]}“`, answer: it[0], rule: it[3] })
  ];

  const M01_S3_ITEMS = [
    ["teilnehmen", "Teil nehmen", "teil nehmen", "„teilnehmen“ hat ein verblasstes Substantiv → klein & zusammen.", "Wir wollen alle am Fußballturnier ___."],
    ["stattfinden", "Statt finden", "statt finden", "„stattfinden“ hat ein verblasstes Nomen → zusammen.", "Das Schulfest wird am Freitag in der Aula ___."],
    ["achtgeben", "Acht geben", "acht geben", "Verblasstes Substantiv „achtgeben“ → zusammen.", "Beim Überqueren der Straße muss man gut ___."],
    ["preisgeben", "Preis geben", "preis geben", "Übertragene Bedeutung (verraten) → zusammen.", "Ein guter Freund wird kein Geheimnis ___."],
    ["standhalten", "Stand halten", "stand halten", "Verblasstes Substantiv → klein & zusammen.", "Die alte Brücke muss dem Sturm ___."],
    ["kopfstehen", "Kopf stehen", "kopf stehen", "Verblasstes Substantiv (völlig durcheinander sein) → zusammen.", "Vor der großen Feier wird das ganze Haus ___."],
    ["staubsaugen", "Staub saugen", "staub saugen", "Untrennbares zusammengesetztes Verb → klein & zusammen.", "Am Samstag muss Daniel sein Zimmer ___."],
    ["radfahren", "Rad fahren", "rad fahren", "Als Infinitiv wird „radfahren“ zusammengeschrieben.", "Im Sommer wollen wir an der Donau entlang ___."],
    ["Eis laufen", "eislaufen", "eis laufen", "„Eis“ bleibt ein eigenständiges Nomen → getrennt und groß.", "Im Winter gehen viele Kinder auf dem See ___."],
    ["Auto fahren", "autofahren", "auto fahren", "„Auto“ ist ein eigenständiges Nomen (ein schnelles Auto) → getrennt & groß.", "Mit 18 Jahren darf man allein ___."],
    ["Klavier spielen", "klavierspielen", "klavier spielen", "Instrumente sind eigenständige Nomen → getrennt und groß.", "Meine Schwester lernt seit drei Jahren ___."],
    ["Fußball spielen", "fußballspielen", "fußball spielen", "Sportarten wie Fußball sind eigenständige Nomen → getrennt & groß.", "In der Pause wollen wir auf dem Hof ___."],
    ["Hausaufgaben machen", "hausaufgabenmachen", "hausaufgaben machen", "„Hausaufgaben“ ist ein eigenständiges Nomen → getrennt & groß.", "Nach dem Mittagessen muss ich erst ___."],
    ["Recht haben", "rechthaben", "recht haben", "Nomen „Recht“ bleibt eigenständig → getrennt und groß.", "In dieser Diskussion wirst du wohl ___."],
    ["Angst haben", "angsthaben", "angst haben", "Nomen „Angst“ (große Angst haben) → getrennt und groß.", "Vor einer gut vorbereiteten Arbeit muss niemand ___."],
    ["Hilfe leisten", "hilfeleisten", "hilfe leisten", "Nomen „Hilfe“ (schnelle Hilfe leisten) → getrennt und groß.", "Bei einem Unfall muss jeder sofort ___."],
    ["Sport treiben", "sporttreiben", "sport treiben", "Nomen „Sport“ (viel Sport treiben) → getrennt und groß.", "Dreimal pro Woche möchte Daniel ___."],
    ["maßhalten", "Maß halten", "maß halten", "Verblasstes Substantiv → klein & zusammen.", "Beim Naschen von Süßigkeiten sollte man ___."],
    ["Schritt halten", "schritthalten", "schritt halten", "Eigenständiges Nomen „Schritt“ → getrennt und groß.", "Beim Joggen konnte ich mit dem Trainer ___."],
    ["Platz nehmen", "platznehmen", "platz nehmen", "Eigenständiges Nomen „Platz“ → getrennt und groß.", "Bitte dürfen die Gäste in der ersten Reihe ___."],
    ["Rücksicht nehmen", "rücksichtnehmen", "rücksicht nehmen", "Eigenständiges Nomen „Rücksicht“ → getrennt und groß.", "Auf jüngere Schüler muss man immer ___."],
    ["Schuld tragen", "schuldtragen", "schuld tragen", "Eigenständiges Nomen „Schuld“ → getrennt und groß.", "Niemand wollte an dem Missgeschick ___."],
    ["Ruhe bewahren", "ruhebawahren", "ruhe bewahren", "Eigenständiges Nomen „Ruhe“ → getrennt und groß.", "Auch in schwierigen Situationen sollte man ___."],
    ["nottun", "Not tun", "not tun", "Verblasstes Substantiv → klein & zusammen.", "Nach dem langen Lauf wird eine Pause ___."],
    ["leidtun", "Leid tun", "leid tun", "Verblasstes Substantiv → klein & zusammen.", "Der verletzte Hund kann einem wirklich ___."],
    ["haltmachen", "Halt machen", "halt machen", "Verblasstes Substantiv → klein & zusammen.", "Der Bus wird erst am Bahnhof wieder ___."],
    ["brustschwimmen", "Brust schwimmen", "brust schwimmen", "Schwimmstil als untrennbares Verb → zusammen.", "Im Sportunterricht müssen wir 200 Meter ___."],
    ["handhaben", "Hand haben", "hand haben", "Untrennbares Verb → klein & zusammen.", "Das neue Mikroskop lässt sich leicht ___."],
    ["Schlange stehen", "schlangestehen", "schlange stehen", "Eigenständiges Nomen „Schlange“ → getrennt und groß.", "Vor der Eisdiele muss man im Sommer oft ___."],
    ["Pause machen", "pausemachen", "pause machen", "Eigenständiges Nomen „Pause“ → getrennt und groß.", "Nach 45 Minuten Lernen darf man kurz ___."]
  ];

  const M01_S3_TEMPLATES = [
    (it) => ({ type: "mc", topic: "Substantiv + Verb", prompt: `Ergänze richtig: „${it[4]}“`, options: [it[0], it[1], it[2], it[0].toUpperCase()], correct: 0, rule: it[3] }),
    (it) => ({ type: "gap", topic: "Substantiv + Verb", prompt: `Schreibe korrekt (${it[0]} / ${it[1]}): „${it[4]}“`, answer: it[0], rule: it[3] }),
    (it) => ({ type: "mc", topic: "Substantiv + Verb", prompt: `Artikelprobe: Welche Schreibweise stimmt?`, options: [it[0], it[1], it[2], it[0].replace(" ", "-")], correct: 0, rule: it[3] }),
    (it) => ({ type: "mc", topic: "Substantiv + Verb", prompt: `Finde die richtige Lösung für: „${it[4]}“`, options: [it[0], it[1], it[2], "Beides falsch"], correct: 0, rule: it[3] }),
    (it) => ({ type: "gap", topic: "Substantiv + Verb", prompt: `Substantiv + Verb: Setze die richtige Form ein: „${it[4]}“`, answer: it[0], rule: it[3] }),
    (it) => ({ type: "mc", topic: "Substantiv + Verb", prompt: `Verblasstes oder eigenständiges Nomen? Wähle korrekt:`, options: [it[0], it[1], it[2], it[2].toUpperCase()], correct: 0, rule: it[3] }),
    (it) => ({ type: "mc", topic: "Substantiv + Verb", prompt: `Korrigiere den Fehler: „${it[4].replace("___", it[1])}“`, options: [it[0], it[1], it[2], "Kein Fehler"], correct: 0, rule: it[3] }),
    (it) => ({ type: "gap", topic: "Substantiv + Verb", prompt: `Ergänze fehlerfrei: „${it[4]}“`, answer: it[0], rule: it[3] }),
    (it) => ({ type: "mc", topic: "Substantiv + Verb", prompt: `Welche Variante ist amtlich korrekt?`, options: [`… ${it[0]}.`, `… ${it[1]}.`, `… ${it[2]}.`, `… ${it[0].replace(" ", "_")}.`], correct: 0, rule: it[3] }),
    (it) => ({ type: "gap", topic: "Substantiv + Verb", prompt: `Prüfungsfrage Substantiv + Verb: „${it[4]}“`, answer: it[0], rule: it[3] })
  ];

  // --------------------------------------------------------------------------
  // MODUL 2: Groß- und Kleinschreibung (k7-m02-s1, s2, s3)
  // --------------------------------------------------------------------------
  const M02_S1_ITEMS = [
    ["Lesen", "lesen", "beim", "Beim ___ spannender Bücher vergisst Mia die Zeit."],
    ["Schwimmen", "schwimmen", "zum", "Wir fahren heute Nachmittag zum ___ an den See."],
    ["Lachen", "lachen", "das", "Das laute ___ der Kinder hallte durch den ganzen Flur."],
    ["Lernen", "lernen", "durch", "Durch regelmäßiges ___ verbessert man seine Noten."],
    ["Schreiben", "schreiben", "beim", "Beim ___ eines Aufsatzes hilft eine gute Gliederung."],
    ["Rechnen", "rechnen", "im", "Im ___ ist Daniel besonders schnell und sicher."],
    ["Rennen", "rennen", "vom", "Vom schnellen ___ war der Sportler ganz außer Atem."],
    ["Singen", "singen", "das", "Das gemeinsame ___ macht im Musikunterricht viel Spaß."],
    ["Tanzen", "tanzen", "beim", "Beim ___ muss man genau auf den Rhythmus achten."],
    ["Malen", "malen", "zum", "Zum ___ braucht man Pinsel, Wasser und Deckfarben."],
    ["Zeichnen", "zeichnen", "das", "Das genaue ___ von Perspektiven üben wir in Kunst."],
    ["Kochen", "kochen", "beim", "Beim ___ sollte man den Topf nie unbeaufsichtigt lassen."],
    ["Backen", "backen", "zum", "Zum ___ eines Kuchens wiegt man erst das Mehl ab."],
    ["Wandern", "wandern", "beim", "Beim ___ in den Bergen braucht man feste Schuhe."],
    ["Klettern", "klettern", "das", "Das ___ in der Halle stärkt die gesamte Muskulatur."],
    ["Tauchen", "tauchen", "beim", "Beim ___ unter Wasser trägt man eine Taucherbrille."],
    ["Joggen", "joggen", "vom", "Vom täglichen ___ bekommt man viel Ausdauer."],
    ["Grübeln", "grübeln", "ins", "Die schwere Knobelaufgabe brachte alle ins ___."],
    ["Staunen", "staunen", "zum", "Der Zaubertrick brachte das Publikum zum ___."],
    ["Flüstern", "flüstern", "das", "Das leise ___ in der letzten Reihe störte den Unterricht."],
    ["Schweigen", "schweigen", "sein", "Sein plötzliches ___ überraschte die ganze Gruppe."],
    ["Warten", "warten", "das", "Das lange ___ am Bahnhof wurde schließlich belohnt."],
    ["Suchen", "suchen", "beim", "Beim ___ nach dem Schlüssel fanden wir das alte Foto."],
    ["Helfen", "helfen", "zum", "Zum ___ sind gute Freunde immer sofort bereit."],
    ["Teilen", "teilen", "das", "Das gerechte ___ der Aufgaben spart viel Zeit."],
    ["Fragen", "fragen", "durch", "Durch höfliches ___ erfährt man oft mehr Details."],
    ["Turnen", "turnen", "beim", "Beim ___ am Reck hilft der Lehrer zur Sicherheit."],
    ["Üben", "üben", "ohne", "Ohne fleißiges ___ gelingt kein Musikstück."],
    ["Fahren", "fahren", "beim", "Beim ___ auf nasser Straße muss man bremsen."],
    ["Spielen", "spielen", "fürs", "Fürs ___ im Garten bleibt nach den Hausaufgaben Zeit."]
  ];

  const M02_S1_TEMPLATES = [
    (it) => ({ type: "mc", topic: "Nominalisierte Verben", prompt: `Ergänze richtig: „${it[3]}“`, options: [it[0], it[1], it[1] + "d", "ge" + it[1]], correct: 0, rule: `Signalwort „${it[2]}“ nominalisiert das Verb → Großschreibung (${it[0]}).` }),
    (it) => ({ type: "gap", topic: "Nominalisierte Verben", prompt: `Nominalisiere korrekt (${it[0]} / ${it[1]}): „${it[3]}“`, answer: it[0], rule: `Nach „${it[2]}“ schreibt man das Verb groß: ${it[0]}.` }),
    (it) => ({ type: "mc", topic: "Nominalisierte Verben", prompt: `Groß oder klein? „${it[3]}“`, options: [it[0], it[1], it[0].toUpperCase(), it[1] + "s"], correct: 0, rule: `Durch das Signalwort „${it[2]}“ wird das Verb zum Nomen → ${it[0]}.` }),
    (it) => ({ type: "mc", topic: "Nominalisierte Verben", prompt: `Korrigiere den Rechtschreibfehler: „${it[3].replace("___", it[1])}“`, options: [it[0], it[1], it[1] + "en", "Kein Fehler"], correct: 0, rule: `Substantiviertes Verb nach „${it[2]}“ → ${it[0]}.` }),
    (it) => ({ type: "gap", topic: "Nominalisierte Verben", prompt: `Setze das nominalisierte Verb ein: „${it[3]}“`, answer: it[0], rule: `Signalwort „${it[2]}“ verlangt Großschreibung (${it[0]}).` }),
    (it) => ({ type: "mc", topic: "Nominalisierte Verben", prompt: `Welches Wort gehört in die Lücke? „${it[3]}“`, options: [it[0], it[1], it[1] + "t", it[0] + "s"], correct: 0, rule: `Nominalisiertes Verb → ${it[0]}.` }),
    (it) => ({ type: "mc", topic: "Nominalisierte Verben", prompt: `Prüfe die Nominalisierung (${it[2]} + Verb):`, options: [it[0], it[1], it[1] + "st", it[1] + "te"], correct: 0, rule: `Nach „${it[2]}“ folgt das Verb als Nomen (${it[0]}).` }),
    (it) => ({ type: "gap", topic: "Nominalisierte Verben", prompt: `Diktatübung: Schreibe das Verb groß oder klein: „${it[3]}“`, answer: it[0], rule: `Signalwort „${it[2]}“ → ${it[0]} wird großgeschrieben.` }),
    (it) => ({ type: "mc", topic: "Nominalisierte Verben", prompt: `Welche Schreibweise ist im Gymnasium richtig?`, options: [`… ${it[0]} …`, `… ${it[1]} …`, `… ${it[1]}d …`, `… ${it[1]}e …`], correct: 0, rule: `Nominalisierte Verben schreibt man groß (${it[0]}).` }),
    (it) => ({ type: "gap", topic: "Nominalisierte Verben", prompt: `Abschlussrunde Nominalisierung: „${it[3]}“`, answer: it[0], rule: `Nach „${it[2]}“ steht das nominalisierte Verb ${it[0]}.` })
  ];

  const M02_S2_ITEMS = [
    ["Kühles", "kühles", "etwas", "Nach der langen Wanderung wünschten sich alle etwas ___."],
    ["Neues", "neues", "nichts", "In den Abendnachrichten gab es heute nichts ___."],
    ["Gutes", "gutes", "viel", "Über die neue Mitschülerin hört man nur viel ___."],
    ["Schönes", "schönes", "alles", "Zum Geburtstag wünschen wir dir alles ___ und Gesundheit!"],
    ["Wichtiges", "wichtiges", "etwas", "Der Schulleiter möchte der Klasse etwas ___ mitteilen."],
    ["Spannendes", "spannendes", "viel", "In diesem Abenteuerroman passiert wirklich viel ___."],
    ["Lustiges", "lustiges", "etwas", "Beim Klassenabend erzählte Tim etwas besonders ___."],
    ["Trauriges", "trauriges", "nichts", "Am letzten Schultag vor den Ferien gibt es nichts ___."],
    ["Süßes", "süßes", "etwas", "Nach dem Mittagessen essen wir gerne noch etwas ___."],
    ["Warmes", "warmes", "etwas", "Im Winter tut eine Tasse Tee als etwas ___ gut."],
    ["Großes", "großes", "nichts", "Ohne Teamgeist lässt sich im Fußball nichts ___ erreichen."],
    ["Besonderes", "besonderes", "etwas", "Der Ausflug ins Planetarium war für alle etwas ___."],
    ["Interessantes", "interessantes", "viel", "Im Deutschen Museum erfährt man viel ___ über Technik."],
    ["Seltsames", "seltsames", "etwas", "Im dunklen Keller hörten die Kinder plötzlich etwas ___."],
    ["Wertvolles", "wertvolles", "nichts", "In der alten Truhe lag zum Glück nichts ___."],
    ["Nützliches", "nützliches", "viel", "Im Grammatiktraining lernt man viel ___ für Aufsätze."],
    ["Schwieriges", "schwieriges", "nichts", "Für geübte Leser war der Text überhaupt nichts ___."],
    ["Gefährliches", "gefährliches", "nichts", "Auf dem markierten Wanderweg drohte uns nichts ___."],
    ["Geheimes", "geheimes", "etwas", "Im Briefumschlag stand offenbar etwas streng ___."],
    ["Besseres", "besseres", "nichts", "An einem heißen Tag gibt es nichts ___ als ein Eis."],
    ["Schlimmes", "schlimmes", "nichts", "Der Arzt beruhigte uns: Es ist zum Glück nichts ___."],
    ["Kleines", "kleines", "etwas", "Als Dankeschön brachten wir der Oma etwas ___ mit."],
    ["Echtes", "echtes", "etwas", "Das Fossil im Stein ist tatsächlich etwas ___."],
    ["Vernünftiges", "vernünftiges", "etwas", "Endlich machte jemand einmal etwas wirklich ___."],
    ["Aufregendes", "aufregendes", "viel", "Auf der Klassenfahrt erlebten wir jeden Tag viel ___."],
    ["Freundliches", "freundliches", "etwas", "Ein nettes Lächeln sagt sofort etwas ___ aus."],
    ["Überraschendes", "überraschendes", "etwas", "Am Ende der Geschichte geschieht etwas völlig ___."],
    ["Erstaunliches", "erstaunliches", "viel", "Über das Weltall wissen Forscher heute viel ___."],
    ["Leckeres", "leckeres", "etwas", "In der Schulküche duftet es schon nach etwas ___."],
    ["Kluges", "kluges", "etwas", "Im Unterrichtsgespräch sagte Anna wieder etwas ___."]
  ];

  const M02_S2_TEMPLATES = [
    (it) => ({ type: "mc", topic: "Nominalisierte Adjektive", prompt: `Ergänze richtig: „${it[3]}“`, options: [it[0], it[1], it[1].slice(0, -2), it[0].toUpperCase()], correct: 0, rule: `Nach „${it[2]}“ werden Adjektive großgeschrieben → ${it[0]}.` }),
    (it) => ({ type: "gap", topic: "Nominalisierte Adjektive", prompt: `Schreibe groß oder klein (${it[0]} / ${it[1]}): „${it[3]}“`, answer: it[0], rule: `Signalwort „${it[2]}“ nominalisiert das Adjektiv → ${it[0]}.` }),
    (it) => ({ type: "mc", topic: "Nominalisierte Adjektive", prompt: `Nach „${it[2]}“ folgt: (${it[0]} vs. ${it[1]})`, options: [it[0], it[1], it[1].slice(0, -1), "Beides falsch"], correct: 0, rule: `Unbestimmte Mengenangabe „${it[2]}“ + Adjektiv → Großschreibung (${it[0]}).` }),
    (it) => ({ type: "mc", topic: "Nominalisierte Adjektive", prompt: `Korrigiere den Fehler: „${it[3].replace("___", it[1])}“`, options: [it[0], it[1], it[1].slice(0, -2), "Kein Fehler"], correct: 0, rule: `Nach „${it[2]}“ schreibt man ${it[0]} groß.` }),
    (it) => ({ type: "gap", topic: "Nominalisierte Adjektive", prompt: `Setze die richtige Form ein: „${it[3]}“`, answer: it[0], rule: `Signalwort „${it[2]}“ → ${it[0]}.` }),
    (it) => ({ type: "mc", topic: "Nominalisierte Adjektive", prompt: `Welche Schreibweise ist korrekt?`, options: [`${it[2]} ${it[0]}`, `${it[2]} ${it[1]}`, `${it[2]} ${it[1].slice(0, -2)}`, `${it[2].toUpperCase()} ${it[1]}`], correct: 0, rule: `Nach „${it[2]}“ folgt das nominalisierte Adjektiv ${it[0]}.` }),
    (it) => ({ type: "mc", topic: "Nominalisierte Adjektive", prompt: `Wähle die richtige Lösung für: „${it[3]}“`, options: [it[0], it[1], it[0] + "n", it[1] + "n"], correct: 0, rule: `Nach „${it[2]}“ groß: ${it[0]}.` }),
    (it) => ({ type: "gap", topic: "Nominalisierte Adjektive", prompt: `Diktat-Check: „${it[3]}“`, answer: it[0], rule: `Nominalisiertes Adjektiv nach „${it[2]}“ → ${it[0]}.` }),
    (it) => ({ type: "mc", topic: "Nominalisierte Adjektive", prompt: `Welche Form gehört in den Aufsatz?`, options: [it[0], it[1], it[1].slice(0, -2), it[0].slice(0, -2)], correct: 0, rule: `Signalwort „${it[2]}“ → Großschreibung (${it[0]}).` }),
    (it) => ({ type: "gap", topic: "Nominalisierte Adjektive", prompt: `Abschluss-Check Adjektive: „${it[3]}“`, answer: it[0], rule: `Nach „${it[2]}“ wird ${it[0]} großgeschrieben.` })
  ];

  const M02_S3_ITEMS = [
    ["gestern Abend", "gestern abend", "Gestern Abend", "Tageszeiten bleiben nach „gestern“ Nomen → gestern Abend.", "Wir haben ___ zusammen einen Film geschaut."],
    ["heute Morgen", "heute morgen", "Heute Morgen", "„Morgen“ als Tageszeit nach „heute“ wird großgeschrieben.", "Schon ___ schien die Sonne durch das Fenster."],
    ["morgen Mittag", "morgen mittag", "Morgen Mittag", "„morgen“ (Adverb) klein, „Mittag“ (Tageszeit) groß.", "Wir treffen uns ___ vor der Mensa."],
    ["am Nachmittag", "am nachmittag", "Am Nachmittag", "Nach der Verschmelzung „am“ (= an dem) steht das Nomen groß.", "Erst ___ beginnen die Arbeitsgemeinschaften."],
    ["in der Nacht", "in der nacht", "In der Nacht", "Nach Artikel „der“ wird „Nacht“ großgeschrieben.", "Während des Gewitters fiel ___ der Strom aus."],
    ["am Montag", "am montag", "Am Montag", "Wochentage nach „am“ sind Nomen → groß.", "Gleich ___ schreiben wir den Vokabeltest."],
    ["dienstags", "Dienstags", "Dienstag", "Wochentage mit der Endung -s sind Adverbien → klein.", "Immer ___ hat Daniel Fußballtraining."],
    ["abends", "Abends", "Abend", "Tageszeiten auf -s (abends) sind Adverbien → klein.", "Meistens lese ich ___ noch zwanzig Seiten."],
    ["morgens", "Morgens", "Morgen", "„morgens“ (mit -s) ist ein Adverb → kleingeschrieben.", "Besonders ___ ist die Luft im Wald noch frisch."],
    ["mittags", "Mittags", "Mittag", "„mittags“ (mit -s) ist ein Zeitadverb → klein.", "In den Ferien essen wir ___ oft auf der Terrasse."],
    ["nachmittags", "Nachmittags", "Nachmittag", "Endung -s macht die Tageszeit zum Adverb → klein.", "Viele Schüler besuchen ___ den Sportverein."],
    ["nachts", "Nachts", "Nacht", "„nachts“ (mit -s) ist ein Adverb → kleingeschrieben.", "Eulen gehen erst ___ auf Beutefang."],
    ["montags", "Montags", "Montag", "„montags“ (mit -s) ist ein Adverb → kleingeschrieben.", "Der Bäcker hat bei uns ___ geschlossen."],
    ["mittwochs", "Mittwochs", "Mittwoch", "„mittwochs“ (mit -s) ist ein Adverb → kleingeschrieben.", "Immer ___ findet die Theater-AG statt."],
    ["donnerstags", "Donnerstags", "Donnerstag", "„donnerstags“ (mit -s) ist ein Adverb → klein.", "Wir haben ___ zwei Stunden Sport."],
    ["freitags", "Freitags", "Freitag", "„freitags“ (mit -s) ist ein Adverb → kleingeschrieben.", "Schon ___ freuen sich alle auf das Wochenende."],
    ["samstags", "Samstags", "Samstag", "„samstags“ (mit -s) ist ein Adverb → klein.", "Auf dem Marktplatz ist ___ immer viel los."],
    ["sonntags", "Sonntags", "Sonntag", "„sonntags“ (mit -s) ist ein Adverb → kleingeschrieben.", "Zum Frühstück gibt es ___ frische Brötchen."],
    ["am frühen Morgen", "am frühen morgen", "Am frühen Morgen", "Artikel + Adjektiv + Nomen → Morgen groß.", "Der Zug fuhr bereits ___ ab."],
    ["am späten Abend", "am späten abend", "Am späten Abend", "Artikel + Adjektiv + Nomen → Abend groß.", "Erst ___ kehrte die Reisegruppe zurück."],
    ["jeden Dienstag", "jeden dienstag", "Jeden Dienstag", "Nach Begleiter „jeden“ steht der Wochentag groß.", "Wir üben ___ im Musiksaal."],
    ["bis zum Abend", "bis zum abend", "Bis zum Abend", "„zum“ (= zu dem) verlangt das Nomen groß.", "Der Ausflug dauerte ___."],
    ["seit gestern Mittag", "seit gestern mittag", "Seit gestern Mittag", "„Mittag“ ist eine Tageszeit (Nomen) → groß.", "Es regnet schon ununterbrochen ___."],
    ["über Nacht", "über nacht", "Über Nacht", "Feste Wendung mit dem Nomen „Nacht“ → groß.", "Der Schnee blieb tatsächlich ___ liegen."],
    ["am Wochenende", "am wochenende", "Am Wochenende", "„Wochenende“ nach „am“ ist ein Nomen → groß.", "Wir fahren ___ zu unseren Großeltern."],
    ["vormittags", "Vormittags", "Vormittag", "Endung -s → Adverb → kleingeschrieben.", "In der Schulzeit sind wir ___ im Unterricht."],
    ["am Vormittag", "am vormittag", "Am Vormittag", "Nach „am“ wird „Vormittag“ großgeschrieben.", "Die Prüfung findet direkt ___ statt."],
    ["gegen Abend", "gegen abend", "Gegen Abend", "Präposition + Nomen „Abend“ → groß.", "Der Wind legte sich erst ___."],
    ["frühmorgens", "Frühmorgens", "früh Morgens", "Zusammengesetztes Adverb auf -s → klein.", "Die Bäcker stehen schon ___ auf."],
    ["spätabends", "Spätabends", "spät Abends", "Zusammengesetztes Adverb auf -s → klein.", "Man sollte ___ nicht mehr zu viel fernsehen."]
  ];

  const M02_S3_TEMPLATES = [
    (it) => ({ type: "mc", topic: "Tageszeiten & Wochentage", prompt: `Ergänze richtig: „${it[4]}“`, options: [it[0], it[1], it[2], it[0].toUpperCase()], correct: 0, rule: it[3] }),
    (it) => ({ type: "gap", topic: "Tageszeiten & Wochentage", prompt: `Schreibe korrekt (${it[0]} / ${it[1]}): „${it[4]}“`, answer: it[0], rule: it[3] }),
    (it) => ({ type: "mc", topic: "Tageszeiten & Wochentage", prompt: `Nomen (groß) oder Adverb auf -s (klein)?`, options: [it[0], it[1], it[2], "Beides falsch"], correct: 0, rule: it[3] }),
    (it) => ({ type: "mc", topic: "Tageszeiten & Wochentage", prompt: `Korrigiere den Fehler: „${it[4].replace("___", it[1])}“`, options: [it[0], it[1], it[2], "Kein Fehler"], correct: 0, rule: it[3] }),
    (it) => ({ type: "gap", topic: "Tageszeiten & Wochentage", prompt: `Setze die richtige Zeitangabe ein: „${it[4]}“`, answer: it[0], rule: it[3] }),
    (it) => ({ type: "mc", topic: "Tageszeiten & Wochentage", prompt: `Welche Schreibweise stimmt?`, options: [it[0], it[1], it[2], it[1].toUpperCase()], correct: 0, rule: it[3] }),
    (it) => ({ type: "mc", topic: "Tageszeiten & Wochentage", prompt: `Entscheide sicher: „${it[4]}“`, options: [it[0], it[1], it[2], it[0] + "s"], correct: 0, rule: it[3] }),
    (it) => ({ type: "gap", topic: "Tageszeiten & Wochentage", prompt: `Diktatübung Zeitangaben: „${it[4]}“`, answer: it[0], rule: it[3] }),
    (it) => ({ type: "mc", topic: "Tageszeiten & Wochentage", prompt: `Wähle die orthografisch richtige Form:`, options: [`… ${it[0]} …`, `… ${it[1]} …`, `… ${it[2]} …`, `… ${it[1]}-s …`], correct: 0, rule: it[3] }),
    (it) => ({ type: "gap", topic: "Tageszeiten & Wochentage", prompt: `Abschlusstest Tageszeiten: „${it[4]}“`, answer: it[0], rule: it[3] })
  ];

  // --------------------------------------------------------------------------
  // MODUL 3: Das- oder dass-Schreibung (k7-m03-s1, s2, s3)
  // --------------------------------------------------------------------------
  const M03_S1_ITEMS = [
    ["Das Buch, ___ du mir empfohlen hast, ist spannend.", "welches"],
    ["Das Fahrrad, ___ vor der Schule steht, gehört Daniel.", "welches"],
    ["Das Heft, ___ auf dem Tisch liegt, ist mein Deutschheft.", "welches"],
    ["Das Handy, ___ gestern verloren ging, wurde gefunden.", "welches"],
    ["Das Spiel, ___ am Samstag stattfindet, ist ausverkauft.", "welches"],
    ["Das Lied, ___ der Chor singt, klingt wunderschön.", "welches"],
    ["Das Bild, ___ an der Wand hängt, hat Mia gemalt.", "welches"],
    ["Das Foto, ___ wir im Urlaub gemacht haben, ist scharf.", "welches"],
    ["Das Fenster, ___ offen stand, schlug im Wind zu.", "welches"],
    ["Das Zimmer, ___ neu gestrichen wurde, wirkt viel heller.", "welches"],
    ["Das Haus, ___ am Ende der Straße steht, ist denkmalgeschützt.", "welches"],
    ["Das Auto, ___ dort parkt, gehört unserem Nachbarn.", "welches"],
    ["Das Boot, ___ über den See fährt, gehört dem Verein.", "welches"],
    ["Das Pferd, ___ auf der Koppel grast, ist noch jung.", "welches"],
    ["Das Geschenk, ___ auf dem Tisch liegt, ist für Oma.", "welches"],
    ["Das Paket, ___ der Postbote brachte, war sehr schwer.", "welches"],
    ["Das Zeugnis, ___ am Freitag verteilt wird, ist wichtig.", "welches"],
    ["Das Referat, ___ Jonas gehalten hat, bekam eine Eins.", "welches"],
    ["Das Gedicht, ___ wir auswendig lernen, stammt von Goethe.", "welches"],
    ["Das Theaterstück, ___ die Klasse aufführt, ist lustig.", "welches"],
    ["Das Konzert, ___ gestern Abend lief, begeisterte alle.", "welches"],
    ["Das Museum, ___ wir besucht haben, liegt in München.", "welches"],
    ["Das Schloss, ___ hoch auf dem Berg thront, ist alt.", "welches"],
    ["Das Rätsel, ___ niemand lösen konnte, war knifflig.", "welches"],
    ["Das Geheimnis, ___ er mir anvertraute, behalte ich für mich.", "welches"],
    ["Das Werkzeug, ___ im Keller liegt, wird noch gebraucht.", "welches"],
    ["Das Instrument, ___ Lena spielt, heißt Querflöte.", "welches"],
    ["Das Teleskop, ___ auf dem Dach steht, zeigt die Planeten.", "welches"],
    ["Das Abenteuer, ___ die Freunde erlebten, bleibt unvergesslich.", "welches"],
    ["Das Ergebnis, ___ an der Tafel steht, stimmt genau.", "welches"]
  ];

  const M03_S1_TEMPLATES = [
    (it) => ({ type: "mc", topic: "Relativpronomen das", prompt: `Ergänze „das“ oder „dass“: „${it[0]}“`, options: ["das", "dass", "daß", "des"], correct: 0, rule: `Ersatzprobe mit „${it[1]}“ gelingt → Relativpronomen „das“ mit einem s.` }),
    (it) => ({ type: "gap", topic: "Relativpronomen das", prompt: `Setze „das“ oder „dass“ ein: „${it[0]}“`, answer: "das", rule: `Bezugswort im Neutrum + Ersatzprobe „${it[1]}“ → „das“.` }),
    (it) => ({ type: "mc", topic: "Relativpronomen das", prompt: `Prüfe die Ersatzprobe: „${it[0]}“`, options: ["das (ersetzbar durch „welches“)", "dass (Konjunktion)", "daß (veraltet)", "den"], correct: 0, rule: `Man kann „${it[1]}“ einsetzen → „das“.` }),
    (it) => ({ type: "mc", topic: "Relativpronomen das", prompt: `Korrigiere den Fehler: „${it[0].replace("___", "dass")}“`, options: ["das", "dass", "dem", "Kein Fehler"], correct: 0, rule: `Relativpronomen nach Nomen im Neutrum → „das“.` }),
    (it) => ({ type: "gap", topic: "Relativpronomen das", prompt: `Fülle die Lücke mit „das“ oder „dass“: „${it[0]}“`, answer: "das", rule: `Ersatzprobe „${it[1]}“ funktioniert → „das“.` }),
    (it) => ({ type: "mc", topic: "Relativpronomen das", prompt: `Welche Schreibung stimmt? „${it[0]}“`, options: ["das", "dass", "dasz", "dessen"], correct: 0, rule: `Relativpronomen „das“ bezieht sich auf das Nomen davor.` }),
    (it) => ({ type: "mc", topic: "Relativpronomen das", prompt: `Entscheide schnell: „${it[0]}“`, options: ["das", "dass", "daß", "was"], correct: 0, rule: `Ersatzprobe „${it[1]}“ → „das“.` }),
    (it) => ({ type: "gap", topic: "Relativpronomen das", prompt: `Diktatübung das/dass: „${it[0]}“`, answer: "das", rule: `Relativpronomen → „das“ mit einem s.` }),
    (it) => ({ type: "mc", topic: "Relativpronomen das", prompt: `Wähle die richtige Form:`, options: [it[0].replace("___", "das"), it[0].replace("___", "dass"), it[0].replace("___", "daß"), it[0].replace("___", "den")], correct: 0, rule: `Relativpronomen „das“ (welches).` }),
    (it) => ({ type: "gap", topic: "Relativpronomen das", prompt: `Abschlusstest Relativpronomen: „${it[0]}“`, answer: "das", rule: `Ersatzprobe mit „${it[1]}“ → „das“.` })
  ];

  const M03_S2_ITEMS = [
    "Wir hoffen sehr, ___ der Zug trotz des Schnees pünktlich ankommt.",
    "Daniel glaubt fest daran, ___ er die Prüfung gut bestehen wird.",
    "Alle Schüler wissen, ___ man vor Klassenarbeiten rechtzeitig üben muss.",
    "Die Trainerin sagt, ___ das Spiel am Samstag um 10 Uhr beginnt.",
    "Ich meine, ___ wir diesen schwierigen Weg gemeinsam schaffen.",
    "Viele denken, ___ Kommasetzung im Deutschen sehr schwer sei.",
    "Mia spürt sofort, ___ ihr kleiner Bruder Hilfe braucht.",
    "Erst zu Hause merkte Tim, ___ er sein Sportzeug vergessen hatte.",
    "Niemand ahnte, ___ am Nachmittag ein starkes Gewitter aufzieht.",
    "Der Wetterbericht vermutet, ___ es morgen wieder wärmer wird.",
    "Er behauptet, ___ er die gesamte Geschichte schon gekannt habe.",
    "Der Lehrer erklärt, ___ der Konjunktiv I in Berichten steht.",
    "Die Zeitung berichtet, ___ die neue Sporthalle eröffnet wurde.",
    "Lena verspricht, ___ sie das geliehene Buch morgen zurückbringt.",
    "Wir befürchten, ___ der Ausflug wegen des Regens verschoben wird.",
    "Der Schulleiter bedauert, ___ das Konzert ausfallen muss.",
    "Ich freue mich sehr, ___ du mich am Wochenende besuchst.",
    "Jonas ärgert sich, ___ er den letzten Bus knapp verpasst hat.",
    "Alle wundern sich, ___ der kleine Hund so hoch springen kann.",
    "Es stimmt wirklich, ___ regelmäßiges Lesen den Wortschatz vergrößert.",
    "Es ist wichtig, ___ man im Straßenverkehr immer aufmerksam bleibt.",
    "Es ist schade, ___ die Sommerferien so schnell vorbeigehen.",
    "Es ist völlig klar, ___ wir in der Gruppe zusammenhalten.",
    "Sofort fällt auf, ___ die Zeichnung sehr sauber gearbeitet ist.",
    "Im Versuch zeigt sich, ___ warmes Wasser schneller verdunstet.",
    "Man erkennt deutlich, ___ der Autor Spannung aufbauen will.",
    "Alle sehen, ___ die Mannschaft heute besonders stark spielt.",
    "Der Kapitän betont, ___ Fairplay im Sport an erster Stelle steht.",
    "Meine Eltern wünschen sich, ___ ich im Unterricht gut mitarbeite.",
    "Wir sind sicher, ___ die Lösung der Aufgabe richtig ist."
  ];

  const M03_S2_TEMPLATES = [
    (s) => ({ type: "mc", topic: "Konjunktion dass", prompt: `Ergänze „das“ oder „dass“: „${s}“`, options: ["dass", "das", "welches", "dieses"], correct: 0, rule: "Unterordnende Konjunktion (nicht ersetzbar durch „welches/dieses“) → „dass“." }),
    (s) => ({ type: "gap", topic: "Konjunktion dass", prompt: `Setze „das“ oder „dass“ ein: „${s}“`, answer: "dass", rule: "Leitet einen Inhaltssatz ein und schickt das Verb ans Ende → „dass“." }),
    (s) => ({ type: "mc", topic: "Konjunktion dass", prompt: `Prüfe die Ersatzprobe: „${s}“`, options: ["dass (Konjunktion)", "das (Artikel)", "das (Relativpronomen)", "daß"], correct: 0, rule: "Kein „dieses/welches“ möglich → Konjunktion „dass“." }),
    (s) => ({ type: "mc", topic: "Konjunktion dass", prompt: `Korrigiere den Fehler: „${s.replace("___", "das")}“`, options: ["dass", "das", "welches", "Kein Fehler"], correct: 0, rule: "Nach dem Komma folgt die Konjunktion „dass“." }),
    (s) => ({ type: "gap", topic: "Konjunktion dass", prompt: `Fülle die Lücke korrekt aus: „${s}“`, answer: "dass", rule: "Unterordnende Konjunktion → „dass“." }),
    (s) => ({ type: "mc", topic: "Konjunktion dass", prompt: `Welche Schreibweise gehört in die Lücke? „${s}“`, options: ["dass", "das", "daß", "jenes"], correct: 0, rule: "Konjunktion mit Doppel-s: „dass“." }),
    (s) => ({ type: "mc", topic: "Konjunktion dass", prompt: `Entscheide sicher: „${s}“`, options: ["dass", "das", "welches", "des"], correct: 0, rule: "Nicht ersetzbar durch „welches“ → „dass“." }),
    (s) => ({ type: "gap", topic: "Konjunktion dass", prompt: `Diktatübung Konjunktion: „${s}“`, answer: "dass", rule: "Konjunktion „dass“ mit Doppel-s." }),
    (s) => ({ type: "mc", topic: "Konjunktion dass", prompt: `Welcher Satz ist fehlerfrei?`, options: [s.replace("___", "dass"), s.replace("___", "das"), s.replace("___", "daß"), s.replace("___", "welches")], correct: 0, rule: "Korrekte Konjunktion „dass“." }),
    (s) => ({ type: "gap", topic: "Konjunktion dass", prompt: `Abschlusstest Konjunktion dass: „${s}“`, answer: "dass", rule: "Konjunktion „dass“." })
  ];

  const M03_S3_ITEMS = [
    ["Es freut mich, ___ dir das Geschenk so gut gefällt.", "dass", "1. Konjunktion (dass), 2. Artikel vor „Geschenk“ (das)."],
    ["Ich weiß, ___ das neue Fahrrad sehr leicht fährt.", "dass", "1. Konjunktion (dass), 2. Artikel vor „Fahrrad“ (das)."],
    ["Alle hoffen, ___ das Wetter am Wochenende sonnig bleibt.", "dass", "1. Konjunktion (dass), 2. Artikel vor „Wetter“ (das)."],
    ["Tim erzählt, ___ das Buch auf dem Tisch ihm gehört.", "dass", "1. Konjunktion (dass), 2. Artikel vor „Buch“ (das)."],
    ["Es ist toll, ___ das Experiment im Unterricht geklappt hat.", "dass", "1. Konjunktion (dass), 2. Artikel vor „Experiment“ (das)."],
    ["Mia glaubt, ___ das Rätsel gar nicht so schwer ist.", "dass", "1. Konjunktion (dass), 2. Artikel vor „Rätsel“ (das)."],
    ["Der Trainer lobt, ___ das Team heute fair gespielt hat.", "dass", "1. Konjunktion (dass), 2. Artikel vor „Team“ (das)."],
    ["Wir sehen, ___ das Ergebnis genau mit der Probe stimmt.", "dass", "1. Konjunktion (dass), 2. Artikel vor „Ergebnis“ (das)."],
    ["Es fällt auf, ___ das Fenster im Flur noch gekippt ist.", "dass", "1. Konjunktion (dass), 2. Artikel vor „Fenster“ (das)."],
    ["Ich hoffe, ___ das Paket rechtzeitig vor Samstag ankommt.", "dass", "1. Konjunktion (dass), 2. Artikel vor „Paket“ (das)."],
    ["Das Bild, ___ du gemalt hast, beweist, dass du Talent hast.", "das", "1. Relativpronomen (welches) → das, 2. Konjunktion → dass."],
    ["Das Lied, ___ wir singen, zeigt, dass Musik verbindet.", "das", "1. Relativpronomen (welches) → das, 2. Konjunktion → dass."],
    ["Das Heft, ___ hier liegt, beweist, dass jemand geübt hat.", "das", "1. Relativpronomen (welches) → das, 2. Konjunktion → dass."],
    ["Das Spiel, ___ wir gewannen, zeigte, dass Training hilft.", "das", "1. Relativpronomen (welches) → das, 2. Konjunktion → dass."],
    ["Das Handy, ___ klingelt, erinnert daran, dass wir losmüssen.", "das", "1. Relativpronomen (welches) → das, 2. Konjunktion → dass."],
    ["Das Referat, ___ Lena hielt, bewies, dass sie gut vorbereitet war.", "das", "1. Relativpronomen (welches) → das, 2. Konjunktion → dass."],
    ["Das Schloss, ___ wir besuchten, zeigt, dass früher anders gebaut wurde.", "das", "1. Relativpronomen (welches) → das, 2. Konjunktion → dass."],
    ["Das Auto, ___ dort hält, bedeutet, dass der Besuch da ist.", "das", "1. Relativpronomen (welches) → das, 2. Konjunktion → dass."],
    ["Das Foto, ___ du geschickt hast, beweist, dass die Aussicht toll war.", "das", "1. Relativpronomen (welches) → das, 2. Konjunktion → dass."],
    ["Das Zeichen, ___ an der Tür hängt, sagt, dass geöffnet ist.", "das", "1. Relativpronomen (welches) → das, 2. Konjunktion → dass."],
    ["Ich finde, ___ das eine hervorragende Idee ist!", "dass", "1. Konjunktion (dass), 2. Demonstrativpronomen (dieses) → das."],
    ["Alle merken, ___ das nicht ohne Grund passiert ist.", "dass", "1. Konjunktion (dass), 2. Demonstrativpronomen (dieses) → das."],
    ["Sie sagt, ___ das ihr Lieblingsfach am Gymnasium sei.", "dass", "1. Konjunktion (dass), 2. Demonstrativpronomen (dieses) → das."],
    ["Er weiß, ___ das nur mit viel Übung gelingt.", "dass", "1. Konjunktion (dass), 2. Demonstrativpronomen (dieses) → das."],
    ["Wir glauben, ___ das der beste Weg zum Ziel ist.", "dass", "1. Konjunktion (dass), 2. Demonstrativpronomen (dieses) → das."],
    ["Es ist schade, ___ das Konzert schon vorbei ist.", "dass", "1. Konjunktion (dass), 2. Artikel vor „Konzert“ (das)."],
    ["Ich bin froh, ___ das Missverständnis geklärt wurde.", "dass", "1. Konjunktion (dass), 2. Artikel vor „Missverständnis“ (das)."],
    ["Man sieht, ___ das Boot ruhig über das Wasser gleitet.", "dass", "1. Konjunktion (dass), 2. Artikel vor „Boot“ (das)."],
    ["Der Lehrer betont, ___ das Thema in der Arbeit vorkommt.", "dass", "1. Konjunktion (dass), 2. Artikel vor „Thema“ (das)."],
    ["Es freut uns, ___ das Training so viel Spaß macht.", "dass", "1. Konjunktion (dass), 2. Artikel vor „Training“ (das)."]
  ];

  const M03_S3_TEMPLATES = [
    (it) => ({ type: "mc", topic: "das vs. dass Mix", prompt: `Ergänze richtig: „${it[0]}“`, options: [it[1], it[1] === "das" ? "dass" : "das", "daß", "welches"], correct: 0, rule: it[2] }),
    (it) => ({ type: "gap", topic: "das vs. dass Mix", prompt: `Setze „das“ oder „dass“ ein: „${it[0]}“`, answer: it[1], rule: it[2] }),
    (it) => ({ type: "mc", topic: "das vs. dass Mix", prompt: `Satzgefüge-Falle lösen: „${it[0]}“`, options: [it[1], it[1] === "das" ? "dass" : "das", "daß", "des"], correct: 0, rule: it[2] }),
    (it) => ({ type: "mc", topic: "das vs. dass Mix", prompt: `Welche Form gehört in die Lücke? „${it[0]}“`, options: [it[1], it[1] === "das" ? "dass" : "das", "daß", "was"], correct: 0, rule: it[2] }),
    (it) => ({ type: "gap", topic: "das vs. dass Mix", prompt: `Prüfe jedes Wort einzeln: „${it[0]}“`, answer: it[1], rule: it[2] }),
    (it) => ({ type: "mc", topic: "das vs. dass Mix", prompt: `Korrigiere den Satz: „${it[0].replace("___", it[1] === "das" ? "dass" : "das")}“`, options: [it[1], it[1] === "das" ? "dass" : "das", "daß", "Kein Fehler"], correct: 0, rule: it[2] }),
    (it) => ({ type: "mc", topic: "das vs. dass Mix", prompt: `Entscheide sicher: „${it[0]}“`, options: [it[1], it[1] === "das" ? "dass" : "das", "daß", "dieses"], correct: 0, rule: it[2] }),
    (it) => ({ type: "gap", topic: "das vs. dass Mix", prompt: `Diktat-Falle das/dass: „${it[0]}“`, answer: it[1], rule: it[2] }),
    (it) => ({ type: "mc", topic: "das vs. dass Mix", prompt: `Welcher Satz ist grammatisch korrekt?`, options: [it[0].replace("___", it[1]), it[0].replace("___", it[1] === "das" ? "dass" : "das"), it[0].replace("___", "daß"), it[0].replace("___", "des")], correct: 0, rule: it[2] }),
    (it) => ({ type: "gap", topic: "das vs. dass Mix", prompt: `Meisterprobe das/dass: „${it[0]}“`, answer: it[1], rule: it[2] })
  ];

  // --------------------------------------------------------------------------
  // MODUL 4: Kommasetzung im Satzgefüge (k7-m04-s1, s2, s3)
  // --------------------------------------------------------------------------
  const M04_S1_ITEMS = [
    ["Obwohl es stark regnete, gingen wir im Wald spazieren.", "regnete", ["Obwohl", "es", "stark", "regnete,", "gingen", "wir", "spazieren."]],
    ["Weil Daniel fleißig geübt hatte, gelang ihm die Arbeit.", "hatte", ["Weil", "Daniel", "geübt", "hatte,", "gelang", "die", "Arbeit."]],
    ["Wenn die Sonne scheint, fahren wir mit dem Rad zum See.", "scheint", ["Wenn", "die", "Sonne", "scheint,", "fahren", "wir", "los."]],
    ["Als der Gong ertönte, packten alle ihre Hefte ein.", "ertönte", ["Als", "der", "Gong", "ertönte,", "packten", "alle", "ein."]],
    ["Nachdem wir gegessen hatten, spielten wir noch eine Runde.", "hatten", ["Nachdem", "wir", "gegessen", "hatten,", "spielten", "wir", "weiter."]],
    ["Bevor der Film beginnt, holen wir uns noch etwas zu trinken.", "beginnt", ["Bevor", "der", "Film", "beginnt,", "holen", "wir", "Getränke."]],
    ["Während Mia das Referat hielt, hörte die Klasse gespannt zu.", "hielt", ["Während", "Mia", "vortrug,", "hörten", "alle", "gespannt", "zu."]],
    ["Sobald der Bus hält, steigen die Schüler zügig aus.", "hält", ["Sobald", "der", "Bus", "hält,", "steigen", "alle", "aus."]],
    ["Falls du noch Fragen hast, kannst du dich jederzeit melden.", "hast", ["Falls", "du", "Fragen", "hast,", "melde", "dich", "gerne."]],
    ["Damit alle alles verstehen, erklärt der Lehrer die Regel langsam.", "verstehen", ["Damit", "alle", "mitkommen,", "erklärt", "er", "es", "langsam."]],
    ["Wir blieben zu Hause, weil ein heftiger Sturm tobte.", "Hause", ["Wir", "blieben", "drinnen,", "weil", "ein", "Sturm", "tobte."]],
    ["Tim lachte laut, obwohl der Witz eigentlich schon alt war.", "laut", ["Tim", "lachte", "laut,", "obwohl", "er", "ihn", "kannte."]],
    ["Ich rufe dich an, sobald ich am Bahnhof angekommen bin.", "an", ["Ich", "rufe", "an,", "sobald", "ich", "angekommen", "bin."]],
    ["Die Mannschaft jubelte, als der Schlusspfiff endlich ertönte.", "jubelte", ["Die", "Elf", "jubelte,", "als", "der", "Abpfiff", "kam."]],
    ["Du erreichst das Ziel, wenn du jeden Tag ein wenig trainierst.", "Ziel", ["Du", "schaffst", "das,", "wenn", "du", "täglich", "übst."]],
    ["Obgleich der Weg steil war, erreichten wir den Berggipfel.", "war", ["Obgleich", "es", "steil", "war,", "erreichten", "wir", "ihn."]],
    ["Da der Zug Verspätung hatte, warteten wir auf dem Bahnsteig.", "hatte", ["Da", "Verspätung", "war,", "warteten", "wir", "am", "Gleis."]],
    ["Seitdem wir den neuen Trainer haben, gewinnen wir öfter.", "haben", ["Seitdem", "er", "trainiert,", "gewinnen", "wir", "viel", "öfter."]],
    ["Ehe du das Heft abgibst, lies deine Sätze noch einmal durch.", "abgibst", ["Ehe", "du", "abgibst,", "lies", "alles", "nochmal", "durch."]],
    ["Indem man laut vorliest, erkennt man eigene Fehler schneller.", "vorliest", ["Indem", "man", "vorliest,", "findet", "man", "Fehler", "schneller."]],
    ["Die Klasse wurde still, sobald die Tür zum Klassenzimmer aufging.", "still", ["Alle", "wurden", "still,", "sobald", "die", "Tür", "aufging."]],
    ["Wir nehmen Regenschirme mit, falls das Wetter plötzlich umschlägt.", "mit", ["Wir", "nehmen", "Schirme,", "falls", "das", "Wetter", "umschlägt."]],
    ["Lena freut sich sehr, weil sie eine Einladung erhalten hat.", "sehr", ["Lena", "freut", "sich,", "weil", "sie", "eingeladen", "wurde."]],
    ["Obwohl er müde war, löste Jonas noch die letzte Aufgabe.", "war", ["Obwohl", "er", "müde", "war,", "löste", "er", "alles."]],
    ["Nachdem der Regen aufgehört hatte, zeigte sich ein Regenbogen.", "hatte", ["Nachdem", "es", "aufhörte,", "erschien", "ein", "heller", "Regenbogen."]],
    ["Wenn man Kommas richtig setzt, wird jeder Text viel klarer.", "setzt", ["Wenn", "Kommas", "stimmen,", "wird", "jeder", "Text", "klarer."]],
    ["Bevor wir losfahren, prüfen wir noch den Luftdruck der Reifen.", "losfahren", ["Bevor", "wir", "starten,", "prüfen", "wir", "die", "Reifen."]],
    ["Während der Torwart sprang, flog der Ball knapp vorbei.", "sprang", ["Während", "er", "sprang,", "flog", "der", "Ball", "vorbei."]],
    ["Da alle gut mitgearbeitet hatten, gab es keine Hausaufgaben.", "hatten", ["Da", "alle", "mitarbeiteten,", "gab", "es", "heute", "frei."]],
    ["Als wir im Museum waren, sahen wir eine alte Ritterrüstung.", "waren", ["Als", "wir", "dort", "waren,", "sahen", "wir", "Rüstungen."]]
  ];

  const M04_S1_TEMPLATES = [
    (it) => ({ type: "mc", topic: "Nebensätze mit Konjunktionen", prompt: `Nach welchem Wort muss hier das Komma stehen? „${it[0].replace(",", "")}“`, options: [`nach „${it[1]}“`, "Kein Komma nötig", "nach dem ersten Wort", "vor dem letzten Wort"], correct: 0, rule: "Hauptsatz und Nebensatz werden durch ein Komma getrennt." }),
    (it) => ({ type: "words", topic: "Nebensätze mit Konjunktionen", prompt: "Bringe das Satzgefüge (inklusive Komma) in die richtige Reihenfolge:", words: it[2], answer: it[2].join(" "), rule: "Zwischen Nebensatz und Hauptsatz steht immer ein Komma." }),
    (it) => ({ type: "mc", topic: "Nebensätze mit Konjunktionen", prompt: "Welcher Satz ist richtig interpunktiert?", options: [it[0], it[0].replace(",", ""), it[0].replace(",", " -"), it[0].replace(",", ";")], correct: 0, rule: "Komma trennt Haupt- und Nebensatz." }),
    (it) => ({ type: "gap", topic: "Nebensätze mit Konjunktionen", prompt: `Nach welchem Wort steht das Komma? „${it[0].replace(",", "")}“`, answer: it[1], rule: `Direkt nach „${it[1]}“ steht das Komma.` }),
    (it) => ({ type: "mc", topic: "Nebensätze mit Konjunktionen", prompt: `Finde die Kommastelle in: „${it[0].replace(",", "")}“`, options: [`hinter „${it[1]}“`, "ganz am Anfang", "nirgendwo", "vor dem Punkt"], correct: 0, rule: "Nebensatzgrenze wird durch Komma markiert." }),
    (it) => ({ type: "words", topic: "Nebensätze mit Konjunktionen", prompt: "Setze den komplexen Satz mit Komma richtig zusammen:", words: it[2], answer: it[2].join(" "), rule: "Komma an der Teilsatzgrenze beachten." }),
    (it) => ({ type: "mc", topic: "Nebensätze mit Konjunktionen", prompt: "Welcher dieser Sätze enthält KEINEN Kommafehler?", options: [it[0], it[0].replace(",", ""), it[0].replace(" ", ", "), it[0].replace(",", "") + ","], correct: 0, rule: `Das Komma gehört hinter „${it[1]}“.` }),
    (it) => ({ type: "gap", topic: "Nebensätze mit Konjunktionen", prompt: `Schreibe das Wort auf, nach dem das Komma folgt: „${it[0].replace(",", "")}“`, answer: it[1], rule: `Nach „${it[1]}“ endet der erste Teilsatz.` }),
    (it) => ({ type: "mc", topic: "Nebensätze mit Konjunktionen", prompt: `Wo liegt die Grenze zwischen Haupt- und Nebensatz? „${it[0].replace(",", "")}“`, options: [`nach „${it[1]}“`, "nach dem Subjekt", "es gibt keinen Nebensatz", "nach dem letzten Verb"], correct: 0, rule: `Das Komma steht nach „${it[1]}“.` }),
    (it) => ({ type: "words", topic: "Nebensätze mit Konjunktionen", prompt: "Abschlussübung Satzgefüge: Ordne die Satzbausteine:", words: it[2], answer: it[2].join(" "), rule: "Nebensatz + Komma + Hauptsatz." })
  ];

  const M04_S2_ITEMS = [
    ["Mein Fahrrad, das erst zwei Jahre alt ist, hat einen Platten.", "Fahrrad / ist"],
    ["Der Hund, der laut bellte, lief schnell über den Hof.", "Hund / bellte"],
    ["Die Schülerin, die das Gedicht vortrug, bekam großen Applaus.", "Schülerin / vortrug"],
    ["Das Buch, das ich gerade lese, ist unglaublich spannend.", "Buch / lese"],
    ["Unser Trainer, der früher Profi war, zeigt uns neue Tricks.", "Trainer / war"],
    ["Die Brücke, die über den Fluss führt, wird gerade saniert.", "Brücke / führt"],
    ["Der Kuchen, den Oma gebacken hat, duftet im ganzen Haus.", "Kuchen / hat"],
    ["Die Kinder, denen das Spiel gefiel, wollten gar nicht aufhören.", "Kinder / gefiel"],
    ["Das Museum, das am Sonntag kostenlos ist, war gut besucht.", "Museum / ist"],
    ["Der Autor, dessen Roman wir lesen, kommt an unsere Schule.", "Autor / lesen"],
    ["Die Aufgabe, die an der Tafel steht, ist gar nicht schwer.", "Aufgabe / steht"],
    ["Mein Freund, dem ich das Heft lieh, brachte es pünktlich zurück.", "Freund / lieh"],
    ["Das Gewitter, das am Abend aufzog, brachte endlich Abkühlung.", "Gewitter / aufzog"],
    ["Die Blumen, die auf dem Balkon stehen, müssen gegossen werden.", "Blumen / stehen"],
    ["Der Zug, der nach München fährt, hat fünf Minuten Verspätung.", "Zug / fährt"],
    ["Die Jacke, die an der Garderobe hängt, gehört niemandem.", "Jacke / hängt"],
    ["Das Konzert, auf das wir uns freuten, war ein voller Erfolg.", "Konzert / freuten"],
    ["Der Berg, den wir bestiegen haben, ist über 2000 Meter hoch.", "Berg / haben"],
    ["Die Lehrerin, die uns in Deutsch unterrichtet, lobte die Klasse.", "Lehrerin / unterrichtet"],
    ["Das Paket, das heute ankam, war sorgfältig verpackt.", "Paket / ankam"],
    ["Die Schüler, die am Wettbewerb teilnehmen, treffen sich um 8 Uhr.", "Schüler / teilnehmen"],
    ["Der Fluss, der durch unsere Stadt fließt, heißt Pegnitz.", "Fluss / fließt"],
    ["Das Lied, das im Radio lief, kennen fast alle auswendig.", "Lied / lief"],
    ["Mein Bruder, der in die fünfte Klasse geht, lernt jetzt Englisch.", "Bruder / geht"],
    ["Die Burg, die hoch über dem Tal liegt, kann man besichtigen.", "Burg / liegt"],
    ["Das Handy, das auf lautlos gestellt war, vibrierte auf dem Tisch.", "Handy / war"],
    ["Die Mannschaft, die das Finale gewann, feierte mit den Fans.", "Mannschaft / gewann"],
    ["Der Film, den wir im Kino sahen, hatte ein überraschendes Ende.", "Film / sahen"],
    ["Die Antwort, die Daniel gab, traf genau den Kern der Frage.", "Antwort / gab"],
    ["Das Schiff, das im Hafen anlegte, kam aus Hamburg.", "Schiff / anlegte"]
  ];

  const M04_S2_TEMPLATES = [
    (it) => ({ type: "mc", topic: "Eingeschobene Relativsätze", prompt: "Welcher Satz setzt die paarigen Kommas beim Einschub richtig?", options: [it[0], it[0].replace(/,([^,]+)$/, "$1"), it[0].replace(",", ""), it[0].replace(/,/g, "")], correct: 0, rule: `Eingeschobener Relativsatz braucht zwei Kommas (nach ${it[1]}).` }),
    (it) => ({ type: "mc", topic: "Eingeschobene Relativsätze", prompt: `Nach welchen beiden Wörtern stehen die Kommas? „${it[0].replace(/,/g, "")}“`, options: [it[1], "nur nach dem ersten Wort", "nur am Satzende", "gar keine Kommas"], correct: 0, rule: `Wie eine Klammer: Komma nach ${it[1]}.` }),
    (it) => ({ type: "mc", topic: "Eingeschobene Relativsätze", prompt: "Finde den fehlerfreien Satz mit Relativsatz:", options: [it[0], it[0].replace(/,/g, ""), it[0].replace(",", ""), it[0].replace(/,([^,]+)$/, "$1")], correct: 0, rule: "Beide Kommas vor und nach dem Einschub sind Pflicht." }),
    (it) => ({ type: "gap", topic: "Eingeschobene Relativsätze", prompt: `Schreibe den gesamten Satz mit beiden Kommas korrekt ab: „${it[0].replace(/,/g, "")}“`, answer: it[0], rule: `Paarige Kommas nach ${it[1]}.` }),
    (it) => ({ type: "mc", topic: "Eingeschobene Relativsätze", prompt: "Wo fehlt im folgenden Satz ein Komma? „" + it[0].replace(/,([^,]+)$/, "$1") + "“", options: [`nach „${it[1].split(" / ")[1]}“`, "vor dem Punkt", "nach dem ersten Wort", "nirgendwo"], correct: 0, rule: "Das schließende Komma am Ende des Relativsatzes darf nicht fehlen." }),
    (it) => ({ type: "mc", topic: "Eingeschobene Relativsätze", prompt: "Prüfe die Zeichensetzung des Einschubs:", options: [it[0], it[0].replace(",", ""), it[0].replace(/,([^,]+)$/, "$1"), it[0].replace(/,/g, "")], correct: 0, rule: "Vorderes und hinteres Komma schließen den Relativsatz ein." }),
    (it) => ({ type: "gap", topic: "Eingeschobene Relativsätze", prompt: `Ergänze die fehlenden Kommas im Satz: „${it[0].replace(/,/g, "")}“`, answer: it[0], rule: `Kommasetzung nach ${it[1]}.` }),
    (it) => ({ type: "mc", topic: "Eingeschobene Relativsätze", prompt: "Welche Variante ist im Diktat voll punktberechtigt?", options: [it[0], it[0].replace(/,/g, ""), it[0].replace(",", ""), it[0].replace(/,([^,]+)$/, "$1")], correct: 0, rule: "Paariges Komma bei eingeschobenem Relativsatz." }),
    (it) => ({ type: "mc", topic: "Eingeschobene Relativsätze", prompt: "Erkenne den richtig gesetzten Einschub:", options: [it[0], it[0].replace(/,([^,]+)$/, "$1"), it[0].replace(",", ""), it[0].replace(/,/g, "")], correct: 0, rule: `Einschub zwischen ${it[1]}.` }),
    (it) => ({ type: "gap", topic: "Eingeschobene Relativsätze", prompt: `Meistercheck Relativsatz: Schreibe korrekt: „${it[0].replace(/,/g, "")}“`, answer: it[0], rule: `Kommas nach ${it[1]}.` })
  ];

  const M04_S3_ITEMS = [
    ["Lukas trainiert jeden Tag, um beim Turnier eine Medaille zu gewinnen.", "vor „um“"],
    ["Sie verließ den Raum, ohne ein einziges Wort zu sagen.", "vor „ohne“"],
    ["Anstatt für die Arbeit zu lernen, spielte er stundenlang Computer.", "nach „lernen“"],
    ["Wir fahren mit dem Zug, um die Umwelt zu schonen.", "vor „um“"],
    ["Er löste die Aufgabe, ohne einen Taschenrechner zu benutzen.", "vor „ohne“"],
    ["Statt sich zu ärgern, versuchte Mia es einfach noch einmal.", "nach „ärgern“"],
    ["Ich freue mich darauf, dich bald wiederzusehen.", "vor „dich“"],
    ["Es ist wichtig, alle Regeln genau zu beachten.", "vor „alle“"],
    ["Daniel denkt daran, sein Sportzeug rechtzeitig einzupacken.", "vor „sein“"],
    ["Wir beeilten uns sehr, um den letzten Bus noch zu erreichen.", "vor „um“"],
    ["Ohne lange zu überlegen, sprang der Rettungsschwimmer ins Wasser.", "nach „überlegen“"],
    ["Sie half ihrer Freundin, anstatt selbst ins Kino zu gehen.", "vor „anstatt“"],
    ["Er hat die Absicht, im nächsten Jahr Gitarre zu lernen.", "vor „im“"],
    ["Es macht großen Spaß, im Team zusammenzuarbeiten.", "vor „im“"],
    ["Man braucht viel Geduld, um ein schwieriges Rätsel zu knacken.", "vor „um“"],
    ["Tim ging ins Bett, ohne vorher die Zähne zu putzen.", "vor „ohne“"],
    ["Wir nutzen die Pause, um frische Luft zu schnappen.", "vor „um“"],
    ["Anstatt zu meckern, packten alle kräftig mit an.", "nach „meckern“"],
    ["Ich bin stolz darauf, diesen langen Lauf geschafft zu haben.", "vor „diesen“"],
    ["Es gelang ihm, den Ball genau ins obere Eck zu schießen.", "vor „den“"],
    ["Sie öffnete leise die Tür, um niemanden aufzuwecken.", "vor „um“"],
    ["Er schrieb den Text ab, ohne auf die Kommas zu achten.", "vor „ohne“"],
    ["Wir planen fest, in den Ferien an die Nordsee zu fahren.", "vor „in“"],
    ["Es fällt mir leicht, neue Vokabeln auswendig zu lernen.", "vor „neue“"],
    ["Um pünktlich anzukommen, nahmen wir eine frühere Bahn.", "nach „anzukommen“"],
    ["Sie verabschiedete sich, ohne uns ihre neue Adresse zu nennen.", "vor „ohne“"],
    ["Er spart sein Taschengeld, um sich ein neues Mountainbike zu kaufen.", "vor „um“"],
    ["Statt im Haus zu sitzen, gingen wir bei Sonnenschein raus.", "nach „sitzen“"],
    ["Ich erinnere mich daran, dieses Buch schon gelesen zu haben.", "vor „dieses“"],
    ["Es ist verboten, während des Unterrichts das Handy zu nutzen.", "vor „während“"]
  ];

  const M04_S3_TEMPLATES = [
    (it) => ({ type: "mc", topic: "Infinitivgruppen", prompt: `Wo muss das Komma stehen? „${it[0].replace(",", "")}“`, options: [it[1], "Kein Komma nötig", "direkt vor „zu“", "am Satzanfang"], correct: 0, rule: "Erweiterte Infinitivgruppen mit Signalwort oder Verweiswort verlangen ein Komma." }),
    (it) => ({ type: "mc", topic: "Infinitivgruppen", prompt: "Welcher Satz setzt das Komma bei der Infinitivgruppe richtig?", options: [it[0], it[0].replace(",", ""), it[0].replace(" zu ", ", zu "), it[0].replace(",", ";")], correct: 0, rule: `Pflichtkomma ${it[1]}.` }),
    (it) => ({ type: "gap", topic: "Infinitivgruppen", prompt: `Schreibe den Satz mit dem richtigen Komma: „${it[0].replace(",", "")}“`, answer: it[0], rule: `Komma ${it[1]} setzen.` }),
    (it) => ({ type: "mc", topic: "Infinitivgruppen", prompt: "Finde die korrekte Zeichensetzung:", options: [it[0], it[0].replace(",", ""), it[0].replace(" zu ", ", zu "), it[0].replace(",", "") + ","], correct: 0, rule: "Infinitivgruppe mit Komma abtrennen." }),
    (it) => ({ type: "mc", topic: "Infinitivgruppen", prompt: `Prüfe den Satz: „${it[0].replace(",", "")}“ – Wo gehört das Komma hin?`, options: [it[1], "nirgendwo", "vor dem letzten Wort", "nach „zu“"], correct: 0, rule: `Das Komma steht ${it[1]}.` }),
    (it) => ({ type: "gap", topic: "Infinitivgruppen", prompt: `Setze das Komma an die richtige Stelle: „${it[0].replace(",", "")}“`, answer: it[0], rule: `Komma ${it[1]}.` }),
    (it) => ({ type: "mc", topic: "Infinitivgruppen", prompt: "Welche Variante ist fehlerfrei?", options: [it[0], it[0].replace(",", ""), it[0].replace(" zu ", ", zu "), it[0].replace(",", ":")], correct: 0, rule: "Korrekt abgetrennte Infinitivgruppe." }),
    (it) => ({ type: "mc", topic: "Infinitivgruppen", prompt: `Bestimme die Kommaposition: „${it[0].replace(",", "")}“`, options: [it[1], "kein Komma", "direkt nach dem ersten Wort", "direkt vor dem Punkt"], correct: 0, rule: `Das Komma gehört ${it[1]}.` }),
    (it) => ({ type: "gap", topic: "Infinitivgruppen", prompt: `Diktatübung Infinitivgruppe: „${it[0].replace(",", "")}“`, answer: it[0], rule: `Komma ${it[1]}.` }),
    (it) => ({ type: "mc", topic: "Infinitivgruppen", prompt: "Abschlusstest Infinitivgruppen: Wähle den richtigen Satz:", options: [it[0], it[0].replace(",", ""), it[0].replace(" zu ", ", zu "), it[0].replace(",", " -")], correct: 0, rule: "Komma bei erweiterter Infinitivgruppe." })
  ];

  // --------------------------------------------------------------------------
  // MODUL 5: Konjunktiv I – Indirekte Rede (k7-m05-s1, s2, s3)
  // --------------------------------------------------------------------------
  const M05_S1_ITEMS = [
    ["sein", "bin", "sei", "ist", "wäre", "Ich bin morgen im Training.", "Er sagt, er ___ morgen im Training."],
    ["haben", "habe", "habe", "hat", "hätte", "Ich habe keine Zeit.", "Sie sagt, sie ___ keine Zeit."],
    ["gehen", "gehe", "gehe", "geht", "ginge", "Ich gehe jetzt nach Hause.", "Tim sagt, er ___ jetzt nach Hause."],
    ["kommen", "komme", "komme", "kommt", "käme", "Ich komme gleich nach.", "Mia sagt, sie ___ gleich nach."],
    ["laufen", "laufe", "laufe", "läuft", "liefe", "Ich laufe jeden Tag fünf Kilometer.", "Er berichtet, er ___ jeden Tag fünf Kilometer."],
    ["fahren", "fahre", "fahre", "fährt", "führe", "Ich fahre am Freitag nach Berlin.", "Sie erklärt, sie ___ am Freitag nach Berlin."],
    ["sprechen", "spreche", "spreche", "spricht", "spräche", "Ich spreche morgen mit dem Direktor.", "Er betont, er ___ morgen mit dem Direktor."],
    ["lesen", "lese", "lese", "liest", "läse", "Ich lese gerade einen Krimi.", "Lena erzählt, sie ___ gerade einen Krimi."],
    ["schreiben", "schreibe", "schreibe", "schreibt", "schriebe", "Ich schreibe den Brief heute Abend.", "Jonas sagt, er ___ den Brief heute Abend."],
    ["geben", "gebe", "gebe", "gibt", "gäbe", "Ich gebe mein Bestes.", "Der Kapitän verspricht, er ___ sein Bestes."],
    ["nehmen", "nehme", "nehme", "nimmt", "nähme", "Ich nehme den nächsten Zug.", "Sie meldet, sie ___ den nächsten Zug."],
    ["sehen", "sehe", "sehe", "sieht", "sähe", "Ich sehe darin kein Problem.", "Der Trainer meint, er ___ darin kein Problem."],
    ["helfen", "helfe", "helfe", "hilft", "hälfe", "Ich helfe dir gerne beim Lernen.", "Anna sagt, sie ___ mir gerne beim Lernen."],
    ["treffen", "treffe", "treffe", "trifft", "träfe", "Ich treffe meinen Freund am Bahnhof.", "Er erzählt, er ___ seinen Freund am Bahnhof."],
    ["tragen", "trage", "trage", "trägt", "trüge", "Ich trage die Verantwortung.", "Der Sprecher erklärt, er ___ die Verantwortung."],
    ["schlafen", "schlafe", "schlafe", "schläft", "schliefe", "Ich schlafe am Wochenende lange.", "Tim gibt zu, er ___ am Wochenende lange."],
    ["halten", "halte", "halte", "hält", "hielte", "Ich halte den Plan für gut.", "Sie sagt, sie ___ den Plan für gut."],
    ["lassen", "lasse", "lasse", "lässt", "ließe", "Ich lasse mein Rad hier stehen.", "Er sagt, er ___ sein Rad hier stehen."],
    ["bleiben", "bleibe", "bleibe", "bleibt", "bliebe", "Ich bleibe heute Nachmittag hier.", "Mia sagt, sie ___ heute Nachmittag hier."],
    ["steigen", "steige", "steige", "steigt", "stiege", "Ich steige am Hauptbahnhof um.", "Er erklärt, er ___ am Hauptbahnhof um."],
    ["fliegen", "fliege", "fliege", "fliegt", "flöge", "Ich fliege im Sommer nach Spanien.", "Sie erzählt, sie ___ im Sommer nach Spanien."],
    ["ziehen", "ziehe", "ziehe", "zieht", "zöge", "Ich ziehe bald in eine neue Stadt.", "Jonas berichtet, er ___ bald in eine neue Stadt."],
    ["bieten", "biete", "biete", "bietet", "böte", "Ich biete meine Unterstützung an.", "Der Verein erklärt, er ___ seine Unterstützung an."],
    ["schließen", "schließe", "schließe", "schließt", "schlösse", "Ich schließe die Tür ab.", "Der Hausmeister sagt, er ___ die Tür ab."],
    ["beginnen", "beginne", "beginne", "beginnt", "begänne", "Ich beginne sofort mit der Arbeit.", "Sie sagt, sie ___ sofort mit der Arbeit."],
    ["gewinnen", "gewinne", "gewinne", "gewinnt", "gewänne", "Ich gewinne dieses Spiel bestimmt.", "Er behauptet, er ___ dieses Spiel bestimmt."],
    ["finden", "finde", "finde", "findet", "fände", "Ich finde die Lösung sehr logisch.", "Lena meint, sie ___ die Lösung sehr logisch."],
    ["singen", "singe", "singe", "singt", "sänge", "Ich singe im Schulchor mit.", "Sie erzählt, sie ___ im Schulchor mit."],
    ["wissen", "weiß", "wisse", "weiß", "wüsste", "Ich weiß die genaue Uhrzeit nicht.", "Er sagt, er ___ die genaue Uhrzeit nicht."],
    ["können", "kann", "könne", "kann", "könnte", "Ich kann den Text fehlerfrei lesen.", "Mia betont, sie ___ den Text fehlerfrei lesen."]
  ];

  const M05_S1_TEMPLATES = [
    (it) => ({ type: "mc", topic: "Konjunktiv I Bildung", prompt: `Direkt: „${it[5]}“ → ${it[6]}`, options: [it[2], it[3], it[4], it[0]], correct: 0, rule: `Präsensstamm von „${it[0]}“ + -e (3. Person Singular) = „${it[2]}“.` }),
    (it) => ({ type: "gap", topic: "Konjunktiv I Bildung", prompt: `Setze den Konjunktiv I von „${it[0]}“ ein: „${it[6]}“`, answer: it[2], rule: `3. Person Singular Konjunktiv I von „${it[0]}“ lautet „${it[2]}“.` }),
    (it) => ({ type: "mc", topic: "Konjunktiv I Bildung", prompt: `Wie lautet der Konjunktiv I (er/sie/es) von „${it[0]}“?`, options: [it[2], it[3], it[4], it[1] + "t"], correct: 0, rule: `Konjunktiv I: „er/sie/es ${it[2]}“.` }),
    (it) => ({ type: "mc", topic: "Konjunktiv I Bildung", prompt: `Forme in die indirekte Rede um: „${it[5]}“`, options: [it[6].replace("___", it[2]), it[6].replace("___", it[3]), it[6].replace("___", it[4]), it[6].replace("___", it[0])], correct: 0, rule: `Eindeutiger Konjunktiv I: „${it[2]}“.` }),
    (it) => ({ type: "gap", topic: "Konjunktiv I Bildung", prompt: `Indirekte Rede (${it[0]}): „${it[6]}“`, answer: it[2], rule: `Stamm + -e → „${it[2]}“.` }),
    (it) => ({ type: "mc", topic: "Konjunktiv I Bildung", prompt: `Welche Verbform verlangt die indirekte Rede? „${it[6]}“`, options: [it[2], it[3], it[4], it[0]], correct: 0, rule: `Konjunktiv I von „${it[0]}“ = „${it[2]}“.` }),
    (it) => ({ type: "mc", topic: "Konjunktiv I Bildung", prompt: `Korrigiere den Indikativ: „${it[6].replace("___", it[3])}“`, options: [it[2], it[3], it[4], "Kein Fehler"], correct: 0, rule: `Statt Indikativ „${it[3]}“ steht im Konjunktiv I „${it[2]}“.` }),
    (it) => ({ type: "gap", topic: "Konjunktiv I Bildung", prompt: `Ergänze den Konjunktiv I: „${it[6]}“`, answer: it[2], rule: `Konjunktiv I: „${it[2]}“.` }),
    (it) => ({ type: "mc", topic: "Konjunktiv I Bildung", prompt: `Wähle die richtige Konjunktiv-I-Form (${it[0]}):`, options: [`er ${it[2]}`, `er ${it[3]}`, `er ${it[4]}`, `er ${it[0]}`], correct: 0, rule: `3. Person Singular Konjunktiv I = „${it[2]}“.` }),
    (it) => ({ type: "gap", topic: "Konjunktiv I Bildung", prompt: `Abschlusstest Konjunktiv I: „${it[6]}“`, answer: it[2], rule: `Konjunktiv I von „${it[0]}“ = „${it[2]}“.` })
  ];

  const M05_S2_ITEMS = [
    ["kommen", "kommen", "kämen", "kamen", "Wir kommen pünktlich.", "Sie berichten, sie ___ pünktlich."],
    ["gehen", "gehen", "gingen", "gingen (Ind.)", "Wir gehen sofort los.", "Die Schüler sagen, sie ___ sofort los."],
    ["haben", "haben", "hätten", "hatten", "Wir haben genug Zeit.", "Sie erklären, sie ___ genug Zeit."],
    ["sein", "seien", "seien", "sind", "Wir sind schon bereit.", "Die Spieler melden, sie ___ schon bereit."],
    ["geben", "geben", "gäben", "gaben", "Wir geben nicht auf.", "Sie betonen, sie ___ nicht auf."],
    ["nehmen", "nehmen", "nähmen", "nahmen", "Wir nehmen den Bus.", "Sie sagen, sie ___ den Bus."],
    ["sehen", "sehen", "sähen", "sahen", "Wir sehen das genau so.", "Die Experten meinen, sie ___ das genau so."],
    ["lesen", "lesen", "läsen", "lasen", "Wir lesen den Text zweimal.", "Die Kinder erzählen, sie ___ den Text zweimal."],
    ["sprechen", "sprechen", "sprächen", "sprachen", "Wir sprechen morgen darüber.", "Sie sagen, sie ___ morgen darüber."],
    ["helfen", "helfen", "hälfen", "halfen", "Wir helfen beim Aufräumen.", "Die Freunde versprechen, sie ___ beim Aufräumen."],
    ["treffen", "treffen", "träfen", "trafen", "Wir treffen uns um 15 Uhr.", "Sie berichten, sie ___ sich um 15 Uhr."],
    ["tragen", "tragen", "trügen", "trugen", "Wir tragen die Kisten hoch.", "Sie sagen, sie ___ die Kisten hoch."],
    ["bleiben", "bleiben", "blieben", "blieben (Ind.)", "Wir bleiben noch etwas hier.", "Sie erklären, sie ___ noch etwas hier."],
    ["steigen", "steigen", "stiegen", "stiegen (Ind.)", "Wir steigen auf den Turm.", "Die Touristen sagen, sie ___ auf den Turm."],
    ["fliegen", "fliegen", "flögen", "flogen", "Wir fliegen nächste Woche ab.", "Sie melden, sie ___ nächste Woche ab."],
    ["ziehen", "ziehen", "zögen", "zogen", "Wir ziehen bald um.", "Die Nachbarn erzählen, sie ___ bald um."],
    ["bieten", "bieten", "böten", "boten", "Wir bieten neue Kurse an.", "Die Veranstalter erklären, sie ___ neue Kurse an."],
    ["schließen", "schließen", "schlössen", "schlossen", "Wir schließen um 18 Uhr.", "Die Verkäufer sagen, sie ___ um 18 Uhr."],
    ["beginnen", "beginnen", "begännen", "begannen", "Wir beginnen gleich mit der Probe.", "Die Musiker sagen, sie ___ gleich mit der Probe."],
    ["gewinnen", "gewinnen", "gewännen", "gewannen", "Wir gewinnen das Rückspiel.", "Die Spieler glauben, sie ___ das Rückspiel."],
    ["finden", "finden", "fänden", "fanden", "Wir finden den Vorschlag super.", "Alle sagen, sie ___ den Vorschlag super."],
    ["singen", "singen", "sängen", "sangen", "Wir singen drei Lieder.", "Die Kinder berichten, sie ___ drei Lieder."],
    ["wissen", "wissen", "wüssten", "wussten", "Wir wissen noch nichts Genaues.", "Die Zeugen sagen, sie ___ noch nichts Genaues."],
    ["können", "können", "könnten", "konnten", "Wir können das Rätsel lösen.", "Sie behaupten, sie ___ das Rätsel lösen."],
    ["müssen", "müssen", "müssten", "mussten", "Wir müssen noch viel üben.", "Die Schüler geben zu, sie ___ noch viel üben."],
    ["dürfen", "dürfen", "dürften", "durften", "Wir dürfen heute früher gehen.", "Sie freuen sich, sie ___ heute früher gehen."],
    ["bringen", "bringen", "brächten", "brachten", "Wir bringen Kuchen mit.", "Die Eltern versprechen, sie ___ Kuchen mit."],
    ["denken", "denken", "dächten", "dachten", "Wir denken darüber nach.", "Sie sagen, sie ___ darüber nach."],
    ["fahren", "fahren", "führen", "fuhren", "Wir fahren mit dem Rad.", "Die Kinder erzählen, sie ___ mit dem Rad."],
    ["laufen", "laufen", "liefen", "liefen (Ind.)", "Wir laufen zum Sportplatz.", "Sie melden, sie ___ zum Sportplatz."]
  ];

  const M05_S2_TEMPLATES = [
    (it) => ({ type: "mc", topic: "Ersatzform Konjunktiv II", prompt: `Direkt: „${it[4]}“ → ${it[5]}`, options: [it[2], it[1] + " (Indikativ)", it[3], it[0]], correct: 0, rule: `Da Konjunktiv I und Indikativ im Plural gleich sind, nutzt man die Ersatzform „${it[2]}“.` }),
    (it) => ({ type: "gap", topic: "Ersatzform Konjunktiv II", prompt: `Setze die eindeutige Ersatzform für „${it[0]}“ ein: „${it[5]}“`, answer: it[2], rule: `Plural-Ersatzform von „${it[0]}“ = „${it[2]}“.` }),
    (it) => ({ type: "mc", topic: "Ersatzform Konjunktiv II", prompt: `Welche Form vermeidet im Plural die Verwechslung mit dem Indikativ? (${it[0]})`, options: [it[2], it[1], it[3], "würde " + it[0]], correct: 0, rule: `Echte Ersatzform im Konjunktiv II: „${it[2]}“.` }),
    (it) => ({ type: "mc", topic: "Ersatzform Konjunktiv II", prompt: `Wandle in die indirekte Rede um: „${it[4]}“`, options: [it[5].replace("___", it[2]), it[5].replace("___", it[1]), it[5].replace("___", it[3]), it[4]], correct: 0, rule: `Ersatzform „${it[2]}“ macht die indirekte Rede eindeutig.` }),
    (it) => ({ type: "gap", topic: "Ersatzform Konjunktiv II", prompt: `Indirekte Rede Plural (${it[0]}): „${it[5]}“`, answer: it[2], rule: `Ersatzform: „${it[2]}“.` }),
    (it) => ({ type: "mc", topic: "Ersatzform Konjunktiv II", prompt: `Wähle die stilistisch beste Konjunktiv-Form: „${it[5]}“`, options: [it[2], it[1], it[3], it[0]], correct: 0, rule: `Starke/unregelmäßige Ersatzform: „${it[2]}“.` }),
    (it) => ({ type: "mc", topic: "Ersatzform Konjunktiv II", prompt: `Korrigiere den Indikativ im Bericht: „${it[5].replace("___", it[1])}“`, options: [it[2], it[1], it[3], "Kein Fehler"], correct: 0, rule: `Im Plural weicht man auf „${it[2]}“ aus.` }),
    (it) => ({ type: "gap", topic: "Ersatzform Konjunktiv II", prompt: `Ergänze die Ersatzform: „${it[5]}“`, answer: it[2], rule: `Ersatzform von „${it[0]}“ = „${it[2]}“.` }),
    (it) => ({ type: "mc", topic: "Ersatzform Konjunktiv II", prompt: `Welche Verbform ist hier eindeutig Konjunktiv?`, options: [`sie ${it[2]}`, `sie ${it[1]}`, `sie ${it[3]}`, `wir ${it[1]}`], correct: 0, rule: `„sie ${it[2]}“ ist die eindeutige Ersatzform.` }),
    (it) => ({ type: "gap", topic: "Ersatzform Konjunktiv II", prompt: `Abschluss-Check Ersatzform: „${it[5]}“`, answer: it[2], rule: `Ersatzform: „${it[2]}“.` })
  ];

  const M05_S3_ITEMS = [
    ["habe", "hat", "hätte", "Die Trainerin erklärt, sie ___ einen neuen Spielplan entworfen."],
    ["sei", "ist", "wäre", "Der Zeuge berichtet, der Radfahrer ___ bei Grün gefahren."],
    ["habe", "hat", "hätte", "Tim erzählt, er ___ das Buch schon zweimal gelesen."],
    ["sei", "ist", "wäre", "Die Zeitung meldet, der Zug ___ pünktlich eingetroffen."],
    ["habe", "hat", "hätte", "Mia sagt, sie ___ alle Aufgaben allein gelöst."],
    ["sei", "ist", "wäre", "Er gibt an, er ___ erst gegen 20 Uhr zurückgekehrt."],
    ["habe", "hat", "hätte", "Der Zeuge sagt aus, er ___ nichts Verdächtiges bemerkt."],
    ["sei", "ist", "wäre", "Sie berichtet, die Wanderung ___ sehr anstrengend gewesen."],
    ["habe", "hat", "hätte", "Jonas betont, er ___ die Wahrheit gesagt."],
    ["sei", "ist", "wäre", "Der Arzt erklärt, das Fieber ___ bereits gesunken."],
    ["habe", "hat", "hätte", "Lena erzählt, sie ___ ihren Schlüssel im Klassenzimmer gefunden."],
    ["sei", "ist", "wäre", "Die Polizei teilt mit, der Sturm ___ ohne Schäden vorübergezogen."],
    ["habe", "hat", "hätte", "Der Autor schreibt, er ___ drei Jahre an dem Roman gearbeitet."],
    ["sei", "ist", "wäre", "Sie sagt, ihr Bruder ___ schon vor einer Stunde losgegangen."],
    ["habe", "hat", "hätte", "Er behauptet, er ___ den Brief rechtzeitig abgeschickt."],
    ["sei", "ist", "wäre", "Der Kapitän erklärt, das Schiff ___ sicher im Hafen eingelaufen."],
    ["habe", "hat", "hätte", "Die Schülerin berichtet, sie ___ ein tolles Experiment beobachtet."],
    ["sei", "ist", "wäre", "Er meint, der Fehler ___ nur aus Eile passiert."],
    ["habe", "hat", "hätte", "Der Sprecher betont, man ___ alle Möglichkeiten geprüft."],
    ["sei", "ist", "wäre", "Mia sagt, sie ___ gestern sehr früh eingeschlafen."],
    ["habe", "hat", "hätte", "Tim gibt zu, er ___ den Termin völlig vergessen."],
    ["sei", "ist", "wäre", "Die Lehrerin lobt, die Klasse ___ gut vorangekommen."],
    ["habe", "hat", "hätte", "Er erklärt, er ___ den Weg sofort wiedererkannt."],
    ["sei", "ist", "wäre", "Sie meldet, der Paketbote ___ gerade eben geklingelt."],
    ["habe", "hat", "hätte", "Der Forscher berichtet, sein Team ___ eine neue Art entdeckt."],
    ["sei", "ist", "wäre", "Jonas sagt, er ___ mit dem Ergebnis sehr zufrieden gewesen."],
    ["habe", "hat", "hätte", "Sie versichert, sie ___ niemandem etwas verraten."],
    ["sei", "ist", "wäre", "Der Bote erklärt, er ___ sofort losgefahren."],
    ["habe", "hat", "hätte", "Lena sagt, sie ___ das Gedicht komplett auswendig gelernt."],
    ["sei", "ist", "wäre", "Er berichtet, der Gipfel ___ in dichten Nebel gehüllt gewesen."]
  ];

  const M05_S3_TEMPLATES = [
    (it) => ({ type: "mc", topic: "Indirekte Rede Vergangenheit", prompt: `Ergänze das Hilfsverb im Konjunktiv I: „${it[3]}“`, options: [it[0], it[1], it[2], "wird"], correct: 0, rule: `Vergangenheit in der indirekten Rede: „${it[0]}“ + Partizip II.` }),
    (it) => ({ type: "gap", topic: "Indirekte Rede Vergangenheit", prompt: `Setze „habe“ oder „sei“ ein: „${it[3]}“`, answer: it[0], rule: `Konjunktiv I Hilfsverb: „${it[0]}“ + Partizip II.` }),
    (it) => ({ type: "mc", topic: "Indirekte Rede Vergangenheit", prompt: `Welche Form gehört in einen sachlichen Bericht? „${it[3]}“`, options: [it[0], it[1], it[2], "war"], correct: 0, rule: `Indirekte Rede im Bericht verlangt „${it[0]}“.` }),
    (it) => ({ type: "mc", topic: "Indirekte Rede Vergangenheit", prompt: `Korrigiere den Indikativ: „${it[3].replace("___", it[1])}“`, options: [it[0], it[1], it[2], "Kein Fehler"], correct: 0, rule: `Statt Indikativ „${it[1]}“ steht im Konjunktiv I „${it[0]}“.` }),
    (it) => ({ type: "gap", topic: "Indirekte Rede Vergangenheit", prompt: `Ergänze korrekt (habe / sei): „${it[3]}“`, answer: it[0], rule: `Perfekt in der indirekten Rede = „${it[0]}“ + Partizip II.` }),
    (it) => ({ type: "mc", topic: "Indirekte Rede Vergangenheit", prompt: `Wähle die standardsprachliche Konjunktiv-I-Form: „${it[3]}“`, options: [it[0], it[1], it[2], "hatte"], correct: 0, rule: `Konjunktiv I von haben/sein: „${it[0]}“.` }),
    (it) => ({ type: "mc", topic: "Indirekte Rede Vergangenheit", prompt: `Prüfe den Berichtssatz: „${it[3]}“`, options: [it[0], it[1], it[2], "wurde"], correct: 0, rule: `Richtiges Hilfsverb im Konjunktiv I: „${it[0]}“.` }),
    (it) => ({ type: "gap", topic: "Indirekte Rede Vergangenheit", prompt: `Diktat-Check Indirekte Rede: „${it[3]}“`, answer: it[0], rule: `Konjunktiv I: „${it[0]}“.` }),
    (it) => ({ type: "mc", topic: "Indirekte Rede Vergangenheit", prompt: "Welcher Satz steht korrekt im Konjunktiv I der Vergangenheit?", options: [it[3].replace("___", it[0]), it[3].replace("___", it[1]), it[3].replace("___", it[2]), it[3].replace("___", "hatte")], correct: 0, rule: `Korrekt mit „${it[0]}“.` }),
    (it) => ({ type: "gap", topic: "Indirekte Rede Vergangenheit", prompt: `Abschlussübung Berichte: „${it[3]}“`, answer: it[0], rule: `Konjunktiv I Hilfsverb: „${it[0]}“.` })
  ];

  // Alle 18 Unterthemen von Modul 1–5 registrieren (je 300 Aufgaben)
  window.TRAINING_BANKS["k7-m01-s1"] = build300("k7-m01-s1", M01_S1_ITEMS, M01_S1_TEMPLATES);
  window.TRAINING_BANKS["k7-m01-s2"] = build300("k7-m01-s2", M01_S2_ITEMS, M01_S2_TEMPLATES);
  window.TRAINING_BANKS["k7-m01-s3"] = build300("k7-m01-s3", M01_S3_ITEMS, M01_S3_TEMPLATES);
  window.TRAINING_BANKS["k7-m01-s4"] = buildTiered300("k7-m01-s4", "Partikel + Verb", M01_S4_TIERS);

  window.TRAINING_BANKS["k7-m02-s1"] = build300("k7-m02-s1", M02_S1_ITEMS, M02_S1_TEMPLATES);
  window.TRAINING_BANKS["k7-m02-s2"] = build300("k7-m02-s2", M02_S2_ITEMS, M02_S2_TEMPLATES);
  window.TRAINING_BANKS["k7-m02-s3"] = build300("k7-m02-s3", M02_S3_ITEMS, M02_S3_TEMPLATES);

  window.TRAINING_BANKS["k7-m03-s1"] = build300("k7-m03-s1", M03_S1_ITEMS, M03_S1_TEMPLATES);
  window.TRAINING_BANKS["k7-m03-s2"] = build300("k7-m03-s2", M03_S2_ITEMS, M03_S2_TEMPLATES);
  window.TRAINING_BANKS["k7-m03-s3"] = build300("k7-m03-s3", M03_S3_ITEMS, M03_S3_TEMPLATES);

  window.TRAINING_BANKS["k7-m04-s1"] = build300("k7-m04-s1", M04_S1_ITEMS, M04_S1_TEMPLATES);
  window.TRAINING_BANKS["k7-m04-s2"] = build300("k7-m04-s2", M04_S2_ITEMS, M04_S2_TEMPLATES);
  window.TRAINING_BANKS["k7-m04-s3"] = build300("k7-m04-s3", M04_S3_ITEMS, M04_S3_TEMPLATES);
  window.TRAINING_BANKS["k7-m04-s4"] = buildTiered300("k7-m04-s4", "Appositionen & Erläuterungen", M04_S4_TIERS);
  window.TRAINING_BANKS["k7-m04-s5"] = buildTiered300("k7-m04-s5", "Apostroph", M04_S5_TIERS);

  window.TRAINING_BANKS["k7-m05-s1"] = build300("k7-m05-s1", M05_S1_ITEMS, M05_S1_TEMPLATES);
  window.TRAINING_BANKS["k7-m05-s2"] = build300("k7-m05-s2", M05_S2_ITEMS, M05_S2_TEMPLATES);
  window.TRAINING_BANKS["k7-m05-s3"] = build300("k7-m05-s3", M05_S3_ITEMS, M05_S3_TEMPLATES);
})();

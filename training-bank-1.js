// ============================================================================
// Daniel DeutschCoach · Trainingsbank 1 (Klasse 7, Module 1–5)
// 15 Unterthemen × 300 Aufgaben = 4.500 Aufgaben (30 Trainings à 10 Fragen)
// ============================================================================

(function () {
  "use strict";

  window.TRAINING_BANKS = window.TRAINING_BANKS || {};

  function build300(subId, items, templates) {
    const out = [];
    for (let t = 0; t < templates.length; t++) {
      for (let i = 0; i < items.length; i++) {
        const q = templates[t](items[i], i, t);
        if (q.type === "mc" && Array.isArray(q.options)) {
          const correctOption = q.options[q.correct];
          q.options = Array.from(new Set(q.options));
          q.correct = q.options.indexOf(correctOption);
        }
        q.id = `${subId}_r${t * 3 + Math.floor(i / 10) + 1}_q${(i % 10) + 1}`;
        out.push(q);
      }
    }
    return out;
  }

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

  // Alle 15 Unterthemen von Modul 1–5 registrieren (je 300 Aufgaben)
  window.TRAINING_BANKS["k7-m01-s1"] = build300("k7-m01-s1", M01_S1_ITEMS, M01_S1_TEMPLATES);
  window.TRAINING_BANKS["k7-m01-s2"] = build300("k7-m01-s2", M01_S2_ITEMS, M01_S2_TEMPLATES);
  window.TRAINING_BANKS["k7-m01-s3"] = build300("k7-m01-s3", M01_S3_ITEMS, M01_S3_TEMPLATES);

  window.TRAINING_BANKS["k7-m02-s1"] = build300("k7-m02-s1", M02_S1_ITEMS, M02_S1_TEMPLATES);
  window.TRAINING_BANKS["k7-m02-s2"] = build300("k7-m02-s2", M02_S2_ITEMS, M02_S2_TEMPLATES);
  window.TRAINING_BANKS["k7-m02-s3"] = build300("k7-m02-s3", M02_S3_ITEMS, M02_S3_TEMPLATES);

  window.TRAINING_BANKS["k7-m03-s1"] = build300("k7-m03-s1", M03_S1_ITEMS, M03_S1_TEMPLATES);
  window.TRAINING_BANKS["k7-m03-s2"] = build300("k7-m03-s2", M03_S2_ITEMS, M03_S2_TEMPLATES);
  window.TRAINING_BANKS["k7-m03-s3"] = build300("k7-m03-s3", M03_S3_ITEMS, M03_S3_TEMPLATES);

  window.TRAINING_BANKS["k7-m04-s1"] = build300("k7-m04-s1", M04_S1_ITEMS, M04_S1_TEMPLATES);
  window.TRAINING_BANKS["k7-m04-s2"] = build300("k7-m04-s2", M04_S2_ITEMS, M04_S2_TEMPLATES);
  window.TRAINING_BANKS["k7-m04-s3"] = build300("k7-m04-s3", M04_S3_ITEMS, M04_S3_TEMPLATES);

  window.TRAINING_BANKS["k7-m05-s1"] = build300("k7-m05-s1", M05_S1_ITEMS, M05_S1_TEMPLATES);
  window.TRAINING_BANKS["k7-m05-s2"] = build300("k7-m05-s2", M05_S2_ITEMS, M05_S2_TEMPLATES);
  window.TRAINING_BANKS["k7-m05-s3"] = build300("k7-m05-s3", M05_S3_ITEMS, M05_S3_TEMPLATES);
})();

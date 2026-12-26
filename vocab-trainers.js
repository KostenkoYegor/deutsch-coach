(function () {
  "use strict";

  const THEMES = {
    school: "Schule & Lernen",
    language: "Sprache & Kommunikation",
    thinking: "Denken & Analyse",
    feelings: "Gefühle & Beziehungen",
    society: "Gesellschaft & Politik",
    economy: "Wirtschaft & Handel",
    nature: "Natur & Tiere",
    media: "Medien & Journalismus",
    health: "Körper & Gesundheit",
    everyday: "Alltag & Familie",
    travel: "Reisen, Verkehr & Geografie",
    culture: "Kultur & Kunst",
    change: "Zeit, Menge & Veränderung",
    grammar: "Konnektoren, Präpositionen & Satzbau",
    housing: "Wohnen & Mietrecht",
    authorities: "Behörden & Bürokratie",
    work: "Arbeit & Bewerbung",
    finance: "Finanzen & Bankwesen",
    industry: "Technik & Industrie",
    character: "Charakter & Eigenschaften",
    science: "Hochschule & Wissenschaft",
    literature: "Literatur & Text",
    planning: "Planen, Handeln & Entscheiden",
    environment: "Umwelt, Energie & Klima",
    digital: "Digitales & Informatik",
    sport: "Sport & Freizeit",
    history: "Geschichte & Zeitgeschichte",
    law: "Recht, Justiz & Grundrechte",
    mechanics: "Werkstoffkunde & Mechanik",
    career: "Bewerbung & Karriere",
    pronouns: "Pronomen & Begleiter",
    idioms: "Redewendungen & Sprichwörter"
  };

  const PREPOSITION_VERBS = [
    ["sich freuen", "auf", "Akkusativ", "Ich freue mich sehr ___ die kommenden Sommerferien.", "feelings", "Bei Vorfreude steht auf + Akkusativ."],
    ["sich freuen", "über", "Akkusativ", "Mia freut sich ___ das schöne Geschenk.", "feelings", "Über bezeichnet den Anlass der Freude: über + Akkusativ."],
    ["warten", "auf", "Akkusativ", "Wir warten schon ___ den Bus.", "travel", "warten auf + Akkusativ."],
    ["denken", "an", "Akkusativ", "Denkst du oft ___ deine Freunde?", "thinking", "denken an + Akkusativ."],
    ["träumen", "von", "Dativ", "Er träumt ___ einer Reise nach Berlin.", "travel", "träumen von + Dativ."],
    ["teilnehmen", "an", "Dativ", "Unsere Klasse nimmt ___ einem Vorlesewettbewerb teil.", "school", "teilnehmen an + Dativ."],
    ["sich interessieren", "für", "Akkusativ", "Daniel interessiert sich ___ Geschichte.", "culture", "sich interessieren für + Akkusativ."],
    ["abhängen", "von", "Dativ", "Der Ausflug hängt ___ dem Wetter ab.", "nature", "abhängen von + Dativ."],
    ["sich erinnern", "an", "Akkusativ", "Ich erinnere mich gern ___ unseren letzten Ausflug.", "everyday", "sich erinnern an + Akkusativ."],
    ["bitten", "um", "Akkusativ", "Die Schülerin bittet den Lehrer ___ Hilfe.", "school", "bitten um + Akkusativ."],
    ["zweifeln", "an", "Dativ", "Niemand zweifelt ___ seiner Ehrlichkeit.", "thinking", "zweifeln an + Dativ."],
    ["gehören", "zu", "Dativ", "Dieses Kapitel gehört ___ dem zweiten Teil.", "grammar", "gehören zu + Dativ."],
    ["leiden", "unter", "Dativ", "Die Pflanzen leiden ___ der großen Hitze.", "nature", "leiden unter + Dativ."],
    ["achten", "auf", "Akkusativ", "Achte bitte ___ den Verkehr.", "travel", "achten auf + Akkusativ."],
    ["sich kümmern", "um", "Akkusativ", "Lena kümmert sich ___ ihren kleinen Bruder.", "everyday", "sich kümmern um + Akkusativ."],
    ["verzichten", "auf", "Akkusativ", "Wir verzichten heute ___ das Auto.", "nature", "verzichten auf + Akkusativ."],
    ["warnen", "vor", "Dativ", "Die Wetter-App warnt ___ dem starken Sturm.", "nature", "warnen vor + Dativ."],
    ["bestehen", "aus", "Dativ", "Das Team besteht ___ fünf Spielerinnen.", "health", "bestehen aus + Dativ beschreibt die Zusammensetzung."],
    ["bestehen", "auf", "Dativ", "Sie besteht ___ ihrem Recht.", "society", "bestehen auf + Dativ bedeutet: etwas bestimmt verlangen."],
    ["sich ärgern", "über", "Akkusativ", "Paul ärgert sich ___ den verlorenen Schlüssel.", "feelings", "sich ärgern über + Akkusativ."],
    ["sich bedanken", "für", "Akkusativ", "Wir bedanken uns ___ deine Nachricht.", "language", "sich bedanken für + Akkusativ."],
    ["sich bedanken", "bei", "Dativ", "Ich bedanke mich ___ meiner Nachbarin.", "everyday", "sich bedanken bei + Dativ nennt die Person."],
    ["sich beschweren", "über", "Akkusativ", "Die Gäste beschweren sich ___ das kalte Essen.", "everyday", "sich beschweren über + Akkusativ nennt den Grund."],
    ["sich beschweren", "bei", "Dativ", "Er beschwert sich ___ dem Trainer.", "health", "sich beschweren bei + Dativ nennt die Ansprechperson."],
    ["sich bewerben", "um", "Akkusativ", "Mara bewirbt sich ___ einen Ferienjob.", "work", "sich bewerben um + Akkusativ."],
    ["sich beschäftigen", "mit", "Dativ", "Wir beschäftigen uns ___ dem Klimawandel.", "nature", "sich beschäftigen mit + Dativ."],
    ["sich entscheiden", "für", "Akkusativ", "Ich entscheide mich ___ das blaue Heft.", "thinking", "sich entscheiden für + Akkusativ."],
    ["sich entscheiden", "gegen", "Akkusativ", "Sie entscheidet sich ___ den gefährlichen Weg.", "thinking", "sich entscheiden gegen + Akkusativ."],
    ["sich entschuldigen", "für", "Akkusativ", "Er entschuldigt sich ___ den Fehler.", "feelings", "sich entschuldigen für + Akkusativ nennt den Anlass."],
    ["sich entschuldigen", "bei", "Dativ", "Sie entschuldigt sich ___ ihrer Freundin.", "everyday", "sich entschuldigen bei + Dativ nennt die Person."],
    ["sich erinnern", "an", "Akkusativ", "Erinnerst du dich ___ den ersten Schultag?", "school", "sich erinnern an + Akkusativ."],
    ["sich erkundigen", "nach", "Dativ", "Wir erkundigen uns ___ dem Weg zum Museum.", "travel", "sich erkundigen nach + Dativ."],
    ["sich freuen", "auf", "Akkusativ", "Die Kinder freuen sich ___ das Schulfest.", "school", "Bei einem Ereignis in der Zukunft: auf + Akkusativ."],
    ["sich gewöhnen", "an", "Akkusativ", "Ich gewöhne mich langsam ___ den neuen Stundenplan.", "school", "sich gewöhnen an + Akkusativ."],
    ["sich kümmern", "um", "Akkusativ", "Der Hausmeister kümmert sich ___ die Pflanzen.", "everyday", "sich kümmern um + Akkusativ."],
    ["sich vorbereiten", "auf", "Akkusativ", "Wir bereiten uns ___ die Klassenarbeit vor.", "school", "sich vorbereiten auf + Akkusativ."],
    ["sich wundern", "über", "Akkusativ", "Ich wundere mich ___ die seltsame Nachricht.", "feelings", "sich wundern über + Akkusativ."],
    ["anfangen", "mit", "Dativ", "Die Gruppe fängt ___ der ersten Aufgabe an.", "school", "anfangen mit + Dativ."],
    ["aufhören", "mit", "Dativ", "Bitte hör ___ dem Lärm auf.", "everyday", "aufhören mit + Dativ."],
    ["aufpassen", "auf", "Akkusativ", "Die Kinder passen ___ den Hund auf.", "everyday", "aufpassen auf + Akkusativ."],
    ["sich verlassen", "auf", "Akkusativ", "Du kannst dich ___ deine Freunde verlassen.", "feelings", "sich verlassen auf + Akkusativ."],
    ["sich wenden", "an", "Akkusativ", "Wende dich ___ die Schulsprecherin.", "school", "sich wenden an + Akkusativ."],
    ["fragen", "nach", "Dativ", "Der Tourist fragt ___ dem Bahnhof.", "travel", "fragen nach + Dativ."],
    ["suchen", "nach", "Dativ", "Die Forscher suchen ___ einer Lösung.", "thinking", "suchen nach + Dativ."],
    ["riechen", "nach", "Dativ", "Die Küche riecht ___ frischem Brot.", "everyday", "riechen nach + Dativ."],
    ["schmecken", "nach", "Dativ", "Die Soße schmeckt ___ Knoblauch.", "everyday", "schmecken nach + Dativ."],
    ["sprechen", "mit", "Dativ", "Ich spreche ___ meiner Lehrerin.", "school", "sprechen mit + Dativ nennt die Person."],
    ["sprechen", "über", "Akkusativ", "Wir sprechen ___ den neuen Film.", "culture", "sprechen über + Akkusativ nennt das Thema."],
    ["erzählen", "von", "Dativ", "Opa erzählt ___ seiner Kindheit.", "culture", "erzählen von + Dativ."],
    ["berichten", "über", "Akkusativ", "Die Zeitung berichtet ___ das Fußballturnier.", "digital", "berichten über + Akkusativ."],
    ["hoffen", "auf", "Akkusativ", "Alle hoffen ___ gutes Wetter.", "nature", "hoffen auf + Akkusativ."],
    ["lachen", "über", "Akkusativ", "Die Kinder lachen ___ den lustigen Witz.", "feelings", "lachen über + Akkusativ."],
    ["kämpfen", "für", "Akkusativ", "Viele Menschen kämpfen ___ saubere Flüsse.", "nature", "kämpfen für + Akkusativ."],
    ["kämpfen", "gegen", "Akkusativ", "Die Mannschaft kämpft ___ den Abstieg.", "health", "kämpfen gegen + Akkusativ."],
    ["protestieren", "gegen", "Akkusativ", "Die Jugendlichen protestieren ___ die geplante Abholzung.", "society", "protestieren gegen + Akkusativ."],
    ["sich schützen", "vor", "Dativ", "Wir schützen uns ___ der starken Sonne.", "health", "sich schützen vor + Dativ."],
    ["sich sehnen", "nach", "Dativ", "Nach der Reise sehnen wir uns ___ Ruhe.", "feelings", "sich sehnen nach + Dativ."],
    ["sich streiten", "mit", "Dativ", "Er streitet sich ___ seinem Bruder.", "everyday", "sich streiten mit + Dativ nennt die Person."],
    ["sich streiten", "über", "Akkusativ", "Sie streiten sich ___ das letzte Stück Kuchen.", "everyday", "sich streiten über + Akkusativ nennt den Streitpunkt."],
    ["sich unterhalten", "mit", "Dativ", "Daniel unterhält sich ___ seinem Freund.", "language", "sich unterhalten mit + Dativ."],
    ["sich unterhalten", "über", "Akkusativ", "Wir unterhalten uns ___ das Buch.", "culture", "sich unterhalten über + Akkusativ."],
    ["sich bedanken", "für", "Akkusativ", "Die Klasse bedankt sich ___ die spannende Führung.", "school", "sich bedanken für + Akkusativ."],
    ["sich einsetzen", "für", "Akkusativ", "Sie setzt sich ___ den Tierschutz ein.", "nature", "sich einsetzen für + Akkusativ."],
    ["sich entscheiden", "für", "Akkusativ", "Die Gruppe entscheidet sich ___ den kurzen Wanderweg.", "travel", "sich entscheiden für + Akkusativ."],
    ["sich konzentrieren", "auf", "Akkusativ", "Konzentriere dich ___ die wichtige Aufgabe.", "school", "sich konzentrieren auf + Akkusativ."],
    ["sich erkundigen", "bei", "Dativ", "Ich erkundige mich ___ der Information.", "travel", "sich erkundigen bei + Dativ nennt die Stelle oder Person."],
    ["leiden", "an", "Dativ", "Der Sportler leidet ___ einer Erkältung.", "health", "leiden an + Dativ bezeichnet eine Krankheit."],
    ["abhängen", "von", "Dativ", "Der Erfolg hängt ___ guter Zusammenarbeit ab.", "work", "abhängen von + Dativ."],
    ["sich verabschieden", "von", "Dativ", "Wir verabschieden uns ___ unseren Gästen.", "everyday", "sich verabschieden von + Dativ."],
    ["sich fürchten", "vor", "Dativ", "Das kleine Kind fürchtet sich ___ dem Gewitter.", "nature", "sich fürchten vor + Dativ."],
    ["sich beschäftigen", "mit", "Dativ", "Die Klasse beschäftigt sich ___ einer Ballade.", "grammar", "sich beschäftigen mit + Dativ."],
    ["gehören", "zu", "Dativ", "Der Schluss gehört ___ einer guten Geschichte.", "language", "gehören zu + Dativ."],
    ["beitragen", "zu", "Dativ", "Jeder kann ___ einer sauberen Umwelt beitragen.", "nature", "beitragen zu + Dativ."]
  ].map(([verb, preposition, kasus, sentence, theme, hint], index) => {
    const startsWithVowel = /^[aeiouäöü]/i.test(preposition);
    const stem = `${startsWithVowel ? "r" : ""}${preposition}`;
    return {
      id: `prep-${index + 1}`,
      verb,
      preposition,
      kasus,
      sentence,
      hint,
      themeCategory: THEMES[theme],
      daForm: `da${stem}`,
      woForm: `wo${stem}`
    };
  });

  const IRREGULAR_GROUPS = [
    ["Schule & Lernen", [
      ["sein", "ist", "war", "gewesen", "ist", "existieren oder sich an einem Ort befinden", "Er ist heute in der Schule.", "school"],
      ["haben", "hat", "hatte", "gehabt", "hat", "etwas besitzen oder erleben", "Sie hat ein neues Wörterbuch.", "school"],
      ["werden", "wird", "wurde", "geworden", "ist", "sich verändern oder zu etwas entwickeln", "Der Himmel wird am Abend dunkel.", "change"],
      ["können", "kann", "konnte", "gekonnt", "hat", "fähig oder in der Lage sein", "Er kann die Aufgabe allein lösen.", "school"],
      ["dürfen", "darf", "durfte", "gedurft", "hat", "die Erlaubnis haben", "Die Klasse darf heute früher gehen.", "school"],
      ["müssen", "muss", "musste", "gemusst", "hat", "verpflichtet sein oder etwas brauchen", "Mia muss noch ihre Hausaufgaben machen.", "school"],
      ["sollen", "soll", "sollte", "gesollt", "hat", "einen Auftrag oder Rat bekommen", "Er soll das Buch morgen zurückbringen.", "school"],
      ["wollen", "will", "wollte", "gewollt", "hat", "etwas beabsichtigen", "Er will am Wettbewerb teilnehmen.", "school"],
      ["mögen", "mag", "mochte", "gemocht", "hat", "etwas gernhaben", "Sie mag spannende Geschichten.", "feelings"],
      ["kennen", "kennt", "kannte", "gekannt", "hat", "mit jemandem oder etwas vertraut sein", "Daniel kennt den Weg zur Bibliothek.", "school"],
      ["beginnen", "beginnt", "begann", "begonnen", "hat", "anfangen; starten", "Der Unterricht beginnt um acht Uhr.", "school"],
      ["lesen", "liest", "las", "gelesen", "hat", "einen Text mit den Augen aufnehmen", "Sie liest jeden Abend ein Kapitel.", "school"],
      ["schreiben", "schreibt", "schrieb", "geschrieben", "hat", "Buchstaben oder Texte verfassen", "Er schreibt einen Brief an seine Lehrerin.", "school"],
      ["sprechen", "spricht", "sprach", "gesprochen", "hat", "Worte sagen; sich unterhalten", "Die Klasse spricht über die Ballade.", "language"],
      ["wissen", "weiß", "wusste", "gewusst", "hat", "Kenntnis von etwas haben", "Daniel weiß die richtige Antwort.", "thinking"],
      ["helfen", "hilft", "half", "geholfen", "hat", "jemandem Unterstützung geben", "Mia hilft ihrem Bruder bei den Hausaufgaben.", "school"],
      ["empfehlen", "empfiehlt", "empfahl", "empfohlen", "hat", "einen guten Rat geben", "Der Lehrer empfiehlt ein spannendes Buch.", "school"],
      ["bitten", "bittet", "bat", "gebeten", "hat", "freundlich um etwas fragen", "Der Schüler bittet um einen neuen Stift.", "school"],
      ["verstehen", "versteht", "verstand", "verstanden", "hat", "den Sinn von etwas begreifen", "Alle verstehen die schwierige Regel.", "thinking"],
      ["vergessen", "vergisst", "vergaß", "vergessen", "hat", "etwas nicht mehr im Gedächtnis haben", "Ich vergesse manchmal meinen Turnbeutel.", "school"]
    ]],
    ["Denken & Analyse", [
      ["denken", "denkt", "dachte", "gedacht", "hat", "Gedanken haben; überlegen", "Er denkt an die Lösung.", "thinking"],
      ["finden", "findet", "fand", "gefunden", "hat", "etwas entdecken oder eine Meinung haben", "Sie findet den Schlüssel unter dem Tisch.", "thinking"],
      ["geben", "gibt", "gab", "gegeben", "hat", "jemandem etwas reichen", "Der Trainer gibt der Mannschaft einen Tipp.", "everyday"],
      ["nehmen", "nimmt", "nahm", "genommen", "hat", "etwas greifen oder auswählen", "Daniel nimmt den Bus zur Schule.", "travel"],
      ["halten", "hält", "hielt", "gehalten", "hat", "festhalten; eine bestimmte Meinung haben", "Die Lehrerin hält das Buch in der Hand.", "school"],
      ["lassen", "lässt", "ließ", "gelassen", "hat", "etwas nicht selbst tun oder zurücklassen", "Er lässt sein Fahrrad vor dem Haus.", "everyday"],
      ["raten", "rät", "riet", "geraten", "hat", "einen Vorschlag machen", "Opa rät ihr zu einer Pause.", "thinking"],
      ["schließen", "schließt", "schloss", "geschlossen", "hat", "zumachen; zu einem Ergebnis kommen", "Sie schließt das Fenster vor dem Schlafen.", "everyday"],
      ["werfen", "wirft", "warf", "geworfen", "hat", "etwas durch die Luft bewegen", "Der Torwart wirft den Ball ins Spielfeld.", "health"]
    ]],
    ["Gefühle & Beziehungen", [
      ["beißen", "beißt", "biss", "gebissen", "hat", "mit den Zähnen greifen", "Der Hund beißt nicht.", "everyday"],
      ["brechen", "bricht", "brach", "gebrochen", "hat", "etwas mit Kraft beschädigen oder teilen", "Sie bricht einen trockenen Ast in zwei Stücke.", "nature"],
      ["erschrecken", "erschrickt", "erschrak", "erschrocken", "ist", "plötzlich Angst bekommen", "Sie erschrickt vor dem lauten Knall.", "feelings"],
      ["frieren", "friert", "fror", "gefroren", "hat", "Kälte empfinden", "Ich friere ohne meine Jacke.", "health"],
      ["lügen", "lügt", "log", "gelogen", "hat", "absichtlich die Unwahrheit sagen", "Der Zeuge lügt im Gericht nicht.", "feelings"],
      ["verlieren", "verliert", "verlor", "verloren", "hat", "etwas nicht mehr besitzen oder einen Wettkampf nicht gewinnen", "Die Mannschaft verliert heute kein Spiel.", "health"],
      ["verzeihen", "verzeiht", "verzieh", "verziehen", "hat", "jemandem einen Fehler nicht nachtragen", "Sie verzeiht ihrer Freundin den Irrtum.", "feelings"],
      ["gewinnen", "gewinnt", "gewann", "gewonnen", "hat", "einen Wettkampf für sich entscheiden", "Unser Team gewinnt das Finale.", "health"],
      ["schweigen", "schweigt", "schwieg", "geschwiegen", "hat", "nichts sagen", "Nach der Frage schweigt der Junge kurz.", "feelings"],
      ["schwören", "schwört", "schwor", "geschworen", "hat", "feierlich versprechen", "Er schwört, die Wahrheit zu sagen.", "society"]
    ]],
    ["Natur & Tiere", [
      ["fließen", "fließt", "floss", "geflossen", "ist", "sich als Flüssigkeit bewegen", "Der Fluss fließt durch das Tal.", "nature"],
      ["fallen", "fällt", "fiel", "gefallen", "ist", "sich nach unten bewegen", "Im Herbst fällt das Laub von den Bäumen.", "nature"],
      ["wachsen", "wächst", "wuchs", "gewachsen", "ist", "größer werden; sich entwickeln", "Im Garten wächst eine junge Eiche.", "nature"],
      ["liegen", "liegt", "lag", "gelegen", "hat", "sich in waagerechter Position befinden", "Das Buch liegt neben dem Fenster.", "everyday"],
      ["schmelzen", "schmilzt", "schmolz", "geschmolzen", "ist", "durch Wärme flüssig werden", "Im Frühling schmilzt der letzte Schnee.", "nature"],
      ["sinken", "sinkt", "sank", "gesunken", "ist", "sich nach unten bewegen", "Der Wasserstand sinkt nach dem Regen.", "nature"],
      ["steigen", "steigt", "stieg", "gestiegen", "ist", "sich nach oben bewegen", "Die Temperatur steigt am Nachmittag.", "change"],
      ["sterben", "stirbt", "starb", "gestorben", "ist", "aufhören zu leben", "Viele Pflanzen sterben ohne Wasser.", "nature"],
      ["fliegen", "fliegt", "flog", "geflogen", "ist", "sich mit Flügeln oder einem Flugzeug bewegen", "Ein Schwarm Vögel fliegt nach Süden.", "nature"],
      ["kriechen", "kriecht", "kroch", "gekrochen", "ist", "sich langsam dicht am Boden bewegen", "Eine kleine Schnecke kriecht über das Blatt.", "nature"],
      ["weichen", "weicht", "wich", "gewichen", "ist", "sich zurückziehen; Platz machen", "Der Nebel weicht langsam der Sonne.", "nature"]
    ]],
    ["Körper & Gesundheit", [
      ["essen", "isst", "aß", "gegessen", "hat", "Nahrung zu sich nehmen", "Sie isst einen Apfel in der Pause.", "health"],
      ["fahren", "fährt", "fuhr", "gefahren", "ist", "sich mit einem Fahrzeug fortbewegen", "Er fährt mit dem Rad zur Schule.", "travel"],
      ["laufen", "läuft", "lief", "gelaufen", "ist", "zu Fuß schnell gehen", "Daniel läuft jeden Morgen zum Bus.", "health"],
      ["schlafen", "schläft", "schlief", "geschlafen", "hat", "sich im Schlaf erholen", "Das Baby schläft schon seit einer Stunde.", "health"],
      ["schwimmen", "schwimmt", "schwamm", "geschwommen", "ist", "sich im Wasser fortbewegen", "Im Sommer schwimmt die Familie im See.", "health"],
      ["springen", "springt", "sprang", "gesprungen", "ist", "sich mit einem Satz vom Boden lösen", "Der Spieler springt über die Pfütze.", "health"],
      ["treffen", "trifft", "traf", "getroffen", "hat", "jemandem begegnen; genau erreichen", "Nach dem Training trifft sie ihre Freundin.", "everyday"],
      ["tragen", "trägt", "trug", "getragen", "hat", "Kleidung anhaben oder etwas halten und bewegen", "Er trägt seine Sporttasche nach Hause.", "health"],
      ["trinken", "trinkt", "trank", "getrunken", "hat", "Flüssigkeit zu sich nehmen", "Nach dem Sport trinkt Mia Wasser.", "health"],
      ["beißen", "beißt", "biss", "gebissen", "hat", "mit den Zähnen greifen", "Der Stürmer beißt sich im Wettkampf durch.", "health"]
    ]],
    ["Reisen, Verkehr & Geografie", [
      ["bleiben", "bleibt", "blieb", "geblieben", "ist", "an einem Ort sein oder nicht weggehen", "Wir bleiben während der Ferien in Bayern.", "travel"],
      ["gehen", "geht", "ging", "gegangen", "ist", "sich zu Fuß fortbewegen", "Die Gruppe geht zum Bahnhof.", "travel"],
      ["kommen", "kommt", "kam", "gekommen", "ist", "sich auf einen Ort zu bewegen", "Der Zug kommt aus München.", "travel"],
      ["reiten", "reitet", "ritt", "geritten", "ist", "auf einem Pferd sitzen und sich fortbewegen", "Sie reitet am Wochenende durch den Wald.", "travel"],
      ["rennen", "rennt", "rannte", "gerannt", "ist", "sehr schnell laufen", "Der Junge rennt zur Bushaltestelle.", "health"],
      ["verschwinden", "verschwindet", "verschwand", "verschwunden", "ist", "nicht mehr zu sehen sein", "Das Schiff verschwindet hinter der Insel.", "travel"],
      ["steigen", "steigt", "stieg", "gestiegen", "ist", "nach oben gehen oder fahren", "Der Wanderer steigt auf den Berg.", "travel"],
      ["treten", "tritt", "trat", "getreten", "ist", "einen Schritt machen; sich fortbewegen", "Die Gäste treten in den großen Saal.", "travel"],
      ["fliehen", "flieht", "floh", "geflohen", "ist", "schnell vor Gefahr weglaufen", "Die Wanderer fliehen vor dem Gewitter.", "travel"],
      ["ziehen", "zieht", "zog", "gezogen", "ist", "an einen anderen Ort umziehen", "Die Familie zieht im Sommer nach Dresden.", "travel"]
    ]],
    ["Alltag & Familie", [
      ["backen", "bäckt", "buk", "gebacken", "hat", "im Ofen garen", "Meine Oma bäckt einen Apfelkuchen.", "everyday"],
      ["binden", "bindet", "band", "gebunden", "hat", "mit einer Schnur befestigen", "Er bindet seine Schuhe selbst.", "everyday"],
      ["blasen", "bläst", "blies", "geblasen", "hat", "Luft aus dem Mund oder Wind bewegen", "Der Wind bläst die Blätter über den Hof.", "nature"],
      ["braten", "brät", "briet", "gebraten", "hat", "in heißem Fett garen", "Der Vater brät Gemüse in der Pfanne.", "everyday"],
      ["bringen", "bringt", "brachte", "gebracht", "hat", "etwas oder jemanden an einen Ort befördern", "Sie bringt ein Buch in die Bibliothek.", "everyday"],
      ["brennen", "brennt", "brannte", "gebrannt", "hat", "Feuer oder Wärme erzeugen", "Die Kerze brennt auf dem Tisch.", "everyday"],
      ["denken", "denkt", "dachte", "gedacht", "hat", "Gedanken haben; überlegen", "Wir denken an den Einkauf für das Abendessen.", "everyday"],
      ["gießen", "gießt", "goss", "gegossen", "hat", "Wasser über etwas schütten", "Daniel gießt die Blumen auf dem Balkon.", "everyday"],
      ["heben", "hebt", "hob", "gehoben", "hat", "etwas nach oben bewegen", "Sie hebt den schweren Karton vorsichtig an.", "everyday"],
      ["riechen", "riecht", "roch", "gerochen", "hat", "einen Geruch wahrnehmen", "Das frische Brot riecht wunderbar.", "everyday"],
      ["rufen", "ruft", "rief", "gerufen", "hat", "laut sprechen, damit jemand es hört", "Die Mutter ruft die Kinder zum Essen.", "everyday"],
      ["schneiden", "schneidet", "schnitt", "geschnitten", "hat", "mit einem Werkzeug teilen", "Er schneidet das Gemüse in kleine Stücke.", "everyday"],
      ["sitzen", "sitzt", "saß", "gesessen", "hat", "auf einem Stuhl oder Boden sein", "Die Katze sitzt auf dem Fensterbrett.", "everyday"],
      ["stehen", "steht", "stand", "gestanden", "hat", "aufrecht auf den Füßen sein", "Die Schuhe stehen neben der Tür.", "everyday"],
      ["waschen", "wäscht", "wusch", "gewaschen", "hat", "mit Wasser reinigen", "Sie wäscht sich vor dem Frühstück die Hände.", "everyday"]
    ]],
    ["Arbeit & Bewerbung", [
      ["bieten", "bietet", "bot", "geboten", "hat", "etwas zur Auswahl oder zum Verkauf geben", "Der Laden bietet frisches Obst aus der Region.", "work"],
      ["gelten", "gilt", "galt", "gegolten", "hat", "gültig oder allgemein anerkannt sein", "Die Regel gilt für alle Schülerinnen und Schüler.", "society"],
      ["laden", "lädt", "lud", "geladen", "hat", "etwas auf ein Fahrzeug legen; einladen", "Der Fahrer lädt die Kisten in den Lieferwagen.", "work"],
      ["leihen", "leiht", "lieh", "geliehen", "hat", "etwas vorübergehend zur Verfügung stellen", "Die Bibliothek leiht Bücher an ihre Mitglieder.", "school"],
      ["schaffen", "schafft", "schuf", "geschaffen", "hat", "etwas Neues herstellen oder hervorbringen", "Die Künstlerin schafft ein buntes Bild.", "culture"],
      ["schieben", "schiebt", "schob", "geschoben", "hat", "etwas mit Kraft vorwärts bewegen", "Der Mitarbeiter schiebt den Wagen ins Lager.", "work"],
      ["schießen", "schießt", "schoss", "geschossen", "hat", "ein Projektil oder einen Ball schnell fortbewegen", "Der Stürmer schießt den Ball ins Tor.", "health"],
      ["stehlen", "stiehlt", "stahl", "gestohlen", "hat", "etwas nehmen, das jemand anderem gehört", "Der Dieb stiehlt ein Fahrrad aus dem Hof.", "society"],
      ["streichen", "streicht", "strich", "gestrichen", "hat", "Farbe mit einem Pinsel auftragen", "Die Handwerker streichen die Wand weiß.", "work"],
      ["werben", "wirbt", "warb", "geworben", "hat", "Menschen für etwas interessieren wollen", "Der Verein wirbt um neue Mitglieder.", "work"]
    ]],
    ["Kultur & Kunst", [
      ["heißen", "heißt", "hieß", "geheißen", "hat", "einen Namen haben; bedeuten", "Das Gedicht heißt „Der Abend“. ", "culture"],
      ["klingen", "klingt", "klang", "geklungen", "hat", "einen bestimmten Ton hören lassen", "Die Melodie klingt fröhlich und leicht.", "culture"],
      ["singen", "singt", "sang", "gesungen", "hat", "mit der Stimme Töne und Melodien erzeugen", "Der Chor singt ein altes Volkslied.", "culture"],
      ["schreien", "schreit", "schrie", "geschrien", "hat", "sehr laut rufen", "Im Theater schreit die Figur vor Schreck.", "culture"],
      ["schreiten", "schreitet", "schritt", "geschritten", "ist", "mit großen, feierlichen Schritten gehen", "Der König schreitet durch den Saal.", "culture"],
      ["schwinden", "schwindet", "schwand", "geschwunden", "ist", "nach und nach weniger werden", "Mit der Zeit schwindet die Erinnerung.", "change"],
      ["schwingen", "schwingt", "schwang", "geschwungen", "hat", "in einer Bogenbewegung bewegen", "Die Tänzerin schwingt das bunte Tuch.", "culture"],
      ["sehen", "sieht", "sah", "gesehen", "hat", "mit den Augen wahrnehmen", "Wir sehen einen Film über das Weltall.", "culture"],
      ["sinken", "sinkt", "sank", "gesunken", "ist", "nach unten gehen", "Die Sonne sinkt hinter den Hügeln.", "culture"],
      ["geschehen", "geschieht", "geschah", "geschehen", "ist", "passieren; sich ereignen", "Im Märchen geschieht etwas Unerwartetes.", "culture"]
    ]],
    ["Zeit, Menge & Veränderung", [
      ["fangen", "fängt", "fing", "gefangen", "hat", "jemanden oder etwas festhalten", "Der Torwart fängt den Ball sicher.", "health"],
      ["genießen", "genießt", "genoss", "genossen", "hat", "etwas Schönes bewusst erleben", "Wir genießen die ruhige Zeit im Garten.", "everyday"],
      ["gelingen", "gelingt", "gelang", "gelungen", "ist", "ein gutes Ergebnis haben", "Der Versuch gelingt beim zweiten Mal.", "change"],
      ["messen", "misst", "maß", "gemessen", "hat", "Größe oder Menge feststellen", "Die Klasse misst die Länge des Schulhofs.", "school"],
      ["reißen", "reißt", "riss", "gerissen", "hat", "mit Kraft auseinanderziehen", "Der starke Wind reißt das Papier entzwei.", "nature"],
      ["schlagen", "schlägt", "schlug", "geschlagen", "hat", "mit Kraft treffen; eine Uhr zeigt eine Stunde", "Die Uhr schlägt um zwölf.", "change"],
      ["stoßen", "stößt", "stieß", "gestoßen", "hat", "mit Kraft gegen etwas drücken", "Er stößt die Tür vorsichtig auf.", "everyday"],
      ["sterben", "stirbt", "starb", "gestorben", "ist", "aufhören zu leben", "Die alte Pflanze stirbt ohne Licht.", "change"],
      ["verderben", "verdirbt", "verdarb", "verdorben", "ist", "schlecht oder ungenießbar werden", "Die Milch verdirbt in der warmen Sonne.", "everyday"],
      ["wiegen", "wiegt", "wog", "gewogen", "hat", "das Gewicht von etwas feststellen", "Der Verkäufer wiegt die Äpfel ab.", "everyday"]
    ]],
    ["Digitales & Informatik", [
      ["empfehlen", "empfiehlt", "empfahl", "empfohlen", "hat", "einen Rat geben", "Die App empfiehlt ein passendes Lernvideo.", "digital"],
      ["empfangen", "empfängt", "empfing", "empfangen", "hat", "ein Signal oder eine Nachricht erhalten", "Das Tablet empfängt ein neues Signal.", "digital"],
      ["schließen", "schließt", "schloss", "geschlossen", "hat", "zumachen oder beenden", "Der Browser schließt das Fenster nach dem Klick.", "digital"],
      ["laden", "lädt", "lud", "geladen", "hat", "Daten oder Energie aufnehmen", "Das Tablet lädt die Seite sehr schnell.", "digital"],
      ["lesen", "liest", "las", "gelesen", "hat", "geschriebene Zeichen verstehen", "Sie liest die Nachricht auf dem Tablet.", "digital"],
      ["schreiben", "schreibt", "schrieb", "geschrieben", "hat", "Text mit einer Tastatur erstellen", "Er schreibt eine E-Mail an den Coach.", "digital"],
      ["sehen", "sieht", "sah", "gesehen", "hat", "mit den Augen wahrnehmen", "Wir sehen einen Film über das Weltall.", "digital"],
      ["finden", "findet", "fand", "gefunden", "hat", "etwas suchen und entdecken", "Die Suchmaschine findet die passende Seite.", "digital"],
      ["verbinden", "verbindet", "verband", "verbunden", "hat", "zwei Dinge zusammenbringen", "Das Kabel verbindet den Laptop mit dem Bildschirm.", "digital"]
    ]],
    ["Kernkanon · erweiterte starke und gemischte Verben", [
      ["befehlen", "befiehlt", "befahl", "befohlen", "hat", "einen verbindlichen Auftrag geben", "Die Kapitänin befiehlt der Mannschaft Ruhe.", "everyday"],
      ["bergen", "birgt", "barg", "geborgen", "hat", "aus einer Gefahr retten oder enthalten", "Der Berg birgt wertvolle Bodenschätze.", "nature"],
      ["bersten", "birst", "barst", "geborsten", "ist", "mit großer Kraft auseinanderbrechen", "Bei Frost birst die alte Schale.", "change"],
      ["betrügen", "betrügt", "betrog", "betrogen", "hat", "jemanden absichtlich täuschen", "Der Händler betrügt niemanden.", "society"],
      ["bewegen", "bewegt", "bewog", "bewogen", "hat", "zu einer Entscheidung veranlassen", "Die Bitte bewegt ihn zum Nachdenken.", "thinking"],
      ["beweisen", "beweist", "bewies", "bewiesen", "hat", "durch Tatsachen belegen", "Die Spur beweist seine Aussage.", "thinking"],
      ["dreschen", "drischt", "drosch", "gedroschen", "hat", "Körner aus Getreide schlagen", "Der Bauer drischt das Getreide im Herbst.", "work"],
      ["dringen", "dringt", "drang", "gedrungen", "ist", "mit Kraft in etwas eindringen", "Das Licht dringt durch das Fenster.", "nature"],
      ["entscheiden", "entscheidet", "entschied", "entschieden", "hat", "eine Wahl treffen oder ein Urteil fällen", "Sie entscheidet die Frage sachlich.", "thinking"],
      ["entstehen", "entsteht", "entstand", "entstanden", "ist", "beginnen zu existieren", "Aus der Idee entsteht ein Entwurf.", "change"],
      ["entwerfen", "entwirft", "entwarf", "entworfen", "hat", "einen Plan oder eine Skizze gestalten", "Die Architektin entwirft ein modernes Haus.", "work"],
      ["erbleichen", "erbleicht", "erblich", "erblichen", "ist", "sehr blass werden", "Er erbleicht bei der Nachricht.", "feelings"],
      ["erhalten", "erhält", "erhielt", "erhalten", "hat", "etwas bekommen oder bestehen lassen", "Mia erhält heute eine Antwort.", "everyday"],
      ["erlöschen", "erlischt", "erlosch", "erloschen", "ist", "aufhören zu brennen oder gelten", "Die Kerze erlischt im Wind.", "nature"],
      ["erraten", "errät", "erriet", "erraten", "hat", "etwas ohne sicheren Beweis herausfinden", "Er errät die Lösung nach wenigen Hinweisen.", "thinking"],
      ["erwägen", "erwägt", "erwog", "erwogen", "hat", "eine Möglichkeit sorgfältig bedenken", "Das Team erwägt einen anderen Plan.", "thinking"],
      ["fechten", "ficht", "focht", "gefochten", "hat", "mit einer Sportwaffe kämpfen", "Der Athlet ficht konzentriert im Finale.", "health"],
      ["fressen", "frisst", "fraß", "gefressen", "hat", "als Tier Nahrung aufnehmen", "Der Wolf frisst Fleisch.", "nature"],
      ["gebären", "gebiert", "gebar", "geboren", "hat", "ein Kind oder Jungtier zur Welt bringen", "Die Löwin gebiert zwei Jungtiere.", "nature"],
      ["gedeihen", "gedeiht", "gedieh", "gediehen", "ist", "gut wachsen und sich entwickeln", "Im Gewächshaus gedeiht die Pflanze.", "nature"],
      ["gleiten", "gleitet", "glitt", "geglitten", "ist", "glatt und gleichmäßig rutschen", "Der Schlitten gleitet über den Schnee.", "health"],
      ["graben", "gräbt", "grub", "gegraben", "hat", "Erde oder ein Loch ausheben", "Die Kinder graben ein tiefes Loch.", "everyday"],
      ["greifen", "greift", "griff", "gegriffen", "hat", "etwas mit der Hand fassen", "Sie greift nach dem Buch.", "everyday"],
      ["hängen", "hängt", "hing", "gehangen", "hat", "an einem Ort befestigt sein", "Der Mantel hängt an der Garderobe.", "everyday"],
      ["hauen", "haut", "hieb", "gehauen", "hat", "mit Kraft schlagen oder Holz bearbeiten", "Der Handwerker haut den Stein zurecht.", "work"],
      ["heischen", "heischt", "hiesch", "geheischt", "hat", "etwas eindringlich verlangen", "Die Lage heischt schnelles Handeln.", "society"],
      ["kneifen", "kneift", "kniff", "gekniffen", "hat", "etwas zwischen zwei Fingern drücken", "Er kneift die Augen gegen die Sonne zusammen.", "everyday"],
      ["meiden", "meidet", "mied", "gemieden", "hat", "jemandem oder etwas absichtlich ausweichen", "Sie meidet den gefährlichen Weg.", "travel"],
      ["pfeifen", "pfeift", "pfiff", "gepfiffen", "hat", "einen Ton durch die Lippen erzeugen", "Der Schiedsrichter pfeift zum Spielbeginn.", "health"],
      ["preisen", "preist", "pries", "gepriesen", "hat", "jemanden oder etwas lobend hervorheben", "Die Kritik preist den neuen Film.", "culture"],
      ["quellen", "quillt", "quoll", "gequollen", "ist", "durch Flüssigkeit aufgehen oder hervortreten", "Die Bohnen quellen über Nacht.", "everyday"],
      ["reiben", "reibt", "rieb", "gerieben", "hat", "eine Oberfläche wiederholt an etwas bewegen", "Der Koch reibt die Zitrone.", "everyday"],
      ["saugen", "saugt", "sog", "gesogen", "hat", "Flüssigkeit mit dem Mund oder Gerät aufnehmen", "Der Staubsauger saugt den Teppich.", "digital"],
      ["scheiden", "scheidet", "schied", "geschieden", "hat", "etwas trennen oder voneinander lösen", "Der Richter scheidet die beiden Fälle.", "society"],
      ["schelten", "schilt", "schalt", "gescholten", "hat", "jemanden scharf tadeln", "Die Lehrerin schilt niemanden grundlos.", "school"],
      ["scheren", "schert", "schor", "geschoren", "hat", "Haare oder Wolle abschneiden", "Der Hirte schert das Schaf.", "work"],
      ["scheinen", "scheint", "schien", "geschienen", "hat", "Licht geben oder einen Eindruck machen", "Die Sonne scheint durch die Wolken.", "nature"],
      ["schwellen", "schwillt", "schwoll", "geschwollen", "ist", "an Größe oder Umfang zunehmen", "Der Fluss schwillt nach dem Regen an.", "nature"],
      ["sieden", "siedet", "sott", "gesotten", "hat", "bei hoher Temperatur sprudelnd kochen", "Das Wasser siedet im Topf.", "everyday"],
      ["speien", "speit", "spie", "gespien", "hat", "etwas heftig ausstoßen", "Der Drache speit in der Sage Feuer.", "culture"],
      ["spinnen", "spinnt", "spann", "gesponnen", "hat", "Fäden herstellen oder sich eine Geschichte ausdenken", "Die Spinne spinnt ihr Netz.", "nature"],
      ["spleißen", "spleißt", "spliss", "gesplissen", "hat", "Enden miteinander verbinden", "Der Matrose spliss das Tau.", "work"],
      ["sprießen", "sprießt", "spross", "gesprossen", "ist", "als Pflanze hervorkommen", "Im Frühling sprießt neues Gras.", "nature"],
      ["stechen", "sticht", "stach", "gestochen", "hat", "mit einer Spitze eindringen", "Die Mücke sticht den Arm.", "health"],
      ["streiten", "streitet", "stritt", "gestritten", "hat", "uneinig sein und widersprechen", "Die Freunde streiten nur selten.", "feelings"],
      ["treiben", "treibt", "trieb", "getrieben", "hat", "etwas vorwärtsbewegen oder Sport ausüben", "Der Wind treibt die Wolken weiter.", "nature"],
      ["tun", "tut", "tat", "getan", "hat", "eine Handlung ausführen", "Sie tut ihre Arbeit gewissenhaft.", "everyday"],
      ["verbergen", "verbirgt", "verbarg", "verborgen", "hat", "etwas vor Sicht oder Kenntnis schützen", "Der Schrank verbirgt eine kleine Tür.", "culture"],
      ["verdrießen", "verdrießt", "verdross", "verdrossen", "hat", "Unmut oder Ärger hervorrufen", "Die wiederholte Kritik verdrießt ihn.", "feelings"],
      ["vermeiden", "vermeidet", "vermied", "vermieden", "hat", "etwas bewusst nicht tun", "Die Gruppe vermeidet unnötige Fehler.", "thinking"],
      ["verleihen", "verleiht", "verlieh", "verliehen", "hat", "vorübergehend oder feierlich geben", "Die Bibliothek verleiht neue Bücher.", "school"],
      ["verraten", "verrät", "verriet", "verraten", "hat", "ein Geheimnis preisgeben", "Er verrät das Ende der Geschichte nicht.", "language"],
      ["verweisen", "verweist", "verwies", "verwiesen", "hat", "auf eine Stelle oder Person aufmerksam machen", "Die Lehrerin verweist auf die Tabelle.", "school"],
      ["weben", "webt", "wob", "gewoben", "hat", "Fäden zu Stoff verarbeiten", "Die Künstlerin webt einen bunten Teppich.", "culture"],
      ["wenden", "wendet", "wand", "gewandt", "hat", "eine Sache in eine andere Richtung drehen", "Der Fahrer wendet den Wagen in der Straße.", "travel"],
      ["winden", "windet", "wand", "gewunden", "hat", "etwas zu einem gewundenen Gebilde formen", "Sie windet den Stoff zu einem Kranz.", "culture"],
      ["wringen", "wringt", "wrang", "gewrungen", "hat", "Wasser aus etwas herausdrehen", "Sie wringt das nasse Tuch aus.", "everyday"],
      ["zeihen", "zeiht", "zieh", "geziehen", "hat", "jemanden eines Vergehens beschuldigen", "Man zeiht ihn der Nachlässigkeit.", "society"],
      ["glimmen", "glimmt", "glomm", "geglommen", "hat", "schwach und ohne Flamme brennen", "Die Asche glimmt noch lange.", "nature"],
      ["klimmen", "klimmt", "klomm", "geklommen", "ist", "mühsam oder feierlich hinaufsteigen", "Der Bergsteiger klimmt am Fels empor.", "health"]
    ]]
  ];

  const expandedIrregularVerbs = IRREGULAR_GROUPS.flatMap(([themeCategory, rows]) =>
    rows.map(([infinitiv, praesens3, praeteritum, partizip2, hilfsverb, meaning, example, themeKey], index) => ({
      id: `irregular-${themeCategory.slice(0, 3)}-${index}-${infinitiv}`,
      infinitiv,
      praesens3,
      praeteritum,
      praeteritumAlternativen: infinitiv === "backen" ? ["backte"] : [],
      partizip2,
      hilfsverb,
      meaning,
      example,
      themeCategory: themeKey ? THEMES[themeKey] : themeCategory
    }))
  );
  const IRREGULAR_VERBS = expandedIrregularVerbs.filter((verb, index, list) =>
    list.findIndex((candidate) => candidate.infinitiv === verb.infinitiv) === index
  );

  let activeTrainer = null;
  let trainerMode = "menu";
  let lastTrainerMode = null;
  let questions = [];
  let currentIndex = 0;
  let correctCount = 0;
  let answered = false;
  let selectedTrainerAnswers = {};
  let tetrisQuestions = [];
  let tetrisIndex = 0;
  let tetrisCorrectCount = 0;
  let tetrisCombo = 0;
  let tetrisLevel = 1;
  let tetrisScore = 0;
  let tetrisStacks = [0, 0, 0, 0];
  let tetrisSelectedColumn = 0;
  let tetrisFeedback = null;
  let tetrisFallTimer = null;
  let tetrisAdvanceTimer = null;
  let tetrisTtsFallbackTimer = null;
  let tetrisPauseToken = 0;
  let tetrisAwarded = false;
  let tetrisKeyHandler = null;
  const trainerRoundState = {
    answersHistory: [],
    frontierIndex: 0,
    reviewIndex: null,
    completed: false,
    answeredAt: 0,
    lastAdvanceAt: 0,
    startedAt: null,
    roundToken: null,
    activityLogged: false,
    resultsHtml: ""
  };

  function esc(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function shuffle(list) {
    const copy = list.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  const trainerShuffleBags = new Map();

  function trainerItemKey(item) {
    if (item.infinitiv) return item.infinitiv;
    if (item.verb && item.preposition && item.kasus) return `${item.verb}|${item.preposition}|${item.kasus}`;
    return String(item.id || "");
  }

  function drawTrainerShuffleBag(key, source, count) {
    const unique = source.filter((item, index, list) =>
      list.findIndex((candidate) => trainerItemKey(candidate) === trainerItemKey(item)) === index
    );
    if (!unique.length) return [];
    const signature = unique.map(trainerItemKey).join("|");
    const stateKey = `${key}|${signature}`;
    let state = trainerShuffleBags.get(stateKey) || { remaining: [], previous: null };
    const result = [];
    const desired = Math.min(Number(count) || 0, unique.length);
    while (result.length < desired) {
      if (!state.remaining.length) {
        state.remaining = shuffle(unique);
        if (state.previous && state.remaining.length > 1 &&
            trainerItemKey(state.remaining[state.remaining.length - 1]) === trainerItemKey(state.previous)) {
          [state.remaining[0], state.remaining[state.remaining.length - 1]] =
            [state.remaining[state.remaining.length - 1], state.remaining[0]];
        }
      }
      const next = state.remaining.pop();
      if (next) {
        result.push(next);
        state.previous = next;
      }
    }
    trainerShuffleBags.set(stateKey, state);
    return result;
  }

  function getSelectedPool(source) {
    return source;
  }

  function getRoundCount(pool) {
    return Math.min(8, pool.length);
  }

  function trainerModeId(trainer, mode) {
    if (trainer === "prepositions") return mode === "prep-context" ? "pc" : "pp";
    if (mode === "irregular-drill") return "id";
    if (mode === "irregular-tempus") return "it";
    if (mode === "irregular-tetris") return "vt";
    return null;
  }

  function trainerWordId(item, trainer) {
    const term = trainer === "prepositions" ? item.verb : item.infinitiv;
    return window.VocabMastery?.resolveWordId(term, "V") || null;
  }

  function getTrainerEligibility(modeId, items, resolveWordId) {
    const isPrep = modeId === "pc" || modeId === "pp";
    const source = isPrep ? PREPOSITION_VERBS : IRREGULAR_VERBS;
    const terms = [...new Set(source.map((item) => isPrep ? item.verb : item.infinitiv))];
    const ids = new Set();
    const missing = [];
    terms.forEach((term) => {
      const wordId = resolveWordId(term, "V");
      if (wordId) ids.add(wordId);
      else missing.push(String(term));
    });
    const dictionaryByTerm = new Map(items.filter((item) => item.posCode === "V")
      .map((item) => [String(item.term).trim().normalize("NFC").toLowerCase(), item.wordId]));
    const otherPos = new Set(items.filter((item) => item.posCode !== "V")
      .map((item) => String(item.term).trim().normalize("NFC").toLowerCase()));
    const absent = [];
    const formatMismatch = [];
    missing.forEach((term) => {
      const normalized = term.trim().normalize("NFC").toLowerCase().replace(/\s+/g, " ");
      const formattingMatch = [...dictionaryByTerm.keys()].some((candidate) =>
        candidate.replace(/\s+/g, " ") === normalized ||
        candidate.replace(/^sich\s+/, "") === normalized.replace(/^sich\s+/, ""));
      if (formattingMatch || otherPos.has(normalized)) formatMismatch.push(term);
      else absent.push(term);
    });
    return { ids: [...ids], audit: { missing, absent, formatMismatch } };
  }

  window.getVocabTrainerEligibilityItems = function getVocabTrainerEligibilityItems(items, resolveWordId) {
    const result = {};
    const diagnostics = {};
    ["pc", "pp", "id", "it", "vt"].forEach((modeId) => {
      const selection = getTrainerEligibility(modeId, items, resolveWordId);
      result[modeId] = selection.ids;
      diagnostics[modeId] = selection.audit;
    });
    const totalMissing = diagnostics.pc.missing.length + diagnostics.id.missing.length;
    if (totalMissing) {
      console.info(`[VocabMastery] Bank-Zuordnung: ${totalMissing} Einträge ohne exakten Wörterbuchtreffer; Details über VocabTrainers.getEligibilityAudit().`);
    }
    return result;
  };

  function start(mode) {
    if (mode === "irregular-tetris") {
      startVerbTetris();
      return;
    }
    trainerMode = mode;
    lastTrainerMode = mode;
    const source = activeTrainer === "prepositions" ? PREPOSITION_VERBS : IRREGULAR_VERBS;
    const pool = getSelectedPool(source);
    const roundLength = getRoundCount(pool.filter((item, index, list) =>
      list.findIndex((candidate) => trainerItemKey(candidate) === trainerItemKey(item)) === index
    ));
    if (!roundLength) {
      questions = [];
      trainerMode = "menu";
      render();
      return;
    }
    questions = drawTrainerShuffleBag(`${activeTrainer}:${mode}`, pool, roundLength)
      .map((item) => ({ ...item, wordId: trainerWordId(item, activeTrainer) }));
    currentIndex = 0;
    correctCount = 0;
    answered = false;
    selectedTrainerAnswers = {};
    trainerRoundState.startedAt = new Date().toISOString();
    trainerRoundState.roundToken = `vocab-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    trainerRoundState.activityLogged = false;
    window.resetTrainingRoundState?.(trainerRoundState);
    window.VocabMastery?.beginRound(trainerModeId(activeTrainer, mode), trainerRoundState.roundToken);
    window.setTrainingFocusMode?.(true);
    render();
    window.resetAppScrollTop?.();
  }

  function render(target, toolbar) {
    const container = target || document.getElementById("main-view");
    if (!container || !activeTrainer) return;
    const sharedToolbar = toolbar || (window.getTrainingToolbar
      ? window.getTrainingToolbar("vocabulary", false)
      : "");
    const trainerTitle = activeTrainer === "prepositions" ? "Verben mit Präpositionen" : "Unregelmäßige Verben";

    if (trainerMode === "menu") {
      window.setTrainingFocusMode?.(false);
      clearTetrisTimers();
      removeTetrisKeyboardControls();
      const matching = getSelectedPool(activeTrainer === "prepositions" ? PREPOSITION_VERBS : IRREGULAR_VERBS)
        .filter((item, index, list) =>
          list.findIndex((candidate) => trainerItemKey(candidate) === trainerItemKey(item)) === index
        );
      container.innerHTML = `
        ${sharedToolbar}
        <div class="game-stage-box vocab-trainer-intro">
          <div class="game-stage-header">
            <div>
              <span class="pill-badge pill-blue">Wortschatz-Training</span>
              <h2 class="vocab-trainer-title">${trainerTitle}</h2>
            </div>
            <button type="button" class="duo-btn btn-outline btn-sm" onclick="closeVocabTrainer()">← Alle Wortschatz-Übungen</button>
          </div>
          <p class="page-sub">${matching.length} kuratierte Aufgaben im vollständigen Kernpool.</p>
          <div class="games-grid">
            ${activeTrainer === "prepositions" ? `
              <button type="button" class="trainer-mode-card" onclick="startVocabTrainer('prep-context')">
                <span class="training-mode-icon trainer-svg-icon accent-prep-context" data-accent="prep-context">${trainerIconSvg("prep")}</span>
                <strong>Präposition & Kasus</strong>
                <span>Ergänze die Präposition und bestimme den richtigen Kasus.</span>
              </button>
              <button type="button" class="trainer-mode-card" onclick="startVocabTrainer('prep-pronominal')">
                <span class="training-mode-icon trainer-svg-icon accent-prep-pronominal" data-accent="prep-pronominal">${trainerIconSvg("pronominal")}</span>
                <strong>Pronominaladverbien</strong>
                <span>Übe da(r)- und wo(r)-Formen wie darauf, darüber und wofür.</span>
              </button>
            ` : `
              <button type="button" class="trainer-mode-card accent-irregular-drill" data-accent="irregular-drill" onclick="startVocabTrainer('irregular-drill')">
                <span class="training-mode-icon trainer-svg-icon">${trainerIconSvg("drill")}</span>
                <strong>Stammformen-Drill</strong>
                <span>Schreibe Präteritum und Partizip II und wähle das Hilfsverb.</span>
              </button>
              <button type="button" class="trainer-mode-card accent-irregular-tempus" data-accent="irregular-tempus" onclick="startVocabTrainer('irregular-tempus')">
                <span class="training-mode-icon trainer-svg-icon">${trainerIconSvg("tempus")}</span>
                <strong>Tempus-Werkstatt</strong>
                <span>Forme Präsenssätze ins Präteritum und Perfekt um.</span>
              </button>
              <button type="button" class="trainer-mode-card trainer-mode-card-tetris accent-irregular-tetris" data-accent="irregular-tetris" onclick="startVocabTrainer('irregular-tetris')" ${matching.length ? "" : "disabled"}>
                <span class="training-mode-icon">${tetrisIconSvg()}</span>
                <strong>Verben-Tetris</strong>
                <span>${matching.length ? "Lenke die richtige Verbform in den passenden Slot – mit Combo und Level-Aufstieg." : "Mit den aktuellen Filtern sind keine passenden Verben verfügbar."}</span>
              </button>
            `}
          </div>
        </div>
      `;
      return;
    }

    if (trainerMode === "irregular-tetris") {
      renderVerbTetris(container, sharedToolbar);
      return;
    }

    if (trainerMode === "irregular-tetris-complete") {
      renderVerbTetrisComplete(container, sharedToolbar);
      return;
    }

    if (currentIndex >= questions.length) {
      renderComplete(container, sharedToolbar, trainerTitle);
      return;
    }
    const question = questions[currentIndex];
    const isPrep = activeTrainer === "prepositions";
    container.innerHTML = `
      ${sharedToolbar}
      <section class="game-stage-box vocab-trainer-stage">
        ${window.renderTrainingProgress?.(trainerRoundState, {
          total: questions.length,
          score: correctCount,
          reviewAction: "openVocabTrainerReview",
          currentAction: "returnFromVocabTrainerReview",
          returnAction: "returnFromVocabTrainerReview",
          exitAction: "openVocabTrainerMenu"
        }) || ""}
        <h2 class="training-module-title">${trainerTitle}</h2>
        <div class="vocab-trainer-scroll-body">
          ${isPrep ? renderPrepositionQuestion(question) : renderIrregularQuestion(question)}
        </div>
        <div class="trainer-feedback ${answered ? "is-visible" : ""}" id="vocab-trainer-feedback" aria-live="polite"></div>
        <div class="training-stage-actions">
          <button type="button" class="duo-btn btn-green${answered ? " hidden" : ""}" onclick="submitVocabTrainerAnswer()">Prüfen</button>
          ${answered ? `<button type="button" class="duo-btn btn-blue" onclick="nextVocabTrainerQuestion()">Weiter ▶</button>` : ""}
        </div>
      </section>
    `;
  }

  function renderTrainerChoiceGroup(label, field, options) {
    return `
      <div class="trainer-choice-group">
        <p class="trainer-choice-label">${esc(label)}</p>
        <div class="trainer-options-grid">
          ${options.map((option) => `
            <button type="button" class="trainer-option ${selectedTrainerAnswers[field] === option ? "is-selected" : ""} ${answered ? "is-answered" : ""}"
              data-field="${esc(field)}" data-answer="${esc(option)}" onclick="chooseVocabTrainerField(this)">
              ${esc(option)}
            </button>
          `).join("")}
        </div>
      </div>
    `;
  }

  function getPrepositionPairOptions(question) {
    const answer = `${question.preposition} + ${question.kasus}`;
    const alternatives = PREPOSITION_VERBS
      .filter((item) => item.id !== question.id)
      .sort((left, right) => Number(right.verb === question.verb) - Number(left.verb === question.verb))
      .map((item) => `${item.preposition} + ${item.kasus}`);
    return shuffle([...new Set([answer, ...alternatives])].slice(0, 4));
  }

  function getIrregularFormOptions(verb, field) {
    const acceptable = field === "praeteritum"
      ? [verb.praeteritum, ...verb.praeteritumAlternativen]
      : [verb.partizip2];
    const distractors = field === "praeteritum"
      ? [verb.partizip2, verb.infinitiv, verb.praesens3]
      : [
        verb.praeteritum,
        verb.infinitiv,
        `ge${verb.infinitiv.replace(/en$/, "t")}`
      ];
    const options = [];
    [...acceptable, ...distractors].forEach((option) => {
      if (option && !options.some((existing) => normalized(existing) === normalized(option))) options.push(option);
    });
    return shuffle(options.slice(0, 4));
  }

  function renderPrepositionQuestion(question) {
    if (trainerMode === "prep-context") {
      const options = getPrepositionPairOptions(question);
      return `
        <div class="trainer-prompt">${esc(question.sentence.replace("___", "_____"))}</div>
        <p class="trainer-hint-label">Verb: <strong>${esc(question.verb)}</strong></p>
        ${renderTrainerChoiceGroup("Präposition + Kasus", "prep-context", options)}
      `;
    }
    const isQuestionWord = currentIndex % 2 === 0;
    const target = isQuestionWord ? question.woForm : question.daForm;
    const sentence = isQuestionWord
      ? `Wie lautet die passende Frage zu „${question.verb} ${question.preposition} + eine Sache“?`
      : `Wie ersetzt du „${question.preposition} + eine Sache“ bei „${question.verb}“ durch ein Pronominaladverb?`;
    const distractors = shuffle([...new Set(PREPOSITION_VERBS.flatMap((item) => [item.daForm, item.woForm]))]
      .filter((answer) => answer !== target)).slice(0, 3);
    const options = shuffle([target, ...distractors]);
    return `
      <div class="trainer-prompt">${esc(sentence)}</div>
      <p class="trainer-hint-label">${isQuestionWord ? "Wähle die passende wo(r)-Frage, zum Beispiel worauf oder wofür." : "Wähle das passende da(r)-Pronominaladverb, zum Beispiel darauf oder darüber."}</p>
      <div class="trainer-options-grid">
        ${options.map((option) => `<button type="button" class="trainer-option ${answered ? "is-answered" : ""}" data-answer="${esc(option)}" onclick="chooseVocabTrainerOption(this)">${esc(option)}</button>`).join("")}
      </div>
      <input id="trainer-pronominal-answer" type="hidden" value="">
      ${window.speakerButton?.(sentence, "Satz anhören") || ""}
      <span class="trainer-answer-key" data-answer="${esc(target)}"></span>
    `;
  }

  function renderIrregularQuestion(verb) {
    const speakText = `${verb.infinitiv}, ${verb.praeteritum}, ${verb.partizip2}`;
    if (trainerMode === "irregular-drill") {
      const auxiliaryOptions = shuffle(["hat", "ist"]);
      return `
        <div class="trainer-verb-heading">
          <div><span class="trainer-infinitive">${esc(verb.infinitiv)}</span><p>${esc(verb.meaning)}</p></div>
          ${window.speakerButton?.(speakText, "Anhören") || ""}
        </div>
        <div class="trainer-form-grid trainer-form-grid-drill accent-irregular-drill" data-accent="irregular-drill">
          ${renderTrainerChoiceGroup("Präteritum", "irregular-praeteritum", getIrregularFormOptions(verb, "praeteritum"))}
          ${renderTrainerChoiceGroup("Partizip II", "irregular-partizip", getIrregularFormOptions(verb, "partizip2"))}
          ${renderTrainerChoiceGroup("Hilfsverb", "irregular-auxiliary", auxiliaryOptions)}
        </div>
      `;
    }
    const forms = getTempusSentences(verb);
    const preteriteOptions = shuffle([forms.praeteritum, ...verb.praeteritumAlternativen.map((form) =>
      forms.praeteritum.replace(verb.praeteritum, form)
    ), forms.present, forms.perfekt].filter((value, index, list) =>
      value && list.findIndex((candidate) => normalized(candidate) === normalized(value)) === index
    ).slice(0, 4));
    const perfectOptions = shuffle([forms.perfekt, forms.present, forms.praeteritum].filter((value, index, list) =>
      value && list.findIndex((candidate) => normalized(candidate) === normalized(value)) === index
    ));
    return `
      <div class="trainer-verb-heading">
        <div><span class="trainer-infinitive">${esc(verb.infinitiv)}</span><p>${esc(verb.meaning)}</p></div>
        ${window.speakerButton?.(speakText, "Anhören") || ""}
      </div>
      <p class="trainer-present-example">Präsens: ${esc(forms.present)}</p>
      <div class="trainer-form-grid trainer-form-grid-tempus accent-irregular-tempus" data-accent="irregular-tempus">
        ${renderTrainerChoiceGroup("Präteritum", "tempus-praeteritum", preteriteOptions)}
        ${renderTrainerChoiceGroup("Perfekt", "tempus-perfekt", perfectOptions)}
      </div>
    `;
  }

  function findGermanForm(text, form) {
    const source = text.toLocaleLowerCase("de-DE");
    const target = form.toLocaleLowerCase("de-DE");
    let index = source.indexOf(target);
    while (index >= 0) {
      const before = text[index - 1];
      const after = text[index + form.length];
      const isWordCharacter = (character) => /[A-Za-zÄÖÜäöüß]/.test(character || "");
      if (!isWordCharacter(before) && !isWordCharacter(after)) {
        return { index, length: form.length };
      }
      index = source.indexOf(target, index + target.length);
    }
    return null;
  }

  function getTempusSentences(verb) {
    let match = findGermanForm(verb.example, verb.praesens3);
    let pluralSubject = false;
    if (!match) {
      match = findGermanForm(verb.example, verb.infinitiv);
      pluralSubject = Boolean(match);
    }
    if (!match) {
      return {
        present: `Er ${verb.praesens3} heute.`,
        praeteritum: `Er ${verb.praeteritum} heute.`,
        perfekt: `Er ${verb.hilfsverb} heute ${verb.partizip2}.`
      };
    }

    const before = verb.example.slice(0, match.index);
    const after = verb.example.slice(match.index + match.length);
    const punctuation = (after.match(/[.!?]\s*$/) || ["."])[0].trim();
    const complement = after.replace(/[.!?]\s*$/, "").trim();
    const auxiliary = pluralSubject ? (verb.hilfsverb === "ist" ? "sind" : "haben") : verb.hilfsverb;
    const pastVerb = pluralSubject
      ? `${verb.praeteritum}${verb.praeteritum.endsWith("e") ? "n" : "en"}`
      : verb.praeteritum;
    const modalInfinitives = ["lösen", "gehen", "machen", "zurückbringen", "teilnehmen"];
    const modalInfinitive = modalInfinitives.find((infinitive) => complement.endsWith(infinitive));
    if (modalInfinitive) {
      const remainder = complement.slice(0, -modalInfinitive.length).trim();
      return {
        present: verb.example,
        praeteritum: `${before}${pastVerb}${after}`,
        perfekt: `${before}${auxiliary}${remainder ? ` ${remainder}` : ""} ${modalInfinitive} ${verb.infinitiv}${punctuation}`
      };
    }
    return {
      present: verb.example,
      praeteritum: `${before}${pastVerb}${after}`,
      perfekt: `${before}${auxiliary}${complement ? ` ${complement}` : ""} ${verb.partizip2}${punctuation}`
    };
  }

  function normalized(value) {
    return String(value || "").trim().toLocaleLowerCase("de-DE").replace(/\s+/g, " ");
  }

  function recordError(question, answer, explanation, topic, metadata = {}) {
    if (typeof window.recordWeakness === "function") {
      const questionData = question && typeof question === "object"
        ? question
        : { prompt: String(question || "") };
      window.recordWeakness({
        topic,
        question: questionData,
        answer,
        explanation,
        why: metadata.why || explanation,
        source: "vocab-trainer",
        subId: metadata.subId || "vocab:unregelm-verben",
        classLevel: "vocab",
        type: metadata.type || questionData.type,
        options: metadata.options || questionData.options,
        altAnswers: metadata.altAnswers,
        userWrongAnswer: metadata.userWrongAnswer
      });
    }
  }

    function tetrisIconSvg() {
      return `<svg viewBox="0 0 32 32" class="tetris-mode-icon" aria-hidden="true"><rect x="3" y="3" width="12" height="12" rx="3"/><rect x="17" y="3" width="12" height="12" rx="3"/><rect x="10" y="17" width="12" height="12" rx="3"/><path d="M9 8h.1M23 8h.1M16 22h.1"/></svg>`;
    }

    function trainerIconSvg(type) {
      const paths = {
        prep: '<path d="M12 20l6-6 4 4 6-10M18 14l-3-8-8 3M26 8v20M8 21h5M7 27h19"/>',
        pronominal: '<path d="M8 10h16l-4-4M24 22H8l4 4M8 10v7M24 22v-7"/>',
        drill: '<path d="M7 25l18-18 6 6-18 18H7zM22 10l6 6M11 21l4 4"/>',
        tempus: '<circle cx="16" cy="17" r="11"/><path d="M16 9v9l5 3M12 3h8M16 3V1M26 25l3 3"/>'
      };
      return `<svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${paths[type] || paths.drill}</svg>`;
    }

    function clearTetrisTimers() {
      if (tetrisFallTimer) clearTimeout(tetrisFallTimer);
      if (tetrisAdvanceTimer) clearTimeout(tetrisAdvanceTimer);
      if (tetrisTtsFallbackTimer) clearTimeout(tetrisTtsFallbackTimer);
      tetrisFallTimer = null;
      tetrisAdvanceTimer = null;
      tetrisTtsFallbackTimer = null;
      tetrisPauseToken += 1;
    }

    function removeTetrisKeyboardControls() {
      if (tetrisKeyHandler) {
        window.removeEventListener("keydown", tetrisKeyHandler);
        tetrisKeyHandler = null;
      }
    }

    function installTetrisKeyboardControls() {
      if (tetrisKeyHandler) return;
      tetrisKeyHandler = (event) => {
        if (activeTrainer !== "irregular" || trainerMode !== "irregular-tetris") return;
        if (tetrisFeedback) {
          if (event.key === "Enter" || event.code === "Space") {
            event.preventDefault();
            advanceVerbTetris(true);
          }
          return;
        }
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          tetrisSelectedColumn = (tetrisSelectedColumn + (event.key === "ArrowRight" ? 1 : 3)) % 4;
          updateTetrisSelection();
        } else if (event.key === "ArrowDown" || event.code === "Space") {
          event.preventDefault();
          dropVerbTetrisBlock();
        } else if (/^[1-4]$/.test(event.key)) {
          event.preventDefault();
          selectVerbTetrisColumn(Number(event.key) - 1, true);
        }
      };
      window.addEventListener("keydown", tetrisKeyHandler);
    }

    function buildVerbTetrisQuestion(verb, pool) {
      const formTypes = [
        { key: "praesens3", label: "Präsens · er/sie/es" },
        { key: "praeteritum", label: "Präteritum" },
        { key: "partizip2", label: "Partizip II" }
      ];
      const target = formTypes[Math.floor(Math.random() * formTypes.length)];
      const correct = verb[target.key];
      const distractors = shuffle(pool
        .filter((entry) => entry.id !== verb.id)
        .map((entry) => entry[target.key])
        .filter((form, index, list) => form && normalized(form) !== normalized(correct) &&
          list.findIndex((candidate) => normalized(candidate) === normalized(form)) === index))
        .slice(0, 3);
      const options = [correct, ...distractors];
      const fallbackForms = [verb.praesens3, verb.praeteritum, verb.partizip2, `${verb.praeteritum}e`];
      for (const form of fallbackForms) {
        if (options.length >= 4) break;
        if (form && !options.some((option) => normalized(option) === normalized(form))) options.push(form);
      }
      return {
        verb,
        wordId: trainerWordId(verb, "irregular"),
        prompt: `${verb.infinitiv} → ${target.label}`,
        targetLabel: target.label,
        correct,
        options: shuffle(options),
        speakText: `${verb.infinitiv}, ${verb.praeteritum}, ${verb.partizip2}`
      };
    }

    function startVerbTetris() {
      clearTetrisTimers();
      removeTetrisKeyboardControls();
      window.stopGermanSpeech?.();
      const pool = getSelectedPool(IRREGULAR_VERBS);
      if (!pool.length) {
        trainerMode = "menu";
        render();
        const intro = document.querySelector(".vocab-trainer-intro");
        if (intro) {
          const notice = document.createElement("p");
          notice.className = "training-small-pool-note";
          notice.textContent = "Für diese Filterauswahl sind keine passenden Verben verfügbar.";
          intro.appendChild(notice);
        }
        return;
      }
      const roundLength = Math.min(12, pool.length);
      tetrisQuestions = drawTrainerShuffleBag("irregular:irregular-tetris", pool, roundLength)
        .map((verb) => buildVerbTetrisQuestion(verb, pool));
      tetrisIndex = 0;
      tetrisCorrectCount = 0;
      tetrisCombo = 0;
      tetrisLevel = 1;
      tetrisScore = 0;
      tetrisStacks = [0, 0, 0, 0];
      tetrisSelectedColumn = 0;
      tetrisFeedback = null;
      tetrisAwarded = false;
      trainerRoundState.startedAt = new Date().toISOString();
      trainerRoundState.roundToken = `vocab-${Date.now()}-${Math.random().toString(36).slice(2)}`;
      trainerRoundState.activityLogged = false;
      window.resetTrainingRoundState?.(trainerRoundState);
      window.VocabMastery?.beginRound("vt", trainerRoundState.roundToken);
      window.setTrainingFocusMode?.(true);
      trainerMode = "irregular-tetris";
      lastTrainerMode = "irregular-tetris";
      installTetrisKeyboardControls();
      render();
      window.resetAppScrollTop?.();
    }

    function renderVerbTetris(container, toolbar) {
      const question = tetrisQuestions[tetrisIndex];
      if (!question) {
        finishVerbTetris(container, toolbar);
        return;
      }
      installTetrisKeyboardControls();
      const fallDuration = Math.max(3600, 9000 - (tetrisLevel - 1) * 500);
      clearTetrisTimers();
      container.innerHTML = `
        ${toolbar}
        <section class="game-stage-box verb-tetris-stage">
          ${window.renderTrainingProgress?.(trainerRoundState, {
            total: tetrisQuestions.length,
            score: tetrisCorrectCount,
            reviewAction: "openVocabTrainerReview",
            currentAction: "returnFromVocabTrainerReview",
            returnAction: "returnFromVocabTrainerReview",
            exitAction: "openVocabTrainerMenu"
          }) || ""}
          <h2 class="training-module-title">Verben-Tetris</h2>
          <div class="tetris-scorebar">
            <span>Runde <b>${tetrisIndex + 1}/${tetrisQuestions.length}</b></span>
            <span>Level <b>${tetrisLevel}</b></span>
            <span>Combo <b>×${tetrisCombo}</b></span>
            <span>Punkte <b>${tetrisScore}</b></span>
          </div>
          <div class="tetris-board" style="--fall-duration:${fallDuration}ms">
            <div class="tetris-drop-zone">
              <div class="tetris-prompt-card"><span>Finde die passende Form</span><strong>${esc(question.prompt)}</strong></div>
              ${tetrisFeedback ? "" : `<div class="tetris-falling-block">${esc(question.verb.infinitiv)}<small>${esc(question.targetLabel)}</small></div>`}
            </div>
            <div class="tetris-slots" role="group" aria-label="Vier Antwort-Slots">
              ${question.options.map((option, column) => `<button type="button" class="tetris-slot ${column === tetrisSelectedColumn ? "is-selected" : ""} ${tetrisStacks[column] ? "has-stack" : ""} ${tetrisFeedback && normalized(option) === normalized(question.correct) ? "is-correct" : ""} ${tetrisFeedback && column === tetrisFeedback.column && !tetrisFeedback.correct ? "is-wrong" : ""}" onclick="selectVerbTetrisColumn(${column}, true)" aria-label="Slot ${column + 1}: ${esc(option)}" ${tetrisFeedback ? "disabled" : ""}>
                <span class="tetris-slot-stack">${"▰".repeat(Math.min(3, tetrisStacks[column]))}</span><span class="tetris-slot-number">${column + 1}</span><strong>${esc(option)}</strong>
              </button>`).join("")}
            </div>
          </div>
          ${tetrisFeedback ? `<div class="tetris-feedback ${tetrisFeedback.correct ? "is-correct" : "is-wrong"}" role="status" aria-live="polite">
              <span>${tetrisFeedback.correct ? `Perfekt! +${tetrisFeedback.points} Punkte ✨` : `Fast! Gesucht war „${esc(tetrisFeedback.correctForm)}“. Fehler kommt ins Fehlertraining.`}</span>
              <button type="button" class="duo-btn btn-blue btn-sm" onclick="advanceVerbTetris(true)">Weiter ▶</button>
            </div>` : ""}
          <div class="tetris-controls ${tetrisFeedback ? "is-locked" : ""}" aria-label="Steuerung">
            <button type="button" class="duo-btn btn-outline tetris-control" onclick="moveVerbTetrisColumn(-1)" aria-label="Nach links" ${tetrisFeedback ? "disabled" : ""}>◀</button>
            <button type="button" class="duo-btn btn-green tetris-control tetris-drop-button" onclick="dropVerbTetrisBlock()" ${tetrisFeedback ? "disabled" : ""}>▼ Drop</button>
            <button type="button" class="duo-btn btn-outline tetris-control" onclick="moveVerbTetrisColumn(1)" aria-label="Nach rechts" ${tetrisFeedback ? "disabled" : ""}>▶</button>
          </div>
          <p class="tetris-help">Tippe einen Slot an oder nutze ← →, ↓ / Leertaste und 1–4.</p>
          <div class="tetris-round-progress"><i style="width:${Math.round((tetrisIndex / tetrisQuestions.length) * 100)}%"></i></div>
        </section>
      `;
      if (!tetrisFeedback) {
        tetrisFallTimer = setTimeout(() => resolveVerbTetris(false, tetrisSelectedColumn), fallDuration);
      } else {
        startTetrisFeedbackPause(question.speakText, tetrisFeedback.correct);
      }
    }

    function updateTetrisSelection() {
      document.querySelectorAll(".tetris-slot").forEach((slot, index) => {
        slot.classList.toggle("is-selected", index === tetrisSelectedColumn);
        slot.setAttribute("aria-pressed", String(index === tetrisSelectedColumn));
      });
    }

    function advanceVerbTetris(manual = false) {
      if (trainerMode !== "irregular-tetris" || !tetrisFeedback) return;
      clearTetrisTimers();
      window.stopGermanSpeech?.();
      tetrisIndex += 1;
      tetrisFeedback = null;
      if (tetrisIndex >= tetrisQuestions.length) {
        trainerMode = "irregular-tetris-complete";
        removeTetrisKeyboardControls();
      }
      render();
      if (manual) window.resetAppScrollTop?.();
    }

    async function startTetrisFeedbackPause(text, wasCorrect) {
      const token = ++tetrisPauseToken;
      const minDelay = wasCorrect ? 1800 : 2800;
      const minReadable = new Promise((resolve) => {
        tetrisAdvanceTimer = setTimeout(() => {
          if (token === tetrisPauseToken) resolve();
        }, minDelay);
      });
      const speechResult = typeof window.speakGermanWord === "function"
        ? window.speakGermanWord(text, null, { silent: true })
        : Promise.resolve({ spoken: false, reason: "unsupported" });
      const speechWithFallback = Promise.race([
        Promise.resolve(speechResult),
        new Promise((resolve) => {
          tetrisTtsFallbackTimer = setTimeout(() => {
            window.stopGermanSpeech?.();
            resolve({ spoken: false, reason: "timeout" });
          }, 6500);
        })
      ]);
      const result = await speechWithFallback;
      if (tetrisTtsFallbackTimer) {
        clearTimeout(tetrisTtsFallbackTimer);
        tetrisTtsFallbackTimer = null;
      }
      await minReadable;
      if (token !== tetrisPauseToken || trainerMode !== "irregular-tetris" || !tetrisFeedback) return;
      if (result?.spoken) {
        tetrisAdvanceTimer = setTimeout(() => {
          if (token === tetrisPauseToken) advanceVerbTetris(false);
        }, 450);
      } else {
        advanceVerbTetris(false);
      }
    }

    function resolveVerbTetris(isCorrect, column) {
      if (trainerMode !== "irregular-tetris" || tetrisFeedback) return;
      clearTetrisTimers();
      const question = tetrisQuestions[tetrisIndex];
      if (!question) return;
      const correctColumn = question.options.findIndex((option) => normalized(option) === normalized(question.correct));
      const landedColumn = Number.isInteger(column) ? column : correctColumn;
      if (isCorrect) {
        tetrisCorrectCount += 1;
        window.VocabMastery?.recordOutcome(question.wordId, "vt", true, trainerRoundState.roundToken);
        window.recordVocabMastery?.(window.VocabMastery?.getTerm(question.wordId));
        tetrisCombo += 1;
        tetrisLevel = Math.floor(tetrisCorrectCount / 5) + 1;
        const points = 10 * tetrisLevel * Math.min(tetrisCombo, 5);
        tetrisScore += points;
        tetrisFeedback = { correct: true, points, correctForm: question.correct, column: landedColumn };
        if (typeof window.playSoundEffect === "function") window.playSoundEffect("correct");
      } else {
        window.VocabMastery?.recordOutcome(question.wordId, "vt", false, trainerRoundState.roundToken);
        tetrisStacks[Math.max(0, Math.min(3, landedColumn))] += 1;
        tetrisCombo = 0;
        tetrisFeedback = { correct: false, correctForm: question.correct, column: landedColumn };
        const explanation = `${question.verb.infinitiv} – ${question.verb.praesens3} – ${question.verb.praeteritum} – ${question.verb.partizip2} (${question.verb.hilfsverb}).`;
        const selectedAnswer = question.options[landedColumn] || "";
        recordError(
          {
            id: `${question.verb.id}-${question.targetLabel}`,
            type: "mc",
            prompt: `${question.verb.infinitiv} → ${question.targetLabel}`,
            topic: "Unregelmäßige Verben · Verben-Tetris",
            options: question.options,
            correct: correctColumn,
            answer: question.correct,
            why: explanation
          },
          question.correct,
          explanation,
          "Unregelmäßige Verben · Verben-Tetris",
          {
            subId: "vocab:unregelm-verben",
            type: "mc",
            options: question.options,
            userWrongAnswer: normalized(selectedAnswer) === normalized(question.correct) ? "Keine Antwort" : selectedAnswer || "Keine Antwort"
          }
        );
        if (typeof window.playSoundEffect === "function") window.playSoundEffect("wrong");
      }
      window.recordTrainingSnapshot?.(trainerRoundState, {
        index: tetrisIndex,
        question,
        renderedOptions: question.options,
        selectedAnswer: question.options[landedColumn] || "Keine Antwort",
        correctAnswer: question.correct,
        status: isCorrect ? "correct" : "wrong",
        feedback: tetrisFeedback.correctForm,
        rule: `${question.verb.infinitiv} – ${question.verb.praesens3} – ${question.verb.praeteritum} – ${question.verb.partizip2} (${question.verb.hilfsverb}).`,
        hint: question.targetLabel
      });
      trainerRoundState.frontierIndex = tetrisIndex;
      render();
    }

    function finishVerbTetris(container, toolbar) {
      trainerRoundState.completed = true;
      window.setTrainingFocusMode?.(false);
      clearTetrisTimers();
      removeTetrisKeyboardControls();
      if (!tetrisAwarded) {
        if (trainerRoundState.roundToken) window.VocabMastery?.commitRound(trainerRoundState.roundToken);
        const bonus = 20 + tetrisCorrectCount * 2;
        if (typeof window.recordCompletedRound === "function") {
          window.recordCompletedRound({
            total: tetrisQuestions.length,
            wrong: tetrisQuestions.length - tetrisCorrectCount,
            grammar: false,
            perfectEligible: true
          });
        }
        if (typeof window.awardXP === "function") window.awardXP(bonus);
        tetrisAwarded = true;
      }
      if (!trainerRoundState.activityLogged) {
        trainerRoundState.activityLogged = true;
        window.ActivityTracker?.logCompletedActivity({
          type: "vocab",
          title: "Unregelmäßige Verben · Tetris",
          startedAt: trainerRoundState.startedAt,
          endedAt: new Date(),
          xpEarned: 20 + tetrisCorrectCount * 2,
          correct: tetrisCorrectCount,
          total: tetrisQuestions.length,
          mistakes: Math.max(0, tetrisQuestions.length - tetrisCorrectCount),
          roundToken: trainerRoundState.roundToken
        });
      }
      trainerMode = "irregular-tetris-complete";
      container.innerHTML = `
        ${toolbar}
        <div class="game-stage-box training-complete-card verb-tetris-complete">
          ${window.renderTrainingProgress?.(trainerRoundState, {
            total: tetrisQuestions.length,
            score: tetrisCorrectCount,
            reviewAction: "openVocabTrainerReview",
            currentAction: "returnFromVocabTrainerReview",
            returnAction: "returnFromVocabTrainerReview",
            exitAction: "openVocabTrainerMenu"
          }) || ""}
          <div class="trainer-complete-icon">🏆</div><span class="pill-badge pill-green">Level ${tetrisLevel} · ${tetrisScore} Punkte</span>
          <h2>Stark gespielt!</h2><p>${tetrisCorrectCount} von ${tetrisQuestions.length} Verbformen richtig · XP wurden deinem Fortschritt gutgeschrieben.</p>
          <div class="training-stage-actions"><button type="button" class="duo-btn btn-green" onclick="restartVocabTrainer()">Noch eine Runde ↻</button><button type="button" class="duo-btn btn-outline" onclick="openVocabTrainerMenu()">Modus wählen</button></div>
        </div>
      `;
      trainerRoundState.resultsHtml = container.innerHTML;
    }

    function renderVerbTetrisComplete(container, toolbar) {
      finishVerbTetris(container, toolbar);
    }

    function selectVerbTetrisColumn(column, drop = false) {
      if (trainerMode !== "irregular-tetris" || tetrisFeedback) return;
      tetrisSelectedColumn = Math.max(0, Math.min(3, Number(column)));
      if (drop) resolveVerbTetris(normalized(tetrisQuestions[tetrisIndex].options[tetrisSelectedColumn]) === normalized(tetrisQuestions[tetrisIndex].correct), tetrisSelectedColumn);
      else render();
    }

    function moveVerbTetrisColumn(direction) {
      if (trainerMode !== "irregular-tetris" || tetrisFeedback) return;
      tetrisSelectedColumn = (tetrisSelectedColumn + Number(direction) + 4) % 4;
      updateTetrisSelection();
    }

    function dropVerbTetrisBlock() {
      if (trainerMode !== "irregular-tetris" || tetrisFeedback) return;
      const question = tetrisQuestions[tetrisIndex];
      resolveVerbTetris(normalized(question.options[tetrisSelectedColumn]) === normalized(question.correct), tetrisSelectedColumn);
    }
  function applyVocabTrainerAnswerStates(question, expected, supplied) {
    document.querySelectorAll(".trainer-option").forEach((button) => {
      button.classList.remove("is-selected", "selected", "is-correct", "is-wrong", "correct", "wrong");
    });

    if (activeTrainer === "prepositions") {
      document.querySelectorAll(".trainer-option").forEach((button) => {
        const answer = button.dataset.answer || "";
        const isChosen = normalized(answer) === normalized(supplied);
        const isCorrectAnswer = normalized(answer) === normalized(expected);
        if (isCorrectAnswer) button.classList.add("is-correct");
        if (isChosen && !isCorrectAnswer) button.classList.add("is-wrong");
      });
      return;
    }

    if (trainerMode === "irregular-drill") {
      const fields = [
        ["irregular-praeteritum", [question.praeteritum, ...(question.praeteritumAlternativen || [])]],
        ["irregular-partizip", [question.partizip2]],
        ["irregular-auxiliary", [question.hilfsverb]]
      ];
      fields.forEach(([field, accepted]) => {
        const selected = selectedTrainerAnswers[field] || "";
        document.querySelectorAll(`.trainer-option[data-field="${field}"]`).forEach((button) => {
          const answer = button.dataset.answer || "";
          const isChosen = normalized(answer) === normalized(selected);
          const isCorrectAnswer = accepted.some((form) => normalized(answer) === normalized(form));
          if (isCorrectAnswer) button.classList.add("is-correct");
          if (isChosen && !isCorrectAnswer) button.classList.add("is-wrong");
        });
      });
      return;
    }

    if (trainerMode === "irregular-tempus") {
      const fields = [
        ["tempus-praeteritum", (() => {
          const forms = getTempusSentences(question);
          return [forms.praeteritum, ...(question.praeteritumAlternativen || []).map((form) =>
            forms.praeteritum.replace(question.praeteritum, form)
          )];
        })()],
        ["tempus-perfekt", [getTempusSentences(question).perfekt]]
      ];
      fields.forEach(([field, accepted]) => {
        const selected = selectedTrainerAnswers[field] || "";
        document.querySelectorAll(`.trainer-option[data-field="${field}"]`).forEach((button) => {
          const answer = button.dataset.answer || "";
          const isChosen = normalized(answer) === normalized(selected);
          const isCorrectAnswer = accepted.some((form) => normalized(answer) === normalized(form));
          if (isCorrectAnswer) button.classList.add("is-correct");
          if (isChosen && !isCorrectAnswer) button.classList.add("is-wrong");
        });
      });
    }
  }

  function submitAnswer() {
    if (answered) return;
    const question = questions[currentIndex];
    let correct = false;
    let expected = "";
    let supplied = "";
    let explanation = "";
    if (activeTrainer === "prepositions" && trainerMode === "prep-context") {
      supplied = selectedTrainerAnswers["prep-context"] || "";
      expected = `${question.preposition} + ${question.kasus}`;
      correct = normalized(supplied) === normalized(expected);
      explanation = question.hint;
    } else if (activeTrainer === "prepositions") {
      const answer = document.getElementById("trainer-pronominal-answer");
      const key = document.querySelector(".trainer-answer-key");
      supplied = answer.value;
      expected = key.dataset.answer;
      correct = normalized(supplied) === normalized(expected);
      explanation = `Mit „${question.preposition}“ lautet die passende Pronominalform ${expected}.`;
    } else if (trainerMode === "irregular-drill") {
      const selectedPraeteritum = selectedTrainerAnswers["irregular-praeteritum"] || "";
      const selectedPartizip = selectedTrainerAnswers["irregular-partizip"] || "";
      const selectedAuxiliary = selectedTrainerAnswers["irregular-auxiliary"] || "";
      supplied = `${selectedPraeteritum} | ${selectedPartizip} | ${selectedAuxiliary}`;
      expected = `${question.praeteritum} | ${question.partizip2} | ${question.hilfsverb}`;
      correct = [question.praeteritum, ...question.praeteritumAlternativen]
        .some((form) => normalized(selectedPraeteritum) === normalized(form)) &&
        normalized(selectedPartizip) === normalized(question.partizip2) &&
        selectedAuxiliary === question.hilfsverb;
      explanation = `${question.infinitiv} – ${question.praesens3} – ${question.praeteritum} – ${question.partizip2} (${question.hilfsverb}).`;
    } else {
      const selectedPraeteritum = selectedTrainerAnswers["tempus-praeteritum"] || "";
      const selectedPerfekt = selectedTrainerAnswers["tempus-perfekt"] || "";
      supplied = `${selectedPraeteritum} | ${selectedPerfekt}`;
      const forms = getTempusSentences(question);
      const expectedPreterite = forms.praeteritum;
      const expectedPerfect = forms.perfekt;
      expected = `${expectedPreterite} | ${expectedPerfect}`;
      const acceptedPreteriteSentences = [expectedPreterite, ...question.praeteritumAlternativen.map((form) =>
        expectedPreterite.replace(question.praeteritum, form)
      )];
      correct = acceptedPreteriteSentences.some((form) => normalized(selectedPraeteritum) === normalized(form)) &&
        normalized(selectedPerfekt) === normalized(expectedPerfect);
      explanation = `Präteritum: ${expectedPreterite}. Perfekt: ${expectedPerfect}.`;
    }
    answered = true;
    applyVocabTrainerAnswerStates(question, expected, supplied);
    if (correct) {
      correctCount += 1;
      const modeId = trainerModeId(activeTrainer, trainerMode);
      if (modeId && question.wordId) {
        window.VocabMastery?.recordOutcome(question.wordId, modeId, true, trainerRoundState.roundToken);
        window.recordVocabMastery?.(window.VocabMastery.getTerm(question.wordId));
      }
      if (typeof window.awardXP === "function") window.awardXP(10);
    } else {
      const modeId = trainerModeId(activeTrainer, trainerMode);
      if (modeId && question.wordId) window.VocabMastery?.recordOutcome(question.wordId, modeId, false, trainerRoundState.roundToken);
      if (activeTrainer === "prepositions" && trainerMode === "prep-context") {
        const expectedOption = `${question.preposition} + ${question.kasus}`;
        const options = Array.from(document.querySelectorAll('.trainer-option[data-field="prep-context"]'))
          .map((button) => button.dataset.answer);
        recordError(
          {
            id: `${question.id}-prep-context`,
            type: "mc",
            prompt: `${question.verb}: ${question.sentence.replace("___", "_____")} (Präposition + Kasus)`,
            options,
            correct: options.indexOf(expectedOption),
            answer: expectedOption,
            why: explanation
          },
          expectedOption,
          explanation,
          "Verben mit Präpositionen",
          { subId: "vocab:verben-praep", type: "mc", options, userWrongAnswer: supplied }
        );
      } else if (activeTrainer === "prepositions") {
        const options = Array.from(document.querySelectorAll(".trainer-option"))
          .map((button) => button.dataset.answer)
          .filter(Boolean);
        const prompt = `${question.verb}: ${question.sentence}`;
        recordError(
          {
            id: `${question.id}-${trainerMode}-${currentIndex}`,
            type: "mc",
            prompt,
            options,
            correct: Math.max(0, options.indexOf(expected)),
            answer: expected,
            why: explanation
          },
          expected,
          explanation,
          "Verben mit Präpositionen",
          { subId: "vocab:verben-praep", type: "mc", options, userWrongAnswer: supplied }
        );
      } else {
        const isIrregularDrill = trainerMode === "irregular-drill";
        const selectedFields = isIrregularDrill
          ? ["irregular-praeteritum", "irregular-partizip", "irregular-auxiliary"]
          : ["tempus-praeteritum", "tempus-perfekt"];
        let acceptedFieldAnswers;
        if (isIrregularDrill) {
          acceptedFieldAnswers = [
            [question.praeteritum, ...question.praeteritumAlternativen],
            [question.partizip2],
            [question.hilfsverb]
          ];
        } else {
          const forms = getTempusSentences(question);
          acceptedFieldAnswers = [
            [forms.praeteritum, ...question.praeteritumAlternativen.map((form) =>
              forms.praeteritum.replace(question.praeteritum, form)
            )],
            [forms.perfekt]
          ];
        }
        const options = [expected];
        selectedFields.forEach((field) => {
          const fieldOptions = Array.from(document.querySelectorAll(`.trainer-option[data-field="${field}"]`))
            .map((button) => button.dataset.answer)
            .filter(Boolean);
          fieldOptions.forEach((option) => {
            const partIndex = selectedFields.indexOf(field);
            if (acceptedFieldAnswers[partIndex].some((accepted) => normalized(accepted) === normalized(option))) return;
            const parts = expected.split(" | ");
            parts[partIndex] = option;
            const candidate = parts.join(" | ");
            if (!options.includes(candidate)) options.push(candidate);
          });
        });
        const uniqueOptions = options.slice(0, 4);
        const prompt = `${question.infinitiv}: ${question.meaning}`;
        recordError(
          {
            id: `${question.id}-${trainerMode}`,
            type: "mc",
            prompt,
            options: uniqueOptions,
            correct: uniqueOptions.indexOf(expected),
            answer: expected,
            why: explanation
          },
          expected,
          explanation,
          "Unregelmäßige Verben",
          {
            subId: "vocab:unregelm-verben",
            type: "mc",
            options: uniqueOptions,
            userWrongAnswer: supplied
          }
        );
      }
    }
    window.recordTrainingSnapshot?.(trainerRoundState, {
      index: currentIndex,
      question,
      renderedOptions: Array.from(document.querySelectorAll(".trainer-option")).map((button) => button.dataset.answer),
      selectedAnswer: supplied,
      correctAnswer: expected,
      status: correct ? "correct" : "wrong",
      feedback: explanation,
      rule: explanation,
      hint: question.hint || ""
    });
    trainerRoundState.frontierIndex = currentIndex;
    document.querySelectorAll(".trainer-option").forEach((button) => {
      button.classList.add("is-answered");
    });
    const checkButton = document.querySelector(".vocab-trainer-stage .btn-green");
    if (checkButton) checkButton.classList.add("hidden");
    const actions = document.querySelector(".vocab-trainer-stage .training-stage-actions");
    if (actions && !actions.querySelector(".btn-blue")) {
      actions.insertAdjacentHTML("beforeend", `<button type="button" class="duo-btn btn-blue" onclick="nextVocabTrainerQuestion()">Weiter ▶</button>`);
    }
    const feedback = document.getElementById("vocab-trainer-feedback");
    if (feedback) {
      feedback.className = `trainer-feedback is-visible ${correct ? "is-correct" : "is-wrong"}`;
      feedback.innerHTML = correct
        ? `<strong>Richtig! +10 XP</strong><span>${esc(explanation)}</span>`
        : `<strong>Noch nicht ganz.</strong><span>Richtige Lösung: <b>${esc(expected)}</b></span><span>${esc(explanation)}</span>`;
      feedback.insertAdjacentHTML("beforeend", `<span class="training-advance-hint">Weiter oder Antwort tippen</span>`);
    }
  }

  function renderComplete(container, toolbar, title) {
    trainerRoundState.completed = true;
    window.setTrainingFocusMode?.(false);
    const bonus = 20;
    if (typeof window.recordCompletedRound === "function") {
      window.recordCompletedRound({
        total: questions.length,
        wrong: questions.length - correctCount,
        grammar: false,
        perfectEligible: true
      });
    }
    if (typeof window.awardXP === "function") window.awardXP(bonus);
    if (!trainerRoundState.activityLogged) {
      trainerRoundState.activityLogged = true;
      window.ActivityTracker?.logCompletedActivity({
        type: "vocab",
        title: title || "Wortschatz-Training",
        startedAt: trainerRoundState.startedAt,
        endedAt: new Date(),
        xpEarned: correctCount * 10 + bonus,
        correct: correctCount,
        total: questions.length,
        mistakes: Math.max(0, questions.length - correctCount),
        roundToken: trainerRoundState.roundToken
      });
    }
    trainerMode = "menu";
    container.innerHTML = `
      ${toolbar}
      <div class="game-stage-box training-complete-card">
        ${window.renderTrainingProgress?.(trainerRoundState, {
          total: questions.length,
          score: correctCount,
          reviewAction: "openVocabTrainerReview",
          currentAction: "returnFromVocabTrainerReview",
          returnAction: "returnFromVocabTrainerReview",
          exitAction: "closeVocabTrainer"
        }) || ""}
        <div class="trainer-complete-icon">🏆</div>
        <h2>${esc(title)} abgeschlossen</h2>
        <p>${correctCount} von ${questions.length} richtig · +${correctCount * 10 + bonus} XP</p>
        <div class="training-stage-actions">
          <button type="button" class="duo-btn btn-green" onclick="restartVocabTrainer()">Noch eine Runde ↻</button>
          <button type="button" class="duo-btn btn-outline" onclick="openVocabTrainerMenu()">Modus wählen</button>
          <button type="button" class="duo-btn btn-outline" onclick="closeVocabTrainer()">Zur Übersicht</button>
        </div>
      </div>
    `;
    trainerRoundState.resultsHtml = container.innerHTML;
  }

  window.VocabTrainers = {
    getDataCounts: () => ({
      prepositions: PREPOSITION_VERBS.length,
      uniquePrepositionVerbs: new Set(PREPOSITION_VERBS.map((item) => item.verb)).size,
      uniquePrepositions: new Set(PREPOSITION_VERBS.map((item) =>
        `${item.verb}|${item.preposition}|${item.kasus}`
      )).size,
      irregular: IRREGULAR_VERBS.length,
      uniqueIrregular: new Set(IRREGULAR_VERBS.map((item) => item.infinitiv)).size
    }),
    getAuditData: () => ({
      prepositions: PREPOSITION_VERBS.map((item) => ({ ...item })),
      irregular: IRREGULAR_VERBS.map((item) => ({ ...item })),
      tetris: IRREGULAR_VERBS.map((item) => item.infinitiv)
    }),
    getEligibilityAudit: () => {
      const items = window.getVocabularyTrainingPool?.("all", "all") || [];
      const resolver = (term, pos) => window.VocabMastery?.resolveWordId(term, pos) || null;
      return {
        prepositions: getTrainerEligibility("pc", items, resolver).audit,
        irregular: getTrainerEligibility("id", items, resolver).audit
      };
    },
    getTetrisAuditState: () => ({
      activeTrainer,
      mode: trainerMode,
      index: tetrisIndex,
      feedback: tetrisFeedback ? { ...tetrisFeedback } : null,
      correctColumn: tetrisQuestions[tetrisIndex]?.options.findIndex((option) =>
        normalized(option) === normalized(tetrisQuestions[tetrisIndex]?.correct)
      ),
      question: tetrisQuestions[tetrisIndex] ? {
        prompt: tetrisQuestions[tetrisIndex].prompt,
        options: [...tetrisQuestions[tetrisIndex].options],
        correct: tetrisQuestions[tetrisIndex].correct
      } : null,
      roundQuestions: tetrisQuestions.map((item) => item.verb.infinitiv),
      roundOptionSets: tetrisQuestions.map((item) => ({
        options: [...item.options],
        correct: item.correct
      })),
      timers: {
        fall: Boolean(tetrisFallTimer),
        advance: Boolean(tetrisAdvanceTimer),
        ttsFallback: Boolean(tetrisTtsFallbackTimer)
      },
      keyboard: Boolean(tetrisKeyHandler)
    }),
    getRoundAuditState: () => ({
      activeTrainer,
      mode: trainerMode,
      questions: questions.map((question) => ({
        id: question.id,
        key: trainerItemKey(question)
      }))
    }),
    getCards() {
      const prepositionGlyph = window.DeutschCoachVisuals?.getVocab("prepositions") || "linkedPills";
      const irregularGlyph = window.DeutschCoachVisuals?.getVocab("irregular") || "verbSteps";
      return [
        `<article class="game-card game-launcher-card accent-prepositions" data-accent="prepositions" style="--card-accent: #38BDF8;" onclick="openVocabTrainer('prepositions')">
          <div class="game-card-top-row">
            <span class="game-card-tag">Verben & Präpositionen</span>
            <span class="game-duration-badge tabular-nums">⏱ ~2 Min.</span>
          </div>
          <div class="game-card-main">
            <div class="game-card-content"><h3 class="game-card-title" lang="de">Verben mit Präpositionen</h3><p class="game-card-desc">Kasus, feste Präpositionen und da(r)-/wo(r)-Adverbien üben.</p></div>
            <div class="game-card-art">${window.DeutschCoachVisuals?.renderSvg(prepositionGlyph, "vocab-card-glyph") || ""}</div>
          </div>
          <button type="button" class="game-glass-cta" onclick="event.stopPropagation(); openVocabTrainer('prepositions')">Spielen ▶</button></article>`,
        `<article class="game-card game-launcher-card accent-irregular-verbs" data-accent="irregular-verbs" style="--card-accent: #10B981;" onclick="openVocabTrainer('irregular')">
          <div class="game-card-top-row">
            <span class="game-card-tag">Stammformen & Tempus</span>
            <span class="game-duration-badge tabular-nums">⏱ ~3 Min.</span>
          </div>
          <div class="game-card-main">
            <div class="game-card-content"><h3 class="game-card-title" lang="de">Unregelmäßige Verben</h3><p class="game-card-desc">Wichtige starke Verben, Stammformen und Vergangenheitsformen trainieren.</p></div>
            <div class="game-card-art">${window.DeutschCoachVisuals?.renderSvg(irregularGlyph, "vocab-card-glyph") || ""}</div>
          </div>
          <button type="button" class="game-glass-cta" onclick="event.stopPropagation(); openVocabTrainer('irregular')">Spielen ▶</button></article>`
      ];
    },
    isOpen: () => activeTrainer !== null,
    suspend() {
      if (trainerRoundState.roundToken) window.VocabMastery?.abortRound(trainerRoundState.roundToken);
      if (trainerMode !== "irregular-tetris") return;
      clearTetrisTimers();
      removeTetrisKeyboardControls();
      window.stopGermanSpeech?.();
    },
    resetRound() {
      if (trainerRoundState.roundToken) window.VocabMastery?.abortRound(trainerRoundState.roundToken);
      clearTetrisTimers();
      removeTetrisKeyboardControls();
      window.stopGermanSpeech?.();
      trainerMode = "menu";
      questions = [];
      currentIndex = 0;
      answered = false;
      selectedTrainerAnswers = {};
      trainerRoundState.answersHistory = [];
      window.setTrainingFocusMode?.(false);
    },
    open(name) {
      activeTrainer = name === "irregular" ? "irregular" : "prepositions";
      trainerMode = "menu";
      questions = [];
      answered = false;
      selectedTrainerAnswers = {};
      if (!window.consumePendingCloudFullRender?.()) window.renderTrainingView();
      window.resetAppScrollTop?.();
    },
    close() {
      if (trainerRoundState.roundToken) window.VocabMastery?.abortRound(trainerRoundState.roundToken);
      clearTetrisTimers();
      removeTetrisKeyboardControls();
      window.stopGermanSpeech?.();
      activeTrainer = null;
      trainerMode = "menu";
      questions = [];
      answered = false;
      selectedTrainerAnswers = {};
      trainerRoundState.answersHistory = [];
      window.setTrainingFocusMode?.(false);
    },
    render
  };

  window.openVocabTrainer = (name) => window.VocabTrainers.open(name);
  window.closeVocabTrainer = () => {
    window.VocabTrainers.close();
    if (!window.consumePendingCloudFullRender?.()) window.renderTrainingView();
    window.resetAppScrollTop?.();
  };
  window.startVocabTrainer = start;
  window.submitVocabTrainerAnswer = submitAnswer;
  window.openVocabTrainerMenu = () => {
    if (trainerRoundState.roundToken) window.VocabMastery?.abortRound(trainerRoundState.roundToken);
    clearTetrisTimers();
    removeTetrisKeyboardControls();
    window.stopGermanSpeech?.();
    trainerRoundState.answersHistory = [];
    trainerRoundState.reviewIndex = null;
    trainerMode = "menu";
    window.setTrainingFocusMode?.(false);
    if (!window.consumePendingCloudFullRender?.()) render();
    window.resetAppScrollTop?.();
  };
  window.restartVocabTrainer = () => start(lastTrainerMode || (activeTrainer === "prepositions" ? "prep-context" : "irregular-drill"));
  window.selectVerbTetrisColumn = selectVerbTetrisColumn;
  window.moveVerbTetrisColumn = moveVerbTetrisColumn;
  window.dropVerbTetrisBlock = dropVerbTetrisBlock;
  window.advanceVerbTetris = advanceVerbTetris;
  window.nextVocabTrainerQuestion = () => {
    if (!answered || window.getTrainingAdvanceDelay?.(trainerRoundState)) return;
    window.stopGermanSpeech?.();
    window.markTrainingAdvanced?.(trainerRoundState);
    currentIndex += 1;
    trainerRoundState.frontierIndex = currentIndex;
    if (currentIndex >= questions.length && trainerRoundState.roundToken) {
      window.VocabMastery?.commitRound(trainerRoundState.roundToken);
    }
    answered = false;
    selectedTrainerAnswers = {};
    render();
    window.resetAppScrollTop?.();
  };
  window.chooseVocabTrainerOption = (button) => {
    if (answered) return window.nextVocabTrainerQuestion();
    document.getElementById("trainer-pronominal-answer").value = button.dataset.answer;
    document.querySelectorAll(".trainer-option").forEach((option) => option.classList.toggle("is-selected", option === button));
    submitAnswer();
  };
  window.chooseVocabTrainerField = (button) => {
    if (answered) return window.nextVocabTrainerQuestion();
    const field = button.dataset.field;
    if (!field) return;
    selectedTrainerAnswers[field] = button.dataset.answer;
    document.querySelectorAll(`.trainer-option[data-field="${field}"]`)
      .forEach((option) => option.classList.toggle("is-selected", option === button));
    const requiredFields = trainerMode === "prep-context"
      ? ["prep-context"]
      : trainerMode === "irregular-drill"
        ? ["irregular-praeteritum", "irregular-partizip", "irregular-auxiliary"]
        : ["tempus-praeteritum", "tempus-perfekt"];
    if (requiredFields.every((requiredField) => selectedTrainerAnswers[requiredField])) submitAnswer();
  };

  window.openVocabTrainerReview = (index) => {
    const max = trainerRoundState.answersHistory.length - 1;
    if (!Number.isInteger(index) || index < 0 || index > max) return window.returnFromVocabTrainerReview();
    clearTetrisTimers();
    removeTetrisKeyboardControls();
    window.stopGermanSpeech?.();
    trainerRoundState.reviewIndex = index;
    const entry = trainerRoundState.answersHistory[index];
    const total = trainerMode === "irregular-tetris" || trainerMode === "irregular-tetris-complete"
      ? tetrisQuestions.length
      : questions.length;
    const container = document.getElementById("main-view");
    if (!container) return;
    const toolbar = window.getTrainingToolbar?.("vocabulary", false) || "";
    container.innerHTML = `${toolbar}<div class="game-stage-box">
      ${window.renderTrainingProgress?.(trainerRoundState, {
        total,
        score: trainerMode === "irregular-tetris" || trainerMode === "irregular-tetris-complete" ? tetrisCorrectCount : correctCount,
        reviewAction: "openVocabTrainerReview",
        currentAction: "returnFromVocabTrainerReview",
        returnAction: "returnFromVocabTrainerReview",
        exitAction: "openVocabTrainerMenu"
      }) || ""}
      <section class="training-review-card">
        <span class="training-review-verdict is-${entry.status}">${entry.status === "correct" ? "Richtig" : "Falsch"}</span>
        <h2>${esc(entry.question?.prompt || entry.question?.infinitiv || "Frage")}</h2>
        ${entry.renderedOptions?.length ? `<div class="game-options-grid">${entry.renderedOptions.map((option) => `<button type="button" class="game-option-btn" data-no-advance>${esc(option)}</button>`).join("")}</div>` : ""}
        <dl class="training-answer-summary"><div><dt>Deine Antwort</dt><dd>${esc(entry.selectedAnswer || "—")}</dd></div><div><dt>Richtige Antwort</dt><dd>${esc(entry.correctAnswer || "—")}</dd></div></dl>
        <p class="training-review-rule">${esc(entry.feedback || entry.rule || "")}</p>
        ${window.speakerButton?.(entry.question?.speakText || entry.question?.infinitiv || entry.question?.verb || entry.question?.sentence || "") || ""}
      </section>
    </div>`;
    window.setTrainingFocusMode?.(!trainerRoundState.completed);
    window.resetAppScrollTop?.();
  };

  window.returnFromVocabTrainerReview = () => {
    trainerRoundState.reviewIndex = null;
    const container = document.getElementById("main-view");
    if (trainerRoundState.completed && container && trainerRoundState.resultsHtml) {
      container.innerHTML = trainerRoundState.resultsHtml;
      return window.resetAppScrollTop?.();
    }
    if (trainerMode === "irregular-tetris") installTetrisKeyboardControls();
    if (!trainerRoundState.completed) window.setTrainingFocusMode?.(true);
    render();
    window.resetAppScrollTop?.();
  };

  window.addEventListener("keydown", (event) => {
    if (!activeTrainer || trainerMode === "irregular-tetris" || trainerMode === "menu") return;
    const active = document.activeElement;
    if (active?.closest("input, textarea, select, [data-no-advance], .training-audio-button, .training-exit-button")) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      const base = trainerRoundState.reviewIndex ?? trainerRoundState.answersHistory.length - 1;
      window.openVocabTrainerReview(Math.max(0, Math.min(trainerRoundState.answersHistory.length - 1,
        base + (event.key === "ArrowRight" ? 1 : -1))));
      return;
    }
    if ((event.key === "Enter" || event.code === "Space") && answered) {
      if (active?.matches("button") && !active.matches(".trainer-option")) return;
      event.preventDefault();
      window.nextVocabTrainerQuestion();
    }
  });

  document.addEventListener("click", (event) => {
    if (!answered || trainerRoundState.reviewIndex !== null) return;
    if (event.target.closest(".vocab-trainer-stage") && window.canAdvanceFromInteraction?.(event)) {
      window.nextVocabTrainerQuestion();
    }
  });
})();

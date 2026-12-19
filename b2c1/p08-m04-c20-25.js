(window.B2C1_PACKS = window.B2C1_PACKS || []).push({
  id: "p08",
  chapters: {
    "b2c1-m04-c20": {
      status: "ready",
      subtitle: "Position und Richtung mit den zwei Kasus der Wechselpräpositionen unterscheiden",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Die neun Wechselpräpositionen an, auf, hinter, in, neben, über, unter, vor und zwischen stehen bei einer Ruheposition mit Dativ und bei einer Ortsveränderung oder Richtung mit Akkusativ. Entscheidend ist die Bedeutung des ganzen Prädikats, nicht nur das Verb allein: Er sitzt auf dem Stuhl bezeichnet den Ort, er setzt sich auf den Stuhl dagegen das Ziel der Bewegung. Einige Verben können je nach Konstruktion Position oder Bewegung ausdrücken. Bei über und unter ist zwischen zwei konkreten Ebenen oder Bereichen zu unterscheiden; durch den übertragenen Gebrauch entsteht oft ein fester Ausdruck, dessen Kasus gelernt werden muss. Ortsangaben antworten auf wo?, Richtungsangaben auf wohin?",
        merksatz: "wo? + Dativ; wohin? + Akkusativ. Bei Bewegung zählt das Ziel, nicht das erkennbare Verb allein.",
        probe: "Frage im Satz nach wo oder wohin. Bleibt ein Gegenstand an einem Ort, wähle den Dativ; wird ein Ziel erreicht oder ein Objekt bewegt, wähle den Akkusativ. Prüfe danach Genus, Artikel und gegebenenfalls Adjektivending.",
        signalWords: ["wo + Dativ", "wohin + Akkusativ", "an, auf, hinter", "in, neben, über", "unter, vor, zwischen"],
        typicalTrap: "Hängen enthält oft eine Position, hängt aber nicht immer den Dativ aus; Ich hänge das Bild an die Wand ist eine Bewegung mit Akkusativ. Auch wohnen, stehen und sitzen können durch eine zielgerichtete Ergänzung mit Dynamik kombiniert werden.",
        examples: [
          { ok: "Die Lampe hängt über dem Tisch.", bad: "Die Lampe hängt über den Tisch.", why: "Das feste Hängen beantwortet wo? und verlangt den Dativ." },
          { ok: "Lea stellt die Lampe über den Tisch.", bad: "Lea stellt die Lampe über dem Tisch.", why: "Das Stellen nennt ein neues Ziel und verlangt den Akkusativ." },
          { ok: "Die Tasche liegt unter dem Fenster.", bad: "Die Tasche liegt unter das Fenster.", why: "Die Lage wird mit unter + Dativ ausgedrückt." },
          { ok: "Er schiebt die Tasche unter das Bett.", bad: "Er schiebt die Tasche unter dem Bett.", why: "Schieben bezeichnet die Bewegung zu einem Ziel." },
          { ok: "Zwischen den Häusern steht ein Brunnen.", bad: "Zwischen die Häuser steht ein Brunnen.", why: "Stehen bezeichnet die Ruheposition zwischen beiden Häusern." }
        ],
        tables: [
          {
            title: "Wechselpräpositionen nach der Bedeutung",
            headers: ["Präposition", "wo? + Dativ", "wohin? + Akkusativ", "Frage"],
            rows: [
              ["an / auf", "am Rand / auf dem Tisch", "an den Rand / auf den Tisch", "Wo bleibt oder wohin gelangt etwas?"],
              ["in / neben", "im Haus / neben dem Haus", "ins Haus / neben das Haus", "Ort oder Ziel?"],
              ["hinter / vor", "hinter dem Tor / vor dem Tor", "hinter das Tor / vor das Tor", "Ruhe oder Richtungswechsel?"],
              ["über / unter", "über dem Regal / unter dem Regal", "über das Regal / unter das Regal", "Ebene oder Bewegung?"],
              ["zwischen", "zwischen den Säulen", "zwischen die Säulen", "Bereich oder Ziel dazwischen?"]
            ]
          },
          {
            title: "Verben und Kasussteuerung",
            headers: ["Verbgruppe", "typische Form", "Beispiel", "Kasus"],
            rows: [
              ["Position", "liegen, stehen, sitzen, hängen", "Der Ordner liegt auf dem Tisch.", "Dativ"],
              ["Bewegung", "legen, stellen, setzen, hängen", "Sie legt den Ordner auf den Tisch.", "Akkusativ"],
              ["unverändert", "bleiben, sein, sich befinden", "Das Schild bleibt an der Tür.", "Dativ"],
              ["Richtung", "gehen, fahren, schieben", "Wir schieben das Regal an die Wand.", "Akkusativ"],
              ["Prüfung", "Frage wo?/wohin?", "Wo oder wohin steht der Gegenstand?", "entscheidet"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Wechselpräposition auf", level: "B2",
          prompt: "[Richtungsangabe] Welche Ergänzung ist korrekt: Die Katze springt ___ hohen Regal.",
          options: ["auf dem", "auf den", "auf das", "auf des"],
          correct: 2,
          rule: "Springen mit Zielantwort wohin? verlangt auf + Akkusativ: auf das hohe Regal."
        },
        {
          type: "mc", topic: "Wechselpräposition in", level: "B2",
          prompt: "[Ruheposition] Welche Form passt: Das Büro befindet sich ___ dritten Stock.",
          options: ["im dritten", "in den dritten", "in der dritte", "in dem drittem"],
          correct: 0,
          rule: "Sich befinden bezeichnet die Lage; in + Dativ lautet im dritten Stock."
        },
        {
          type: "mc", topic: "Wechselpräposition neben", level: "B2",
          prompt: "[Bewegung zu einem Ziel] Welche Form ist korrekt: Bitte stell den Beistelltisch ___ Schrank.",
          options: ["neben dem Schrank", "neben eines Schranks", "neben der Schrank", "neben den Schrank"],
          correct: 3,
          rule: "Stellen bezeichnet eine Zielbewegung; neben + Akkusativ: neben den Schrank."
        },
        {
          type: "mc", topic: "Wechselpräposition unter", level: "B2",
          prompt: "[Lage] Welche Form passt: Die Kiste steht ___ alten Schreibtisch.",
          options: ["unter der alte", "unter dem alten", "unter den alten", "unter des alten"],
          correct: 1,
          rule: "Stehen nennt die Position; unter + Dativ verlangt unter dem alten Schreibtisch."
        },
        {
          type: "mc", topic: "Wechselpräposition hinter", level: "B2",
          prompt: "[Wo?] Welcher Satz beschreibt eindeutig eine Lage hinter dem Gebäude?",
          options: ["Der Lieferwagen steht hinter dem Gebäude.", "Der Fahrer fährt den Wagen hinter das Gebäude.", "Der Lieferwagen rollt hinter das Gebäude.", "Der Fahrer stellt den Wagen hinter das Gebäude."],
          correct: 0,
          rule: "Steht + hinter dem Gebäude beantwortet wo? und verlangt den Dativ."
        },
        {
          type: "mc", topic: "Wechselpräposition zwischen", level: "B2",
          prompt: "[Ziel zwischen zwei Gegenständen] Welche Fassung ist korrekt?",
          options: ["Mia stellt die Vase zwischen den Fenstern.", "Mia sieht die Vase zwischen den Fenstern.", "Mia stellt die Vase zwischen die Fenster.", "Mia findet die Vase zwischen die Fenster."],
          correct: 2,
          rule: "Nach wohin? steht zwischen + Akkusativ: zwischen die Fenster."
        },
        {
          type: "gap", topic: "Dativ nach Wechselpräposition", level: "B2",
          prompt: "[wo?; Maskulinum] Die Karte liegt auf ___ kleinen Tisch.",
          answer: "dem",
          rule: "Die Lage antwortet auf wo?; auf verlangt bei Maskulinum im Dativ dem."
        },
        {
          type: "gap", topic: "Akkusativ nach Wechselpräposition", level: "B2",
          prompt: "[wohin?; Neutrum] Wir hängen das Plakat in ___ Treppenhaus.",
          answer: "das",
          rule: "Das Ziel wird mit in + Akkusativ gebildet; Treppenhaus ist Neutrum."
        },
        {
          type: "gap", topic: "Plural Dativ", level: "B2",
          prompt: "[wo?; Plural; Lemma: beide] Der Hund schläft zwischen den ___ Kissen.",
          answer: "beiden",
          rule: "Zwischen + Dativ verlangt im Plural die Dativform; zu beide lautet beiden."
        },
        {
          type: "words", topic: "Position mit auf", level: "B2",
          prompt: "Ordne die Wörter. Beginne mit: „Der Schlüssel“.",
          words: ["Kommode.", "der", "liegt", "Der", "auf", "kleinen", "Schlüssel"],
          answer: "Der Schlüssel liegt auf der kleinen Kommode.",
          rule: "Die Ruheposition liegt + auf verlangt den Dativ; bei Kommode lautet er der kleinen Kommode."
        },
        {
          type: "words", topic: "Richtung mit in", level: "B2",
          prompt: "Ordne die Wörter. Beginne mit: „Mara“.",
          words: ["in", "schiebt", "Schrank.", "den", "Mara", "neue", "Kiste", "die"],
          answer: "Mara schiebt die neue Kiste in den Schrank.",
          rule: "Die Zielbewegung schiebt + in verlangt in + Akkusativ."
        },
        {
          type: "words", topic: "Position mit vor", level: "B2",
          prompt: "Ordne die Wörter. Beginne mit: „Vor dem Haus“.",
          words: ["steht", "Baum.", "Vor", "ein", "dem", "Haus", "alter"],
          answer: "Vor dem Haus steht ein alter Baum.",
          rule: "Das Vorfeld beginnt mit Vor dem Haus; danach steht das finite Verb in Position zwei."
        },
        {
          type: "words", topic: "Richtung mit unter", level: "B2",
          prompt: "Ordne die Wörter. Beginne mit: „Jonas“.",
          words: ["unter", "den", "stellt", "Karton", "Tisch.", "Jonas", "den", "großen"],
          answer: "Jonas stellt den großen Karton unter den Tisch.",
          rule: "Stellen + unter + Akkusativ nennt die Bewegung unter den Tisch."
        }
      ]
    },
    "b2c1-m04-c21": {
      status: "ready",
      subtitle: "Häufige lokale Präpositionen mit festem Kasus und klarer räumlicher Funktion verwenden",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Viele lokale Präpositionen legen ihren Kasus fest. Ab, aus, bei, gegenüber, nach, von und zu stehen mit Dativ; durch, gegen, um und entlang können je nach Stellung unterschiedliche Fälle verlangen. Bei einer konkreten Bewegung von einem Ausgangspunkt antworten aus und von oft auf woher?, zu und nach nennen ein Ziel. Aus bezeichnet typischerweise das Heraustreten aus einem umschlossenen Raum, von einen Ausgangspunkt oder eine Grenzfläche. Durch beschreibt den Weg durch ein Innengebiet, um eine Bewegung oder Lage darum herum. Gegenüber kann vor oder nach dem Bezugswort stehen; mit Personalpronomen verschmilzt es nicht, sondern steht danach: mir gegenüber. Entlang steht nach dem Bezugswort meist mit Akkusativ.",
        merksatz: "Start: aus/von + Dativ; Ziel: nach/zu + Dativ. Weg durch: durch + Akkusativ; nachgestelltes entlang + Akkusativ.",
        probe: "Bestimme zuerst die räumliche Rolle: Ausgangspunkt, Ziel, Weg, Nähe oder gegenüberliegende Seite. Prüfe danach die feste Kasusrektion und die Stellung der Präposition. Verwechsle Ausrichtung und Bewegung nicht mit dem Kasusrahmen der Wechselpräpositionen.",
        signalWords: ["aus/von ... woher?", "nach/zu ... wohin?", "durch + Akkusativ", "gegenüber + Dativ", "entlang nachgestellt"],
        typicalTrap: "Nicht jedes Ziel steht mit nach oder zu: In geschlossene Zielräume passt in + Akkusativ. Umgekehrt wird aus einem Land auch aus + Dativ verlangt, während eine Herkunft aus einer Personen- oder Flächennähe oft mit von beschrieben wird.",
        examples: [
          { ok: "Wir kommen aus dem Bahnhof.", bad: "Wir kommen zu dem Bahnhof.", why: "Aus + Dativ nennt den Ausgangspunkt aus einem begrenzten Gebäude." },
          { ok: "Sie fährt zu ihrer Ärztin.", bad: "Sie fährt nach ihrer Ärztin.", why: "Zu + Dativ markiert eine Person als Ziel." },
          { ok: "Der Bus fährt durch die Innenstadt.", bad: "Der Bus fährt durch der Innenstadt.", why: "Durch verlangt bei diesem räumlichen Weg den Akkusativ." },
          { ok: "Die Bank liegt uns gegenüber.", bad: "Die Bank liegt gegenüber uns.", why: "Bei Personalpronomen steht gegenüber dahinter: uns gegenüber." },
          { ok: "Wir gehen den Fluss entlang.", bad: "Wir gehen dem Fluss entlang.", why: "Nachgestelltes entlang verlangt hier den Akkusativ." }
        ],
        tables: [
          {
            title: "Häufige lokale Funktionen",
            headers: ["Präposition", "Funktion", "Kasus", "Beispiel"],
            rows: [
              ["aus", "Ausgangspunkt aus Innenraum/Gebiet", "Dativ", "aus dem Theater kommen"],
              ["von", "Ausgangspunkt an Fläche/Person", "Dativ", "von der Haltestelle starten"],
              ["zu", "Ziel: Person oder Institution", "Dativ", "zur Werkstatt fahren"],
              ["nach", "Ziel: Ort ohne Artikel, Himmelsrichtung", "Dativ", "nach Köln / nach Hause"],
              ["durch", "Weg durch einen Bereich", "Akkusativ", "durch den Park gehen"]
            ]
          },
          {
            title: "Nähe, Gegenüber und Verlauf",
            headers: ["Präposition", "Stellung", "Kasus", "Muster"],
            rows: [
              ["bei", "vor dem Bezug", "Dativ", "bei meiner Tante"],
              ["gegenüber", "vor oder nach dem Bezug", "Dativ", "gegenüber dem Kino / dem Kino gegenüber"],
              ["um", "vor dem Bezug", "Akkusativ", "um den Markt herum"],
              ["entlang", "vorher regional: Genitiv; meist nachgestellt", "Akkusativ nachgestellt", "den Uferweg entlang"],
              ["ab", "vor Zeit-/Ortsgrenze", "Dativ", "ab dem Hauptbahnhof"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Ausgang aus Innenraum", level: "B2",
          prompt: "[Woher aus einem Gebäude?] Welche Form ist korrekt?",
          options: ["Wir kommen aus dem Museum.", "Wir kommen aus das Museum.", "Wir kommen nach dem Museum.", "Wir kommen zu das Museum."],
          correct: 0,
          rule: "Aus dem begrenzten Gebäude steht mit aus + Dativ."
        },
        {
          type: "mc", topic: "Person als Ziel", level: "B2",
          prompt: "[Wohin zu einer Person?] Welche Zielangabe ist korrekt?",
          options: ["Nina fährt nach der Ärztin.", "Nina fährt zu der Ärztin.", "Nina fährt durch der Ärztin.", "Nina fährt aus der Ärztin."],
          correct: 1,
          rule: "Eine Person als Ziel wird mit zu + Dativ eingeführt."
        },
        {
          type: "mc", topic: "lokales durch", level: "B2",
          prompt: "[Weg innerhalb eines Parks] Welche Ergänzung passt?",
          options: ["Wir gehen durch dem Park.", "Wir gehen dem Park durch.", "Wir gehen durch den Park.", "Wir gehen aus den Park."],
          correct: 2,
          rule: "Der lokale Weg durch einen Bereich steht mit durch + Akkusativ."
        },
        {
          type: "mc", topic: "gegenüber mit Pronomen", level: "B2",
          prompt: "[Personalpronomen] Welche Stellung ist standardsprachlich?",
          options: ["Die Kanzlei liegt gegenüber ihn.", "Die Kanzlei liegt ihn gegenüber.", "Die Kanzlei liegt gegenüber er.", "Die Kanzlei liegt ihm gegenüber."],
          correct: 3,
          rule: "Bei einem Personalpronomen steht gegenüber danach: ihm gegenüber."
        },
        {
          type: "mc", topic: "nachgestelltes entlang", level: "B2",
          prompt: "[Geradliniger Verlauf] Welche Fassung ist korrekt?",
          options: ["Sie wanderten dem Fluss entlang.", "Sie wanderten den Fluss entlang.", "Sie wanderten des Flusses entlang.", "Sie wanderten zum Fluss entlang."],
          correct: 1,
          rule: "Nachgestelltes entlang verlangt den Akkusativ: den Fluss entlang."
        },
        {
          type: "mc", topic: "Ausgangspunkt von", level: "B2",
          prompt: "[Start an einer Grenzfläche] Welche Ergänzung ist am eindeutigsten?",
          options: ["Der Weg beginnt aus der Brücke.", "Der Weg beginnt zu der Brücke.", "Der Weg beginnt nach der Brücke.", "Der Weg beginnt von der Brücke an."],
          correct: 3,
          rule: "Ein Ausgangspunkt an einer markierten Stelle wird mit von + Dativ benannt."
        },
        {
          type: "gap", topic: "Ziel zu", level: "B2",
          prompt: "[Wohin? Institution; Dativ] Nach der Besprechung gehen wir ___ Personalabteilung.",
          answer: "zur",
          rule: "Bei einer Institution als Ziel steht zu + Dativ; zu der verschmilzt zu zur."
        },
        {
          type: "gap", topic: "Weg durch", level: "B2",
          prompt: "[Weg im Bereich; Akkusativ Femininum] Der Weg führt ___ gesamte Altstadt.",
          answer: "durch die",
          rule: "Ein Weg durch ein Gebiet wird mit durch + Akkusativ bezeichnet."
        },
        {
          type: "gap", topic: "gegenüber", level: "B2",
          prompt: "[Dativ, Personalpronomen] Das Café liegt ___ gegenüber.",
          answer: "mir",
          rule: "Mit Personalpronomen steht gegenüber nach dem Dativ: mir gegenüber."
        },
        {
          type: "words", topic: "aus dem Ausgangspunkt", level: "B2",
          prompt: "Ordne die Wörter. Beginne mit: „Die Gäste“.",
          words: ["Saal.", "kommen", "dem", "Die", "aus", "Gäste"],
          answer: "Die Gäste kommen aus dem Saal.",
          rule: "Aus + Dativ nennt den Raum, den die Gäste verlassen."
        },
        {
          type: "words", topic: "zu einer Institution", level: "B2",
          prompt: "Ordne die Wörter. Beginne mit: „Nach dem Kurs“.",
          words: ["Bibliothek.", "fahren", "zur", "Nach", "Kurs", "dem", "wir"],
          answer: "Nach dem Kurs fahren wir zur Bibliothek.",
          rule: "Die Zeitangabe bildet das Vorfeld; zu + Dativ nennt das Ziel."
        },
        {
          type: "words", topic: "durch den Bereich", level: "B2",
          prompt: "Ordne die Wörter. Beginne mit: „Der Radweg“.",
          words: ["Park.", "führt", "Der", "durch", "Radweg", "den", "zentralen"],
          answer: "Der Radweg führt durch den zentralen Park.",
          rule: "Führt bildet das finite Verb; durch + Akkusativ nennt den durchquerten Bereich."
        },
        {
          type: "words", topic: "gegenüber im Dativ", level: "B2",
          prompt: "Ordne die Wörter. Beginne mit: „Die Haltestelle“.",
          words: ["Post", "gegenüber.", "Die", "der", "Haltestelle", "liegt"],
          answer: "Die Haltestelle liegt der Post gegenüber.",
          rule: "Bei nachgestelltem gegenüber steht der Bezugsgegenstand im Dativ."
        }
      ]
    },
    "b2c1-m04-c22": {
      status: "ready",
      subtitle: "Weitere lokale Präpositionen für Grenze, Nähe, Ferne und Ausdehnung wählen",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Weitere lokale Präpositionen präzisieren räumliche Beziehungen, die mit Grundformen nicht immer eindeutig sind. Innerhalb und außerhalb bezeichnen Innen- oder Außenbereich und regieren meist den Genitiv; umgangssprachlich kann nach innerhalb/außerhalb vor Pluralformen ohne Artikel der Dativ stehen. Unweit steht gehoben mit Genitiv. Diesseits, jenseits und beiderseits regieren ebenfalls den Genitiv. Bis ist allein in vielen Richtungsangaben ohne folgende Präposition möglich: bis Berlin; bei einer Artikelgruppe steht häufig bis zu + Dativ oder bis an + Akkusativ. Gegen bezeichnet eine Orientierung oder Bewegung zu einer Grenze hin, entlang eine Ausdehnung, während rings um die kreisförmige Umgebung markiert.",
        merksatz: "Grenzbereiche: innerhalb, außerhalb, diesseits, jenseits + Genitiv. Ausdehnung und Distanz brauchen eine präzise räumliche Lesart.",
        probe: "Prüfe, ob der Bezug Grenze, Umgebung oder Verlauf ist. Bestimme dann die Rektion der Präposition und achte auf Kombinationen: bis zu + Dativ, bis an + Akkusativ, rings um + Akkusativ. Ein Artikel vor einem Genitiv zeigt häufig die sichere Form.",
        signalWords: ["innerhalb/außerhalb", "diesseits/jenseits", "bis zu / bis an", "unweit + Genitiv", "rings um + Akkusativ"],
        typicalTrap: "Außerhalb der Stadt ist formell Genitiv, während außerhalb von + Dativ eine andere Konstruktion ist. Bei bis ist der Kasus oft in der folgenden Präposition enthalten: bis zum Bahnhof, aber bis an den Bahnhof.",
        examples: [
          { ok: "Der Laden liegt außerhalb der Altstadt.", bad: "Der Laden liegt außerhalb die Altstadt.", why: "Außerhalb regiert im präzisen Standard den Genitiv." },
          { ok: "Das Hotel steht unweit des Bahnhofs.", bad: "Das Hotel steht unweit dem Bahnhof.", why: "Unweit steht in der gehobenen Form mit Genitiv." },
          { ok: "Wir fahren bis zum See.", bad: "Wir fahren bis der See.", why: "Vor dem See steht die Dativrektion zu in bis zu." },
          { ok: "Jenseits des Flusses beginnt der Wald.", bad: "Jenseits der Fluss beginnt der Wald.", why: "Jenseits verlangt den Genitiv der Fluss -> des Flusses." },
          { ok: "Rings um den Platz stehen Bänke.", bad: "Rings um dem Platz stehen Bänke.", why: "Die Präposition um verlangt in dieser räumlichen Verbindung Akkusativ." }
        ],
        tables: [
          {
            title: "Grenz- und Seitenbeziehungen",
            headers: ["Präposition", "Bedeutung", "Kasus", "Beispiel"],
            rows: [
              ["innerhalb", "im abgegrenzten Gebiet", "Genitiv", "innerhalb der Stadt"],
              ["außerhalb", "außerhalb eines Gebiets", "Genitiv", "außerhalb des Parks"],
              ["diesseits", "auf der Sprecherseite einer Grenze", "Genitiv", "diesseits des Flusses"],
              ["jenseits", "auf der abgewandten Seite", "Genitiv", "jenseits des Berges"],
              ["beiderseits", "auf beiden Seiten", "Genitiv", "beiderseits der Straße"]
            ]
          },
          {
            title: "Grenzpunkt und Umgebung",
            headers: ["Ausdruck", "Rektion", "Raumbild", "Beispiel"],
            rows: [
              ["bis zu", "Dativ", "Grenzpunkt als Ziel", "bis zum Eingang"],
              ["bis an", "Akkusativ", "Bewegung bis an die Grenze", "bis an die Mauer"],
              ["gegen", "Akkusativ", "Orientierung/Richtung gegen etwas", "gegen die Mauer"],
              ["rings um", "Akkusativ", "kreisförmige Umgebung", "rings um den See"],
              ["entlang", "nachgestellt: Akkusativ", "Ausdehnung des Verlaufs", "den Zaun entlang"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "außerhalb mit Genitiv", level: "B2",
          prompt: "[Formell standardsprachlich] Welche Form ist korrekt?",
          options: ["Die Halle liegt außerhalb des Dorfes.", "Die Halle liegt außerhalb dem Dorf.", "Die Halle liegt außerhalb das Dorf.", "Die Halle liegt außerhalb der Dorf."],
          correct: 0,
          rule: "Außerhalb steht in der präzisen Standardform mit Genitiv: des Dorfes."
        },
        {
          type: "mc", topic: "bis zu", level: "B2",
          prompt: "[Richtungsgrenze] Welche Ergänzung passt: Der Zugang reicht ___ Eingang.",
          options: ["bis zum", "bis dem", "bis den", "bis des"],
          correct: 0,
          rule: "Bis zu regiert den Dativ; zu dem wird zu zum."
        },
        {
          type: "mc", topic: "diesseits und jenseits", level: "B2",
          prompt: "[Gegenüberliegende Flussseite] Welche Form nennt die abgewandte Seite?",
          options: ["jenseits der Fluss", "jenseits des Flusses", "jenseits dem Fluss", "diesseits dem Fluss"],
          correct: 1,
          rule: "Jenseits bedeutet auf der anderen Seite und verlangt den Genitiv des Flusses."
        },
        {
          type: "mc", topic: "rings um", level: "B2",
          prompt: "[Kreisförmige Umgebung] Welche Fassung ist korrekt?",
          options: ["Rings um der See stehen Fichten.", "Rings um des Sees stehen Fichten.", "Rings um den See stehen Fichten.", "Rings um dem See stehen Fichten."],
          correct: 2,
          rule: "In rings um fordert um den Akkusativ: rings um den See."
        },
        {
          type: "mc", topic: "innerhalb", level: "B2",
          prompt: "[Begrenzter Zeitraum oder Raum] Welche Raumangabe ist formal korrekt?",
          options: ["Die Fahrt bleibt innerhalb dem Stadtgebiet.", "Die Fahrt bleibt innerhalb des Stadtgebiets.", "Die Fahrt bleibt innerhalb das Stadtgebiet.", "Die Fahrt bleibt innerhalb der Stadtgebiet."],
          correct: 1,
          rule: "Innerhalb verlangt in der formellen Variante Genitiv: innerhalb des Stadtgebiets."
        },
        {
          type: "mc", topic: "bis an", level: "B2",
          prompt: "[Bewegung an eine Begrenzung] Welche Form passt?",
          options: ["Wir gingen bis an dem Flussufer.", "Wir gingen bis an des Flussufers.", "Wir gingen bis an der Flussufer.", "Wir gingen bis an das Flussufer."],
          correct: 3,
          rule: "Bis an + Akkusativ markiert die Bewegung bis an das Ufer."
        },
        {
          type: "gap", topic: "außerhalb", level: "B2",
          prompt: "[Genitiv, Femininum] Das Parkhaus steht außerhalb ___ Innenstadt.",
          answer: "der",
          rule: "Außerhalb + Genitiv Femininum verlangt der Innenstadt."
        },
        {
          type: "gap", topic: "unweit", level: "B2",
          prompt: "[Nähe, Genitiv Maskulinum] Das Gästehaus liegt unweit ___ Bahnhofs.",
          answer: "des",
          rule: "Unweit steht gehoben mit Genitiv: unweit des Bahnhofs."
        },
        {
          type: "gap", topic: "beiderseits", level: "B2",
          prompt: "[auf beiden Seiten, Genitiv Femininum] Beiderseits ___ Allee wachsen Linden.",
          answer: "der",
          rule: "Beiderseits + Genitiv Femininum verlangt der Allee."
        },
        {
          type: "words", topic: "außerhalb des Gebiets", level: "B2",
          prompt: "Ordne die Wörter. Beginne mit: „Die Werkstatt“.",
          words: ["liegt", "Stadt.", "außerhalb", "der", "Die", "Werkstatt"],
          answer: "Die Werkstatt liegt außerhalb der Stadt.",
          rule: "Außerhalb steht vor der Genitivergänzung der Stadt."
        },
        {
          type: "words", topic: "bis zum Ziel", level: "B2",
          prompt: "Ordne die Wörter. Beginne mit: „Der Shuttle“.",
          words: ["Bahnhof.", "fährt", "zum", "Der", "bis", "Shuttle"],
          answer: "Der Shuttle fährt bis zum Bahnhof.",
          rule: "Bis zum Bahnhof nennt den Grenzpunkt der Fahrt."
        },
        {
          type: "words", topic: "jenseits der Grenze", level: "B2",
          prompt: "Ordne die Wörter. Beginne mit: „Jenseits des Flusses“.",
          words: ["Bauernhof.", "alter", "steht", "Jenseits", "ein", "Flusses", "des"],
          answer: "Jenseits des Flusses steht ein alter Bauernhof.",
          rule: "Die Genitivangabe bildet das Vorfeld; das finite Verb steht danach."
        },
        {
          type: "words", topic: "rings um den Mittelpunkt", level: "B2",
          prompt: "Ordne die Wörter. Beginne mit: „Rings um den Platz“.",
          words: ["stehen", "Bäume.", "alte", "Platz", "Rings", "den", "um"],
          answer: "Rings um den Platz stehen alte Bäume.",
          rule: "Rings um verlangt bei Platz den Akkusativ den Platz."
        }
      ]
    },
    "b2c1-m04-c23": {
      status: "ready",
      subtitle: "Kernbedeutungen der wichtigsten temporalen Präpositionen und ihre Kasus sicher zuordnen",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Temporale Präpositionen ordnen Zeitpunkte, Zeiträume und Fristen ein. An steht bei Tagesabschnitten ohne Artikel, Wochentagen und Datumsangaben mit Dativ: am Morgen, an Montag, am 3. Mai. In regiert bei Zeitpunkten in größeren Zeitabschnitten und bei Fristen den Dativ: im Juni, in zwei Wochen. Bei der Kalendarangabe steht um + Akkusativ: um zwei Uhr; um + Akkusativ kann auch eine ungefähre Uhrzeit oder einen Jahrespunkt markierend. Seit und vor stehen mit Dativ und setzen eine Gegenwarts- oder Bezugsrelation voraus. Nach verlangt bei zeitlicher Abfolge den Dativ, von ... bis zu ... markiert die Spanne. Während + Genitiv nennt den gleichzeitigen Zeitraum; in der Umgangssprache begegnet auch Dativ.",
        merksatz: "Zeitpunkt: an/in/um nach Zeitskala; Dauer und Frist unterscheiden sich durch Kontext und Kasus. Beginn seit, Folge nach, davorliegend vor.",
        probe: "Frage zuerst nach genauer Uhrzeit, Tageszeit, Datum oder längerer Einheit. Prüfe dann, ob ein Zeitpunkt, eine Dauer, ein Beginn in der Vergangenheit oder eine Abfolge gemeint ist. Bei Spannen die zweite Präposition bewusst kontrollieren: von Montag bis Freitag oder von Mai bis September.",
        signalWords: ["am Tag / im Monat", "um zwei Uhr", "seit + Dativ", "vor + Dativ", "nach + Dativ", "während + Genitiv"],
        typicalTrap: "Seit + Dativ bedeutet, dass ein Zeitraum bis in den Bezugsmoment reicht: seit Montag bin ich krank. Vor + Dativ nennt den Abstand vor einem Bezugszeitpunkt, nicht zwingend den Anfang einer bis jetzt laufenden Dauer.",
        examples: [
          { ok: "Der Termin ist am Donnerstag.", bad: "Der Termin ist in dem Donnerstag.", why: "Bei Wochentagen steht an + Dativ: am Donnerstag." },
          { ok: "Wir beginnen um acht Uhr.", bad: "Wir beginnen an acht Uhr.", why: "Für die genaue Uhrzeit steht um + Akkusativ." },
          { ok: "Sie wohnt seit drei Jahren hier.", bad: "Sie wohnt vor drei Jahren hier.", why: "Seit bezeichnet den bis jetzt fortlaufenden Zeitraum." },
          { ok: "Nach dem Essen machen wir Pause.", bad: "Nach das Essen machen wir Pause.", why: "Temporales nach steht mit Dativ." },
          { ok: "Während der Reise arbeiteten wir wenig.", bad: "Während die Reise arbeiteten wir wenig.", why: "In der Standardsprache regiert während den Genitiv." }
        ],
        tables: [
          {
            title: "Temporale Kernpräpositionen",
            headers: ["Präposition", "Zeitskala/Funktion", "Kasus", "Beispiel"],
            rows: [
              ["an", "Tagesabschnitt, Wochentag, Datum", "Dativ", "am Abend / am Montag"],
              ["in", "Monat, Jahr, Jahreszeit, Frist", "Dativ", "im Juli / in zwei Tagen"],
              ["um", "genaue Uhrzeit", "Akkusativ", "um 9 Uhr"],
              ["seit", "fortdauernder Zeitraum ab Beginn", "Dativ", "seit dem Frühling"],
              ["vor", "Abstand vor einem Bezugszeitpunkt", "Dativ", "vor einer Woche"],
              ["nach", "nachfolgender Zeitpunkt", "Dativ", "nach der Pause"]
            ]
          },
          {
            title: "Zeitspanne und Gleichzeitigkeit",
            headers: ["Ausdruck", "Bedeutung", "Kasus", "Beispiel"],
            rows: [
              ["von ... bis", "Spanne zwischen Grenzen", "oft Dativ/ohne Artikel", "von Montag bis Freitag"],
              ["von ... bis zu", "Dativ am Ende", "Dativ", "vom Morgen bis zum Abend"],
              ["während", "Gleichzeitigkeit im Zeitraum", "Genitiv", "während der Sitzung"],
              ["zwischen", "zwischen zwei Grenzen", "Dativ", "zwischen acht und neun Uhr"],
              ["in + Zahl", "Frist ab jetzt", "Dativ", "in drei Wochen"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Wochentag", level: "B2",
          prompt: "[Zeitpunkt an einem Wochentag] Welche Präposition ist korrekt?",
          options: ["Die Sitzung findet am Freitag statt.", "Die Sitzung findet in Freitag statt.", "Die Sitzung findet um Freitag statt.", "Die Sitzung findet nach Freitag statt."],
          correct: 0,
          rule: "Wochentage stehen mit an + Dativ, verschmolzen als am Freitag."
        },
        {
          type: "mc", topic: "Uhrzeit", level: "B2",
          prompt: "[Genaue Uhrzeit] Welche Angabe ist korrekt?",
          options: ["Wir treffen uns in sieben Uhr.", "Wir treffen uns an sieben Uhr.", "Wir treffen uns um sieben Uhr.", "Wir treffen uns seit sieben Uhr."],
          correct: 2,
          rule: "Die genaue Uhrzeit wird mit um + Akkusativ genannt."
        },
        {
          type: "mc", topic: "seit", level: "B2",
          prompt: "[Dauer bis jetzt] Welche Form beschreibt einen fortlaufenden Zustand?",
          options: ["Vor Mai wohnt sie hier.", "Nach Mai wohnt sie hier.", "Um Mai wohnt sie hier.", "Seit Mai wohnt sie hier."],
          correct: 3,
          rule: "Seit + Dativ markiert einen Beginn, dessen Zustand bis jetzt andauert."
        },
        {
          type: "mc", topic: "vor", level: "B2",
          prompt: "[Abstand vor dem Bezugspunkt] Welche Form ist korrekt?",
          options: ["Der Brief kam seit drei Tagen.", "Der Brief kam in drei Tagen.", "Der Brief kam vor drei Tagen.", "Der Brief kam nach drei Tagen."],
          correct: 2,
          rule: "Vor + Dativ nennt den Abstand vor einem Bezugszeitpunkt."
        },
        {
          type: "mc", topic: "nach", level: "B2",
          prompt: "[Zeitliche Abfolge] Welche Fortsetzung ist korrekt?",
          options: ["Nach das Essen beginnt die Pause.", "Nach dem Essen beginnt die Pause.", "Seit dem Essen beginnt die Pause.", "Um dem Essen beginnt die Pause."],
          correct: 1,
          rule: "Nach der Handlung Essen steht nach + Dativ."
        },
        {
          type: "mc", topic: "während Genitiv", level: "B2",
          prompt: "[Formeller Standard] Welche Variante ist korrekt?",
          options: ["Während dem Vortrag blieb es still.", "Während den Vortrag blieb es still.", "Während der Vortrag blieb es still.", "Während des Vortrags blieb es still."],
          correct: 3,
          rule: "Während regiert im formellen Standard den Genitiv: während des Vortrags."
        },
        {
          type: "gap", topic: "Monat", level: "B2",
          prompt: "[Monat, Dativ] Wir fahren ___ Juli nach Lübeck.",
          answer: "im",
          rule: "Monate werden mit in + Dativ genannt: im Juli."
        },
        {
          type: "gap", topic: "Frist", level: "B2",
          prompt: "[Frist ab jetzt, Dativ] Die Antwort kommt ___ zwei Tagen.",
          answer: "in",
          rule: "In + Dativ bezeichnet hier die Frist bis zum Ereignis."
        },
        {
          type: "gap", topic: "fortlaufender Zeitraum", level: "B2",
          prompt: "[Beginn in der Vergangenheit, bis jetzt; Dativ] Sie arbeitet ___ Montag in diesem Projekt.",
          answer: "seit",
          rule: "Seit + Dativ verbindet den vergangenen Beginn mit dem fortdauernden Gegenwartsbezug."
        },
        {
          type: "words", topic: "am Tagesabschnitt", level: "B2",
          prompt: "Ordne die Wörter. Beginne mit: „Am Morgen“.",
          words: ["Team", "liest", "Am", "Morgen", "die", "das", "Nachrichten."],
          answer: "Am Morgen liest das Team die Nachrichten.",
          rule: "Am Morgen steht im Vorfeld; liest ist die zweite Position."
        },
        {
          type: "words", topic: "um die Uhrzeit", level: "B2",
          prompt: "Ordne die Wörter. Beginne mit: „Wir“.",
          words: ["Uhr", "treffen", "uns", "Wir", "acht", "um", "Abend."],
          answer: "Wir treffen uns um acht Uhr Abend.",
          rule: "Um + Akkusativ nennt die genaue Uhrzeit; treffen steht in Position zwei."
        },
        {
          type: "words", topic: "nach der Handlung", level: "B2",
          prompt: "Ordne die Wörter. Beginne mit: „Nach der Besprechung“.",
          words: ["Mitarbeitenden.", "sprechen", "die", "mit", "Besprechung", "Nach", "der", "Leitung"],
          answer: "Nach der Besprechung sprechen die Leitung mit Mitarbeitenden.",
          rule: "Nach + Dativ bildet das Vorfeld; die Leitung ist das Subjekt."
        },
        {
          type: "words", topic: "während Genitiv", level: "B2",
          prompt: "Ordne die Wörter. Beginne mit: „Während der Pause“.",
          words: ["den", "wir", "Raum.", "lüften", "der", "Pause", "Während"],
          answer: "Während der Pause lüften wir den Raum.",
          rule: "Während der Pause nennt den Zeitraum im Genitiv, danach steht das finite Verb."
        }
      ]
    },
    "b2c1-m04-c24": {
      status: "ready",
      subtitle: "Komplexere Zeitbeziehungen mit Präpositionen, Spannen und Bezugspunkten ausdrücken",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Weitere temporale Präpositionen machen Grenzen, Zwischenräume und Bezugspunkte genauer. Bis zu markiert das Ende eines Zeitraums, ab den Beginn ab einem Zeitpunkt, innerhalb eine Frist oder ein Zeitfenster, außerhalb eine Lage vor oder nach diesem Rahmen. Gegen + Akkusativ kann eine ungefähre Tageszeit nennen, zwischen + Dativ zwei Grenzpunkte. Binnen + Genitiv oder Dativ ist vor allem schriftsprachlich und bedeutet innerhalb einer begrenzten Zeit ab einem Bezugspunkt. Von ... an und ab ... bezeichnen den Anfang; bei der Rechtswirkung ist ab + Dativ häufig. Um ... herum markiert eine ungefähre Zeit oder einen erlebten Zeitraum rings um ein Ereignis.",
        merksatz: "Beginn mit ab/von ... an; Ende mit bis; verfügbares Zeitfenster mit innerhalb/binnen; Annäherung mit gegen oder um ... herum.",
        probe: "Setze den Bezugspunkt fest: heutiger Moment, Vertragsdatum oder genanntes Ereignis. Entscheide anschließend, ob Anfang, Ende, Frist, Zwischenraum oder ungefähre Zeit gemeint ist. Bei zwei Grenzen müssen beide Kasusrahmen stimmen, etwa von Montag bis zum Freitag.",
        signalWords: ["ab + Dativ", "bis + Akkusativ/zu", "innerhalb + Genitiv", "binnen + Genitiv/Dativ", "gegen / um ... herum"],
        typicalTrap: "Bis allein regiert vor Namen oder adverbialen Zeitangaben keinen sichtbaren Kasus, aber in bis zum steht der Dativ der Präposition zu. Ab nennt den Start einer Regelung; seit beschreibt dagegen den schon laufenden Zeitraum und setzt meist eine passende Zeitform voraus.",
        examples: [
          { ok: "Ab Montag gilt die neue Regel.", bad: "Seit Montag gilt die neue Regel.", why: "Ab Montag betont den künftigen Beginn; seit sagt eher, dass er bis jetzt läuft." },
          { ok: "Die Frist läuft bis zum 20. Mai.", bad: "Die Frist läuft bis der 20. Mai.", why: "Bis zu verlangt am Ende den Dativ: bis zum 20. Mai." },
          { ok: "Binnen einer Woche erhalten Sie Bescheid.", bad: "Binnen ein Woche erhalten Sie Bescheid.", why: "Binnen verlangt standardsprachlich eine deklinierte Frist, hier Genitiv." },
          { ok: "Wir kommen gegen acht Uhr an.", bad: "Wir kommen nach acht Uhr ungefähr an.", why: "Gegen + Akkusativ nennt hier prägnant die ungefähre Uhrzeit." },
          { ok: "Zwischen Mai und Juni planen wir die Reise.", bad: "Zwischen Mai und dem Juni planen wir die Reise.", why: "Mit Monatsnamen ohne Artikel passt zwischen Mai und Juni; die zweite Form mischt Stile." }
        ],
        tables: [
          {
            title: "Beginn, Ende und Zeitraum",
            headers: ["Ausdruck", "Bedeutung", "Form/Kasus", "Beispiel"],
            rows: [
              ["ab", "Beginn einer Geltung", "Dativ", "ab dem 1. Juni"],
              ["von ... an", "deutlich markierter Beginn", "Dativ", "von Montag an"],
              ["bis zu", "Endpunkt", "Dativ", "bis zum Monatsende"],
              ["innerhalb", "begrenztes Zeitfenster", "Genitiv", "innerhalb einer Woche"],
              ["binnen", "schriftsprachliche Frist", "Genitiv, teils Dativ", "binnen zwei Wochen"]
            ]
          },
          {
            title: "Annäherung und Zwischenraum",
            headers: ["Ausdruck", "Zeitbedeutung", "Kasus", "Beispiel"],
            rows: [
              ["gegen", "ungefähr um eine Uhrzeit", "Akkusativ", "gegen Mitternacht"],
              ["um ... herum", "ungefähre Zone", "Akkusativ", "um neun Uhr herum"],
              ["zwischen", "Zeitfenster zweier Punkte", "Dativ", "zwischen April und Mai"],
              ["außerhalb", "nicht innerhalb des Rahmens", "Genitiv", "außerhalb der Öffnungszeiten"],
              ["von ... bis", "Spanne mit Grenzen", "abhängig von der Artikelgruppe", "von Januar bis März"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Beginn ab", level: "B2",
          prompt: "[Künftiger Beginn einer Geltung] Welche Angabe ist korrekt?",
          options: ["Ab dem 1. März gilt der Tarif.", "Vor dem 1. März gilt künftig der Tarif.", "Seit dem 1. März wird künftig der Tarif.", "Gegen dem 1. März gilt künftig der Tarif."],
          correct: 0,
          rule: "Ab + Dativ markiert den kommenden Beginn einer Geltung."
        },
        {
          type: "mc", topic: "Endpunkt bis zu", level: "B2",
          prompt: "[Endpunkt einer Frist] Welche Form ist korrekt?",
          options: ["Die Frist läuft bis 20. Mai.", "Die Frist läuft gegen dem 20. Mai.", "Die Frist läuft innerhalb dem 20. Mai.", "Die Frist läuft bis zum 20. Mai."],
          correct: 3,
          rule: "Bis zu + Dativ bildet den markierten Endpunkt bis zum 20. Mai."
        },
        {
          type: "mc", topic: "ungefähre Uhrzeit", level: "B2",
          prompt: "[Ungefähre Uhrzeit] Welche Variante passt?",
          options: ["Wir erreichen das Ziel gegen Mitternacht.", "Wir erreichen das Ziel seit Mitternacht.", "Wir erreichen das Ziel nach Mitternacht immer.", "Wir erreichen das Ziel binnen Mitternacht."],
          correct: 0,
          rule: "Gegen + Akkusativ kann eine ungefähre Uhrzeit ausdrücken."
        },
        {
          type: "mc", topic: "Frist binnen", level: "B2",
          prompt: "[Schriftsprachliche Frist] Welche Form ist standardsprachlich?",
          options: ["Binnen fünf Tage folgt die Entscheidung.", "Binnen den fünf Tage folgt die Entscheidung.", "Binnen fünf Tagen folgt die Entscheidung.", "Binnen vor fünf Tagen folgt die Entscheidung."],
          correct: 2,
          rule: "Binnen fünf Tagen bildet die schriftsprachliche Frist; der Dativ wird mit Plural ohne Artikel häufig verwendet."
        },
        {
          type: "mc", topic: "von an", level: "B2",
          prompt: "[Deutlich markierter Beginn] Welche Fassung ist korrekt?",
          options: ["Von Dienstag auf fällt die Veranstaltung aus.", "Von Dienstag an fällt die Veranstaltung aus.", "Von Dienstag in fällt die Veranstaltung aus.", "Von Dienstag seit fällt die Veranstaltung aus."],
          correct: 1,
          rule: "Von ... an hebt den Beginn des neuen Zustands hervor."
        },
        {
          type: "mc", topic: "um herum", level: "B2",
          prompt: "[Zeitliche Annäherung] Welche Angabe ist grammatisch?",
          options: ["Das Treffen ist um die Woche herum.", "Das Treffen ist gegen der Woche herum.", "Das Treffen ist seit 18 Uhr herum.", "Das Treffen ist um 18 Uhr herum."],
          correct: 3,
          rule: "Um 18 Uhr herum markiert die ungefähre zeitliche Zone mit Akkusativ."
        },
        {
          type: "gap", topic: "Geltungsbeginn", level: "B2",
          prompt: "[Beginn; Dativ] ___ dem 1. September gilt der neue Vertrag.",
          answer: "Ab",
          rule: "Ab + Dativ nennt den Beginn der Geltung."
        },
        {
          type: "gap", topic: "Zeitfenster", level: "B2",
          prompt: "[Genitiv Femininum] Die Lieferung muss innerhalb ___ Woche erfolgen.",
          answer: "einer",
          rule: "Innerhalb + Genitiv verlangt bei Femininum einer Woche."
        },
        {
          type: "gap", topic: "Zeitspanne", level: "B2",
          prompt: "[Ende mit Artikel im Dativ] Die Baustelle ist von April bis ___ Juni gesperrt.",
          answer: "zum",
          rule: "Bis zum Juni verwendet die Kombination bis + zu + Dativ."
        },
        {
          type: "words", topic: "von an", level: "B2",
          prompt: "Ordne die Wörter. Beginne mit: „Von nächster Woche an“.",
          words: ["später.", "öffnet", "an", "Woche", "Von", "das", "Büro", "nächster"],
          answer: "Von nächster Woche an öffnet das Büro später.",
          rule: "Von nächster Woche an markiert den Beginn des neuen Öffnungsrhythmus."
        },
        {
          type: "words", topic: "bis zu", level: "B2",
          prompt: "Ordne die Wörter. Beginne mit: „Der Rabatt“.",
          words: ["Sonntag.", "bis", "gilt", "zum", "Der", "Rabatt"],
          answer: "Der Rabatt gilt bis zum Sonntag.",
          rule: "Bis zu + Dativ benennt das Ende der Geltung."
        },
        {
          type: "words", topic: "gegen Mitternacht", level: "B2",
          prompt: "Ordne die Wörter. Beginne mit: „Der Zug“.",
          words: ["an.", "kommt", "Mitternacht", "gegen", "Der", "Zug"],
          answer: "Der Zug kommt gegen Mitternacht an.",
          rule: "Gegen Mitternacht nennt die ungefähre Uhrzeit; an bleibt Teilverb."
        },
        {
          type: "words", topic: "außerhalb der Zeit", level: "B2",
          prompt: "Ordne die Wörter. Beginne mit: „Außerhalb der Öffnungszeiten“.",
          words: ["besetzt.", "ist", "Öffnungszeiten", "der", "Außerhalb", "die", "Leitung"],
          answer: "Außerhalb der Öffnungszeiten ist die Leitung besetzt.",
          rule: "Außerhalb + Genitiv bildet das Vorfeld; ist folgt in Position zwei."
        }
      ]
    },
    "b2c1-m04-c25": {
      status: "ready",
      subtitle: "Ursachen, Gründe und Motivationen mit den passenden kausalen Präpositionen formulieren",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Kausale Präpositionen zeigen Grund, Ursache, Anlass oder Zweckbeziehung. Wegen + Genitiv nennt einen Grund oder eine Ursache; aus + Dativ steht häufig bei Empfindung, Motivation oder dem Hervorgehen eines Ergebnisses aus einem Zustand. Vor + Dativ nennt eine starke Reaktion oder Ursache, etwa vor Kälte zittern. Dank + Genitiv oder Dativ markiert eine positive Ursache, aufgrund + Genitiv wirkt sachlich und begründend, infolge + Genitiv meist die Folge eines Ereignisses. Laut + Genitiv ist bei Angaben von Informationsquellen zu lernen, aber keine rein kausale Präposition; mangels + Genitiv nennt das Fehlen einer Voraussetzung. Kausale Präpositionen stehen nicht beliebig synonym: Stil, Blick auf Resultat und Art der Ursache unterscheiden sie.",
        merksatz: "Wegen: Grund/Ursache; aus: innere Motivation oder Herkunft; dank: positiver Grund; aufgrund/infolge: sachliche Begründung.",
        probe: "Bestimme die Art der Ursache: äußeres Ereignis, innere Haltung, glückliche Auswirkung, fehlende Voraussetzung oder Reaktionsauslöser. Wähle danach Rektion und Register. Prüfe bei wegen und aufgrund auch die Genitivform des Nominalausdrucks.",
        signalWords: ["wegen + Genitiv", "aus + Dativ", "vor + Dativ", "dank + Genitiv/Dativ", "aufgrund/infolge + Genitiv", "mangels + Genitiv"],
        typicalTrap: "Wegen + Dativ ist umgangssprachlich und bei unveränderten Pluralformen möglich, aber im fachlichen Schreiben ist der Genitiv vorzuziehen. Aus Angst ist keine Ortsangabe, obwohl aus sonst räumlich ist; entscheidend ist die innere Ursache.",
        examples: [
          { ok: "Wegen des Staus kam der Bus später.", bad: "Wegen der Stau kam der Bus später.", why: "Wegen regiert im formellen Standard den Genitiv des Staus." },
          { ok: "Sie half aus Mitgefühl.", bad: "Sie half wegen Mitgefühl.", why: "Aus + Dativ nennt hier die innere Motivation." },
          { ok: "Dank der guten Vorbereitung gelang der Test.", bad: "Dank der guten Vorbereitung misslang der Test.", why: "Dank markiert die positive Ursache für ein gutes Ergebnis." },
          { ok: "Aufgrund der Prüfung bleibt das Büro geschlossen.", bad: "Aufgrund die Prüfung bleibt das Büro geschlossen.", why: "Aufgrund verlangt den Genitiv der Prüfung." },
          { ok: "Vor Schreck ließ er die Tasse fallen.", bad: "Vor Schrecks ließ er die Tasse fallen.", why: "Vor + Dativ steht ohne Artikel oder Endung: vor Schreck." }
        ],
        tables: [
          {
            title: "Kausale Präpositionen",
            headers: ["Präposition", "Grundtyp", "Rektion", "Beispiel"],
            rows: [
              ["wegen", "allgemeiner Grund/Ursache", "Genitiv", "wegen des Regens"],
              ["aufgrund", "sachliche Begründung", "Genitiv", "aufgrund der Daten"],
              ["infolge", "Folge eines Ereignisses", "Genitiv", "infolge des Unfalls"],
              ["aus", "innere Motivation/Ursprung", "Dativ", "aus Neugier"],
              ["vor", "starke Reaktion/Auslöser", "Dativ", "vor Kälte zittern"]
            ]
          },
          {
            title: "Positive, negative und fehlende Ursache",
            headers: ["Präposition", "Perspektive", "Kasus", "Beispiel"],
            rows: [
              ["dank", "positiver Grund", "Genitiv, teils Dativ", "dank ihrer Hilfe"],
              ["mangels", "fehlende Voraussetzung", "Genitiv", "mangels ausreichender Mittel"],
              ["wegen", "neutraler oder negativer Grund", "Genitiv", "wegen technischer Mängel"],
              ["laut", "Informationsquelle, nicht Ursache", "meist Genitiv", "laut eines Berichts"],
              ["aus", "Haltung oder Impuls", "Dativ", "aus Verantwortung handeln"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "wegen Genitiv", level: "B2",
          prompt: "[Allgemeiner Grund] Welche Form ist standardsprachlich korrekt?",
          options: ["Wegen des starken Regens blieb das Tor geschlossen.", "Wegen dem starken Regen blieb das Tor geschlossen.", "Wegen der starken Regen blieb das Tor geschlossen.", "Wegen den starken Regen blieb das Tor geschlossen."],
          correct: 0,
          rule: "Wegen + Genitiv lautet mit Maskulinum wegen des starken Regens."
        },
        {
          type: "mc", topic: "aus Motivation", level: "B2",
          prompt: "[Innere Haltung] Welche Präposition nennt die Motivation eindeutig?",
          options: ["Er widersprach infolge Mut.", "Er widersprach aus Überzeugung.", "Er widersprach dank Überzeugung.", "Er widersprach mangels Überzeugung."],
          correct: 1,
          rule: "Aus + Dativ kennzeichnet die innere Motivation aus Überzeugung."
        },
        {
          type: "mc", topic: "aufgrund", level: "B2",
          prompt: "[Sachliche Begründung] Welche Ergänzung ist korrekt?",
          options: ["Aufgrund die neuen Daten wird geprüft.", "Aufgrund den neuen Daten wird geprüft.", "Aufgrund der neuen Daten wird geprüft.", "Aufgrund aus den neuen Daten wird geprüft."],
          correct: 2,
          rule: "Aufgrund verlangt den Genitiv Plural: aufgrund der neuen Daten."
        },
        {
          type: "mc", topic: "dank positiver Ursache", level: "B2",
          prompt: "[Positives Ergebnis] Welche Fassung passt semantisch?",
          options: ["Dank des Sturms gelang die Reise pünktlich.", "Infolge des Hilfsangebots misslang die Aufgabe.", "Mangels der Hilfe wurde das Projekt beendet.", "Dank der schnellen Hilfe gelang die Reparatur."],
          correct: 3,
          rule: "Dank markiert die positive Ursache einer erfolgreichen Reparatur."
        },
        {
          type: "mc", topic: "vor Reaktion", level: "B2",
          prompt: "[Körperliche Reaktion] Welche Form ist korrekt?",
          options: ["Vor Kälte zitterte ihre Hände.", "Vor Kälte zitterten ihr Hände.", "Vor Kälte zitterten ihre Hände.", "Sie zitterten aus die Kälte."],
          correct: 2,
          rule: "Vor + Dativ nennt den unmittelbaren Auslöser der Reaktion."
        },
        {
          type: "mc", topic: "mangels", level: "B2",
          prompt: "[Fehlende Voraussetzung] Welche Form entspricht der Bedeutung?",
          options: ["Dank ausreichender Mittel wurde das Vorhaben vertagt.", "Mangels ausreichender Mittel wurde das Vorhaben verschoben.", "Aus reichlichen Mitteln wurde das Vorhaben vertagt.", "Vor den Mitteln wurde das Vorhaben verschoben."],
          correct: 1,
          rule: "Mangels + Genitiv bezeichnet das Fehlen der nötigen Mittel."
        },
        {
          type: "gap", topic: "kausales aus", level: "B2",
          prompt: "[Innere Motivation; Dativ] Sie engagierte sich ___ reiner Neugier.",
          answer: "aus",
          rule: "Aus + Dativ nennt die innere Motivation aus Neugier."
        },
        {
          type: "gap", topic: "Genitiv nach infolge", level: "B2",
          prompt: "[Folge eines Ereignisses; Maskulinum] Infolge ___ Unfalls war die Straße gesperrt.",
          answer: "des",
          rule: "Infolge + Genitiv Maskulinum verlangt des Unfalls."
        },
        {
          type: "gap", topic: "positiver Grund", level: "B2",
          prompt: "[Positive Ursache; Genitiv Plural] Dank ___ klaren Hinweise fanden wir den Fehler.",
          answer: "der",
          rule: "Dank + Genitiv Plural lautet hier dank der klaren Hinweise."
        },
        {
          type: "words", topic: "wegen", level: "B2",
          prompt: "Ordne die Wörter. Beginne mit: „Wegen des Streiks“.",
          words: ["aus.", "fiel", "Veranstaltung", "Streiks", "des", "die", "Wegen"],
          answer: "Wegen des Streiks fiel die Veranstaltung aus.",
          rule: "Wegen des Streiks steht im Vorfeld; fiel ist das finite Verb."
        },
        {
          type: "words", topic: "aus Neugier", level: "B2",
          prompt: "Ordne die Wörter. Beginne mit: „Nora“.",
          words: ["Neugier.", "aus", "öffnete", "den", "Ordner", "Nora"],
          answer: "Nora öffnete den Ordner aus Neugier.",
          rule: "Aus Neugier nennt am Satzende die innere Motivation."
        },
        {
          type: "words", topic: "dank der Unterstützung", level: "B2",
          prompt: "Ordne die Wörter. Beginne mit: „Dank der Unterstützung“.",
          words: ["gelang", "rechtzeitig.", "Unterstützung", "der", "Dank", "die", "Arbeit"],
          answer: "Dank der Unterstützung gelang die Arbeit rechtzeitig.",
          rule: "Dank der Unterstützung nennt den positiven Grund vor dem finiten Verb."
        },
        {
          type: "words", topic: "vor Ärger", level: "B2",
          prompt: "Ordne die Wörter. Beginne mit: „Vor Ärger“.",
          words: ["zusammen.", "fuhr", "er", "Ärger", "Vor"],
          answer: "Vor Ärger fuhr er zusammen.",
          rule: "Vor Ärger bildet den Auslöser der Reaktion; zusammen gehört zu fuhr."
        }
      ]
    }
  },
  partnerseiten: {
    "b2c1-m04": {
      number: 4,
      title: "Präpositionen – Spiel: 5 in einer Reihe",
      prompt: "Spielt zu zweit „5 in einer Reihe“ auf einem Blatt mit 25 Feldern. Jede Aufgabe besteht aus einem Präpositionskontext: örtliche Lage, Richtung, Zeit oder Grund. Wer ein Feld gewinnt, legt dort ein klares Beispiel mit der geforderten Präposition und dem richtigen Kasus ab; die andere Person prüft Bedeutung und Form und darf einen Einwand begründen. Nach jeder fünften akzeptierten Antwort wird die Präpositionsart gewechselt. Allein sprecht ihr die Aufgabe laut, wählt einen Kontext, bildet fünf Lösungen in einer Reihe und prüft danach jede Präposition mit den Fragen wo, wohin, wann oder warum.",
      prompts: [
        "Lage oder Richtung: Beschreibe einen Gegenstand zunächst mit einer Dativform und verändere danach seine Position mit einer Akkusativform derselben Wechselpräposition.",
        "Lokale Präzision: Erkläre einen Weg mit zwei Punkten und verwende dafür aus/von sowie durch, bis zu oder entlang; begründe Kasus und räumliche Rolle.",
        "Zeitlicher Rahmen: Plane einen Ablauf mit einem Beginn, einer ungefähren Zeit, einer Frist und einem Endpunkt; nutze mindestens vier temporale Präpositionen.",
        "Kausale Perspektive: Reagiere auf ein verpatztes Projekt und formuliere Gründe mit wegen, aus, dank und aufgrund, ohne die Bedeutungen zu vermischen."
      ],
      redemittel: [
        "Der Gegenstand befindet sich im Regal; anschließend stelle ich ihn auf das Regal.",
        "Wir verlassen das Gebäude durch den Seiteneingang und gehen bis zum Platz.",
        "Die Strecke führt den Fluss entlang und später durch den Park.",
        "Am Dienstag beginnt das Training; um acht Uhr treffen wir uns.",
        "Seit gestern läuft die Anmeldung; in drei Tagen endet die Frist.",
        "Von nächster Woche an gilt die neue Regel verbindlich.",
        "Aufgrund der Datenlage müssen wir den Plan überarbeiten.",
        "Wegen des Ausfalls verschiebt sich der Termin um zwei Tage.",
        "Dank der Unterstützung konnte das Team die Aufgabe rechtzeitig lösen.",
        "Aus Mangel an Zeit konzentrieren wir uns zunächst auf den wichtigsten Teil."
      ]
    }
  }
});

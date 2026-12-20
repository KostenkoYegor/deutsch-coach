(window.B2C1_PACKS = window.B2C1_PACKS || []).push({
  id: "p12",
  chapters: {
    "b2c1-m07-c41": {
      status: "ready",
      subtitle: "Modalverben in der Grundbedeutung",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Modalverben begründen den Inhalt eines Hauptverbs: können zeigt Fähigkeit oder Möglichkeit, dürfen Erlaubnis oder ein Verbot, müssen Notwendigkeit, sollen eine Erwartung oder Aufforderung, wollen feste Absicht und möchten einen höflichen Wunsch. Mögen kann eine Vorliebe ausdrücken. Bei der Verneinung bedeutet nicht müssen, dass keine Verpflichtung besteht; nicht brauchen zu ist gleichwertig, wenn das Vollverb ausdrücklich mit brauchen zu verbunden ist. Nicht dürfen bedeutet dagegen Verbot.",
        merksatz: "Die Grundbedeutung entscheidet über Verpflichtung, Erlaubnis, Absicht oder Wunsch; die Verneinung kann diese Bedeutung vollständig verändern.",
        probe: "Frage zuerst nach der Sprecherabsicht: Darf jemand, muss jemand, kann jemand oder will jemand? Prüfe dann bei nicht, ob eine Erlaubnis aufgehoben oder ausdrücklich verboten wird. Bei will und möchte unterscheide feste Absicht von höflichem Wunsch und beim Infinitiv von brauchen zu steht zu.",
        signalWords: ["dürfen: Erlaubnis oder Verbot", "nicht müssen / nicht brauchen zu: keine Notwendigkeit", "möchte: höflicher Wunsch", "will: feste Absicht", "können: Fähigkeit oder Möglichkeit"],
        typicalTrap: "Nicht müssen und nicht dürfen sind nicht austauschbar: Keine Pflicht ist kein Verbot. Nicht müssen und nicht brauchen zu darfst du nur bei einem eindeutig passenden Verb- und Infinitivkontext gegeneinander prüfen. In diesem Kapitel bleiben Perfektformen mit Ersatzinfinitiv außen vor.",
        examples: [
          { ok: "Sie kann die Anlage ohne fremde Hilfe bedienen.", bad: "Sie muss die Anlage ohne fremde Hilfe bedienen.", why: "Können bezeichnet hier die Fähigkeit, müssen dagegen eine Notwendigkeit." },
          { ok: "Besucher dürfen diesen Ausgang heute nicht benutzen.", bad: "Besucher müssen diesen Ausgang heute nicht benutzen.", why: "Nicht dürfen drückt die Regel als Verbot aus." },
          { ok: "Du musst den Ausdruck heute nicht mitbringen.", bad: "Du darfst den Ausdruck heute nicht mitbringen.", why: "Die Person ist ohne Verpflichtung, aber nicht allgemein vom Mitbringen ausgeschlossen." },
          { ok: "Ich möchte morgen gern den Vertrag besprechen.", bad: "Ich will morgen höflich den Vertrag besprechen.", why: "Möchte formuliert einen höflichen Wunsch; will klingt als feste Absicht." }
        ],
        tables: [
          {
            title: "Grundbedeutungen und Verneinung",
            headers: ["Modalverb", "Bedeutung", "Verneinte Lesart", "Beispiel"],
            rows: [
              ["können", "Fähigkeit / Möglichkeit", "nicht können: unfähig oder unmöglich", "Sie kann teilnehmen."],
              ["dürfen", "Erlaubnis", "nicht dürfen: Verbot", "Du darfst warten, aber nicht eintreten."],
              ["müssen", "Notwendigkeit", "nicht müssen: keine Pflicht", "Wir müssen heute nicht bleiben."],
              ["brauchen zu", "Notwendigkeit verneinen", "nicht brauchen zu: keine Pflicht", "Wir brauchen nicht zu bleiben."],
              ["wollen / möchte", "Absicht / höflicher Wunsch", "je nach Form unterschiedlich", "Ich will gehen; ich möchte bleiben."]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Erlaubnis und Verbot", level: "B2",
          prompt: "[Erlaubnis/Verbot – Regel] Welche Aussage formuliert eindeutig ein Verbot?",
          options: ["Die Mitarbeitenden können den Raum heute verlassen.", "Die Mitarbeitenden müssen den Raum heute nicht verlassen.", "Die Mitarbeitenden dürfen den Raum heute nicht verlassen.", "Die Mitarbeitenden möchten den Raum heute nicht verlassen."],
          correct: 2,
          rule: "Nicht dürfen bezeichnet nach einer Regel ein Verbot."
        },
        {
          type: "gap", topic: "Höflicher Wunsch", level: "B2",
          prompt: "[höflicher Wunsch] Ich ___ den Bericht gern noch einmal sehen.",
          answer: "möchte",
          rule: "Möchte kennzeichnet den höflichen Wunsch, nicht die feste Absicht will."
        },
        {
          type: "words", topic: "Keine Verpflichtung", level: "B2",
          prompt: "[Grundbedeutung: keine Pflicht] Ordne die Wörter.",
          words: ["bleiben.", "heute", "nicht", "Wir", "länger", "müssen"],
          answer: "Wir müssen heute nicht länger bleiben.",
          rule: "Nicht müssen hebt die Verpflichtung auf, ohne ein Verbot auszusprechen."
        }
      ]
    },
    "b2c1-m07-c42": {
      status: "ready",
      subtitle: "Andere Bedeutung von Modalverben: Vermutungen über die Gegenwart",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "In Vermutungsbedeutung stufen Modalverben die Sicherheit des Sprechers: muss steht für eine fast sichere Gegenwartsannahme, dürfte für hohe Wahrscheinlichkeit, kann beziehungsweise könnte für Möglichkeit; kann nicht oder kann kaum spricht gegen eine Annahme. Mag ist eine eher vorsichtige Möglichkeit. Soll kennzeichnet eine Aussage anderer, meist ein Gerücht, und will eine eigene Behauptung, deren Zuverlässigkeit der Sprecher nicht bestätigt. Könnte wird als Konjunktiv 2 nur mit entsprechender Markierung als schwächere Möglichkeit gebraucht.",
        merksatz: "Beim vermutenden Modalverb gibt die Quelle oder die Sicherheit den Sinn; die Modalverbform allein benennt nicht immer die objektive Wahrheit.",
        probe: "Bestimme zuerst die Sicherheitsaussage oder Quelle: fast sicher, wahrscheinlich, bloß möglich, ausgeschlossen, Gerücht oder eigene Behauptung. Wähle danach muss, dürfte, kann/könnte, kann nicht, mag, soll oder will. Füge Futurformen nicht als künstliche Alternative hinzu.",
        signalWords: ["muss: fast sicher / circa 90 Prozent", "dürfte: sehr wahrscheinlich", "könnte: Konjunktiv 2 und schwächere Möglichkeit", "soll: Aussage anderer / Gerücht", "will: eigene Behauptung"],
        typicalTrap: "Kann und könnte sind ohne [Konjunktiv 2] nicht sauber gegeneinander abzugrenzen. Das vermutende will meint nicht die normale feste Absicht, sondern die eigene Behauptung einer Person. Das vermutende soll distanziert den Sprecher von der Quelle.",
        examples: [
          { ok: "Der Schlüssel muss noch im Empfang liegen.", bad: "Der Schlüssel möchte noch im Empfang liegen.", why: "Muss markiert die fast sichere Folgerung des Sprechers." },
          { ok: "Der Antrag dürfte heute geprüft werden.", bad: "Der Antrag darf heute geprüft werden.", why: "Dürfte vermutet die Wahrscheinlichkeit; darf nennt dagegen Erlaubnis." },
          { ok: "Die Besucherin soll bereits im Empfangsraum sein.", bad: "Die Besucherin dürfte bestimmt im Empfangsraum sein.", why: "Soll weist die Gegenwartsinformation als Aussage anderer aus." },
          { ok: "Er will den Ablauf genau kennen.", bad: "Er muss den Ablauf genau kennen.", why: "Will markiert die eigene Behauptung, muss eine sichere Folgerung." }
        ],
        tables: [
          {
            title: "Sicherheit und Quellenangabe",
            headers: ["Form", "Lesart", "Stärke / Quelle", "Beispiel"],
            rows: [
              ["muss", "Gegenwartsvermutung", "fast sicher / circa 90 Prozent", "Sie muss zu Hause sein."],
              ["dürfte", "Gegenwartsvermutung", "sehr wahrscheinlich", "Er dürfte im Büro sein."],
              ["kann / könnte", "Möglichkeit", "möglich / schwächer mit K2", "Sie kann dort wohnen."],
              ["kann nicht", "Gegenannahme", "fast ausgeschlossen", "Das kann nicht stimmen."],
              ["mag", "vorsichtige Möglichkeit", "eher möglich", "Er mag Recht haben."],
              ["soll / will", "fremde / eigene Quelle", "Gerücht / Behauptung", "Sie soll krank sein; er will es wissen."]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Gerüchtquelle", level: "B2",
          prompt: "[Gerücht / Aussage anderer] Welches Verb weist die Nachricht eindeutig als fremde Aussage aus?",
          options: ["Die Behörde muss den Vertrag heute prüfen.", "Die Behörde dürfte den Vertrag heute prüfen.", "Die Behörde will den Vertrag heute prüfen.", "Die Behörde soll den Vertrag heute prüfen."],
          correct: 3,
          rule: "Soll markiert eine Information als Aussage anderer und nicht als eigene sichere Schlussfolgerung."
        },
        {
          type: "gap", topic: "Hohe Sicherheit", level: "B2",
          prompt: "[fast sicher / circa 90 Prozent] Sie ___ jetzt bereits im Büro sein.",
          answer: "muss",
          rule: "Muss drückt bei Gegenwartsvermutung einen sehr hohen Sicherheitsgrad aus."
        },
        {
          type: "words", topic: "Fast ausgeschlossen", level: "B2",
          prompt: "[fast ausgeschlossen] Ordne die Wörter.",
          words: ["sein.", "Urlaub", "nicht", "Er", "im", "kann"],
          answer: "Er kann nicht im Urlaub sein.",
          rule: "Kann nicht weist die Gegenwartsannahme als fast ausgeschlossen zurück."
        }
      ]
    },
    "b2c1-m07-c43": {
      status: "ready",
      subtitle: "Andere Bedeutung von Modalverben: Vermutungen über die Vergangenheit",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Vermutungen über Vergangenes werden mit Modalverb + Partizip II + haben oder sein gebildet: Sie muss den Termin vergessen haben; er dürfte angekommen sein. Muss signalisiert eine fast sichere vergangene Folgerung, dürfte hohe Wahrscheinlichkeit, kann oder könnte eine Möglichkeit und kann nicht eine fast ausgeschlossene Erklärung. Soll ordnet die vergangene Information einer fremden Quelle zu, will einer eigenen Behauptung. Haben oder sein folgt der Grundbedeutung des Vollverbs.",
        merksatz: "Das Modalverb trägt Sicherheit oder Quelle, das Partizip II bezeichnet den vergangenen Vorgang und haben oder sein schließt die Kette.",
        probe: "Bestimme die Vergangenheitsbedeutung, den Sicherheitsgrad oder die Quelle. Bilde danach das eindeutige Partizip II und prüfe das Hilfsverb. Verwende bei Vorgängen mit sein eindeutige Verben wie kommen oder bleiben und vermeide semantisch mehrdeutige Partizipien.",
        signalWords: ["muss + Partizip II + haben/sein: fast sicher", "dürfte + Partizip II + haben/sein: wahrscheinlich", "kann nicht + Partizip II + haben/sein: fast ausgeschlossen", "soll + Partizip II: Gerücht", "will + Partizip II: eigene Behauptung"],
        typicalTrap: "Für vergangene Vermutung gehört das Modalverb vor die Perfektkette, nicht in eine präsentische Aussage: Sie muss den Brief geschrieben haben. Hilfsverb und Partizip müssen zur Verbsemantik passen. Bei Übungen wird eine eindeutige Wahl von haben oder sein vorgegeben.",
        examples: [
          { ok: "Sie muss den Termin im Stress vergessen haben.", bad: "Sie muss den Termin im Stress vergessen.", why: "Vergangene Vermutung verlangt die Perfektkette mit haben." },
          { ok: "Der Gast dürfte früh am Bahnhof angekommen sein.", bad: "Der Gast dürfte früh am Bahnhof ankommen sein.", why: "Nach dürfte steht für die vergangene Möglichkeit das Partizip II angekommen." },
          { ok: "Er soll die Meldung gestern selbst verfasst haben.", bad: "Er muss die Meldung gestern selbst verfassen sollen.", why: "Soll kennzeichnet die vergangene Information als fremde Aussage." },
          { ok: "Sie kann den Brief nicht so früh erhalten haben.", bad: "Sie kann nicht den Brief so früh erhalten.", why: "Der vergangene Vorgang wird durch erhalten haben ausgedrückt." }
        ],
        tables: [
          {
            title: "Vergangene Vermutung: Struktur und Sinn",
            headers: ["Modalverb", "Sicherheit / Quelle", "Kette", "Beispiel"],
            rows: [
              ["muss", "fast sicher", "Partizip II + haben/sein", "Sie muss gegangen sein."],
              ["dürfte", "sehr wahrscheinlich", "Partizip II + haben/sein", "Sie dürfte gelesen haben."],
              ["kann / könnte", "möglich", "Partizip II + haben/sein", "Er kann gekommen sein."],
              ["kann nicht", "fast ausgeschlossen", "Partizip II + haben/sein", "Das kann nicht passiert sein."],
              ["soll / will", "Gerücht / eigene Behauptung", "Partizip II + haben/sein", "Er soll gesprochen haben."]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Fast sichere Vergangenheit", level: "C1",
          prompt: "[fast sicher / circa 90 Prozent; Vergangenheitsbezug] Welche Form drückt die Schlussfolgerung aus?",
          options: ["Sie muss den Beleg versehentlich gelöscht haben.", "Sie muss den Beleg versehentlich löschen.", "Sie soll den Beleg versehentlich gelöscht haben.", "Sie dürfte den Beleg versehentlich löscht haben."],
          correct: 0,
          rule: "Muss + gelöscht haben kennzeichnet eine fast sichere Schlussfolgerung über die Vergangenheit."
        },
        {
          type: "gap", topic: "Fremde Aussage", level: "C1",
          prompt: "[Gerücht / Aussage anderer; Vergangenheit] Er ___ den Termin bereits vorher verpasst haben.",
          answer: "soll",
          rule: "Soll + verpasst haben weist die vergangene Information einer fremden Quelle zu."
        },
        {
          type: "words", topic: "Vermutung über Vergangenes", level: "C1",
          prompt: "[fast sicher / circa 90 Prozent; Vergangenheitsbezug] Ordne die Wörter.",
          words: ["haben.", "Termin", "den", "muss", "Sie", "Stress", "vergessen", "im"],
          answer: "Sie muss den Termin im Stress vergessen haben.",
          rule: "In der Endkette steht Partizip II vor haben: vergessen haben."
        }
      ]
    },
    "b2c1-m07-c44": {
      status: "ready",
      subtitle: "Das Verb lassen",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Lassen mit Akkusativ und Infinitiv kann jemanden zu einer Handlung veranlassen: Die Chefin lässt den Bericht prüfen. Ohne Personenakkusativ kann es erlauben: Er lässt sie gehen. Mit bestimmtem Objekt bedeutet zurücklassen, dass etwas oder jemand an einem Ort bleibt: Sie lässt die Tasche im Zug. Die Konstruktion sich lassen + Infinitiv bietet eine Passivalternative: Der Fehler lässt sich korrigieren. Reflexive sich-lassen-Sätze beziehen sich oft auf eine Möglichkeit oder Eigenschaft des Objekts.",
        merksatz: "Bei lassen entscheidet der Kontext: Ein anderer handelt, jemand erhält Erlaubnis, etwas bleibt zurück oder eine Sache kann verändert werden.",
        probe: "Prüfe, ob ein Akkusativobjekt eine Person oder Sache bezeichnet und wer die Tätigkeit wirklich ausführt. Bei sich lassen + Infinitiv teste die Passivparaphrase mit kann oder wird. Bei zurücklassen muss das Objekt am Ausgangsort oder in der Ausgangssituation bleiben.",
        signalWords: ["jemanden etwas tun lassen: veranlassen", "jemanden gehen lassen: erlauben", "etwas am Ort lassen: zurücklassen", "sich lassen + Infinitiv: Passivalternative", "lässt sich: passive Möglichkeit oder Eigenschaft"],
        typicalTrap: "Lässt prüfen kann Veranlassung bedeuten, während lässt sich prüfen eine passive Möglichkeit beschreibt. Auch ließ er sie dort stehen nicht mit einem reflexiven sich-lassen-Satz verwechseln. Duden-duale Formen mit Zustandsverben und Ersatzinfinitiv im Perfekt werden hier nicht geübt.",
        examples: [
          { ok: "Die Leiterin lässt den Vertrag heute prüfen.", bad: "Die Leiterin lässt sich den Vertrag heute prüfen.", why: "Ohne reflexives sich ist lassen hier eine Veranlassung durch die Leiterin." },
          { ok: "Der Hausmeister lässt die Gruppe früher eintreten.", bad: "Der Hausmeister lässt sich die Gruppe früher eintreten.", why: "Lassen bezeichnet hier die Erlaubnis für die Gruppe." },
          { ok: "Die Fahrerin lässt ihren Schlüssel im Wagen.", bad: "Die Fahrerin lässt sich den Schlüssel im Wagen.", why: "Zurücklassen bedeutet, dass der Schlüssel im Wagen bleibt." },
          { ok: "Die Meldung lässt sich rasch elektronisch berichtigen.", bad: "Die Meldung lässt rasch elektronisch berichtigen.", why: "Sich lassen + Infinitiv bildet die passive Möglichkeitskonstruktion." }
        ],
        tables: [
          {
            title: "Bedeutungen von lassen",
            headers: ["Bedeutung", "Struktur", "Handelnder / Fokus", "Beispiel"],
            rows: [
              ["veranlassen", "jemanden + Infinitiv", "eine andere Person tut etwas", "Sie lässt den Bericht prüfen."],
              ["erlauben", "jemanden gehen lassen", "die Handlung wird zugelassen", "Er lässt die Gäste eintreten."],
              ["zurücklassen", "Objekt + Ort", "Objekt bleibt am Ort", "Sie lässt die Tasche dort."],
              ["Passivalternative", "sich lassen + Infinitiv", "Möglichkeit des Objekts", "Das lässt sich erklären."]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Veranlassung", level: "B2",
          prompt: "[veranlassen] Welche Aussage zeigt, dass eine andere Person die Tätigkeit ausführt?",
          options: ["Die Leitung darf den Antrag prüfen.", "Die Leitung lässt den Antrag vom Team prüfen.", "Die Leitung möchte den Antrag selbst prüfen.", "Die Leitung lässt sich den Antrag vorlesen."],
          correct: 1,
          rule: "Die Leitung veranlasst mit lassen, dass das Team den Antrag prüft."
        },
        {
          type: "gap", topic: "Veranlassen", level: "B2",
          prompt: "[veranlassen; Vollverb im Infinitiv] Wir lassen die Geräte jährlich ___.",
          answer: "prüfen",
          rule: "Nach lassen steht der Inhalt des veranlassten Vorgangs als Infinitiv: prüfen."
        },
        {
          type: "words", topic: "Passivalternative", level: "B2",
          prompt: "[Passivalternative mit sich lassen] Ordne die Wörter.",
          words: ["ausfüllen.", "online", "sich", "Das", "Formular", "leicht", "lässt"],
          answer: "Das Formular lässt sich online leicht ausfüllen.",
          rule: "Lässt sich ausfüllen entspricht einer passiven Möglichkeit: Das Formular kann ausgefüllt werden."
        }
      ]
    },
    "b2c1-m07-c45": {
      status: "ready",
      subtitle: "Trennbare und untrennbare Verben 1",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Trennbare Verben tragen den Hauptakzent auf der abtrennbaren Vorsilbe, zum Beispiel ÁN-rufen, und im finiten Hauptsatz wird die Vorsilbe nachgestellt: Sie ruft an. Das Partizip II setzt ge- zwischen Vorsilbe und Stamm: angerufen. Der Infinitiv mit zu setzt zu dazwischen: anzurufen. Untrennbare Verben mit be-, emp-, ent-, er-, ge-, ver- und zer- bleiben verbunden: ver-STE-hen, verstanden, zu verstehen; sie nehmen im Partizip II kein ge-. Auch miss- ist eine Betonungs-Ausnahme: das Verb bleibt untrennbar und erhält kein ge-, obwohl die Betonung schwanken kann.",
        merksatz: "Trennbare Vorsilbe: finite Abtrennung, -ge- im Partizip und zu zwischen den Teilen; untrennbare Vorsilbe: zusammenbleiben und kein ge-.",
        probe: "Bestimme zuerst, ob die Vorsilbe trennbar ist. Setze im Präsens die finite Stammform an Position 2 und die Vorsilbe ans Satzende. Prüfe dann beim Partizip II die Einfügung von ge- und beim Infinitiv mit zu die Einfügung von zu.",
        signalWords: ["trennbar: ÁN-rufen, ruft an, angerufen, anzurufen", "untrennbar: ver-STE-hen, versteht, verstanden, zu verstehen", "miss-: untrennbar und ohne ge-", "Präsens: Vorsilbe am Satzende oder nicht", "Partizip II: ge- nur bei trennbaren Verben"],
        typicalTrap: "Die Betonung hilft meist, aber miss- ist ausdrücklich die Ausnahme: missverstehen ist untrennbar und bildet missverstanden. Bei untrennbaren Verben darf man weder eine Vorsilbe allein ans Satzende setzen noch das Partizip mit ge- bilden. Betonungszeichen gehören nur in theoretische Erklärungen, nicht in Übungssätze oder Tokens.",
        examples: [
          { ok: "Sie ruft ihre Kollegin nach der Sitzung an.", bad: "Sie anruft ihre Kollegin nach der Sitzung.", why: "Bei anrufen steht die finite Form ruft im zweiten Feld und an am Ende." },
          { ok: "Er hat die Aufgabe frühzeitig verstanden.", bad: "Er hat die Aufgabe frühzeitig verstanden ge.", why: "Verstehen ist untrennbar; das korrekte Partizip ist verstanden ohne ge-." },
          { ok: "Wir planen, die Dateien später hochzuladen.", bad: "Wir planen, die Dateien später zu hochladen.", why: "Bei trennbarem hochladen steht zu zwischen hoch- und laden." },
          { ok: "Sie hat den Hinweis offenbar missverstanden.", bad: "Sie hat den Hinweis offenbar gemissverstanden.", why: "Miss- bleibt untrennbar, daher erhält das Partizip kein ge-." }
        ],
        tables: [
          {
            title: "Formen trennbarer und untrennbarer Verben",
            headers: ["Typ", "Betonung / Vorsilbe", "Präsens", "Partizip II / zu-Infinitiv"],
            rows: [
              ["trennbar", "ÁN-rufen", "ruft ... an", "angerufen / anzurufen"],
              ["untrennbar", "ver-STE-hen", "versteht", "verstanden / zu verstehen"],
              ["miss-", "Betonungsausnahme", "missversteht", "missverstanden / zu missverstehen"],
              ["trennbar", "hochladen", "lädt ... hoch", "hochgeladen / hochzuladen"],
              ["untrennbar", "empfangen", "empfängt", "empfangen / zu empfangen"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Untrennbar im Präsens", level: "B2/C1",
          prompt: "[Präsens; untrennbar] Welche Fassung setzt das Verb korrekt im Hauptsatz ein?",
          options: ["Sie steht den schwierigen Hinweis ver.", "Sie ver steht den schwierigen Hinweis.", "Sie versteht den schwierigen Hinweis sofort.", "Sie versteht den schwierigen Hinweis ver."],
          correct: 2,
          rule: "Das untrennbare versteht bleibt im zweiten Feld vollständig zusammen."
        },
        {
          type: "gap", topic: "Partizip II untrennbar", level: "B2/C1",
          prompt: "[Partizip II; untrennbar] Das Team hat die Gäste freundlich ___.",
          answer: "empfangen",
          rule: "Empfangen ist untrennbar und bildet das Partizip II ohne ge-."
        },
        {
          type: "words", topic: "Infinitiv mit zu", level: "B2/C1",
          prompt: "[Infinitiv mit zu; trennbar] Ordne die Wörter.",
          words: ["herunterzuladen.", "rechtzeitig", "versucht,", "die", "Er", "Dateien"],
          answer: "Er versucht, die Dateien rechtzeitig herunterzuladen.",
          rule: "Bei herunterzuladen steht zu zwischen der trennbaren Vorsilbe und dem Stamm."
        }
      ]
    },
    "b2c1-m07-c46": {
      status: "ready",
      subtitle: "Trennbare und untrennbare Verben 2",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Die Vorsilben durch-, über-, um-, unter- und wieder- können je nach Verb und Bedeutung trennbar oder untrennbar sein. Häufig liegt bei trennbarer Verwendung ein konkretes Richtungs- oder Ergebnisgeschehen vor, bei untrennbarer Verwendung eine übertragene, vollständige oder abstrakte Bedeutung. Bei doppelter Vorsilbenstruktur entscheidet die innere untrennbare Vorsilbe über das Partizip: vorbereitet enthält bereits be- und bildet vorbereitet, beantragt enthält ebenfalls be- und bildet beantragt. Bei vorbereiten trennt sich vor- trotzdem im finiten Präsens.",
        merksatz: "Bei wechselnden Vorsilben ist die Bedeutung wichtiger als der reine Wortanfang; doppelten Präfixen folgt man von innen nach außen.",
        probe: "Bestimme aus dem Kontext die genaue Verbhandlung: wörtlich oder übertragen, Richtung oder vollständiger Vorgang. Prüfe danach Trennung im Präsens, Partizip II und Stellung von zu. Bei vorbereitet und beantragt kontrolliere die innere untrennbare Vorsilbe, statt mechanisch ein ge- zu ergänzen.",
        signalWords: ["durch-, über-, um-, unter-, wieder-: Bedeutung bestimmt", "wörtliche oder konkrete Richtung oft trennbar", "übertragene oder vollständige Handlung oft untrennbar", "vorbereitet / vorbereitet haben: kein ge-", "beantragt / beantragt haben: kein ge-"],
        typicalTrap: "Die Form mit derselben Vorsilbe darf keine reine Rechtschreibvariante sein: übersetzen kann etwas in eine andere Sprache übertragen oder mit einem Fahrzeug über ein Gewässer bringen. Doppelte Präfixe nicht mit einfachem Stamm vergleichen: vorbereiten wird bereitet vor, aber das Partizip lautet vorbereitet. Anerkennen und widerspiegeln werden wegen dualer Gebrauchsnormen hier nicht als Richtig-falsch-Paar geprüft.",
        examples: [
          { ok: "Sie überlegt die Antwort sorgfältig mit dem Team.", bad: "Sie legt die Antwort sorgfältig mit dem Team über.", why: "Überlegen ist untrennbar und bedeutet hier bedenken." },
          { ok: "Die Fähre setzt die Wagen am anderen Ufer über.", bad: "Die Fähre übersetzt die Wagen am anderen Ufer.", why: "Beim konkreten Transport über ein Gewässer ist über- in übersetzen trennbar." },
          { ok: "Wir haben den Ausflug rechtzeitig vorbereitet.", bad: "Wir haben den Ausflug rechtzeitig vorbereitet ge.", why: "Vorbereitet enthält die innere untrennbare Vorsilbe be- und erhält kein ge-." },
          { ok: "Der Verein hat die Fördermittel pünktlich beantragt.", bad: "Der Verein hat die Fördermittel pünktlich gebeantragt.", why: "Beantragen bleibt wegen be- untrennbar und bildet beantragt ohne ge-." }
        ],
        tables: [
          {
            title: "Wechselnde und doppelte Präfixe",
            headers: ["Verb / Form", "Bedeutung", "Typ", "Präsens / Partizip"],
            rows: [
              ["durch-denken", "gründlich bedenken", "untrennbar", "durchdenkt / durchdacht"],
              ["über-setzen", "über ein Gewässer bringen", "trennbar", "setzt ... über / übergesetzt"],
              ["über-setzen", "in eine Sprache übertragen", "untrennbar", "übersetzt / übersetzt"],
              ["um-fahren", "einen Ort umgehend meiden", "trennbar", "fährt ... um / umgefahren"],
              ["vorbereiten / beantragen", "bereit machen / förmlich stellen", "innere Vorsilbe be-", "vorbereitet / beantragt"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Untrennbares durch-", level: "C1",
          prompt: "[Bedeutung: vollständig und gründlich bedenken; untrennbar] Welche Fassung ist korrekt?",
          options: ["Das Team denkt den Plan vor der Sitzung durch.", "Das Team den Plan denkt vor der Sitzung durch.", "Das Team denkt vor der Sitzung den Plan gründlich durch.", "Das Team durchdenkt den Plan vor der Sitzung gründlich."],
          correct: 3,
          rule: "Durchdenken mit der übertragenen Bedeutung gründlich bedenken ist untrennbar."
        },
        {
          type: "gap", topic: "Trennbares wieder-", level: "C1",
          prompt: "[Bedeutung: erneut aufnehmen; trennbar; Partizip II] Sie hat das Projekt im Herbst ___.",
          answer: "wiederaufgenommen",
          rule: "In wiederaufnehmen ist wieder- trennbar; das Partizip lautet wiederaufgenommen."
        },
        {
          type: "words", topic: "Doppeltes Präfix", level: "C1",
          prompt: "[Bedeutung: zuvor bereitstellen; Präfixstruktur] Ordne die Wörter.",
          words: ["vorbereitet.", "Besuch", "alles", "hat", "Die", "für", "den", "Küche"],
          answer: "Die Küche hat alles für den Besuch vorbereitet.",
          rule: "Vorbereitet erhält kein ge-, weil die innere Vorsilbe be- untrennbar ist."
        }
      ]
    }
  }
});

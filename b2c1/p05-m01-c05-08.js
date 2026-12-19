(window.B2C1_PACKS = window.B2C1_PACKS || []).push({
  id: "p05",
  chapters: {
    "b2c1-m01-c05": {
      status: "ready",
      subtitle: "Eng verbundene Ergänzungen und Prädikate nah am Verb platzieren",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Im Mittelfeld stehen Informationen, die mit dem Prädikat eine enge Einheit bilden, unmittelbar vor der rechten Satzklammer. Dazu gehören viele Direktivergänzungen, Präpositionalergänzungen, eng gebundene Art-und-Weise-Angaben, Prädikative sowie Bedeutungsbausteine von Funktionsverbgefügen. Auch feste Nomen wie Zeitung lesen, Sport treiben oder Pause machen und Nomen-Verb- bzw. Verbpartikelgruppen wie Klavier spielen, Auto fahren und nach Hause gehen werden direkt vor dem zweiten Verbteil oder am Satzende zusammengehalten. Gibt es keine zweiteilige Klammer, steht der finite Verbteil am Satzende; die besonders verbnahen Einheiten erscheinen dann direkt davor. Freie TeKaMoLo-Angaben bleiben dagegen flexibler und ordnen die Szene, statt eine feste Prädikatseinheit zu bilden. Bei Satznegation steht nicht vor diesen verbnahen Einheiten.",
        merksatz: "Was inhaltlich zum Prädikat gehört, bleibt direkt vor der rechten Satzklammer: Ergänzung oder Prädikativ + Verbteil.",
        probe: "Entferne eine Einheit probeweise. Benötigt sie das Verb, um die Bedeutung zu vervollständigen, wandert sie an den rechten Rand; beschreibt sie nur die freie Situation, bleibt sie eine bewegliche Angabe.",
        signalWords: ["verbnah", "Direktivergänzung", "Präpositionalergänzung", "Prädikativ", "Funktionsverbgefüge", "rechte Satzklammer"],
        typicalTrap: "Eine freie Ortsangabe wird leicht mit einer Direktivergänzung verwechselt. In Er ist nach Hause gegangen bezeichnet nach Hause das Ziel des Verbs; hingegen kann er gestern im Park als freie Angabe verschoben werden.",
        examples: [
          { ok: "Nach der Pause hat Lea Klavier gespielt.", bad: "Nach der Pause hat Klavier Lea gespielt.", why: "Klavier bilden die verbnahe Einheit mit spielen; Lea bleibt vorher." },
          { ok: "Wir haben bei der Planung einen Fehler gemacht.", bad: "Wir haben einen Fehler bei der Planung gemacht.", why: "Das feste Objekt einen Fehler steht direkt vor dem Verbteil gemacht." },
          { ok: "Der Vorschlag hat allen zur Verfügung gestanden.", bad: "Der Vorschlag hat zur Verfügung allen gestanden.", why: "Beim Funktionsverbgefüge steht zur Verfügung direkt vor gestanden." },
          { ok: "Sie ist gestern sehr schnell nach Hause gegangen.", bad: "Sie ist nach Hause gestern sehr schnell gegangen.", why: "Die freie Zeitangabe ordnet sich links; die Zielergänzung bleibt verbnah." },
          { ok: "Marek hat die Aufgaben nicht sorgfältig erledigt.", bad: "Marek hat die Aufgaben sorgfältig nicht erledigt.", why: "Nicht steht vor der verbnahen Art-und-Weise-Einheit sorgfältig erledigt." }
        ],
        tables: [
          {
            title: "Verbnahe Position vor der rechten Satzklammer",
            headers: ["Satzart", "Mittelfeld bis zum Verbende", "Beispiel"],
            rows: [
              ["Hauptsatz, einfach", "Ergänzung + finites Verb", "Nina liest jeden Abend Zeitung."],
              ["Hauptsatz, Perfekt", "verbnahe Einheit + Partizip", "Wir haben gestern eine Pause gemacht."],
              ["Nebensatz", "verbnahe Einheit + finites Verb am Ende", "weil sie direkt nach Hause geht"],
              ["Prädikativ", "Beschreibende Phrase + Verbteil", "Der Plan gilt als zu riskant."],
              ["Negation", "nicht + verbnahe Einheit", "Sie hat nicht sorgfältig gearbeitet."]
            ]
          },
          {
            title: "Typische eng verbundene Einheiten",
            headers: ["Typ", "Beispiele", "Verbnahe Form"],
            rows: [
              ["Funktionsverbgefüge", "eine Entscheidung / eine Rolle", "eine Entscheidung treffen"],
              ["Artikelarmes Nomen", "Zeitung / Sport / Pause", "Zeitung lesen, Sport treiben"],
              ["Nomen-Verb-Cluster", "Klavier / Auto", "Klavier spielen, Auto fahren"],
              ["Prädikativ", "zu teuer / als schwierig / fertig", "das als möglich ansehen"],
              ["Richtung", "nach Hause / in die Stadt", "nach Hause gehen"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc",
          topic: "verbnahe Ergänzung",
          level: "B2",
          prompt: "Welche Fassung hält die verbnahe Einheit korrekt zusammen?",
          options: ["Nach dem Essen haben wir Zeitung gelesen.", "Nach dem Essen Zeitung wir haben gelesen.", "Haben nach dem Essen wir Zeitung gelesen.", "Nach Zeitung dem Essen haben wir gelesen."],
          correct: 0,
          rule: "Das artikelarme Nomen Zeitung bildet mit gelesen eine enge Einheit direkt vor der rechten Klammer."
        },
        {
          type: "mc",
          topic: "Direktivergänzung",
          level: "B2",
          prompt: "Welche Satzfolge stellt das Ziel direkt vor das Verb?",
          options: ["Er ist nach Feierabend direkt gegangen nach Hause.", "Er ist nach Feierabend direkt nach Hause gegangen.", "Er ist nach Hause direkt nach Feierabend gegangen.", "Nach Hause er ist nach Feierabend gegangen."],
          correct: 1,
          rule: "Die Direktivergänzung nach Hause steht eng beim Partizip gegangen; nach Feierabend bleibt freie Zeitangabe."
        },
        {
          type: "mc",
          topic: "Funktionsverbgefüge",
          level: "B2",
          prompt: "Welche Stellung passt zum Funktionsverbgefüge?",
          options: ["Der Ausschuss hat eine Entscheidung heute getroffen.", "Der Ausschuss eine Entscheidung hat heute getroffen.", "Der Ausschuss hat heute eine Entscheidung getroffen.", "Der Ausschuss getroffen hat heute eine Entscheidung."],
          correct: 2,
          rule: "Im Funktionsverbgefüge steht eine Entscheidung getroffen als enge Einheit am rechten Rand."
        },
        {
          type: "mc",
          topic: "Prädikativ",
          level: "B2",
          prompt: "Welche Form hält das Prädikativ direkt beim Verb?",
          options: ["Sie haben als wirksam die Maßnahme bewertet.", "Sie haben die Maßnahme bewertet als wirksam.", "Sie bewertet haben die Maßnahme als wirksam.", "Sie haben die Maßnahme als wirksam bewertet."],
          correct: 3,
          rule: "Das Prädikativ als wirksam ergänzt bewertet und steht unmittelbar vor der rechten Klammer."
        },
        {
          type: "mc",
          topic: "freie Angabe",
          level: "B2",
          prompt: "Welche Form trennt die freie Angabe klar von der verbnahen Einheit?",
          options: ["Jonas fährt morgens wegen des Verkehrs Auto.", "Jonas Auto fährt morgens wegen des Verkehrs.", "Jonas wegen des Verkehrs Auto fährt morgens.", "Jonas fährt wegen des Verkehrs morgens Auto."],
          correct: 0,
          rule: "Die freien Zeit- und Kausalangaben stehen vor Auto; die feste Einheit Auto fahren bildet den Verbabschluss."
        },
        {
          type: "mc",
          topic: "nicht vor verbnaher Einheit",
          level: "B2",
          prompt: "Welche Negation steht vor der eng gebundenen Art und Weise?",
          options: ["Mina hat die Daten exakt nicht geprüft.", "Mina hat die Daten nicht exakt geprüft.", "Mina nicht hat die Daten exakt geprüft.", "Mina hat nicht die Daten exakt geprüft."],
          correct: 1,
          rule: "Bei Satznegation steht nicht vor der verbnahen Modalgruppe exakt geprüft."
        },
        {
          type: "gap",
          topic: "Funktionsverbgefüge",
          level: "B2",
          prompt: "Der Server steht wegen der Wartung nicht zur ___ .",
          answer: "Verfügung",
          rule: "Die feste Ergänzung zur Verfügung bildet mit stehen eine verbnahe Einheit."
        },
        {
          type: "gap",
          topic: "Direktivergänzung",
          level: "B2",
          prompt: "Nach dem Besuch ist Kian direkt nach ___ gegangen.",
          answer: "Hause",
          rule: "Nach Hause ist eine Direktivergänzung und bleibt unmittelbar bei gegangen."
        },
        {
          type: "gap",
          topic: "verbnahes Nomen",
          level: "B2",
          prompt: "Vor der nächsten Sitzung hat Tom eine ___ gemacht.",
          answer: "Pause",
          rule: "Eine Pause ist der nominale Kern der festen Einheit Pause machen."
        },
        {
          type: "words",
          topic: "verbnahes Cluster",
          level: "B2",
          prompt: "Ordne die Wörter; am rechten Rand steht eine feste Nomen-Verb-Gruppe.",
          words: ["Lea", "Klavier.", "Morgen", "wieder", "spielt"],
          answer: "Morgen spielt Lea wieder Klavier.",
          rule: "Die freie Zeitangabe besetzt das Vorfeld; Klavier bildet mit dem Verb eine verbnahe Einheit."
        },
        {
          type: "words",
          topic: "Prädikativ",
          level: "B2",
          prompt: "Ordne die Wörter; das Prädikativ bleibt direkt vor der rechten Klammer.",
          words: ["Der", "Plan", "hat", "als", "zu", "riskant", "gegolten.", "lange"],
          answer: "Der Plan hat lange als zu riskant gegolten.",
          rule: "Die freie Zeitangabe lange steht vor dem Prädikativ als zu riskant und dem Partizip gegolten."
        },
        {
          type: "words",
          topic: "Präpositionalergänzung",
          level: "B2",
          prompt: "Ordne die Wörter; die Präpositionalergänzung gehört eng zu wartet.",
          words: ["Regens", "auf", "Heute", "den", "Nina", "trotz", "Zug.", "wartet", "des"],
          answer: "Heute wartet Nina trotz des Regens auf den Zug.",
          rule: "Die freie Kausalgruppe trotz des Regens steht vor der Präpositionalergänzung auf den Zug; diese bleibt verbnah."
        },
        {
          type: "words",
          topic: "Negation",
          level: "B2",
          prompt: "Ordne die Wörter; Satznegation soll die verbnahe Handlung sorgfältig prüfen treffen.",
          words: ["gestern", "hat", "Die", "Kommission", "nicht", "sorgfältig", "geprüft.", "die", "Unterlagen"],
          answer: "Die Kommission hat gestern die Unterlagen nicht sorgfältig geprüft.",
          rule: "Nicht steht direkt vor der verbnahen Modaleinheit sorgfältig geprüft; gestern bleibt davor."
        }
      ]
    },
    "b2c1-m01-c06": {
      status: "ready",
      subtitle: "Reichweite der Negation präzise über die Position steuern",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Satznegation mit nicht macht typischerweise das ganze Prädikat oder eine verbnahe Eigenschaft negativ. Dann steht nicht vor eng gebundenen Ergänzungen, Prädikativen und freien Modalangaben wie sorgfältig oder gern sowie vor der rechten Verbklammer. Es folgt dagegen normalerweise auf Pronomen, definite Nomenphrasen und die meisten einmalig lokalisierten Temporal- oder Kausalangaben: Sie kommt morgen nicht. Sonder- oder Teilnegation verengt den Skopus auf genau einen folgenden Konstituenten: nicht morgen, sondern übermorgen. Ein sondern-Kontext zeigt den Kontrast eindeutig. Frequenzausdrücke wie nicht oft und nicht immer haben einen eigenständigen Umfang und negieren die Häufigkeit; bei einem einzelnen Zeitpunkt wie morgen nicht liegt dagegen Satznegation vor. Kein negiert unbestimmte Nominalphrasen im Satz; nicht steht bei Verben, Adjektiven, Adverbien, definiten oder possessiven NPs, Namen und Präpositionalphrasen. Auch nicht ein ..., sondern ... ist bei einem expliziten Kontrast korrekt: Nicht ein Vertrag, sondern zwei Verträge.",
        merksatz: "Satznegation: nicht vor dem negierten Prädikatsbereich; Sondernegation: nicht direkt vor dem kontrastierten Teil, meist mit sondern.",
        probe: "Ergänze die Antwort mit sondern. Passt das zweite Glied als Korrektur direkt vor die betreffende Einheit, ist Teilnegation gemeint; steht sondern nicht sinnvoll, prüfe die Position innerhalb der Satznegation.",
        signalWords: ["Satznegation", "Sondernegation", "sondern", "Geltungsbereich", "nicht vs. kein", "morgen nicht"],
        typicalTrap: "Bei Die Kündigung ist nicht wirksam negiert nicht das definite Subjekt, sondern das Prädikativ. Bei Nicht die Frist, sondern der Betrag ist falsch fokussiert nicht dagegen direkt die Frist; der Kontrast macht die Teilnegation eindeutig. Nicht ein ..., sondern ... ist nicht falsch.",
        examples: [
          { ok: "Der Termin ist morgen nicht bestätigt.", bad: "Der Termin ist nicht morgen bestätigt.", why: "Ohne Kontrast negiert morgen nicht den Terminbereich als Ganzes; vor morgen entsteht eine unmarkierte Teilnegation." },
          { ok: "Nicht morgen, sondern übermorgen kommt sie.", bad: "Nicht kommt morgen, sondern übermorgen sie.", why: "Bei Teilnegation steht nicht direkt vor dem kontrastierten Zeitpunkt." },
          { ok: "Sie arbeitet nicht sorgfältig, sondern hastig.", bad: "Sie arbeitet sorgfältig nicht, sondern hastig.", why: "Nicht negiert hier die Art und Weise und bildet den Kontrast zu hastig." },
          { ok: "Er besucht seine Eltern nicht oft.", bad: "Er besucht seine Eltern kein oft.", why: "Nicht negiert das Adverb oft; kein passt nicht zu einem Adverb." },
          { ok: "Nicht ein Vertrag, sondern zwei Verträge fehlen.", bad: "Kein ein Vertrag, sondern zwei Verträge fehlen.", why: "Mit nicht ein ... wird die Zahl kontrastiv negiert; kein ein ist keine korrekte Form." }
        ],
        tables: [
          {
            title: "Position von nicht bei Satznegation",
            headers: ["Bezugsbereich", "Position", "Beispiel"],
            rows: [
              ["Verbnahe Ergänzung", "nicht davor", "Er wartet nicht auf die Antwort."],
              ["Modalangabe", "nicht davor", "Sie arbeitet nicht sorgfältig."],
              ["Prädikativ", "nicht davor", "Der Betrag ist nicht angemessen."],
              ["Definite NP / Pronomen", "danach", "Den Vertrag unterschreibt er nicht."],
              ["Einzelzeit morgen", "danach", "Wir reisen morgen nicht."]
            ]
          },
          {
            title: "Sondernegation mit sondern und nicht vs. kein",
            headers: ["Funktion", "Form", "Beispiel"],
            rows: [
              ["Kontrastzeit", "nicht + Einheit + sondern", "Nicht heute, sondern morgen."],
              ["Kontrastobjekt", "nicht + NP + sondern", "Nicht den Entwurf, sondern die Fassung."],
              ["Kontrastzahl", "nicht ein + NP + sondern", "Nicht ein Termin, sondern drei Termine."],
              ["Unbestimmte NP", "kein", "Wir haben keine neuen Hinweise."],
              ["Verb / Adverb / Präposition", "nicht", "Er reagiert nicht; nicht oft; nicht auf Druck."]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc",
          topic: "Satznegation",
          level: "B2",
          prompt: "Kontext: Der Termin wird vollständig abgesagt, kein Teilkontrast. Welche Negation ist korrekt?",
          options: ["Wir treffen uns morgen nicht.", "Wir treffen nicht uns morgen.", "Wir morgen nicht uns treffen.", "Wir nicht morgen treffen uns."],
          correct: 0,
          rule: "Der einzelne Zeitpunkt morgen steht vor nicht, weil ohne sondern die Aussage als Ganzes negiert wird."
        },
        {
          type: "mc",
          topic: "Sondernegation",
          level: "B2",
          prompt: "Kontext: Nicht heute, sondern erst am Freitag findet die Prüfung statt. Welche Form passt?",
          options: ["Die Prüfung findet heute nicht, sondern am Freitag statt.", "Nicht heute, sondern am Freitag findet die Prüfung statt.", "Die Prüfung nicht findet heute, sondern am Freitag statt.", "Die nicht Prüfung findet heute, sondern am Freitag statt."],
          correct: 1,
          rule: "Im expliziten Kontrast steht nicht unmittelbar vor der ersetzten Zeitangabe heute."
        },
        {
          type: "mc",
          topic: "Art und Weise",
          level: "B2",
          prompt: "Kontext: Sie handelt hastig statt sorgfältig. Welche Satznegation bildet den klaren Kontrast?",
          options: ["Sie sorgfältig arbeitet nicht, sondern hastig.", "Sie arbeitet sorgfältig nicht, sondern hastig.", "Sie arbeitet nicht sorgfältig, sondern hastig.", "Nicht sie arbeitet sorgfältig, sondern hastig."],
          correct: 2,
          rule: "Nicht steht direkt vor der negierten Modalangabe sorgfältig; sondern führt die Ersatzqualität ein."
        },
        {
          type: "mc",
          topic: "nicht vs. kein",
          level: "B2",
          prompt: "Kontext: Die Antwort nennt ein fehlendes unbestimmtes Dokument. Welche Form ist richtig?",
          options: ["Auf dem Tisch liegt nicht Dokument.", "Auf dem Tisch liegt Dokument nicht.", "Auf dem Tisch liegt kein nicht Dokument.", "Auf dem Tisch liegt kein Dokument."],
          correct: 3,
          rule: "Kein negiert die unbestimmte Nominalphrase ein Dokument; das Adjektiv kein flektiert entsprechend."
        },
        {
          type: "mc",
          topic: "Frequenz",
          level: "B2",
          prompt: "Kontext: Er kommt zwar gelegentlich, aber mit geringer Frequenz. Welche Form trifft nicht oft?",
          options: ["Er kommt nicht oft zu spät.", "Er kommt oft nicht zu spät.", "Er nicht kommt oft zu spät.", "Er kommt kein oft zu spät."],
          correct: 0,
          rule: "Nicht oft bildet eine Scope-Gruppe und negiert die hohe oder regelmäßige Frequenz."
        },
        {
          type: "mc",
          topic: "kontrastive Zahl",
          level: "B2",
          prompt: "Kontext: Es fehlen genau zwei Termine; ein einzelner Termin wäre zu wenig. Welche Korrektur ist zulässig?",
          options: ["Kein ein Termin fehlt, sondern zwei.", "Nicht ein Termin fehlt, sondern zwei.", "Ein nicht Termin fehlt, sondern zwei.", "Nicht Termin ein fehlt, sondern zwei."],
          correct: 1,
          rule: "Nicht ein ..., sondern ... ist korrekt, wenn die Zahl ausdrücklich kontrastiert wird."
        },
        {
          type: "gap",
          topic: "Präpositionalergänzung",
          level: "B2",
          prompt: "Kontext: Sie verweigert die Unterstützung vollständig, ohne Ersatzkontrast: Sie wartet ___ auf Hilfe.",
          answer: "nicht",
          rule: "Bei Satznegation steht nicht direkt vor der Präpositionalergänzung auf Hilfe."
        },
        {
          type: "gap",
          topic: "Sondernegation",
          level: "B2",
          prompt: "Kontext: Nicht Lena, sondern Hasan übernimmt die Aufgabe: ___ Lena, sondern Hasan übernimmt die Aufgabe.",
          answer: "Nicht",
          rule: "Im sondern-Kontrast steht nicht direkt vor dem negierten Subjekt Lena."
        },
        {
          type: "gap",
          topic: "kein",
          level: "B2",
          prompt: "Kontext: Es gibt keinerlei aktuelle Belege: Das Protokoll enthält ___ aktuellen Beleg.",
          answer: "keinen",
          rule: "Kein negiert die unbestimmte Akkusativ-NP einen aktuellen Beleg und erhält die Endung -en."
        },
        {
          type: "words",
          topic: "Satznegation",
          level: "B2",
          prompt: "Kontext: Der Bericht wird morgen überhaupt nicht erscheinen; kein sondern-Kontrast. Ordne.",
          words: ["nicht.", "morgen", "Der", "erscheint", "Bericht"],
          answer: "Der Bericht erscheint morgen nicht.",
          rule: "Ohne Kontrast steht der Einzelzeitpunkt morgen vor nicht; die Aussage wird insgesamt negiert."
        },
        {
          type: "words",
          topic: "Sondernegation",
          level: "B2",
          prompt: "Kontext: Nicht die Anlage wird ersetzt, sondern die Hauptdatei. Ordne; Beginne mit: Nicht.",
          words: ["die", "wird", "Nicht", "sondern", "Anlage,", "ersetzt.", "die", "Hauptdatei"],
          answer: "Nicht die Anlage, sondern die Hauptdatei wird ersetzt.",
          rule: "Nicht steht in der Teilnegation direkt vor dem kontrastierten Objekt die Anlage."
        },
        {
          type: "words",
          topic: "Modalangabe",
          level: "B2",
          prompt: "Kontext: Die Prüfung ist nicht streng, sondern angemessen ausgefallen. Fokus: [streng]. Ordne.",
          words: ["angemessen", "ist", "streng,", "Die", "sondern", "nicht", "ausgefallen.", "Prüfung"],
          answer: "Die Prüfung ist nicht streng, sondern angemessen ausgefallen.",
          rule: "Nicht fokussiert das vorangestellte Prädikativ streng; der Ersatz angemessen folgt mit sondern."
        },
        {
          type: "words",
          topic: "Satznegation nach Pronomen",
          level: "B2",
          prompt: "Kontext: Ihn ruft man überhaupt nicht an, ohne Teilkontrast. Ordne; Fokus: gesamte Handlung.",
          words: ["rufen.", "wir", "Heute", "nicht", "ihn", "können"],
          answer: "Heute können wir ihn nicht rufen.",
          rule: "Heute besetzt das Vorfeld; das Pronomen ihn steht vor nicht, das den gesamten Prädikatsbereich negiert."
        }
      ]
    },
    "b2c1-m01-c07": {
      status: "ready",
      subtitle: "Fokuspartikeln direkt an den markierten Satzteil binden",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Fokuspartikeln stehen unmittelbar vor dem Satzglied, Wort oder Bedeutungsbereich, den sie hervorheben: auch, nur, sogar, erst, schon, lediglich, ausschließlich, allein, besonders, vor allem, zumindest, wenigstens und nicht einmal. Der Fokus ergibt sich aus Betonung und Kontext; die Partikel darf nicht pauschal nach dem Verb 'irgendwo' eingefügt werden. Eine bekannte Besonderheit von auch ist die postverbale Distanzstellung nach einem fokussierten Vorfeld: Anna kommt auch. Diese Stellung darf nicht auf nur, sogar oder erst übertragen werden. Steht bei ihnen die Partikel hinter dem finiten Verb, wird typischerweise das Verb oder der Prädikatsbereich statt des Vorfeldsatzglieds fokussiert. Erst markiert einen frühen Punkt oder eine Menge unter Erwartung, schon einen überraschend frühen Punkt, nur Beschränkung, sogar eine unerwartete Steigerung und nicht einmal ein besonders niedriges Mindestniveau, das bereits ausgeschlossen wird.",
        merksatz: "Fokuspartikel direkt vor den fokussierten Ausdruck; auch darf im markierten Sonderfall als Distanzstellung folgen: Anna kommt auch.",
        probe: "Formuliere den Gegensatz explizit: Was soll eingeschlossen, ausgeschlossen, spät, früh oder überraschend sein? Bleibt dieser Kontrast bei Verschiebung der Partikel gleich, ist die Stellung eventuell möglich; ändert er sich, ist sie falsch.",
        signalWords: ["auch", "nur", "sogar", "erst", "schon", "Fokus", "Distanzstellung", "nicht einmal"],
        typicalTrap: "Aus Anna kommt auch folgt nicht analog Anna kommt nur, wenn Anna allein gemeint ist. Nur Anna kommt ist die Zusatzfokus-Stellung; Anna kommt nur kann den Prädikatsbereich einschränken. Sogar und erst dürfen nicht vorschnell analog zu auch verschoben werden.",
        examples: [
          { ok: "Nur Anna hat den Vertrag geprüft.", bad: "Anna hat nur den Vertrag geprüft, wenn Anna fokussiert ist.", why: "Mit Fokus auf Anna muss nur direkt vor Anna stehen." },
          { ok: "Anna kommt auch.", bad: "Anna nur kommt.", why: "Auch erlaubt hier Distanzstellung, während die Stellung mit nur falsch modelliert ist." },
          { ok: "Der Termin ist erst am Freitag möglich.", bad: "Der Termin erst ist am Freitag möglich.", why: "Erst steht direkt vor der fokussierten Zeitangabe am Freitag." },
          { ok: "Sogar Lea hat die Frist unterschrieben.", bad: "Lea hat sogar die Frist unterschrieben, wenn Lea fokussiert ist.", why: "Für den Fokus auf Lea muss sogar direkt vor Lea stehen." },
          { ok: "Er ruft nicht einmal seine Kollegin an.", bad: "Er nicht einmal ruft seine Kollegin an.", why: "Nicht einmal steht unmittelbar vor dem fokussierten Objekt seine Kollegin." }
        ],
        tables: [
          {
            title: "Bedeutungsdifferenzierende Fokuspartikeln",
            headers: ["Partikel", "Bedeutung", "Beispiel mit klarem Fokus"],
            rows: [
              ["auch", "Zusatz zu einer Menge", "Auch Ben stimmt zu; Ben stimmt auch."],
              ["nur / lediglich", "Einschränkung", "Nur Ben stimmt zu; Lediglich Ben stimmt zu."],
              ["sogar", "unerwartete Ausweitung", "Sogar Ben stimmt zu."],
              ["erst / schon", "später bzw. früher als erwartet", "erst am Freitag / schon heute"],
              ["zumindest / wenigstens", "untere Sicherheit", "Zumindest Ben ist informiert."],
              ["nicht einmal", "Minimum ist ausgeschlossen", "Er liest nicht einmal die Überschrift."]
            ]
          },
          {
            title: "Stellungsmatrix mit betontem Satzglied",
            headers: ["Gewünschter Fokus", "Regelstellung", "Besonderheit / Gegenkontrast"],
            rows: [
              ["Vorfeld-Anna", "Auch Anna kommt.", "Anna kommt auch ist Distanzstellung von auch."],
              ["Vorfeld-Anna", "Nur Anna kommt.", "Anna kommt nur fokussiert nicht sicher Anna."],
              ["Objekt Vertrag", "Er prüft nur den Vertrag.", "Partikel direkt vor dem Objekt."],
              ["Zeit Freitag", "Er kommt erst am Freitag.", "Er kommt am Freitag erst ist hier unklar/falsch."],
              ["Verb lesen", "Er liest nicht einmal.", "Andere Lesart als nicht einmal den Bericht lesen."]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc",
          topic: "auch im Vorfeld",
          level: "C1",
          prompt: "Kontext: Ben und Anna kommen, Ben ist schon bekannt; Fokus: [Anna]. Welche Zusatzform ist zulässig?",
          options: ["Anna kommt auch.", "Anna auch kommt.", "Kommt Anna auch nur.", "Auch kommt Anna erst."],
          correct: 0,
          rule: "Bei Fokus auf dem Vorfeldsubjekt Anna ist die Distanzstellung mit auch am Ende zulässig."
        },
        {
          type: "mc",
          topic: "nur",
          level: "C1",
          prompt: "Kontext: Keine andere Person hat die Akte geöffnet; Fokus: [Nora]. Welche Beschränkung ist eindeutig?",
          options: ["Nora hat nur die Akte geöffnet.", "Nur Nora hat die Akte geöffnet.", "Nora nur hat die Akte geöffnet.", "Nora hat die Akte nur geöffnet."],
          correct: 1,
          rule: "Für den Fokus auf Nora steht nur direkt vor dem Subjekt Nora, nicht in Distanz."
        },
        {
          type: "mc",
          topic: "sogar",
          level: "C1",
          prompt: "Kontext: Überraschenderweise liest sogar die skeptische Kollegin den Vorschlag; Fokus: [die skeptische Kollegin]. Welche Form passt?",
          options: ["Die skeptische Kollegin liest sogar den Vorschlag.", "Die skeptische Kollegin liest den Vorschlag sogar.", "Sogar die skeptische Kollegin liest den Vorschlag.", "Die skeptische sogar Kollegin liest den Vorschlag."],
          correct: 2,
          rule: "Sogar steht direkt vor dem unerwartet einbezogenen Subjekt; postverbale Verschiebung ändert den Fokus."
        },
        {
          type: "mc",
          topic: "erst vs. schon",
          level: "C1",
          prompt: "Kontext: Wir erwarteten den Versand erst nächsten Montag, er erfolgt jedoch überraschend früh heute; Fokus: [heute]. Welche Bedeutung passt?",
          options: ["Der Brief geht erst heute hinaus.", "Der Brief geht heute erst hinaus, weil nur heute erwartet wird.", "Der Brief erst geht heute hinaus.", "Der Brief geht schon heute hinaus."],
          correct: 3,
          rule: "Schon heute markiert einen früher als erwarteten Zeitpunkt; erst würde einen späteren oder späten Punkt ausdrücken."
        },
        {
          type: "mc",
          topic: "nicht einmal",
          level: "C1",
          prompt: "Kontext: Selbst das niedrigste Minimum, die Überschrift, wurde nicht gelesen; Fokus: [die Überschrift]. Welche Form passt?",
          options: ["Er hat nicht einmal die Überschrift gelesen.", "Er hat die Überschrift nicht einmal gelesen.", "Er nicht einmal hat die Überschrift gelesen.", "Nicht einmal hat er nur die Überschrift gelesen."],
          correct: 0,
          rule: "Nicht einmal steht unmittelbar vor dem Minimum die Überschrift."
        },
        {
          type: "mc",
          topic: "zumindest vs. ausschließlich",
          level: "C1",
          prompt: "Kontext: Sicher ist nur die Teilnahme von Ben, andere Rollen bleiben offen; Fokus: [Ben]. Welche Partikel bezeichnet die untere Sicherheit?",
          options: ["Ausschließlich Ben ist informiert; alles andere bleibt offen.", "Zumindest Ben ist informiert; bei anderen ist es unklar.", "Vor allem ausschließlich Ben ist informiert.", "Ben ist ausschließlich informiert, damit alle sicher sind."],
          correct: 1,
          rule: "Zumindest markiert eine gesicherte Untergrenze, während ausschließlich eine harte Einschränkung ausdrückt."
        },
        {
          type: "gap",
          topic: "ausschließlich",
          level: "C1",
          prompt: "Kontext: Keine Anlage außer dem Vertrag darf verschickt werden; Fokus: [den Vertrag]. Er versendet ___ den Vertrag.",
          answer: "ausschließlich",
          rule: "Ausschließlich steht direkt vor dem einzigen zugelassenen Objekt den Vertrag."
        },
        {
          type: "gap",
          topic: "erst",
          level: "C1",
          prompt: "Kontext: Der Termin liegt später als erhofft, nämlich am Freitag; Fokus: [am Freitag]. Die Antwort kommt ___ am Freitag.",
          answer: "erst",
          rule: "Erst vor am Freitag markiert den späten Zeitpunkt relativ zur Erwartung."
        },
        {
          type: "gap",
          topic: "auch Distanzstellung",
          level: "C1",
          prompt: "Kontext: Marta ist bereits dabei, Timo kommt zusätzlich; Fokus: [Timo]. Timo kommt ___ .",
          answer: "auch",
          rule: "Auch darf den fokussierten Vorfeldausdruck Timo durch Distanzstellung nach dem finiten Verb erfassen."
        },
        {
          type: "words",
          topic: "vor allem",
          level: "C1",
          prompt: "Kontext: Die Qualität zählt stärker als der Preis; Fokus: [die Qualität]. Ordne.",
          words: ["Qualität.", "vor", "Wir", "die", "prüfen", "allem"],
          answer: "Wir prüfen vor allem die Qualität.",
          rule: "Vor allem steht direkt vor dem hervorgehobenen Objekt die Qualität."
        },
        {
          type: "words",
          topic: "wenigstens",
          level: "C1",
          prompt: "Kontext: Genauer Betrag unbekannt, aber 20 Euro sind sicher; Fokus: [20 Euro]. Ordne; Beginne mit: Diesen Monat.",
          words: ["Euro.", "wenigstens", "Diesen", "wir", "20", "sparen", "Monat"],
          answer: "Diesen Monat sparen wir wenigstens 20 Euro.",
          rule: "Wenigstens steht direkt vor der als Minimum fokussierten Menge 20 Euro."
        },
        {
          type: "words",
          topic: "nur im Mittelfeld",
          level: "C1",
          prompt: "Kontext: Das Team prüft ausschließlich die Zahlen, keine Kommentare; Fokus: [die Zahlen]. Ordne.",
          words: ["Zahlen.", "Team", "Heute", "nur", "prüft", "die", "das"],
          answer: "Heute prüft das Team nur die Zahlen.",
          rule: "Nur steht direkt vor dem eingeschränkten Objekt die Zahlen."
        },
        {
          type: "words",
          topic: "auch und Ersatz",
          level: "C1",
          prompt: "Kontext: Neben den Kolleginnen wird zusätzlich der externe Experte eingeladen; Fokus: [den externen Experten]. Ordne.",
          words: ["den", "ein.", "wir", "Morgen", "Experten", "laden", "auch", "externen"],
          answer: "Morgen laden wir auch den externen Experten ein.",
          rule: "Auch steht direkt vor dem zusätzlich einbezogenen Objekt den externen Experten."
        }
      ]
    },
    "b2c1-m01-c08": {
      status: "ready",
      subtitle: "Bekanntes links verankern und neue Information ans Satzende steuern",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Informationsverteilung folgt oft dem Prinzip Thema–Rhema: bereits bekannte oder anknüpfende Information steht links im Vorfeld oder frühen Mittelfeld, neue und entscheidende Information wird zum Satzende hin aufgebaut. Das Vorfeld kann neutral das Subjekt, als Anschluss ein Temporaladverb oder zur gezielten Markierung ein Akkusativ- oder Dativobjekt enthalten. Beim markierten Vorfeld wird ein Kontrast hörbar; die Grundinformation bleibt dieselbe, die Perspektive ändert sich. Dadurch entsteht eine Spannungskurve, die auf die wichtigste Information am Ende zuläuft. Auch die Abfolge definiter und indefiniter Nominalphrasen trägt dazu bei: Pronomen sowie definite, bekannte Referenten stehen eher links, indefinite neue Objekte weiter rechts. Ein Dativ dem Kunden kann daher als bekanntes Thema vor ein neues ein Angebot treten; ist hingegen das Angebot schon bekannt und der Kunde neu, passt das Angebot einem Kunden.",
        merksatz: "Bekanntes Thema früh und anknüpfend, wichtiges Rhema spät: Die Satzmitte baut Spannung zum Ende auf.",
        probe: "Frage nach dem vorherigen Satz: Was kennt die Hörerin schon? Dieser Referent wird zum Thema. Welche Information ist die eigentliche Neuigkeit? Diese wird möglichst nah an das Satzende gerückt.",
        signalWords: ["Thema", "Rhema", "Vorfeld", "Anknüpfung", "Kontrast", "definit", "indefinit", "Spannungskurve"],
        typicalTrap: "Eine theoretisch mögliche Umstellung ist nicht automatisch informationsstrukturell neutral. Den Vertrag schickte ich dem Kunden ist markiert kontrastiv, während Ich schickte dem Kunden den Vertrag bei bekanntem Kunden und neuem Vertrag neutral nach vorn auf den Vertrag zuläuft.",
        examples: [
          { ok: "Wir erklärten dem Kunden schließlich ein neues Modell.", bad: "Wir erklärten ein neues Modell schließlich dem Kunden, wenn der Kunde bekannt ist.", why: "Der bekannte Kunde steht links; das neue Modell liefert am Ende das Rhema." },
          { ok: "Am Freitag erhält das Team die neuen Schlüssel.", bad: "Das Team erhält die neuen Schlüssel am Freitag, wenn der Freitag anknüpft.", why: "Die anknüpfende Zeitangabe im Vorfeld führt den neuen Satz vom Kontext weiter." },
          { ok: "Den Betrag müssen wir noch einmal prüfen.", bad: "Wir müssen den Betrag noch einmal prüfen, wenn der Betrag kontrastiert.", why: "Der Betrag im Vorfeld markiert den gezielten Kontrast, zum Beispiel gegen die Frist." },
          { ok: "Die Nachricht gab ich ihm sofort.", bad: "Die Nachricht ich gab ihm sofort.", why: "Das markierte Objekt besetzt das einzige Vorfeld; das finite gab folgt auf Position 2." },
          { ok: "Sie zeigte das bekannte Angebot einem neuen Kunden.", bad: "Sie zeigte einem neuen Kunden das bekannte Angebot, wenn nur der Kunde neu ist.", why: "Das bekannte Angebot rückt nach links, der neue Kunde trägt am Ende die Kerninformation." }
        ],
        tables: [
          {
            title: "Thema–Rhema-Grundprinzip",
            headers: ["Bereich", "Informationsstatus", "Typische Position"],
            rows: [
              ["Vorfeld / frühes Mittelfeld", "Anknüpfend, bekannt, pronomenhaft", "einleitend links"],
              ["Mittelfeld", "Rahmenangaben und Übergang", "ordnet die Situation"],
              ["spätes Mittelfeld / Satzende", "neu, wichtig, überraschend", "Rhema am rechten Rand"],
              ["definite NP / Pronomen", "bereits identifiziert", "eher links"],
              ["indefinite neue NP", "noch nicht identifiziert", "eher rechts"]
            ]
          },
          {
            title: "Anknüpfung und Kontrast im Vorfeld",
            headers: ["Vorfeld", "Wirkung", "Beispiel"],
            rows: [
              ["Subjekt", "neutraler Standard", "Die Leitung prüft den Entwurf."],
              ["Temporaladverb", "ordnet an bekannte Zeit an", "Am Montag kommt die Lieferung."],
              ["Akkusativobjekt", "markiert Gegenstück oder Korrektur", "Den Betrag müssen wir prüfen."],
              ["Dativobjekt", "hebt bekannten oder kontrastierten Adressaten hervor", "Dem Kunden erklären wir die Änderung."],
              ["Pronomen", "bezugsklar und unmarkiert", "Dann zeigt sie es dem Team."]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc",
          topic: "bekanntes Dativobjekt",
          level: "C1",
          prompt: "Kontext: A: Der Kunde ist bekannt. Was bieten wir ihm an? → B: Welche Wortfolge stellt die neue Leistung ans Ende?",
          options: ["Wir bieten dem Kunden ein neues Paket an.", "Wir bieten ein neues Paket dem Kunden an.", "Dem Kunden ein neues Paket wir bieten an.", "Wir dem Kunden bieten ein neues Paket an."],
          correct: 0,
          rule: "Der definite bekannte Kunde steht vor dem indefiniten neuen Paket, das als Rhema ans Ende rückt."
        },
        {
          type: "mc",
          topic: "kontrastives Vorfeld",
          level: "C1",
          prompt: "Kontext: A: Die Klausel wurde geprüft? → B: Nur der Betrag, nicht die Klausel, muss geprüft werden. Fokus: [den Betrag]. Welche Stellung markiert den Kontrast?",
          options: ["Wir müssen den Betrag noch prüfen.", "Den Betrag müssen wir noch prüfen.", "Wir den Betrag müssen noch prüfen.", "Müssen den Betrag wir noch prüfen."],
          correct: 1,
          rule: "Das kontrastierte Akkusativobjekt den Betrag besetzt markiert das Vorfeld."
        },
        {
          type: "mc",
          topic: "Zeitanknüpfung",
          level: "C1",
          prompt: "Kontext: A: Gestern war der Test erfolglos. → B: Welche Fassung knüpft mit heute neu an und führt die Nachricht zum Ende?",
          options: ["Das Team erhält heute die geprüfte Freigabe.", "Das Team die geprüfte Freigabe erhält heute.", "Heute erhält das Team die geprüfte Freigabe.", "Heute das Team erhält die geprüfte Freigabe."],
          correct: 2,
          rule: "Heute besetzt als anknüpfendes Temporaladverb das Vorfeld; die Freigabe ist die neue Endinformation."
        },
        {
          type: "mc",
          topic: "bekanntes Angebot",
          level: "C1",
          prompt: "Kontext: A: Das Angebot kennen wir schon. Wer erhält es? → B: Welche Reihenfolge macht den neuen Kunden zum Rhema?",
          options: ["Wir zeigen einem neuen Kunden das Angebot.", "Wir zeigen das neue Angebot einem Kunden.", "Wir einem Kunden zeigen das Angebot.", "Wir zeigen das Angebot einem neuen Kunden."],
          correct: 3,
          rule: "Das bereits bekannte Angebot steht links; der neue Kunde trägt als ein Kunde die Rhema-Information am Ende."
        },
        {
          type: "mc",
          topic: "Pronomenreihenfolge",
          level: "C1",
          prompt: "Kontext: A: Wo ist die Datei? → B: Die Datei wurde schon erwähnt; die Übergabe an dich ist Thema. Welche Folge ist anknüpfend klar?",
          options: ["Dann schicke ich sie dir sofort.", "Dann schicke ich dir sie sofort.", "Dann ich schicke sie dir sofort.", "Dann schicke sie ich dir sofort."],
          correct: 0,
          rule: "Die pronominalen bekannten Referenten sie dir stehen unmarkiert im frühen Mittelfeld, bevor die neue Modalangabe sofort folgt."
        },
        {
          type: "mc",
          topic: "neutraler vs. markierter Standard",
          level: "C1",
          prompt: "Kontext: A: Was geschieht nach der Vorlage? → B: Ohne besonderen Kontrast soll der Vorgang neutral beginnen. Welche Lösung ist neutral?",
          options: ["Den Entwurf wird die Leitung heute prüfen.", "Die Leitung prüft den Entwurf heute.", "Heute den Entwurf prüft die Leitung.", "Den Entwurf heute prüft die Leitung."],
          correct: 1,
          rule: "Das Subjekt im Vorfeld eröffnet neutral; den Entwurf voranzustellen wäre markiert kontrastiv."
        },
        {
          type: "gap",
          topic: "Thema-Rhema",
          level: "C1",
          prompt: "Kontext: Der Kunde ist bekannt; neu ist eine konkrete Lösung. Wir erklären dem Kunden eine neue ___ .",
          answer: "Lösung",
          rule: "Die indefinite neue Lösung bildet nach dem bekannten Kunden das Rhema am Satzende."
        },
        {
          type: "gap",
          topic: "temporale Anknüpfung",
          level: "C1",
          prompt: "Kontext: Vorher wurde über gestern gesprochen, nun geht es um den nächsten Tag. ___ trifft das Team die endgültige Entscheidung.",
          answer: "Morgen",
          rule: "Morgen knüpft als einzelnes Vorfeldglied an den bisherigen Zeitrahmen an."
        },
        {
          type: "gap",
          topic: "markiertes Dativobjekt",
          level: "C1",
          prompt: "Kontext: Nicht dem Vorstand, sondern dem Team erklären wir die Änderung. ___ Team erklären wir die Änderung.",
          answer: "Dem",
          rule: "Dem Team besetzt als kontrastierter Dativ das Vorfeld und steht vor dem finiten Verb erklären."
        },
        {
          type: "words",
          topic: "bekannte und neue Objekte",
          level: "C1",
          prompt: "Kontext: A: Die Kundin ist bekannt. Welche Ware bekommt sie? → B: Ordne die neue Ware ans Ende.",
          words: ["neuen", "Wir", "Katalog.", "der", "einen", "schicken", "Kundin"],
          answer: "Wir schicken der Kundin einen neuen Katalog.",
          rule: "Die definite bekannte Kundin steht links; der indefinite neue Katalog trägt das Rhema."
        },
        {
          type: "words",
          topic: "kontrastives Akkusativobjekt",
          level: "C1",
          prompt: "Kontext: A: Prüfen wir die Anlage? → B: Nein, nur den Vertrag. Fokus: [den Vertrag]. Ordne; Beginne mit: Den.",
          words: ["noch.", "wir", "Den", "prüfen", "heute", "Vertrag"],
          answer: "Den Vertrag prüfen wir heute noch.",
          rule: "Das kontrastierte Objekt den Vertrag bildet das Vorfeld und lenkt die Rhemastruktur."
        },
        {
          type: "words",
          topic: "anknüpfende Zeit",
          level: "C1",
          prompt: "Kontext: A: Dienstag blieben wir ohne Ergebnis. → B: Am Mittwoch kam die entscheidende Nachricht. Ordne; Beginne mit: Am Mittwoch.",
          words: ["Antwort.", "wir", "Am", "endgültige", "Mittwoch", "die", "erhielten"],
          answer: "Am Mittwoch erhielten wir die endgültige Antwort.",
          rule: "Am Mittwoch knüpft temporal an; die endgültige Antwort wird als neue Information ans Ende gestellt."
        },
        {
          type: "words",
          topic: "bekanntes Dokument und neuer Empfänger",
          level: "C1",
          prompt: "Kontext: A: Das Dokument kennen wir. → B: Wer bekommt es? Ordne, so dass der neue Empfänger das Rhema bildet.",
          words: ["neuen", "das", "Dann", "Kollegen.", "wir", "einem", "schicken", "Dokument"],
          answer: "Dann schicken wir das Dokument einem neuen Kollegen.",
          rule: "Dann knüpft an, das definite Dokument steht links und der indefinite neue Empfänger bildet das Rhema."
        }
      ]
    }
  },
  partnerseiten: {
    "b2c1-m01": {
      title: "Wortpositionen – Gemeinsam eine Rede halten",
      prompt: "Plant zu zweit eine überzeugende kurze Rede zum Thema „Mehr Grünflächen in der Stadt“. Wechselt euch nach jedem Abschnitt ab: Eine Person spricht, die andere prüft Vorfeld, finite Verbposition, die Nähe von Ergänzungen zum rechten Verbteil und die Informationsspannung. Für Solo-Selbsttraining sprecht ihr jeden Abschnitt zweimal ein: zuerst natürlich, danach mit bewusst markierter Wortstellung. Nehmt abschließend Audio oder eine Stichwortspur auf und korrigiert je Abschnitt genau eine strategische Position.",
      prompts: [
        "Eröffnung mit gezieltem Vorfeld: Wählt eine Zeitangabe, ein kontrastiertes Objekt oder einen markierten Dativ, um die Rede an eure Hörer anzuknüpfen.",
        "Hauptargument mit klaren TeKaMoLo- und Objektpositionen: Baut eine Situation auf, setzt freie Angaben vor verbnahe Ergänzungen und führt die Kernneuigkeit ans Satzende.",
        "Kontrast mit nicht/sondern und Fokuspartikel: Korrigiert eine Behauptung ausdrücklich mit nicht ... sondern ... und hebt anschließend mit nur, sogar, erst oder auch den beabsichtigten Fokus hervor.",
        "Schlusspunkt mit Thema–Rhema-Steigerung: Wiederholt bekanntes Wissen links, führt die noch fehlende Konsequenz rechts auf und endet mit einer pointierten Handlungsaufforderung."
      ],
      redemittel: [
        "Zunächst möchte ich auf eine Frage eingehen, die uns alle betrifft.",
        "Angesichts der aktuellen Situation müssen wir heute neu entscheiden.",
        "Gerade dieser Vorschlag verdient eine sorgfältige Prüfung.",
        "Nicht die Kosten allein, sondern der langfristige Nutzen ist entscheidend.",
        "Vor allem die Menschen in den dicht bebauten Vierteln profitieren.",
        "Der Rat hat zunächst nicht abgelehnt, sondern weitere Optionen gefordert.",
        "Gerade erst am Ende zeigt sich, welche Lösung wirklich tragfähig ist.",
        "Auch die kleinere Maßnahme kann einen spürbaren Beitrag leisten.",
        "Was wir bisher besprochen haben, führt uns zu einer klaren Forderung.",
        "Deshalb bitte ich Sie heute um eine Entscheidung, die morgen wirksam wird."
      ]
    }
  }
});

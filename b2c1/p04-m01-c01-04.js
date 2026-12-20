(window.B2C1_PACKS = window.B2C1_PACKS || []).push({
  id: "p04",
  chapters: {
    "b2c1-m01-c01": {
      status: "ready",
      subtitle: "Position 2, Satzklammer und besetztes Vorfeld sicher steuern",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Im deutschen Aussagesatz steht das finite Verb in der linken Satzklammer auf Position 2. Das Vorfeld davor enthält genau ein Satzglied: Das kann ein einzelnes Wort, eine Wortgruppe oder sogar ein ganzer Nebensatz sein. Im Mittelfeld folgen unbetonte Pronomen, Objekte und Angaben; verbale Prädikatsteile wie Partizip II, Infinitiv oder Verbpartikel schließen die rechte Satzklammer. In W-Fragen besetzt das Fragewort Position 1, in Ja/Nein-Fragen steht das finite Verb dort und das Vorfeld bleibt leer. Bei Imperativen steht das finite Verb ebenfalls an Position 1. Satzglieder können zur Verständlichkeit ins Nachfeld ausklammert werden, besonders Vergleichs-, Ergänzungs- und dass-Sätze.",
        merksatz: "Ein Vorfeld-Satzglied, finite Verbposition fest: Aussagesatz = X + V2; Entscheidungsfrage und Imperativ = V1.",
        probe: "Umstellprobe: Setze ein anderes Satzglied ins Vorfeld. Bleibt das finite Verb unverändert an Position 2? Ist das Vorfeld mit einem Wort, einer Gruppe oder einem Nebensatz gefüllt, darf nichts Zweites ungegliedert davor stehen.",
        signalWords: ["Position 2", "Vorfeld", "linke Satzklammer", "rechte Satzklammer", "Nachfeld", "W-Frage", "Ja/Nein-Frage"],
        typicalTrap: "Englische und romanische Wortstellung wird häufig direkt übertragen: Nach einem vorangestellten Nebensatz oder einer langen Angabe entsteht versehentlich ein zweites Vorfeld. Im Aussagesatz bleibt das finite Verb trotzdem direkt nach dem ganzen ersten Satzglied.",
        examples: [
          { ok: "Nach der langen Sitzung schlug Mara eine klare Lösung vor.", bad: "Nach der langen Sitzung Mara schlug eine klare Lösung vor.", why: "Das Vorfeld ist besetzt, also folgt das finite Verb schlug auf Position 2; vor schließt die rechte Satzklammer." },
          { ok: "Werden wir den Entwurf heute noch freigeben?", bad: "Wir werden den Entwurf heute noch freigeben?", why: "Bei einer Ja/Nein-Frage steht das finite Verb werden an Position 1." },
          { ok: "Warum hat der Ausschuss so spät entschieden?", bad: "Warum der Ausschuss hat so spät entschieden?", why: "Das W-Wort besetzt das Vorfeld; hat folgt auf Position 2." },
          { ok: "Wenn der Zug verspätet ist, nehmen wir das nächste Taxi.", bad: "Wenn der Zug verspätet ist, wir nehmen das nächste Taxi.", why: "Der ganze wenn-Satz bildet im Vorfeld genau ein Satzglied; danach steht nehmen auf Position 2." },
          { ok: "Wir haben gestern beschlossen, dass das Budget erhöht wird.", bad: "Wir beschlossen haben gestern, dass das Budget erhöht wird.", why: "Der finite Teil haben steht im Aussagesatz auf Position 2; der dass-Satz wird sinnvoll ins Nachfeld ausgeklammert." }
        ],
        tables: [
          {
            title: "Satzklammern und Satztypen",
            headers: ["Satztyp", "Vorfeld", "Linke Klammer", "Mittelfeld", "Rechte Klammer", "Nachfeld"],
            rows: [
              ["Aussagesatz", "Heute", "beginnen", "wir mit dem Projekt", "—", "—"],
              ["Aussagesatz", "Wir", "haben", "den Auftrag gestern", "angenommen", "—"],
              ["W-Frage", "Wann", "wird", "das Team die Ergebnisse", "vorstellen", "—"],
              ["Ja/Nein-Frage", "—", "Könnt", "ihr morgen", "kommen", "—"],
              ["Imperativ", "—", "Prüft", "die Angaben zuerst", "—", "—"]
            ]
          },
          {
            title: "Vorfeldkapazität und Ausklammerung",
            headers: ["Prüfschritt", "Regel", "Beispiel"],
            rows: [
              ["Vorfeld", "Genau ein Satzglied, beliebig lang", "Nach drei sehr langen Sitzungen ..."],
              ["Nebensatz", "Ein ganzer Nebensatz zählt als ein Satzglied", "Wenn du Zeit hast, rufen wir an."],
              ["Nachfeld", "Schwere oder eigenständige Einheiten können nach der Klammer stehen", "Wir vereinbaren, dass ..."]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc",
          prompt: "Welche Fassung hat die korrekte Verbposition 2?",
          options: ["Am Montag beginnt das neue Seminar.", "Am Montag das neue Seminar beginnt.", "Beginnt am Montag das neue Seminar.", "Am Montag beginnt neu das Seminar."],
          correct: 0,
          rule: "Im Aussagesatz steht das finite Verb auf Position 2 direkt hinter dem einzigen Vorfeldsatzglied.",
          topic: "Verbposition 2",
          level: "B2"
        },
        {
          type: "mc",
          prompt: "Welche Entscheidungssfrage ist korrekt?",
          options: ["Der Bericht enthält alle Zahlen?", "Enthält der Bericht alle Zahlen?", "Enthält alle Zahlen der Bericht?", "Alle Zahlen der Bericht enthält?"],
          correct: 1,
          rule: "In der Ja/Nein-Frage steht das finite Verb an Position 1; das Vorfeld bleibt leer.",
          topic: "Entscheidungsfrage",
          level: "B2"
        },
        {
          type: "mc",
          prompt: "Welche Wortfolge erfüllt die Vorfeldprobe nach einem Nebensatz?",
          options: ["Wenn es regnet wir bleiben zu Hause.", "Wenn es regnet, bleiben zu Hause wir.", "Wenn es regnet, bleiben wir zu Hause.", "Wenn es regnet, wir bleiben zu Hause."],
          correct: 2,
          rule: "Der vollständige wenn-Satz ist ein einziges Vorfeldglied; danach folgt das finite Verb auf Position 2.",
          topic: "Vorfeld mit Nebensatz",
          level: "C1"
        },
        {
          type: "mc",
          prompt: "Welche W-Frage ist korrekt?",
          options: ["Mit wem Sie haben gestern gesprochen?", "Mit wem haben gestern Sie gesprochen?", "Mit wem haben gesprochen Sie gestern?", "Mit wem haben Sie gestern gesprochen?"],
          correct: 3,
          rule: "Das mehrwortige W-Satzglied besetzt das Vorfeld; haben steht unmittelbar danach auf Position 2.",
          topic: "W-Frage",
          level: "B2"
        },
        {
          type: "mc",
          prompt: "Welche Fassung behandelt die Adverbialgruppe als ein einziges Vorfeldglied?",
          options: ["Nach einer sehr langen Pause fuhr der Sprecher fort.", "Nach einer sehr langen Pause der Sprecher fuhr fort.", "Nach einer sehr langen fuhr Pause der Sprecher fort.", "Der Sprecher nach einer sehr langen Pause fuhr fort."],
          correct: 0,
          rule: "Eine mehrwortige Angabe mit Präposition und Ergänzungen bleibt zusammen und bildet im Vorfeld ein Satzglied.",
          topic: "Vorfeldkapazität",
          level: "B2/C1"
        },
        {
          type: "mc",
          prompt: "Welche Ausklammerung ist stilistisch klar?",
          options: ["Wir haben, dass die Frist gilt, gestern bestätigt.", "Wir haben gestern bestätigt, dass die Frist gilt.", "Dass die Frist gilt, haben bestätigt wir gestern.", "Wir bestätigt haben gestern, dass die Frist gilt."],
          correct: 1,
          rule: "Der dass-Ergänzungssatz steht im Nachfeld nach der rechten Satzklammer bestätigt; finite haben bleibt auf Position 2.",
          topic: "Nachfeld",
          level: "C1"
        },
        {
          type: "gap",
          prompt: "Setze das finite Verb auf Position 2 ein: „Morgen ___ wir den Vertrag gemeinsam unterzeichnen.“ [werden]",
          answer: "werden",
          rule: "Im Aussagesatz besetzt Morgen das Vorfeld; das finite Verb werden folgt auf Position 2.",
          topic: "Position 2",
          level: "B2"
        },
        {
          type: "gap",
          prompt: "Ergänze in der W-Frage: „Wann ___ die Kommission den Vorschlag prüfen?“ [soll]",
          answer: "soll",
          rule: "Nach dem W-Glied Wann steht das finite Modalverb soll auf Position 2.",
          topic: "W-Frage",
          level: "B2"
        },
        {
          type: "gap",
          prompt: "Ergänze den Verbteil in der linken Satzklammer: „Die Ergebnisse ___ wir gestern veröffentlicht.“ [haben]",
          answer: "haben",
          rule: "Das Vorfeld ist Die Ergebnisse; das finite Hilfsverb haben steht auf Position 2.",
          topic: "Perfektklammer",
          level: "B2"
        },
        {
          type: "words",
          prompt: "Ordne die Wörter zum Aussagesatz; die Angabe „Nach dem Workshop“ muss im Vorfeld stehen.",
          words: ["die", "aus.", "Teamleitung", "wertet", "Nach", "dem", "Workshop", "Daten", "genau", "die"],
          answer: "Nach dem Workshop wertet die Teamleitung die Daten genau aus.",
          rule: "Nach dem Workshop ist ein Vorfeldsatzglied; wertet steht auf Position 2, aus schließt die rechte Klammer und das Satzzeichen gehört zum letzten Token.",
          topic: "Vorfeld und Trennverb",
          level: "B2/C1"
        },
        {
          type: "words",
          prompt: "Bilde die Ja/Nein-Frage; das finite Verb soll Position 1 besetzen.",
          words: ["ihr", "heute", "noch", "Könnt", "abgeben?", "die", "Unterlagen"],
          answer: "Könnt ihr die Unterlagen heute noch abgeben?",
          rule: "In der Ja/Nein-Frage steht Könnt an Position 1; abgeben bildet die rechte Satzklammer.",
          topic: "Entscheidungsfrage",
          level: "B2"
        },
        {
          type: "words",
          prompt: "Ordne den Satz; der vollständige wenn-Satz ist als einziges Vorfeldglied vorgegeben.",
          words: ["wir", "Wenn", "der", "Plan", "greift,", "prüfen", "die", "Kosten", "morgen."],
          answer: "Wenn der Plan greift, prüfen wir die Kosten morgen.",
          rule: "Der wenn-Satz einschließlich Komma bildet das Vorfeld; prüfen steht direkt danach auf Position 2.",
          topic: "Nebensatz im Vorfeld",
          level: "C1"
        },
        {
          type: "words",
          prompt: "Bilde eine W-Frage mit „Welche Unterlagen“ als festem Vorfeld.",
          words: ["haben", "eingereicht?", "Sie", "Unterlagen", "Welche", "bereits"],
          answer: "Welche Unterlagen haben Sie bereits eingereicht?",
          rule: "Das gesamte W-Satzglied steht im Vorfeld; haben nimmt Position 2 und eingereicht die rechte Klammer.",
          topic: "W-Frage",
          level: "B2"
        }
      ]
    },
    "b2c1-m01-c02": {
      status: "ready",
      subtitle: "Haupt- und Nebensatzklammern nach Konnektoren unterscheiden",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Satzverbindungen folgen drei klaren Mustern. Koordinierende Konjunktionen wie und, aber, oder, denn und sondern stehen an Position 0 vor dem eigenständigen Satz; dessen finites Verb bleibt auf Position 2. Konjunktionaladverbien wie deshalb, trotzdem, außerdem, sonst, folglich und demzufolge können Position 1 und damit das Vorfeld besetzen: Dann steht das finite Verb direkt danach. Subjunktionen wie weil, obwohl, während, sodass, damit, falls, bevor und nachdem leiten einen Nebensatz ein und schicken das finite Verb an das Ende. Bei einer Doppelverbform steht im abhängigen Satz das finite Verb vor dem infiniten Infinitiv, also: dass er kommen will; in der Ersatzinfinitivkonstruktion: dass er hat kommen müssen. Jedoch, allerdings und doch haben je nach Funktion mehr Satzpositionen; sie sind deshalb nicht mit einem starren Position-1-Schema zu behandeln.",
        merksatz: "ADUSO = Position 0 + V2; Konjunktionaladverb im Vorfeld = V2; Subjunktion = Nebensatzende.",
        probe: "Setze ein eindeutiges Paar ein: Deshalb wurde trainiert, aber weil es nötig war, musste länger trainiert werden. Frage dann, ob ein neuer Hauptsatz beginnt oder ein Nebensatzglied angeschlossen wird.",
        signalWords: ["und", "aber", "denn", "sondern", "deshalb", "trotzdem", "weil", "obwohl", "damit", "sodass"],
        typicalTrap: "Zwei Verwechselungen sind typisch: nach deshalb wird wie nach einem Subjunktor das Verb ans Ende gestellt, oder nach denn wird das Verb trotz eines vorausgehenden Subjekts erst auf Position 3 gesetzt. Deshalb besetzt das Vorfeld, denn Position 0.",
        examples: [
          { ok: "Der Termin ist eng, denn das Team arbeitet noch an der Auswertung.", bad: "Der Termin ist eng, denn arbeitet das Team noch an der Auswertung.", why: "Denn steht an Position 0; danach beginnt ein regulärer Hauptsatz mit Verb an Position 2." },
          { ok: "Der Termin ist eng. Deshalb arbeitet das Team noch heute.", bad: "Der Termin ist eng. Deshalb das Team arbeitet noch heute.", why: "Deshalb besetzt Position 1 im Hauptsatz, daher folgt arbeitet auf Position 2." },
          { ok: "Wir starten später, weil der Datensatz noch geprüft wird.", bad: "Wir starten später, weil der Datensatz wird noch geprüft.", why: "Nach der Subjunktion weil steht der finite Verbteil wird am Nebensatzende." },
          { ok: "Obwohl das Budget knapp war, wurde die Studie erweitert.", bad: "Obwohl das Budget knapp war, die Studie wurde erweitert.", why: "Der obwohl-Satz füllt das Vorfeld des Hauptsatzes; wurde steht danach auf Position 2." },
          { ok: "Sie sagte, dass er früher hat kommen müssen.", bad: "Sie sagte, dass er hat müssen kommen früher.", why: "Beim Ersatzinfinitiv steht das finite haben vor der Doppelinfinitivreihe kommen müssen am Ende des Nebensatzes." }
        ],
        tables: [
          {
            title: "Drei Konnektorentypen",
            headers: ["Typ", "Beispiele", "Position", "Folge"],
            rows: [
              ["Koordinierende Konjunktion", "und, aber, oder, denn, sondern", "Position 0", "neuer Hauptsatz mit Verb auf Position 2"],
              ["Konjunktionaladverb", "deshalb, trotzdem, außerdem, sonst, folglich, demzufolge", "meist Position 1", "finites Verb direkt danach"],
              ["Subjunktion", "weil, obwohl, während, sodass, damit, falls, bevor, nachdem", "Nebensatzeinleiter", "finites Verb am Ende"]
            ]
          },
          {
            title: "Verbketten am Nebensatzende",
            headers: ["Konstruktion", "Reihenfolge", "Beispiel"],
            rows: [
              ["Modalverb + Infinitiv", "Infinitiv vor finitem Modalverb", "... dass er heute kommen will"],
              ["Ersatzinfinitiv", "finites haben vor zwei Infinitiven", "... dass er hat kommen müssen"],
              ["Flexibler Fokus", "jedoch, allerdings, doch", "Stellung nach Funktion und Betonung prüfen"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc",
          prompt: "Welche Fortsetzung zeigt die Position-0-Regel nach „denn“?",
          options: ["..., denn der Saal ist bereits belegt.", "..., denn ist der Saal bereits belegt.", "..., denn bereits der Saal ist belegt.", "..., denn der Saal bereits belegt ist."],
          correct: 0,
          rule: "Denn ist eine ADUSO-Konjunktion auf Position 0; im folgenden Hauptsatz bleibt ist auf Position 2.",
          topic: "ADUSO Pos. 0",
          level: "B2"
        },
        {
          type: "mc",
          prompt: "Welche Hauptsatzfolge ist nach „deshalb“ korrekt?",
          options: ["Deshalb das Team verschiebt den Termin.", "Deshalb verschiebt das Team den Termin.", "Deshalb das Team den Termin verschiebt.", "Deshalb verschiebt den Termin das Team."],
          correct: 1,
          rule: "Deshalb besetzt Position 1; das finite Verb verschiebt muss unmittelbar auf Position 2 folgen.",
          topic: "Konjunktionaladverb",
          level: "B2"
        },
        {
          type: "mc",
          prompt: "Welche Nebensatzfassung ist nach „obwohl“ korrekt?",
          options: ["..., obwohl ist die Vorlage schon geprüft.", "..., obwohl die Vorlage ist schon geprüft.", "..., obwohl die Vorlage schon geprüft ist.", "..., obwohl schon die Vorlage geprüft ist."],
          correct: 2,
          rule: "Obwohl leitet einen Nebensatz ein: Das finite ist steht ganz am Ende.",
          topic: "Subjunktion",
          level: "B2"
        },
        {
          type: "mc",
          prompt: "Welcher Konnektor verlangt eindeutig das finite Verb am Satzende?",
          options: ["aber", "denn", "folglich", "weil"],
          correct: 3,
          rule: "Weil ist eine Subjunktion; aber und denn stehen auf Position 0, folglich ist ein Konjunktionaladverb.",
          topic: "Konnektorenvergleich",
          level: "B2"
        },
        {
          type: "mc",
          prompt: "Welche Doppelverb-Reihenfolge ist im Nebensatz korrekt?",
          options: ["dass sie kommen will", "dass sie will kommen", "dass will sie kommen", "dass sie kommen wollen will"],
          correct: 0,
          rule: "Im Nebensatz steht der Infinitiv vor dem finiten Modalverb: dass sie kommen will.",
          topic: "Verbendstellung",
          level: "C1"
        },
        {
          type: "mc",
          prompt: "Welche Folge stellt die Konsequenz mit einem Konjunktionaladverb her?",
          options: ["Die Frist endet heute, folglich die Unterlagen sind gültig.", "Die Frist endet heute, folglich sind die Unterlagen gültig.", "Die Frist endet heute, die Unterlagen folglich sind gültig.", "Die Frist endet heute, folglich sind gültig die Unterlagen."],
          correct: 1,
          rule: "Folglich besetzt Position 1, deshalb folgt das finite Verb sind auf Position 2.",
          topic: "Konjunktionaladverb",
          level: "B2"
        },
        {
          type: "gap",
          prompt: "Ergänze den eindeutigen Konnektor: „Die Batterie ist leer, ___ lädt sich das Gerät nicht auf.“ [deshalb / weil]",
          answer: "deshalb",
          rule: "Deshalb ist ein Konjunktionaladverb im Vorfeld des zweiten Hauptsatzes; danach folgt lädt auf Position 2.",
          topic: "deshalb",
          level: "B2"
        },
        {
          type: "gap",
          prompt: "Ergänze den ADUSO-Konnektor: „Wir buchen den Raum, ___ er ist erst ab morgen frei.“ [denn / dennoch]",
          answer: "denn",
          rule: "Denn steht auf Position 0 und leitet nach dem Komma einen neuen Hauptsatz mit Verbposition 2 ein.",
          topic: "denn",
          level: "B2"
        },
        {
          type: "gap",
          prompt: "Ergänze den Subjunktor: „Wir bleiben länger, ___ die Rechnung noch prüfen werden muss.“ [weil / deshalb]",
          answer: "weil",
          rule: "Weil leitet den Nebensatz ein und erzwingt die finite muss-Form am Satzende.",
          topic: "weil",
          level: "B2/C1"
        },
        {
          type: "words",
          prompt: "Bilde den Satz mit „trotzdem“ im Vorfeld.",
          words: ["den", "begann", "Termin", "Trotzdem", "das", "Team", "pünktlich."],
          answer: "Trotzdem begann das Team den Termin pünktlich.",
          rule: "Trotzdem besetzt Position 1, daher steht begann direkt danach auf Position 2.",
          topic: "Konjunktionaladverb",
          level: "B2"
        },
        {
          type: "words",
          prompt: "Bilde die Nebensatzfolge nach „dass“; das finite Modalverb soll ganz am Ende stehen.",
          words: ["er", "will,", "kommen", "dass", "morgen", "sicher"],
          answer: "dass er morgen sicher kommen will,",
          rule: "Nach dass steht die Verbkette am Ende; kommen geht dem finiten will voraus.",
          topic: "Doppelverb",
          level: "C1"
        },
        {
          type: "words",
          prompt: "Bilde den satzinitialen Hauptsatz mit „Aber“ an Position 0.",
          words: ["Aber", "fällt", "die", "Prüfung", "aus.", "Montag", "am"],
          answer: "Aber die Prüfung fällt am Montag aus.",
          rule: "Aber steht an Position 0; im angeschlossenen Hauptsatz nimmt das finite Verb fällt Position 2 ein.",
          topic: "ADUSO Pos. 0",
          level: "B2"
        },
        {
          type: "words",
          prompt: "Ordne den Satz; der obwohl-Satz steht im Vorfeld und der Hauptsatz beginnt mit dem finiten Verb.",
          words: ["Obwohl", "der", "Plan", "war,", "riskant", "stieg", "das", "Team", "ein."],
          answer: "Obwohl der Plan riskant war, stieg das Team ein.",
          rule: "Der ganze obwohl-Satz besetzt das Vorfeld; stieg steht danach auf Position 2 und ein am Satzende.",
          topic: "Nebensatz im Vorfeld",
          level: "C1"
        }
      ]
    },
    "b2c1-m01-c03": {
      status: "ready",
      subtitle: "Nominale und pronominale Dativ- und Akkusativobjekte ordnen",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Bei zwei nominalen Objekten steht in der neutralen Mittelfeldabfolge gewöhnlich das Dativobjekt vor dem Akkusativobjekt. Personal- und unpersönliche Pronomen treten enger an das finite Verb und in der Regel vor nominale Gruppen: Bei Pronomen + Nomen sowie Nomen + Pronomen steht das Pronomen daher zuerst. Sind Dativ und Akkusativ beide pronominal, wechselt die Reihenfolge: Akkusativ vor Dativ. Präpositionalobjekte stehen meist nach den Kasusobjekten; eine gemeinsame Valenzgruppe kann jedoch mit dem Schwerpunkt oder dem Informationswert weiter hinten erscheinen. Kontrast oder starker Fokus erlaubt abweichende Stellungen, ohne die Kasusmarkierung selbst zu verändern.",
        merksatz: "Nomen vor Nomen: Dativ vor Akkusativ. Sonst Pronomen zuerst – außer bei zwei Pronomen: Akkusativ vor Dativ.",
        probe: "Ersetze beide Objekte nacheinander durch Pronomen. Wird aus „dem Kunden den Vertrag“ die Folge „ihn ihm“ für Akkusativ plus Dativ, ist die Pronomenprobe bestanden. Prüfe Präpositionalobjekte zusätzlich nach ihrer Präposition.",
        signalWords: ["wem?", "wen oder was?", "Nominalobjekt", "Pronomen", "Akkusativ vor Dativ", "Präpositionalobjekt", "Kontrast"],
        typicalTrap: "Sprecher vieler Ausgangssprachen bewahren die Reihenfolge Dativ vor Akkusativ auch bei zwei Pronomen. Im Deutschen ist „ihn ihm“, nicht „ihm ihn“, die unmarkierte Folge. Auch Präpositionalobjekte dürfen nicht mit freien Angaben verwechselt werden.",
        examples: [
          { ok: "Die Leiterin erklärt dem neuen Kollegen die Aufgabe.", bad: "Die Leiterin erklärt die Aufgabe dem neuen Kollegen.", why: "Bei zwei nominalen Objekten steht in neutraler Folge der Dativ vor dem Akkusativ." },
          { ok: "Die Leiterin erklärt ihm die Aufgabe.", bad: "Die Leiterin erklärt die Aufgabe ihm.", why: "Ein Pronomen steht vor dem nominalen Akkusativobjekt." },
          { ok: "Die Leiterin erklärt sie dem neuen Kollegen.", bad: "Die Leiterin erklärt dem neuen Kollegen sie.", why: "Ist nur das Akkusativobjekt pronominal, steht sie vor dem nominalen Dativ dem neuen Kollegen." },
          { ok: "Die Leiterin erklärt sie ihm.", bad: "Die Leiterin erklärt ihm sie.", why: "Bei zwei Pronomen steht der Akkusativ sie vor dem Dativ ihm." },
          { ok: "Wir haben den Bericht mit der Leitung besprochen.", bad: "Wir haben mit der Leitung besprochen den Bericht.", why: "Das nominale Akkusativobjekt steht vor dem Präpositionalobjekt in neutraler Abfolge." }
        ],
        tables: [
          {
            title: "Vier-Fälle-Matrix der Objektstellung",
            headers: ["Objekte", "Normalfolge", "Beispiel"],
            rows: [
              ["Nomen Dativ + Nomen Akkusativ", "Dativ vor Akkusativ", "dem Kollegen den Bericht"],
              ["Pronomen + Nomen", "Pronomen vor Nomen", "ihm den Bericht"],
              ["Nomen + Pronomen", "Pronomen vor Nomen", "ihn dem Kollegen"],
              ["Pronomen Dativ + Pronomen Akkusativ", "Akkusativ vor Dativ", "ihn ihm"]
            ]
          },
          {
            title: "Objekte und Betonung",
            headers: ["Position", "Typ", "Hinweis"],
            rows: [
              ["vor Angaben", "Akkusativ-, Dativ- und Präpositionalobjekt", "valenzgebunden"],
              ["hinter Kasusobjekten", "Präpositionalobjekt", "neutrale Tendenz"],
              ["abweichende Folge", "kontrastiertes Objekt", "nur bei klarem Informationsziel"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc",
          prompt: "Welche neutrale Folge ist bei zwei nominalen Objekten korrekt?",
          options: ["Die Chefin gibt der Praktikantin den Schlüssel.", "Die Chefin gibt den Schlüssel der Praktikantin.", "Die Chefin der Praktikantin gibt den Schlüssel.", "Die Chefin gibt den Schlüssel an der Praktikantin."],
          correct: 0,
          rule: "Bei Nomen + Nomen steht das Dativobjekt der Praktikantin vor dem Akkusativobjekt den Schlüssel.",
          topic: "Nomen + Nomen",
          level: "B2"
        },
        {
          type: "mc",
          prompt: "Welche Folge gilt für ein Dativpronomen und ein nominales Akkusativobjekt?",
          options: ["Ich schicke den Bericht ihm.", "Ich schicke ihm den Bericht.", "Ich schicke ihn dem Bericht.", "Ich schicke dem Bericht ihn."],
          correct: 1,
          rule: "Pronomen vor Nomen: Das Dativpronomen ihm steht vor dem nominalen Akkusativobjekt.",
          topic: "Pronomen + Nomen",
          level: "B2"
        },
        {
          type: "mc",
          prompt: "Welche Folge gilt, wenn nur das Akkusativobjekt ein Pronomen ist?",
          options: ["Wir zeigen dem Gast ihn.", "Wir zeigen ihn er dem Gast.", "Wir zeigen ihn dem Gast.", "Wir zeigen dem ihn Gast."],
          correct: 2,
          rule: "Das Akkusativpronomen ihn steht vor dem nominalen Dativobjekt dem Gast.",
          topic: "Nomen + Pronomen",
          level: "B2"
        },
        {
          type: "mc",
          prompt: "Welche Folge ist bei zwei Pronomen unmarkiert?",
          options: ["Er gibt ihm ihn.", "Er gibt ihn er.", "Er ihm ihn gibt.", "Er gibt ihn ihm."],
          correct: 3,
          rule: "Bei zwei Pronomen steht Akkusativ vor Dativ: ihn ihm.",
          topic: "Pronomen + Pronomen",
          level: "B2"
        },
        {
          type: "mc",
          prompt: "Wo steht das Präpositionalobjekt in neutraler Abfolge?",
          options: ["Sie informiert das Team vor dem Termin über die Risiken.", "Sie informiert über die Risiken das Team vor dem Termin.", "Sie informiert über die Risiken vor dem Termin das Team.", "Sie informiert vor dem Termin über das Team die Risiken."],
          correct: 0,
          rule: "Das Kasusobjekt das Team steht vor dem Präpositionalobjekt über die Risiken; die Zeitangabe ordnet sich danach.",
          topic: "Präpositionalobjekt",
          level: "C1"
        },
        {
          type: "mc",
          prompt: "Welche Pronominalisierung ist korrekt?",
          options: ["Sie hat ihr die Mappe gegeben.", "Sie hat gegeben sie ihr.", "Sie hat ihr sie gegeben.", "Sie hat sie ihr gegeben."],
          correct: 3,
          rule: "Sind Akkusativ und Dativ beide Pronomen, lautet die Folge Akkusativ vor Dativ: sie ihr.",
          topic: "Akkusativ vor Dativ",
          level: "B2"
        },
        {
          type: "gap",
          prompt: "Ordne zwei Nomina: „Der Anwalt erklärt ___.“ [dem Mandanten den Antrag; zwei Ergänzungen, mit Leerzeichen getrennt]",
          answer: "dem Mandanten den Antrag",
          altAnswers: ["dem Mandanten den Antrag."],
          rule: "Bei Nomen + Nomen steht der Dativ vor dem Akkusativ.",
          topic: "Nomen + Nomen",
          level: "B2"
        },
        {
          type: "gap",
          prompt: "Setze beide Pronomen in neutraler Folge ein: „Ich leihe ___.“ [ihm / es; Akkusativ vor Dativ; zwei Wörter, mit Leerzeichen getrennt]",
          answer: "es ihm",
          rule: "Bei zwei Pronomen folgt der Akkusativ es vor dem Dativ ihm.",
          topic: "Pronomen + Pronomen",
          level: "B2"
        },
        {
          type: "gap",
          prompt: "Ergänze Pronomen plus Nomen: „Wir senden ___ den korrigierten Entwurf.“ [ihm / ihn]",
          answer: "ihm",
          rule: "Beim Dativpronomen ihm und nominalem Akkusativ steht das Pronomen vor dem Nomen.",
          topic: "Pronomen + Nomen",
          level: "B2"
        },
        {
          type: "words",
          prompt: "Bilde die neutrale Folge für Nomen + Nomen.",
          words: ["den", "gibt", "Schlüssel.", "Die", "Assistentin", "dem", "Gast"],
          answer: "Die Assistentin gibt dem Gast den Schlüssel.",
          rule: "Bei zwei nominalen Objekten steht der Dativ dem Gast vor dem Akkusativ den Schlüssel.",
          topic: "Nomen + Nomen",
          level: "B2"
        },
        {
          type: "words",
          prompt: "Bilde die Folge für zwei Pronomen; der Akkusativ muss vor dem Dativ stehen.",
          words: ["ihm.", "Wir", "geben", "sie"],
          answer: "Wir geben sie ihm.",
          rule: "Bei Pronomen + Pronomen steht das Akkusativpronomen sie vor dem Dativpronomen ihm.",
          topic: "Akkusativ vor Dativ",
          level: "B2"
        },
        {
          type: "words",
          prompt: "Ordne das Akkusativpronomen vor das nominale Dativobjekt.",
          words: ["dem", "zeigen", "Wir", "Direktor.", "ihn"],
          answer: "Wir zeigen ihn dem Direktor.",
          rule: "Nomen + Pronomen wird in der unmarkierten Folge zum Pronomen ihn vor dem nominalen Dativ dem Direktor.",
          topic: "Nomen + Pronomen",
          level: "B2"
        },
        {
          type: "words",
          prompt: "Bilde die neutrale Objektfolge mit Präpositionalobjekt.",
          words: ["mit", "Wir", "den", "Bericht", "Leitung.", "der", "besprechen"],
          answer: "Wir besprechen den Bericht mit der Leitung.",
          rule: "Das Akkusativobjekt steht vor dem Präpositionalobjekt mit der Leitung.",
          topic: "Präpositionalobjekt",
          level: "C1"
        }
      ]
    },
    "b2c1-m01-c04": {
      status: "ready",
      subtitle: "TeKaMoLo als neutrale Folie und freie Angaben bewusst verschieben",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Für die unmarkierte Normalstellung im Mittelfeld gilt als robuste Orientierung TeKaMoLo: Temporal (wann?), Kausal (warum?), Modal (wie?) und Lokal (wo?). Pronomen stehen typischerweise ganz früh; ihnen können Dativobjekt und unbestimmtes Akkusativobjekt folgen, bevor die Angaben geordnet werden. Ein bestimmtes Akkusativobjekt steht häufiger vor den freien Angaben, ein unbestimmtes kann sich später näher am Verb halten. Dieser Mechanismus ist eine Tendenz für neutralen Fokus, keine starre Naturkonstante. Besonders wichtig ist die Trennung von Ergänzungen und Angaben: Nach Berlin fahren enthält eine verbgebundene Direktionalergänzung, die zur Valenz von fahren gehört; in Berlin warten enthält eine freie lokale Angabe. Für Emphase darf genau eine Angabe ins Vorfeld rücken; die übrigen Angaben behalten im Mittelfeld die TeKaMoLo-Ordnung.",
        merksatz: "Neutraler Fokus: Pronomen zuerst, dann Dativ und Akkusativ nach ihrer Bestimmtheit – freie Angaben als TeKaMoLo. Eine Angabe darf gezielt ins Vorfeld.",
        probe: "TeKaMoLo-Check: Markiere jede Angabe mit wann, warum, wie oder wo. Prüfe danach, ob eine weitere Einheit vom Verb fest verlangt wird. Bewege nur eine freie Angabe ins Vorfeld und kontrolliere Position 2 erneut.",
        signalWords: ["wann?", "warum?", "wie?", "wo?", "TeKaMoLo", "unmarkierte Normalstellung", "neutraler Fokus", "Vorfeldangabe", "Direktionalergänzung"],
        typicalTrap: "Eine starre Merkhilfe verleitet dazu, lokale oder temporale Verb-Ergänzungen wie freie Angaben zu behandeln. Ebenso falsch wäre eine zweite freie Angabe ungeordnet vor dem finiten Verb: Im Vorfeld bleibt nur ein Satzglied.",
        examples: [
          { ok: "Wir haben gestern wegen des Sturms vorsichtig im Labor gewartet.", bad: "Wir haben wegen des Sturms gestern vorsichtig im Labor gewartet.", why: "In unmarkierter Normalstellung gilt Temporal vor Kausal: gestern vor wegen des Sturms." },
          { ok: "Sie erläutert ihm heute wegen des Termindrucks den Plan ruhig im Seminarraum.", bad: "Sie erläutert ihm heute wegen des Termindrucks den Plan im Seminarraum ruhig.", why: "Die freie Modalangabe ruhig steht in neutralem TeKaMoLo vor der Lokalangabe im Seminarraum." },
          { ok: "Morgen fährt er wegen des Treffens mit dem Zug nach Berlin.", bad: "Morgen er fährt wegen des Treffens mit dem Zug nach Berlin.", why: "Morgen besetzt das Vorfeld; danach steht das finite Verb fährt auf Position 2." },
          { ok: "Ich erkläre ihm morgen wegen des Projekts deutlich eine Regel.", bad: "Ich erkläre morgen ihm wegen des Projekts deutlich eine Regel.", why: "Das Pronomen ihm steht vor den freien Angaben; die übrige TeKaMoLo-Folge bleibt unverändert." },
          { ok: "Wir haben gestern wegen des Berufsverkehrs langsam im Vorort gearbeitet.", bad: "Wir haben gestern wegen des Berufsverkehrs im Vorort langsam gearbeitet.", why: "Bei neutralem Fokus folgt die freie Modalangabe langsam vor der Lokalangabe im Vorort." }
        ],
        tables: [
          {
            title: "TeKaMoLo in unmarkierter Normalstellung",
            headers: ["Typ", "Frage", "Position im Mittelfeld", "Beispiel"],
            rows: [
              ["Temporal", "wann?", "vor Kausal", "gestern"],
              ["Kausal", "warum?", "vor Modal", "wegen des Sturms"],
              ["Modal", "wie?", "vor Lokal", "vorsichtig"],
              ["Lokal", "wo?", "am Ende der freien Angaben", "im Labor"]
            ]
          },
          {
            title: "Objekte, Angaben und Ergänzungen",
            headers: ["Einheit", "Neutrale Tendenz", "Beispiel"],
            rows: [
              ["Pronomen", "sehr früh", "Ich erkläre es ihm"],
              ["Dativobjekt", "vor unbestimmtem Akkusativ", "dem Gast einen Plan"],
              ["bestimmtes Akkusativobjekt", "eher vor freien Angaben", "den Vertrag"],
              ["verbgebundene Ergänzung", "nicht frei nach TeKaMoLo verschieben", "nach Berlin fahren"],
              ["freie Lokalangabe", "Lokalsegment", "in Berlin warten"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc",
          prompt: "Welche Reihenfolge ist in unmarkierter Normalstellung neutral?",
          options: ["Sie prüft heute wegen des Fehlers sorgfältig im Büro.", "Sie prüft wegen des Fehlers heute sorgfältig im Büro.", "Sie prüft heute sorgfältig wegen des Fehlers im Büro.", "Sie prüft im Büro heute wegen des Fehlers sorgfältig."],
          correct: 0,
          rule: "Für neutralen Fokus gilt TeKaMoLo: heute (Temporal), wegen des Fehlers (Kausal), sorgfältig (Modal), im Büro (Lokal).",
          topic: "TeKaMoLo Normalstellung",
          level: "B2"
        },
        {
          type: "mc",
          prompt: "Welche Fassung verschiebt genau eine Angabe ins Vorfeld?",
          options: ["Er morgen wegen des Staus fährt nach Berlin.", "Wegen des Staus fährt er morgen nach Berlin.", "Er fährt wegen des Staus morgen nach Berlin.", "Wegen des Staus morgen fährt er nach Berlin."],
          correct: 1,
          rule: "Wegen des Staus besetzt allein das Vorfeld; fährt steht auf Position 2, und morgen bleibt die temporale Mittelfeldangabe.",
          topic: "Vorfeldangabe",
          level: "B2"
        },
        {
          type: "mc",
          prompt: "Welche Einheit ist in „nach Berlin fahren“ verbgebunden?",
          options: ["fahren als Satzende", "nach als Artikel", "nach Berlin als Direktionalergänzung", "Berlin als freie Lokalergänzung"],
          correct: 2,
          rule: "Nach Berlin ist eine Direktionalergänzung des Bewegungsverbs fahren, keine freie Lokalbeschreibung.",
          topic: "Direktionalergänzung",
          level: "B2/C1"
        },
        {
          type: "mc",
          prompt: "Welche Aussage trennt freie Angabe und Ergänzung korrekt?",
          options: ["„In Berlin warten“ ist immer eine Richtungsergänzung.", "„Nach Berlin“ ist in „wir fahren“ eine freie Kausalangabe.", "„Im Büro warten“ ist eine Artangabe.", "„In Berlin warten“ enthält eine freie Ortsangabe; „nach Berlin fahren“ eine Direktionalergänzung."],
          correct: 3,
          rule: "In Berlin bei warten beantwortet wo? frei; nach Berlin wird von fahren als Zielpunkt valenzgebunden verlangt.",
          topic: "Angabe vs. Ergänzung",
          level: "C1"
        },
        {
          type: "mc",
          prompt: "Welche unmarkierte Folge setzt ein Dativpronomen angemessen früh?",
          options: ["Ich erkläre es ihm morgen ausführlich.", "Ich erkläre morgen ihm es ausführlich.", "Ich erkläre morgen ausführlich es ihm.", "Ich erkläre ausführlich morgen ihm es."],
          correct: 0,
          rule: "Akkusativ- und Dativpronomen stehen sehr früh; bei zwei Pronomen gilt es ihm, danach folgen die Angaben.",
          topic: "Pronomen vor Angaben",
          level: "B2"
        },
        {
          type: "mc",
          prompt: "Welche Normalfolge ist bei allen freien Angaben neutral?",
          options: ["Wir arbeiten aufmerksam am Freitag wegen des Drucks im Büro.", "Wir arbeiten am Freitag wegen des Drucks aufmerksam im Büro.", "Wir arbeiten wegen des Drucks am Freitag im Büro aufmerksam.", "Wir arbeiten im Büro am Freitag aufmerksam wegen des Drucks."],
          correct: 1,
          rule: "TeKaMoLo: am Freitag temporal, wegen des Drucks kausal, aufmerksam modal, im Büro lokal.",
          topic: "TeKaMoLo Normalstellung",
          level: "B2"
        },
        {
          type: "gap",
          prompt: "Ergänze die kausale Angabe an ihrer TeKaMoLo-Position: „Sie blieb gestern ___ ruhig im Hotel.“ [wegen des Regens]",
          answer: "wegen des Regens",
          altAnswers: ["Wegen des Regens"],
          rule: "Bei neutralem Fokus steht die Kausalangabe nach gestern und vor der Modalangabe ruhig.",
          topic: "Kausalposition",
          level: "B2"
        },
        {
          type: "gap",
          prompt: "Ergänze die verbgebundene Direktionalergänzung: „Am Nachmittag fahren wir mit dem Zug ___ .“ [nach Hamburg]",
          answer: "nach Hamburg",
          rule: "Nach Hamburg ist die vom Bewegungsverb fahren geforderte Direktionalergänzung und bleibt nahe am Verb.",
          topic: "Direktionalergänzung",
          level: "B2/C1"
        },
        {
          type: "gap",
          prompt: "Ergänze die freie Lokalform passend zu warten: „Wir warten heute wegen des Staus ___ .“ [im Bahnhof]",
          answer: "im Bahnhof",
          rule: "Bei intransitivem warten ist im Bahnhof eine freie Lokalantwort auf wo?, nicht eine Richtung.",
          topic: "freie Lokalangabe",
          level: "B2"
        },
        {
          type: "words",
          prompt: "Ordne in TeKaMoLo-Normalstellung mit neutralem Fokus.",
          words: ["im", "gestern", "Er", "Büro.", "sorgfältig", "wegen", "der", "Hitze", "arbeitete"],
          answer: "Er arbeitete gestern wegen der Hitze sorgfältig im Büro.",
          rule: "Die freie Folge ist temporal gestern, kausal wegen der Hitze, modal sorgfältig, lokal im Büro.",
          topic: "TeKaMoLo Normalstellung",
          level: "B2"
        },
        {
          type: "words",
          prompt: "Rücke die temporale Angabe „Morgen“ allein ins Vorfeld; die anderen Angaben bleiben in TeKaMoLo.",
          words: ["Morgen", "sie", "fährt", "wegen", "des", "Treffens", "ruhig", "Berlin.", "nach"],
          answer: "Morgen fährt sie wegen des Treffens ruhig nach Berlin.",
          rule: "Morgen ist die eine Vorfeldangabe; fährt steht an Position 2, nach Berlin ist die verbgebundene Direktionalergänzung.",
          topic: "Vorfeldangabe",
          level: "C1"
        },
        {
          type: "words",
          prompt: "Ordne die Pronomen vor die Angaben; mit neutralem Fokus.",
          words: ["Wir", "heute", "ihm", "zeigen", "es", "langsam", "im", "Meeting."],
          answer: "Wir zeigen es ihm heute langsam im Meeting.",
          rule: "Bei zwei Pronomen steht Akkusativ es vor Dativ ihm; danach folgen Temporal, Modal und Lokal.",
          topic: "Pronomen vor Angaben",
          level: "B2/C1"
        },
        {
          type: "words",
          prompt: "Unterscheide die freie Ortsangabe: „in Berlin“ muss am Lokalplatz in TeKaMoLo stehen.",
          words: ["Sie", "heute", "wegen", "des", "Termins", "wartet", "ruhig", "in", "Berlin."],
          answer: "Sie wartet heute wegen des Termins ruhig in Berlin.",
          rule: "Heute ist Temporal, wegen des Termins Kausal, ruhig Modal und die freie Lokalantwort in Berlin schließt TeKaMoLo ab.",
          topic: "freie Lokalangabe",
          level: "B2"
        }
      ]
    }
  }
});

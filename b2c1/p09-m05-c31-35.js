(window.B2C1_PACKS = window.B2C1_PACKS || []).push({
  id: "p09",
  chapters: {
    "b2c1-m05-c31": {
      status: "ready",
      subtitle: "Verben mit Nominativ, Akkusativ und Dativ",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Jeder Satz hat ein Subjekt im Nominativ, doch das Verb bestimmt, welchen Kasus seine weiteren Ergänzungen tragen. Ein monovalentes Verb steht nur mit Nominativ, viele transitive Verben regieren den Akkusativ, und einige zentrale Verben fordern ausschließlich den Dativ: helfen, danken, folgen, begegnen und gefallen. Bei Verben mit Akkusativ- und Dativergänzung steht die Person meist im Dativ, die Sache oder das betroffene Objekt im Akkusativ: Er gibt der Kollegin den Entwurf. Einige Bedeutungen unterscheiden sich je nach Konstruktion: beraten heißt mit Akkusativ jemanden unterstützen, jemanden beraten; in sich beraten über wird hingegen eine gemeinsame Absicht ausgedrückt.",
        merksatz: "Nominativ kennzeichnet das Subjekt; der Akkusativ ist nicht immer automatisch das Objekt, sondern wird vom Verb gefordert.",
        probe: "Markiere zuerst das finite Verb und seine Ergänzungen. Ersetze Personen- und Sachgruppen durch Pronomen: mich/mir und ihn/ihm zeigen den Kasus besonders deutlich. Prüfe dann, ob ein Dativverb, ein Akkusativverb oder eine dreistellige Verbkonstruktion vorliegt.",
        signalWords: ["helfen + Dativ", "danken + Dativ", "Person im Dativ", "Sache im Akkusativ", "fragen/sagen + unterschiedliche Valenz"],
        typicalTrap: "Häufig wird helfen nach englischem Muster mit Akkusativ gebildet. Richtig ist nur: Sie hilft mir, nicht Sie hilft mich. Bei geben steht die Person im Dativ und die Sache im Akkusativ; die Wortstellung ändert diese Rektion nicht.",
        examples: [
          { ok: "Die neue Leitung hilft dem gesamten Team.", bad: "Die neue Leitung hilft das gesamte Team.", why: "Das Verb helfen verlangt eine Dativergänzung." },
          { ok: "Wir beantworten die offene Frage sehr präzise.", bad: "Wir beantworten auf die offene Frage.", why: "Beantworten ist transitiv und regiert direkt den Akkusativ." },
          { ok: "Die Schülerin schenkt ihrer Freundin ein Wörterbuch.", bad: "Die Schülerin schenkt ihre Freundin ein Wörterbuch.", why: "Schenken trägt die Person im Dativ und das Ding im Akkusativ." },
          { ok: "Diese Lösung gefällt den erfahrenen Fachleuten.", bad: "Diese Lösung gefällt die erfahrenen Fachleute.", why: "Gefallen regiert den Dativ der bewertenden Person." },
          { ok: "Der Trainer folgt zunächst seinem ursprünglichen Plan.", bad: "Der Trainer folgt zunächst seinen ursprünglichen Plan.", why: "Folgen verlangt den Dativ für das Gefolgte." }
        ],
        tables: [
          {
            title: "Grundformen der Verbergänzungen",
            headers: ["Kasusrahmen", "Verbtyp", "Frageprobe", "Beispiel"],
            rows: [
              ["Nominativ", "Subjekt eines jeden Satzes", "Wer oder was?", "Die Entscheidung steht."],
              ["Akkusativ", "transitive Akkusativverben", "Wen oder was?", "Wir prüfen den Antrag."],
              ["Dativ", "Dativverben", "Wem?", "Sie hilft den Gästen."],
              ["Dativ + Akkusativ", "Transfer-, Mitteilungsverb", "Wem? Was?", "Er erklärt uns den Plan."],
              ["zwei Nominative", "Kopulaverb mit Prädikativ", "Was ist jemand?", "Sie ist Projektleiterin."]
            ]
          },
          {
            title: "Person und Sache unterscheiden",
            headers: ["Verb", "Person", "Sache", "Mustersatz"],
            rows: [
              ["geben", "Dativ", "Akkusativ", "Sie gibt mir das Protokoll."],
              ["zeigen", "Dativ", "Akkusativ", "Er zeigt uns den Garten."],
              ["erklären", "Dativ", "Akkusativ", "Wir erklären ihm den Ablauf."],
              ["fragen", "Akkusativ", "nach + Dativ/Akkusativ", "Ich frage den Kollegen nach dem Stand."],
              ["danken", "Dativ", "für + Akkusativ", "Ich danke ihr für die Auskunft."]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Dativverb helfen", level: "B2",
          prompt: "[Kasus des Zieles] Welche Fassung ist korrekt?",
          options: ["Die Mentorin hilft den neuen Kollege.", "Die Mentorin hilft die neuen Kollegin.", "Die Mentorin hilft der neuen Kollegin.", "Die Mentorin hilft den neuen Kollegin für."],
          correct: 2,
          rule: "Helfen regiert die Dativergänzung; bei Femininum Singular lautet sie der neuen Kollegin."
        },
        {
          type: "mc", topic: "Person und Sache", level: "B2/C1",
          prompt: "[Transferverb] Welche Ergänzungskette passt zu überreichen?",
          options: ["den Gast die Einladung", "dem Gast die Einladung", "der Gast den Einladung", "den Einladung dem Gast"],
          correct: 1,
          rule: "Die Person steht im Dativ, die überreichte Sache im Akkusativ."
        },
        {
          type: "mc", topic: "Akkusativverb", level: "B2",
          prompt: "[Direktes Objekt] Welche Form vervollständigt: Die Redaktion überprüft ___?",
          options: ["der Quellen", "den Quellen", "die Quellen", "dem Quellen"],
          correct: 2,
          rule: "Überprüfen verlangt den Akkusativ Plural: die Quellen."
        },
        {
          type: "mc", topic: "Dativverb begegnen", level: "B2",
          prompt: "[Personenkasus] Welche Aussage ist grammatisch korrekt?",
          options: ["Im Foyer begegnete sie einem früheren Dozenten.", "Im Foyer begegnete sie einen früheren Dozenten.", "Im Foyer begegnete sie ein früherer Dozent.", "Im Foyer begegneten sie einem früheren Dozenten."],
          correct: 0,
          rule: "Begegnen fordert den Dativ: einem früheren Dozenten."
        },
        {
          type: "mc", topic: "Kopulaverb Nominativ", level: "C1",
          prompt: "[Prädikativ] Welche Beendung gehört nach bleibt?",
          options: ["Das entscheidende Kriterium bleibt der fachliche Nutzen.", "Das entscheidende Kriterium bleibt den fachlichen Nutzen.", "Das entscheidende Kriterium bleibt dem fachlichen Nutzen.", "Das entscheidende Kriterium bleibt des fachlichen Nutzens."],
          correct: 0,
          rule: "Bleiben ist ein Kopulaverb; das Prädikativ steht hier im Nominativ."
        },
        {
          type: "mc", topic: "Dativverb folgen", level: "B2/C1",
          prompt: "[Abstraktes Bezugswort] Welche Fassung hat den geforderten Dativ?",
          options: ["Der Ausschuss folgt die neue Empfehlung.", "Der Ausschuss folgt der neuen Empfehlung.", "Der Ausschuss folgt den neuen Empfehlung.", "Der Ausschuss folgt die neuen Empfehlungen"],
          correct: 3,
          rule: "Folgen verlangt Dativ Plural: den neuen Empfehlungen."
        },
        {
          type: "gap", topic: "Ergänzung bei danken", level: "B2",
          prompt: "[Person; Dativ Singular Femininum] Wir danken ___ Referentin für die Präzision.",
          answer: "der",
          rule: "Danken regiert Dativ; die Referentin wird zu der Referentin."
        },
        {
          type: "gap", topic: "Akkusativpronomen", level: "B2/C1",
          prompt: "[Akkusativpronomen, zweite Person Plural] Der Vorsitzende begrüßte ___ ausdrücklich.",
          answer: "euch",
          rule: "Begrüßen regiert Akkusativ; das passende Pronomen ist euch."
        },
        {
          type: "gap", topic: "Dativpronomen", level: "B2",
          prompt: "[Dativpronomen, erste Person Singular] Diese Regel erscheint ___ inzwischen sinnvoll.",
          answer: "mir",
          rule: "Erscheinen regiert bei der bewertenden Person den Dativ mir."
        },
        {
          type: "words", topic: "helfen mit Dativ", level: "B2",
          prompt: "Ordne die Wörter. Beginne mit: „Am ersten Tag“.",
          words: ["dem", "hilft", "Kollegen.", "neuen", "Am", "Tag", "ersten", "Mara"],
          answer: "Am ersten Tag hilft Mara dem neuen Kollegen.",
          rule: "Helfen verlangt dem neuen Kollegen im Dativ."
        },
        {
          type: "words", topic: "geben mit zwei Objekten", level: "B2/C1",
          prompt: "Ordne die Wörter. Beginne mit: „Der Anwalt“.",
          words: ["Unterlagen.", "Anwalt", "der", "Mandantin", "gibt", "Der", "kompletten", "die"],
          answer: "Der Anwalt gibt der Mandantin die kompletten Unterlagen.",
          rule: "Die Person der Mandantin steht im Dativ, die Unterlagen im Akkusativ."
        },
        {
          type: "words", topic: "gefallen mit Dativ", level: "B2",
          prompt: "Ordne die Wörter. Beginne mit: „Den Gästen“.",
          words: ["Gestaltung.", "gefällt", "Den", "moderne", "die", "Gästen"],
          answer: "Den Gästen gefällt die moderne Gestaltung.",
          rule: "Den Gästen ist die Dativergänzung; die Gestaltung ist das Subjekt."
        },
        {
          type: "words", topic: "erklären mit Dativ und Akkusativ", level: "B2/C1",
          prompt: "Ordne die Wörter. Beginne mit: „Danach“.",
          words: ["das", "Danach", "erklärt", "Verfahren.", "Teilnehmenden", "den", "Leiter", "der", "neue"],
          answer: "Danach erklärt der Leiter den Teilnehmenden das neue Verfahren.",
          rule: "Erklären trägt Dativergänzung und Akkusativobjekt."
        }
      ]
    },
    "b2c1-m05-c32": {
      status: "ready",
      subtitle: "Verben mit Genitiv",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Einige Verben des gehobenen, juristischen oder literarischen Registers regieren eine Genitivergänzung. Häufige Beispiele sind bedürfen, gedenken, sich bedienen, sich enthalten, sich erfreuen, sich erbarmen, sich schämen und anklagen oder beschuldigen in fachsprachlich älteren Konstruktionen. Bei übertragenen und festen Wendungen ist die Wortverbindung als Einheit zu lernen: einer Sache überdrüssig werden ist zwar kein Verb mit Genitiv allein, enthält aber ebenfalls die feste Rektion. Ohne Artikel verlangen nicht alle Genitive ein sichtbares -s; dort zeigen die Konstruktion und die Bedeutungsangabe den Kasus. Im heutigen Standard treten bei einigen Verben Präpositionalergänzungen oder andere Fälle daneben auf.",
        merksatz: "Genitivverben gehören meist zu einem gehobenen Register; lerne Verb, Kasus und Bedeutung als feste Einheit.",
        probe: "Bestimme zunächst das Verb und prüfe danach, ob sein Register und seine Bedeutung tatsächlich eine Genitivergänzung erlauben. Bei einem Genitivartikel nach Nomen gilt: des/der, eines/einer; im Plural: der. Achte auf parallele lebende Konstruktionen mit von, wegen oder über, wenn sie weniger formal sind.",
        signalWords: ["bedürfen + Genitiv", "gedenken + Genitiv", "sich bedienen + Genitiv", "sich enthalten + Genitiv", "anklagen/beschuldigen"],
        typicalTrap: "Sich schämen fordert nicht automatisch den Genitiv: sich einer Sache schämen ist gehoben, sich wegen oder für etwas schämen ist ebenfalls möglich. Sich erinnern regiert dagegen heute meist an + Akkusativ, nicht ohne Weiteres den Genitiv.",
        examples: [
          { ok: "Das Vorhaben bedarf einer gründlichen Prüfung.", bad: "Das Vorhaben bedarf eine gründliche Prüfung.", why: "Bedürfen verlangt im gehobenen Gebrauch den Genitiv." },
          { ok: "Heute gedenken wir der verstorbenen Mitgründerin.", bad: "Heute gedenken wir die verstorbene Mitgründerin.", why: "Gedenken regiert den Genitiv der erinnerten Person." },
          { ok: "Der Redner bedient sich eines klaren Beispiels.", bad: "Der Redner bedient sich ein klares Beispiel.", why: "Sich bedienen verlangt einen Genitiv im Sinne von verwenden." },
          { ok: "Sie enthielt sich jeder persönlichen Wertung.", bad: "Sie enthielt sich jede persönliche Wertung.", why: "Sich enthalten regiert den Genitiv der ausgelassenen Sache." },
          { ok: "Der Rat beschuldigte ihn der Pflichtverletzung.", bad: "Der Rat beschuldigte ihm der Pflichtverletzung.", why: "Beschuldigen trägt Akkusativ der Person und Genitiv des Vorwurfs." }
        ],
        tables: [
          {
            title: "Häufige Genitivverben",
            headers: ["Verb", "Bedeutung", "Kasus", "Muster"],
            rows: [
              ["bedürfen", "benötigen", "Genitiv", "der Zustimmung bedürfen"],
              ["gedenken", "ehrend erinnern", "Genitiv", "der Opfer gedenken"],
              ["sich enthalten", "bewusst darauf verzichten", "Genitiv", "des Urteils sich enthalten"],
              ["sich bedienen", "etwas verwenden", "Genitiv", "eines Vergleichs sich bedienen"],
              ["sich erfreuen", "gehoben besitzen", "Genitiv", "guter Gesundheit sich erfreuen"]
            ]
          },
          {
            title: "Register und Ausweichkonstruktionen",
            headers: ["Genitivkonstruktion", "Stilebene", "heutige Alternative", "Bedeutungsunterschied"],
            rows: [
              ["eines Verstoßes beschuldigen", "juristisch/formal", "jemanden wegen eines Verstoßes beschuldigen", "Genitiv ist direkter"],
              ["sich einer Sache schämen", "gehoben", "sich für etwas schämen", "ähnliche Bedeutungsabsicht"],
              ["sich der Stimmen enthalten", "formal", "keine direkte neutrale Variante", "nicht teilnehmen"],
              ["jemanden des Betrugs verdächtigen", "formal/juristisch", "jemanden wegen Betrugs verdächtigen", "wegen ist häufiger"],
              ["einer Sache gedenken", "gehoben", "an etwas erinnern", "Gedenken wirkt feierlich"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "bedürfen", level: "C1",
          prompt: "[Genitivform Plural] Welche Ergänzung passt nach bedarf?",
          options: ["der zusätzlichen Nachweise", "den zusätzlichen Nachweisen", "die zusätzlichen Nachweise", "von die zusätzlichen Nachweise"],
          correct: 0,
          rule: "Bedürfen regiert Genitiv; der Plural lautet der zusätzlichen Nachweise."
        },
        {
          type: "mc", topic: "sich enthalten", level: "C1",
          prompt: "[Bewusster Verzicht] Welche Fassung ist formal korrekt?",
          options: ["Der Beirat enthielt sich von der Wertung.", "Der Beirat enthielt sich der abschließenden Wertung.", "Der Beirat enthielt sich die abschließende Wertung.", "Der Beirat enthielt sich an der abschließenden Wertung."],
          correct: 1,
          rule: "Sich enthalten regiert die Genitivergänzung der abschließenden Wertung."
        },
        {
          type: "mc", topic: "sich bedienen", level: "C1",
          prompt: "[Gehobener Gebrauch von verwenden] Welche Variante gehört zusammen?",
          options: ["Sie bediente sich an ein wirkungsvolles Stilmittel.", "Sie bediente sich von einem wirkungsvollen Stilmittel.", "Sie bediente sich eines wirkungsvollen Stilmittels.", "Sie bediente sich einem wirkungsvollen Stilmittel."],
          correct: 2,
          rule: "Sich bedienen im Sinn von verwenden fordert Genitiv: eines Stilmittels."
        },
        {
          type: "mc", topic: "gedenken", level: "C1",
          prompt: "[Feierliche Erinnerung] Welche Ergänzung ist korrekt?",
          options: ["Am Jahrestag gedenken wir die Verstorbenen.", "Am Jahrestag gedenken wir den Verstorbenen.", "Am Jahrestag gedenken wir von den Verstorbenen.", "Am Jahrestag gedenken wir der Verstorbenen."],
          correct: 3,
          rule: "Der Genitiv Plural mit bestimmtem Bezug lautet der Verstorbenen."
        },
        {
          type: "mc", topic: "beschuldigen zweifach", level: "C1",
          prompt: "[Person und Vorwurf] Welche Konstruktion entspricht der Genitivvalenz?",
          options: ["Der Bericht beschuldigt die Behörde wegen des Pflichtversäumnisses.", "Der Bericht beschuldigt der Behörde des Pflichtversäumnisses.", "Der Bericht beschuldigt die Behörde dem Pflichtversäumnis.", "Der Bericht beschuldigt die Behörde des Pflichtversäumnisses."],
          correct: 3,
          rule: "Beschuldigen hat die gehobene Struktur Akkusativperson + Genitivvorwurf."
        },
        {
          type: "mc", topic: "sich erfreuen", level: "C1",
          prompt: "[Gehobene Besitzbedeutung] Welche Form ist korrekt?",
          options: ["Der Ort erfreut sich einen großen Beliebtheit.", "Der Ort erfreut sich großer Beliebtheit.", "Der Ort erfreut sich große Beliebtheit.", "Der Ort erfreut sich an großer Beliebtheit."],
          correct: 1,
          rule: "Sich erfreuen regiert Genitiv; ohne Artikel steht großer Beliebtheit."
        },
        {
          type: "gap", topic: "Genitiv nach gedenken", level: "C1",
          prompt: "[bestimmter Genitiv Plural] Die Gemeinde gedenkt ___ Gefallenen.",
          answer: "der",
          rule: "Gedenken + Genitiv verlangt den Artikel der Gefallenen."
        },
        {
          type: "gap", topic: "sich schämen", level: "C1",
          prompt: "[gehobene Genitivkonstruktion; Neutrum] Er schämte sich ___ eigenen Versagens.",
          answer: "seines",
          rule: "In der gehobenen Variante steht sich schämen mit Genitiv: seines Versagens."
        },
        {
          type: "gap", topic: "verdächtigen", level: "C1",
          prompt: "[Vorwurf im Genitiv, Maskulinum] Die Ermittler verdächtigten ihn ___ Betrugs.",
          answer: "des",
          rule: "Die formale Genitivkonstruktion lautet jemanden des Betrugs verdächtigen."
        },
        {
          type: "words", topic: "bedürfen", level: "C1",
          prompt: "Ordne die Wörter. Beginne mit: „Die These“.",
          words: ["Belegs.", "Die", "eines", "These", "genaueren", "bedarf"],
          answer: "Die These bedarf eines genaueren Belegs.",
          rule: "Bedürfen regiert die Genitivergänzung eines genaueren Belegs."
        },
        {
          type: "words", topic: "sich enthalten", level: "C1",
          prompt: "Ordne die Wörter. Beginne mit: „Bei der Abstimmung“.",
          words: ["Stimme.", "enthalten", "sich", "der", "Bei", "der", "Abstimmung", "Mitglieder", "die"],
          answer: "Bei der Abstimmung enthalten sich die Mitglieder der Stimme.",
          rule: "Sich der Stimme enthalten ist die feste Genitivkonstruktion."
        },
        {
          type: "words", topic: "sich bedienen", level: "C1",
          prompt: "Ordne die Wörter. Beginne mit: „In ihrem Beitrag“.",
          words: ["eines", "Ansatzes.", "bedient", "sich", "In", "ihrem", "Beitrag", "sie", "bewährten"],
          answer: "In ihrem Beitrag bedient sie sich eines bewährten Ansatzes.",
          rule: "Eines bewährten Ansatzes ist die Genitivergänzung von sich bedienen."
        },
        {
          type: "words", topic: "anklagen", level: "C1",
          prompt: "Ordne die Wörter. Beginne mit: „Der Staatsanwalt“.",
          words: ["der", "klagt", "Der", "Frau", "Staatsanwalt", "Täuschung", "die", "vorsätzlichen", "an."],
          answer: "Der Staatsanwalt klagt die Frau der vorsätzlichen Täuschung an.",
          rule: "Anklagen verbindet die Person im Akkusativ mit dem Vorwurf im Genitiv."
        }
      ]
    },
    "b2c1-m05-c33": {
      status: "ready",
      subtitle: "Verben, Nomen und Adjektive mit Präpositionen",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Feste Präpositionen erweitern Verben, Nomen und Adjektive um eine Ergänzung: sich kümmern um, die Sorge um, verantwortlich für. Solche Wortverbindungen müssen als Einheiten gelernt werden, weil sich die Präposition nicht aus einer räumlichen Bedeutung ableiten lässt. Die Präposition steuert den Kasus der Ergänzung, und bei Verben kann der Kasus durch Bedeutungsgruppen unterstützt werden: über etwas sprechen steht mit Akkusativ, von einer Sache sprechen dagegen mit Dativ. Bei Nomen und Adjektiven bleiben Präposition und Kasus meist erhalten: das Interesse an der Sache, interessiert an der Sache. Nach Personen und Dingen werden unterschiedliche Einleitungsformen verwendet, daher ist zwischen Präpositionaladverb da(r)- + Präposition und Personalpronomenpräposition zu unterscheiden.",
        merksatz: "Lerne die Dreiergruppe Wort + Präposition + Kasus; die bloße Präposition genügt nie als Lernziel.",
        probe: "Ordne die Ergänzung zunächst dem Verb, Nomen oder Adjektiv zu und suche dann die feste Präposition. Bestimme ihren Kasus unabhängig von einer möglichen Ortsbedeutung. Bei Sätzen über Personen und Sachen prüfe außerdem, ob man dafür, damit oder wofür/worum bilden muss.",
        signalWords: ["warten auf + Akkusativ", "abhängen von + Dativ", "Interesse an + Dativ", "verantwortlich für + Akkusativ", "darauf/dafür statt Präposition + es"],
        typicalTrap: "Deutsche feste Präpositionen sind nicht wortwörtlich mit anderen Sprachen vergleichbar. Man freut sich auf eine Zukunft, aber über ein Ereignis oder Ergebnis; man ist an etwas interessiert, nicht für etwas interessiert.",
        examples: [
          { ok: "Die Gruppe diskutiert heute über den Vorschlag.", bad: "Die Gruppe diskutiert heute den Vorschlag ohne Präposition.", why: "Diskutieren über führt die Sache als Präpositionalergänzung mit Akkusativ ein." },
          { ok: "Wir sind von den Ergebnissen abhängig.", bad: "Wir sind von die Ergebnisse abhängig.", why: "Abhängig von regiert eine Dativergänzung." },
          { ok: "Sie hat großes Interesse an der Forschung.", bad: "Sie hat großes Interesse für die Forschung.", why: "Das Nomen Interesse verbindet sich fest mit an + Dativ." },
          { ok: "Die Leitung ist für den Ablauf verantwortlich.", bad: "Die Leitung ist an den Ablauf verantwortlich.", why: "Verantwortlich für verlangt die Akkusativergänzung." },
          { ok: "Darüber freut sich das ganze Team.", bad: "Über es freut sich das ganze Team.", why: "Bei einem neutralen Bezug lautet das Präpositionaladverb darüber." }
        ],
        tables: [
          {
            title: "Wortartfamilien mit fester Präposition",
            headers: ["Verb", "Nomen", "Adjektiv", "feste Gruppe"],
            rows: [
              ["sich interessieren für", "das Interesse an", "interessiert an", "Interesse: verschiedene Präpositionen"],
              ["sich freuen über/auf", "die Freude über/auf", "glücklich über", "zeitliche Perspektive beachten"],
              ["verantworten", "die Verantwortung für", "verantwortlich für", "für + Akkusativ"],
              ["abhängen von", "die Abhängigkeit von", "abhängig von", "von + Dativ"],
              ["sorgen für", "die Sorge um", "besorgt um", "Bedeutung differenziert"]
            ]
          },
          {
            title: "Präpositionalangabe und Pronomenbezug",
            headers: ["Bezugsart", "Form", "Frage", "Beispiel"],
            rows: [
              ["Person", "Präposition + Pronomen", "Auf wen?", "auf ihn warten"],
              ["Sache", "dar(r)- + Präposition", "Worauf?", "darauf warten"],
              ["Person", "Präposition + Dativ/Akkusativ", "Von wem?", "von ihr abhängen"],
              ["Sache", "da(r)- + Dativ/Akkusativ", "Wovon?", "davon abhängen"],
              ["Nominalisiert", "Adverb oder Nomenphrase", "Worum?", "um das Vorhaben sorgen"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "sich interessieren", level: "B2",
          prompt: "[Feste Ergänzung] Welche Form ist korrekt?",
          options: ["Lea interessiert sich für Architektur.", "Lea interessiert sich auf Architektur.", "Lea interessiert sich an Architektur.", "Lea interessiert sich bei Architektur."],
          correct: 0,
          rule: "Als Verbphrase lautet die Verbindung sich interessieren für + Akkusativ."
        },
        {
          type: "mc", topic: "Interesse als Nomen", level: "B2",
          prompt: "[Nominale Wortfamilie] Welche Präposition gehört zum Nomen?",
          options: ["Ihr Interesse für historische Quellen ist groß.", "Ihr Interesse an historischen Quellen ist groß.", "Ihr Interesse bei historischen Quellen ist groß.", "Ihr Interesse auf historischen Quellen ist groß."],
          correct: 1,
          rule: "Das Nomen Interesse steht in dieser Bedeutung mit an + Dativ."
        },
        {
          type: "mc", topic: "freuen zeitlich", level: "B2",
          prompt: "[Zukünftiges Ereignis] Welche Fassung passt?",
          options: ["Wir freuen uns über unseren künftigen Besuch.", "Wir freuen uns auf der künftigen Besuch.", "Wir freuen uns auf den künftigen Besuch.", "Wir freuen uns an dem künftigen Besuch."],
          correct: 2,
          rule: "Sich freuen auf + Akkusativ bezeichnet eine positive Erwartung."
        },
        {
          type: "mc", topic: "abhängig von", level: "B2",
          prompt: "[Dativ nach von] Welche Form vervollständigt abhängig ___?",
          options: ["von die genauen Daten", "von den genauen Daten", "für den genauen Daten", "mit die genauen Daten"],
          correct: 1,
          rule: "Abhängig von regiert den Dativ Plural den genauen Daten."
        },
        {
          type: "mc", topic: "Pronominaladverb", level: "B2",
          prompt: "[Sachenbezug] Welche Form ersetzt warten auf dieses Ergebnis?",
          options: ["darauf", "auf ihn", "dafür", "woran"],
          correct: 0,
          rule: "Der sachliche Bezug zu auf wird durch darauf wiedergegeben."
        },
        {
          type: "mc", topic: "verantwortlich", level: "B2",
          prompt: "[Feste Adjektivergänzung] Welche Ergänzung ist korrekt?",
          options: ["Sie ist verantwortlich an die Schlusskontrolle.", "Sie ist verantwortlich mit der Schlusskontrolle.", "Sie ist verantwortlich für dem Schlusskontrolle.", "Sie ist verantwortlich für die Schlusskontrolle."],
          correct: 3,
          rule: "Verantwortlich für regiert den Akkusativ die Schlusskontrolle."
        },
        {
          type: "gap", topic: "Verb warten", level: "B2",
          prompt: "[feste Präposition + Akkusativ] Die Bewerber warten ___ die Entscheidung.",
          answer: "auf",
          rule: "Warten auf regiert hier den Akkusativ die Entscheidung."
        },
        {
          type: "gap", topic: "Sorge als Nomen", level: "B2",
          prompt: "[Nomenphrase; Akkusativ] Die Sorge ___ die Zukunft belastet viele.",
          answer: "um",
          rule: "Die Sorge um + Akkusativ ist die feste Nominalverbindung."
        },
        {
          type: "gap", topic: "Adjektiv stolz", level: "B2",
          prompt: "[feste Ergänzung] Die Mannschaft ist stolz ___ ihren fairen Erfolg.",
          answer: "auf",
          rule: "Stolz auf verlangt die Präposition auf mit Akkusativ."
        },
        {
          type: "words", topic: "sich kümmern", level: "B2",
          prompt: "Ordne die Wörter. Beginne mit: „Seit Montag“.",
          words: ["neue", "Team", "kümmert", "das", "das", "sich", "Seit", "Montag", "um", "Projekt."],
          answer: "Seit Montag kümmert sich das Team um das neue Projekt.",
          rule: "Sich kümmern um regiert die Akkusativergänzung."
        },
        {
          type: "words", topic: "abhängen von", level: "B2",
          prompt: "Ordne die Wörter. Beginne mit: „Der Fortschritt“.",
          words: ["ab.", "Daten", "genauen", "Der", "hängt", "den", "von", "Fortschritt"],
          answer: "Der Fortschritt hängt von den genauen Daten ab.",
          rule: "Abhängen von verlangt den Dativ den genauen Daten."
        },
        {
          type: "words", topic: "Nomen Verantwortung", level: "B2",
          prompt: "Ordne die Wörter. Beginne mit: „Die Verantwortung für den Ablauf“.",
          words: ["Leitung.", "der", "für", "liegt", "bei", "Ablauf", "den", "Verantwortung", "Die"],
          answer: "Die Verantwortung für den Ablauf liegt bei der Leitung.",
          rule: "Die Verantwortung für + Akkusativ ist die feste Nominalkonstruktion."
        },
        {
          type: "words", topic: "Pronominaladverb", level: "B2",
          prompt: "Ordne die Wörter. Beginne mit: „Darüber“.",
          words: ["sehr", "diskutieren", "lange.", "Fachleute", "Darüber", "die"],
          answer: "Darüber diskutieren die Fachleute sehr lange.",
          rule: "Darüber ersetzt einen sachlichen Bezug mit der Präposition über."
        }
      ]
    },
    "b2c1-m05-c34": {
      status: "ready",
      subtitle: "Verben, Adjektive und Nomen mit festen Präpositionen mit Akkusativ",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Bestimmte Wortverbindungen regieren fest den Akkusativ. Besonders häufig sind sich freuen auf, warten auf, sich vorbereiten auf, denken an, sich erinnern an, sich interessieren für, sich einsetzen für, diskutieren über, sich wundern über, bitten um und achten auf. Auch Adjektive und Nomen setzen diese Rektion fort oder variieren sie innerhalb der Wortfamilie: dankbar für + Akkusativ, verantwortlich für + Akkusativ, die Bitte um + Akkusativ, das Interesse an + Dativ dagegen bildet eine wichtige Ausnahme zur Verbform sich interessieren für. Die Präposition an kann im festen Gebrauch Akkusativ oder Dativ verlangen; nur die erlernte Verbindung entscheidet.",
        merksatz: "Auf, für, über und um stehen in diesen festen Verbindungen mit Akkusativ: denken an + Akkusativ ebenfalls lernen.",
        probe: "Trenne den festen präpositionalen Kern vom Satzinhalt: auf wen/worauf, für wen/wofür, über wen/worüber. Kontrolliere bei an, ob denken an oder Interesse an gemeint ist, denn die Wortfamilie ändert die Rektion. Ersetze Sachen durch Pronominaladverbien wie darauf, dafür, darüber.",
        signalWords: ["auf + Akkusativ", "für + Akkusativ", "über + Akkusativ", "um + Akkusativ", "denken/erinnern an + Akkusativ"],
        typicalTrap: "Auf nach räumlichem Ortswechsel regiert ebenfalls den Akkusativ, doch die feste Verbindung darf nicht mit wo/wohin verwechselt werden. Sich freuen über bezieht sich auf ein bereits bekanntes Ereignis oder Ergebnis, sich freuen auf auf etwas Zukünftiges.",
        examples: [
          { ok: "Wir freuen uns auf den gemeinsamen Workshop.", bad: "Wir freuen uns auf dem gemeinsamen Workshop.", why: "Sich freuen auf verlangt in der festen Verbindung den Akkusativ." },
          { ok: "Die Redaktion wartet auf die letzte Freigabe.", bad: "Die Redaktion wartet auf der letzten Freigabe.", why: "Warten auf regiert Akkusativ." },
          { ok: "Sie setzt sich für eine faire Lösung ein.", bad: "Sie setzt sich für einer fairen Lösung ein.", why: "Sich einsetzen für verlangt den Akkusativ." },
          { ok: "Alle wunderten sich über seine Zurückhaltung.", bad: "Alle wunderten sich über seiner Zurückhaltung.", why: "Sich wundern über regiert den Akkusativ." },
          { ok: "Er denkt häufig an seine erste Lehrerin.", bad: "Er denkt häufig an seiner ersten Lehrerin.", why: "Denken an steht mit Akkusativ." }
        ],
        tables: [
          {
            title: "Häufige Akkusativverbindungen",
            headers: ["Präposition", "Verb", "Adjektiv/Nomen", "Muster"],
            rows: [
              ["auf", "warten, sich freuen, achten auf", "stolz auf", "auf die Antwort"],
              ["für", "danken, sich einsetzen, sorgen für", "verantwortlich für", "für den Ablauf"],
              ["über", "diskutieren, sich freuen, sich wundern über", "überrascht über", "über den Erfolg"],
              ["um", "bitten, sich bemühen, kämpfen um", "die Bitte um", "um mehr Zeit"],
              ["an", "denken, erinnern, glauben an", "der Glaube an", "an die Zukunft"]
            ]
          },
          {
            title: "Zeitperspektive bei festen Verbindungen",
            headers: ["Ausdruck", "Perspektive", "Kasus", "Beispiel"],
            rows: [
              ["sich freuen auf", "zukünftiges Ereignis", "Akkusativ", "auf den Besuch"],
              ["sich freuen über", "bekanntes Ereignis/Ergebnis", "Akkusativ", "über das Geschenk"],
              ["warten auf", "noch erwartete Sache", "Akkusativ", "auf eine Antwort"],
              ["sich erinnern an", "vergangene Sache", "Akkusativ", "an die Diskussion"],
              ["sich vorbereiten auf", "zukünftige Aufgabe", "Akkusativ", "auf die Prüfung"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "warten auf", level: "B2",
          prompt: "[Feste Akkusativpräposition] Welche Form ist korrekt?",
          options: ["Wir warten auf den neuen Leitfaden.", "Wir warten auf dem neuen Leitfaden.", "Wir warten mit den neuen Leitfaden.", "Wir warten für dem neuen Leitfaden."],
          correct: 0,
          rule: "Warten auf regiert Akkusativ: auf den neuen Leitfaden."
        },
        {
          type: "mc", topic: "sich freuen auf", level: "B2",
          prompt: "[Erwartung] Welche Verbindung beschreibt die Zukunft?",
          options: ["Sie freut sich an die Konferenz.", "Sie freut sich über der kommenden Konferenz.", "Sie freut sich auf die Konferenz.", "Sie freut sich für die Konferenz."],
          correct: 2,
          rule: "Bei einem künftigen Ereignis steht sich freuen auf + Akkusativ."
        },
        {
          type: "mc", topic: "denken an", level: "B2",
          prompt: "[Präpositionalverb] Welche Fassung hat den richtigen Kasus?",
          options: ["Er denkt oft an seinem ersten Lehrer.", "Er denkt oft an seinen ersten Lehrer.", "Er denkt oft mit seinen ersten Lehrer.", "Er denkt oft für seinem ersten Lehrer."],
          correct: 1,
          rule: "Denken an regiert den Akkusativ seinen ersten Lehrer."
        },
        {
          type: "mc", topic: "dankbar für", level: "B2",
          prompt: "[Adjektiv mit Akkusativ] Welche Ergänzung passt?",
          options: ["Wir sind dankbar für der konstruktiven Rückmeldung.", "Wir sind dankbar an die konstruktive Rückmeldung.", "Wir sind dankbar über der konstruktiven Rückmeldung.", "Wir sind dankbar für die konstruktive Rückmeldung."],
          correct: 3,
          rule: "Dankbar für verlangt Akkusativ Femininum: für die Rückmeldung."
        },
        {
          type: "mc", topic: "Bitte um", level: "B2",
          prompt: "[Nominale Ergänzung] Welche Form lautet korrekt?",
          options: ["die Bitte um eines Rat", "die Bitte um einem Rat", "die Bitte um einen Rat", "die Bitte an einen Rat"],
          correct: 2,
          rule: "Die Bitte um regiert den Akkusativ einen Rat."
        },
        {
          type: "mc", topic: "sich bemühen um", level: "B2",
          prompt: "[Anstrengung für ein Ziel] Welche Ergänzung gehört dazu?",
          options: ["Sie bemühen sich um einer nachhaltigen Vereinbarung.", "Sie bemühen sich für einer nachhaltigen Vereinbarung.", "Sie bemühen sich an eine nachhaltige Vereinbarung.", "Sie bemühen sich um eine nachhaltige Vereinbarung."],
          correct: 3,
          rule: "Sich bemühen um fordert Akkusativ: um eine Vereinbarung."
        },
        {
          type: "gap", topic: "achten auf", level: "B2",
          prompt: "[feste Präposition; Akkusativ] Achten Sie bitte ___ die genaue Formulierung.",
          answer: "auf",
          rule: "Achten auf + Akkusativ bedeutet aufmerksam berücksichtigen."
        },
        {
          type: "gap", topic: "diskutieren über", level: "B2",
          prompt: "[Thema; Akkusativ] Wir diskutierten lange ___ die neue Leitlinie.",
          answer: "über",
          rule: "Diskutieren über regiert die Themenangabe im Akkusativ."
        },
        {
          type: "gap", topic: "glauben an", level: "B2",
          prompt: "[Überzeugung; Akkusativ] Die Schüler glauben ___ den Erfolg des Projekts.",
          answer: "an",
          rule: "Glauben an steht in dieser festen Bedeutung mit Akkusativ."
        },
        {
          type: "words", topic: "sich vorbereiten auf", level: "B2",
          prompt: "Ordne die Wörter. Beginne mit: „Die Gruppe“.",
          words: ["bereitet", "Prüfung", "auf", "vor.", "Die", "schwierige", "sich", "Gruppe", "die"],
          answer: "Die Gruppe bereitet sich auf die schwierige Prüfung vor.",
          rule: "Sich vorbereiten auf regiert die Akkusativergänzung die Prüfung."
        },
        {
          type: "words", topic: "bitten um", level: "B2",
          prompt: "Ordne die Wörter. Beginne mit: „Vor dem Termin“.",
          words: ["bitten", "Geduld.", "mehr", "Vor", "Termin", "wir", "um", "dem"],
          answer: "Vor dem Termin bitten wir um mehr Geduld.",
          rule: "Bitten um + Akkusativ bildet die feste Bitte."
        },
        {
          type: "words", topic: "stolz auf", level: "B2",
          prompt: "Ordne die Wörter. Beginne mit: „Das Team“.",
          words: ["Ergebnis", "gemeinsames", "Team", "Das", "sein", "ist", "auf", "stolz."],
          answer: "Das Team ist auf sein gemeinsames Ergebnis stolz.",
          rule: "Stolz auf verbindet das Adjektiv mit einer Akkusativergänzung."
        },
        {
          type: "words", topic: "sich wundern über", level: "B2",
          prompt: "Ordne die Wörter. Beginne mit: „Nach der Nachricht“.",
          words: ["wunderten", "Entscheidung.", "wir", "uns", "Nach", "Nachricht", "der", "diese", "über"],
          answer: "Nach der Nachricht wunderten wir uns über diese Entscheidung.",
          rule: "Sich wundern über fordert die Akkusativform diese Entscheidung."
        }
      ]
    },
    "b2c1-m05-c35": {
      status: "ready",
      subtitle: "Verben, Adjektive und Nomen mit festen Präpositionen mit Dativ",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Viele feste Wortverbindungen regieren eine Dativergänzung. Bei Verben gehören abhängen von, bestehen aus, handeln von, leiden an/unter, teilnehmen an, sich beschäftigen mit und von etwas träumen zu den häufigen Mustern. Adjektive und Nomen bewahren häufig dieselbe Rektion: abhängig von, zufrieden mit, überzeugt von, die Teilnahme an, das Vertrauen zu. Andere Paare innerhalb einer Wortfamilie unterscheiden jedoch Präposition und Kasus: Interesse an + Dativ, interessiert an + Dativ, sich interessieren für + Akkusativ. Bei Wechselpräpositionen folgt der Kasus in festen Verbindungen nicht der Frage wo oder wohin, sondern ausschließlich dem gelernten Verb oder Nomen.",
        merksatz: "Feste Dativverbindungen mit mit, von, zu und unter sowie bestehen aus und teilnehmen an müssen als ganze Einheit gelernt werden.",
        probe: "Markiere die feste Wortgruppe und nenne ihren Kasus, bevor du den Satz ergänzt. Bei mit, von, zu und aus ist die Dativrektion oft sichtbar; bei Wechselpräpositionen an, unter und vor muss die Verbverbindung nachgeschlagen oder erinnert werden. Bei Sachbezügen prüfe die Form damit, davon, daran oder darunter.",
        signalWords: ["von + Dativ", "mit + Dativ", "aus + Dativ", "zu + Dativ", "teilnehmen/leiden an + Dativ", "arbeiten an + Dativ"],
        typicalTrap: "Teilnehmen an dem Kurs bedeutet an einem Prozess mitwirken und fordert Dativ. Denken an den Kurs ist dagegen mit einem gedanklichen Bezug und Akkusativ verbunden. Auch arbeiten an dem Entwurf und warten auf den Entwurf dürfen nicht gleich behandelt werden.",
        examples: [
          { ok: "Der Termin hängt von dem Leiter ab.", bad: "Der Termin hängt von den Leiter ab.", why: "Abhängen von regiert Dativ Maskulinum." },
          { ok: "Das Komitee besteht aus fünf Personen.", bad: "Das Komitee besteht aus fünf Person.", why: "Bestehen aus fordert den Dativ der Bestandteile." },
          { ok: "Viele Kolleginnen nehmen am Workshop teil.", bad: "Viele Kolleginnen nehmen an den Workshop teil.", why: "Teilnehmen an steht fest mit Dativ." },
          { ok: "Sie ist mit dem Ergebnis zufrieden.", bad: "Sie ist mit das Ergebnis zufrieden.", why: "Zufrieden mit verlangt die Dativergänzung." },
          { ok: "Unser Erfolg beruht auf sorgfältiger Planung.", bad: "Unser Erfolg beruht auf sorgfältige Planung.", why: "Beruhen auf regiert in der festen Verbindung Dativ." }
        ],
        tables: [
          {
            title: "Feste Dativverbindungen",
            headers: ["Wortart", "Ausdruck", "Rektion", "Muster"],
            rows: [
              ["Verb", "abhängen von", "Dativ", "vom Wetter abhängen"],
              ["Verb", "bestehen aus", "Dativ", "aus drei Teilen bestehen"],
              ["Verb", "teilnehmen an", "Dativ", "an der Sitzung teilnehmen"],
              ["Adjektiv", "zufrieden mit", "Dativ", "mit dem Ablauf zufrieden"],
              ["Nomen", "Teilnahme an", "Dativ", "Teilnahme am Seminar"]
            ]
          },
          {
            title: "Wortfamilien und Kontraste",
            headers: ["Nomen", "Adjektiv", "Verb", "gemeinsamer Fall"],
            rows: [
              ["die Abhängigkeit von", "abhängig von", "abhängen von", "Dativ"],
              ["die Teilnahme an", "beteiligt an", "teilnehmen an", "Dativ"],
              ["der Glaube an", "überzeugt von", "glauben an", "unterschiedlich"],
              ["das Interesse an", "interessiert an", "sich interessieren für", "Akk. nur im Verb"],
              ["die Beschäftigung mit", "beschäftigt mit", "sich beschäftigen mit", "Dativ"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "abhängen von", level: "B2",
          prompt: "[Feste Dativpräposition] Welche Form ist korrekt?",
          options: ["Der Erfolg hängt von den Rahmenbedingungen ab.", "Der Erfolg hängt von die Rahmenbedingungen ab.", "Der Erfolg hängt für den Rahmenbedingungen ab.", "Der Erfolg hängt mit die Rahmenbedingungen ab."],
          correct: 0,
          rule: "Abhängen von verlangt Dativ Plural: von den Rahmenbedingungen."
        },
        {
          type: "mc", topic: "teilnehmen an", level: "B2",
          prompt: "[Feste Teilnahme] Welche Ergänzung passt?",
          options: ["Mina nimmt an den Kongress teil.", "Mina nimmt an der Kongress teil.", "Mina nimmt auf dem Kongress teil.", "Mina nimmt an dem Kongress teil."],
          correct: 3,
          rule: "Teilnehmen an regiert den Dativ: an dem beziehungsweise am Kongress."
        },
        {
          type: "mc", topic: "zufrieden mit", level: "B2",
          prompt: "[Adjektiv mit Dativ] Welche Fassung ist grammatisch?",
          options: ["Die Klientin ist zufrieden mit der Beratung.", "Die Klientin ist zufrieden mit die Beratung.", "Die Klientin ist zufrieden auf die Beratung.", "Die Klientin ist zufrieden für der Beratung."],
          correct: 0,
          rule: "Zufrieden mit steht mit Dativ Femininum: mit der Beratung."
        },
        {
          type: "mc", topic: "bestehen aus", level: "B2",
          prompt: "[Zusammensetzung] Welche Form vervollständigt den Satz korrekt?",
          options: ["Die Mappe besteht aus vier einzelne Kapitel.", "Die Mappe besteht aus vier einzelnen Kapiteln.", "Die Mappe besteht auf vier einzelnen Kapiteln.", "Die Mappe besteht von vier einzelne Kapitel."],
          correct: 1,
          rule: "Bestehen aus regiert Dativ Plural: aus vier einzelnen Kapiteln."
        },
        {
          type: "mc", topic: "leiden unter", level: "B2",
          prompt: "[Fester Dativ nach unter] Welche Aussage ist korrekt?",
          options: ["Viele Menschen leiden unter das ständige Rauschen.", "Viele Menschen leiden unter den ständigen Rauschen.", "Viele Menschen leiden unter das ständige Rauschen mit.", "Viele Menschen leiden unter dem ständigen Rauschen."],
          correct: 3,
          rule: "In der festen Verbindung leiden unter steht das Rauschen im Dativ."
        },
        {
          type: "mc", topic: "überzeugt von", level: "B2",
          prompt: "[Adjektivphrase] Welche Ergänzung ist korrekt?",
          options: ["Er ist überzeugt an dem Konzept.", "Er ist überzeugt von den Konzept.", "Er ist überzeugt von dem Konzept.", "Er ist überzeugt für das Konzept."],
          correct: 2,
          rule: "Überzeugt von verlangt den Dativ dem Konzept."
        },
        {
          type: "gap", topic: "beruhen auf", level: "B2",
          prompt: "[fester Dativ; Femininum] Die Analyse beruht auf ___ gründlichen Auswertung.",
          answer: "einer",
          rule: "Beruhen auf regiert Dativ; Femininum lautet einer gründlichen Auswertung."
        },
        {
          type: "gap", topic: "handeln von", level: "B2",
          prompt: "[Thema im Dativ] Der Artikel handelt ___ den sozialen Folgen.",
          answer: "von",
          rule: "Handeln von verlangt den Dativ den sozialen Folgen."
        },
        {
          type: "gap", topic: "arbeiten an", level: "B2",
          prompt: "[fester Dativ; Maskulinum] Das Team arbeitet an ___ neuen Konzept.",
          answer: "dem",
          rule: "Arbeiten an regiert in der festen Bedeutung Dativ: an dem neuen Konzept."
        },
        {
          type: "words", topic: "teilnehmen an", level: "B2",
          prompt: "Ordne die Wörter. Beginne mit: „Alle Bewerber“.",
          words: ["teil.", "nehmen", "Gespräch", "an", "dem", "Alle", "Bewerber", "abschließenden"],
          answer: "Alle Bewerber nehmen an dem abschließenden Gespräch teil.",
          rule: "Teilnehmen an steht fest mit Dativ: an dem Gespräch."
        },
        {
          type: "words", topic: "sich beschäftigen mit", level: "B2",
          prompt: "Ordne die Wörter. Beginne mit: „Der Kurs“.",
          words: ["Sprachen.", "beschäftigt", "sich", "mit", "seltenen", "Der", "Kurs"],
          answer: "Der Kurs beschäftigt sich mit seltenen Sprachen.",
          rule: "Sich beschäftigen mit verlangt den Dativ Plural seltenen Sprachen."
        },
        {
          type: "words", topic: "Vertrauen zu", level: "B2",
          prompt: "Ordne die Wörter. Beginne mit: „Das Vertrauen“.",
          words: ["Leitung", "wächst.", "zu", "der", "Das", "Vertrauen"],
          answer: "Das Vertrauen zu der Leitung wächst.",
          rule: "Das Nomen Vertrauen verbindet sich mit zu + Dativ."
        },
        {
          type: "words", topic: "abhängig von", level: "B2",
          prompt: "Ordne die Wörter. Beginne mit: „Die Entscheidung“.",
          words: ["verfügbaren", "ist", "Die", "Daten", "den", "von", "abhängig.", "Entscheidung"],
          answer: "Die Entscheidung ist von den verfügbaren Daten abhängig.",
          rule: "Abhängig von regiert den Dativ den verfügbaren Daten."
        }
      ]
    }
  },
  partnerseiten: {
    "b2c1-m05": {
      number: 5,
      title: "Verben und ihre Ergänzungen – Gemeinsam eine Geschichte erzählen",
      prompt: "Erzählt allein oder zu zweit eine zusammenhängende Geschichte über ein anspruchsvolles Projekt. Baut in jede Etappe Verben, Adjektive und Nomen mit klar markierten Kasus- und Präpositionalergänzungen ein. Zu zweit spielt Person A die Erzählinstanz und Person B setzt mit einem passenden Zusatz fort; tauscht nach zwei Etappen die Rollen. Prüft gemeinsam oder allein laut jeden Ergänzungsrahmen, bevor ihr die Geschichte weiterentwickelt.",
      prompts: [
        "Eröffnet mit einer Figur und einem Ziel: Nutzt je ein Verb mit Dativ-, Akkusativ- und Nominativergänzung.",
        "Gestaltet einen formalen Konflikt: Verwendet zwei unterschiedliche Genitivverben und erklärt ihre gehobene Wirkung.",
        "Verknüpft Verb, Nomen und Adjektiv einer Wortfamilie; behaltet oder verändert die Präposition und begründet den Kasus.",
        "Führt zu einer Lösung mit mindestens zwei festen Präpositionen im Akkusativ und zwei weiteren im Dativ."
      ],
      redemittel: [
        "Zunächst hilft die erfahrene Koordinatorin dem jungen Team bei der Planung.",
        "Sie überreicht der Leitung anschließend den vollständig überarbeiteten Entwurf.",
        "Das Vorhaben bedarf seiner Natur nach einer besonders sorgfältigen Prüfung.",
        "Der Ausschuss bedient sich dabei eines bewährten Verfahrens.",
        "Wir warten seit Tagen auf die Rückmeldung der beteiligten Stellen.",
        "Das Team freut sich auf das bevorstehende Gespräch mit der Finanzierungsabteilung.",
        "Für den weiteren Ablauf ist die Leitung ausdrücklich verantwortlich.",
        "Der Fortschritt hängt allerdings von den rechtzeitig verfügbaren Daten ab.",
        "Alle Beteiligten sind mit dem ausgewogenen Vorschlag grundsätzlich zufrieden.",
        "Am Ende berichtet die Sprecherin davon, wie sich die Stimmung verändert hat."
      ]
    }
  }
});

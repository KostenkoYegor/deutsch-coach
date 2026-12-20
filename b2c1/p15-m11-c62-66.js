(window.B2C1_PACKS = window.B2C1_PACKS || []).push({
  id: "p15",
  chapters: {
    "b2c1-m11-c62": {
      status: "ready",
      subtitle: "Temporale Nebensätze",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Temporale Nebensätze ordnen Vorgänge zeitlich. Als bezeichnet ein einzelnes Ereignis in der Vergangenheit, wenn wiederholt dagewesene oder gegenwärtige Bedingungen und auch zukünftige Bedingungen. Während und solange markieren Gleichzeitigkeit, sobald einen unmittelbaren Folgepunkt, seit und seitdem eine bis in die Gegenwart reichende Anfangsspanne, bis einen Endpunkt und bevor oder ehe ein vorheriges Ereignis. Nachdem verlangt eine klare Vorzeitigkeit des Nebensatzes gegenüber dem Hauptsatz; das Perfekt im Nebensatz entspricht häufig Präsens im Hauptsatz, Plusquamperfekt dem Präteritum.",
        merksatz: "Zeitfrage zuerst: einmal, wiederholt, gleichzeitig, Anfang, Ende oder eindeutig vorher oder nachher.",
        probe: "Entscheide die zeitliche Relation vor der Konjunktion. Bei als und wenn markiere eindeutig einmalig in der Vergangenheit oder wiederholt. Bei nachdem kontrolliere die verpflichtende Vorzeitigkeit, ohne bei bevor andere zulässige Zeitformen künstlich auszuschließen.",
        signalWords: ["als: einmalig in der Vergangenheit", "wenn: wiederholt oder Gegenwart/Zukunft", "während/solange: gleichzeitig", "seit/seitdem: Anfang bis jetzt", "nachdem: klare Vorzeitigkeit"],
        typicalTrap: "Als und wenn sind bei wiederholten vergangenen Ereignissen und bei einem einzelnen vergangenen Ereignis zu unterscheiden. Bei bevor und einwertigem als werden Präteritum und Plusquamperfekt nicht gegeneinander als allein richtig bewertet; nachdem ist hier die eindeutige Übungsform für Vorzeitigkeit.",
        examples: [
          { ok: "Als die Ausstellung 2022 öffnete, fehlten noch die letzten Schilder.", bad: "Wenn die Ausstellung 2022 öffnete, fehlten noch die letzten Schilder.", why: "Das Öffnen bezeichnet ein einziges vergangenes Ereignis; als ist eindeutig." },
          { ok: "Wenn der Zug damals Verspätung hatte, nahmen wir den Bus.", bad: "Als der Zug damals Verspätung hatte, nahmen wir den Bus.", why: "Die wiederholte vergangene Situation verlangt im gewünschten Kontext wenn." },
          { ok: "Sobald die Prüfung beginnt, bleiben die Türen geschlossen.", bad: "Nachdem die Prüfung beginnt, bleiben die Türen geschlossen.", why: "Sobald markiert den unmittelbaren zeitlichen Eintritt; eine Vorzeitigkeit ist nicht gemeint." },
          { ok: "Nachdem das Team die Daten geprüft hatte, veröffentlichte es den Bericht.", bad: "Nachdem das Team die Daten prüfte, veröffentlichte es den Bericht.", why: "Die Prüfung liegt eindeutig vor der Veröffentlichung; Plusquamperfekt markiert das." }
        ],
        tables: [
          {
            title: "Zeitrelationen im Nebensatz",
            headers: ["Relation", "Konjunktion", "Zeitformhinweis", "Beispiel"],
            rows: [
              ["einmalig vergangen", "als", "Präteritum/Perfekt möglich", "Als wir ankamen, ..."],
              ["wiederholt", "wenn", "Vergangenheit/Gegenwart", "Wenn wir ankamen, ..."],
              ["gleichzeitig", "während, solange", "gleiche Zeitbeziehung", "Während sie liest, ..."],
              ["vorher/nachher", "bevor, ehe, nachdem", "Vorzeitigkeit bei nachdem", "Nachdem sie geprüft hatte, ..."],
              ["Anfang/Ende", "seitdem, bis, sobald, sooft", "Bezugspunkt beachten", "Seitdem sie hier ist, ..."]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Einmalige Vergangenheit", level: "B2",
          prompt: "[einmalig, Vergangenheit] Welche Konjunktion passt eindeutig?",
          options: ["Wenn die Alarmanlage gestern ausfiel, reagierte das Team sofort.", "Sooft die Alarmanlage gestern ausfiel, reagierte das Team sofort.", "Während die Alarmanlage gestern ausfiel, reagierte das Team sofort.", "Als die Alarmanlage gestern ausfiel, reagierte das Team sofort."],
          correct: 3,
          rule: "Als markiert das einmalige vergangene Ausfallereignis."
        },
        {
          type: "gap", topic: "Klare Vorzeitigkeit", level: "B2",
          prompt: "[Vorzeitigkeit Pflicht] Nachdem das Team die Unterlagen geprüft ___, veröffentlichte es den Bericht.",
          answer: "hatte",
          rule: "Nach Plusquamperfekt im nachdem-Satz folgt die spätere Präteritumhandlung im Hauptsatz."
        },
        {
          type: "words", topic: "Wiederholtes Ereignis", level: "B2",
          prompt: "[wiederholt, Vergangenheit] Ordne die Wörter.",
          words: ["schalteten", "aus.", "Lichter", "die", "Wenn", "abends", "wir", "wir", "eintraten,"],
          answer: "Wenn wir abends eintraten, schalteten wir die Lichter aus.",
          rule: "Wenn markiert den wiederholten Fall; die Wortstellung im Nebensatz bleibt Verbende."
        }
      ]
    },
    "b2c1-m11-c63": {
      status: "ready",
      subtitle: "Kausale und konzessive Nebensätze",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Kausale Nebensätze nennen den Grund mit weil, da oder zumal. Weil kann bekannt oder neu gegebene Gründe neutral formulieren; da steht häufig vor einem im Kontext schon bekannten Grund im Vorfeld; zumal verstärkt einen besonders gewichtigen Grund. Konzessive Nebensätze mit obwohl, obgleich, obschon, auch wenn oder selbst wenn nennen einen Umstand, der die erwartete Folge nicht verhindert. Trotz ist eine Präposition, trotzdem ein Hauptsatzkonnektor; nur obwohl leitet einen Nebensatz mit Endstellung ein.",
        merksatz: "Ursache erklärt: weil, da, zumal. Unerwartete Gegenkraft: obwohl und Varianten. Die Satzfunktion entscheidet über Konnektor oder Präposition.",
        probe: "Frage, ob der Teilsatz den Grund oder eine nicht verhindernde Gegenkraft angibt. Bestimme danach die Satzform: Nebensatz mit Verbende, Hauptsatzkonnektor oder Präposition mit Kasus.",
        signalWords: ["weil: Grund im Nebensatz", "da: bekannter Grund, oft im Vorfeld", "zumal: verstärkender Grund", "obwohl: Gegenumstand mit Verbende", "trotzdem: Hauptsatz; trotz: Präposition"],
        typicalTrap: "Weil und da oder obwohl und obgleich werden nicht nur nach vermeintlicher Bedeutung gegeneinander bewertet. Eine eindeutige Aufgabenstellung nutzt Satzposition, Register oder den Gegensatz zwischen Nebensatz, Konnektor und Präposition.",
        examples: [
          { ok: "Da die Frist bereits bekannt war, plante das Team vorausschauend.", bad: "Da plante das Team vorausschauend die Frist bereits bekannt war.", why: "Da leitet den bekannten Grund im Nebensatz mit Verbende ein." },
          { ok: "Sie bleibt vorsichtig, zumal mehrere Fehler gerade erst entdeckt wurden.", bad: "Sie bleibt vorsichtig, trotzdem mehrere Fehler gerade erst entdeckt wurden.", why: "Zumal verstärkt den kausalen Nebensatz und steht mit Verbende." },
          { ok: "Obwohl die Daten vollständig waren, prüfte die Gruppe jeden Wert.", bad: "Trotz die Daten vollständig waren, prüfte die Gruppe jeden Wert.", why: "Obwohl bildet den konzessiven Nebensatz; trotz ist eine Präposition." },
          { ok: "Die Daten waren knapp; trotzdem begann das Team pünktlich.", bad: "Die Daten waren knapp; obwohl begann das Team pünktlich.", why: "Trotzdem ist ein Hauptsatzkonnektor; die Aussage ist ein neuer Hauptsatz." }
        ],
        tables: [
          {
            title: "Kausal, konzessiv oder konnektorisch",
            headers: ["Bedeutung", "Wort", "Satzstruktur", "Beispiel"],
            rows: [
              ["Grund", "weil", "Nebensatz", "weil die Frist kurz ist"],
              ["bekannter Grund", "da", "Nebensatz, häufig Vorfeld", "Da es bekannt ist, ..."],
              ["verstärkter Grund", "zumal", "Nebensatz", "zumal die Zeit knapp ist"],
              ["Gegenumstand", "obwohl / obgleich / obschon", "Nebensatz", "obwohl es regnet"],
              ["Gegenumstand", "trotzdem / trotz", "Hauptsatz / Präposition", "trotzdem beginnt es; trotz des Regens"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Trotz als Präposition", level: "B2/C1",
          prompt: "[Konnektorart prüfen: Präposition + Genitiv] Welche Form drückt den Gegenumstand präpositional aus?",
          options: ["Trotz des starken Regens blieb die Gruppe ruhig.", "Trotzdem des starken Regens blieb die Gruppe ruhig.", "Obwohl des starken Regens blieb die Gruppe ruhig.", "Da des starken Regens blieb die Gruppe ruhig."],
          correct: 0,
          rule: "Trotz regiert hier mit dem Genitiv die Präpositionalgruppe des starken Regens."
        },
        {
          type: "gap", topic: "Bekannter Grund im Vorfeld", level: "B2/C1",
          prompt: "[bekannter Grund im Vorfeld; Nebensatz] ___ alle Regeln bekannt waren, verzichtete die Leitung auf eine Wiederholung.",
          answer: "Da",
          rule: "Da leitet den bereits bekannten Grund als Vordersatz mit Verbende ein."
        },
        {
          type: "words", topic: "Konzessiver Nebensatz", level: "B2/C1",
          prompt: "[unwirksamer Gegenumstand; Nebensatz] Ordne die Wörter.",
          words: ["ruhig.", "blieb", "Obwohl", "war,", "es", "laut", "das", "Team"],
          answer: "Obwohl es laut war, blieb das Team ruhig.",
          rule: "Obwohl leitet den konzessiven Nebensatz ein; blieb eröffnet den ruhigen Hauptsatz."
        }
      ]
    },
    "b2c1-m11-c64": {
      status: "ready",
      subtitle: "Konsekutive Nebensätze",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Konsekutive Nebensätze nennen eine Folge. Sodass oder so dass leitet eine Folge direkt ein. So + Adjektiv oder Adverb, dass stellt den Grad in den Vordergrund; so ein bzw. solch- + Nomen, dass fokussiert die Nomenphrase. Zu + Adjektiv, als dass beschreibt die zu starke Eigenschaft für eine Folge und verlangt im dass-Satz Konjunktiv 2: Das Problem ist zu komplex, als dass es nebenbei gelöst werden könnte. Die Groß- und Kleinschreibung von sodass ist mit der zugelassenen Variante so dass vereinbar.",
        merksatz: "Folge ohne Gradmarker: sodass. Betonung des Grades: so ... dass. Zu hohe Grenze für eine Folge: zu ... als dass + Konjunktiv 2.",
        probe: "Bestimme zunächst den Gradträger: Verb, Adjektiv, Adverb oder Nomen. Wähle dann die passende Konstruktion und prüfe bei zu ... als dass unbedingt den Konjunktiv 2.",
        signalWords: ["sodass / so dass: direkte Folge", "so + Adjektiv/Adverb + dass", "so ein / solch- + Nomen + dass", "zu + Adjektiv, als dass", "als dass-Satz: Konjunktiv 2"],
        typicalTrap: "Sodass und so dass werden nicht als konkurrierende Richtig-falsch-Formen behandelt. In einer Lücke werden beide als gleichwertige Antworten zugelassen, sofern die Form die Folge korrekt ausdrückt.",
        examples: [
          { ok: "Der Bericht war unvollständig, sodass wir nachfragen mussten.", bad: "Der Bericht war unvollständig, weil wir nachfragen mussten.", why: "Die Nachfrage ist die Folge des unvollständigen Berichts und verlangt sodass." },
          { ok: "Die Frist war so knapp, dass wir früher begannen.", bad: "Die Frist war so knapp, weil wir früher begannen.", why: "So knapp bezeichnet den Grad und dass leitet dessen Folge ein." },
          { ok: "Sie machte so einen wichtigen Hinweis, dass alle stehen blieben.", bad: "Sie machte so wichtigen Hinweis, dass alle stehen blieben.", why: "Vor dem Nomen steht die korrekte Gradkonstruktion so einen." },
          { ok: "Das Verfahren ist zu komplex, als dass man es kurz erklären könnte.", bad: "Das Verfahren ist zu komplex, als dass man es kurz erklärt.", why: "Nach zu + Adjektiv steht als dass mit Konjunktiv 2." }
        ],
        tables: [
          {
            title: "Konsekutive Muster",
            headers: ["Muster", "Fokus", "Verbform", "Beispiel"],
            rows: [
              ["sodass / so dass", "Folge allgemein", "Indikativ möglich", "Es regnet, sodass wir warten."],
              ["so + Adj./Adv. + dass", "Grad", "Indikativ möglich", "so laut, dass alle zuhören"],
              ["so ein / solch- + Nomen + dass", "Nomengruppe", "Indikativ möglich", "so ein Lärm, dass ..."],
              ["zu + Adj., als dass", "Grenze/Folge verhindert", "Konjunktiv 2", "zu teuer, als dass wir ... könnten"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Konjunktiv nach als dass", level: "B2/C1",
          prompt: "[zu + Adjektiv, als dass] Welche Fassung bildet die Folgeform korrekt?",
          options: ["Das Thema ist zu neu, als dass man es sicher beurteilt.", "Das Thema ist zu neu, als dass man es sicher beurteilen könnte.", "Das Thema ist so neu, als dass man es beurteilen könnte.", "Das Thema ist neu, sodass man es nicht beurteilen könnte ist."],
          correct: 1,
          rule: "Nach zu neu und als dass steht der Konjunktiv 2 könnte beurteilen."
        },
        {
          type: "gap", topic: "Direkte Folge", level: "B2/C1",
          prompt: "[Folge ohne Gradfokus] Der Termin wurde verschoben, ___ wir mehr Zeit hatten.",
          answer: "sodass",
          altAnswers: ["so dass"],
          rule: "Sodass und die getrennte Schreibweise so dass markieren hier die Folge."
        },
        {
          type: "words", topic: "So Adjektiv dass", level: "B2/C1",
          prompt: "[Grad + Folge] Ordne die Wörter.",
          words: ["blieb.", "dass", "Raum", "so", "leer,", "niemand", "Der", "war"],
          answer: "Der Raum war so leer, dass niemand blieb.",
          rule: "So leer bezeichnet den Grad; dass leitet die darauf folgende Wirkung ein."
        }
      ]
    },
    "b2c1-m11-c65": {
      status: "ready",
      subtitle: "Konditionale und adversative Nebensätze",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Konditionale Nebensätze benennen eine Bedingung mit wenn, falls, sofern oder vorausgesetzt, dass. Es sei denn, (dass) führt eine einzige Ausnahme ein. Bedingungen können auch ohne Einleitewort beginnen: Hätte ich Zeit, käme ich; sollte es regnen, verschieben wir den Termin. Adversative während und wohingegen setzen zwei Sachverhalte in einen Gegensatz. Während kann zugleich temporal sein; der Kontext einer Gegenüberstellung und passende Verbstruktur kennzeichnen die adversative Lesart.",
        merksatz: "Bedingung fragt: Unter welcher Voraussetzung? Gegensatz fragt: Welche zwei Sachverhalte stehen einander gegenüber?",
        probe: "Entscheide zuerst Bedingung oder Gegensatz. Bei Bedingung prüfe, ob die Normalauswahl oder eine Ausnahme, Vorbehalt oder V1-Konstruktion vorliegt. Bei während und wohingegen verankere den Gegensatz explizit.",
        signalWords: ["wenn/falls/sofern: Bedingung", "vorausgesetzt, dass: Vorbedingung", "es sei denn, (dass): Ausnahme", "Hätte ich ... / Sollte es ...: V1-Bedingung", "während/wohingegen: Gegensatz zweier Sachverhalte"],
        typicalTrap: "Wenn, falls und sofern sind ohne Wahrscheinlichkeits- oder Registerhinweis nicht als eindeutige Gegensätze zu behandeln. Während wird hier im adversativen Kapitel nur mit ausdrücklich gegenübergestellten Sachverhalten geprüft.",
        examples: [
          { ok: "Falls die Lieferung heute eintrifft, informieren wir sofort den Kunden.", bad: "Wohingegen die Lieferung heute eintrifft, informieren wir sofort den Kunden.", why: "Ein möglicher zukünftiger Eintritt ist eine Bedingung, kein Gegensatz." },
          { ok: "Sofern die Angaben vollständig sind, kann der Antrag geprüft werden.", bad: "Obwohl die Angaben vollständig sind, kann der Antrag geprüft werden.", why: "Sofern nennt die Vorbedingung für die Prüfung." },
          { ok: "Hätte ich mehr Zeit, würde ich die Daten selbst vergleichen.", bad: "Ich hätte mehr Zeit, würde die Daten selbst vergleichen.", why: "Die V1-Stellung Hätte ich markiert die irreale Bedingung ohne Einleitewort." },
          { ok: "Anna arbeitet konzentriert, während Ben die Unterlagen sortiert.", bad: "Anna arbeitet konzentriert, falls Ben die Unterlagen sortiert.", why: "Der Kontext stellt zwei Sachverhalte gegenüber; während ist adversativ." }
        ],
        tables: [
          {
            title: "Bedingung und Gegensatz",
            headers: ["Bedeutung", "Form", "Stellung", "Beispiel"],
            rows: [
              ["Bedingung", "wenn / falls / sofern", "Nebensatz", "falls es klappt"],
              ["Vorbedingung", "vorausgesetzt, dass", "Nebensatz", "vorausgesetzt, dass alles stimmt"],
              ["Ausnahme", "es sei denn, (dass)", "Nebensatz / Wendung", "es sei denn, wir ändern den Plan"],
              ["V1-Bedingung", "Hätte ich ... / Sollte es ...", "Verbposition 1", "Sollte es regnen, bleiben wir."],
              ["Gegensatz", "während / wohingegen", "adversativer Nebensatz", "A liest, während B hört."]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "V1-Konditionalsatz", level: "B2/C1",
          prompt: "[Bedingung ohne Einleitewort] Welche Fassung bildet den Konditionalsatz korrekt?",
          options: ["Es hätte ich Zeit, käme ich früher.", "Ich hätte Zeit, käme ich früher.", "Hätte ich Zeit, käme ich früher.", "Wenn hätte ich Zeit, käme ich früher."],
          correct: 2,
          rule: "Hätte ich Zeit ist die korrekte V1-Bedingung ohne Einleitewort."
        },
        {
          type: "gap", topic: "Ausnahme", level: "B2/C1",
          prompt: "[Ausnahmebedingung] Wir beginnen wie geplant, es sei ___, der Saal ist noch gesperrt.",
          answer: "denn",
          rule: "Es sei denn leitet die einzige Ausnahme zur Hauptbedingung ein."
        },
        {
          type: "words", topic: "Adversativer Gegensatz", level: "B2/C1",
          prompt: "[Gegensatz zweier Sachverhalte] Ordne die Wörter.",
          words: ["schreibt.", "Bericht", "während", "den", "Lars", "prüft", "Daten,", "Mira", "die"],
          answer: "Mira prüft die Daten, während Lars den Bericht schreibt.",
          rule: "Während setzt die Tätigkeit von Mira und Lars ausdrücklich adversativ gegeneinander."
        }
      ]
    },
    "b2c1-m11-c66": {
      status: "ready",
      subtitle: "Modale Nebensätze (Methode)",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Modale Nebensätze nennen die Methode oder den begleitenden Umstand. Indem stellt den Weg direkt dar und verbindet zwei Sätze; dadurch, dass stellt den Nebensatz nach dem Hinweis dadurch. Ohne dass bezeichnet einen fehlenden Begleitumstand, ohne ... zu setzt dasselbe Subjekt voraus. Statt dass verbindet die abweichende Ersatzhandlung mit unterschiedlichem Subjekt, statt ... zu beziehungsweise anstatt ... zu mit gleichem Subjekt. Soweit und insofern (als) begrenzen die Geltung einer Aussage auf einen erkennbaren Umfang.",
        merksatz: "Gleiche Methode: indem. Nominale Verweisung: dadurch, dass. Gleiches Subjekt erlaubt die Infinitivkonstruktion mit ohne oder statt.",
        probe: "Frage zuerst nach Methode oder Einschränkung und dann nach Subjektgleichheit. Entscheide zwischen Nebensatz und Infinitivkonstruktion; bei indem und dadurch, dass ist die syntaktische Form entscheidend, nicht ein bloßer Bedeutungsunterschied.",
        signalWords: ["indem: direkter Nebensatz", "dadurch, dass: Verweis + dass-Satz", "ohne dass / ohne ... zu", "statt dass / (an)statt ... zu", "soweit und insofern (als): Begrenzung"],
        typicalTrap: "Indem und dadurch, dass dürfen nicht als freie Bedeutungsalternativen ohne Strukturvorgabe gegeneinander gestellt werden. Das unterordnende soweit wird zusammengeschrieben; Infinitivkonstruktionen verlangen Subjektgleichheit.",
        examples: [
          { ok: "Sie verbessert die Übersicht, indem sie doppelte Einträge entfernt.", bad: "Sie verbessert die Übersicht, dass sie dadurch doppelte Einträge entfernt.", why: "Indem leitet den direkten methodischen Nebensatz ohne dadurch-Hinweis ein." },
          { ok: "Die Gruppe spart Zeit dadurch, dass sie die Arbeit teilt.", bad: "Die Gruppe spart Zeit indem, dass sie die Arbeit teilt.", why: "Die Konstruktion dadurch, dass bildet den methodischen Nebensatz mit Verweis." },
          { ok: "Er beendet das Gespräch, ohne nachzugeben.", bad: "Er beendet das Gespräch, ohne dass er nachzugeben.", why: "Bei gleichem Subjekt steht ohne mit zu-Infinitiv und kein dass." },
          { ok: "Soweit wir beurteilen können, erfüllt die Anlage die Vorgaben.", bad: "So weit wir beurteilen können, erfüllt die Anlage die Vorgaben.", why: "Das subordinierende soweit wird in dieser modalen Begrenzung zusammengeschrieben." }
        ],
        tables: [
          {
            title: "Methode, Begleitumstand und Geltungsgrenze",
            headers: ["Muster", "Subjektbezug", "Struktur", "Beispiel"],
            rows: [
              ["indem", "gleich oder verschieden", "Nebensatz", "indem sie vergleicht"],
              ["dadurch, dass", "gleich oder verschieden", "Verweis + Nebensatz", "dadurch, dass er fragt"],
              ["ohne dass", "verschieden", "Nebensatz", "ohne dass er reagiert"],
              ["ohne ... zu / statt ... zu", "gleich", "Infinitivkonstruktion", "ohne zu warten; statt zu warten"],
              ["soweit / insofern, als", "Geltungsbezug", "begrenzender Nebensatz", "soweit wir wissen"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Dadurch-dass-Struktur", level: "B2/C1",
          prompt: "[Methodenangabe mit Verweiswort; dass-Satz] Welche Fassung hat die geforderte Struktur?",
          options: ["Das Team spart Zeit indem dadurch, dass es Aufgaben teilt.", "Das Team spart Zeit, dass es dadurch Aufgaben teilt.", "Das Team spart Zeit, indem es dass Aufgaben teilt.", "Das Team spart Zeit dadurch, dass es Aufgaben teilt."],
          correct: 3,
          rule: "Dadurch verweist vor und dass eröffnet den nachfolgenden methodischen Nebensatz."
        },
        {
          type: "gap", topic: "Ohne-Infinitiv", level: "B2/C1",
          prompt: "[gleiches Subjekt; fehlender Begleitumstand] Sie verlässt den Raum, ohne jemanden zu ___.",
          answer: "fragen",
          rule: "Bei gleichem Subjekt steht ohne mit dem zu-Infinitiv fragen."
        },
        {
          type: "words", topic: "Indem als Methode", level: "B2/C1",
          prompt: "[direkter methodischer Nebensatz] Ordne die Wörter.",
          words: ["prüft.", "indem", "Fehler,", "Schritt", "er", "Er", "vermeidet", "jeden"],
          answer: "Er vermeidet Fehler, indem er jeden Schritt prüft.",
          rule: "Indem leitet direkt den methodischen Nebensatz ein."
        }
      ]
    }
  }
});

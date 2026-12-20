(window.B2C1_PACKS = window.B2C1_PACKS || []).push({
  id: "p16",
  chapters: {
    "b2c1-m11-c67": {
      status: "ready",
      subtitle: "Infinitiv mit und ohne zu",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Ein reiner Infinitiv steht nach Modalverben sowie bei lassen, sehen, hören, gehen und bleiben. Nach vielen Vollverben, Nomen und Adjektiven folgt eine Infinitivgruppe mit zu. Bei trennbaren Verben steht zu zwischen Verbpartikel und Stamm: anzufangen. Bei untrennbaren Verben steht zu vor dem Verb: zu verstehen. Bei zusammengesetzten Infinitiven bleiben die zu-Form und das Partizip II im Verbkomplex.",
        merksatz: "Nach Modalverben und Wahrnehmungsverben kein zu. Bei trennbaren Verben gehört zu zwischen Partikel und Stamm.",
        probe: "Prüfe zuerst, ob ein Modalverb oder ein Verb wie lassen, sehen, hören, gehen oder bleiben regiert. Prüfe danach Trennbarkeit: Die Partikel steht vor zu, während ein untrennbares Verb zu direkt vorangestellt bekommt.",
        signalWords: ["Modalverb + Infinitiv: ohne zu", "lassen, sehen, hören: ohne zu", "gehen und bleiben: oft ohne zu", "trennbar: an + zu + fangen", "untrennbar: zu + verstehen"],
        typicalTrap: "Anzufangen und zu anfangen werden häufig verwechselt. Auch nachdem das untrennbare verstehen erweitert wird, bleibt zu vor dem gesamten Verbstamm: zu verstehen, statt fälschlich verstehen zu.",
        examples: [
          { ok: "Sie plant, morgen mit der Aufgabe anzufangen.", bad: "Sie plant, morgen mit der Aufgabe zu anfangen.", why: "Beim trennbaren Verb anfangen steht zu zwischen an und fangen." },
          { ok: "Er hofft, den schwierigen Hinweis zu verstehen.", bad: "Er hofft, den schwierigen Hinweis verstehen zu.", why: "Verstehen ist untrennbar; zu steht direkt vor dem Verbstamm." },
          { ok: "Wir können die Unterlagen heute noch prüfen.", bad: "Wir können die Unterlagen heute noch zu prüfen.", why: "Nach einem Modalverb folgt der reine Infinitiv ohne zu." },
          { ok: "Sie hört den Fahrer vorsichtig rückwärts fahren.", bad: "Sie hört den Fahrer vorsichtig rückwärts zu fahren.", why: "Nach hören steht der AcI-ähnliche Zusatz mit reinem Infinitiv." }
        ],
        tables: [
          {
            title: "Infinitivformen",
            headers: ["Regierendes Element", "Form", "Abfolge", "Beispiel"],
            rows: [
              ["Modalverb", "ohne zu", "Modalverb + Infinitiv", "wir können prüfen"],
              ["lassen/sehen/hören", "ohne zu", "Regens + Ergänzung + Infinitiv", "sie hört ihn kommen"],
              ["gehen/bleiben", "ohne zu", "Regens + Infinitiv", "spazieren gehen; sitzen bleiben"],
              ["trennbares Verb", "mit zu", "Partikel + zu + Stamm", "anzufangen"],
              ["untrennbares Verb", "mit zu", "zu + Stamm", "zu verstehen"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Trennbares Verb", level: "B2/C1",
          prompt: "[trennbares Verb; Infinitivgruppe] Welche Form ist korrekt?",
          options: ["Sie hat beschlossen, den Kurs morgen anzufangen.", "Sie hat beschlossen, den Kurs morgen zu anfangen.", "Sie hat beschlossen, den Kurs morgen anzufangen zu.", "Sie hat beschlossen, den Kurs morgen anfangen."],
          correct: 0,
          rule: "Bei anfangen steht die Partikel an direkt vor zu: anzufangen."
        },
        {
          type: "gap", topic: "Untrennbares Verb", level: "B2/C1",
          prompt: "[untrennbares Verb] Er versucht, die Regel wirklich zu ___.",
          answer: "verstehen",
          rule: "Das untrennbare verstehen bildet die Form zu verstehen."
        },
        {
          type: "words", topic: "Infinitiv mit zu", level: "B2/C1",
          prompt: "[Infinitivgruppe mit trennbarem Verb] Ordne die Wörter.",
          words: ["anzufangen.", "mit", "Wir", "Analyse", "der", "wollen", "heute"],
          answer: "Wir wollen heute mit der Analyse anzufangen.",
          rule: "Das trennbare anfangen erscheint in der Infinitivgruppe als anzufangen."
        }
      ]
    },
    "b2c1-m11-c68": {
      status: "ready",
      subtitle: "Nebensatz mit dass und Infinitiv mit zu",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Ein dass-Satz wird nötig, wenn der abhängige Inhalt ein eigenes finites Prädikat besitzt und besonders bei einem Subjektwechsel steht. Bei gleichem oder eindeutig mitverstandenem Subjekt kann oft eine Infinitivgruppe mit zu den Inhalt verkürzen. Einen dass-Satz mit Verbende kann das finite Verb in Präsens oder Vergangenheit bilden; in einer zu-Infinitivgruppe stehen sämtliche Ergänzungen vor dem infiniten Verbkomplex. Feste Wendungen und bloßes es können die Wahl des dass-Satzes bevorzugt machen.",
        merksatz: "Wechselt das Subjekt, markiert der dass-Satz die Beteiligten klar. Bei gleichem Subjekt kann der zu-Infinitiv verkürzen.",
        probe: "Vergleiche die Subjekte und prüfe die geforderte Form. Bei einem Subjektwechsel ist der dass-Satz die eindeutige Lösung; bei gleichem Subjekt formuliere die gewünschte Infinitivgruppe, ohne die bloße Möglichkeit eines dass-Satzes als Fehler zu behandeln.",
        signalWords: ["dass: finites Verb am Ende", "neues Subjekt: meistens dass-Satz", "gleiches Subjekt: oft zu-Infinitiv", "Ergänzungen vor dem zu-Infinitiv", "festes es oder Wendung: oft dass"],
        typicalTrap: "Dass verlangt ein finites Verb. Ein zu-Infinitiv darf deshalb weder in den dass-Satz geraten noch ein zweites finites Prädikat erhalten.",
        examples: [
          { ok: "Wir erwarten, dass Lena den Vertrag heute prüft.", bad: "Wir erwarten, dass Lena den Vertrag heute zu prüfen.", why: "Der dass-Satz braucht das finite Verb prüft am Ende." },
          { ok: "Maria verspricht, den Bericht morgen zu senden.", bad: "Maria verspricht, dass den Bericht morgen zu senden.", why: "Die verkürzte Form mit gleichem Subjekt enthält nur den zu-Infinitiv." },
          { ok: "Es freut die Gruppe, dass der Plan vollständig ist.", bad: "Es freut die Gruppe, dass der Plan vollständig zu sein.", why: "Nach dass steht hier das finite Hilfsverb ist und kein Infinitiv." },
          { ok: "Er behauptet, den schwierigen Text gelesen zu haben.", bad: "Er behauptet, den schwierigen Text gelesen haben zu.", why: "Beim Infinitiv Perfekt steht die zu-Form unmittelbar vor dem Infinitiv haben." }
        ],
        tables: [
          {
            title: "Dass-Satz oder zu-Infinitiv",
            headers: ["Inhalt", "Subjektbezug", "Konstruktion", "Beispiel"],
            rows: [
              ["vollständiger Inhaltssatz", "meist verschieden", "dass + finites Verb", "dass sie den Vertrag prüft"],
              ["gleicher Handelnder", "gleich", "zu + Infinitiv", "versprechen, pünktlich zu kommen"],
              ["Vollverb im Perfektinfinitiv", "gleich", "Partizip II + zu + haben", "gelesen zu haben"],
              ["feste Wendung mit es", "kontextabhängig", "häufig dass-Satz", "Es ist wichtig, dass ..."],
              ["Ergänzungen im Infinitivsatz", "gleich", "Ergänzung vor Verbkomplex", "den Bericht morgen zu senden"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Subjektwechsel", level: "B2/C1",
          prompt: "[zwei verschiedene Subjekte; Nebensatz] Welche Fassung passt eindeutig?",
          options: ["Wir hoffen, Lena den Ablauf vollständig erklärt.", "Wir hoffen, dass Lena den Ablauf vollständig erklärt.", "Wir hoffen, dass Lena den Ablauf vollständig zu erklären.", "Wir hoffen, Lena den Ablauf vollständig dass erklärt."],
          correct: 1,
          rule: "Wir und Lena sind verschiedene Subjekte; der dass-Satz ordnet das finite Verb am Ende."
        },
        {
          type: "gap", topic: "Gleiches Subjekt", level: "B2/C1",
          prompt: "[gleiches Subjekt; Infinitivgruppe] Die Leiterin plant, den Vertrag morgen ___ prüfen.",
          answer: "zu",
          rule: "Bei gleichem Subjekt steht die verkürzte Infinitivgruppe mit zu prüfen."
        },
        {
          type: "words", topic: "Dass-Satz", level: "B2/C1",
          prompt: "[feste Wendung mit es; dass-Satz] Ordne die Wörter.",
          words: ["erscheinen.", "wichtig,", "alle", "Es", "Gäste", "dass", "ist", "pünktlich"],
          answer: "Es ist wichtig, dass alle Gäste pünktlich erscheinen.",
          rule: "Dass eröffnet den Inhaltssatz und erscheinen steht als finites Verb am Ende."
        }
      ]
    },
    "b2c1-m11-c69": {
      status: "ready",
      subtitle: "Finale und modale Infinitiv- und Nebensätze",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Finale Sätze nennen ein Ziel. Gleiches Subjekt erlaubt um ... zu; damit steht in einem finiten Nebensatz und kann gleiche oder verschiedene Subjekte ausdrücken. Bei unterschiedlichem Subjekt ist damit die klare Konstruktion. Modale Nebensätze nennen Methode oder Begleitumstand: indem und dadurch, dass zeigen das Mittel, ohne dass und statt dass nennen den fehlenden oder ersetzten Ablauf. Bei gleichem Subjekt stehen ohne und statt auch mit zu-Infinitiv.",
        merksatz: "Ziel: um ... zu bei gleichem Subjekt oder damit mit finitem Verb. Methode: indem; fehlender oder ersetzter Ablauf: ohne oder statt.",
        probe: "Frage zuerst nach Ziel, Methode, fehlendem Begleitumstand oder Ersatzhandlung. Vergleiche dann die Subjekte und wähle die vorgegebene Struktur. Eine finale damit-Form ist nicht allein deshalb falsch, weil ein um-zu-Satz bei gleichem Subjekt ebenfalls möglich wäre.",
        signalWords: ["um ... zu: Ziel bei gleichem Subjekt", "damit: Ziel mit finitem Nebensatz", "indem: Methode", "dadurch, dass: vermitteltes Mittel", "ohne/statt dass oder ohne/statt + zu"],
        typicalTrap: "Damit ist keine vom um-zu-Satz verbotene Alternative ohne strukturelle Vorgabe. Beim Subjektwechsel ist es dagegen die eindeutig erkennbare Finale; bei gleichen Subjekten folgt ohne oder statt dem zu-Infinitiv nur, wenn dieser Begleitumstand verkürzt werden soll.",
        examples: [
          { ok: "Wir sparen Energie, um die Kosten langfristig zu senken.", bad: "Wir sparen Energie, um wir die Kosten langfristig senken.", why: "Gleiches Subjekt erlaubt um mit dem infiniten Verb zu senken." },
          { ok: "Der Lehrer spricht langsam, damit alle Gäste ihn verstehen.", bad: "Der Lehrer spricht langsam, um alle Gäste ihn verstehen.", why: "Das Ziel wird mit verschiedenem Subjekt eindeutig durch damit ausgedrückt." },
          { ok: "Sie sichert die Daten, indem sie mehrere Kopien erstellt.", bad: "Sie sichert die Daten, indem dass sie mehrere Kopien erstellt.", why: "Indem leitet den methodischen Nebensatz direkt ein und braucht kein dass." },
          { ok: "Er ergänzt den Plan, statt eine neue Datei anzulegen.", bad: "Er ergänzt den Plan, statt eine neue Datei anzulegen er.", why: "Bei gleichem Subjekt steht statt mit dem zu-Infinitiv und ohne finites Verb." }
        ],
        tables: [
          {
            title: "Finale und modale Verkürzungen",
            headers: ["Bedeutung", "Subjektbezug", "Nebensatz", "Infinitivkonstruktion"],
            rows: [
              ["Ziel", "gleich oder verschieden", "damit ... finite Form", "um ... zu nur bei gleichem Subjekt"],
              ["Methode", "gleich oder verschieden", "indem / dadurch, dass", "keine direkte zu-Form"],
              ["fehlender Ablauf", "gleich oder verschieden", "ohne dass", "ohne ... zu bei gleichem Subjekt"],
              ["Ersatzhandlung", "gleich oder verschieden", "statt dass", "statt ... zu bei gleichem Subjekt"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Finalsatz mit Subjektwechsel", level: "B2",
          prompt: "[Finalbedeutung; verschiedene Subjekte] Welche Fassung passt eindeutig?",
          options: ["Sie erklärt den Plan, um alle ihn verstehen.", "Sie erklärt den Plan, damit alle ihn zu verstehen.", "Sie erklärt den Plan, damit alle ihn verstehen.", "Sie erklärt den Plan, indem alle ihn verstehen."],
          correct: 2,
          rule: "Damit leitet den Finalsatz mit dem neuen Subjekt alle und dem finiten Verb verstehen ein."
        },
        {
          type: "gap", topic: "Um-zu-Infinitiv", level: "B2",
          prompt: "[gleiches Subjekt; Ziel] Sie notiert jede Frage, ___ später präzise nachzuforschen.",
          answer: "um",
          rule: "Bei gleichem Subjekt markiert um ... zu das Ziel."
        },
        {
          type: "words", topic: "Methode mit indem", level: "B2",
          prompt: "[methodischer Nebensatz] Ordne die Wörter.",
          words: ["testet.", "jeden", "Zugang,", "indem", "Der", "Code", "prüft", "den", "Techniker", "er"],
          answer: "Der Techniker prüft den Zugang, indem er jeden Code testet.",
          rule: "Indem eröffnet den methodischen Nebensatz; testet steht am Ende."
        }
      ]
    },
    "b2c1-m11-c70": {
      status: "ready",
      subtitle: "Relativpronomen im Nominativ, Akkusativ und Dativ",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Das Relativpronomen richtet sein Genus und den Numerus nach seinem Bezugswort im Hauptsatz. Der Kasus ergibt sich aus seiner Funktion im Relativsatz. Im Nominativ ist es das Subjekt, im Akkusativ meist das direkte Objekt und im Dativ das indirekte oder präpositionale Objekt. Die Formen der, die, das; den, die, das; dem, der, dem und denen werden daher nicht nach der Wortstellung, sondern nach Genus, Numerus und Kasus ausgewählt. Welcher, welche und welches folgt demselben Fallprinzip und ist sprachlich möglich; es wird nicht pauschal als falsch bewertet.",
        merksatz: "Bezugswort bestimmt Genus und Zahl. Die Rolle im Relativsatz bestimmt den Kasus.",
        probe: "Markiere zuerst das Bezugswort. Bestimme dann die syntaktische Rolle des Relativpronomens durch Verb oder Präposition. Welcher ist eine mögliche Variante, sofern seine Form den erforderlichen Kasus hat.",
        signalWords: ["Bezugswort: Genus und Numerus", "Relativsatz: Subjekt = Nominativ", "direktes Objekt: Akkusativ", "Dativverb/-präposition: Dativ", "welcher/welche/welches als mögliche Form"],
        typicalTrap: "Das erste Nomen nach dem Komma ist nicht automatisch das Subjekt des Relativsatzes. Bei direktem oder indirektem Objekt entscheidet das Verbvalenzmuster. Der/ein und welcher/eine dürfen nicht ohne Strukturhinweis gegeneinander als einzig richtig behandelt werden.",
        examples: [
          { ok: "Der Zeuge, der den Vorfall meldete, bestätigte später alles.", bad: "Der Zeuge, den den Vorfall meldete, bestätigte später alles.", why: "Im Relativsatz meldete der Zeuge; das Relativpronomen ist daher Nominativ." },
          { ok: "Die Kollegin, die wir einluden, kam pünktlich.", bad: "Die Kollegin, der wir einluden, kam pünktlich.", why: "Einladen verlangt ein Akkusativobjekt; bei femininem Bezugswort lautet es die." },
          { ok: "Der Nachbar, dem wir halfen, blieb freundlich.", bad: "Der Nachbar, den wir halfen, blieb freundlich.", why: "Helfen verlangt den Dativ; maskulin Singular ist dem." },
          { ok: "Die Unterlagen, die sie suchten, lagen im Schrank.", bad: "Die Unterlagen, denen sie suchten, lagen im Schrank.", why: "Suchen regiert den Akkusativ, der im Plural die lautet." }
        ],
        tables: [
          {
            title: "Relativpronomen in drei Kasus",
            headers: ["Bezugswort", "Nominativ", "Akkusativ", "Dativ"],
            rows: [
              ["Maskulin Singular", "der", "den", "dem"],
              ["Feminin Singular", "die", "die", "der"],
              ["Neutrum Singular", "das", "das", "dem"],
              ["Plural", "die", "die", "denen"],
              ["Prüffrage", "Wer/was?", "Wen/was?", "Wem?"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Dativrelativ", level: "B2",
          prompt: "[helfen + Dativ; maskulines Bezugswort] Welche Form passt?",
          options: ["Der Kollege, der wir gestern halfen, fand den Fehler.", "Der Kollege, den wir gestern halfen, fand den Fehler.", "Der Kollege, die wir gestern halfen, fand den Fehler.", "Der Kollege, dem wir gestern halfen, fand den Fehler."],
          correct: 3,
          rule: "Helfen verlangt Dativ; zum maskulinen Bezugswort Kollege passt dem."
        },
        {
          type: "gap", topic: "Akkusativrelativ", level: "B2",
          prompt: "[suchen + Akkusativ] Der Zeuge, ___ alle gesucht hatten, wartete draußen.",
          answer: "den",
          rule: "Suchen verlangt Akkusativ; der maskuline Singular ist den."
        },
        {
          type: "words", topic: "Relatives Dativobjekt", level: "B2",
          prompt: "[vertrauen + Dativ; maskulines Bezugswort] Ordne die Wörter.",
          words: ["Lücken.", "wir", "Der", "enthielt", "dem", "Bericht,", "vertrauten,", "keine"],
          answer: "Der Bericht, dem wir vertrauten, enthielt keine Lücken.",
          rule: "Vertrauen regiert Dativ; dem bezieht sich auf den maskulinen Bericht."
        }
      ]
    },
    "b2c1-m11-c71": {
      status: "ready",
      subtitle: "Relativpronomen im Genitiv",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Der Genitiv des Relativpronomens ist dessen für maskuline und neutrale Bezugswörter im Singular, deren für feminine Bezugswörter und alle Pluralformen. Er bezeichnet meist eine Zugehörigkeit oder ein Besitzverhältnis zwischen dem Bezugswort und dem folgenden Nomen. Genus und Numerus wählen weiterhin den Träger der Relativbeziehung; der Kasus wird innerhalb des Relativsatzes durch die Genitivfunktion bestimmt. Auf dessen oder deren folgt das zugehörige Nomen direkt ohne Artikel.",
        merksatz: "Dessen oder deren ersetzt die genitivische Beziehung. Nach dessen und deren steht kein Artikel.",
        probe: "Bestimme Genus und Numerus des Bezugsworts. Prüfe danach, ob das Relativpronomen Besitz oder Zugehörigkeit ausdrückt. Setze hinter dessen oder deren das Nomen unmittelbar, nicht zusätzlich der, die oder das.",
        signalWords: ["dessen: Maskulinum oder Neutrum Singular", "deren: Femininum oder Plural", "Zugehörigkeit/Possession", "nach dessen/deren kein Artikel", "Nomen nach dem Genitivpronomen"],
        typicalTrap: "Dessen oder deren übernimmt bereits die determinierende Genitivfunktion. Formulierungen wie dessen der Bericht oder deren die Aussage sind im Standarddeutschen falsch. Die Artikel der oder den passen nur in andere Kasusfunktionen.",
        examples: [
          { ok: "Der Autor, dessen Roman wir lasen, erhielt eine Auszeichnung.", bad: "Der Autor, dessen der Roman wir lasen, erhielt eine Auszeichnung.", why: "Nach dessen folgt Roman direkt ohne zusätzlichen Artikel." },
          { ok: "Die Leiterin, deren Vorschlag überzeugte, moderierte die Sitzung.", bad: "Die Leiterin, deren der Vorschlag überzeugte, moderierte die Sitzung.", why: "Deren ersetzt die feminine Genitivbeziehung; ein weiterer Artikel fehlt." },
          { ok: "Die Gäste, deren Taschen verschwunden waren, meldeten sich.", bad: "Die Gäste, dessen Taschen verschwunden waren, meldeten sich.", why: "Beim pluralischen Bezugswort Gäste lautet das Genitivrelativ deren." },
          { ok: "Das Archiv, dessen Türen geschlossen waren, wirkte verlassen.", bad: "Das Archiv, deren Türen geschlossen waren, wirkte verlassen.", why: "Archiv ist neutral Singular und verlangt deshalb dessen." }
        ],
        tables: [
          {
            title: "Formen des Genitivrelativs",
            headers: ["Bezugswort", "Form", "Nomen danach", "Beispiel"],
            rows: [
              ["maskulin Singular", "dessen", "ohne Artikel", "der Autor, dessen Roman"],
              ["neutral Singular", "dessen", "ohne Artikel", "das Haus, dessen Tür"],
              ["feminin Singular", "deren", "ohne Artikel", "die Leiterin, deren Vorschlag"],
              ["Plural", "deren", "ohne Artikel", "die Gäste, deren Taschen"],
              ["Prüffrage", "Wessen?", "gehörige Sache folgt", "Wessen Roman? Der des Autors."]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Genitivrelativ", level: "B2/C1",
          prompt: "[maskuliner Singular; Zugehörigkeit] Welche Form ist korrekt?",
          options: ["Der Zeuge, dessen Aussage eindeutig war, blieb ruhig.", "Der Zeuge, deren Aussage eindeutig war, blieb ruhig.", "Der Zeuge, dessen die Aussage eindeutig war, blieb ruhig.", "Der Zeuge, dessen Aussage eindeutig war den, blieb ruhig."],
          correct: 0,
          rule: "Der maskuline Zeuge verlangt dessen; danach folgt Aussage ohne Artikel."
        },
        {
          type: "gap", topic: "Feminines Genitivrelativ", level: "B2/C1",
          prompt: "[feminines Bezugswort; kein Artikel nach dem Pronomen] Die Wissenschaftlerin, ___ Ergebnisse wir prüfen, kommt später.",
          answer: "deren",
          rule: "Zum femininen Bezugswort Wissenschaftlerin gehört deren, direkt vor Ergebnisse."
        },
        {
          type: "words", topic: "Neutrales Genitivrelativ", level: "B2/C1",
          prompt: "[neutraler Singular; Zugehörigkeit] Ordne die Wörter.",
          words: ["leer.", "geschlossen", "Museum,", "Das", "blieb", "dessen", "war,", "Eingang"],
          answer: "Das Museum, dessen Eingang geschlossen war, blieb leer.",
          rule: "Das neutrale Museum verlangt dessen; Eingang erhält keinen Artikel."
        }
      ]
    },
    "b2c1-m11-c72": {
      status: "ready",
      subtitle: "Relativpronomen mit w- und als",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Relativformen mit w- umfassen besonders was, wer sowie wo und wo(r)-Verbindungen wie worauf oder womit. Was steht nach alles, nichts, etwas, das oder nach einem gesamten vorangehenden Satz; ein konkretes neutrales Nomen verlangt dagegen das. Wo(r)-Verbindungen und Präposition plus Relativpronomen können bei Sachen oft gleichwertig sein: das Thema, über das wir sprachen / das Thema, worüber wir sprachen. Bei Personen steht Präposition plus Relativpronomen. Vor einem relativen als-Komplement bleibt als erhalten, und das Pronomen übernimmt den vom Verb verlangten Kasus.",
        merksatz: "Unbestimmter Inhalt oder ganzer Satz: was. Konkretes Nomen: das. Person: Präposition plus Relativpronomen; Sache: oft auch wo(r)-.",
        probe: "Prüfe zuerst, ob das Bezugswort konkret oder unbestimmt ist. Entscheide dann Person oder Sache und kontrolliere die Präposition. Wenn als vor dem Relativpronomen steht, bestimme den Kasus aus der Prädikativ- oder Objektkonstruktion im Relativsatz.",
        signalWords: ["alles/nichts/etwas/das + was", "konkretes neutrales Nomen + das", "Person + Präposition + Relativpronomen", "Sache + wor-/wo-Verbindung möglich", "als + Relativpronomen im passenden Kasus"],
        typicalTrap: "Was und das dürfen nicht nur nach einer abstrakten Bedeutung ausgewählt werden. Der konkrete neutrale Bezug verlangt das, während was sich auf Unbestimmtes oder einen ganzen Sachverhalt richtet. Außerdem ersetzt wor- das Relativpronomen nicht bei Personen.",
        examples: [
          { ok: "Alles, was der Zeuge sagte, passte zusammen.", bad: "Alles, das der Zeuge sagte, passte zusammen.", why: "Nach dem unbestimmten alles steht das w-Relativpronomen was." },
          { ok: "Das Protokoll, das auf dem Tisch lag, war vollständig.", bad: "Das Protokoll, was auf dem Tisch lag, war vollständig.", why: "Das konkrete neutrale Nomen Protokoll verlangt das als Relativpronomen." },
          { ok: "Die Kollegin, mit der wir sprachen, kannte den Zeitplan.", bad: "Die Kollegin, womit wir sprachen, kannte den Zeitplan.", why: "Bei der Person steht die Präposition mit dem persönlichen Relativpronomen mit der." },
          { ok: "Der Fachmann, als den sie ihn vorstellten, blieb ruhig.", bad: "Der Fachmann, als der sie ihn vorstellten, blieb ruhig.", why: "Vorstellen als verlangt hier den Akkusativ; als den ist das passende Relativkomplement." }
        ],
        tables: [
          {
            title: "w-Relativa und als",
            headers: ["Bezug", "Muster", "Kasusbezug", "Beispiel"],
            rows: [
              ["unbestimmter Inhalt", "alles/nichts/etwas + was", "aus dem Relativsatz", "alles, was stimmt"],
              ["ganzer Sachverhalt", "... , was ...", "aus dem Relativsatz", "Er kam früh, was half."],
              ["konkretes Neutrum", "Nomen + das", "aus dem Relativsatz", "das Buch, das dort lag"],
              ["Sache mit Präposition", "Präp. + Relativ / wor-", "Präposition bestimmt", "mit dem / womit"],
              ["als-Komplement", "als + Relativpronomen", "Verb bestimmt den Fall", "als den sie ihn vorstellten"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Was nach unbestimmtem Bezug", level: "B2/C1",
          prompt: "[unbestimmtes alles] Welche relative Form passt?",
          options: ["Das ist alles, das wir zur Lösung brauchen.", "Das ist alles, was wir zur Lösung brauchen.", "Das ist alles, womit wir zur Lösung brauchen.", "Das ist alles, wo wir zur Lösung brauchen."],
          correct: 1,
          rule: "Nach dem unbestimmten alles steht was."
        },
        {
          type: "gap", topic: "Präposition und Person", level: "B2/C1",
          prompt: "[Person; Präposition mit Relativpronomen] Die Kollegin, mit ___ wir sprachen, kannte den Zeitplan.",
          answer: "der",
          rule: "Mit verlangt Dativ; bei einer femininen Person heißt das Relativpronomen der."
        },
        {
          type: "words", topic: "Worin als Relativadverb", level: "B2/C1",
          prompt: "[Sache; ortsbezogene wo(r)-Form] Ordne die Wörter.",
          words: ["verschlossen.", "Akte", "Das", "Büro,", "lag,", "worin", "war", "die"],
          answer: "Das Büro, worin die Akte lag, war verschlossen.",
          rule: "Worin bezieht sich auf das Büro und bildet die w-haltige Ortsangabe."
        }
      ]
    }
  },
  partnerseiten: {
    "b2c1-m11": {
      number: 9,
      title: "Relativsätze – Gemeinsam einen Kriminalfall lösen",
      prompt: "Löst allein oder zu zweit einen erfundenen Kriminalfall mit zwei Rollen: Rolle A ordnet Zeit, Zweck und Zeugenaussagen, während Rolle B Hinweise über Personen, Gegenstände und Orte als Relativsätze formuliert. Wechselt nach jedem Hinweis die Rollen. Bei Einzelarbeit schreibt ihr zunächst beide Rollen getrennt auf und prüft danach jeden Kasus, jeden Genitivbezug und jede w-Form selbst.",
      prompts: [
        "Erstellt drei Personenprofile mit Relativpronomen im Nominativ, Akkusativ und Dativ und weist jedem Profil ein Tatmotiv zu.",
        "Formuliert vier Beweisstücke mit dessen oder deren und bezeichnet sofort den Antezedenten, damit kein zusätzlicher Artikel entsteht.",
        "Verbindet zwei Zeugenaussagen mit damit oder um zu; erklärt außerdem, ob die Subjekte gleich oder verschieden sind.",
        "Beschreibt den Fundort mit was, das, wo oder wor- und entscheidet, ob sich der Bezug auf eine Person, Sache oder Aussage richtet."
      ],
      redemittel: [
        "Der Zeuge, der am Fenster stand, sah eine helle Gestalt.",
        "Die Person, die wir befragt haben, nennt keine Uhrzeit.",
        "Dem Ermittler, dem die Tasche gehörte, fehlt ein Dokument.",
        "Die Spur, deren Herkunft ungeklärt ist, führt zum Büro.",
        "Das Auto, dessen Kennzeichen verwischt war, stand am Bahnhof.",
        "Alles, was wir bisher wissen, spricht gegen den Verdächtigen.",
        "Das Protokoll, das geöffnet war, enthält eine neue Seite.",
        "Der Raum, worin der Schlüssel lag, blieb verschlossen.",
        "Die Zeugin, mit der wir sprachen, erkannte eine Stimme.",
        "Wir notieren die Hinweise, damit beide Versionen miteinander vergleichbar sind."
      ]
    }
  }
});

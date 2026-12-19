(window.B2C1_PACKS = window.B2C1_PACKS || []).push({
  id: "p10",
  chapters: {
    "b2c1-m04-c26": {
      status: "ready",
      subtitle: "Präpositionen der Redewiedergabe und Referenz",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Bei Redewiedergabe markieren Präpositionen die Quelle oder die Person, auf deren Aussage man sich stützt. Laut kann mit Dativ oder Genitiv verbunden werden; im Genitiv Singular ist laut des Berichts ebenso möglich wie im Dativ laut dem Bericht. Zufolge steht als Postposition mit Dativ: den Prognosen zufolge. Gemäß und nach verbinden sich mit Dativ, etwa gemäß den Vorgaben oder nach Ansicht der Expertin. Für Referenzen bezeichnen bezüglich und hinsichtlich + Genitiv einen thematischen Bezug. In Bezug auf und im Hinblick auf regieren dagegen den Akkusativ. Die Formulierungen was etwas betrifft oder was etwas angeht sind verbale Paraphrasen mit Akkusativbezug.",
        merksatz: "Redewiedergabe nennt die Quelle; Referenz nennt den Gegenstand. Prüfe bei beiden vor allem Position und Rektion.",
        probe: "Entscheide zuerst, ob eine Quelle, Meinung oder ein Bezugsthema genannt wird. Suche dann die Präposition als Ganzes: zufolge steht hinter dem Dativ, während in Bezug auf und im Hinblick auf vor dem Akkusativ stehen. Bei laut sind Genitiv und Dativ in passenden Kontexten möglich.",
        signalWords: ["laut + Dativ/Genitiv", "den Angaben zufolge", "nach Angaben", "gemäß + Dativ", "bezüglich/hinsichtlich + Genitiv", "in Bezug auf/im Hinblick auf + Akkusativ"],
        typicalTrap: "Zufolge darf in der Dativkonstruktion nicht einfach vorangestellt werden: den Daten zufolge ist klar, zufolge den Daten dagegen markiert. Bezüglich verlangt den Genitiv, während in Bezug auf den Akkusativ verlangt; beide drücken aber einen ähnlichen Bezug aus.",
        examples: [
          { ok: "Den ersten Zahlen zufolge steigt der Umsatz.", bad: "Zufolge den ersten Zahlen steigt der Umsatz.", why: "Zufolge steht hier nach der Dativergänzung." },
          { ok: "Nach Angaben der Leitung beginnt die Umstellung morgen.", bad: "Nach Angaben die Leitung beginnt die Umstellung morgen.", why: "Nach Angaben regiert die nachfolgende Dativform der Leitung." },
          { ok: "Gemäß den Vorgaben wird das Verfahren protokolliert.", bad: "Gemäß die Vorgaben wird das Verfahren protokolliert.", why: "Gemäß verlangt den Dativ den Vorgaben." },
          { ok: "Bezüglich des Zeitplans bestehen noch Fragen.", bad: "Bezüglich den Zeitplan bestehen noch Fragen.", why: "Bezüglich regiert den Genitiv des Zeitplans." },
          { ok: "In Bezug auf den Entwurf fehlen zwei Quellen.", bad: "In Bezug auf dem Entwurf fehlen zwei Quellen.", why: "In Bezug auf verlangt den Akkusativ den Entwurf." }
        ],
        tables: [
          {
            title: "Quellen und Redewiedergabe",
            headers: ["Ausdruck", "Position", "Kasus", "Wirkung"],
            rows: [
              ["laut", "vorangestellt", "Dativ oder Genitiv", "Quelle knapp nennen"],
              ["zufolge", "meist nachgestellt", "Dativ", "Angabe einer Quelle folgen"],
              ["nach", "vorangestellt", "Dativ", "nach Angaben/Ansicht"],
              ["gemäß", "vorangestellt", "Dativ", "Vorgabe oder Regel nennen"],
              ["was ... betrifft", "verbale Fassung", "Akkusativbezug", "Thema einleiten"]
            ]
          },
          {
            title: "Referenz auf ein Thema",
            headers: ["Ausdruck", "Kasus", "Muster", "Kontrast"],
            rows: [
              ["bezüglich", "Genitiv", "bezüglich des Vertrags", "formal und kompakt"],
              ["hinsichtlich", "Genitiv", "hinsichtlich der Kosten", "Aspekt benennen"],
              ["in Bezug auf", "Akkusativ", "in Bezug auf den Vertrag", "ganze Mehrwortpräposition"],
              ["im Hinblick auf", "Akkusativ", "im Hinblick auf die Folgen", "Perspektive oder Absicht"],
              ["was ... angeht", "Akkusativbezug", "Was die Kosten angeht, ...", "verbale Paraphrase"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "zufolge", level: "C1",
          prompt: "[Redewiedergabe; Postposition] Welche Fassung ist korrekt?",
          options: ["Den Unterlagen zufolge ändert sich der Termin.", "Zufolge die Unterlagen ändert sich der Termin.", "Den Unterlagen gemäß zufolge ändert sich der Termin.", "Die Unterlagen zufolge ändern sich der Termin."],
          correct: 0,
          rule: "Die Postposition zufolge folgt dem Dativ Plural den Unterlagen."
        },
        {
          type: "mc", topic: "bezüglich und in Bezug auf", level: "C1",
          prompt: "[Referenz; Kasuskontrast] Welche Variante verbindet Ausdruck und Kasus richtig?",
          options: ["Bezüglich den Antrag bleibt die Prüfung offen.", "In Bezug auf den Antrag bleibt die Prüfung offen.", "In Bezug auf dem Antrag bleibt die Prüfung offen.", "Bezüglich der Antrag bleibt die Prüfung offen."],
          correct: 1,
          rule: "In Bezug auf regiert Akkusativ; in Bezug auf den Antrag ist korrekt."
        },
        {
          type: "mc", topic: "gemäß", level: "C1",
          prompt: "[Quelle als Vorgabe] Welche Form drückt die Bindung an die Regeln aus?",
          options: ["Die Frist wird gemäß die Regeln verkürzt.", "Die Frist wird gemäß der Regeln verkürzt.", "Die Frist wird gemäß den Regeln verkürzt.", "Die Frist wird gemäß von den Regeln verkürzt."],
          correct: 2,
          rule: "Gemäß verlangt Dativ Plural: gemäß den Regeln."
        },
        {
          type: "mc", topic: "laut", level: "C1",
          prompt: "[Redewiedergabe; Quelle] Welche Aussage ist grammatisch korrekt?",
          options: ["Laut die Sprecherin gilt die neue Fassung sofort.", "Laut der Sprecherin gilt die neue Fassung sofort.", "Laut den Sprecherin gilt die neue Fassung sofort.", "Laut von der Sprecherin gilt die neue Fassung sofort."],
          correct: 1,
          rule: "Laut + Dativ ist korrekt: laut der Sprecherin."
        },
        {
          type: "mc", topic: "hinsichtlich", level: "C1",
          prompt: "[Referenz; Genitiv] Welche Ergänzung passt nach hinsichtlich?",
          options: ["hinsichtlich dem Folgekosten", "hinsichtlich die Folgekosten", "hinsichtlich der Folgekosten", "hinsichtlich den Folgekosten"],
          correct: 2,
          rule: "Hinsichtlich regiert Genitiv Plural: hinsichtlich der Folgekosten."
        },
        {
          type: "mc", topic: "verbal paraphrasieren", level: "C1",
          prompt: "[Themenbezug] Welche verbale Paraphrase entspricht bezüglich der Haftung?",
          options: ["Was der Haftung angeht, bleibt die Lage offen.", "Was mit der Haftung betrifft, bleibt die Lage offen.", "Was auf die Haftung angeht, bleibt die Lage offen.", "Was die Haftung angeht, bleibt die Lage offen."],
          correct: 3,
          rule: "Was die Haftung anbelangt paraphrasiert den Bezug auf die Haftung."
        },
        {
          type: "gap", topic: "nach Angaben", level: "C1",
          prompt: "[Redewiedergabe; Genitiv] Nach Ansicht ___ Vorsitzenden ist die Mehrheit stabil.",
          answer: "des",
          rule: "Nach Ansicht kann einen Genitiv im nachgestellten Bezug tragen: Ansicht des Vorsitzenden."
        },
        {
          type: "gap", topic: "Postposition zufolge", level: "C1",
          prompt: "[Redewiedergabe; nachgestellte Präposition] Den Meldungen ___ verzögert sich die Prüfung.",
          answer: "zufolge",
          rule: "Zufolge steht als Postposition hinter dem Dativ den Meldungen."
        },
        {
          type: "gap", topic: "im Hinblick auf", level: "C1",
          prompt: "[Referenz; Akkusativ Neutrum] Im Hinblick auf ___ Budget bleibt das Ergebnis offen.",
          answer: "das",
          rule: "Im Hinblick auf verlangt Akkusativ Neutrum: das Budget."
        },
        {
          type: "words", topic: "Quelle mit laut", level: "C1",
          prompt: "Ordne die Wörter. Beginne mit: „Laut dem Bericht“.",
          words: ["die", "Bericht", "Frist.", "Laut", "verlängert", "sich", "dem"],
          answer: "Laut dem Bericht verlängert sich die Frist.",
          rule: "Laut kennzeichnet im Dativ die Quelle des Berichts."
        },
        {
          type: "words", topic: "Postposition zufolge", level: "C1",
          prompt: "Ordne die Wörter. Beginne mit: „Den Experten“.",
          words: ["bleibt", "Experten", "zufolge", "Den", "der", "stabil.", "Markt"],
          answer: "Den Experten zufolge bleibt der Markt stabil.",
          rule: "Zufolge steht hinter den Experten im Dativ."
        },
        {
          type: "words", topic: "Referenz mit Genitiv", level: "C1",
          prompt: "Ordne die Wörter. Beginne mit: „Bezüglich der Kosten“.",
          words: ["weitere", "Kosten", "der", "Prüfungen", "Bezüglich", "sind", "nötig."],
          answer: "Bezüglich der Kosten sind weitere Prüfungen nötig.",
          rule: "Bezüglich regiert den Genitiv der Kosten."
        },
        {
          type: "words", topic: "Referenz mit Akkusativ", level: "C1",
          prompt: "Ordne die Wörter. Beginne mit: „In Bezug auf“.",
          words: ["Überarbeitung", "Bezug", "auf", "darf", "nicht", "In", "Plan", "den", "warten.", "die"],
          answer: "In Bezug auf den Plan darf die Überarbeitung nicht warten.",
          rule: "In Bezug auf verlangt Akkusativ; der kontextuell korrekte Satz lautet in Bezug auf den Plan."
        }
      ]
    },
    "b2c1-m04-c27": {
      status: "ready",
      subtitle: "Präpositionen mit verschiedenen Positionen",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Einige Präpositionen können vor oder hinter ihrer Ergänzung stehen. Bei Personalpronomen ist die Postposition eindeutig: mir gegenüber, ihnen zufolge, meiner Person zuliebe. Um ... willen umschließt ein Nomen oder Pronomen im Genitiv. Von ... an, von ... auf, von ... aus und von ... her sind Zirkumpositionen, die Anfang und Richtung oder Herkunft markieren. Entlang steht postpositioniert mit Akkusativ, kann aber auch vorangestellt erscheinen; dann ist im modernen Gebrauch Genitiv oder Dativ möglich. Entgegen, gegenüber und gemäß erlauben je nach Ergänzung unterschiedliche Positionen. Bei einem Vollnomen sind gegenüber dem Rathaus und dem Rathaus gegenüber beide möglich.",
        merksatz: "Bei Positionspräpositionen folgt die Kasusform aus der ganzen Konstruktion; Pronomen und eckige Positionshinweise klären die Wortfolge.",
        probe: "Markiere zuerst die beiden Teile einer Zirkumposition. Prüfe anschließend, ob die Präposition sicher vor, sicher nach oder auf beiden Seiten der Ergänzung steht. Bei entlang entscheide zwischen postpositioniertem Akkusativ und vorangestelltem Genitiv oder Dativ; bei gegenüber mit Vollnomen gelten beide Reihenfolgen.",
        signalWords: ["Postposition: zufolge/zuliebe", "Zirkumposition: um ... willen", "von ... an/auf/aus/her", "mir gegenüber", "entlang + Akkusativ hinter dem Nomen", "entgegen/gemäß"],
        typicalTrap: "Nicht jede beidseitige Lesart ist ein Fehler. Gegenüber mit Vollnomen kann davor oder dahinter stehen, und vorangestelltes entlang kann mit Genitiv oder Dativ vorkommen. Wenn eine Aufgabe die Postposition meint, muss dies durch Pronomen oder die Markierung [Postposition] eindeutig sein.",
        examples: [
          { ok: "Dem Verein zuliebe übernimmt sie die Aufgabe.", bad: "Zuliebe den Verein übernimmt sie die Aufgabe.", why: "Zuliebe ist hier eine Postposition mit Dativ." },
          { ok: "Um der Klarheit willen nennen wir die Quelle.", bad: "Um die Klarheit willen nennen wir die Quelle.", why: "Um ... willen bildet eine Genitiv-Zirkumposition." },
          { ok: "Von diesem Antrag an gilt die neue Frist.", bad: "Von diesem Antrag gilt an die neue Frist.", why: "Die Zirkumposition ist von diesem Antrag an." },
          { ok: "Den Fluss entlang führt ein schmaler Weg.", bad: "Den Fluss entlang führt einen schmalen Weg.", why: "Nachgestelltes entlang verlangt den Akkusativ den Fluss." },
          { ok: "Mir gegenüber stand die Sprecherin.", bad: "Gegenüber mich stand die Sprecherin.", why: "Bei Pronomen ist mir gegenüber die postpositionierte Dativform." }
        ],
        tables: [
          {
            title: "Post- und Zirkumpositionen",
            headers: ["Typ", "Form", "Kasus", "Bedeutung"],
            rows: [
              ["Postposition", "ihnen zufolge", "Dativ", "Quelle"],
              ["Postposition", "dem Team zuliebe", "Dativ", "zu jemandes Gefallen"],
              ["Postposition", "der Ehre halber", "Genitiv", "um des Ansehens willen"],
              ["Zirkumposition", "um des Friedens willen", "Genitiv", "zugunsten eines Ziels"],
              ["Zirkumposition", "von hier aus", "Dativ", "Ausgangspunkt"]
            ]
          },
          {
            title: "Variable Position",
            headers: ["Präposition", "vorangestellt", "nachgestellt", "eindeutiger Test"],
            rows: [
              ["gegenüber", "gegenüber dem Rathaus", "dem Rathaus gegenüber", "mir gegenüber"],
              ["entlang", "entlang des Flusses / dem Fluss", "den Fluss entlang", "[Postposition] + Akk."],
              ["gemäß", "gemäß den Regeln", "den Regeln gemäß", "formeller Dativ"],
              ["entgegen", "entgegen der Annahme", "der Annahme entgegen", "Gegenmeinung"],
              ["von ... an", "nur zirkumpositioniert", "—", "von diesem Datum an"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "zuliebe", level: "B2/C1",
          prompt: "[Postposition] Welche Fassung ist wortstellungsfest?",
          options: ["Den Kindern zuliebe bleibt die Bibliothek offen.", "Zuliebe die Kindern bleibt die Bibliothek offen.", "Der Kinder zuliebe bleibt die Bibliothek offen.", "Den Kindern für zuliebe bleibt die Bibliothek offen."],
          correct: 0,
          rule: "Zuliebe folgt dem Dativ den Kindern als Postposition."
        },
        {
          type: "mc", topic: "um willen", level: "C1",
          prompt: "[Zirkumposition; Genitiv Femininum] Welche Ergänzung vervollständigt: Um ___ Wahrheit willen?",
          options: ["den", "der", "dem", "die"],
          correct: 1,
          rule: "Bei um ... willen steht die eingeschlossene Ergänzung im Genitiv; hier ist der richtig."
        },
        {
          type: "mc", topic: "von an", level: "B2/C1",
          prompt: "[Zirkumposition] Welche Form bildet die zeitliche Grenze?",
          options: ["Von diesem Montag an gilt der neue Plan.", "Von diesem Montag gilt an der neue Plan.", "An von diesem Montag gilt der neue Plan.", "Von an diesem Montag gilt der neue Plan."],
          correct: 0,
          rule: "Von diesem Montag an bildet die vollständige Zirkumposition."
        },
        {
          type: "mc", topic: "gegenüber", level: "B2/C1",
          prompt: "[Postposition mit Pronomen] Welche Wortfolge ist eindeutig?",
          options: ["Gegenüber mich saß die Expertin.", "Mich gegenüber saß die Expertin.", "Mir gegenüber saß die Expertin.", "Gegenüber mir saß mir die Expertin."],
          correct: 2,
          rule: "Bei der prononominalen Postposition lautet die Dativergänzung mir."
        },
        {
          type: "mc", topic: "entlang", level: "C1",
          prompt: "[Vorangestellte Form; Genitiv] Welche Fassung ist im modernen Gebrauch möglich?",
          options: ["Den langen Tunnel entlang fahren wir.", "Entlang dem langen Tunnel den fahren wir.", "Entlang des langen Tunnels fahren wir.", "Entlang der lange Tunnel fahren wir."],
          correct: 2,
          rule: "Vorangestelltes entlang kann mit Genitiv stehen: entlang des langen Tunnels."
        },
        {
          type: "mc", topic: "von aus", level: "B2/C1",
          prompt: "[Zirkumposition; Ausgangspunkt] Welche Variante beschreibt den Blickpunkt?",
          options: ["Aus von dem Hügel sehen wir die Stadt.", "Von dem Hügel sehen wir aus die Stadt.", "Von aus dem Hügel sehen wir die Stadt.", "Von diesem Hügel aus sehen wir die Stadt."],
          correct: 3,
          rule: "Von diesem Hügel aus bildet die Zirkumposition für den Ausgangspunkt."
        },
        {
          type: "gap", topic: "um willen", level: "C1",
          prompt: "[Zirkumposition; Genitiv] Um ___ guten Ordnung willen werden Belege archiviert.",
          answer: "der",
          rule: "Die Genitivergänzung in um ... willen lautet bei Femininum Singular der guten Ordnung."
        },
        {
          type: "gap", topic: "entlang postposed", level: "C1",
          prompt: "[Postposition; Akkusativ] Die Gruppe ging ___ Kanal entlang.",
          answer: "den",
          rule: "Nachgestelltes entlang regiert Akkusativ Maskulinum: den Kanal entlang."
        },
        {
          type: "gap", topic: "gemäß", level: "C1",
          prompt: "[Postposition; Dativ] Den neuen Richtlinien ___ wird der Antrag geprüft.",
          answer: "gemäß",
          rule: "Gemäß kann hier nach dem Dativ stehen: den neuen Richtlinien gemäß."
        },
        {
          type: "words", topic: "um willen", level: "C1",
          prompt: "Ordne die Wörter. Beginne mit: „Um der Genauigkeit“.",
          words: ["prüfen", "willen", "Daten", "zweimal.", "Um", "der", "Genauigkeit", "wir", "die"],
          answer: "Um der Genauigkeit willen prüfen wir die Daten zweimal.",
          rule: "Um der Genauigkeit willen ist die Genitiv-Zirkumposition."
        },
        {
          type: "words", topic: "von aus", level: "B2/C1",
          prompt: "Ordne die Wörter. Beginne mit: „Von dieser Brücke“.",
          words: ["aus", "Brücke", "Blick.", "dieser", "Von", "öffnet", "sich", "der"],
          answer: "Von dieser Brücke aus öffnet sich der Blick.",
          rule: "Von dieser Brücke aus bildet die Zirkumposition für den Ausgangspunkt."
        },
        {
          type: "words", topic: "Pronomen gegenüber", level: "B2/C1",
          prompt: "Ordne die Wörter. Beginne mit: „Ihm gegenüber“.",
          words: ["offen.", "sprach", "Ihm", "gegenüber", "die", "Expertin", "ganz"],
          answer: "Ihm gegenüber sprach die Expertin ganz offen.",
          rule: "Ihm gegenüber ist die eindeutige pronomenbezogene Postposition."
        },
        {
          type: "words", topic: "von her", level: "B2/C1",
          prompt: "Ordne die Wörter. Beginne mit: „Von der Theorie“.",
          words: ["wirkt", "her", "Ansatz", "der", "der", "überzeugend.", "Von", "Theorie"],
          answer: "Von der Theorie her wirkt der Ansatz überzeugend.",
          rule: "Von der Theorie her markiert den Ausgangspunkt der Bewertung."
        }
      ]
    },
    "b2c1-m04-c28": {
      status: "ready",
      subtitle: "„Sprechende“ Präpositionen",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Sprechende Präpositionen tragen ihre Kernbedeutung oft noch sichtbar in Wortbestandteilen, die auf Nomen, Verben oder Adjektive zurückgehen. Angesichts und aufgrund nennen ein Gewicht oder eine Grundlage; infolge markiert eine Folge, mangels einen Mangel und zwecks einen Zweck. Mittels oder mithilfe benennen ein Mittel, während anhand auf eine Orientierungsquelle verweist. Seitens ordnet eine Aussage einer Seite oder Institution zu. Abzüglich und zuzüglich bezeichnen die Subtraktion oder Addition, ungeachtet das bewusste Nichtbeachten. Zugunsten und zulasten ordnen eine Wirkung als Vorteil oder Nachteil zu. Dank, kraft und anlässlich sind ebenfalls formal konnotierte Präpositionen. Varianten wie aufgrund/auf Grund und mithilfe/mit Hilfe sind beide orthografisch möglich.",
        merksatz: "Löse sprechende Präpositionen zuerst über ihre Bedeutung auf; kontrolliere danach die strenge Genitivrektion.",
        probe: "Frage, ob Zweck, Mittel, Ursache, Mangel, Ausgangsquelle oder betroffene Seite ausgedrückt wird. Ersetze die Präposition probeweise durch eine transparente Paraphrase. Bei angesichts, anlässlich, infolge, ungeachtet und zwecks ist im C1-Gebrauch besonders der Genitiv zu sichern; dank kann je nach Form mit Dativ oder Genitiv vorkommen.",
        signalWords: ["mangels = wegen fehlender X", "mittels = mit dem Mittel X", "zwecks = zum Zweck X", "seitens = von der Seite X", "angesichts/anlässlich/infolge/ungeachtet/zwecks + Genitiv"],
        typicalTrap: "Mangels bedeutet nicht mit Hilfe, und mittels bedeutet nicht zum Zweck. Dank darf bei einer Bedeutungsaufgabe nicht pauschal als reine Dativprägung gegen den Genitiv ausgespielt werden; entscheidend ist hier vor allem die positive Begründung.",
        examples: [
          { ok: "Mangels geeigneter Belege bleibt die These offen.", bad: "Mittels geeigneter Belege bleibt die These offen.", why: "Der fehlende Belegbestand verlangt mangels, nicht das Mittel mittels." },
          { ok: "Mittels eines Sonderverfahrens wird der Fall geklärt.", bad: "Mangels eines Sonderverfahrens wird der Fall geklärt.", why: "Mittels nennt das verwendete Verfahren." },
          { ok: "Zwecks besserer Vergleichbarkeit wird die Skala normiert.", bad: "Zwecks bessere Vergleichbarkeit wird die Skala normiert.", why: "Zwecks regiert hier Genitiv." },
          { ok: "Seitens der Hochschule erfolgte eine kurze Stellungnahme.", bad: "Seitens die Hochschule erfolgte eine kurze Stellungnahme.", why: "Seitens ist hier mit Genitiv verbunden." },
          { ok: "Anlässlich des Jubiläums findet ein Kolloquium statt.", bad: "Anlässlich dem Jubiläum findet ein Kolloquium statt.", why: "Anlässlich verlangt Genitiv." }
        ],
        tables: [
          {
            title: "Bedeutung sichtbar machen",
            headers: ["Präposition", "Kernfrage", "präzise Paraphrase", "Beispiel"],
            rows: [
              ["mangels", "Was fehlt?", "wegen des Mangels an", "mangels Geldes"],
              ["mittels", "Womit?", "mit Hilfe von", "mittels Verfahren"],
              ["zwecks", "Zu welchem Zweck?", "zum Zweck von", "zwecks Prüfung"],
              ["seitens", "Von welcher Seite?", "von Seiten", "seitens des Amts"],
              ["anhand", "Woran orientiert?", "auf Grundlage von", "anhand der Daten"]
            ]
          },
          {
            title: "Richtung, Menge und Wirkung",
            headers: ["Ausdruck", "Bedeutung", "Kasusrahmen", "Gegenprobe"],
            rows: [
              ["abzüglich/zuzüglich", "minus/plus", "Genitiv", "abziehen/addieren"],
              ["ungeachtet", "trotz/ohne Beachtung", "Genitiv", "Bewertung bleibt"],
              ["zugunsten/zulasten", "Vorteil/Nachteil", "Genitiv", "Wem wird es verbucht?"],
              ["infolge", "Folge/Resultat", "Genitiv", "was folgt daraus?"],
              ["kraft/anlässlich", "auf Basis/bei Anlass", "Genitiv", "Rechtsbasis/Ereignis"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "mangels versus mittels", level: "C1",
          prompt: "[Bedeutung: fehlende Ressource] Welche Präposition passt?",
          options: ["Mangels belastbarer Daten endet die Analyse.", "Mittels belastbarer Daten endet die Analyse.", "Zwecks belastbarer Daten endet die Analyse.", "Seitens belastbarer Daten endet die Analyse."],
          correct: 0,
          rule: "Mangels drückt den Mangel an belastbaren Daten aus."
        },
        {
          type: "mc", topic: "mittels", level: "C1",
          prompt: "[Bedeutung: Mittel] Welche Ergänzung nennt das verwendete Verfahren?",
          options: ["Zwecks eines Filters wird das Rauschen geprüft.", "Mittels eines Filters wird das Rauschen entfernt.", "Mangels eines Filters wird das Rauschen entfernt.", "Seitens eines Filters wird das Rauschen entfernt."],
          correct: 1,
          rule: "Mittels eines Filters nennt den instrumentellen Weg."
        },
        {
          type: "mc", topic: "zwecks", level: "C1",
          prompt: "[Genitiv; Zweck] Welche Form ist korrekt?",
          options: ["Zwecks eine schnelle Klärung wird ein Ausschuss gebildet.", "Zwecks einer schnellen Klärung aus wird ein Ausschuss gebildet.", "Zwecks einer schnellen Klärung wird ein Ausschuss gebildet.", "Zwecks die schnelle Klärung wird ein Ausschuss gebildet."],
          correct: 2,
          rule: "Zwecks verlangt Genitiv: zwecks einer schnellen Klärung."
        },
        {
          type: "mc", topic: "ungeachtet", level: "C1",
          prompt: "[Genitiv; Nichtbeachtung] Welche Fassung ist korrekt?",
          options: ["Ungeachtet die Einwände bleibt der Termin bestehen.", "Ungeachtet den Einwänden bleibt der Termin bestehen.", "Ungeachtet dem Einwand bleibt der Termin bestehen.", "Ungeachtet der Einwände bleibt der Termin bestehen."],
          correct: 3,
          rule: "Ungeachtet regiert in dieser gehobenen Konstruktion Genitiv: der Einwände."
        },
        {
          type: "mc", topic: "seitens", level: "C1",
          prompt: "[Bedeutung: zuständige Seite] Welche Form ordnet die Kritik dem Ministerium zu?",
          options: ["Seitens das Ministerium kam deutliche Kritik.", "Seitens des Ministeriums kam deutliche Kritik.", "Mangels des Ministeriums kam deutliche Kritik.", "Mittels des Ministeriums kam deutliche Kritik."],
          correct: 1,
          rule: "Seitens des Ministeriums weist die Aussage einer Institution zu."
        },
        {
          type: "mc", topic: "zugunsten zulasten", level: "C1",
          prompt: "[Bedeutung: Nachteil] Welche Präposition belastet die Bewerbergruppe?",
          options: ["Zugunsten der neuen Gruppe wird gewichtet.", "Ungeachtet der neuen Gruppe wird gewichtet.", "Anhand der neuen Gruppe wird gewichtet.", "Zulasten der neuen Gruppe wird gewichtet."],
          correct: 3,
          rule: "Zulasten ordnet der Gruppe eine nachteilige Wirkung zu."
        },
        {
          type: "gap", topic: "anlässlich", level: "C1",
          prompt: "[Genitiv; konkreter Anlass] Anlässlich ___ Jubiläums wurde eine Chronik veröffentlicht.",
          answer: "des",
          rule: "Anlässlich verbindet sich in dieser Form mit Genitiv: anlässlich des Jubiläums."
        },
        {
          type: "gap", topic: "infolge", level: "C1",
          prompt: "[Genitiv; Folge] Infolge ___ starken Sturms blieben mehrere Züge stehen.",
          answer: "des",
          rule: "Infolge des starken Sturms regiert Genitiv und nennt die Ursache."
        },
        {
          type: "gap", topic: "anhands", level: "C1",
          prompt: "[Bedeutung: Orientierungsquelle; Dativ] ___ drei Beispielen erläuterte sie das Verfahren.",
          answer: "Anhand",
          rule: "Anhand ist die Präposition für eine aus Beispielen gewonnene Orientierung."
        },
        {
          type: "words", topic: "mangels", level: "C1",
          prompt: "Ordne die Wörter. Beginne mit: „Mangels klarer Quellen“.",
          words: ["Hypothese", "Mangels", "Quellen", "klarer", "bleibt", "offen.", "die"],
          answer: "Mangels klarer Quellen bleibt die Hypothese offen.",
          rule: "Mangels klarer Quellen markiert die fehlende Grundlage."
        },
        {
          type: "words", topic: "mittels", level: "C1",
          prompt: "Ordne die Wörter. Beginne mit: „Mittels einer Software“.",
          words: ["Daten", "einer", "Software", "werden", "die", "analysiert.", "Mittels"],
          answer: "Mittels einer Software werden die Daten analysiert.",
          rule: "Mittels nennt die Software als verwendetes Mittel."
        },
        {
          type: "words", topic: "abzüglich", level: "C1",
          prompt: "Ordne die Wörter. Beginne mit: „Abzüglich der Gebühren“.",
          words: ["bleibt", "Gebühren", "der", "Abzüglich", "ein", "Betrag.", "kleinerer"],
          answer: "Abzüglich der Gebühren bleibt ein kleinerer Betrag.",
          rule: "Abzüglich der Gebühren bedeutet nach Subtraktion der Gebühren."
        },
        {
          type: "words", topic: "kraft", level: "C1",
          prompt: "Ordne die Wörter. Beginne mit: „Kraft ihres Amtes“.",
          words: ["darf", "Amtes", "Kraft", "ihres", "sie", "entscheiden.", "allein"],
          answer: "Kraft ihres Amtes darf sie allein entscheiden.",
          rule: "Kraft ihres Amtes nennt die aus der Amtsbefugnis folgende Grundlage."
        }
      ]
    },
    "b2c1-m04-c29": {
      status: "ready",
      subtitle: "Bedeutungen von in, an, auf, über, unter, vor",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Die sechs Präpositionen bilden zahlreiche feste Bedeutungsgruppen. In Ruhe und in dieser Hinsicht bezeichnen Zustand oder Aspekt; in Kraft bezieht sich auf Geltung. An etwas leiden nennt den Bereich des Mangels oder Schadens, reich an nennt eine Fülle, an Gewicht verlieren ein Maß. Auf Wunsch markiert eine Bedingung oder Grundlage, auf Dauer einen Zeithorizont, auf eigene Gefahr ein Risiko. Über 100 und über Jahre hinweg nennen Maß oder Dauer, über einen Fehler staunen eine emotionale Stellung. Unter Druck beschreibt einen Zustand, unter Umständen eine Bedingung, unter anderem eine eingeschränkte Auswahl. Vor Angst nennt eine unfreiwillige Reaktion, vor Kälte schützen eine Zielgefährdung, vor allem eine Hervorhebung.",
        merksatz: "Bei abstrakter Bedeutung entscheidet die feste Kollokation stärker als eine räumliche Grundvorstellung.",
        probe: "Suche im Satz eine semantische Kategorie: Zustand, Art, Ursache, Maß, Bedingung, Schutz, Hierarchie oder Aspekt. Ordne dann die Präposition der festen Wendung zu. Bei Lücken ist die Bedeutungsangabe ebenso wichtig wie der Kasus.",
        signalWords: ["in Ruhe/in Kraft: Zustand oder Geltung", "an etwas leiden: Mangelbereich", "auf Wunsch/auf Dauer: Bedingung/Zeit", "über 100: Maß", "unter Druck/unter anderem: Zustand/Auswahl", "vor Angst/vor allem: Ursache/Hervorhebung"],
        typicalTrap: "Die räumliche Übersetzung der Präposition hilft bei festen Ausdrücken oft nicht. Reich an regiert einen Bereich des Reichtums, während an Gewicht verlieren ein Maß oder eine Menge benennt. Unter Umständen ist eine Bedingung, nicht die Lage unter einem Gegenstand.",
        examples: [
          { ok: "In dieser Hinsicht bleibt das Ergebnis offen.", bad: "Auf dieser Hinsicht bleibt das Ergebnis offen.", why: "In dieser Hinsicht ist die feste Aspektformulierung." },
          { ok: "Die Firma ist reich an Erfahrung.", bad: "Die Firma ist reich in Erfahrung.", why: "Reich an verbindet sich fest mit der Fülle an Erfahrung." },
          { ok: "Auf Wunsch des Gastes ändern wir den Plan.", bad: "In Wunsch des Gastes ändern wir den Plan.", why: "Auf Wunsch markiert die Bedingung der Änderung." },
          { ok: "Über 100 Personen meldeten sich an.", bad: "Vor 100 Personen meldeten sich an.", why: "Über 100 bezeichnet hier ein Maß oberhalb der Zahl." },
          { ok: "Unter Druck bleibt das Team handlungsfähig.", bad: "Vor Druck bleibt das Team handlungsfähig.", why: "Unter Druck ist die feste Zustandskollokation." }
        ],
        tables: [
          {
            title: "Abstrakte Bedeutungen I",
            headers: ["Präposition", "Bedeutung", "Kollokation", "Frage"],
            rows: [
              ["in", "Zustand", "in Ruhe", "In welchem Zustand?"],
              ["in", "Geltung/Aspekt", "in Kraft / in dieser Hinsicht", "Seit wann gültig?"],
              ["an", "Mangel/Bereich", "an einer Krankheit leiden", "Woran?"],
              ["an", "Maß", "an Gewicht verlieren", "Welches Maß?"],
              ["auf", "Bedingung", "auf Wunsch", "Unter welcher Bedingung?"]
            ]
          },
          {
            title: "Abstrakte Bedeutungen II",
            headers: ["Präposition", "Bedeutung", "Kollokation", "Abgrenzung"],
            rows: [
              ["auf", "Risiko/Dauer", "auf Gefahr / auf Dauer", "kein Ortsziel"],
              ["über", "Maß/Dauer", "über 100 / über Jahre", "mehr als/erstreckt"],
              ["über", "emotionale Reaktion", "über den Fehler staunen", "Reaktion auf Inhalt"],
              ["unter", "Zustand/Bedingung", "unter Druck / unter Umständen", "Situation, nicht Lage"],
              ["vor", "Ursache/Schutz/Rang", "vor Angst / vor Kälte / vor allem", "Auslöser oder Schutz"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "in", level: "C1",
          prompt: "[Aspekt] Welche Kollokation markiert den Gesichtspunkt?",
          options: ["In dieser Hinsicht ist der Vorschlag überzeugend.", "An dieser Hinsicht ist der Vorschlag überzeugend.", "Auf dieser Hinsicht ist der Vorschlag überzeugend.", "Unter dieser Hinsicht ist der Vorschlag überzeugend."],
          correct: 0,
          rule: "In dieser Hinsicht ist die feste Aspektkollokation."
        },
        {
          type: "mc", topic: "an", level: "C1",
          prompt: "[Mangelbereich] Welche Form benennt den Gegenstand des Mangels?",
          options: ["Die Untersuchung leidet in fehlenden Daten.", "Die Untersuchung leidet an fehlenden Daten.", "Die Untersuchung leidet über fehlende Daten.", "Die Untersuchung leidet unter fehlende Daten."],
          correct: 1,
          rule: "Bei leiden an nennt die Dativergänzung den betroffenen Mangelbereich."
        },
        {
          type: "mc", topic: "auf", level: "C1",
          prompt: "[Bedingung] Welche Wendung macht die Entscheidung vom Wunsch abhängig?",
          options: ["Unter Wunsch des Leiters verschieben wir den Termin.", "Über Wunsch des Leiters verschieben wir den Termin.", "Auf Wunsch des Leiters verschieben wir den Termin.", "Vor Wunsch des Leiters verschieben wir den Termin."],
          correct: 2,
          rule: "Auf Wunsch markiert die Bedingung, unter der eine Handlung erfolgt."
        },
        {
          type: "mc", topic: "über", level: "C1",
          prompt: "[Maß] Welche Fassung bezeichnet mehr als hundert Fälle?",
          options: ["An 100 Fälle wurden dokumentiert.", "Vor 100 Fälle wurden dokumentiert.", "Unter 100 Fälle wurden dokumentiert.", "Über 100 Fälle wurden dokumentiert."],
          correct: 3,
          rule: "Über 100 benennt eine Menge oberhalb der angegebenen Grenze."
        },
        {
          type: "mc", topic: "unter", level: "C1",
          prompt: "[Bedingung] Welche Kollokation bedeutet möglicherweise?",
          options: ["Unter Umständen müssen wir neu planen.", "In Umständen müssen wir neu planen.", "Vor Umständen müssen wir neu planen.", "Auf Umständen müssen wir neu planen."],
          correct: 0,
          rule: "Unter Umständen ist die feste Bedingungskollokation."
        },
        {
          type: "mc", topic: "vor", level: "C1",
          prompt: "[Schutz] Welche Form nennt das abgewehrte Kälte-Risiko?",
          options: ["Die Schicht schützt die Hände an Kälte.", "Die Schicht schützt die Hände vor Kälte.", "Die Schicht schützt die Hände unter Kälte.", "Die Schicht schützt die Hände über Kälte."],
          correct: 1,
          rule: "Vor Kälte schützen nennt die abgewehrte Ursache des Schadens."
        },
        {
          type: "gap", topic: "in", level: "C1",
          prompt: "[Zustand] Die Fachleute konnten das Problem ___ Ruhe prüfen.",
          answer: "in",
          rule: "In Ruhe ist die feste Kollokation für den ungestörten Zustand."
        },
        {
          type: "gap", topic: "an", level: "C1",
          prompt: "[Maß; Dativ] Nach der Reise hatte sie zwei Kilogramm ___ Gewicht verloren.",
          answer: "an",
          rule: "An Gewicht verlieren ist die feste Maßkollokation."
        },
        {
          type: "gap", topic: "auf", level: "C1",
          prompt: "[Dauer] ___ Dauer lässt sich die Belastung nur schwer tragen.",
          answer: "Auf",
          rule: "Auf Dauer bezeichnet eine über längere Zeit fortbestehende Wirkung."
        },
        {
          type: "words", topic: "über Dauer", level: "C1",
          prompt: "[Maß/Dauer] Ordne die Wörter. Beginne mit: „Über Jahre“.",
          words: ["System.", "Jahre", "Über", "hinweg", "prägte", "diese", "Idee", "das"],
          answer: "Über Jahre hinweg prägte diese Idee das System.",
          rule: "Über Jahre hinweg bezeichnet eine lange Dauer."
        },
        {
          type: "words", topic: "unter Druck", level: "C1",
          prompt: "[Zustand] Ordne die Wörter. Beginne mit: „Unter Druck“.",
          words: ["Team", "das", "sachlich.", "reagiert", "Unter", "Druck"],
          answer: "Unter Druck reagiert das Team sachlich.",
          rule: "Unter Druck beschreibt den belasteten Zustand des Teams."
        },
        {
          type: "words", topic: "vor Angst", level: "C1",
          prompt: "[Ursache einer Reaktion] Ordne die Wörter. Beginne mit: „Vor Angst“.",
          words: ["er", "Raum.", "den", "verließ", "Angst", "Vor", "sofort"],
          answer: "Vor Angst verließ er sofort den Raum.",
          rule: "Vor Angst nennt den unwillkürlichen Auslöser der Reaktion."
        },
        {
          type: "words", topic: "vor allem", level: "C1",
          prompt: "[Hervorhebung/Hierarchie] Ordne die Wörter. Beginne mit: „Vor allem“.",
          words: ["Entscheidung", "eine", "Stelle.", "an", "steht", "Vor", "allem", "gerechte", "erster"],
          answer: "Vor allem steht eine gerechte Entscheidung an erster Stelle.",
          rule: "Vor allem hebt die gerechte Entscheidung als wichtigsten Punkt hervor."
        }
      ]
    },
    "b2c1-m04-c30": {
      status: "ready",
      subtitle: "Bedeutungen von um, bei, von, nach, aus, mit, zu",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Diese Präpositionen tragen über die Grundbedeutung hinaus viele abstrakte Werte. Um 10 Prozent bezeichnet Veränderung oder Maß, es geht um benennt das Thema, um ein Haar fast verfehlte Ereignisse. Bei Regen und bei genauerer Betrachtung geben Umstand oder Betrachtungsrahmen an; bei Weitem steigert einen Vergleich. Von Bedeutung, von Anfang an und von Beruf ordnen Eigenschaft, Beginn oder Tätigkeit zu. Nach Maß, der Reihe nach und nach Ansicht bezeichnen Norm, Reihenfolge und Quelle. Aus Erfahrung und aus Versehen nennen Herkunft oder unbeabsichtigtes Muster; aus Angst kann ein bewusstes Motiv sein. Mit Abstand und mit Geduld nennen Intensität oder Art, mit 30 Jahren eine Zeitrelation. Zu diesem Zweck, zum Glück und im Verhältnis zu markieren Zweck, Bewertung und Vergleich. Vor Angst beschreibt eher die unwillkürliche Reaktion wie zittern; aus Angst ein bewusstes Motiv wie absagen.",
        merksatz: "Bei abstrakten Präpositionen ist die Bedeutung der ganzen Kollokation stärker als die einfache Richtungs- oder Ortslesart.",
        probe: "Bestimme die Kategorie der Wendung: Maß, Thema, Randfall, Bedingung, Betrachtung, Qualität, Reihenfolge, Herkunft, Motiv, Art oder Zweck. Prüfe dann die feste Form. Vor Angst und aus Angst sind nur dann klar, wenn unwillkürliche Reaktion und bewusstes Motiv ausdrücklich zu unterscheiden sind.",
        signalWords: ["um 10 %: Maß", "bei Regen: Bedingung", "von Bedeutung/von Beruf: Qualität/Tätigkeit", "nach Maß/der Reihe nach: Norm/Reihenfolge", "aus Erfahrung/aus Versehen: Herkunft/Unabsichtlichkeit", "mit Abstand/mit 30 Jahren: Intensität/Zeit", "zu diesem Zweck/zum Glück: Zweck/Bewertung"],
        typicalTrap: "Eine Lücke mit aus und vor darf nicht offenbleiben, wenn sowohl Motivation als auch Reaktion möglich sind. Aus Angst sagt die Person ab, ein bewusstes Motiv; vor Angst zittert sie, eine unfreiwillige Reaktion. Ebenso sind bei und unter nur bei eindeutiger Kollokation austauschbar zu prüfen.",
        examples: [
          { ok: "Die Kosten sanken um 10 Prozent.", bad: "Die Kosten sanken bei 10 Prozent.", why: "Um + Prozentangabe nennt die Veränderungsdifferenz." },
          { ok: "Bei genauerer Betrachtung stimmt die Annahme nicht.", bad: "Von genauerer Betrachtung stimmt die Annahme nicht.", why: "Bei nennt den Betrachtungsrahmen." },
          { ok: "Die Leitung ist von großer Bedeutung.", bad: "Die Leitung ist an großer Bedeutung.", why: "Von Bedeutung ist die feste Qualitätskollokation." },
          { ok: "Die Dokumente werden der Reihe nach geprüft.", bad: "Die Dokumente werden von der Reihe nach geprüft.", why: "Der Reihe nach ist die feste Reihenfolgekollokation." },
          { ok: "Aus Angst vor Fehlern sagt sie den Vortrag ab.", bad: "Vor Angst vor Fehlern sagt sie den Vortrag abs.", why: "Aus Angst nennt das bewusste Motiv des Absagens." }
        ],
        tables: [
          {
            title: "Abstrakte Kollokationen I",
            headers: ["Präposition", "Bedeutung", "Muster", "Kategorie"],
            rows: [
              ["um", "Differenz", "um 10 % steigen", "Maß"],
              ["um", "Thema/Fast", "es geht um / um ein Haar", "Referenz/Randfall"],
              ["bei", "Umstand", "bei Regen starten", "Bedingung"],
              ["bei", "Vergleich", "bei Weitem besser", "Steigerung"],
              ["von", "Qualität", "von Bedeutung sein", "Eigenschaft"]
            ]
          },
          {
            title: "Abstrakte Kollokationen II",
            headers: ["Präposition", "Bedeutung", "Muster", "Kontrast"],
            rows: [
              ["nach", "Norm/Folge/Quelle", "nach Maß / der Reihe nach / nach Ansicht", "Standard, Ordnung, Meinung"],
              ["aus", "Erfahrung/Motiv", "aus Erfahrung / aus Angst", "Herkunft oder bewusster Grund"],
              ["mit", "Art/Zeit/Distanz", "mit Geduld / mit 30 / mit Abstand", "Weise oder Verhältnis"],
              ["zu", "Zweck/Bewertung", "zu diesem Zweck / zum Glück", "Absicht oder Wertung"],
              ["vor", "unwillkürliche Ursache", "vor Angst zittern", "Kontrast: aus Angst absagen"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "um Maß", level: "C1",
          prompt: "[Maß/Differenz] Welche Präposition nennt die Veränderung?",
          options: ["Der Preis sank um zehn Prozent.", "Der Preis sank bei zehn Prozent.", "Der Preis sank nach zehn Prozent.", "Der Preis sank aus zehn Prozent."],
          correct: 0,
          rule: "Um zehn Prozent bezeichnet die Differenz zur Ausgangsgröße."
        },
        {
          type: "mc", topic: "bei Betrachtung", level: "C1",
          prompt: "[Betrachtungsrahmen] Welche Form setzt den Kontext richtig?",
          options: ["In genauerer Betrachtung bleibt nur ein Punkt.", "Bei genauerer Betrachtung bleibt nur ein Punkt.", "Von genauerer Betrachtung bleibt nur ein Punkt.", "Mit genauerer Betrachtung bleibt nur ein Punkt."],
          correct: 1,
          rule: "Bei genauerer Betrachtung nennt den Rahmen der Bewertung."
        },
        {
          type: "mc", topic: "von Bedeutung", level: "C1",
          prompt: "[Qualität] Welche Fassung bewertet die Kontinuität?",
          options: ["Die Kontinuität ist aus großer Bedeutung.", "Die Kontinuität ist nach großer Bedeutung.", "Die Kontinuität ist von großer Bedeutung.", "Die Kontinuität ist bei großer Bedeutung."],
          correct: 2,
          rule: "Von großer Bedeutung ist die feste Ausdrucksform für wichtig."
        },
        {
          type: "mc", topic: "nach Reihenfolge", level: "C1",
          prompt: "[Reihenfolge] Welche Kollokation ordnet die Prüfung linear?",
          options: ["Die Dateien werden aus der Reihe nach geprüft.", "Die Dateien werden bei der Reihe nach geprüft.", "Die Dateien werden mit der Reihe nach geprüft.", "Die Dateien werden der Reihe nach geprüft."],
          correct: 2,
          rule: "Der Reihe nach steht fest für eine geordnete Abfolge."
        },
        {
          type: "mc", topic: "aus Angst", level: "C1",
          prompt: "[Bewusstes Motiv] Welche Fassung erklärt die Absage?",
          options: ["Vor Angst vor Nebenwirkungen zitterte sie.", "Bei Angst vor Nebenwirkungen sagte sie den Termin ab.", "Vor Angst vor Nebenwirkungen sagte sie den Termin ab.", "Aus Angst vor Nebenwirkungen sagte sie den Termin ab."],
          correct: 3,
          rule: "Aus Angst vor Nebenwirkungen nennt das bewusste Motiv einer Absage."
        },
        {
          type: "mc", topic: "mit Abstand", level: "C1",
          prompt: "[Intensität/Vergleich] Welche Wendung verstärkt den Vorsprung?",
          options: ["Er gewann nach Abstand.", "Er gewann aus Abstand.", "Er gewann von Abstand.", "Er gewann mit Abstand."],
          correct: 3,
          rule: "Mit Abstand ist die feste Intensivierung eines deutlichen Vorsprungs."
        },
        {
          type: "gap", topic: "bei Umstand", level: "C1",
          prompt: "[Bedingung] ___ starkem Regen verschob der Verein das Finale.",
          answer: "Bei",
          rule: "Bei starkem Regen nennt die äußere Bedingung."
        },
        {
          type: "gap", topic: "mit Art", level: "C1",
          prompt: "[Art und Weise] Sie löste den Konflikt ___ großer Geduld.",
          answer: "mit",
          rule: "Mit großer Geduld ist die feste Adverbialform der Art und Weise."
        },
        {
          type: "gap", topic: "zu Zweck", level: "C1",
          prompt: "[Zweck] ___ diesem Zweck wurde ein zusätzlicher Raum reserviert.",
          answer: "Zu",
          rule: "Zu diesem Zweck nennt die beabsichtigte Funktion."
        },
        {
          type: "words", topic: "um Thema", level: "C1",
          prompt: "[Thema] Ordne die Wörter. Beginne mit: „In dem Vortrag“.",
          words: ["geht", "Vertrauen.", "um", "es", "Vortrag", "dem", "In"],
          answer: "In dem Vortrag geht es um Vertrauen.",
          rule: "Es geht um benennt das zentrale Thema."
        },
        {
          type: "words", topic: "von Anfang", level: "C1",
          prompt: "[Zeitlicher Beginn] Ordne die Wörter. Beginne mit: „Von Anfang“.",
          words: ["klar.", "war", "Ziel", "Anfang", "an", "das", "Von"],
          answer: "Von Anfang an war das Ziel klar.",
          rule: "Von Anfang an bezeichnet den unveränderten Beginn."
        },
        {
          type: "words", topic: "nach Ansicht", level: "C1",
          prompt: "[Quelle/Meinung] Ordne die Wörter. Beginne mit: „Nach Ansicht“.",
          words: ["Versuch", "Ansicht", "Nach", "zuverlässig.", "ist", "des", "Teams", "der"],
          answer: "Nach Ansicht des Teams ist der Versuch zuverlässig.",
          rule: "Nach Ansicht kennzeichnet die bewertende Quelle."
        },
        {
          type: "words", topic: "aus Erfahrung", level: "C1",
          prompt: "[Erfahrung als Quelle] Ordne die Wörter. Beginne mit: „Aus Erfahrung“.",
          words: ["spricht", "sie", "Erfahrung", "Aus", "vorsichtig."],
          answer: "Aus Erfahrung spricht sie vorsichtig.",
          rule: "Aus Erfahrung benennt die Quelle, aus der die Aussage gewonnen wird."
        }
      ]
    }
  }
});

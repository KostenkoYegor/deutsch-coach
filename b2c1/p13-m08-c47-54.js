(window.B2C1_PACKS = window.B2C1_PACKS || []).push({
  id: "p13",
  chapters: {
    "b2c1-m08-c47": {
      status: "ready",
      subtitle: "Genusregeln",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Suffixe geben oft eine verlässliche Genushilfe: Wörter auf -ung, -heit, -keit, -schaft, -tion, -tät, -ik, -ei und -in sind feminin; -ling, -ig, -or, -ismus, -ent und -ant kennzeichnen häufig maskuline Nomen; -chen, -lein, -ment, -um und -tum oft neutrale. Das Genus muss trotzdem mit dem Wort gelernt werden, weil Ausnahmen vorkommen. Merke besonders die Nacht, das Bier, die Kenntnis und der Irrtum.",
        merksatz: "Suffixregeln helfen bei neuen Nomen, ersetzen aber bei Ausnahmen das Wörterbuchlernen nicht.",
        probe: "Bestimme zuerst die sichtbare Endung, ordne sie einer Suffixgruppe zu und prüfe danach bekannte Ausnahmen. Vergleiche nicht Wörter mit Duden-zugelassenem doppeltem Genus, sondern lerne hier nur eindeutige Fälle.",
        signalWords: ["-ung, -heit, -keit, -schaft: die", "-ling, -ig, -ismus, -or: der", "-chen, -lein, -um, -ment: das", "die Nacht / das Bier: Ausnahmen", "der Irrtum: Ausnahmen zu -um/-tum"],
        typicalTrap: "Die Endung -tum führt nicht immer zu Neutrum: der Irrtum ist maskulin. Auch kurze Ausnahmen wie die Nacht und die Kenntnis darfst du nicht allein aus ihrer Lautform ableiten.",
        examples: [
          { ok: "Die Bedeutung dieses Begriffs ist eindeutig.", bad: "Der Bedeutung dieses Begriffs ist eindeutig.", why: "-ung bildet ein feminines Nomen: die Bedeutung." },
          { ok: "Der Lehrling arbeitet heute im Lager.", bad: "Das Lehrling arbeitet heute im Lager.", why: "Nomen auf -ling sind maskulin." },
          { ok: "Das Mädchen wartet vor dem Museum.", bad: "Der Mädchen wartet vor dem Museum.", why: "-chen macht das Nomen neutral." },
          { ok: "Die Kenntnis der Regeln ist hilfreich.", bad: "Das Kenntnis der Regeln ist hilfreich.", why: "Die Kenntnis ist eine feste Ausnahme und feminin." }
        ],
        tables: [
          {
            title: "Genustypische Suffixe",
            headers: ["Suffixgruppe", "Genus", "Beispiele", "Ausnahmehinweis"],
            rows: [
              ["-ung, -heit, -keit, -schaft, -tion, -tät, -ik, -ei, -in", "die", "die Leitung, die Freiheit", "Artikel mitlernen"],
              ["-ling, -ig, -or, -ismus, -ent, -ant", "der", "der Frühling, der Motor", "einzelne Ausnahmen möglich"],
              ["-chen, -lein, -ment, -um", "das", "das Häuschen, das Museum", "der Irrtum weicht ab"],
              ["-nis, -sal, kurze Grundwörter", "uneinheitlich", "die Kenntnis, das Signal", "keine sichere Regel"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Suffix und Genus", level: "B2",
          prompt: "[Suffixregel] Welcher Artikel passt zum Nomen eindeutiger Suffixregel?",
          options: ["die Leistung der Arbeitsgruppe", "der Leistung der Arbeitsgruppe", "das Leistung der Arbeitsgruppe", "den Leistung der Arbeitsgruppe"],
          correct: 0,
          rule: "Leistung endet auf -ung und ist feminin."
        },
        {
          type: "gap", topic: "Maskulines Suffix", level: "B2",
          prompt: "[Genusregel: -ling] ___ Lehrling erklärt den Ablauf ruhig.",
          answer: "Der",
          rule: "Nomen auf -ling sind maskulin: der Lehrling."
        },
        {
          type: "words", topic: "Feste Ausnahme", level: "B2",
          prompt: "[Ausnahme zum Genus] Ordne die Wörter.",
          words: ["wichtig.", "ist", "Die", "Kenntnis", "schon", "dieser", "Regel"],
          answer: "Die Kenntnis dieser Regel ist schon wichtig.",
          rule: "Kenntnis ist trotz der Endung -nis feminin und heißt die Kenntnis."
        }
      ]
    },
    "b2c1-m08-c48": {
      status: "ready",
      subtitle: "Artikelgebrauch",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Der Nullartikel steht bei Berufen und Nationalitäten nach sein, werden und als, bei abstrakten oder unbestimmten Stoffbezeichnungen, bei allgemeinen Pluralformen sowie bei den meisten Ländernamen: Sie ist Ärztin; er arbeitet mit Geduld; Bücher helfen. Eine Qualifikation macht den Beruf bestimmt oder unbestimmt ausdrucksvoll: Er ist ein guter Arzt oder der Arzt dieses Teams. Bei Ländern steht ein Artikel, wenn die Form ihn verlangt, etwa die Schweiz, die Türkei und die Niederlande.",
        merksatz: "Ohne individualisierenden Zusatz bleibt die Gattung allgemein; ein Zusatz kann einen Artikel erforderlich machen.",
        probe: "Frage, ob allgemein, unbestimmt individualisiert oder eindeutig bestimmt referiert wird. Prüfe bei Berufen und Ländern zusätzlich die Konstruktion mit sein, werden, als oder Präposition.",
        signalWords: ["Beruf nach sein/werden/als: Nullartikel", "allgemeiner Plural: Nullartikel", "Stoff oder Abstraktum allgemein: Nullartikel", "ein guter Arzt: unbestimmter individualisierter Beruf", "die Schweiz / die Niederlande: Länder mit Artikel"],
        typicalTrap: "Er ist Arzt und er ist ein guter Arzt drücken beide eine Zugehörigkeit zum Beruf aus, aber nur die zweite Form enthält eine individuelle Qualifizierung. Ein bestimmter Zusatz wie der Arzt dieses Teams verlangt den definiten Artikel.",
        examples: [
          { ok: "Sie arbeitet als Ingenieurin bei einem großen Unternehmen.", bad: "Sie arbeitet als eine Ingenieurin bei einem großen Unternehmen.", why: "Nach als steht beim allgemeinen Beruf der Nullartikel." },
          { ok: "Er ist ein erfahrener Arzt mit besonderer Ruhe.", bad: "Er ist erfahrener Arzt mit besonderer Ruhe.", why: "Ein attributiv qualifizierter Beruf steht hier mit dem unbestimmten Artikel." },
          { ok: "Geduld ist bei dieser Arbeit besonders wichtig.", bad: "Eine Geduld ist bei dieser Arbeit besonders wichtig.", why: "Das Abstraktum ist allgemein gemeint und hat Nullartikel." },
          { ok: "Die Delegation reist morgen in die Schweiz.", bad: "Die Delegation reist morgen in Schweiz.", why: "Die Schweiz gehört zu den Ländernamen mit Artikel." }
        ],
        tables: [
          {
            title: "Artikelwahl nach Referenz",
            headers: ["Bedeutung", "Konstruktion", "Artikel", "Beispiel"],
            rows: [
              ["Beruf allgemein", "sein / werden / als", "Nullartikel", "Sie ist Ärztin."],
              ["Beruf qualifiziert", "Adjektiv oder Kennzeichnung", "ein / der", "Er ist ein guter Arzt."],
              ["Stoff / Abstraktum", "allgemeine Menge", "Nullartikel", "Mut ist wichtig."],
              ["Plural allgemein", "Gattung", "Nullartikel", "Bücher bilden Wissen."],
              ["bestimmtes Referenzobjekt", "eindeutig identifiziert", "der / die / das", "der Arzt des Teams"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Beruf und Nullartikel", level: "B2",
          prompt: "[allgemein / Nullartikel] Welche Form bezeichnet den Beruf allgemein?",
          options: ["Sie ist eine Journalistin.", "Sie ist Journalistin.", "Sie ist die Journalistin.", "Sie ist meine gute Journalistin."],
          correct: 1,
          rule: "Bei sein steht die allgemeine Berufsangabe ohne Artikel."
        },
        {
          type: "gap", topic: "Qualifizierter Beruf", level: "B2",
          prompt: "[unbestimmt, durch Adjektiv qualifiziert] Er ist ___ sorgfältiger Techniker.",
          answer: "ein",
          rule: "Die attributiv qualifizierte Berufsbezeichnung verlangt den unbestimmten Artikel ein."
        },
        {
          type: "words", topic: "Land mit Artikel", level: "B2",
          prompt: "[Land mit Artikel] Ordne die Wörter.",
          words: ["Schweiz.", "in", "Team", "die", "reist", "Das", "heute"],
          answer: "Das Team reist heute in die Schweiz.",
          rule: "Die Schweiz wird mit dem femininen Artikel verwendet; in verlangt hier den Akkusativ."
        }
      ]
    },
    "b2c1-m08-c49": {
      status: "ready",
      subtitle: "Genitiv",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Maskuline und neutrale Nomen im Genitiv Singular bilden meist -s, bei einsilbigen oder auf s-Laut endenden Formen häufig -es: des Gesetzes, des Platzes, des Einflusses, des Wunsches. Feminina und Pluralformen erhalten im Genitiv keine Endung an ihrer Nomenform, sondern zeigen den Fall am Artikel oder Pronomen: der Lösung, der Kinder. Die Präpositionalform von + Dativ ersetzt den Genitiv vor allem in gesprochener Sprache. Eigennamen auf -s, -ss, -ß, -x oder -z stehen ohne zusätzliches -s mit Apostroph: Lukas' Fahrrad.",
        merksatz: "Im Genitiv trägt die Nominalgruppe den Fall; bei Eigennamen auf S-Laut zeigt der Apostroph die Genitivgrenze.",
        probe: "Bestimme Genus, Zahl und Form des Nomenworts. Prüfe bei maskulinen oder neutralen Einsilbern die eindeutige Endung -es, bei Eigennamen den Auslaut und bei informeller Paraphrase von + Dativ.",
        signalWords: ["Maskulinum/Neutrum Singular: -(e)s", "-s/-ss/-ß/-x/-z: Apostroph", "Femininum: der ...", "Plural: der ...", "von + Dativ: umgangssprachliche oder stilistische Alternative"],
        typicalTrap: "Nicht alle -s-Formen dürfen als gleichberechtigte Übungsalternativen behandelt werden. In diesem Kapitel werden nur eindeutige -es-Fälle geprüft; ein Duden-Doppel wie des Tags/des Tages bleibt außen vor.",
        examples: [
          { ok: "Der Wortlaut des Gesetzes ist verbindlich.", bad: "Der Wortlaut das Gesetzes ist verbindlich.", why: "Gesetz ist neutral und erhält im Genitiv des sowie -es." },
          { ok: "Die Folgen des Einflusses wurden untersucht.", bad: "Die Folgen dem Einflusses wurden untersucht.", why: "Einfluss bildet im Genitiv des Einflusses." },
          { ok: "Die Qualität der Arbeit überzeugt den Ausschuss.", bad: "Die Qualität des Arbeit überzeugt den Ausschuss.", why: "Das feminine Nomen Arbeit bildet den Genitiv mit der." },
          { ok: "Lukas' Fahrrad steht neben dem Eingang.", bad: "Lukass Fahrrad steht neben dem Eingang.", why: "Nach dem s-Auslaut erhält der Eigenname den Apostroph ohne weiteres -s." }
        ],
        tables: [
          {
            title: "Genitivmarkierung",
            headers: ["Nominaltyp", "Markierung", "Beispiel", "Alternative"],
            rows: [
              ["Maskulinum/Neutrum mit s-Laut", "-es", "des Platzes", "von + Dativ je nach Stil"],
              ["anderes Maskulinum/Neutrum", "-s", "des Berufs", "von + Dativ je nach Stil"],
              ["Femininum", "Artikel im Genitiv", "der Lösung", "von + Dativ"],
              ["Plural", "Artikel im Genitiv", "der Kinder", "von + Dativ"],
              ["Eigenname auf S-Laut", "Apostroph", "Lukas' Buch", "keine zusätzliche s-Endung"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Genitiv mit -es", level: "B2/C1",
          prompt: "[Genitiv Singular; s-Laut am Ende] Welche Form ist eindeutig korrekt?",
          options: ["die Wirkung das Einfluss", "die Wirkung des Einfluss", "die Wirkung des Einflusses", "die Wirkung von den Einflusses"],
          correct: 2,
          rule: "Einfluss ist maskulin und bildet hier den eindeutigen Genitiv des Einflusses."
        },
        {
          type: "gap", topic: "Femininum im Genitiv", level: "B2/C1",
          prompt: "[Genitiv Singular; feminin] Die Klarheit ___ Antwort überzeugt alle.",
          answer: "der",
          rule: "Das feminine Nomen Antwort erhält im Genitiv Singular den Artikel der."
        },
        {
          type: "words", topic: "Eigenname mit Apostroph", level: "B2/C1",
          prompt: "[Eigenname auf -s] Ordne die Wörter. Beginne mit: „Lukas’“",
          words: ["steht", "Eingang.", "Lukas’", "dem", "Fahrrad", "vor"],
          answer: "Lukas’ Fahrrad steht vor dem Eingang.",
          rule: "Bei einem Eigennamen auf s bleibt das Genitiv-s aus und folgt der Apostroph."
        }
      ]
    },
    "b2c1-m08-c50": {
      status: "ready",
      subtitle: "n-Deklination",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Eine wichtige Gruppe maskuliner Personen- und Tiernomen nimmt außer im Nominativ Singular ein -n oder -en an, im Plural weiterhin -n oder -en: den Kollegen, des Kollegen, die Menschen. Zur -ns-Gruppe gehören Name, Gedanke, Glaube und Wille mit -ns im Genitiv Singular und -n sonst; Herz folgt mit des Herzens, dem Herzen, das Herz und die Herzen. Das höfliche Herr bildet Herrn und im Plural Herren. Autor gehört nicht zur n-Deklination und bildet des Autors.",
        merksatz: "N-Deklination betrifft schwache maskuline Nomen im Singular; Herr und die -ns-Gruppe behalten ihre besonderen Formen.",
        probe: "Prüfe, ob das maskuline Nomen zur schwachen Gruppe gehört. Bestimme dann Fall und Zahl; kontrolliere bei Genitiv Singular speziell die -ns-Gruppe und bei Herr die Form Herren im Plural.",
        signalWords: ["der Kollege – den Kollegen", "der Mensch – des Menschen", "der Name – des Namens", "der Herr – den Herrn – die Herren", "der Autor – des Autors: keine n-Deklination"],
        typicalTrap: "Nicht jedes maskuline Personenwort ist schwach. Autor bleibt regelmäßig: den Autor, des Autors. Auch die schwankenden Formen von Nachbar und Typ werden hier nicht als Richtig-falsch-Alternative geprüft.",
        examples: [
          { ok: "Wir unterstützen den Kollegen bei der Vorbereitung.", bad: "Wir unterstützen der Kollege bei der Vorbereitung.", why: "Kollege ist schwach und erhält im Akkusativ -n." },
          { ok: "Der Vorschlag dieses Kollegen ist konkret.", bad: "Der Vorschlag dieses Kolleges ist konkret.", why: "In der n-Deklination endet der Genitiv Singular auf -n." },
          { ok: "Die Bedeutung des Namens ist unklar.", bad: "Die Bedeutung des Name ist unklar.", why: "Name gehört zur -ns-Gruppe und bildet des Namens." },
          { ok: "Die Gäste begrüßen Herrn Becker herzlich.", bad: "Die Gäste begrüßen Herr Becker herzlich.", why: "Nach dem Artikelwort im Akkusativ lautet die Form Herrn." }
        ],
        tables: [
          {
            title: "Formen der n-Deklination",
            headers: ["Nominativ", "Akkusativ / Dativ", "Genitiv", "Plural"],
            rows: [
              ["der Kollege", "den / dem Kollegen", "des Kollegen", "die Kollegen"],
              ["der Mensch", "den / dem Menschen", "des Menschen", "die Menschen"],
              ["der Name", "den / dem Namen", "des Namens", "die Namen"],
              ["der Herr", "den / dem Herrn", "des Herrn", "die Herren"],
              ["der Autor", "den Autor / dem Autor", "des Autors", "die Autoren"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Schwaches Maskulinum", level: "B2",
          prompt: "[Akkusativ Singular; n-Deklination] Welche Form ist korrekt?",
          options: ["Wir fragen den erfahrene Kollegen.", "Wir fragen den erfahrenen Kollege.", "Wir fragen der erfahrene Kollegen.", "Wir fragen den erfahrenen Kollegen."],
          correct: 3,
          rule: "Nach den ist das schwache Nomen Kollege im Akkusativ Kollegen."
        },
        {
          type: "gap", topic: "Genitiv der -ns-Gruppe", level: "B2",
          prompt: "[Genitiv Singular; -ns-Gruppe] Die Schreibweise dieses ___ ist verbindlich.",
          answer: "Namens",
          rule: "Name bildet in der Genitivform des Namens die Endung -ns."
        },
        {
          type: "words", topic: "Herrn in der Höflichkeitsform", level: "B2",
          prompt: "[Akkusativ Singular; Herr] Ordne die Wörter.",
          words: ["begrüßt", "Gastgeber", "Herrn", "den", "Der", "Kraus."],
          answer: "Der Gastgeber begrüßt den Herrn Kraus.",
          rule: "Herr nimmt mit Artikel im Akkusativ die Form Herrn an: den Herrn Kraus."
        }
      ]
    },
    "b2c1-m08-c51": {
      status: "ready",
      subtitle: "Drei Deklinationen",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Bei regulären Nomen trägt vor allem das Artikelwort die Kasusendung. Schwache maskuline Nomen nehmen zusätzlich im Singular nach dem Nominativ ein -n oder -en an. Nominalisierte Adjektive und Partizipien deklinieren dagegen wie Adjektive: der Deutsche ist stark, ein Deutscher ist gemischt; die Bekannten sind schwach nach bestimmtem Artikel, Bekannte haben im Plural ohne Artikel die starke Form; mit den Angestellten ist die Pluralform schwach, während ein Angestellter im Nominativ stark auslautet.",
        merksatz: "Drei Fragen führen zur Endung: Ist es ein reguläres Nomen, ein schwaches maskulines Nomen oder ein nominalisiertes Adjektiv?",
        probe: "Ordne das Wort zuerst der Deklinationsgruppe zu. Analysiere dann Artikelwort, Kasus und Numerus. Bei nominalisierten Wörtern prüfe dieselbe Adjektivendung wie bei guter Rat oder die guten Ratschläge.",
        signalWords: ["regelmäßiges Nomen: die Form oft am Artikel", "n-Deklination: -n/-en im Singular", "nominalisiertes Adjektiv: Adjektivendung", "der Deutsche / ein Deutscher", "die Bekannten / Bekannte"],
        typicalTrap: "Ein nominalisiertes Wort ist kein gewöhnliches Nomen mit fester Endung. Der Deutsche, ein Deutscher und Deutsche im Plural zeigen unterschiedliche Adjektivendungen je nach Begleiter.",
        examples: [
          { ok: "Wir begrüßen den neuen Kollegen im Foyer.", bad: "Wir begrüßen der neue Kollege im Foyer.", why: "Den zeigt Akkusativ, Kollegen die n-Deklination und neuen die schwache Adjektivendung." },
          { ok: "Ein Deutscher wartet vor der Anmeldung.", bad: "Ein Deutsche wartet vor der Anmeldung.", why: "Nach ein steht im maskulinen Nominativ die starke Endung -er." },
          { ok: "Die Bekannten treffen sich heute im Park.", bad: "Die Bekannte treffen sich heute im Park.", why: "Nach dem Pluralartikel die steht die schwache Adjektivendung -en." },
          { ok: "Sie spricht mit einem erfahrenen Angestellten.", bad: "Sie spricht mit einem erfahrene Angestellten.", why: "Nach einem steht im Dativ die schwache Adjektivendung -en." }
        ],
        tables: [
          {
            title: "Vergleich der drei Deklinationen",
            headers: ["Gruppe", "Beispielgruppe", "Kasusmarker", "Richtige Form"],
            rows: [
              ["reguläres Nomen", "der Tisch", "Artikel / Kontext", "den Tisch, des Tisches"],
              ["n-Deklination", "der Kollege", "Artikel plus -n", "den Kollegen, des Kollegen"],
              ["nominalisiertes Adjektiv", "der Deutsche", "Adjektivendung", "den Deutschen, ein Deutscher"],
              ["nominalisiertes Partizip", "der Angestellte", "Adjektivendung", "den Angestellten, ein Angestellter"],
              ["Plural ohne Artikel", "Bekannte", "starke Endung", "Bekannte kommen; mit Bekannten"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Nominalisiertes Adjektiv", level: "B2",
          prompt: "[Nominativ Singular; unbestimmter Artikel; nominalisiert] Welche Form ist korrekt?",
          options: ["Ein Deutscher wohnt im Nebenhaus.", "Ein Deutsche wohnt im Nebenhaus.", "Ein Deutschen wohnt im Nebenhaus.", "Eine Deutscher wohnt im Nebenhaus."],
          correct: 0,
          rule: "Ein Deutscher zeigt im maskulinen Nominativ die gemischte Deklination mit -er."
        },
        {
          type: "gap", topic: "Plural mit bestimmtem Artikel", level: "B2",
          prompt: "[Dativ Plural; bestimmter Artikel; nominalisiertes Partizip] Wir sprechen mit den Angestell___.",
          answer: "ten",
          rule: "Nach den im Dativ Plural steht beim nominalisierten Partizip die Endung -en."
        },
        {
          type: "words", topic: "Nominalisierte Mehrzahl", level: "B2",
          prompt: "[Dativ Plural ohne Artikel; nominalisiertes Adjektiv] Ordne die Wörter.",
          words: ["Bekannten.", "mit", "sprechen", "Wir", "heute", "alten"],
          answer: "Wir sprechen heute mit alten Bekannten.",
          rule: "Ohne Artikel steht im Dativ Plural beim nominalisierten Adjektiv die Endung -en."
        }
      ]
    },
    "b2c1-m08-c52": {
      status: "ready",
      subtitle: "Deklination der Indefinit- und Possessivpronomen",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Indefinit- und Possessivwörter können vor einem Nomen als Artikelwörter stehen und tragen dann dessen Kasus, wie ein Freund, keine Zeit, mein Plan, euer Angebot und eure Hilfe. Ohne Nomen werden sie eigenständig dekliniert: einer/eine/eins, keiner/keine/keins, meiner/meine/meins. In Dativ und Akkusativ unterscheiden sich die Formen nach Genus. Euer verliert das zweite e vor einer Endung bei stabilen Formen wie eure Hilfe und euren Vorschlag; vor dem Nomen bleibt die Artikelwortlogik, ohne Nomen die Pronomenlogik.",
        merksatz: "Vor einem Nomen deklinieren ein, kein und mein wie Artikelwörter; alleinstehend tragen sie Pronomenendungen.",
        probe: "Entscheide zuerst: Folgt unmittelbar ein Nomen oder steht das Wort allein? Bestimme danach Genus, Kasus und Zahl aus dem Kontext. Bei gleichwertigen standardsprachlichen Kurzformen ist keine künstliche Alternative vorgesehen.",
        signalWords: ["Artikelwort: vor dem Nomen", "Pronomen: alleinstehend", "ein/einer/eins; kein/keiner/keins", "mein/meiner/meins", "euer → eure, euren"],
        typicalTrap: "Ein alleinstehendes neutrale Pronomen kann Duden-gerecht unterschiedlich verwendet werden. Deshalb werden meins und meines oder eins und eines nicht künstlich gegeneinander als richtig und falsch geprüft.",
        examples: [
          { ok: "Kein Vorschlag passt zu dieser Situation.", bad: "Keiner Vorschlag passt zu dieser Situation.", why: "Vor dem maskulinen Nomen steht das Artikelwort kein." },
          { ok: "Von den Vorschlägen passt keiner.", bad: "Von den Vorschlägen passt kein.", why: "Ohne folgendes Nomen steht das maskuline Pronomen keiner." },
          { ok: "Eure Hilfe hat den Ablauf verbessert.", bad: "Euere Hilfe hat den Ablauf verbessert.", why: "Euer verliert vor der Endung -e das zweite e: eure." },
          { ok: "Das ist meines und nicht eures.", bad: "Das ist mein und nicht euer.", why: "Ohne Nomen werden Possessivpronomen im Neutrum eigenständig dekliniert." }
        ],
        tables: [
          {
            title: "Artikelwort oder Pronomen",
            headers: ["Konstruktion", "Neutrum", "Maskulinum", "Beispiel"],
            rows: [
              ["unbestimmt vor Nomen", "ein Buch", "ein Plan", "Kein Fehler bleibt."],
              ["unbestimmt ohne Nomen", "eins / eines", "einer", "Welcher Plan? Einer fehlt."],
              ["possessiv vor Nomen", "mein Buch", "mein Plan", "Mein Beitrag ist fertig."],
              ["possessiv ohne Nomen", "meins / meines", "meiner", "Das ist meiner/meins."],
              ["euer vor Nomen", "euer Buch", "euer Plan", "eure Hilfe, euren Plan"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Artikelwort", level: "B2",
          prompt: "[Artikelwort – vor dem Nomen; Nominativ feminin] Welche Form ist korrekt?",
          options: ["Meiner Entscheidung steht fest.", "Meine Entscheidung steht fest.", "Meins Entscheidung steht fest.", "Meinerer Entscheidung steht fest."],
          correct: 1,
          rule: "Vor dem femininen Nomen steht im Nominativ das Artikelwort meine: Meine Entscheidung."
        },
        {
          type: "gap", topic: "Possessivpronomen ohne Nomen", level: "B2",
          prompt: "[Pronomen – ohne Nomen; maskulin, Nominativ] Welcher Schlüssel ist deiner? Das ist ___.",
          answer: "meiner",
          rule: "Das alleinstehende maskuline Possessivpronomen im Nominativ lautet meiner."
        },
        {
          type: "words", topic: "Euer vor Nomen", level: "B2",
          prompt: "[Artikelwort – vor dem Nomen; Akkusativ Plural] Ordne die Wörter.",
          words: ["heute", "eure", "brauchen", "Wir", "Unterlagen."],
          answer: "Wir brauchen heute eure Unterlagen.",
          rule: "Vor dem Akkusativplural steht eure Unterlagen."
        }
      ]
    },
    "b2c1-m08-c53": {
      status: "ready",
      subtitle: "Indefinitpronomen für Menschen",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Man bezeichnet Menschen allgemein und bildet in Standardkonstruktionen den Akkusativ einen und den Dativ einem. Jemand und niemand können Menschen unbestimmt bezeichnen und erscheinen unmarkiert, aber auch mit Kasusendungen; beide Varianten gelten. Jeder bezieht sich im Singular distributiv auf Einzelne, alle auf Menschen im Plural. Manche, einige, viele und wenige markieren eine Teilmenge oder unbestimmte Anzahl und werden nach Kasus dekliniert.",
        merksatz: "Jeder steht distributiv im Singular, alle und die Mengenwörter bezeichnen im Plural eine Gesamtheit oder Teilmenge.",
        probe: "Bestimme, ob eine allgemeine Person, Einzelperson oder Anzahl gemeint ist. Prüfe danach Zahl und Kasus. Bei jemand und niemand werden Flexionsendungen nicht als einzig mögliche Normform erzwungen.",
        signalWords: ["man – einen – einem", "jeder: Singular", "alle: Plural", "manche/einige/viele/wenige: Teilmenge", "jemand/niemand: unbestimmte Menschen"],
        typicalTrap: "Jemand und jemanden, niemand und niemanden sowie die Dativformen sind nicht grundsätzlich als richtig und falsch zu behandeln. Der Kontext bestimmt die Kasusform, aber die endungslose Variante ist in vielen Konstruktionen standardsprachlich möglich.",
        examples: [
          { ok: "Hier hilft man einem bei technischen Fragen.", bad: "Hier hilft man einer bei technischen Fragen.", why: "In der Dativform zu man lautet die Ersatzform einem." },
          { ok: "Jeder Teilnehmende erhält eine eigene Karte.", bad: "Alle Teilnehmende erhält eine eigene Karte.", why: "Jeder verteilt die Aussage auf Einzelne im Singular." },
          { ok: "Alle Mitarbeitenden kennen die neue Regel.", bad: "Jeder Mitarbeitenden kennen die neue Regel.", why: "Alle bezeichnet im Plural die Gesamtheit." },
          { ok: "Einige Anwesende möchten später noch bleiben.", bad: "Einige Anwesende möchte später noch bleiben.", why: "Die Teilmenge steht im Plural und verlangt möchten." }
        ],
        tables: [
          {
            title: "Menschenbezug und Menge",
            headers: ["Wort", "Numerus", "Bedeutung", "Beispiel"],
            rows: [
              ["man", "allgemein", "unbestimmte Person", "Man hilft einem."],
              ["jemand / niemand", "Singular", "unbestimmte oder verneinte Person", "Jemand hat gefragt."],
              ["jeder", "Singular", "alle Einzelfälle", "Jeder erhält einen Platz."],
              ["alle", "Plural", "Gesamtheit", "Alle kommen pünktlich."],
              ["manche / einige / viele / wenige", "Plural", "Teilmenge oder Menge", "Einige bleiben länger."]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Distributiver Singular", level: "B2/C1",
          prompt: "[Distributiv: jede einzelne Person] Welche Form passt zur Bedeutung?",
          options: ["Alle Gast erhält eine Karte.", "Manche Gast erhält eine Karte.", "Jeder Gast erhält eine Karte.", "Viele Gast erhält eine Karte."],
          correct: 2,
          rule: "Jeder bezeichnet im Singular distributiv jeden einzelnen Gast."
        },
        {
          type: "gap", topic: "Akkusativ zu man", level: "B2/C1",
          prompt: "[allgemeiner Akkusativ zu man] So eine Nachricht kann ___ wirklich überraschen.",
          answer: "einen",
          rule: "Der allgemeine Akkusativ zu man lautet standardsprachlich einen."
        },
        {
          type: "words", topic: "Teilmenge im Plural", level: "B2/C1",
          prompt: "[unbestimmte Teilmenge; Plural] Ordne die Wörter.",
          words: ["weiter.", "Gäste", "diskutierten", "Einige", "danach"],
          answer: "Einige Gäste diskutierten danach weiter.",
          rule: "Einige markiert eine unbestimmte Teilmenge und steht mit Pluralverb."
        }
      ]
    },
    "b2c1-m08-c54": {
      status: "ready",
      subtitle: "Indefinitpronomen für Menschen und Dinge",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Etwas und nichts beziehen sich unbestimmt auf Dinge oder Sachverhalte; alles steht für die Gesamtheit im Singular, alle für Personen oder Dinge im Plural. Beide bezeichnet eine Zweiergruppe im Plural, beides zwei zusammengefasste Sachverhalte oder Dinge im Singular. Ein paar ist eine unbestimmte kleine Menge, ein Paar dagegen zwei zusammengehörige Einzelstücke. Ein bisschen und wenig können Mengen nicht zählbarer Dinge markieren. Welche tritt ohne vorangehendes Nomen als Indefinitform zu Personen oder Dingen auf.",
        merksatz: "Alles und beides stehen für Gesamtheit oder zwei Sachverhalte im Singular; alle und beide stehen mit Pluralbezug.",
        probe: "Bestimme zuerst, ob Menschen oder Dinge gemeint sind, ob zählbar oder unzählbar, Singular oder Plural und wie groß die Menge ist. Prüfe bei Paar ausdrücklich die Großschreibung für zwei zusammengehörige Stücke.",
        signalWords: ["etwas / nichts: unbestimmter Sachverhalt", "alles: gesamte Menge im Singular", "alle: Personen oder Dinge im Plural", "beides: zwei Sachverhalte", "ein paar: einige; ein Paar: zwei zusammengehörige Stücke"],
        typicalTrap: "Beide und beides sind keine Austauschformen: beide braucht einen Pluralbezug, beides fasst zwei Dinge oder Sachverhalte zusammen. Um was im Standardsatz zu vermeiden, wird welche nicht als bloße Umgangssprache markiert; hier gelten die Standardregeln.",
        examples: [
          { ok: "Von beiden Vorschlägen überzeugt uns keiner.", bad: "Von beidem Vorschlägen überzeugt uns keiner.", why: "Beide steht bei zwei zählbaren Vorschlägen im Plural." },
          { ok: "Ich habe beides sorgfältig verglichen.", bad: "Ich habe beide sorgfältig verglichen.", why: "Beides fasst zwei bereits genannte Sachverhalte als Einheit im Singular zusammen." },
          { ok: "Wir brauchen nur ein bisschen Geduld.", bad: "Wir brauchen nur ein Paar Geduld.", why: "Geduld ist unzählbar; ein bisschen markiert eine kleine Menge." },
          { ok: "Das ist ein Paar passende Handschuhe.", bad: "Das ist ein paar passende Handschuhe.", why: "Ein Paar bezeichnet zwei zusammengehörige Teile als Einheit und wird großgeschrieben." }
        ],
        tables: [
          {
            title: "Unbestimmte Dinge und Mengen",
            headers: ["Form", "Bezug", "Numerus / Menge", "Beispiel"],
            rows: [
              ["etwas / nichts", "Dinge oder Sachverhalte", "unbestimmt", "Nichts hat gefehlt."],
              ["alles / alle", "Gesamtheit", "Singular / Plural", "Alles passt; alle Karten sind da."],
              ["beides / beide", "zwei Elemente", "zusammengefasst / Plural", "Beides stimmt; beide Vorschläge stehen."],
              ["welche", "indefinite Teilmenge", "Singular oder Plural abhängig", "Welche sind noch übrig?"],
              ["ein paar / ein Paar", "kleine Menge / Pärchen", "mehrere / genau zwei", "ein paar Tage; ein Paar Schuhe"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Zwei Sachverhalte", level: "B2",
          prompt: "[zwei Sachverhalte als zusammengefasste Einheit] Welche Form ist eindeutig passend?",
          options: ["Beide ist für die Entscheidung wichtig.", "Alle ist für die Entscheidung wichtig.", "Ein Paar ist für die Entscheidung wichtig.", "Beides ist für die Entscheidung wichtig."],
          correct: 3,
          rule: "Beides fasst zwei Sachverhalte als grammatische Einheit im Singular zusammen."
        },
        {
          type: "gap", topic: "Ein paar und Paar", level: "B2",
          prompt: "[unzählbare Stoffmenge; Standardsprache] Für den Test brauchen wir ein ___ Zeit.",
          answer: "bisschen",
          rule: "Ein bisschen quantifiziert unzählbare Zeit als kleine Menge."
        },
        {
          type: "words", topic: "Beides und Singular", level: "B2",
          prompt: "[zwei Sachverhalte; Singularbezug] Ordne die Wörter.",
          words: ["brauchen", "heute", "Beides", "wir", "nicht."],
          answer: "Beides brauchen wir heute nicht.",
          rule: "Beides fasst zwei zuvor genannte Dinge oder Sachverhalte zusammen und steht im Singular."
        }
      ]
    }
  },
  partnerseiten: {
    "b2c1-m08": {
      number: 7,
      title: "Deklination – Würfelspiel",
      prompt: "Spielt allein oder zu zweit mit einem selbst nummerierten Würfel und kurzen Nominalgruppen. Eine Zahl bestimmt Kasus und Numerus, eine zweite den Sprecher: Person A nennt eine Gruppe mit Artikel, Person B erklärt die Deklination oder versucht bei Einzelarbeit sofort eine zweite Paraphrase. Danach tauscht oder würfelt erneut. Baut Suffixwissen, Artikelgebrauch, Genitiv, n-Deklination und Indefinitpronomen ein.",
      prompts: [
        "Würfelt einen Suffixfall und bildet je eine korrekte Nomenphrase sowie eine kurze Aussage mit Ausnahme.",
        "Würfelt Beruf, Abstraktum, allgemeine Mehrzahl oder Land mit Artikel und wählt den passenden Artikelgebrauch.",
        "Würfelt einen Kasus und dekliniert ein reguläres Nomen, ein schwaches Maskulinum und ein nominalisiertes Adjektiv.",
        "Würfelt ein Indefinitwort und verwendet es einmal vor einem Nomen und einmal ohne Nomen."
      ],
      redemittel: [
        "Für diese Form spricht zunächst die Endung ...",
        "Das Genus der Ausnahme muss ausdrücklich gelernt werden.",
        "Im allgemeinen Berufsbezug steht hier kein Artikel.",
        "Durch den Zusatz wird die Nomenphrase individuell bestimmt.",
        "Der Kasus zeigt sich am Artikel und gegebenenfalls an der Nomenendung.",
        "Dieses schwache Maskulinum erhält in diesem Kasus ein zusätzliches n.",
        "Vor dem Nomen handelt es sich um ein Artikelwort.",
        "Alleinstehend muss das Pronomen selbst eine Kasusendung tragen.",
        "Beide meint die beiden zählbaren Elemente im Plural.",
        "Beides fasst die beiden Sachverhalte als Einheit zusammen."
      ]
    }
  }
});

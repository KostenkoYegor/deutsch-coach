(window.B2C1_PACKS = window.B2C1_PACKS || []).push({
  id: "p18",
  chapters: {
    "b2c1-m13-c82": {
      status: "ready",
      subtitle: "Nominalisierung",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Nominalisierungen verdichten einen verbalen Ausdruck zu einer Nominalgruppe. Aus einem Verb wird häufig ein Nomen auf -ung, -heit, -keit, -tion oder eine substantivierte Infinitivform; Adjektive bilden ebenfalls abstrakte oder substantivierte Nomen. Dabei werden Subjekt und Objekt neu durch den Genitiv oder durch Präpositionalgruppen wiedergegeben. Die neue Form muss Kasus, Artikel und Anschlusspräposition mitführen; nicht jede verbale Form lässt sich ohne Bedeutungsverlust mechanisch in genau ein Nomen übersetzen.",
        merksatz: "Erst die Aussage verdichten, dann Bezugsrollen mit Genitiv oder Präposition und die Form des Nomens prüfen.",
        probe: "Markiere das Verb, sein Subjekt und seine Ergänzungen. Wähle den passenden nominalen Kern und prüfe danach, welche Rolle im Genitiv, mit von, durch oder mit einer festen Präposition ausgedrückt wird.",
        signalWords: ["verbaler Vorgang → -ung/-tion", "Eigenschaft → -heit/-keit", "substantivierter Infinitiv: das Prüfen", "Handelnder: Genitiv oder von-Gruppe", "feste Verbpräposition bleibt oft erhalten: warten auf → das Warten auf"],
        typicalTrap: "Eine bloße Wortbildung ohne passende Ergänzungsstruktur ist noch keine korrekte Nominalisierung. Bei festen Präpositionen darf die Präpositionalergänzung nicht ersatzlos wegfallen; bei transformierten Akkusativobjekten ist außerdem der Bezug eindeutig zu markieren.",
        examples: [
          { ok: "die Verbesserung des Ablaufs durch das Team", bad: "die Verbesserung den Ablauf des Teams", why: "Das Verb verbessern wird zu Verbesserung; der Vorgangsgegenstand steht im Genitiv, der Handelnde in einer durch-Gruppe." },
          { ok: "die Entscheidung der Leitung über den Vorschlag", bad: "die Entscheidung die Leitung über den Vorschlag", why: "Das Verbsubjekt Leitung wird zum possessiven Genitivattribut der Entscheidung." },
          { ok: "das pünktliche Eintreffen der Gäste", bad: "das pünktlich Eintreffen von Gäste", why: "Eintreffen ist der nominale Kern; Adjektiv und Genitivgruppe erhalten die nötigen Formen." },
          { ok: "das Warten des Teams auf eine Antwort", bad: "das Warten des Teams eine Antwort", why: "Die feste Ergänzung warten auf wird als Präpositionalgruppe auf eine Antwort beibehalten." }
        ],
        tables: [
          {
            title: "Nominalisierung mit Ergänzungen",
            headers: ["Ausgang", "Nominaler Kern", "Ergänzungsform", "Verdichtete Form"],
            rows: [
              ["Der Rat entscheidet.", "die Entscheidung", "Handelnder im Genitiv", "die Entscheidung des Rates"],
              ["Das Team prüft Daten.", "die Prüfung", "Objekt oft im Genitiv", "die Prüfung der Daten durch das Team"],
              ["Das Gerät ist zuverlässig.", "die Zuverlässigkeit", "Eigenschaft als Nomen", "die Zuverlässigkeit des Geräts"],
              ["Das Team wartet auf Antwort.", "das Warten", "feste Präposition", "das Warten des Teams auf Antwort"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Verb zu Nomen", level: "C1",
          prompt: "[Zielsform: Nominalisierung mit Genitiv] Das Team analysiert die Risiken. Welche Umformung ist korrekt?",
          options: ["Das Team macht die Risiken einer Analyse.", "Die analysierten Risiken haben das Team.", "Analysierend die Risiken durch das Team.", "Die Analyse der Risiken durch das Team."],
          correct: 3,
          rule: "Analyse ist der nominale Kern; der Vorgangsgegenstand erscheint als der Risiken und der Handelnde in einer durch-Gruppe."
        },
        {
          type: "gap", topic: "Eigenschaft nominalisieren", level: "C1",
          prompt: "[Zielsform: Abstraktnomen] Die Anlage ist zuverlässig. Ersetze die Eigenschaft durch: die ___ der Anlage.",
          answer: "Zuverlässigkeit",
          rule: "Das Adjektiv zuverlässig wird mit -keit zum Abstraktnomen Zuverlässigkeit."
        },
        {
          type: "words", topic: "Feste Präposition erhalten", level: "C1",
          prompt: "[Zielsform: substantivierter Infinitiv; Beginne mit „Das“] Ordne die Wörter.",
          words: ["Freigabe", "Das", "den", "auf", "Warten", "des", "Teams", "die", "verzögert", "Ablauf."],
          answer: "Das Warten des Teams auf die Freigabe verzögert den Ablauf.",
          rule: "Warten wird substantiviert; das Subjekt erscheint im Genitiv, und auf die Freigabe bleibt als feste Präpositionalergänzung erhalten."
        }
      ]
    },
    "b2c1-m13-c83": {
      status: "ready",
      subtitle: "Links- und Rechtsattribute",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Attribute erweitern ein Nomen. Linksattribute stehen vor dem Kern und folgen dessen Flektionsmuster: Artikelwörter, Adjektive, Partizipien und attributive Genitive wie des Kollegen Vorschlag. Rechtsattribute stehen nach dem Kern: Genitivattribute, Präpositionalgruppen, Adverbien und Relativsätze. Partizipialgruppen und längere Relativsätze können denselben Inhalt als prä- oder postnominale Variante ausdrücken, wobei längere Erweiterungen nach dem Nomen oft leichter lesbar sind.",
        merksatz: "Linksattribute flektieren mit dem Nomen; Rechtsattribute beginnen nach dem Kern, oft mit Genitiv, Präposition oder Relativpronomen.",
        probe: "Bestimme zuerst den nominalen Kern und dann die Position der Erweiterung. Prüfe bei Linksattributen die Adjektivendung, bei Rechtsattributen den Anschluss und bei Relativsätzen Kasus und Komma.",
        signalWords: ["Linksattribut: vor dem Nomen", "Adjektiv/Partizip: flektierte Endung", "Rechtsattribut: nach dem Nomen", "Genitiv-/Präpositionalattribut", "Relativsatz als Rechtsattribut"],
        typicalTrap: "Ein Rechtsattribut darf nicht als flektiertes Adjektiv vor den Kern verschoben werden, ohne seine Satzstruktur zu verändern. Umgekehrt bleibt ein Linksattribut vor dem Nomen und trägt die zu Artikel, Kasus und Genus passende Endung.",
        examples: [
          { ok: "der sorgfältig geprüfte Bericht", bad: "der Bericht sorgfältig geprüfte", why: "Das Partizipialattribut steht links vom Nomen und trägt die schwache Adjektivendung -te." },
          { ok: "der Bericht der Prüferin", bad: "der der Prüferin Bericht", why: "Das Genitivattribut der Prüferin ist hier ein Rechtsattribut." },
          { ok: "die Ergebnisse aus dem dritten Versuch", bad: "die aus dem dritten Versuch Ergebnisse", why: "Die Präpositionalgruppe steht als Rechtsattribut nach dem Kern Ergebnisse." },
          { ok: "das Protokoll, das gestern ergänzt wurde", bad: "das gestern ergänzt wurde Protokoll", why: "Ein Relativsatz steht als Rechtsattribut nach dem Nomen und wird durch Kommas begrenzt." }
        ],
        tables: [
          {
            title: "Position und Form von Attributen",
            headers: ["Attributtyp", "Position", "Erkennzeichen", "Beispiel"],
            rows: [
              ["Adjektiv oder Partizip", "links", "flektierte Endung", "der geprüfte Ablauf"],
              ["adverbiales Linksattribut", "links", "direkt vor Partizip/Adjektiv", "die gestern geprüften Daten"],
              ["Genitiv oder Präposition", "rechts", "Kasus-/Präpositionsanschluss", "die Entscheidung der Leitung"],
              ["Relativsatz", "rechts", "Kommas + Relativpronomen", "der Antrag, der vorliegt"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Relativsatz als Rechtsattribut", level: "C1",
          prompt: "[Zielsform: Rechtsattribut] Welcher Ausdruck erweitert Bericht mit einem Relativsatz?",
          options: ["der Bericht, den die Leiterin gestern freigab", "der gestern freigab den Bericht Leiterin", "der freigegebene gestern Bericht der Leiterin", "die Leiterin den gestern freigegebenen Bericht"],
          correct: 0,
          rule: "Den die Leiterin gestern freigab steht als Relativsatz nach dem Kern Bericht und bildet damit ein Rechtsattribut."
        },
        {
          type: "gap", topic: "Partizip als Linksattribut", level: "C1",
          prompt: "[Zielsform: Linksattribut mit Partizip II] die sorgfältig ___ Ergebnisse",
          answer: "geprüften",
          rule: "Vor dem Pluralnomen Ergebnisse trägt das Partizip II die schwache Attributendung -en: geprüften."
        },
        {
          type: "words", topic: "Präpositionalgruppe als Rechtsattribut", level: "C1",
          prompt: "[Zielsform: Rechtsattribut; Beginne mit „Die“] Ordne die Wörter.",
          words: ["aus", "dritten", "Ergebnisse", "Versuch", "dem", "Die", "gelten", "als", "verlässlich."],
          answer: "Die Ergebnisse aus dem dritten Versuch gelten als verlässlich.",
          rule: "Aus dem dritten Versuch steht nach dem Kern Ergebnisse und erweitert ihn als Präpositionalattribut."
        }
      ]
    },
    "b2c1-m13-c84": {
      status: "ready",
      subtitle: "Präposition – Adverb – Konnektor 1",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Kausale und konzessive Beziehungen können als Präpositionalgruppe, Adverbkonnektor oder Satzverbindung realisiert werden. Eine Ursache wird nominal etwa mit wegen oder aufgrund von, satzadverbial mit deshalb oder daher und verbal mit weil oder denn ausgedrückt. Ein Gegenumstand erscheint nominal mit trotz, als Adverbkonnektor mit trotzdem oder dennoch und als Nebensatz mit obwohl. Bei der Umformung müssen Kasus, Verbreferenz und die eigenständige Wortstellung des Konnektors erhalten bleiben.",
        merksatz: "Wegen oder aufgrund von verdichten die Ursache; deshalb und daher verbinden Hauptsätze; weil unterordnet und denn verbindet gleichrangig.",
        probe: "Bestimme zuerst Ursache oder unerwarteten Gegenumstand. Wähle danach die Zielkategorie und setze in Nominalgruppen den passenden Kasus, bei Adverbkonnektoren Position 1 oder 3 im Hauptsatz und bei Nebensatzkonnektoren Verbende.",
        signalWords: ["Ursache nominal: wegen + Genitiv; aufgrund von", "Ursache adverbial: deshalb, daher", "Ursache verbal: weil, denn", "Gegenumstand nominal: trotz + Genitiv", "Gegenumstand adverbial/verbal: trotzdem, dennoch, obwohl"],
        typicalTrap: "Präposition, Adverb und Konnektor unterscheiden sich nicht nur im Wort, sondern in der geforderten Struktur. Trotz verlangt eine Nominalgruppe, trotzdem eröffnet einen Hauptsatz und obwohl einen Nebensatz mit Verbende.",
        examples: [
          { ok: "Aufgrund des Ausfalls blieb der Zug stehen.", bad: "Aufgrund blieb der Zug stehen, dass der Motor ausfiel.", why: "Aufgrund von regiert eine nominale Gruppe; die Ursache wird als Ausfall ausgedrückt." },
          { ok: "Der Motor war heiß. Deshalb blieb der Zug stehen.", bad: "Der Motor war heiß, deshalb blieb der Zug stehen.", why: "Deshalb ist ein Adverbkonnektor; ohne Koordination erfordert das zwei eigenständige Hauptsatzteile mit Punkt oder Semikolon." },
          { ok: "Der Zug blieb stehen, weil der Motor ausfiel.", bad: "Der Zug blieb stehen, wegen der Motor ausfiel.", why: "Weil leitet den finiten Kausalsatz ein; wegen nimmt dagegen eine Nominalgruppe." },
          { ok: "Trotz des Regens begann das Spiel pünktlich.", bad: "Obwohl des Regens begann das Spiel pünktlich.", why: "Trotz verbindet den konzessiven Gegenumstand nominal, obwohl würde einen Nebensatz verlangen." }
        ],
        tables: [
          {
            title: "Eine Beziehung in drei Formen",
            headers: ["Bedeutung", "Präposition", "Adverbkonnektor", "Satzkonnektor"],
            rows: [
              ["Ursache", "wegen / aufgrund", "deshalb / daher", "weil / denn"],
              ["Gegenumstand", "trotz", "trotzdem / dennoch", "obwohl"],
              ["Folge", "infolge von ...", "folglich / infolgedessen", "sodass"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Ursache als Adverbkonnektor", level: "C1",
          prompt: "[Zielsform: Adverbkonnektor deshalb] Welche Umformung von „Der Zug fiel wegen eines Defekts aus“ ist korrekt?",
          options: ["Der Zug hatte einen Defekt. Ausfiel deshalb.", "Ein Defekt lag vor. Deshalb fiel der Zug aus.", "Der Zug hatte einen Defekt, deshalb er fiel aus.", "Ein Defekt hatte der Zug; deshalb fiel aus der Zug."],
          correct: 1,
          rule: "Deshalb verbindet die als Hauptsatz formulierte Folge; das finite Verb fiel steht in Position 2 nach dem Konnektor."
        },
        {
          type: "gap", topic: "Kausale Präposition", level: "C1",
          prompt: "[Zielsform: Präpositionalgruppe] Die Veranstaltung wurde verschoben, weil das Wetter schlecht war. → ___ des schlechten Wetters wurde die Veranstaltung verschoben.",
          answer: "Wegen",
          rule: "Wegen regiert die verdichtete Nominalgruppe des schlechten Wetters im Genitiv."
        },
        {
          type: "words", topic: "Gegenumstand als Nebensatz", level: "C1",
          prompt: "[Zielsform: obwohl-Nebensatz; Beginne mit „Obwohl“] Ordne die Wörter.",
          words: ["war,", "Obwohl", "der", "Termin", "knapp", "arbeitete", "das", "Team", "ruhig."],
          answer: "Obwohl der Termin knapp war, arbeitete das Team ruhig.",
          rule: "Obwohl leitet den konzessiven Nebensatz mit Verbende ein; der Hauptsatz bewahrt die unerwartete Folge."
        }
      ]
    },
    "b2c1-m13-c85": {
      status: "ready",
      subtitle: "Präposition – Adverb – Konnektor 2",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Temporale, finale und konditionale Relationen lassen sich zwischen Nominalgruppe und Satz wechseln. Bei Zeit und Abfolge stehen Präpositionen wie vor, nach, bei oder während neben Adverbien wie vorher, danach oder dabei und Konnektoren wie bevor, nachdem oder wenn. Für Bedingungen dienen bei mit einer Konditionsnominalphrase, sonst für die negative Alternative und falls oder sofern für den Nebensatz. Ein Finalbezug erscheint mit zu, zum Zweck oder für, adverbial mit dazu oder dafür und verbal mit damit oder um zu.",
        merksatz: "Zeitfrage, Bedingung und Zweck zuerst bestimmen; danach die syntaktische Zielklasse und die passende Ergänzung wählen.",
        probe: "Prüfe, ob Vorzeitigkeit, Gleichzeitigkeit, Bedingung oder Zweck gemeint ist. Nominale Ziele verlangen den korrekten Präpositionskasus; Adverbziele einen Hauptsatzbezug; Nebensatzziele die passende Verbposition und bei um zu Subjektgleichheit.",
        signalWords: ["vorher/nachher: davor, danach; bevor, nachdem", "gleichzeitig: bei, während, dabei, als/wenn", "Bedingung nominal: bei + Dativ", "Alternative im Hauptsatz: sonst", "Zweck: zu/zum, dazu/dafür, um zu/damit"],
        typicalTrap: "Nach oder nachdem muss die zeitliche Vorzeitigkeit eindeutig halten. Bei finalem um zu müssen Haupt- und Nebensatz dasselbe Subjekt haben; sonst steht damit. Bedingungen mit bei können nur sicher als solche formuliert werden, wenn die Nominalisierung tatsächlich die Bedingung nennt.",
        examples: [
          { ok: "Nach der Prüfung erhielt sie das Ergebnis.", bad: "Vor der Prüfung erhielt sie das abgeschlossene Ergebnis.", why: "Nach bezeichnet die zeitliche Relation; das Ergebnis folgt auf die Prüfung." },
          { ok: "Sie prüfte zuerst die Daten. Danach schrieb sie den Bericht.", bad: "Sie prüfte zuerst die Daten, nachher der Bericht.", why: "Danach nimmt die bereits genannte Prüfung auf und verbindet die zweite Handlung als Hauptsatz." },
          { ok: "Bei verspäteter Zahlung gelten zusätzliche Kosten.", bad: "Bei die verspätete Zahlung gelten zusätzliche Kosten.", why: "Bei regiert den Dativ und verdichtet die Bedingung als Nominalgruppe." },
          { ok: "Sie notiert die Zeit, um spätere Fehler zu vermeiden.", bad: "Sie notiert die Zeit, für um spätere Fehler zu vermeiden.", why: "Um zu bildet die finale Infinitivkonstruktion mit gleichem Subjekt." }
        ],
        tables: [
          {
            title: "Relationaler Wechsel der Form",
            headers: ["Relation", "Präpositionalform", "Adverbform", "Satzform"],
            rows: [
              ["Zeit danach", "nach + Dativ", "danach", "nachdem + Nebensatz"],
              ["Bedingung", "bei + Dativ", "sonst / dann", "falls / sofern + Nebensatz"],
              ["Zweck", "zu/zum + Dativ", "dazu/dafür", "um zu / damit"],
              ["Begleitumstand", "während + Genitiv", "dabei", "während + Nebensatz"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Zeitfolge als Satzkonnektor", level: "C1",
          prompt: "[Zielsform: nachdem-Nebensatz] „Nach Abschluss der Prüfung folgt die Auswertung.“ Welche Form passt?",
          options: ["Die Auswertung folgt, nachdem die Prüfung bereits abgeschlossen werden wird.", "Nachdem Abschluss die Prüfung folgt, war die Auswertung.", "Nachdem die Prüfung abgeschlossen ist, folgt die Auswertung.", "Bevor die Prüfung abgeschlossen war, folgt die Auswertung."],
          correct: 2,
          rule: "Nachdem markiert die abgeschlossene Prüfung als vorangehenden Vorgang; die dort gesetzte Abfolge ist eindeutig."
        },
        {
          type: "gap", topic: "Bedingung als Präposition", level: "C1",
          prompt: "[Zielsform: Präpositionalgruppe mit Bedingung] Falls die Zahlung verspätet eingeht, entstehen Kosten. → ___ verspätetem Zahlungseingang entstehen Kosten.",
          answer: "Bei",
          rule: "Bei + Dativ verdichtet die Bedingung: bei verspätetem Zahlungseingang."
        },
        {
          type: "words", topic: "Finalsatz mit um zu", level: "C1",
          prompt: "[Zielsform: um-zu-Infinitiv; Beginne mit „Sie“] Ordne die Wörter.",
          words: ["Fehler", "zu", "Sie", "vermeiden.", "um", "alle", "vergleicht", "Daten,", "die"],
          answer: "Sie vergleicht die Daten, um alle Fehler zu vermeiden.",
          rule: "Der Hauptsatz und die Infinitivkonstruktion haben dasselbe Subjekt; um zu benennt den Zweck."
        }
      ]
    },
    "b2c1-m13-c86": {
      status: "ready",
      subtitle: "Präposition – Adverb – Konnektor 3",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Modale und restriktive Relationen bestimmen die Art, das Mittel oder die Geltungsgrenze einer Aussage. Eine Methode kann mit durch oder mittels, mit dadurch oder so und mit indem beziehungsweise dadurch, dass ausgedrückt werden. Einschränkungen erscheinen nominal mit hinsichtlich oder in Bezug auf, adverbial mit insofern oder insoweit und verbal mit soweit oder insofern als. Konsequenzen werden mit infolge von, infolgedessen oder sodass markiert; die Zielkategorie bestimmt jeweils die Grammatik des Anschlusses.",
        merksatz: "Mittel, Folge oder Einschränkung trennen; dann die präpositionale, adverbiale oder satzförmige Variante ohne Kasus- und Stellungsfehler auswählen.",
        probe: "Frage nach Methode, Geltungsgrenze oder Folge. Bei einem methodischen Satz prüfe das gemeinsame Subjekt nur für eine Infinitivform, bei einer Einschränkung den exakten Bezugsbereich und bei der Folge, ob eine Gradangabe oder nur die Wirkung verlangt wird.",
        signalWords: ["Mittel nominal: durch, mittels", "Mittel adverbial: dadurch, so", "Mittel verbal: indem, dadurch dass", "Grenze: hinsichtlich, insofern, soweit", "Folge: infolge von, infolgedessen, sodass"],
        typicalTrap: "Insofern als und soweit bilden einschränkende Satzanschlüsse; sie sind nicht mit insofern zu verwechseln, das allein einen Hauptsatz über die zuvor genannten Grenzen aufnimmt. Methoden mit indem nennen die Handlung selbst, nicht erst den Zweck.",
        examples: [
          { ok: "Durch gezielte Kontrollen verbessert das Team die Qualität.", bad: "Dadurch gezielte Kontrollen verbessert das Team die Qualität.", why: "Durch schließt die nominale Mittels- oder Methodengruppe an; dadurch würde einen adverbialen Bezug verlangen." },
          { ok: "Das Team automatisiert die Eingabe. Dadurch sinkt die Fehlerzahl.", bad: "Das Team automatisiert die Eingabe dadurch sinkt die Fehlerzahl.", why: "Dadurch steht im neuen Hauptsatz an Position 1 und nimmt die Methode auf." },
          { ok: "Soweit wir die Daten kennen, ist der Ablauf stabil.", bad: "In Bezug wir die Daten kennen, ist der Ablauf stabil.", why: "Soweit leitet die verbale Einschränkung mit Endstellung ein." },
          { ok: "Das System speichert jeden Schritt, sodass die Prüfung möglich bleibt.", bad: "Das System speichert jeden Schritt, infolgedessen die Prüfung möglich bleibt.", why: "Sodass leitet die konsekutive Satzfolge direkt ein; infolgedessen gehört in einen Hauptsatz." }
        ],
        tables: [
          {
            title: "Methode, Grenze und Folge",
            headers: ["Relation", "Präposition", "Adverb", "Konnektor"],
            rows: [
              ["Methode", "durch / mittels", "dadurch", "indem / dadurch, dass"],
              ["Geltungsgrenze", "hinsichtlich + Genitiv", "insofern / insoweit", "soweit / insofern als"],
              ["Folge", "infolge von", "infolgedessen", "sodass"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Methode als Adverb", level: "C1",
          prompt: "[Zielsform: Adverbkonnektor dadurch] Welche Umformung von „Sie vergleicht die Werte, indem sie ein Muster nutzt“ ist korrekt?",
          options: ["Sie nutzt ein Muster, dabei sie vergleicht die Werte.", "Sie nutzt ein Muster dadurch, sie vergleicht die Werte.", "Sie nutzt ein Muster. Verbleibt dadurch die Werte.", "Sie nutzt ein Muster. Dadurch vergleicht sie die Werte."],
          correct: 3,
          rule: "Dadurch verweist im zweiten Satz auf das vorher genannte Muster; das finite Verb steht direkt nach dem Adverb."
        },
        {
          type: "gap", topic: "Methode als Nebensatz", level: "C1",
          prompt: "[Zielsform: indem-Nebensatz] Das Team prüft die Daten, ___ es die Werte paarweise vergleicht.",
          answer: "indem",
          rule: "Indem nennt die konkrete Methode als Nebensatz mit Verbende."
        },
        {
          type: "words", topic: "Einschränkender Satz", level: "C1",
          prompt: "[Zielsform: soweit-Nebensatz; Beginne mit „Soweit“] Ordne die Wörter.",
          words: ["kennen,", "Ablauf", "die", "Soweit", "wir", "Daten", "ist", "der", "sicher."],
          answer: "Soweit wir die Daten kennen, ist der Ablauf sicher.",
          rule: "Soweit schränkt die Aussage auf den bekannten Datenstand ein."
        }
      ]
    },
    "b2c1-m14-c87": {
      status: "ready",
      subtitle: "Kommaregeln",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Ein Komma trennt in diesen Pflichtfällen selbstständige syntaktische Einheiten: Nebensätze von ihrem Bezugssatz, Relativsätze von ihrem Bezugsnomen und Aufzählungsglieder, die nicht durch und oder oder verbunden sind. Vor Komma folgt ein vollständiges Satzglied nicht einfach zufällig; entscheidend sind Konjunktion, Verbstruktur und Einschlussgrenzen. Werden Nebensätze oder Relativsätze in einen Satz eingebettet, stehen Anfang und Ende jeweils durch ein Komma. Bei einer einfachen Aufzählung mit und oder oder bleibt das letzte Komma dagegen weg; nur verpflichtende Kommas werden hier geübt.",
        merksatz: "Nebensatzgrenzen, Relativsatzgrenzen und nicht verbundene Aufzählungsteile verlangen ein Komma.",
        probe: "Markiere zuerst alle finiten Verben und bestimme damit die Teilsatzgrenzen. Begrenze danach Relativsätze vollständig. Bei Aufzählungen prüfe jedes Glied und die vorhandenen Konjunktionen; nie ein bloß stilistisch mögliches Komma ergänzen.",
        signalWords: ["Nebensatzende und -anfang", "Relativsatz ist eingeschlossen", "Aufzählung ohne und/oder", "Infinitivkomma nur als Pflichtkontext", "kein optionales Komma setzen"],
        typicalTrap: "Kommas vor und oder oder und Kommas nach kurzen Mittelangaben dürfen nicht aus persönlicher Lesepause-Regel entstehen. In den Übungen geht es ausschließlich um obligatorische Grenzen von Nebensatz, Relativsatz und Aufzählung.",
        examples: [
          { ok: "Wir gehen früher, weil der Termin vorgezogen wurde.", bad: "Wir gehen früher weil der Termin vorgezogen wurde.", why: "Der weil-Satz ist ein Nebensatz und wird vom Hauptsatz mit einem Komma getrennt." },
          { ok: "Der Bericht, den wir gestern erhielten, ist vollständig.", bad: "Der Bericht den wir gestern erhielten ist vollständig.", why: "Der eingeschobene Relativsatz wird an beiden Grenzen durch Kommas markiert." },
          { ok: "Wir prüfen Zeit, Kosten, Umfang und Ablauf.", bad: "Wir prüfen Zeit, Kosten, Umfang, und Ablauf.", why: "Die drei nicht verbundenen Aufzählungsglieder werden getrennt; vor und steht hier kein zusätzliches Komma." },
          { ok: "Wenn der Saal frei ist, beginnt die Sitzung pünktlich.", bad: "Wenn der Saal frei ist beginnt die Sitzung pünktlich.", why: "Der Nebensatz steht vor dem Hauptsatz und wird durch das verpflichtende Komma abgegrenzt." }
        ],
        tables: [
          {
            title: "Obligatorische Kommas",
            headers: ["Fall", "Grenze", "Beispiel"],
            rows: [
              ["Nebensatz", "vor oder nach dem Nebensatz", "Wir warten, bis ..."],
              ["eingeschobener Relativsatz", "beide Grenzen", "Der Text, den ..., bleibt offen."],
              ["Aufzählung", "zwischen unverbundenen Gliedern", "Zeit, Kosten und Umfang"],
              ["vorgesetzter Nebensatz", "vor dem Hauptsatz", "Wenn es passt, beginnen wir."]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Obligatorisches Nebensatzkomma", level: "B2",
          prompt: "[Pflichtkomma: Nebensatz] Welche Zeile setzt genau die erforderlichen Kommas?",
          options: ["Wenn die Daten vorliegen, erstellt das Team den Bericht am Abend.", "Wenn die Daten vorliegen erstellt das Team den Bericht am Abend.", "Wenn die Daten vorliegen, erstellt, das Team den Bericht am Abend.", "Wenn, die Daten vorliegen, erstellt das Team, den Bericht am Abend."],
          correct: 0,
          rule: "Nur die Grenze zwischen dem vorgesetzten Nebensatz und dem Hauptsatz trägt ein Komma; die weitere Wortgruppe erhält keine Pausezeichen."
        },
        {
          type: "gap", topic: "Obligatorische Relativsatzgrenze", level: "B2",
          prompt: "[Pflichtkomma: Anfang und Ende eines eingeschobenen Relativsatzes] Der Plan, der gestern freigegeben wurde___ wird heute verteilt.",
          answer: ",",
          rule: "Nach wurde schließt das Komma den eingeschobenen Relativsatz obligatorisch ab."
        },
        {
          type: "words", topic: "Aufzählung mit Pflichtkommas", level: "B2",
          prompt: "[Pflichtkommas: unverbundene Aufzählung; Beginne mit „Das“] Ordne die Wörter.",
          words: ["prüft", "Kosten", "Team", "Zeit,", "und", "Umfang.", "Das"],
          answer: "Das Team prüft Zeit, Kosten und Umfang.",
          rule: "Nach Zeit wird die Aufzählung durch das Pflichtkomma getrennt; vor und wird hier kein Komma gesetzt."
        }
      ]
    },
    "b2c1-m14-c88": {
      status: "ready",
      subtitle: "Besondere Formen der mündlichen Sprache",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Mündliche Sprache nutzt situationsgebunden kurze Formen, verkürzte Antworten, Echo- und Diskursglieder, das Vorfeld für frühe Reaktionen und manchmal Aussagespuren, die im Schriftstandard ungrammatisch wären. Typisch sind Ellipsen wie Ich auch, die Ausklammerung von bereits gemeinsam Bekanntem, Nachträge und die Platzierung von Partikeln wie ja, doch, halt oder eben. Eine Gesprächsfloskel kommentiert die Haltung, während ein fehlendes Verb in einer klaren Antwort eine Ellipse ist. Spontansprache ist nicht regellos, aber ihre Formen hängen stark von Register, Präsenz der Gesprächspartner und gemeinsamem Kontext ab.",
        merksatz: "Erst das gesprochene Register und die gemeinsame Situation erkennen, dann Ellipse, Nachtrag oder Diskurspartikel benennen.",
        probe: "Frage, was im Dialog bereits bekannt ist und welches Element deshalb ausgelassen werden darf. Bestimme danach, ob eine Form eine vollständige Antwort ersetzt, einen Inhalt nachträgt oder Haltung und Beziehung steuert.",
        signalWords: ["Ellipse: bekannter Inhalt bleibt aus", "Diskurspartikel: ja, doch, halt, eben", "Nachtrag: rechts vom abgeschlossenen Satz", "Echofrage: Gegenfrage mit Betonung", "Register: spontan, dialogisch, bekannt"],
        typicalTrap: "Mündliche Verkürzung und formales Schreiben dürfen nicht gleichgesetzt werden. Ein vollständiger schriftlicher Satz ist oft die sichere Alternative; im Dialog ist eine Ellipse jedoch verständlich, wenn der fehlende Bezug unmittelbar gegeben ist.",
        examples: [
          { ok: "A: Hast du Zeit? B: Leider nicht.", bad: "A: Hast du Zeit? B: Leider.", why: "Leider nicht ist eine dialogtypische elliptische Antwort; leider allein würde den konkreten Bezug auf die Zeitfrage nicht eindeutig verneinen." },
          { ok: "Klar, das machen wir. Sofort.", bad: "Sofort, das machen wir klar.", why: "Der Nachtrag Sofort steht nach dem abgeschlossenen Satz und erhält in gesprochener Sprache einen eigenen Rhythmus." },
          { ok: "Das ist ja echt gut.", bad: "Das ist gut ja echt.", why: "Ja steht hier als diskursive Partikel im vollständigen Mittelfeld und markiert eine geteilte Einschätzung." },
          { ok: "A: Morgen? B: Morgen passt.", bad: "A: Morgen? B: Passt.", why: "Morgen passt greift die gemeinsame Zeitangabe als Echo im spontanen Register auf; passt allein wäre kontextuell möglich, aber weniger klar." }
        ],
        tables: [
          {
            title: "Mündliche Formen im Dialog",
            headers: ["Form", "Registerfunktion", "Beispiel"],
            rows: [
              ["Ellipse", "bekannte Elemente sparen", "Leider nicht."],
              ["Nachtrag", "Information nachschieben", "Kommst du? Jetzt sofort."],
              ["Diskurspartikel", "Haltung und Bezug markieren", "Das ist doch wichtig."],
              ["Echofrage", "Nachfrage oder Fokus", "Morgen? Um acht?"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Elliptische Antwort", level: "C1",
          prompt: "[Register: spontaner Dialog; gemeinsame Frage; Form: Ellipse] Welche Antwort passt unmittelbar auf „Kommst du heute mit?“",
          options: ["Heute mit kommt du ich.", "Klar, gerne.", "Ich kommendes heute mitgehen.", "Gerne heute kommt."],
          correct: 1,
          rule: "Klar, gerne ist eine kontextgebundene elliptische Antwort; die bereits bekannte Frage liefert die fehlende Verbbedeutung."
        },
        {
          type: "gap", topic: "Mündliche Diskurspartikel", level: "C1",
          prompt: "[Register: vertrauter Dialog; Form: Diskurspartikel zur beruhigenden Bekräftigung] Das klappt ___ noch rechtzeitig.",
          answer: "doch",
          rule: "Doch kann im Gespräch eine beruhigende oder widersprechende Haltung gegenüber einem Zweifel markieren."
        },
        {
          type: "words", topic: "Nachtrag im Gespräch", level: "C1",
          prompt: "[Register: spontanes Gespräch; Form: Nachtrag; Beginne mit „Ich“] Ordne die Wörter.",
          words: ["Kopien.", "neuen", "auch", "Kopierer,", "brauche", "Ich", "Druckerpapier", "die", "vom"],
          answer: "Ich brauche Druckerpapier vom Kopierer, auch die neuen Kopien.",
          rule: "Auch die neuen Kopien ist als sprechsprachlicher Nachtrag nach dem abgeschlossenen Satz angefügt."
        }
      ]
    }
  },
  partnerseiten: {
    "b2c1-m13": {
      number: 10,
      title: "Umformung von Sätzen – Wechselspiele",
      prompt: "Arbeitet allein oder zu zweit mit abwechselnden Rollen. Bei Partnerarbeit formuliert Person A einen Ausgangssatz und nennt die Zielform, Person B formt ihn um und erklärt die grammatische Rolle; danach werden die Rollen gewechselt. Bei Einzelarbeit formuliert ihr beide Rollen nacheinander und kontrolliert jede Lösung anhand derselben Zielvorgabe.",
      prompts: [
        "Wählt sechs Satzpaare aus einem Sachtext und verwandelt jedes Verbalsubjekt und -objekt in eine klare Nominalisierung; nennt die neue Zielrolle.",
        "Formt drei Nominalgruppen erst mit einem Linksattribut, dann mit einem Rechtsattribut um und erklärt, welche Fassung leichter lesbar ist.",
        "Nennt für dieselbe Ursache abwechselnd die Zielformen Präpositionalgruppe, Adverbkonnektor und Nebensatz und prüft Kasus sowie Verbposition.",
        "Gebt zum Abschluss bei einem Zeit-, Bedingungs-, Zweck- oder Geltungsbezug die geforderte Zielkategorie vor und korrigiert wechselseitig nur diese Form."
      ],
      redemittel: [
        "Meine Zielform ist eine Nominalisierung mit Genitiv.",
        "Der Handelnde bleibt durch die von-Gruppe eindeutig.",
        "Dieses Linksattribut trägt die Endung wegen des Dativs.",
        "Als Rechtsattribut folgt die Präpositionalgruppe auf das Nomen.",
        "Präpositional lautet die Ursache wegen der Verzögerung.",
        "Als Adverbkonnektor heißt der Anschluss deshalb.",
        "Als Nebensatz formuliere ich: weil sich der Termin verschoben hat.",
        "Die Zielrelation ist Vorzeitigkeit; also verwende ich nachdem.",
        "Für den Zweck wähle ich die um-zu-Konstruktion.",
        "Bitte nenne zuerst die Zielform und prüfe danach Stellung und Kasus."
      ]
    }
  }
});

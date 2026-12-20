(window.B2C1_PACKS = window.B2C1_PACKS || []).push({
  id: "p14",
  chapters: {
    "b2c1-m09-c55": {
      status: "ready",
      subtitle: "Adjektivdeklination",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Adjektive stehen stark, wenn kein deklinierbares Artikelwort die Kasusendung trägt; schwach, wenn ein bestimmtes Artikelwort die Endung bereits zeigt; gemischt bei ein, kein und Possessivartikeln, die nicht jede Endung eindeutig markieren. Beim Hinzufügen der Endung können Stämme wechseln: dunkel wird dunkle, teuer wird teure, hoch wird hohe. Farb- und Modeadjektive wie lila, rosa, prima und super bleiben unverändert; großgeschriebene Herkunftsadjektive auf -er wie Berliner tragen im Attribut keine Deklinationsendung.",
        merksatz: "Der Kasusmarker soll in der Nominalgruppe klar stehen: am starken Adjektiv, am Artikelwort oder verteilt auf beide.",
        probe: "Bestimme Artikeltyp, Kasus, Genus und Numerus. Prüfe dann, ob das Adjektiv stark, schwach oder gemischt endet, und kontrolliere vor der Endung den Stamm bei dunkel, teuer und hoch.",
        signalWords: ["ohne Artikel: starke Endung", "der/die/das: schwache Endung", "ein/kein/mein: gemischte Endung", "dunkel → dunkle; teuer → teure; hoch → hohe", "lila, rosa, prima, super, Berliner: unveränderlich"],
        typicalTrap: "Die Stammveränderung ist keine eigene Deklinationsendung: ein dunkler Raum, aber ein teurer Mantel und eine hohe Tür. Unveränderliche Farbwörter dürfen in diesen Formen nicht mit -e erweitert werden.",
        examples: [
          { ok: "Sie trägt einen dunklen Mantel bei der Messe.", bad: "Sie trägt einen dunkelen Mantel bei der Messe.", why: "Das e des Stamms fällt in der Flexionsform aus: dunklen." },
          { ok: "Wir wählen ein teures Gerät für das Projekt.", bad: "Wir wählen ein teueres Gerät für das Projekt.", why: "Nach der Synkope heißt die gemischte Neutrumform ein teures Gerät." },
          { ok: "Die hohe Halle bietet ausreichend Platz.", bad: "Die hohee Halle bietet ausreichend Platz.", why: "Der Stammwechsel macht aus hoch die Form hohe." },
          { ok: "Das Team stellt Berliner Museen in den Mittelpunkt.", bad: "Das Team stellt Berlinerer Museen in den Mittelpunkt.", why: "Das großgeschriebene Herkunftsadjektiv Berliner bleibt unverändert." }
        ],
        tables: [
          {
            title: "Drei Adjektivdeklinationen",
            headers: ["Artikeltyp", "Nominativ Maskulinum", "Akkusativ Maskulinum", "Dativ Plural"],
            rows: [
              ["ohne Artikel: stark", "guter Rat", "guten Rat", "mit guten Lösungen"],
              ["bestimmt: schwach", "der gute Rat", "den guten Rat", "mit den guten Lösungen"],
              ["unbestimmt: gemischt", "ein guter Rat", "einen guten Rat", "mit guten Lösungen"],
              ["Stammwechsel", "ein dunkler Raum", "einen teuren Mantel", "mit hohen Zäunen"],
              ["unveränderlich", "ein lila Kleid", "den Berliner Platz", "mit super Ergebnissen"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Gemischte Deklination", level: "B2",
          prompt: "[unbestimmter Artikel; maskulin; Akkusativ] Welche Form ist korrekt?",
          options: ["Wir wählen einen hohen Schrank.", "Wir wählen einem hohen Schrank.", "Wir wählen einen hohe Schrank.", "Wir wählen ein hoher Schrank."],
          correct: 0,
          rule: "Nach einen steht im Akkusativ Maskulinum die gemischt deklinierte Form hohen."
        },
        {
          type: "gap", topic: "Stammwechsel teuer", level: "B2",
          prompt: "[unbestimmter Artikel; neutral; Nominativ] Ein ___ Gerät ist heute eingetroffen.",
          answer: "teures",
          rule: "Nach ein trägt teures im neutralen Nominativ die gemischte Endung -es; der Stamm wird teur-."
        },
        {
          type: "words", topic: "Unveränderliches Herkunftsadjektiv", level: "B2",
          prompt: "[Akkusativ Plural; Berliner Adjektiv] Ordne die Wörter.",
          words: ["besuchen", "heute", "Berliner", "Wir", "Museen."],
          answer: "Wir besuchen heute Berliner Museen.",
          rule: "Das großgeschriebene Herkunftsadjektiv Berliner bleibt ohne zusätzliche Endung."
        }
      ]
    },
    "b2c1-m09-c56": {
      status: "ready",
      subtitle: "Artikelwörter und Adjektivdeklination",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Bestimmte Quantoren und Artikelwörter steuern die schwache Adjektivdeklination im Plural: nach alle, sämtliche, beide, jene, solche, manche und welche steht -en, etwa alle neuen Regeln. Andere Mengenwörter markieren Kasus und Zahl selbst stark und das Adjektiv erhält im Plural ebenfalls starke Formen auf -e oder -en: viele neue Regeln, mit einigen wichtigen Regeln. Nach etwas und nichts wird substantiviertes Adjektiv großgeschrieben und im neutralen Singular mit -es oder -em flektiert: etwas Gutes, mit nichts Neuem.",
        merksatz: "Bei Pluralgruppen zuerst das führende Artikelwort einordnen: bestimmt-ähnlich und schwach oder mengenorientiert und stark.",
        probe: "Bestimme das vorangestellte Wort und prüfe danach Kasus und Zahl. Bei substantivierten Adjektiven nach etwas oder nichts kontrolliere zusätzlich Großschreibung und neutrale Singularendung.",
        signalWords: ["alle/sämtliche/beide/jene/solche: schwach Plural", "manche/welche mit schwacher Pluralform", "einige/wenige/viele/mehrere/einzelne: starke Form", "verschiedene/zahlreiche: starke Form", "etwas Gutes / nichts Neues"],
        typicalTrap: "Viele neue Regeln und alle neuen Regeln müssen über das Artikelwort unterschieden werden. Fluktuierende Fälle wie manche schöne oder manchen schönen werden hier nicht als eindeutige Richtig-falsch-Alternative getestet.",
        examples: [
          { ok: "Alle neuen Regeln gelten ab dem nächsten Monat.", bad: "Alle neue Regeln gelten ab dem nächsten Monat.", why: "Nach alle steht im Nominativ Plural die schwache Adjektivendung -en." },
          { ok: "Viele neue Regeln erleichtern die Prüfung.", bad: "Viele neuen Regeln erleichtern die Prüfung.", why: "Nach viele steht im Plural die starke Adjektivendung -e." },
          { ok: "Der Bericht enthält nichts Neues zu diesem Thema.", bad: "Der Bericht enthält nichts neue zu diesem Thema.", why: "Nach nichts wird das neutrale substantivierte Adjektiv großgeschrieben und auf -es flektiert." },
          { ok: "Wir arbeiten mit mehreren wichtigen Dokumenten.", bad: "Wir arbeiten mit mehreren wichtige Dokumenten.", why: "Nach mehrere steht im Dativ Plural die starke Endung -en." }
        ],
        tables: [
          {
            title: "Artikelwortgruppen im Plural",
            headers: ["Führendes Wort", "Gruppe", "Adjektiv", "Beispiel"],
            rows: [
              ["alle, sämtliche, beide", "bestimmt-ähnlich", "-en", "alle neuen Regeln"],
              ["jene, solche, manche, welche", "bestimmt-ähnlich", "-en", "jene wichtigen Hinweise"],
              ["einige, wenige, viele, mehrere", "Mengenwort", "-e / -en", "viele neue Regeln"],
              ["einzelne, verschiedene, zahlreiche", "Mengenwort", "-e / -en", "verschiedene gute Ansätze"],
              ["etwas / nichts", "substantiviertes Adjektiv", "-es / -em", "etwas Gutes, mit nichts Neuem"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Bestimmt-ähnlicher Plural", level: "C1",
          prompt: "[Deklination nach alle; Nominativ Plural] Welche Nominalgruppe ist korrekt?",
          options: ["alle neue Regeln für die Prüfung", "alle neuen Regeln für die Prüfung", "alle neuer Regeln für die Prüfung", "alle neues Regeln für die Prüfung"],
          correct: 1,
          rule: "Nach alle steht im Nominativ Plural neuen mit der schwachen Endung -en."
        },
        {
          type: "gap", topic: "Mengenwort im Plural", level: "C1",
          prompt: "[Mengenwort viele; Nominativ Plural] Viele ___ Ansätze führen weiter.",
          answer: "neue",
          rule: "Nach viele steht im Plural die starke Form neue."
        },
        {
          type: "words", topic: "Substantiviertes Adjektiv", level: "C1",
          prompt: "[Akkusativ nach etwas; substantiviert] Ordne die Wörter.",
          words: ["Gutes.", "etwas", "entdecken", "Wir", "morgen"],
          answer: "Wir entdecken morgen etwas Gutes.",
          rule: "Nach etwas steht das neutrale substantivierte Adjektiv großgeschrieben auf -es: Gutes."
        }
      ]
    },
    "b2c1-m09-c57": {
      status: "ready",
      subtitle: "Komparation",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Der Positiv nennt die Grundstufe; Komparativ und Superlativ werden oft mit -er und -st gebildet. Viele einsilbige Adjektive lauten um: älter, größer, kürzer und wärmer. Einige Grundstufen sind unregelmäßig: gut–besser–am besten, viel–mehr–am meisten, gern–lieber–am liebsten, hoch–höher–am höchsten und nah–näher–am nächsten. Beim Vergleich bedeutet als Ungleichheit und wie Gleichheit. Je steht im Nebensatz mit Verbendstellung; im Hauptsatz steht desto oder umso nach dem Komparativ an Position 2.",
        merksatz: "Gleichheit verlangt wie, Vergleich mit Unterschied als; bei je/desto stehen je-Satz und desto-Hauptsatz in fester Verbposition.",
        probe: "Prüfe zunächst Positiv, Komparativ oder Superlativ, danach regelmäßige, Umlaut- oder Sonderform. Entscheide vor als oder wie, ob Ungleichheit oder Gleichheit gemeint ist, und kontrolliere bei je die Satzklammer.",
        signalWords: ["gut – besser – am besten", "viel – mehr – am meisten", "gern – lieber – am liebsten", "als: Unterschied; wie: Gleichheit", "je ... am Ende, desto ... Position 2"],
        typicalTrap: "Die umgelauteten Formen von eindeutig ausgewählten Grundwörtern sind nicht frei wählbar; Duden-duale Formen wie schmaler oder schmäler bleiben außen vor. Nach je steht das finite Verb am Satzende, nach desto im Hauptsatz an zweiter Stelle.",
        examples: [
          { ok: "Die Halle ist größer als der Nebenraum.", bad: "Die Halle ist größer wie der Nebenraum.", why: "Der Vergleich bezeichnet eine Ungleichheit und verlangt als." },
          { ok: "Dieses Modell ist genauso zuverlässig wie das frühere.", bad: "Dieses Modell ist genauso zuverlässig als das frühere.", why: "Gleichheit wird mit wie ausgedrückt." },
          { ok: "Von allen Lösungen arbeitet diese am besten.", bad: "Von allen Lösungen arbeitet diese am gutsten.", why: "Gut bildet unregelmäßig den Superlativ am besten." },
          { ok: "Je früher wir beginnen, desto ruhiger bleibt der Ablauf.", bad: "Je früher beginnen wir, desto ruhiger bleibt der Ablauf.", why: "Im je-Satz steht das finite Verb am Ende: wir beginnen." }
        ],
        tables: [
          {
            title: "Komparationsformen und Vergleich",
            headers: ["Positiv", "Komparativ", "Superlativ", "Vergleich / Stellung"],
            rows: [
              ["gut", "besser", "am besten", "besser als"],
              ["viel", "mehr", "am meisten", "mehr als"],
              ["gern", "lieber", "am liebsten", "genauso gern wie / lieber als"],
              ["hoch", "höher", "am höchsten", "höher als"],
              ["nah", "näher", "am nächsten", "genauso nah wie"],
              ["je früher ...", "desto ruhiger ...", "(Verhältnisvergleich)", "Verbende / Verbposition 2"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Unregelmäßiger Superlativ", level: "B2/C1",
          prompt: "[gut; Superlativ] Welche Form vervollständigt den Satz korrekt?",
          options: ["Das Ergebnis überzeugt am gutsten.", "Das Ergebnis überzeugt am gutersten.", "Das Ergebnis überzeugt am besten.", "Das Ergebnis überzeugt am bessesten."],
          correct: 2,
          rule: "Gut bildet den unregelmäßigen Superlativ am besten."
        },
        {
          type: "gap", topic: "Ungleicher Vergleich", level: "B2/C1",
          prompt: "[Unterschied] Die neue Halle ist größer ___ die alte.",
          answer: "als",
          rule: "Bei einem Unterschied steht im Komparativvergleich als."
        },
        {
          type: "words", topic: "Je-desto-Stellung", level: "B2/C1",
          prompt: "[Komparatives Verhältnis; je-Satz zuerst] Ordne die Wörter.",
          words: ["Ergebnis.", "wird", "beginnen,", "das", "sicherer", "Je", "desto", "früher", "wir"],
          answer: "Je früher wir beginnen, desto sicherer wird das Ergebnis.",
          rule: "Im je-Nebensatz steht beginnen am Ende; im desto-Satz steht wird an Position 2."
        }
      ]
    },
    "b2c1-m09-c58": {
      status: "ready",
      subtitle: "Partizip I und II als Adjektiv",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Das Partizip I aus Infinitiv + d beschreibt eine aktive und meist gleichzeitige Handlung: der wartende Gast. Das Partizip II bezeichnet bei transitiven Verben häufig ein passivisches Ergebnis: der reparierte Motor. Bei Verben mit sein kann es einen abgeschlossenen Vorgang oder Zustand nennen: die angekommene Lieferung. Als Gerundiv steht zu + Partizip I für eine notwendige oder mögliche Handlung: das zu lösende Problem. Attributive Partizipien tragen anschließend die normale Adjektivdeklination.",
        merksatz: "Partizip I: aktiv und gleichzeitig; Partizip II: passivisch oder abgeschlossen; zu + Partizip I: zu handeln.",
        probe: "Frage, ob das Partizip aktiv gerade handelt, ob etwas betroffen wurde oder ob eine Handlung noch ausgeführt werden muss. Prüfe danach den Verbtyp und zuletzt die Adjektivendung.",
        signalWords: ["Partizip I: Infinitiv + d", "aktiv und gleichzeitig: der wartende Gast", "Partizip II: abgeschlossen/passivisch", "angekommen: sein-Vorgang abgeschlossen", "zu + Partizip I: das zu lösende Problem"],
        typicalTrap: "Der wartende Gast handelt selbst, der erwartete Gast wird erwartet. Bei angekommene Lieferung gehört der Vorgang zu einem sein-Verb; das rechtfertigt die abgeschlossene Perspektive ohne Passiv.",
        examples: [
          { ok: "Der wartende Gast liest noch die Einladung.", bad: "Der gewartete Gast liest noch die Einladung.", why: "Der Gast ist aktiv wartend; Partizip I kennzeichnet die gleichzeitige Tätigkeit." },
          { ok: "Der reparierte Motor läuft wieder ruhig.", bad: "Der reparierende Motor läuft wieder ruhig.", why: "Der Motor wurde repariert; Partizip II nennt das passive Ergebnis." },
          { ok: "Die angekommene Lieferung steht im Eingangsbereich.", bad: "Die ankommende Lieferung steht im Eingangsbereich.", why: "Der abgeschlossene Vorgang mit sein wird durch Partizip II dargestellt." },
          { ok: "Das zu lösende Problem braucht ein klares Verfahren.", bad: "Das lösende Problem braucht ein klares Verfahren.", why: "Das Gerundiv mit zu markiert eine noch erforderliche Handlung." }
        ],
        tables: [
          {
            title: "Partizipialattribute nach Bedeutung",
            headers: ["Form", "Lesart", "Bezug", "Beispiel"],
            rows: [
              ["Partizip I", "aktiv / gleichzeitig", "Subjekt handelt", "der wartende Gast"],
              ["Partizip II", "passivisch transitiv", "Objekt wurde betroffen", "der reparierte Motor"],
              ["Partizip II", "abgeschlossen mit sein", "Vorgang ist beendet", "die angekommene Lieferung"],
              ["zu + Partizip I", "notwendig / möglich", "Handlung steht bevor", "das zu lösende Problem"],
              ["Partizip + Endung", "Attribut", "Kasus, Numerus, Genus", "mit dem wartenden Gast"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Aktive Gleichzeitigkeit", level: "B2",
          prompt: "[aktiv und gleichzeitig] Welche Attributgruppe beschreibt den handelnden Gast?",
          options: ["der erwartete Gast", "der empfangene Gast", "der zu empfangende Gast", "der empfangende Gast"],
          correct: 3,
          rule: "Der empfangende Gast ist aktiv und empfängt gleichzeitig; Partizip I passt."
        },
        {
          type: "gap", topic: "Abgeschlossenes sein-Verb", level: "B2",
          prompt: "[abgeschlossener Vorgang mit sein; feminin Singular] Die ___ Lieferung liegt im Lager.",
          answer: "angekommene",
          rule: "Ankommen bildet das abgeschlossene Partizip II; mit femininem die steht angekommene."
        },
        {
          type: "words", topic: "Gerundiv", level: "B2",
          prompt: "[notwendige Handlung; Partizip I + zu] Ordne die Wörter.",
          words: ["besprechen.", "müssen", "Problem", "das", "Wir", "zu", "lösende"],
          answer: "Wir müssen das zu lösende Problem besprechen.",
          rule: "Das zu lösende Problem bezeichnet die noch notwendige Handlung des Lösens."
        }
      ]
    },
    "b2c1-m10-c59": {
      status: "ready",
      subtitle: "Indirekte Rede und Konjunktiv 1",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Konjunktiv 1 kennzeichnet die indirekte Rede: er sagt, er komme; er habe Zeit; sie sei bereit. Bei Formen, die mit Indikativ Präsens zusammenfallen, wird ersetzt: Konjunktiv 2 für eindeutige Distanz, bei Bedarf würde + Infinitiv. Typisch fällt K1 bei ich, wir und sie/Sie zusammen; sein bleibt mit sei, hätten wir, sie seien deutlich. Ohne dass steht das Verb in der Regel an zweiter Stelle; mit dass steht das finite Verb im Nebensatz am Ende.",
        merksatz: "Indirekte Rede: K1 zuerst; bei Gleichheit mit dem Indikativ K2, und wenn auch der nicht sicher unterscheidet, würde + Infinitiv.",
        probe: "Bestimme Person, Hilfs- oder Vollverb und prüfe, ob die K1-Form mit dem Indikativ Präsens gleichlautet. Wähle dann die Ersatzform und entscheide zwischen V2-Satz und dass-Satz.",
        signalWords: ["er komme / sie gebe / man wisse", "er habe / sie sei", "ich/wir/sie-Sie: oft K1=Indikativ", "K1 → K2 → würde + Infinitiv", "ohne dass: Verbposition 2; mit dass: Verbende"],
        typicalTrap: "Die Ersatzkette darf nicht mechanisch überall angewendet werden: eindeutiges K1 bleibt K1. Der Konjunktiv 2 ist in der indirekten Rede nicht immer eine Irrealitätsaussage, sondern kann bloße Ersatzform sein.",
        examples: [
          { ok: "Die Leiterin sagt, sie komme morgen früher.", bad: "Die Leiterin sagt, sie kommt morgen früher.", why: "Komme ist eine eindeutige K1-Form in indirekter Rede." },
          { ok: "Die Gruppe erklärt, sie sei mit dem Plan fertig.", bad: "Die Gruppe erklärt, sie ist mit dem Plan fertig.", why: "Sei kennzeichnet die Aussage eindeutig als K1." },
          { ok: "Er behauptet, wir hätten die Datei schon geprüft.", bad: "Er behauptet, wir haben die Datei schon geprüft.", why: "K1 haben fiele in wir haben zusammen; hätten ist die Ersatzform." },
          { ok: "Sie sagt, dass sie den Bericht morgen geben werde.", bad: "Sie sagt, dass werde sie den Bericht morgen geben.", why: "Im dass-Nebensatz steht das finite Verb werde am Ende." }
        ],
        tables: [
          {
            title: "K1 und Ersatzformen",
            headers: ["Direkte Form", "K1", "Bei Gleichlaut", "Beispiel"],
            rows: [
              ["er kommt", "er komme", "K1 bleibt", "Er sagt, er komme."],
              ["sie hat", "sie habe", "K1 bleibt", "Sie erklärt, sie habe Zeit."],
              ["sie sind", "sie seien", "K1 bleibt", "Sie sagen, sie seien bereit."],
              ["wir haben", "wir haben", "wir hätten", "Sie sagen, wir hätten Zeit."],
              ["wir geben", "wir geben", "würden geben", "Sie sagen, wir würden geben."]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Eindeutiger Konjunktiv 1", level: "B2",
          prompt: "[Indirekte Rede – Konjunktiv 1] Welche Fassung kennzeichnet die Aussage eindeutig als wiedergegeben?",
          options: ["Sie sagt, sie komme früher an.", "Sie sagt, sie kommt früher an.", "Sie sagt, sie käme früher an können.", "Sie sagt, dass sie kommt früher an."],
          correct: 0,
          rule: "Komme ist eine eindeutige K1-Form der dritten Person Singular."
        },
        {
          type: "gap", topic: "Ersatzform nach Gleichlaut", level: "B2",
          prompt: "[Indirekte Rede – Konjunktiv 1/Ersatzform; wir] Die Gruppe sagt, wir ___ genug Zeit.",
          answer: "hätten",
          rule: "K1 haben fällt bei wir mit dem Indikativ zusammen; hätten ist die K2-Ersatzform."
        },
        {
          type: "words", topic: "K1 mit dass-Satz", level: "B2",
          prompt: "[Indirekte Rede – Konjunktiv 1/Ersatzform] Ordne die Wörter.",
          words: ["habe.", "er", "Zeit", "dass", "sagt,", "Er", "noch"],
          answer: "Er sagt, dass er noch Zeit habe.",
          rule: "Im dass-Nebensatz steht habe als eindeutige K1-Form am Ende."
        }
      ]
    },
    "b2c1-m10-c60": {
      status: "ready",
      subtitle: "Indirekte Rede – Vergangenheit",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Präteritum, Perfekt und Plusquamperfekt der direkten Rede werden in der indirekten Rede auf die K1-Vergangenheitsform abgebildet: habe oder sei + Partizip II. Die Wahl von haben oder sein folgt dem Vollverb. Wenn habe mit dem Indikativ gleichlautet, steht die K2-Ersatzform hätte; wenn sei eindeutig ist, bleibt sei, und wäre kann als Ersatz erscheinen, falls die Person die eindeutige Form verhindert. Ein zusätzlicher zurückliegender Plusquamperfektbezug wird nicht mechanisch an einer eigenen dritten Form erkannt.",
        merksatz: "Vergangene indirekte Rede wird mit einer K1-Perfektkette wiedergegeben; Gleichlaut ersetzt sie, nicht eine beliebige Zeitverschiebung.",
        probe: "Bestimme, ob der Ausgangssatz in Präteritum, Perfekt oder Plusquamperfekt steht. Bilde dann das Partizip II, wähle haben oder sein und prüfe die Eindeutigkeit von habe/sei.",
        signalWords: ["Präteritum → habe/sei + Partizip II", "Perfekt → habe/sei + Partizip II", "Plusquamperfekt → habe/sei + Partizip II", "habe gleichlautend → hätte + Partizip II", "sein-Verb eindeutig: sei + Partizip II"],
        typicalTrap: "Die drei Vergangenheitstempora der direkten Rede erzeugen in der K1 keine drei formal neuen Zeitformen. Auch vergangene direkte Aussagen mit klaren sein-Verben werden nicht mit haben gebildet.",
        examples: [
          { ok: "Er sagt, er habe den Bericht gestern gelesen.", bad: "Er sagt, er hat den Bericht gestern gelesen.", why: "Habe + gelesen gibt die vergangene Aussage in K1 wieder." },
          { ok: "Sie berichtet, sie sei pünktlich angekommen.", bad: "Sie berichtet, sie habe pünktlich angekommen.", why: "Ankommen bildet die Vergangenheit mit sein." },
          { ok: "Sie erklären, sie hätten die Daten bereits geprüft.", bad: "Sie erklären, sie habe die Daten bereits geprüft.", why: "Bei wir/sie-Plural ist hätten die eindeutige Ersatzform für den gleichlautenden K1." },
          { ok: "Der Zeuge sagt, dass er damals geblieben sei.", bad: "Der Zeuge sagt, dass er damals geblieben war sei.", why: "Vergangene indirekte Rede verwendet eine einzige K1-Perfektkette: geblieben sei." }
        ],
        tables: [
          {
            title: "Vergangenheit in indirekter Rede",
            headers: ["Ausgangstempus", "K1-Kette", "Ersatz bei Gleichlaut", "Beispiel"],
            rows: [
              ["Präteritum", "habe/sei + Partizip II", "hätte/wäre + Partizip II", "er habe geschrieben"],
              ["Perfekt", "habe/sei + Partizip II", "hätte/wäre + Partizip II", "sie sei gekommen"],
              ["Plusquamperfekt", "habe/sei + Partizip II", "hätte/wäre + Partizip II", "er habe entschieden"],
              ["haben-Verb", "habe/hätte + Partizip II", "nach Person", "er habe gelesen"],
              ["sein-Verb", "sei/wäre + Partizip II", "nach Person", "sie sei angekommen"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Perfekt in K1", level: "B2",
          prompt: "[Indirekte Rede – Vergangenheit] Welche Wiedergabe nutzt die korrekte K1-Kette?",
          options: ["Er sagt, er las den Bericht.", "Er sagt, er habe den Bericht gelesen.", "Er sagt, er hatte den Bericht gelesen gehabt.", "Er sagt, er würde den Bericht lesen gehabt."],
          correct: 1,
          rule: "Habe gelesen bildet die vergangene indirekte Rede mit klarer K1."
        },
        {
          type: "gap", topic: "Vergangenes sein-Verb", level: "B2",
          prompt: "[Indirekte Rede – Vergangenheit; ankommen] Sie berichtet, sie ___ pünktlich angekommen.",
          answer: "sei",
          rule: "Ankommen bildet die Perfektkette mit sein; sei ist die eindeutige K1-Form."
        },
        {
          type: "words", topic: "Ersatzform der Vergangenheit", level: "B2",
          prompt: "[Indirekte Rede – Vergangenheit; K1 gleichlautend] Ordne die Wörter.",
          words: ["geprüft.", "hätten", "bereits", "Dateien", "sie", "die", "sagen,", "Sie"],
          answer: "Sie sagen, sie hätten die Dateien bereits geprüft.",
          rule: "Hätten ist als Ersatzform mit dem Partizip II geprüft zu verbinden."
        }
      ]
    },
    "b2c1-m10-c61": {
      status: "ready",
      subtitle: "Wiedergabe von Aufforderungen, Gerüchten und Selbstaussagen",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Aufforderungen und Pflichten werden mit sollen wiedergegeben: Die Leiterin sagte, ich solle warten. Für eine höfliche Bitte kann mögen mit Konjunktiv stehen: Er bat, sie möge Platz nehmen. Gerüchte und Aussagen anderer erscheinen mit sollen oder sprachlichen Quellen wie angeblich, laut und dem Bericht zufolge. Wollen in berichtender Rede kennzeichnet dagegen eine Selbstaussage oder eigene Behauptung der Person und distanziert den Berichterstatter von deren Wahrheitsgehalt.",
        merksatz: "Soll ordnet Befehl oder fremde Aussage einer Quelle zu, mögen mildert die Bitte, wollen kennzeichnet die eigene Behauptung der Subjektperson.",
        probe: "Frage zuerst nach der Funktion: Pflicht oder Bitte, fremde Quelle oder Selbstaussage. Wähle dann sollen, mögen, wollen oder eine explizite Quellenformel und prüfe die Form in indirekter Rede.",
        signalWords: ["sollen: Pflicht oder Aussage anderer", "mögen: höfliche Bitte", "laut / zufolge / angeblich: fremde Quelle", "wollen: eigene Behauptung", "[Aufforderung/Pflicht] gegenüber [Gerücht] eindeutig"],
        typicalTrap: "Sollen kann zwei Quellenlogiken tragen, ist aber mit Kontextmarker klar. Will drückt im Redewiedergabekontext keine bloße Zukunftsabsicht aus, sondern die eigene Behauptung der referierten Person.",
        examples: [
          { ok: "Die Vorgesetzte sagt, wir sollen den Eingang freihalten.", bad: "Die Vorgesetzte sagt, wir mögen den Eingang freihalten.", why: "Sollen gibt hier die verpflichtende Aufforderung wieder." },
          { ok: "Er bittet, sie möge sich zunächst kurz melden.", bad: "Er bittet, sie soll sich zunächst höflich melden.", why: "Möge eignet sich als markierte höfliche Bitte." },
          { ok: "Laut dem Bericht soll die Frist bereits abgelaufen sein.", bad: "Laut dem Bericht muss die Frist bereits abgelaufen sein.", why: "Soll ordnet die Information dem Bericht als Quelle zu." },
          { ok: "Der Zeuge will den Vorfall selbst beobachtet haben.", bad: "Der Zeuge soll den Vorfall selbst beobachtet haben.", why: "Wollen kennzeichnet die eigene Behauptung des Zeugen." }
        ],
        tables: [
          {
            title: "Funktion und Quellmarkierung",
            headers: ["Funktion", "Marker", "Bedeutung", "Beispiel"],
            rows: [
              ["Aufforderung / Pflicht", "sollen", "Vorgabe einer Quelle", "Wir sollen warten."],
              ["höfliche Bitte", "mögen", "markierte höfliche Bitte", "Sie möge eintreten."],
              ["Gerücht / fremde Aussage", "sollen, angeblich, laut, zufolge", "Distanz zur Quelle", "Er soll krank sein."],
              ["Selbstaussage", "wollen", "eigene Behauptung", "Er will es gesehen haben."],
              ["Ausdruck der Quelle", "laut Bericht / zufolge", "explizite Zuweisung", "Laut Bericht stimmt es."]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Höfliche Bitte", level: "C1",
          prompt: "[höfliche Bitte; Redewiedergabe] Welche Form betont die Bitte?",
          options: ["Der Gastgeber sagt, der Gast soll Platz nehmen.", "Der Gastgeber bittet, der Gast müsse Platz nehmen.", "Der Gastgeber bittet, der Gast möge Platz nehmen.", "Der Gastgeber sagt, der Gast wolle Platz nehmen."],
          correct: 2,
          rule: "Möge ist die markierte höfliche Wiedergabe einer Bitte."
        },
        {
          type: "gap", topic: "Selbstaussage", level: "C1",
          prompt: "[Selbstaussage / eigene Behauptung; Gegenwart] Der Zeuge ___ den Ablauf genau kennen.",
          answer: "will",
          rule: "Will markiert die eigene Behauptung des Zeugen und nicht eine neutrale fremde Quelle."
        },
        {
          type: "words", topic: "Gerüchtquelle", level: "C1",
          prompt: "[Gerücht / Aussage anderer; Vergangenheit] Ordne die Wörter.",
          words: ["haben.", "soll", "früh", "Der", "Bericht", "Fehler", "den", "entdeckt"],
          answer: "Der Bericht soll den Fehler früh entdeckt haben.",
          rule: "Soll + entdeckt haben ordnet die vergangene Information einer fremden Quelle zu."
        }
      ]
    }
  },
  partnerseiten: {
    "b2c1-m09": {
      number: 8,
      title: "Adjektivendungen – Bildbeschreibung",
      prompt: "Beschreibt allein oder zu zweit ein selbst erfundenes, detailliertes Bild einer Arbeitsumgebung. Person A nennt Orte, Personen und Gegenstände mit wechselnden Artikelwörtern, Person B erklärt die Adjektivendung und formuliert einen Vergleich; bei Einzelarbeit wird die Rolle gewechselt. Markiert außerdem ein Partizip als aktiv, passiv oder abgeschlossen und ergänzt einen kurzen Redewiedergabevergleich, wenn ihr die Bildstimme als Aussage einbaut.",
      prompts: [
        "Beschreibt drei Vordergrundobjekte erst mit bestimmtem, dann mit unbestimmtem Artikel und korrigiert die Endungen.",
        "Setzt alle oder viele vor eine Adjektivgruppe und erklärt, warum die Pluralendungen verschieden ausfallen.",
        "Vergleicht zwei Bildausschnitte mit als und wie und baut einen je-desto-Satz ein.",
        "Beschreibt eine handelnde und eine betroffene Person mit Partizip I oder II; klärt dabei auch ein zu-lösendes Detail."
      ],
      redemittel: [
        "Im Vordergrund steht ein sorgfältig beschrifteter Gegenstand.",
        "Links befinden sich alle wichtigen Arbeitsmaterialien.",
        "Viele neue Hinweise sind deutlich sichtbar.",
        "Diese Darstellung wirkt genauer als die frühere.",
        "Die rechte Fläche ist genauso hell wie die linke.",
        "Je näher wir an das Detail gehen, desto klarer wird der Unterschied.",
        "Der wartende Besucher steht noch vor dem Eingang.",
        "Der reparierte Monitor leuchtet wieder regelmäßig.",
        "Die angekommene Lieferung liegt auf dem Tisch.",
        "Laut der Bildlegende soll das Treffen bereits begonnen haben."
      ]
    }
  }
});

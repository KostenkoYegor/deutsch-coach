(window.B2C1_PACKS = window.B2C1_PACKS || []).push({
  id: "p17",
  chapters: {
    "b2c1-m12-c73": {
      status: "ready",
      subtitle: "Doppelkonnektoren",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Doppelkonnektoren bestehen aus zwei festen Teilen, die zusammenwirken. Sowohl ... als auch verbindet zwei gleichwertige Glieder oder Teilsätze; weder ... noch schließt beide aus; nicht nur ... sondern auch kennzeichnet eine unerwartete Erweiterung. Entweder ... oder setzt Alternativen in Beziehung, zwar ... aber markiert einen konzessiven Gegensatz. Einerseits ... andererseits stellt zwei Seiten gegenüber. Bei gereihten Satzgliedern müssen die Teile parallel gebaut und die zweite Konnektorhälfte darf nicht verwechselt werden.",
        merksatz: "Beide Hälften gehören zusammen: entweder–oder, weder–noch, zwar–aber und sowohl–als auch.",
        probe: "Entscheide zuerst die logische Beziehung: Hinzufügung, Ausschluss, Alternative oder Gegensatz. Ergänze erst danach den zweiten Teil und prüfe, ob beide Konnektorhälften gleichartige Satzglieder einleiten.",
        signalWords: ["sowohl ... als auch: Hinzufügung", "weder ... noch: beide ausgeschlossen", "entweder ... oder: Alternative", "zwar ... aber: Gegensatz", "einerseits ... andererseits: zwei Seiten"],
        typicalTrap: "Die zweite Hälfte wird häufig aus einem anderen Paar übernommen, etwa weder ... oder oder zwar ... sondern. Auch die scheinbar ähnliche Erweiterung nicht nur ... sondern auch ist ein eigenes Paar.",
        examples: [
          { ok: "Das Team prüft sowohl die Kosten als auch die Lieferzeit.", bad: "Das Team prüft sowohl die Kosten und auch die Lieferzeit.", why: "Sowohl verlangt in der zweiten Hälfte als auch." },
          { ok: "Weder der frühe Bus noch der späte Zug fährt am Feiertag.", bad: "Weder der frühe Bus oder der späte Zug fährt am Feiertag.", why: "Der doppelte Ausschluss wird mit weder ... noch gebildet." },
          { ok: "Zwar ist die Prüfung streng, aber die Aufgaben sind klar formuliert.", bad: "Zwar ist die Prüfung streng, sondern die Aufgaben sind klar formuliert.", why: "Zwar bildet den konzessiven Doppelkonnektor mit aber." },
          { ok: "Die Leitung hat nicht nur die Risiken geprüft, sondern auch eine Lösung vorbereitet.", bad: "Die Leitung hat nicht nur die Risiken geprüft, als auch eine Lösung vorbereitet.", why: "Nach nicht nur muss in der Erweiterung sondern auch stehen." }
        ],
        tables: [
          {
            title: "Feste Paarungen",
            headers: ["Beziehung", "Erster Teil", "Zweiter Teil", "Beispiel"],
            rows: [
              ["Hinzufügung", "sowohl", "als auch", "sowohl pünktlich als auch genau"],
              ["Ausschluss", "weder", "noch", "weder laut noch unklar"],
              ["Alternative", "entweder", "oder", "entweder heute oder morgen"],
              ["Gegensatz", "zwar", "aber / doch", "zwar teuer, aber haltbar"],
              ["Erweiterung", "nicht nur", "sondern auch", "nicht nur lesen, sondern auch schreiben"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Doppelter Ausschluss", level: "B2/C1",
          prompt: "[beide Alternativen ausgeschlossen; passendes festes Paar] Welche Fassung ist korrekt?",
          options: ["Sowohl der frühe Termin noch der späte Termin ist frei.", "Entweder der frühe Termin noch der späte Termin ist frei.", "Weder der frühe Termin noch der späte Termin ist frei.", "Zwar der frühe Termin noch der späte Termin ist frei."],
          correct: 2,
          rule: "Weder und noch schließen beide Termine gemeinsam aus."
        },
        {
          type: "gap", topic: "Konzessiver Doppelkonnektor", level: "B2/C1",
          prompt: "[Gegensatz; die erste Hälfte eines zwar-aber-Paares] ___ ist der Entwurf knapp, aber er enthält alle Pflichtpunkte.",
          answer: "Zwar",
          rule: "Mit aber bildet zwar den konzessiven Doppelkonnektor."
        },
        {
          type: "words", topic: "Gegenüberstellung", level: "B2/C1",
          prompt: "[zwei ausdrücklich zugewiesene Seiten] Beginne mit „Einerseits“. Ordne die Wörter.",
          words: ["sie", "lauter.", "andererseits", "Anlage", "Einerseits", "Strom,", "die", "neue", "spart", "arbeitet"],
          answer: "Einerseits spart die neue Anlage Strom, andererseits arbeitet sie lauter.",
          rule: "Einerseits und andererseits stellen den niedrigen Stromverbrauch und die größere Lautstärke gegenüber."
        }
      ]
    },
    "b2c1-m12-c74": {
      status: "ready",
      subtitle: "Negationswörter",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Negationswörter bilden verschiedene Arten der Verneinung. Nicht verneint einen Satzteil oder den ganzen Satz. Kein ist ein verneinender Artikel zum Nomen. Niemand verneint eine Person und nichts eine Sache. Zeitangaben wie nie und niemals verneinen den Zeitpunkt, Ortsangaben wie nirgends oder nirgendwo den Aufenthaltsort; nirgendwohin und nirgendwoher enthalten zusätzlich eine Richtung. Ein normaler deutscher Satz enthält bei diesen Negationswörtern nur die einfache Verneinung, nicht zusätzlich nicht.",
        merksatz: "Nomen: kein. Person: niemand. Sache: nichts. Zeit: nie. Ort: nirgendwo; Richtung: nirgendwohin oder nirgendwoher.",
        probe: "Bestimme zuerst, was verneint werden soll: Aussage, Nomen, Person, Sache, Zeit, Ort oder Richtung. Prüfe dann, ob ein zusätzliches nicht eine doppelte Verneinung erzeugt.",
        signalWords: ["kein: Nomen negieren", "niemand: Person negieren", "nichts: Sache negieren", "nie/niemals: Zeit negieren", "nirgendwo/-hin/-her: Ort und Richtung"],
        typicalTrap: "Nicht niemand bedeutet im formalen Deutschen nicht die einfache Verneinung einer Person. Auch keineswegs passt nicht automatisch in eine Orts- oder Personenlücke; es verneint die Intensität oder Gültigkeit einer Aussage.",
        examples: [
          { ok: "In der Schublade lag kein Dokument.", bad: "In der Schublade lag nicht kein Dokument.", why: "Kein Dokument ist bereits die Verneinung des Nomens; ein zusätzliches nicht wäre doppelt." },
          { ok: "Niemand kannte den neuen Zugangscode.", bad: "Kein kannte den neuen Zugangscode.", why: "Für eine verneinte Person steht niemand allein als Pronomen." },
          { ok: "Nach dem Test enthielt die Kiste nichts.", bad: "Nach dem Test enthielt die Kiste kein.", why: "Nichts vertritt eine Sache oder den leeren Inhalt; kein benötigt ein Nomen." },
          { ok: "Der Fahrer wollte nirgendwohin weiterfahren.", bad: "Der Fahrer wollte nirgends hin weiterfahren.", why: "Nirgendwohin bezeichnet ausdrücklich die Richtung, in der kein Ziel liegt." }
        ],
        tables: [
          {
            title: "Negiertes Element",
            headers: ["Bereich", "Negationswort", "Verteilung im Satz", "Beispiel"],
            rows: [
              ["Nomen", "kein-", "mit Nominalform", "kein Brief"],
              ["Person", "niemand", "oft Subjekt oder Objekt", "Niemand antwortete."],
              ["Sache", "nichts", "Pronomen", "Nichts fehlt."],
              ["Zeit", "nie / niemals", "Zeitangabe", "Das passiert nie."],
              ["Ort / Richtung", "nirgendwo / nirgendwohin", "Position oder Ziel", "nirgendwo bleiben / nirgendwohin gehen"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Personenverneinung", level: "B2",
          prompt: "[keine Person meldet sich; Nominativpronomen] Welche Fassung ist korrekt?",
          options: ["Kein meldet sich für den Zusatztermin an.", "Nichts meldet sich für den Zusatztermin an.", "Nie meldet sich für den Zusatztermin an.", "Niemand meldet sich für den Zusatztermin an."],
          correct: 3,
          rule: "Niemand verneint eine Person und kann allein als Subjekt stehen."
        },
        {
          type: "gap", topic: "Sachenverneinung", level: "B2",
          prompt: "[kein Gegenstand und keine Sache; Akkusativobjekt] Der Forscher fand ___ im leeren Raum.",
          answer: "nichts",
          rule: "Nichts verneint eine Sache oder ein Akkusativobjekt, ohne ein Nomen zu benötigen."
        },
        {
          type: "words", topic: "Ortsverneinung", level: "B2",
          prompt: "[an keinem Ort; Aufenthaltsposition ohne Richtungsziel] Beginne mit „Ich“. Ordne die Wörter.",
          words: ["gefunden.", "ihn", "Ich", "nirgendwo", "habe"],
          answer: "Ich habe ihn nirgendwo gefunden.",
          rule: "Nirgendwo verneint jeden möglichen Aufenthaltsort; wohin oder woher ist nicht gemeint."
        }
      ]
    },
    "b2c1-m12-c75": {
      status: "ready",
      subtitle: "Irgend…",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Irgend- macht eine Angabe absichtlich unbestimmt: irgendwer bezeichnet eine beliebige Person, irgendetwas eine beliebige Sache, irgendein(e)- ein beliebiges Nomen. Diese Artikelwörter werden nach Kasus, Genus und Numerus dekliniert: irgendein Mitarbeiter, irgendeine Liste, irgendein Gerät, irgendeinen Vorschlag. Irgendwann nennt eine beliebige Zeit, irgendwie eine beliebige Art, irgendwo einen beliebigen Aufenthaltsort, irgendwohin einen beliebigen Zielort und irgendwoher eine beliebige Herkunft. Eine bloße Ortsangabe wird damit nicht automatisch in eine Richtungsangabe verwandelt.",
        merksatz: "Irgend- heißt meist beliebig oder unbestimmt. Wo: irgendwo; wohin: irgendwohin; woher: irgendwoher.",
        probe: "Bestimme zuerst die Wortart und die Frage nach Person, Sache, Zeit, Art, Ort oder Richtung. Bei irgendein prüfe Genus, Numerus und Kasus; bei Ortsformen wähle genau zwischen Wo, Wohin und Woher.",
        signalWords: ["irgendwer: beliebige Person", "irgendetwas: beliebige Sache", "irgendein-/irgendeine-: beliebiges Nomen", "irgendwann/irgendwie: Zeit oder Art", "irgendwo/irgendwohin/irgendwoher: Ort/Richtung"],
        typicalTrap: "Irgendwohin ist kein Synonym für irgendwo: Es verlangt eine Bewegung oder ein Ziel. Vor einem maskulinen Akkusativ lautet die Form irgendeinen, nicht irgendein.",
        examples: [
          { ok: "Irgendwer hat die leere Mappe aufgeräumt.", bad: "Irgendetwas hat die leere Mappe aufgeräumt.", why: "Die handelnde Person ist unbestimmt; dafür steht irgendwer." },
          { ok: "Ich brauche irgendeinen neutralen Umschlag.", bad: "Ich brauche irgendein neutralen Umschlag.", why: "Umschlag ist maskulin und erscheint hier im Akkusativ; die Form lautet irgendeinen." },
          { ok: "Wir treffen uns irgendwo im Bahnhof.", bad: "Wir treffen uns irgendwohin im Bahnhof.", why: "Die Verabredung bezeichnet eine Position, nicht eine Bewegung zu einem Ziel." },
          { ok: "Der Ball rollte irgendwohin in die Ecke.", bad: "Der Ball rollte irgendwo in die Ecke.", why: "In die Ecke benennt ein Ziel; dafür passt irgendwohin." }
        ],
        tables: [
          {
            title: "Bedeutung von irgend-",
            headers: ["Frage", "Form", "Bereich", "Beispiel"],
            rows: [
              ["Wer?", "irgendwer", "beliebige Person", "Irgendwer kommt."],
              ["Was?", "irgendetwas", "beliebige Sache", "Irgendetwas fehlt."],
              ["Welche?", "irgendein-", "beliebiges Nomen", "irgendeinen Stift"],
              ["Wann?/Wie?", "irgendwann / irgendwie", "Zeit / Art", "irgendwann beginnen"],
              ["Wo?/Wohin?/Woher?", "irgendwo / -hin / -her", "Ort / Richtung / Herkunft", "irgendwohin gehen"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Unbestimmter Zielort", level: "B2",
          prompt: "[Frage Wohin?; ein beliebiger Zielort] Welches Wort passt?",
          options: ["Wir können irgendwohin fahren, wenn die Straße frei ist.", "Wir können irgendwann fahren, wenn die Straße frei ist.", "Wir können irgendwo fahren, wenn die Straße frei ist.", "Wir können irgendwie fahren, wenn die Straße frei ist."],
          correct: 0,
          rule: "Irgendwohin bezeichnet einen beliebigen Zielort und passt zur Richtungsfrage wohin."
        },
        {
          type: "gap", topic: "Unbestimmte Person", level: "B2",
          prompt: "[beliebige Person im Nominativ; kein Gegenstand] ___ hat den Zettel verschoben.",
          answer: "Irgendwer",
          rule: "Irgendwer steht für eine unbestimmte Person und kann Subjekt sein."
        },
        {
          type: "words", topic: "Deklinierter beliebiger Gegenstand", level: "B2",
          prompt: "[beliebiger männlicher Gegenstand im Akkusativ] Beginne mit „Ich“. Ordne die Wörter.",
          words: ["Stift.", "leihe", "irgendeinen", "Ich", "dir"],
          answer: "Ich leihe dir irgendeinen Stift.",
          rule: "Zum maskulinen Stift im Akkusativ passt die Form irgendeinen."
        }
      ]
    },
    "b2c1-m12-c76": {
      status: "ready",
      subtitle: "Position und Direktion",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Positionsverben beschreiben einen Zustand und beantworten Wo?; Direktionsverben beschreiben eine Bewegung oder das Herstellen eines neuen Zustands und beantworten Wohin? Mit Wechselpräpositionen folgt auf Wo ein Dativ, auf Wohin ein Akkusativ. Zu den Paaren gehören stehen–stellen, sitzen–sich setzen, liegen–legen und das Verb hängen. Das intransitive Zustandsverb hängen ist stark: etwas hängt, hing, hat gehangen. Das transitive Richtungsverb hängen ist schwach: man hängt etwas, hängte etwas, hat etwas gehängt. So wird der Unterschied zwischen einem hängenden Gegenstand und der Handlung des Aufhängens deutlich.",
        merksatz: "Wo: Zustand, Dativ und oft stehen, sitzen, liegen oder hängen. Wohin: Bewegung, Akkusativ und stellen, setzen, legen oder hängen.",
        probe: "Frage zuerst Wo? oder Wohin? Bestimme danach die ergänzende Präposition und den Kasus. Bei hängen prüfe zusätzlich, ob ein bereits bestehender Zustand oder eine bewusste Aufhänghandlung ausgedrückt wird.",
        signalWords: ["Wo? + Dativ: Position", "Wohin? + Akkusativ: Direktion", "stehen/stellen", "sitzen/setzen und liegen/legen", "hängen: Zustand stark, Handlung schwach"],
        typicalTrap: "Ein lokaler Akkusativ ist nur dann korrekt, wenn er eine Richtung markiert. Bei hängen darf die starke Form hing nicht für die transitive Aufhänghandlung eingesetzt werden; umgekehrt ist hängte für einen bloßen Zustand nicht die passende Form.",
        examples: [
          { ok: "Die Lampe hängt über dem Tisch.", bad: "Die Lampe hängt über den Tisch.", why: "Hängt bezeichnet den Zustand; mit über steht daher der Dativ dem Tisch." },
          { ok: "Er stellt die Lampe über den Tisch.", bad: "Er stellt die Lampe über dem Tisch.", why: "Stellen beschreibt die neue Position als Richtung und verlangt den Akkusativ." },
          { ok: "Das Bild hing lange im Flur.", bad: "Das Bild hängte lange im Flur.", why: "Der andauernde Zustand wird mit der starken Form hing gebildet." },
          { ok: "Lena hängte den Kalender an die Tür.", bad: "Lena hing den Kalender an die Tür.", why: "Das transitive Aufhängen ist eine Handlung und verlangt die schwache Form hängte." }
        ],
        tables: [
          {
            title: "Position oder Direktion",
            headers: ["Frage", "Bedeutung", "Verbpaar", "Kasusbeispiel"],
            rows: [
              ["Wo?", "bestehender Zustand", "stehen", "auf dem Tisch stehen"],
              ["Wohin?", "Zustand herstellen", "stellen", "auf den Tisch stellen"],
              ["Wo?", "sich befinden", "sitzen / liegen", "auf dem Stuhl sitzen; im Regal liegen"],
              ["Wohin?", "bewegen oder ablegen", "sich setzen / legen", "auf den Stuhl setzen; ins Regal legen"],
              ["Wo?/Wohin?", "hängen", "stark: hing / schwach: hängte", "an der Wand hängen / an die Wand hängen"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Richtung mit stellen", level: "B2",
          prompt: "[Frage Wohin?; Richtungsakkusativ mit stellen] Welche Fassung ist korrekt?",
          options: ["Lena stellt die Vase auf der Tisch.", "Lena stellt die Vase auf den Tisch.", "Lena steht die Vase auf den Tisch.", "Lena stellt die Vase auf dem Tische."],
          correct: 1,
          rule: "Stellen beschreibt die Richtung; auf verlangt dafür den Akkusativ den Tisch."
        },
        {
          type: "gap", topic: "Hängender Zustand", level: "B2",
          prompt: "[Position in der Gegenwart, nicht Aufhänghandlung; starker Zustand] Das Bild ___ seit Jahren an der Wand.",
          answer: "hängt",
          rule: "Die bestehende Lage verlangt die starke Zustandsform hängt und den Dativ an der Wand."
        },
        {
          type: "words", topic: "Schwaches hängen", level: "B2",
          prompt: "[bewusste Bewegung zum Ziel; schwaches transitives Verb] Beginne mit „Er“. Ordne die Wörter.",
          words: ["Haken.", "den", "Er", "an", "hängte", "Mantel", "den"],
          answer: "Er hängte den Mantel an den Haken.",
          rule: "Hängte ist die schwache Vergangenheitsform der transitiven Aufhänghandlung; an den Haken markiert die Richtung."
        }
      ]
    },
    "b2c1-m12-c77": {
      status: "ready",
      subtitle: "Es",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Das Wort es hat mehrere deutlich verschiedene Funktionen. Als Personalpronomen kann es sich auf ein bekanntes sächliches Nomen oder einen vollständigen Sachverhalt beziehen und durch diesen Bezug ersetzt werden. Das Vorfeld-es ist ein formales Platzhalter-es in Aussagesätzen; es ermöglicht Position zwei für das finite Verb und entfällt, wenn ein anderes Glied ins Vorfeld rückt: Es warten Gäste / Gäste warten. Das unpersönliche es tritt bei Wetter, Zeit, Befinden, Geräuschen oder anderen ereignishaften Verwendungen auf und hat kein greifbares Bezugsnomen. Ein Korrelat-es nimmt dagegen vorweg, was ein dass-Satz oder eine Infinitivgruppe erklärt: Es freut mich, dass du kommst.",
        merksatz: "Personal-es hat einen Bezug. Vorfeld-es kann verschwinden. Unpersönliches es ist Teil der Wendung. Korrelat-es weist auf einen folgenden Inhaltssatz.",
        probe: "Suche zuerst ein echtes Bezugswort. Prüfe, ob es als reines Vorfeld wegfallen kann oder ob es in einer festen unpersönlichen Konstruktion nötig ist. Bei einem folgenden dass-Satz oder zu-Infinitiv prüfe, ob es als Korrelat den Inhalt ankündigt.",
        signalWords: ["Personalpronomen: bekanntes Neutrum oder Sachverhalt", "Vorfeld-es: Positionsfüller", "unpersönlich: Wetter, Zeit, Befinden, Geräusch", "Korrelat-es: Verweis auf dass-/Infinitivsatz", "dass-Satz: Korrelat prüfen"],
        typicalTrap: "Nur weil es in einem Satz steht, ist es nicht automatisch ein Personalpronomen. Das Vorfeld-es und das Korrelat-es dürfen nicht gleichgesetzt werden: Das Korrelat ist mit dem folgenden Inhaltssatz verknüpft, während Vorfeld-es entfallen kann.",
        examples: [
          { ok: "Das Paket kam an; es war unbeschädigt.", bad: "Das Paket kam an; es regnete unbeschädigt.", why: "Es im ersten Satz bezieht sich als Personalpronomen auf das neutrale Nomen Paket." },
          { ok: "Es stehen drei Fahrräder vor der Tür.", bad: "Es drei Fahrräder stehen vor der Tür.", why: "Im Hauptsatz ist es das formale Vorfeld und steht stehen an Position zwei." },
          { ok: "Es schneit seit dem frühen Morgen.", bad: "Der Schnee schneit seit dem frühen Morgen.", why: "Beim Wetterverb gibt es das unpersönliche es ohne Bezugsnomen; der Inhaltskern ist schneit." },
          { ok: "Es ist wichtig, dass wir pünktlich beginnen.", bad: "Pünktlich wir wichtig, dass beginnen.", why: "Das erste es ist ein Korrelat, das den folgenden dass-Satz ankündigt." }
        ],
        tables: [
          {
            title: "Vier Verwendungen von es",
            headers: ["Typ", "Erkennungsmerkmal", "Kann entfallen?", "Beispiel"],
            rows: [
              ["Personalpronomen", "Bezug auf Neutrum/Sachverhalt", "nicht ohne Ersatz", "Das Gerät läuft; es ist neu."],
              ["Vorfeld-es", "füllt Position vor dem Verb", "ja, bei Umstellung", "Es kommen Gäste. / Gäste kommen."],
              ["unpersönlich", "Wetter, Zeit, Geräusch, Befinden", "oft nein", "Es regnet."],
              ["Korrelat", "weist auf dass-Satz oder Infinitiv", "abhängig von Konstruktion", "Es freut mich, dass ..."]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Personal-es", level: "B2",
          prompt: "[Bezug auf ein bekanntes sächliches Nomen; Personalpronomen] Welche Verwendung zeigt eindeutig ein Personal-es?",
          options: ["Es ist heute wieder sehr warm.", "Es scheint, als würde niemand warten.", "Das Paket ist schwer, und es bleibt verschlossen.", "Es freut Lena, dass alle früh ankommen."],
          correct: 2,
          rule: "Das zweite es bezieht sich eindeutig auf das bekannte neutrale Nomen Paket."
        },
        {
          type: "gap", topic: "Unpersönliches Wetter-es", level: "B2",
          prompt: "[unpersönliches Wetterereignis in der Gegenwart; kein Bezugwort] Draußen ___ es seit Stunden.",
          answer: "regnet",
          rule: "Regnen bildet mit dem unpersönlichen es die feste Wetterkonstruktion."
        },
        {
          type: "words", topic: "Vorfeldplatzhalter", level: "B2",
          prompt: "[formales Vorfeld-es; V2-Hauptsatz] Beginne mit „Es“. Ordne die Wörter.",
          words: ["Eingang.", "Gäste", "mehrere", "Es", "am", "warten"],
          answer: "Es warten mehrere Gäste am Eingang.",
          rule: "Es füllt das Vorfeld, damit das finite Verb warten an Position zwei steht."
        }
      ]
    },
    "b2c1-m12-c78": {
      status: "ready",
      subtitle: "Funktionsverbgefüge 1",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Funktionsverbgefüge sind fest etablierte Verbindungen aus einem Nomen und einem bedeutungsschwachen Verb. Zum sicheren Grundbestand gehören eine Entscheidung treffen, zur Verfügung stehen oder etwas zur Verfügung stellen, in Frage kommen, Kritik üben, in Betracht ziehen, Bescheid geben, Einfluss nehmen auf plus Akkusativ und einen Antrag stellen. Nomen, Verb, Artikel und Präposition bilden eine lexikalische Einheit: Das Nomen trägt die Hauptbedeutung, während das Verb eine Handlung oder Zustandsbeziehung formuliert. Änderungen wie eine Entscheidung machen oder Bescheid sagen sind keine frei gebildeten Alternativen.",
        merksatz: "Bei Funktionsverbgefügen immer die etablierte Kollokation lernen: Verb, Nomen, Artikel und Präposition gehören zusammen.",
        probe: "Nenne zunächst das Nomen und prüfe das genau dazugehörige Funktionsverb. Kontrolliere anschließend die erforderliche Präposition und die Form des Objekts; ersetze das Verb nur durch eine lexikalisch belegte Wendung.",
        signalWords: ["eine Entscheidung treffen", "zur Verfügung stehen / stellen", "in Frage kommen", "Kritik üben an", "in Betracht ziehen / Bescheid geben"],
        typicalTrap: "Ein Bedeutungsvergleich reicht nicht. Mischformen wie eine Entscheidung machen, ein Angebot in Betracht bringen oder einen Antrag geben gehören nicht zu den festgelegten Wendungen; sie dürfen nicht durch bloß ähnliche Bedeutung gerechtfertigt werden.",
        examples: [
          { ok: "Der Rat traf eine einstimmige Entscheidung.", bad: "Der Rat zog eine einstimmige Entscheidung.", why: "Die etablierte Wendung lautet eine Entscheidung treffen." },
          { ok: "Die Firma stellt den Saal zur Verfügung.", bad: "Die Firma gibt den Saal zur Verfügung.", why: "Für die Handlung des Bereitstellens lautet das Funktionsverb stellen." },
          { ok: "Der Ausschuss gibt den Beteiligten Bescheid.", bad: "Der Ausschuss sagt den Beteiligten Bescheid.", why: "Die etablierte Wendung lautet jemandem Bescheid geben." },
          { ok: "Der Vorschlag kommt nach der Prüfung in Frage.", bad: "Der Vorschlag geht nach der Prüfung in Frage.", why: "Die etablierte Zustandsvariante ist in Frage kommen." },
        ],
        tables: [
          {
            title: "Etablierte Fügungen",
            headers: ["Nomen", "Funktionsverb", "Erweiterung", "Beispiel"],
            rows: [
              ["eine Entscheidung", "treffen", "Akkusativ", "eine Entscheidung treffen"],
              ["ein Antrag", "stellen", "Akkusativ", "einen Antrag stellen"],
              ["Bescheid", "geben", "meist Dativobjekt", "jemandem Bescheid geben"],
              ["zur Verfügung", "stellen / stehen", "Objekt oder Subjekt", "Räume zur Verfügung stellen"],
              ["in Betracht", "ziehen", "Akkusativobjekt", "einen Vorschlag in Betracht ziehen"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "In Betracht ziehen", level: "B2",
          prompt: "[etablierte Wendung für das Prüfen einer Möglichkeit] Welche Fassung verwendet das richtige Funktionsverb?",
          options: ["Wir nehmen das neue Angebot in Betracht.", "Wir bringen das neue Angebot in Betracht.", "Wir legen das neue Angebot in Betracht.", "Wir ziehen das neue Angebot in Betracht."],
          correct: 3,
          rule: "Die fest etablierte Fügung lautet etwas in Betracht ziehen."
        },
        {
          type: "gap", topic: "Bescheid geben", level: "B2",
          prompt: "[Funktionsverbgefüge; passendes Nomen zum Verb geben] Die Leitung gibt den Beteiligten morgen ___.",
          answer: "Bescheid",
          rule: "Bescheid geben ist die etablierte Wendung für das Mitteilungshandeln."
        },
        {
          type: "words", topic: "Zur Verfügung stellen", level: "B2",
          prompt: "[bereitstellende Handlung; kein Zustandsverb] Beginne mit „Die“. Ordne die Wörter.",
          words: ["zur", "Raum", "stellt", "den", "Behörde", "Verfügung.", "Die"],
          answer: "Die Behörde stellt den Raum zur Verfügung.",
          rule: "Die Handlung des Bereitstellens wird durch zur Verfügung stellen ausgedrückt."
        }
      ]
    },
    "b2c1-m12-c79": {
      status: "ready",
      subtitle: "Funktionsverbgefüge 2",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Auf C1-Niveau werden etablierte Funktionsverbgefüge in komplexeren Aussagezusammenhängen sicher unterschieden. Ein Gremium kann eine Entscheidung treffen und einen Antrag stellen; ein Vorschlag kann in Frage kommen oder zur Verfügung stehen. Kritik wird geübt, Bescheid wird gegeben und Einfluss wird auf etwas im Akkusativ genommen. Alternativ darf ein Gegenstand in Betracht gezogen werden. Verb, Präposition und Kasus bleiben fest, auch wenn der Gesamtsatz mehrere Nebeninformationen enthält.",
        merksatz: "Das Nomen formuliert den abstrakten Vorgang; Präposition, Funktionsverb und Kasus bleiben im jeweiligen FVG verbindlich.",
        probe: "Bestimme, ob der Vorgang eintritt, verursacht, festgestellt oder bewertet wird. Wähle danach nur eine etablierte Kollokation und kontrolliere die zugehörige Präposition und den verlangten Kasus.",
        signalWords: ["Einfluss nehmen auf + Akkusativ", "Kritik üben an + Dativ", "eine Entscheidung treffen", "einen Antrag stellen", "in Frage kommen / in Betracht ziehen"],
        typicalTrap: "Bedeutungsnahe Verben erfassen die lexikalische Form nicht. Einfluss machen, Kritik geben und einen Antrag geben sind keine zulässigen Ersatzformen für die festgelegten Fügungen.",
        examples: [
          { ok: "Der Bericht nimmt Einfluss auf die weitere Entscheidung.", bad: "Der Bericht macht Einfluss auf die weitere Entscheidung.", why: "Die etablierte Fügung lautet Einfluss nehmen auf plus Akkusativ." },
          { ok: "Die Gruppe stellte nach der Beratung einen Antrag.", bad: "Die Gruppe gab nach der Beratung einen Antrag.", why: "Bei einem förmlichen Antrag ist stellen das festgelegte Funktionsverb." },
          { ok: "Die Opposition übte deutliche Kritik an der Vorlage.", bad: "Die Opposition gab deutliche Kritik an der Vorlage.", why: "Die Kollokation lautet Kritik an etwas üben." },
          { ok: "Das Gremium traf eine begründete Entscheidung.", bad: "Das Gremium machte eine begründete Entscheidung.", why: "Die fest etablierte Verbindung lautet eine Entscheidung treffen." }
        ],
        tables: [
          {
            title: "Textsprachliche Fügungen",
            headers: ["Bereich", "FVG", "Anschluss", "Beispiel"],
            rows: [
              ["Wirkung", "Einfluss nehmen", "auf + Akkusativ", "auf den Ablauf Einfluss nehmen"],
              ["Verfahren", "einen Antrag stellen", "Akkusativobjekt", "einen Antrag stellen"],
              ["Entscheidung", "eine Entscheidung treffen", "Akkusativobjekt", "eine Entscheidung treffen"],
              ["Argumentation", "Kritik üben", "an + Dativ", "Kritik an einem Bericht üben"],
              ["Prüfung", "in Betracht ziehen", "Akkusativobjekt", "einen Vorschlag in Betracht ziehen"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Einfluss nehmen", level: "C1",
          prompt: "[Funktionsverbgefüge; Ziel: Einfluss auf + Akkusativ] Welche Fassung ist korrekt?",
          options: ["Die Beratung nimmt Einfluss auf den weiteren Ablauf.", "Die Beratung macht Einfluss auf den weiteren Ablauf.", "Die Beratung gibt Einfluss auf den weiteren Ablauf.", "Die Beratung stellt Einfluss auf den weiteren Ablauf."],
          correct: 0,
          rule: "Einfluss wird in der etablierten Fügung mit nehmen und auf plus Akkusativ verbunden."
        },
        {
          type: "gap", topic: "Kritik üben", level: "C1",
          prompt: "[etablierte Wendung; an + Dativ benennt den Gegenstand] Die Opposition übte scharfe ___ an der Vorlage.",
          answer: "Kritik",
          rule: "Das fachsprachliche FVG lautet Kritik an etwas üben."
        },
        {
          type: "words", topic: "Antrag stellen", level: "C1",
          prompt: "[Funktionsverbgefüge; formeller Antrag; Beginne mit „Der“] Ordne die Wörter.",
          words: ["Antrag", "Vorschlag.", "stellte", "einen", "Der", "zum", "Ausschuss"],
          answer: "Der Ausschuss stellte einen Antrag zum Vorschlag.",
          rule: "Einen Antrag stellen ist die etablierte Fügung für den formellen Verfahrensschritt."
        }
      ]
    },
    "b2c1-m12-c80": {
      status: "ready",
      subtitle: "Wörter mit da-",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Pronominaladverbien mit da- vertreten Präpositionalgruppen, wenn sie sich auf Sachen, abstrakte Inhalte oder ganze Aussagen beziehen. Zwischen da- und einer Präposition, die mit einem Vokal beginnt, wird ein r eingefügt: darauf, daran, darüber, darunter, darin, daraus. Vor mit Konsonant beginnenden Präpositionen steht kein r: dafür, damit, davon, dazu, danach. Dasselbe r-Gesetz gilt bei den Frage- und Relativformen mit wo-: worauf, woran, worüber, worin, aber womit, wofür und wovon. Bei Personen stehen dagegen Präposition und Personal- oder Relativpronomen, etwa mit ihm, über sie, an wen oder mit der: dafür oder womit sind keine Personenformen.",
        merksatz: "Vokal am Präpositionsanfang: da-r- beziehungsweise wo-r-. Personen: Präposition plus Pronomen, nicht da- oder wo-.",
        probe: "Prüfe zuerst Person oder Sache beziehungsweise Inhalt. Setze bei Sachen die Präposition hinter da- oder wo- und kontrolliere den Anfangslaut: Vokal verlangt r. Bei Personen bilde stattdessen die passende Präposition mit Personal- oder Relativpronomen im verlangten Kasus.",
        signalWords: ["Sache/Inhalt: da-Pronominaladverb", "Vokalpräposition: daran, darauf, woran, worauf", "Konsonantpräposition: damit, dafür, wovon", "Person: mit ihm, über sie, an wen", "da-/wo- nicht für Personen"],
        typicalTrap: "Worüber und woüber dürfen nicht vertauscht werden, denn über beginnt mit einem Vokal. Umgekehrt braucht damit kein r. Das wichtigste Bedeutungsmerkmal ist jedoch Person gegen Sache: Mit wem fragen nach einer Person, womit nach einer Sache.",
        examples: [
          { ok: "Die Gruppe sprach über den Plan; sie sprach darüber.", bad: "Die Gruppe sprach über den Plan; sie sprach darüber ihn.", why: "Darüber ersetzt die Präpositionalgruppe über den Plan mit dem da-Pronominaladverb." },
          { ok: "Das ist das Thema, worüber wir gestern verhandelten.", bad: "Das ist das Thema, woüber wir gestern verhandelten.", why: "Weil über mit einem Vokal beginnt, braucht die wo-Form das r: worüber." },
          { ok: "Wir fragen, womit er den Tisch repariert hat.", bad: "Wir fragen, worrmit er den Tisch repariert hat.", why: "Mit beginnt mit einem Konsonanten; die korrekte Form ist womit ohne r." },
          { ok: "Der Kollege war da; wir sprachen mit ihm.", bad: "Der Kollege war da; wir sprachen damit.", why: "Bei einer Person steht die Präposition mit dem Personalpronomen: mit ihm." }
        ],
        tables: [
          {
            title: "da-, wo- und Personen",
            headers: ["Präposition", "da-Wort", "wo-Wort", "Personenform"],
            rows: [
              ["an", "daran", "woran", "an ihm / an wen"],
              ["auf", "darauf", "worauf", "auf sie / auf wen"],
              ["über", "darüber", "worüber", "über ihn / über wen"],
              ["mit", "damit", "womit", "mit ihr / mit wem"],
              ["für", "dafür", "wofür", "für ihn / für wen"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "R-Einschub nach da", level: "B2",
          prompt: "[Sache als Bezug; Präposition über beginnt mit einem Vokal] Welche Fassung ist korrekt?",
          options: ["Das ist der Bericht. Wir sprechen daran.", "Das ist der Bericht. Wir sprechen darüber.", "Das ist der Bericht. Wir sprechen dagegen.", "Das ist der Bericht. Wir sprechen davon."],
          correct: 1,
          rule: "Über beginnt mit einem Vokal; aus da- und über entsteht mit eingefügtem r die Form darüber."
        },
        {
          type: "gap", topic: "Person statt da-Wort", level: "B2",
          prompt: "[Person, nicht Sache; männlicher Akkusativbezug zu über] Wir haben gestern über ___ gesprochen: den Kollegen aus Berlin.",
          answer: "ihn",
          rule: "Bei dem männlichen Kollegen steht über mit dem Personalpronomen ihn, nicht darüber."
        },
        {
          type: "words", topic: "Darauf als Verweis", level: "B2",
          prompt: "[Verweis auf einen Sachverhalt; warten auf verlangt ein r nach da] Beginne mit „Wir“. Ordne die Wörter.",
          words: ["kommt.", "darauf,", "warten", "die", "Wir", "Freigabe", "dass"],
          answer: "Wir warten darauf, dass die Freigabe kommt.",
          rule: "Auf beginnt mit einem Vokal; darauf verweist auf den folgenden Sachverhalt."
        }
      ]
    },
    "b2c1-m12-c81": {
      status: "ready",
      subtitle: "Modalpartikeln",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Modalpartikeln verändern die pragmatische Haltung einer Äußerung, nicht den Sachverhalt selbst. Ja setzt geteiltes Wissen voraus oder erinnert an etwas Bekanntes; doch widerspricht einer Annahme oder macht eine Aufforderung drängender. Wohl kennzeichnet Vorläufigkeit oder Unsicherheit, eigentlich markiert eine Art Selbstkorrektur oder Hintergrundfrage. Denn zeigt in Fragen echtes Interesse, etwa erstaunte oder skeptische Erwartung. Halt und eben drücken eine als feststehend oder unabänderlich verstandene Lage aus, während mal eine Bitte oder Einladung abschwächt. Die Partikelbedeutung richtet sich nach Satzart, Betonung und Gesprächssituation.",
        merksatz: "Modalpartikeln steuern die Gesprächshaltung: bekannt, widersprochen, unsicher, interessiert, erstaunt, resigniert oder freundlich.",
        probe: "Ermittle zuerst, was die sprechende Person voraussetzt und wie sie wirken möchte. Ordne erst dann eine passende Partikel zu; dieselbe Wortform kann außerhalb der Modalpartikelstellung auch ein Adverb oder Konnektor sein.",
        signalWords: ["ja: gemeinsam bekannte Information", "doch: Widerspruch oder nachdrückliche Aufforderung", "wohl: vorsichtige Unsicherheit", "denn: echtes Interesse in Fragen", "etwa/wohl/mal: pragmatischen Effekt beachten"],
        typicalTrap: "Wohl als Adverb kann 'auf gute Weise' bedeuten, vielleicht kann epistemisch oder in einem Ausruf emphatisch sein. Bei Modalpartikeln zählt daher ausdrücklich die pragmatische Haltung und nicht eine isolierte Übersetzung des Wortes.",
        examples: [
          { ok: "Du kennst das Verfahren ja schon; deshalb wiederhole ich es nicht.", bad: "Du kennst das Verfahren denn schon; deshalb wiederhole ich es nicht.", why: "Ja setzt im Aussagesatz das bekannte Wissen des Gegenübers voraus." },
          { ok: "Das ist doch bereits die korrigierte Version!", bad: "Das ist ja bereits die korrigierte Version!", why: "Doch widerspricht hier der erkennbaren Gegenannahme, es sei noch die alte Version." },
          { ok: "Wann kommt denn der nächste Zug?", bad: "Wann kommt halt der nächste Zug?", why: "Denn kennzeichnet in der Frage das aufrichtige Interesse an der Antwort." },
          { ok: "Du wirst etwa nicht ohne Anmeldung gehen?", bad: "Du wirst wohl nicht ohne Anmeldung gehen?", why: "Etwa markiert die skeptisch-negative Erwartung in der Gegenfrage; wohl würde nur Unsicherheit ausdrücken." }
        ],
        tables: [
          {
            title: "Pragmatische Wirkung",
            headers: ["Partikel", "Sprecherhaltung", "Typische Form", "Beispiel"],
            rows: [
              ["ja", "gemeinsam bekannt", "Aussage", "Das weißt du ja."],
              ["doch", "Widerspruch / Nachdruck", "Aussage, Aufforderung", "Das stimmt doch."],
              ["wohl", "vorläufige Annahme", "Aussage, Frage", "Sie kommt wohl später."],
              ["denn", "neugieriges Interesse", "Frage", "Warum denn?"],
              ["mal", "freundliche Abschwächung", "Bitte, Einladung", "Komm mal her."],
              ["halt / eben", "Unabänderlichkeit", "Aussage", "Das ist halt so."]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Partikel etwa", level: "B2",
          prompt: "[pragmatischer Zweck: skeptische Überraschung und erwartete negative Antwort] Welche Frage passt?",
          options: ["Kann der Bericht denn schon fertig sein?", "Kann der Bericht wirklich schon fertig sein?", "Kann der Bericht etwa schon fertig sein?", "Kann der Bericht wohl schon fertig sein?"],
          correct: 2,
          rule: "Etwa markiert hier die erstaunte, skeptische Erwartung, dass der Bericht noch nicht fertig ist."
        },
        {
          type: "gap", topic: "Partikel doch", level: "B2",
          prompt: "[pragmatischer Zweck: Widerspruch zur Annahme des Gegenübers] Du warst ___ eingeladen; ich habe dich selbst auf die Liste gesetzt.",
          answer: "doch",
          rule: "Doch weist in der Aussage die gegenteilige Annahme zurück."
        },
        {
          type: "words", topic: "Partikel mal", level: "B2",
          prompt: "[pragmatischer Zweck: freundliche Abschwächung einer Bitte] Beginne mit „Räum“. Ordne die Wörter.",
          words: ["Zimmer", "mal", "Räum", "bitte", "auf.", "dein"],
          answer: "Räum bitte mal dein Zimmer auf.",
          rule: "Mal macht die Bitte freundlicher und weniger drängend; die abtrennbare Partikel auf steht am Satzende."
        }
      ]
    }
  }
});

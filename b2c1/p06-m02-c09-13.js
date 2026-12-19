(window.B2C1_PACKS = window.B2C1_PACKS || []).push({
  id: "p06",
  chapters: {
    "b2c1-m02-c09": {
      status: "ready",
      subtitle: "Echte Formen erkennen und würde + Infinitiv sinnvoll einsetzen",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Der Konjunktiv 2 der Gegenwart wird bei sein, haben, werden und bei Modalverben am sichersten mit den echten Formen gebildet: wäre, hätte, würde, könnte, müsste, sollte, dürfte, wollte, möchte. Bei vielen starken Verben entsteht die echte Form aus dem Präteritum und erhält, wo möglich, einen Umlaut: käme, ginge, gäbe, läge, säße, fände, täte, bliebe, ließe, riete, hielte, schriebe, spräche, wüsste. Bei müsste, könnte und dürfte steht ein Umlaut; sollte und wollte bleiben dagegen ohne Umlaut. Bei schwachen Verben ist die Konjunktiv-2-Form mit dem Präteritum identisch: machte kann daher sowohl Vergangenheit als auch Konjunktiv 2 bedeuten. In solchen Fällen macht würde machen die irreale Bedeutung eindeutig. Auch bei starken Verben ist würde + Infinitiv im heutigen Deutsch oft möglich: ich käme und ich würde kommen werden beide verstanden. Seltene literarische Varianten wie hälfe/hülfe, schwämme/schwömme oder stürbe sind auf C1 vor allem als Erkennungswissen wichtig, nicht als moderne Pflichtformen. Bräuchte ist eine echte Konjunktiv-2-Form; die unmissverständliche Umschreibung würde brauchen bleibt ebenfalls standardsprachlich.",
        merksatz: "Echte Formen bevorzugen, wenn sie klar erkennbar sind; würde + Infinitiv einsetzen, wenn die Form unkenntlich oder ungewohnt ist.",
        probe: "Bilde zuerst die Präteritumform. Ist die starke Form durch Umlaut oder bei Hilfs- und Modalverben eindeutig, ist sie echte Konjunktiv-2-Form; bleibt bei einem schwachen Verb keine sichtbare Veränderung, prüfe würde + Infinitiv.",
        signalWords: ["wäre", "hätte", "würde + Infinitiv", "Umlaut", "Modalverb", "Präteritum-identisch"],
        typicalTrap: "Sollen und wollen bilden sollte und wollte ohne Umlaut. Würde + Infinitiv ist bei starken Verben nicht automatisch falsch; der Gebrauch hängt von Klarheit, Stil und Häufigkeit ab.",
        examples: [
          { ok: "Wenn ich Zeit hätte, käme ich gern mit.", bad: "Wenn ich Zeit hatte, kam ich gern mit.", why: "Hätte und käme markieren die irreale Gegenwart; Präteritum tut das hier nicht." },
          { ok: "Sie würde das Formular heute ausfüllen.", bad: "Sie machte das Formular heute ausfüllen.", why: "Bei machte wäre der Modus nicht erkennbar; würde + Infinitiv ist eindeutig." },
          { ok: "Wir müssten den Termin verschieben.", bad: "Wir müßten den Termin verschieben.", why: "Müsste wird mit ü beziehungsweise neuer Rechtschreibung ohne Eszett geschrieben." },
          { ok: "Er wollte dir gern helfen.", bad: "Er wöllete dir gern helfen.", why: "Das Modalverb wollen hat im Konjunktiv 2 wollte ohne Umlaut." },
          { ok: "Ich wüsste keine bessere Lösung.", bad: "Ich weisste keine bessere Lösung.", why: "Zu wissen gehört die echte Konjunktiv-2-Form wüsste." }
        ],
        tables: [
          {
            title: "Echte Konjunktiv-2-Formen: sein, haben, werden, Modalverben",
            headers: ["Infinitiv", "ich", "du", "wir/sie", "Hinweis"],
            rows: [
              ["sein / haben", "wäre / hätte", "wär(e)st / hättest", "wären / hätten", "hochfrequent, meist echte Form"],
              ["werden", "würde", "würdest", "würden", "auch Hilfsverb für Umschreibung"],
              ["können / müssen", "könnte / müsste", "könntest / müsstest", "könnten / müssten", "mit Umlaut"],
              ["sollen / wollen", "sollte / wollte", "solltest / wolltest", "sollten / wollten", "ohne Umlaut"],
              ["dürfen / brauchen", "dürfte / bräuchte", "dürftest / bräuchtest", "dürften / bräuchten", "mit Umlaut; brauchen auch als würde brauchen"]
            ]
          },
          {
            title: "Starke Verben vs. würde + Infinitiv",
            headers: ["Verb", "echte Form", "Umschreibung", "Entscheidung"],
            rows: [
              ["kommen / gehen", "ich käme / ich ginge", "ich würde kommen / gehen", "beide modernsprachlich möglich"],
              ["wissen / geben", "ich wüsste / ich gäbe", "ich würde wissen / geben", "echte Form oft natürlicher"],
              ["bleiben / finden", "er bliebe / sie fände", "er würde bleiben / finden", "Stil und Klarheit entscheiden"],
              ["machen", "er machte", "er würde machen", "Umschreibung trennt Präteritum und K2"],
              ["lernen", "wir lernten", "wir würden lernen", "würde + Infinitiv vermeidet Formgleichheit"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Hilfsverb sein", level: "B2",
          prompt: "Welche Form ist eine echte Konjunktiv-2-Form von sein?",
          options: ["Ich war dort.", "Ich bin dort.", "Ich wäre dort.", "Ich würde dort sein gewesen."],
          correct: 2,
          rule: "Zu sein gehört im Konjunktiv 2 die eindeutige Form wäre."
        },
        {
          type: "mc", topic: "schwaches Verb", level: "B2",
          prompt: "Welche Form vermeidet bei machen die Verwechslung mit dem Präteritum?",
          options: ["Er machte die Aufgabe.", "Er würde die Aufgabe machen.", "Er machen würde die Aufgabe.", "Er machter die Aufgabe."],
          correct: 1,
          rule: "Bei schwachen Verben macht würde + Infinitiv die irreale Bedeutung eindeutig."
        },
        {
          type: "mc", topic: "Modalverb", level: "B2",
          prompt: "Welche Form enthält den korrekten Umlaut des Modalverbs müssen?",
          options: ["Wir musten gehen.", "Wir müßten gehen.", "Wir müsten gehen.", "Wir müssten gehen."],
          correct: 3,
          rule: "Die standardsprachliche Konjunktiv-2-Form ist müssten mit Umlaut."
        },
        {
          type: "mc", topic: "Modalverb ohne Umlaut", level: "B2",
          prompt: "Welche Konjunktiv-2-Form von sollen ist korrekt?",
          options: ["Du solltest reagieren.", "Du sölltest reagieren.", "Du sollst reagieren.", "Du solltest reagieren würdest."],
          correct: 0,
          rule: "Sollen bildet sollte und solltest ohne Umlaut."
        },
        {
          type: "mc", topic: "starkes Verb", level: "B2",
          prompt: "Absicht: echte Konjunktiv-2-Form ohne würde. Welche Form passt zu kommen?",
          options: ["Er würde kommen.", "Er kommte gern.", "Er käme gern.", "Er kam gestern."],
          correct: 2,
          rule: "Die echte Form zu kommen lautet käme; würde + Infinitiv wäre ebenfalls möglich, ist hier aber ausdrücklich ausgeschlossen."
        },
        {
          type: "mc", topic: "würde-Umschreibung", level: "B2",
          prompt: "Welche Aussage beschreibt würde + Infinitiv sachlich korrekt?",
          options: ["Sie ist nur bei schwachen Verben erlaubt.", "Sie ist bei starken Verben ebenfalls oft möglich.", "Sie ersetzt grundsätzlich jedes Modalverb.", "Sie ist mit starken Verben immer falsch."],
          correct: 1,
          rule: "Bei starken Verben konkurrieren echte Formen häufig mit würde + Infinitiv; ich käme und ich würde kommen sind standardsprachlich."
        },
        {
          type: "gap", topic: "echte Form haben", level: "B2",
          prompt: "Wenn wir mehr Zeit ___ , könnten wir die Aufgabe genauer prüfen.",
          answer: "hätten",
          rule: "Die Pluralform von haben im Konjunktiv 2 lautet hätten."
        },
        {
          type: "gap", topic: "echte Form kommen", level: "B2",
          prompt: "Du ___ [kommen, echte Konjunktiv-2-Form] sicher früher an, wenn die Bahn pünktlich wäre.",
          answer: "kämst",
          altAnswers: ["kämest"],
          rule: "Die zweite Person Singular lautet kämst oder bei der längeren Variante kämest."
        },
        {
          type: "gap", topic: "echte Form geben", level: "B2",
          prompt: "Ich ___ [geben, echte Konjunktiv-2-Form] dir die Unterlagen sofort zurück.",
          answer: "gäbe",
          rule: "Die echte Konjunktiv-2-Form von geben lautet gäbe."
        },
        {
          type: "words", topic: "Hilfsverb werden", level: "B2",
          prompt: "Ordne die Wörter. Beginne mit: „Bei Unterstützung“.",
          words: ["dürften", "wir", "besser", "planen.", "Bei", "Unterstützung"],
          answer: "Bei Unterstützung dürften wir besser planen.",
          rule: "Im Hauptsatz steht das finite Modalverb dürften nach dem vorangestellten Ausdruck."
        },
        {
          type: "words", topic: "starkes Verb", level: "B2",
          prompt: "Ordne die Wörter. Beginne mit: „An deiner Stelle“.",
          words: ["ich", "anders", "handeln.", "würde", "An", "deiner", "Stelle"],
          answer: "An deiner Stelle würde ich anders handeln.",
          rule: "Die Umschreibung würde + Infinitiv ist eindeutig; handeln steht am Satzende."
        },
        {
          type: "words", topic: "echte Form", level: "B2",
          prompt: "Ordne die Wörter. Beginne mit: „Wir“.",
          words: ["Rat.", "wüssten", "Wir", "keinen"],
          answer: "Wir wüssten keinen Rat.",
          rule: "Wüssten ist die echte Konjunktiv-2-Form von wissen im Plural."
        },
        {
          type: "words", topic: "Bedingung", level: "B2",
          prompt: "Ordne die Wörter. Beginne mit: „Wenn“.",
          words: ["bliebe", "zu", "Hause.", "krank", "sie", "sie", "wäre,", "Wenn"],
          answer: "Wenn sie krank wäre, bliebe sie zu Hause.",
          rule: "Im wenn-Satz steht das finite wäre am Ende; im Hauptsatz steht bliebe in Position zwei."
        }
      ]
    },
    "b2c1-m02-c10": {
      status: "ready",
      subtitle: "Vergangene Irrealität mit Aktiv, Passiv und Ersatzinfinitiv bilden",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Der Konjunktiv 2 der Vergangenheit verbindet wäre oder hätte mit dem Partizip II. Die Auxiliarwahl folgt der Grundbedeutung: Er wäre früher gegangen, Sie hätte geholfen. Das Vorgangspassiv lautet wäre + Partizip II + worden, zum Beispiel Der Fehler wäre früher erkannt worden; nie wird im Standarddeutschen geworden verwendet. Im Nebensatz steht die finite Form am Ende: dass der Fehler früher erkannt worden wäre. Beim Konjunktiv 2 der Vergangenheit von Modalverben tritt der Ersatzinfinitiv auf: hätte gehen müssen, hätte anrufen können, hätte das wissen sollen. Die Form entsteht also aus hätte + Infinitiv des Vollverbs + Infinitiv des Modalverbs. Im Hauptsatz steht hätte in Position zwei; im Nebensatz bleibt hätte rechts vom Verbcluster: dass er uns hätte anrufen können. Dass er uns anrufen können hätte ist an dieser Stelle die falsche Wortstellung.",
        merksatz: "Vergangenheit: wäre/hätte + Partizip II; Passiv: wäre + Partizip + worden; Modalverb: hätte + Vollverb im Infinitiv + Modalverb im Infinitiv.",
        probe: "Bestimme erst Vollverb, Hilfsverb und Verbart. Prüfe dann: Partizip II bei normalen Vollverben, worden beim Vorgangspassiv, Ersatzinfinitiv beim Modalverb. Im Nebensatz wandert hätte an das rechte Ende des Clusters.",
        signalWords: ["wäre + Partizip", "hätte + Partizip", "worden", "Ersatzinfinitiv", "Nebensatzstellung", "Modalverb"],
        typicalTrap: "Vorgangspassiv verlangt worden, nicht geworden. Beim Modalverb-Nebensatz heißt es hätte + Verbcluster vor dem Modalverbende, also hätte wissen können.",
        examples: [
          { ok: "Sie hätte die Nachricht früher gelesen.", bad: "Sie wäre die Nachricht früher gelesen.", why: "Lesen bildet die Vergangenheitsform mit haben." },
          { ok: "Wir wären gern mitgefahren.", bad: "Wir hätten gern mitgefahren.", why: "Mitfahren bildet das Perfekt als Bewegungsverb mit sein." },
          { ok: "Der Antrag wäre geprüft worden.", bad: "Der Antrag wäre geprüft geworden.", why: "Das Vorgangspassiv verwendet das Partizip worden." },
          { ok: "Er hätte den Termin absagen müssen.", bad: "Er hätte den Termin absagen gemusst.", why: "Mit Modalverb steht der Ersatzinfinitiv absagen müssen." },
          { ok: "Ich weiß, dass sie uns hätte informieren können.", bad: "Ich weiß, dass sie uns informieren können hätte.", why: "Im Nebensatz steht hätte direkt vor dem infinitivischen Verbcluster." }
        ],
        tables: [
          {
            title: "Aktiv & Passiv im Konjunktiv 2 der Vergangenheit",
            headers: ["Typ", "Kernform", "Beispiel", "Kontrolle"],
            rows: [
              ["Aktiv mit haben", "hätte + Partizip II", "Sie hätte angerufen.", "haben-Verb"],
              ["Aktiv mit sein", "wäre + Partizip II", "Er wäre gekommen.", "Bewegungs-/Zustandsverb"],
              ["Vorgangspassiv", "wäre + Partizip II + worden", "Die Akte wäre geprüft worden.", "Handlung im Passiv"],
              ["Zustandspassiv", "wäre + Partizip II + gewesen", "Die Tür wäre geschlossen gewesen.", "anderer Zustandstyp, nicht Vorgang"],
              ["Nebensatz", "... Partizip + wäre/hätte", "dass er gekommen wäre", "finite Form am Ende"]
            ]
          },
          {
            title: "Modalverben mit Ersatzinfinitiv im Haupt- und Nebensatz",
            headers: ["Modalverb", "Hauptsatz", "Nebensatz", "Wortstellung"],
            rows: [
              ["müssen", "Er hätte gehen müssen.", "dass er hätte gehen müssen", "hätte vor den zwei Infinitiven"],
              ["können", "Sie hätte anrufen können.", "dass sie hätte anrufen können", "Partizip gemusst/gekonnt entfällt"],
              ["sollen", "Ich hätte das wissen sollen.", "dass ich es hätte wissen sollen", "Ersatzinfinitiv soll bei wissen stehen"],
              ["dürfen", "Wir hätten bleiben dürfen.", "dass wir hätten bleiben dürfen", "finite Form + Verbcluster"],
              ["Negation", "Er hätte nicht gehen müssen.", "dass er nicht hätte gehen müssen", "nicht im Verbclusterbereich"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Auxiliar haben", level: "B2/C1",
          prompt: "[Standardverb: kündigen, Vergangenheit] Welche Form ist korrekt?",
          options: ["Sie wäre den Vertrag gekündigt.", "Sie hätte den Vertrag gekündigt.", "Sie würde den Vertrag gekündigt.", "Sie hätte den Vertrag kündigen müssen gewesen."],
          correct: 1,
          rule: "Kündigen bildet die Vergangenheit mit haben, daher hätte + gekündigt."
        },
        {
          type: "mc", topic: "Auxiliar sein", level: "B2/C1",
          prompt: "[Bewegungsverb: ankommen, Vergangenheit] Welche Form ist korrekt?",
          options: ["Er hätte pünktlich angekommen.", "Er wäre pünktlich angekommen gehabt.", "Er wäre pünktlich angekommen.", "Er würde pünktlich angekommen."],
          correct: 2,
          rule: "Ankommen bildet die Perfekt- und Konjunktiv-2-Vergangenheitsform mit sein."
        },
        {
          type: "mc", topic: "Vorgangspassiv", level: "B2/C1",
          prompt: "[Vorgangspassiv, Vergangenheit] Welche Form benennt die abgeschlossene Handlung?",
          options: ["Der Schaden wäre schneller behoben worden.", "Der Schaden hätte schneller behoben worden.", "Der Schaden wäre schneller behoben geworden.", "Der Schaden wäre schneller behoben gewesen gehabt."],
          correct: 0,
          rule: "Das Vorgangspassiv im Konjunktiv 2 der Vergangenheit lautet wäre + Partizip II + worden."
        },
        {
          type: "mc", topic: "Ersatzinfinitiv", level: "B2/C1",
          prompt: "[Modalverb müssen, Vergangenheit] Welche Kette enthält den Ersatzinfinitiv?",
          options: ["Sie hätte früher abreisen gemusst.", "Sie wäre früher abreisen müssen.", "Sie hätte früher abgereist müssen.", "Sie hätte früher abreisen müssen."],
          correct: 3,
          rule: "Nach hätte stehen Vollverb-Infinitiv und Modalverb-Infinitiv: abreisen müssen."
        },
        {
          type: "mc", topic: "Nebensatzstellung", level: "B2/C1",
          prompt: "[Nebensatz, Modalverb können, Vergangenheit] Welche Stellung ist korrekt?",
          options: ["dass er früher anrufen können hätte", "dass er früher hätte anrufen können", "dass hätte er früher anrufen können", "dass er früher hätte können anrufen"],
          correct: 1,
          rule: "Im Nebensatz steht hätte am Ende vor dem infinitivischen Verbcluster: hätte anrufen können."
        },
        {
          type: "mc", topic: "Partizip im Passiv", level: "B2/C1",
          prompt: "[Vorgangspassiv, Nebensatz, Vergangenheit] Welche Fassung ist korrekt?",
          options: ["dass die Tür geschlossen hätte geworden", "dass die Tür geschlossen worden hätte gewesen", "dass die Tür geschlossen worden wäre", "dass die Tür wäre geschlossen worden"],
          correct: 2,
          rule: "Im Passiv-Nebensatz steht das finite wäre nach der Kette Partizip II + worden."
        },
        {
          type: "gap", topic: "Passivpartizip", level: "B2/C1",
          prompt: "[Vorgangspassiv, Hauptsatz] Ohne den Hinweis wäre der Fehler nicht entdeckt ___ .",
          answer: "worden",
          rule: "Im Vorgangspassiv bildet worden zusammen mit entdeckt die Passiv-Vergangenheit."
        },
        {
          type: "gap", topic: "sein-Auxiliar", level: "B2/C1",
          prompt: "[gehen, Vergangenheit, Hauptsatz] Ich ___ gern mit euch gegangen.",
          answer: "wäre",
          rule: "Gehen bildet die Konjunktiv-2-Vergangenheit mit dem Hilfsverb sein."
        },
        {
          type: "gap", topic: "Ersatzinfinitiv", level: "B2/C1",
          prompt: "[können, Nebensatz, Vergangenheit] Wir bedauern, dass sie uns nicht hätte erreichen ___ .",
          answer: "können",
          rule: "Beim Modalverb können steht im Ersatzinfinitiv die Infinitivform können."
        },
        {
          type: "words", topic: "Aktiv Vergangenheit", level: "B2/C1",
          prompt: "[Hauptsatz, helfen] Ordne. Beginne mit: „Ohne den Rat“.",
          words: ["nicht", "hätte", "weiter", "Ohne", "sie", "den", "Rat", "geholfen."],
          answer: "Ohne den Rat hätte sie nicht weiter geholfen.",
          rule: "Helfen bildet mit hätte das Partizip geholfen; ohne den Rat besetzt das Vorfeld."
        },
        {
          type: "words", topic: "Passiv Vergangenheit", level: "B2/C1",
          prompt: "[Nebensatz, Vorgangspassiv] Ordne. Beginne mit: „dass“.",
          words: ["worden", "gelöst", "schneller", "wäre.", "Problem", "das", "dass"],
          answer: "dass das Problem schneller gelöst worden wäre.",
          rule: "Im Nebensatz erscheint das Passivcluster gelöst worden vor dem finiten wäre."
        },
        {
          type: "words", topic: "Modalverb Vergangenheit", level: "B2/C1",
          prompt: "[Hauptsatz, müssen, Vergangenheit] Ordne. Beginne mit: „Sie“.",
          words: ["hätte", "absagen", "müssen.", "Sie", "rechtzeitig", "nicht"],
          answer: "Sie hätte nicht rechtzeitig absagen müssen.",
          rule: "Der Ersatzinfinitiv besteht hier aus absagen müssen nach dem finiten hätte."
        },
        {
          type: "words", topic: "Modalverb im Nebensatz", level: "B2/C1",
          prompt: "[Nebensatz, sollen, Vergangenheit] Ordne. Beginne mit: „dass“.",
          words: ["sollen.", "hätte", "wissen", "du", "früher", "es", "dass"],
          answer: "dass du es früher hätte wissen sollen.",
          rule: "Im Nebensatz steht hätte vor dem Ersatzinfinitiv wissen sollen."
        }
      ]
    },
    "b2c1-m02-c11": {
      status: "ready",
      subtitle: "Sprechakte mit passender Gegenwarts- und Vergangenheitsform gestalten",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Der Konjunktiv 2 macht Sprechakte zurückhaltender und höflicher. Sehr höfliche Bitten können mit Könnten/Würden Sie ...?, Dürfte ich ...?, Hätten Sie ...?, Wären Sie so freundlich ...? oder Es wäre nett, wenn ... beginnen. Vorschläge bleiben unverbindlich mit Wir könnten ..., Wie wäre es, wenn ...? oder Wäre es möglich, dass ...?. Einen Rat für die Gegenwart markieren Du solltest ..., An deiner Stelle würde ich ... oder Ich würde Ihnen empfehlen ... . Ein Vorwurf oder Bedauern über Vergangenes braucht dagegen die Vergangenheitsform: Du hättest ... sollen/müssen/können und An deiner Stelle hätte ich ... . Die Modalwahl hängt von der Sprechabsicht ab: könnte eröffnet eine Möglichkeit, dürfte fragt sehr zurückhaltend nach Erlaubnis, sollte gibt eine Empfehlung, müsste stellt eine dringliche Verpflichtung dar.",
        merksatz: "Gegenwart: Konjunktiv 2 als höfliche Bitte, Vorschlag oder Rat; Vergangenheit: hätte + Verb + Modalinfinitiv für Vorwurf oder Bedauern.",
        probe: "Benenne zuerst den Sprechakt und die Zeit. Danach wähle die Form: Gegenwartsrat mit solltest, vergangener Vorwurf mit hättest ... sollen, höfliche Bitte je nach Nuance mit dürften, könnten oder würden.",
        signalWords: ["höfliche Bitte", "Vorschlag", "Ratschlag", "Vorwurf", "solltest", "hättest + Infinitiv"],
        typicalTrap: "Du solltest anrufen ist ein gegenwärtiger Rat. Du hättest anrufen sollen ist ein Vorwurf über eine verpasste Handlung; die Formen dürfen nicht vertauscht werden.",
        examples: [
          { ok: "Könnten Sie mir kurz den Termin bestätigen?", bad: "Können Sie mir kurz den Termin bestätigen?", why: "Die Konjunktiv-2-Form könnten mildert die Bitte gegenüber dem Indikativ können." },
          { ok: "Dürfte ich die Folien kurz zeigen?", bad: "Sollte ich die Folien kurz zeigen?", why: "Dürfte ich fragt zurückhaltend nach Erlaubnis; sollte drückt eher Empfehlung oder Zweifel aus." },
          { ok: "Wir könnten den Vorschlag heute besprechen.", bad: "Wir müssen den Vorschlag heute besprechen.", why: "Könnten formuliert einen unverbindlichen Vorschlag; müssen erzeugt Verpflichtung." },
          { ok: "An deiner Stelle würde ich früher ankommen.", bad: "An deiner Stelle bin ich früher angekommen.", why: "Die indirekte Form würde ich formuliert einen gegenwärtigen Rat." },
          { ok: "Du hättest den Fehler melden müssen.", bad: "Du solltest den Fehler melden müssen.", why: "Der vergangene Vorwurf verlangt hätte + Verb + Modalinfinitiv." }
        ],
        tables: [
          {
            title: "Sprechakte im Konjunktiv 2: Gegenwart vs. Vergangenheit",
            headers: ["Sprechakt", "Zeit", "typische Form", "Beispiel"],
            rows: [
              ["Bitte", "Gegenwart", "Könnten/Würden + Sie ...?", "Könnten Sie das wiederholen?"],
              ["Erlaubnisfrage", "Gegenwart", "Dürfte ich ...?", "Dürfte ich kurz unterbrechen?"],
              ["Vorschlag", "Gegenwart", "Wir könnten / Wie wäre es ...?", "Wir könnten morgen beginnen."],
              ["Ratschlag", "Gegenwart", "Du solltest / Ich würde ...", "Du solltest eine Pause machen."],
              ["Vorwurf/Bedauern", "Vergangenheit", "hättest + Verb + sollen/müssen/können", "Du hättest früher fragen müssen."]
            ]
          },
          {
            title: "Typische Redemittel für Höflichkeit, Rat und Vorwurf",
            headers: ["Nuance", "Redemittel", "Wirkung"],
            rows: [
              ["sehr höfliche Bitte", "Wären Sie so freundlich ...?", "maximal zurückhaltend"],
              ["Erlaubnis", "Dürfte ich ...?", "Distanz zur Bitte"],
              ["unverbindlicher Vorschlag", "Wie wäre es, wenn ...?", "Option statt Forderung"],
              ["Empfehlung", "An deiner Stelle würde ich ...", "persönlicher Gegenwartsrat"],
              ["Vorwurf", "Das hättest du ... sollen.", "kritischer Blick auf Vergangenes"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "höfliche Bitte", level: "B2",
          prompt: "[Absicht: sehr höfliche Bitte; Basisverb dürfen] Welche Form fragt zurückhaltend nach Erlaubnis?",
          options: ["Dürfte ich kurz telefonieren?", "Ich darf kurz telefonieren.", "Ich müsste kurz telefonieren.", "Durfte ich kurz telefonieren."],
          correct: 0,
          rule: "Dürfte ich ... ist die höfliche Konjunktiv-2-Frage nach Erlaubnis."
        },
        {
          type: "mc", topic: "Vorwurf", level: "B2",
          prompt: "[Absicht: Vorwurf in der Vergangenheit; Basisverb müssen] Welche Form kritisiert verpasste Pflicht?",
          options: ["Du musst früher antworten.", "Du solltest früher antworten.", "Du wirst früher antworten müssen.", "Du hättest früher antworten müssen."],
          correct: 3,
          rule: "Der Vorwurf über eine unterlassene Pflicht lautet hättest + Infinitiv + müssen."
        },
        {
          type: "mc", topic: "Ratschlag", level: "B2",
          prompt: "[Absicht: Ratschlag für die Gegenwart; Basisverb sollen] Welche Form empfiehlt eine Handlung jetzt?",
          options: ["Du hättest den Vertrag prüfen sollen.", "Du solltest den Vertrag prüfen.", "Du konntest den Vertrag prüfen.", "Du wolltest den Vertrag prüfen."],
          correct: 1,
          rule: "Solltest formuliert einen Rat für die Gegenwart; hättest ... sollen wäre rückblickend."
        },
        {
          type: "mc", topic: "unverbindlicher Vorschlag", level: "B2",
          prompt: "[Absicht: unverbindlicher Vorschlag; Basisverb können] Welche Form bietet eine Option ohne Druck?",
          options: ["Wir müssen morgen früher beginnen.", "Wir haben morgen früher begonnen.", "Wir könnten morgen früher beginnen.", "Wir müssten morgen früher beginnen müssen."],
          correct: 2,
          rule: "Wir könnten ... eröffnet eine unverbindliche Möglichkeit."
        },
        {
          type: "mc", topic: "Erlaubnisbitte", level: "B2",
          prompt: "[Absicht: höfliche Bitte; Basisverb können] Welche Form bittet um Wiederholung?",
          options: ["Könnten Sie den letzten Satz wiederholen?", "Konnten Sie den letzten Satz wiederholen?", "Können Sie müssen den letzten Satz wiederholen?", "Sie sollten den letzten Satz wiederholt haben."],
          correct: 0,
          rule: "Könnten Sie ... ist höflicher und weniger direkt als die Indikativfrage."
        },
        {
          type: "mc", topic: "verpasste Chance", level: "B2",
          prompt: "[Absicht: Vorwurf über verpasste Chance; Basisverb können] Welche Form zeigt rückblickende Möglichkeit?",
          options: ["Du könntest den Kurs früher buchen.", "Du kannst den Kurs gestern buchen.", "Du hast den Kurs buchen können.", "Du hättest den Kurs früher buchen können."],
          correct: 3,
          rule: "Hättest + Infinitiv + können markiert die Möglichkeit als vergangen und verpasst."
        },
        {
          type: "gap", topic: "Dringlichkeit", level: "B2",
          prompt: "[Absicht: dringender Ratschlag für die Gegenwart; Basisverb müssen] Du ___ den Fehler sofort melden.",
          answer: "müsstest",
          rule: "Müsstest formuliert eine dringliche Empfehlung, bleibt aber milder als die Indikativform musst."
        },
        {
          type: "gap", topic: "Vergangenheitsvorwurf", level: "B2",
          prompt: "[Absicht: Vorwurf in der Vergangenheit; Basisverb sollen] Sie ___ die Unterlagen vorher prüfen sollen.",
          answer: "hätten",
          rule: "Hätten + prüfen + sollen markiert rückblickend eine verpasste Empfehlung oder Pflicht."
        },
        {
          type: "gap", topic: "sehr höfliche Bitte", level: "B2",
          prompt: "[Absicht: sehr höfliche Bitte; Basisverb sein] ___ Sie so freundlich, mir den Zugang zu erklären?",
          answer: "Wären",
          rule: "Wären Sie so freundlich ist ein stark abgeschwächtes, höfliches Bitten."
        },
        {
          type: "words", topic: "Vorschlag", level: "B2",
          prompt: "[Absicht: unverbindlicher Vorschlag; Basisverb können] Ordne. Beginne mit: „Wir“.",
          words: ["Kopie", "besprechen.", "die", "könnten", "Wir", "gemeinsam"],
          answer: "Wir könnten die Kopie gemeinsam besprechen.",
          rule: "Wir könnten ... formuliert die gemeinsame Handlung als Option."
        },
        {
          type: "words", topic: "Ratschlag", level: "B2",
          prompt: "[Absicht: Ratschlag für die Gegenwart; Basisverb sollen] Ordne. Beginne mit: „An deiner Stelle“.",
          words: ["fragen.", "ich", "zuerst", "würde", "An", "deiner", "Stelle", "noch"],
          answer: "An deiner Stelle würde ich noch zuerst fragen.",
          rule: "An deiner Stelle würde ich ... ist ein persönlicher Ratschlag für die Gegenwart."
        },
        {
          type: "words", topic: "höfliche Bitte", level: "B2",
          prompt: "[Absicht: sehr höfliche Bitte; Basisverb können] Ordne. Beginne mit: „Könnten Sie“.",
          words: ["senden?", "später", "mir", "den", "Könnten", "Sie", "Plan"],
          answer: "Könnten Sie mir den Plan später senden?",
          rule: "In der höflichen Ja/Nein-Frage steht könnten im Vorfeld, senden am Ende."
        },
        {
          type: "words", topic: "Vorwurf", level: "B2",
          prompt: "[Absicht: Vorwurf in der Vergangenheit; Basisverb müssen] Ordne. Beginne mit: „Du“.",
          words: ["hättest", "melden", "Du", "müssen.", "den", "Fehler"],
          answer: "Du hättest den Fehler melden müssen.",
          rule: "Der Vergangenheitsvorwurf verwendet hätte plus Vollverb- und Modalverb-Infinitiv."
        }
      ]
    },
    "b2c1-m02-c12": {
      status: "ready",
      subtitle: "Wünsche und irreale Bedingungen zeitlich und syntaktisch differenzieren",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Reale Wünsche bleiben im Indikativ oder mit möchte beziehungsweise würde gern möglich: Ich möchte helfen. Irreale Wünsche markieren die gewünschte Gegenwart mit Konjunktiv 2: Wenn ich doch mehr Zeit hätte! oder Hätte ich doch mehr Zeit! Die Partikeln doch, bloß und nur verstärken den Wunsch, ändern aber die Form nicht. Ein irrealer Wunsch über Vergangenes steht im Konjunktiv 2 der Vergangenheit: Wenn wir nur früher gefragt hätten! Hätten wir doch früher gefragt! Irreale Bedingungen lassen sich für Gegenwart und Vergangenheit formulieren: Wenn sie Zeit hätte, käme sie; Wenn sie Zeit gehabt hätte, wäre sie gekommen. Bei einem Mischtyp liegt die Ursache in der Vergangenheit, die Folge aber in der Gegenwart: Wenn ich damals studiert hätte, würde ich heute anders arbeiten. Wenn-lose Konditionalsätze beginnen mit dem finiten Verb: Hätte ich mehr Zeit, käme ich mit. Nebensätze mit wenn verlangen Verbendstellung; nach dem Komma folgt im Hauptsatz das finite Verb in Position zwei.",
        merksatz: "Wunsch in der Gegenwart: hätte/wäre; Wunsch in der Vergangenheit: hätte + Partizip; Mischtyp: vergangene Bedingung + gegenwärtige Folge.",
        probe: "Frage nach dem Bezugspunkt: Wünscht die Person jetzt etwas Unmögliches, oder bedauert sie eine frühere Nicht-Handlung? Bei Bedingungen vergleiche Ursache und Folge getrennt. Erst dann wird wenn, V1-Konditionalsatz und die Tempusform gewählt.",
        signalWords: ["irrealer Wunsch", "doch/bloß/nur", "gemischte Bedingung", "wenn-los", "V1-Stellung", "Gegenwart vs. Vergangenheit"],
        typicalTrap: "Wenn ich doch damals geübt hätte bezieht sich auf Vergangenes; Wenn ich doch mehr Zeit hätte auf die Gegenwart. Bei Hätte ich Zeit, ... fehlt wenn, weil das finite Verb den Satz eröffnet.",
        examples: [
          { ok: "Wenn ich doch mehr Geduld hätte!", bad: "Wenn ich doch mehr Geduld habe!", why: "Der unerfüllte Gegenwartswunsch verlangt Konjunktiv 2." },
          { ok: "Hätten wir nur früher angerufen!", bad: "Hätten wir nur früher anrufen!", why: "Der Wunsch über Vergangenes braucht das Partizip angerufen." },
          { ok: "Wenn sie gekommen wäre, hätten wir gefeiert.", bad: "Wenn sie gekommen hatte, hätten wir gefeiert.", why: "Die irreale vergangene Bedingung verlangt wäre + Partizip II." },
          { ok: "Wenn ich damals studiert hätte, würde ich heute forschen.", bad: "Wenn ich damals studiert hätte, hätte ich heute forschte.", why: "Der Mischtyp verbindet vergangene Ursache mit einer gegenwärtigen würde-Folge." },
          { ok: "Hätte ich mehr Zeit, käme ich mit.", bad: "Ich hätte mehr Zeit, käme ich mit.", why: "Beim wenn-losen Konditionalsatz eröffnet das finite Verb den ersten Satz." }
        ],
        tables: [
          {
            title: "Reale vs. irreale Wünsche: Gegenwart & Vergangenheit",
            headers: ["Typ", "Zeit", "Form", "Beispiel"],
            rows: [
              ["realer Wunsch", "jetzt", "möchte / würde gern", "Ich möchte morgen teilnehmen."],
              ["irreal", "Gegenwart", "wenn + K2 / V1-K2", "Wenn ich doch Zeit hätte! / Hätte ich doch Zeit!"],
              ["irreal", "Vergangenheit", "K2 Perfekt", "Wenn wir nur gefragt hätten!"],
              ["irreal", "Vergangenheit, V1", "Vollform + Partikel", "Hätten wir doch früher begonnen!"],
              ["Partikeln", "beide", "doch / bloß / nur", "verstärken, ändern den Modus nicht"]
            ]
          },
          {
            title: "Irreale Bedingungen inkl. V1-Stellung & Mischtypen",
            headers: ["Bedingung", "Folge", "Beispiel", "Muster"],
            rows: [
              ["Gegenwart", "Gegenwart", "Wenn sie Zeit hätte, käme sie.", "K2 + K2"],
              ["Vergangenheit", "Vergangenheit", "Wenn sie gefahren wäre, hätte ich gewartet.", "K2 Perfekt + K2 Perfekt"],
              ["Vergangenheit", "Gegenwart", "Wenn ich studiert hätte, würde ich heute forschen.", "Mischtyp"],
              ["wenn-los", "Gegenwart", "Hätte ich Zeit, käme ich.", "V1 + Hauptsatz"],
              ["wenn-los", "Vergangenheit", "Wäre er gefahren, wäre er pünktlich gewesen.", "V1-Perfekt + K2 Perfekt"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "irrealer Gegenwartswunsch", level: "B2/C1",
          prompt: "Welche Form drückt einen unerfüllten Wunsch in der Gegenwart aus?",
          options: ["Wenn ich morgen doch frei habe!", "Wenn ich morgen bloß frei sein werde!", "Wenn ich morgen doch frei hätte!", "Wenn ich morgen frei gehabt habe!"],
          correct: 2,
          rule: "Ein Gegenwartswunsch steht mit Konjunktiv 2; mehr Freizeit ist hier der irreale Wunsch."
        },
        {
          type: "mc", topic: "irrealer Vergangenheitswunsch", level: "B2/C1",
          prompt: "Welche Form bedauert eine nicht erfolgte Handlung in der Vergangenheit?",
          options: ["Wenn wir nur früher gefragt hätten!", "Wenn wir nur früher fragen hätten!", "Wenn wir nur früher fragten sollen!", "Wenn wir nur früher gefragt haben!"],
          correct: 0,
          rule: "Der vergangene irreale Wunsch besteht aus hätte + Partizip II."
        },
        {
          type: "mc", topic: "gemischte Bedingung", level: "B2/C1",
          prompt: "Welche Aussage bildet eine vergangene Ursache und eine gegenwärtige Folge?",
          options: ["Wenn ich gestern spare, würde ich heute reisen.", "Wenn ich damals gespart hatte, habe ich heute Geld.", "Wenn ich damals gespart habe, hätte ich heute gereist.", "Wenn ich damals gespart hätte, könnte ich heute reisen."],
          correct: 3,
          rule: "Hätte gespart bezeichnet die vergangene Ursache, könnte reisen die gegenwärtige Folge."
        },
        {
          type: "mc", topic: "wenn-lose Bedingung", level: "B2/C1",
          prompt: "Welche Form bildet ohne wenn eine Gegenwartsbedingung?",
          options: ["Zeit hätte ich, dann käme ich.", "Hätte ich Zeit, käme ich mit.", "Ich hätte Zeit, ich käme mit.", "Wenn hätte ich Zeit, käme ich mit."],
          correct: 1,
          rule: "Beim wenn-losen Konditionalsatz beginnt der Bedingungssatz mit dem finiten Verb hätte."
        },
        {
          type: "mc", topic: "Partikel im Wunsch", level: "B2/C1",
          prompt: "Welche Partikelgruppe verstärkt einen irrealen Wunsch, ohne seine Form festzulegen?",
          options: ["jetzt / gestern / morgen", "also / deshalb / sonst", "doch / bloß / nur", "nicht / kein / weder"],
          correct: 2,
          rule: "Doch, bloß und nur markieren den Wunsch emotional; sie sind im passenden Wunsch oft austauschbar."
        },
        {
          type: "mc", topic: "Vergangenheitsbedingung", level: "B2/C1",
          prompt: "Welche Folge nennt die irreale vergangene Handlung mit korrektem sein-Auxiliar?",
          options: ["Wenn sie losgefahren hätte, wäre sie pünktlich gewesen.", "Wenn sie losgefahren wäre, wäre sie pünktlich gewesen.", "Wenn sie losgefahren wäre, hatte sie pünktlich gewesen.", "Wenn sie losfahren würde, war sie pünktlich gewesen."],
          correct: 1,
          rule: "Losfahren bildet die K2-Vergangenheit mit sein: wäre losgefahren."
        },
        {
          type: "gap", topic: "Gegenwartswunsch", level: "B2/C1",
          prompt: "Wenn wir doch mehr Ruhe ___ , könnten wir konzentrierter arbeiten.",
          answer: "hätten",
          rule: "Der Gegenwartswunsch beziehungsweise die Gegenwartsbedingung verwendet hätte."
        },
        {
          type: "gap", topic: "V1-Bedingung", level: "B2/C1",
          prompt: "___ ich den Termin gewusst, wäre ich früher gekommen.",
          answer: "Hätte",
          rule: "In der wenn-losen Form steht hätte als finites Verb am Satzanfang."
        },
        {
          type: "gap", topic: "gemischte Bedingung", level: "B2/C1",
          prompt: "Wenn ich damals mehr geübt hätte, ___ ich heute sicherer sprechen.",
          answer: "würde",
          rule: "Die gegenwärtige Folge im Mischtyp kann mit würde + Infinitiv gebildet werden."
        },
        {
          type: "words", topic: "Wunsch Vergangenheit", level: "B2/C1",
          prompt: "Ordne den irrealen Wunsch. Beginne mit: „Wenn“.",
          words: ["angefangen", "hätten!", "wir", "bloß", "Wenn", "früher"],
          answer: "Wenn wir bloß früher angefangen hätten!",
          rule: "Im irrealen Vergangenheitswunsch steht hätte am Ende des wenn-Satzes."
        },
        {
          type: "words", topic: "Gegenwartsbedingung", level: "B2/C1",
          prompt: "Ordne die Bedingung. Beginne mit: „Wenn“.",
          words: ["käme", "ich", "mehr", "Zeit", "ich", "mit.", "hätte,", "Wenn"],
          answer: "Wenn ich mehr Zeit hätte, käme ich mit.",
          rule: "Das finite hätte steht im Nebensatz am Ende; nach dem Komma folgt käme in V2."
        },
        {
          type: "words", topic: "V1-Konditional", level: "B2/C1",
          prompt: "Ordne die wenn-lose Bedingung. Beginne mit: „Wärst du“.",
          words: ["besser.", "ruhiger,", "du", "Wärst", "ginge", "es"],
          answer: "Wärst du ruhiger, ginge es besser.",
          rule: "Der finite Konjunktiv Wärst eröffnet die V1-Bedingung; ginge eröffnet die Folge nach dem Komma."
        },
        {
          type: "words", topic: "Mischtyp", level: "B2/C1",
          prompt: "Ordne den Mischtyp. Beginne mit: „Wenn“.",
          words: ["arbeiten.", "würde", "heute", "hätte,", "studiert", "ich", "ich", "selbstständig", "Wenn", "damals"],
          answer: "Wenn ich damals studiert hätte, würde ich heute selbstständig arbeiten.",
          rule: "Der Nebensatz nennt die vergangene Ursache; der Hauptsatz die gegenwärtige Folge."
        }
      ]
    },
    "b2c1-m02-c13": {
      status: "ready",
      subtitle: "Vergleiche, abgewendete und begrenzte Folgen im Konjunktiv 2 ausdrücken",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Irreale Vergleiche markieren Wirklichkeit, die nur vorgestellt oder unzutreffend ist. Nach als ob und als wenn steht ein Nebensatz mit finiter Verbform am Ende: Er tut, als ob er alles wüsste; Sie spricht, als wenn sie nichts gehört hätte. Nach als ohne ob/wenn steht das finite Verb direkt nach als: Er tut, als wüsste er alles; Sie spricht, als hätte sie nichts gehört. Im formellen geschriebenen Deutsch ist nach als auch Konjunktiv 1 möglich: Er tut, als wisse er nichts; die Übungen kontrastieren Konjunktiv 2 jedoch nur mit Indikativ und falscher Verbposition. Irreale Folgen erscheinen mit zu + Adjektiv/Adverb + als dass + Konjunktiv 2: Es ist zu spät, als dass wir noch ankommen könnten. Nach zu steht kein zusätzliches nicht. Mit verschiedenen Subjekten bildet ohne dass + Konjunktiv 2 eine nicht eingetretene Begleitfolge: Er ging, ohne dass jemand es bemerkt hätte. Auch (nicht) so ..., dass + Konjunktiv 2 markiert eine irreale Folge. Fast und beinahe im Konjunktiv 2 der Vergangenheit beschreiben eine knapp abgewendete Folge: Beinahe hätte ich den Zug verpasst. Der Indikativ ist bei fast/beinahe nicht überall ausgeschlossen; die Konjunktiv-2-Form ist für die Irrealität besonders klar.",
        merksatz: "als ob/als wenn: Nebensatzwortstellung; als: Verb direkt nach als. Zu + Eigenschaft + als dass und ohne dass verlangen die passende Konjunktivfolge.",
        probe: "Prüfe nach dem Vergleichswort die Stellung: folgt ob/wenn, steht das finite Verb am Ende; folgt nichts, steht es sofort. Bei Folgen entscheide, ob ein übermäßiger Grad, eine Nebenwirkung, eine Skala oder eine knapp vermiedene Handlung beschrieben wird.",
        signalWords: ["als ob", "als wenn", "als + V1", "als dass", "ohne dass", "fast/beinahe"],
        typicalTrap: "Nach zu ... als dass steht niemals ein zusätzliches nicht. Bei ohne dass verwendet der Übungssatz bewusst ein anderes Subjekt als im Hauptsatz.",
        examples: [
          { ok: "Sie schaut, als ob sie nichts verstanden hätte.", bad: "Sie schaut, als ob hätte sie nichts verstanden.", why: "Nach als ob steht das finite hätte am Nebensatzende." },
          { ok: "Er spricht, als kenne er die Antwort.", bad: "Er spricht, als kennt er die Antwort.", why: "Der irreale Vergleich nutzt Konjunktiv 2 und V1-Stellung nach als." },
          { ok: "Der Weg ist zu lang, als dass wir ihn zu Fuß schaffen könnten.", bad: "Der Weg ist zu lang, als dass wir ihn zu Fuß nicht schaffen könnten.", why: "In zu ... als dass darf kein zusätzliches nicht stehen." },
          { ok: "Lea ging, ohne dass Ben es bemerkt hätte.", bad: "Lea ging, ohne dass Ben es bemerkte hatte.", why: "Der irreale Nebensatz bildet hätte + Partizip II." },
          { ok: "Beinahe hätte ich den Termin vergessen.", bad: "Beinahe vergesse ich den Termin gehabt.", why: "Die knapp abgewendete vergangene Handlung lautet hätte + Partizip II." }
        ],
        tables: [
          {
            title: "Irreale Vergleiche: als ob / als wenn vs. als",
            headers: ["Konnektor", "Stellung", "Gegenwart", "Vergangenheit"],
            rows: [
              ["als ob", "Nebensatz, Verb am Ende", "als ob er käme", "als ob er gekommen wäre"],
              ["als wenn", "Nebensatz, Verb am Ende", "als wenn sie wüsste", "als wenn sie gewusst hätte"],
              ["als", "Verb direkt nach als", "als käme er", "als wäre er gekommen"],
              ["als + formell K1", "Verb direkt nach als", "als wisse er", "als habe er gewusst"],
              ["Kontrast", "nicht Indikativ", "nicht: als er kommt", "als ob: ... gekommen wäre"]
            ]
          },
          {
            title: "Irreale Folgen: als dass, ohne dass, fast/beinahe",
            headers: ["Muster", "Bedeutung", "Beispiel", "Falle"],
            rows: [
              ["zu ..., als dass + K2", "Grad verhindert Folge", "zu müde, als dass er fahren könnte", "kein extra nicht"],
              ["ohne dass + K2", "Begleitfolge ist nicht eingetreten", "ohne dass Lea es bemerkt hätte", "bei Übungen anderes Subjekt"],
              ["(nicht) so ..., dass + K2", "gradabhängige Folge", "nicht so laut, dass man erschrecken müsste", "Skala klar machen"],
              ["fast/beinahe + K2 Perfekt", "knapp vermiedene Folge", "Beinahe hätte ich gestolpert.", "keine absolute Indikativbehauptung"],
              ["Vergleich", "vorgestellte Realität", "als ob sie schliefe", "als ob braucht Endstellung"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "als ob", level: "B2/C1",
          prompt: "Welche Gegenwartsform zeigt nach als ob die korrekte Nebensatzstellung?",
          options: ["Sie lächelt, als ob weiß sie alles.", "Sie lächelt, als ob sie alles wüsste.", "Sie lächelt, als wüsste sie alles ob.", "Sie lächelt, als sie alles weiß ob."],
          correct: 1,
          rule: "Nach als ob steht der Nebensatz im Konjunktiv 2 mit finitem Verb am Ende: wüsste."
        },
        {
          type: "mc", topic: "als + V1", level: "B2/C1",
          prompt: "Welche Vergangenheitsform setzt nach als das finite Verb direkt an den Anfang?",
          options: ["Er schaut, als er hätte davon gehört.", "Er schaut, als wenn davon gehört.", "Er schaut, als davon er hätte gehört.", "Er schaut, als hätte er davon gehört."],
          correct: 3,
          rule: "Nach als ohne ob/wenn folgt sofort hätte: als hätte er davon gehört."
        },
        {
          type: "mc", topic: "zu als dass", level: "B2/C1",
          prompt: "Welche Form vermeidet die typische zusätzliche Negation?",
          options: ["Das Rätsel ist zu schwer, als dass ich es sofort lösen könnte.", "Das Rätsel ist zu schwer, als dass ich es sofort nicht lösen könnte.", "Das Rätsel ist zu schwer, als dass ich nicht es lösen konnte.", "Das Rätsel ist zu schwer, dass ich es nicht lösen könnte als."],
          correct: 0,
          rule: "Zu schwer, als dass enthält bereits die blockierende Folge; ein zusätzliches nicht ist falsch."
        },
        {
          type: "mc", topic: "ohne dass", level: "B2/C1",
          prompt: "Welche irreale Nebenfolge verwendet erkennbar zwei verschiedene Subjekte?",
          options: ["Mira ging, ohne dass Mira sie gesehen hätte.", "Mira ging, ohne dass Noah es bemerkt hätte.", "Mira ging, ohne dass Noah es bemerkt hatte.", "Mira ging, ohne Noah bemerkt hätte es."],
          correct: 1,
          rule: "Nach ohne dass erscheinen Noah und Mira als verschiedene Subjekte; hätte + bemerkt bildet die irreale Folge."
        },
        {
          type: "mc", topic: "fast beinahe", level: "B2/C1",
          prompt: "Welche Form hebt eine knapp abgewendete vergangene Folge hervor?",
          options: ["Beinahe vergess ich den Schlüssel.", "Beinahe hatte ich den Schlüssel vergessen werde.", "Beinahe hätte ich den Schlüssel vergessen.", "Beinahe hätte den Schlüssel ich vergessen."],
          correct: 2,
          rule: "Beinahe hätte ich + Partizip II ist die prägnante Konjunktiv-2-Vergangenheitsform."
        },
        {
          type: "mc", topic: "so dass K2", level: "B2/C1",
          prompt: "Welche Form beschreibt einen zu geringen Grad mit irrealer Folge?",
          options: ["Die Erklärung war klar so, dass niemand fragen müsste.", "Die Erklärung war nicht so klar, dass niemand gefragt muss haben.", "Die Erklärung nicht war so klar, dass müsste niemand fragen.", "Die Erklärung war nicht so klar, dass niemand fragen müsste."],
          correct: 3,
          rule: "Nicht so klar, dass niemand fragen müsste verknüpft den Grad mit einer irrealen Folge."
        },
        {
          type: "gap", topic: "Vergleich mit als", level: "B2/C1",
          prompt: "Er reagiert, als ___ er den Plan schon lange kennen.",
          answer: "würde",
          rule: "Nach als kann würde direkt nach dem Konnektor stehen; die Form würde kennen bleibt irreal."
        },
        {
          type: "gap", topic: "zu als dass", level: "B2/C1",
          prompt: "Die Musik war zu laut, als dass wir uns verstehen ___ .",
          answer: "könnten",
          rule: "Als dass leitet die irreale Folge ein; könnten steht am Nebensatzende."
        },
        {
          type: "gap", topic: "ohne dass", level: "B2/C1",
          prompt: "Sie öffnete die Tür, ohne dass ihr Kollege es bemerkt ___ .",
          answer: "hätte",
          rule: "Die irreale vergangene Nebenfolge lautet hätte + Partizip II."
        },
        {
          type: "words", topic: "als ob", level: "B2/C1",
          prompt: "Ordne den Vergleich. Beginne mit: „Sie“.",
          words: ["wäre.", "Plan", "neulich", "Sie", "spricht,", "als", "ob", "der", "fertig"],
          answer: "Sie spricht, als ob der Plan neulich fertig wäre.",
          rule: "Nach als ob steht die finite Form wäre am Nebensatzende."
        },
        {
          type: "words", topic: "als V1", level: "B2/C1",
          prompt: "Ordne den Vergleich. Beginne mit: „Er“.",
          words: ["er", "gestern", "gesehen.", "hätte", "Er", "sagt,", "als", "alles"],
          answer: "Er sagt, als hätte er alles gestern gesehen.",
          rule: "Bei als ohne ob/wenn steht hätte unmittelbar nach dem Konnektor."
        },
        {
          type: "words", topic: "zu als dass", level: "B2/C1",
          prompt: "Ordne die irreale Folge. Beginne mit: „Die Strecke“.",
          words: ["lang,", "dass", "zu", "war", "als", "Die", "Strecke", "wir", "ankommen", "rechtzeitig", "könnten.", "noch"],
          answer: "Die Strecke war zu lang, als dass wir noch rechtzeitig ankommen könnten.",
          rule: "Das Muster lautet zu + Gradangabe, als dass + Konjunktiv 2."
        },
        {
          type: "words", topic: "beinahe", level: "B2/C1",
          prompt: "Ordne die knapp abgewendete Folge. Beginne mit: „Beinahe“.",
          words: ["den", "verpasst.", "hätte", "Beinahe", "Zug", "ich"],
          answer: "Beinahe hätte ich den Zug verpasst.",
          rule: "Fast/beinahe mit Konjunktiv 2 der Vergangenheit markiert die knapp vermiedene Folge."
        }
      ]
    }
  },
  partnerseiten: {
    "b2c1-m02": {
      title: "Irreale Bedingungen in Gegenwart und Vergangenheit – Ratespiel",
      prompt: "Spielt zu zweit ein Ratespiel mit erfundenen, aber realistischen Situationen. Eine Person beschreibt eine unbekannte Person, Entscheidung oder Lage nur mit irrealen Bedingungen und Folgen, ohne den gesuchten Begriff zu nennen; die andere stellt kurze Fragen und rät. Nach zwei bis vier Hinweisen wird gewechselt, und anschließend tauscht ihr die Rollen. Für Solo-Selbsttraining denkt ihr euch die Lösung aus, notiert drei Hinweise, sprecht sie laut ein und prüft nach einer Pause, ob die Hinweise eindeutig zur Lösung führen.",
      prompts: [
        "Berufs- oder Alltagssituation in der Gegenwart erraten: Beschreibe mit Wenn ich mehr Zeit / Geld / Hilfe hätte, ... zwei Bedingungen, aus denen der Beruf oder Alltag klarer wird.",
        "Vergangene Entscheidung oder gemischte Bedingung beschreiben: Formuliere eine Ursache mit hätte/wäre + Partizip II und verbinde sie mit einer sichtbaren gegenwärtigen Folge.",
        "Irrealen Vergleich als Hinweis geben: Sage, die gesuchte Person wirke, als ob ..., oder verwende als + V1-Stellung, ohne die Situation direkt zu benennen.",
        "Irreale Folge als letzten Hinweis geben: Nutze zu ..., als dass ... oder beinahe hätte ich ...; die Zuhörenden begründen danach, welcher Begriff am besten passt."
      ],
      redemittel: [
        "Wenn ich heute mehr freie Stunden hätte, würde ich früher beginnen.",
        "Hätte ich gestern anders entschieden, wäre die Lage heute entspannter.",
        "Wenn ich damals dieses Angebot angenommen hätte, würde ich heute woanders arbeiten.",
        "Die Person wirkt, als ob sie keine Zeit verlieren wollte.",
        "Es sieht aus, als hätte sie lange auf diesen Moment gewartet.",
        "Die Situation ist zu vertraulich, als dass ich den Namen direkt nennen könnte.",
        "Das war zu plötzlich, als dass alle sofort reagieren konnten.",
        "Ich habe den Hinweis fast ausgesprochen, ohne dass mein Partner ihn erraten hätte.",
        "Beinahe hätte ich den entscheidenden Gegenstand verraten.",
        "Wärst du an meinem Platz, würde dir der nächste Hinweis helfen?"
      ]
    }
  }
});

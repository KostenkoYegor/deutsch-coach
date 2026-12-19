(window.B2C1_PACKS = window.B2C1_PACKS || []).push({
  id: "p07",
  chapters: {
    "b2c1-m03-c14": {
      status: "ready",
      subtitle: "Vorgang und Zustand in allen Zeiten sowie Agens präzise ausdrücken",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Das Vorgangspassiv bildet werden + Partizip II und stellt einen Prozess oder eine Handlung in den Vordergrund. Das Präsens lautet wird ... Partizip II, das Präteritum wurde ... Partizip II, das Perfekt ist ... Partizip II + worden und das Plusquamperfekt war ... Partizip II + worden. Futur I wird mit wird + Partizip II + werden gebildet. Das Partizip im Perfekt ist worden, niemals *geworden. Das Zustandspassiv bildet sein + Partizip II und bezeichnet das Ergebnis oder den Zustand: Die Tür ist geschlossen, war gestern geschlossen und ist bereits geschlossen gewesen. Beim Agens steht von + Dativ für eine Person, Institution oder den direkten Initiator; durch + Akkusativ bezeichnet ein Verfahren, Mittel, Ereignis oder eine vermittelnde Ursache; mit + Dativ nennt ein konkretes Instrument oder Werkzeug. Ob beide Ausdrücke möglich sind, entscheidet der Kontext: Ein Text wird von der Redaktion geprüft, aber die Auswahl wird durch ein anonymes Auswahlverfahren getroffen; die Tür wird mit einem Spezialwerkzeug geöffnet.",
        merksatz: "Prozess: werden + Partizip II; Ergebnis/Zustand: sein + Partizip II. Agens: von + Dativ, Mittelweg: durch + Akkusativ, Werkzeug: mit + Dativ.",
        probe: "Frage zuerst Prozess oder Ergebnis: Wird die Handlung gerade ausgeführt oder gilt bereits das Resultat? Bestimme danach die Zeit und zuletzt die Rolle des Agens: Initiator, Verfahren/Ursache oder konkretes Werkzeug.",
        signalWords: ["werden + Partizip II", "ist ... worden", "sein + Partizip II", "von + Dativ", "durch + Akkusativ", "mit + Dativ"],
        typicalTrap: "Ist die Tür geschlossen kann Vorgangspassiv Perfekt oder Zustandspassiv Präsens ähneln. Im Vorgangspassiv heißt es ist geschlossen worden, wenn die Handlung abgeschlossen wurde; im Zustandspassiv ist geschlossen, wenn jetzt das Ergebnis gilt.",
        examples: [
          { ok: "Der Bericht wird von der Behörde geprüft.", bad: "Der Bericht wird durch die Behörde geprüft.", why: "Die Behörde ist der direkte institutionelle Initiator; dafür steht von + Dativ." },
          { ok: "Die Auswahl erfolgt durch ein Zufallsverfahren.", bad: "Die Auswahl erfolgt mit einem Zufallsverfahren.", why: "Ein Verfahren ist ein vermittelnder Weg; gefordert ist durch + Akkusativ." },
          { ok: "Die Tür ist gestern geöffnet worden.", bad: "Die Tür ist gestern geöffnet geworden.", why: "Im Vorgangspassiv Perfekt lautet das Passivpartizip worden." },
          { ok: "Das Fenster war geschlossen.", bad: "Das Fenster war geschlossen worden.", why: "Der Satz beschreibt den vergangenen Zustand, nicht den Öffnungs- oder Schließprozess." },
          { ok: "Die Schraube wurde mit einem Spezialschlüssel gelöst.", bad: "Die Schraube wurde von einem Spezialschlüssel gelöst.", why: "Der Schlüssel ist ein konkretes Werkzeug; dafür steht mit + Dativ." }
        ],
        tables: [
          {
            title: "Vorgangspassiv in den Zeiten",
            headers: ["Zeit", "Form", "Beispiel", "Aspekt"],
            rows: [
              ["Präsens", "wird + Partizip II", "Der Vertrag wird geprüft.", "Prozess läuft oder gilt allgemein"],
              ["Präteritum", "wurde + Partizip II", "Der Vertrag wurde geprüft.", "abgeschlossener Prozess"],
              ["Perfekt", "ist + Partizip II + worden", "Der Vertrag ist geprüft worden.", "abgeschlossener Prozess mit Gegenwartsbezug"],
              ["Plusquamperfekt", "war + Partizip II + worden", "Der Vertrag war geprüft worden.", "vorher abgeschlossener Prozess"],
              ["Futur I", "wird + Partizip II + werden", "Der Vertrag wird geprüft werden.", "künftiger Prozess"]
            ]
          },
          {
            title: "Agens, Verfahren und Instrument",
            headers: ["Präposition", "Kasus", "Rolle", "Beispiel"],
            rows: [
              ["von", "Dativ", "Person/Institution: direkter Initiator", "Die Akte wird von der Kommission geprüft."],
              ["durch", "Akkusativ", "Verfahren, Ereignis, vermittelnde Ursache", "Die Zuweisung wurde durch ein Algorithmus bestimmt."],
              ["mit", "Dativ", "Instrument oder Werkzeug", "Die Probe wird mit einem Mikroskop untersucht."],
              ["Zustandspassiv", "—", "Ergebnis/Zustand", "Die Akte ist geprüft."],
              ["Vorgangspassiv", "—", "Prozess/Handlung", "Die Akte ist geprüft worden."]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Perfekt des Vorgangspassivs", level: "B2/C1",
          prompt: "[Vorgang abgeschlossen] Welche Form ist korrekt?",
          options: ["Das Protokoll ist geprüft geworden.", "Das Protokoll wurde prüfend gewesen.", "Das Protokoll ist geprüft worden.", "Das Protokoll hat geprüft worden."],
          correct: 2,
          rule: "Im Perfekt des Vorgangspassivs steht ist + Partizip II + worden."
        },
        {
          type: "mc", topic: "Agens", level: "B2/C1",
          prompt: "[Direkter Initiator: die Behörde] Welche Passivform nennt den Agens eindeutig?",
          options: ["Der Antrag wird durch die Behörde genehmigt.", "Der Antrag wird von der Behörde genehmigt.", "Der Antrag wird mit der Behörde genehmigt.", "Der Antrag wird der Behörde genehmigt."],
          correct: 1,
          rule: "Eine Institution als direkte handelnde Seite steht mit von + Dativ."
        },
        {
          type: "mc", topic: "Zustandspassiv", level: "B2/C1",
          prompt: "[Jetzt gültiges Ergebnis] Welche Aussage bezeichnet den Zustand der Tür?",
          options: ["Die Tür wird jetzt geschlossen.", "Die Tür war geschlossen worden.", "Die Tür ist geschlossen.", "Die Tür wird geschlossen werden."],
          correct: 2,
          rule: "Sein + Partizip II nennt den bestehenden Zustand."
        },
        {
          type: "mc", topic: "Verfahren", level: "B2/C1",
          prompt: "[Vermittelnder Prozess: ein Zufallsverfahren] Wie wird die Auswahl eindeutig umschrieben?",
          options: ["Die Auswahl wird von einem Zufallsverfahren bestimmt.", "Die Auswahl wird durch ein Zufallsverfahren bestimmt.", "Die Auswahl wird mit einem Zufallsverfahren bestimmt.", "Die Auswahl wird zu einem Zufallsverfahren bestimmt."],
          correct: 1,
          rule: "Ein Verfahren wirkt als vermittelnde Instanz und steht mit durch + Akkusativ."
        },
        {
          type: "mc", topic: "Futur Passiv", level: "B2/C1",
          prompt: "[Künftiger Prozess] Welche Futur-I-Form ist korrekt?",
          options: ["Die Anlage wird repariert werden.", "Die Anlage ist repariert werden.", "Die Anlage wird repariert sein.", "Die Anlage wurde reparieren werden."],
          correct: 0,
          rule: "Futur I des Vorgangspassivs: wird + Partizip II + werden."
        },
        {
          type: "mc", topic: "Instrument", level: "B2/C1",
          prompt: "[Konkretes Werkzeug: ein Spezialschlüssel] Welche Fassung passt?",
          options: ["Das Ventil wird durch einen Spezialschlüssel geöffnet.", "Das Ventil wird von einem Spezialschlüssel geöffnet.", "Das Ventil wird aus einem Spezialschlüssel geöffnet.", "Das Ventil wird mit einem Spezialschlüssel geöffnet."],
          correct: 3,
          rule: "Das konkrete Werkzeug steht mit mit + Dativ."
        },
        {
          type: "gap", topic: "Passiv Perfekt", level: "B2/C1",
          prompt: "[Vorgang, Perfekt] Die Rechnung ist gestern bezahlt ___ .",
          answer: "worden",
          rule: "Das Perfekt des Vorgangspassivs endet auf ist + Partizip II + worden."
        },
        {
          type: "gap", topic: "Agens", level: "B2/C1",
          prompt: "[Direkte Initiatorin: die Projektleiterin] Der Entwurf wurde ___ der Projektleiterin freigegeben.",
          answer: "von",
          rule: "Eine Person als direkte Initiatorin wird mit von + Dativ angegeben."
        },
        {
          type: "gap", topic: "Zustand Präteritum", level: "B2/C1",
          prompt: "[Ergebniszustand, Präteritum] Das Labor ___ gestern bereits geschlossen.",
          answer: "war",
          rule: "Der vergangene Zustand lautet war + Partizip II."
        },
        {
          type: "words", topic: "Vorgangspassiv", level: "B2/C1",
          prompt: "Ordne die Wörter. Beginne mit: „Der Bericht“. Der Nebensatz ist kein Teil der Lösung.",
          words: ["worden.", "von", "geprüft", "der", "Der", "Bericht", "Redaktion", "ist"],
          answer: "Der Bericht ist von der Redaktion geprüft worden.",
          rule: "Im Perfekt des Vorgangspassivs steht ist in Position zwei; von + Dativ nennt den Agens."
        },
        {
          type: "words", topic: "Zustandspassiv", level: "B2/C1",
          prompt: "Ordne die Wörter. Beginne mit: „Nach der Reparatur“.",
          words: ["die", "Maschine", "betriebsbereit.", "war", "Nach", "der", "Reparatur"],
          answer: "Nach der Reparatur war die Maschine betriebsbereit.",
          rule: "Die Vorfeldangabe steht zuerst; war ist das finite Verb in Position zwei."
        },
        {
          type: "words", topic: "Mittel durch", level: "B2/C1",
          prompt: "Ordne die Wörter. Beginne mit: „Die Zuordnung“.",
          words: ["durch", "bestimmt.", "wurde", "Die", "Zuordnung", "einen", "Algorithmus"],
          answer: "Die Zuordnung wurde durch einen Algorithmus bestimmt.",
          rule: "Durch + Akkusativ nennt das vermittelnde Verfahren, hier den Algorithmus."
        },
        {
          type: "words", topic: "Werkzeug mit", level: "B2/C1",
          prompt: "Ordne die Wörter. Beginne mit: „Der Deckel“.",
          words: ["Spezialgerät", "geöffnet.", "wird", "einem", "Der", "Deckel", "mit"],
          answer: "Der Deckel wird mit einem Spezialgerät geöffnet.",
          rule: "Das konkrete Instrument steht mit + Dativ; geöffnet steht am Ende."
        }
      ]
    },
    "b2c1-m03-c15": {
      status: "ready",
      subtitle: "Modalverben im Vorgangspassiv zeitlich korrekt und in Nebensätzen ordnen",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Im Passiv mit Modalverb steht das finite Modalverb in einfachen Zeiten direkt nach dem Subjekt, während Partizip II + werden den infiniten Passivblock bilden: Der Antrag muss heute geprüft werden. Im Nebensatz rückt muss an das Ende: dass der Antrag heute geprüft werden muss. Im Präsensperfekt erscheint im Hauptsatz der Ersatzinfinitiv hat + Partizip II + werden müssen: Die Aufgabe hat heute erledigt werden müssen. Im Nebensatz steht das finite hat vor der Infinitivkette: dass die Aufgabe heute hat erledigt werden müssen. Dabei lautet das Passivpartizip weiterhin erledigt, danach folgt werden und zuletzt das Modalverb müssen; hat ist das finite Hilfsverb. Deshalb sind ist ... erledigt geworden sowie hat ... erledigt worden müssen falsch. Das Präteritum des Modalverbs setzt denselben Passivblock: musste ... erledigt werden. Im Konjunktiv 2 der Vergangenheit heißt es hätte + Partizip II + werden müssen; im Passiv wird das Partizip werden des Kernverbclusters nicht zu worden.",
        merksatz: "Modalpassiv: Modalverb + Partizip II + werden; Nebensatz: werden + Modalverb am Ende. Perfekt: hat ... Partizip II + werden müssen; nie worden oder ist.",
        probe: "Bestimme zuerst die Modalbedeutung und die Zeit. Bilde dann den Passivkern Partizip II + werden. Im Perfekt ergänzt du hat bzw. im Konjunktiv 2 der Vergangenheit hätte vor der Ersatzinfinitivkette; im Nebensatz bleibt das finite Hilfsverb am rechten Rand vor der Kette.",
        signalWords: ["muss ... werden", "dass ... werden muss", "hat ... werden müssen", "Ersatzinfinitiv", "Partizip + werden + Modalverb", "Nebensatzstellung"],
        typicalTrap: "Das finite hat bleibt vor der Infinitivkette, nicht am äußersten Ende: dass es heute hat erledigt werden müssen. Das Passivhilfsverb lautet in dieser Kette werden, nicht worden.",
        examples: [
          { ok: "Der Antrag muss heute geprüft werden.", bad: "Der Antrag muss heute geprüft worden.", why: "Im Modalpassiv Präsens steht der Infinitiv werden, nicht das Perfektpartizip worden." },
          { ok: "Ich weiß, dass es heute erledigt werden muss.", bad: "Ich weiß, dass es heute werden erledigt muss.", why: "Der Passivkern lautet Partizip II + werden + Modalverb am Ende." },
          { ok: "Die Rechnung hat bezahlt werden müssen.", bad: "Die Rechnung ist bezahlt worden müssen.", why: "Der Ersatzinfinitiv nach hat verlangt Partizip II + werden + müssen." },
          { ok: "Klar ist, dass sie hat bezahlt werden müssen.", bad: "Klar ist, dass sie bezahlt werden müssen hat.", why: "Im Nebensatz steht das finite hat vor der Infinitivkette." },
          { ok: "Der Text hätte früher korrigiert werden müssen.", bad: "Der Text hätte früher korrigiert worden müssen.", why: "Auch im Konjunktiv 2 des Ersatzinfinitivs bleibt werden, nicht worden." }
        ],
        tables: [
          {
            title: "Modalverben im Passiv",
            headers: ["Zeit/Satzart", "Form", "Beispiel", "Kontrolle"],
            rows: [
              ["Präsens Hauptsatz", "muss + Partizip + werden", "Der Fehler muss korrigiert werden.", "finite Modalform in Position zwei"],
              ["Präsens Nebensatz", "Partizip + werden + muss", "dass der Fehler korrigiert werden muss", "Modalform am Ende"],
              ["Präteritum", "musste + Partizip + werden", "Der Fehler musste korrigiert werden.", "Vergangenheitsform des Modalverbs"],
              ["Perfekt Hauptsatz", "hat + Partizip + werden + müssen", "Der Fehler hat korrigiert werden müssen.", "Ersatzinfinitiv"],
              ["Perfekt Nebensatz", "hat + Partizip + werden + müssen", "dass der Fehler hat korrigiert werden müssen", "hat vor Infinitivkette"]
            ]
          },
          {
            title: "Modalverb + Passiv: Bedeutungen",
            headers: ["Modalverb", "Modalbedeutung", "Passivbeispiel", "Abgrenzung"],
            rows: [
              ["können", "Möglichkeit/Erlaubnis", "Der Text kann gedruckt werden.", "nicht können = keine Möglichkeit"],
              ["müssen", "Notwendigkeit", "Der Text muss gedruckt werden.", "objektive Pflicht"],
              ["sollen", "Vorgabe/Aufforderung", "Der Text soll gedruckt werden.", "Fremdvorgabe"],
              ["dürfen", "Erlaubnis", "Der Text darf gedruckt werden.", "nicht dürfen = Verbot"],
              ["wollen/möchte", "Absicht", "Der Text will geprüft werden.", "unpersönlicher Ton, nicht erhalten"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Modalpassiv Präsens", level: "B2/C1",
          prompt: "[Notwendigkeit] Welche Form ist korrekt?",
          options: ["Der Fehler hat korrigiert worden.", "Der Fehler muss korrigiert werden.", "Der Fehler muss korrigieren werden.", "Der Fehler ist korrigiert werden müssen."],
          correct: 1,
          rule: "Müssen + Partizip II + werden drückt die notwendige Passivhandlung aus."
        },
        {
          type: "mc", topic: "Modalpassiv Nebensatz", level: "B2/C1",
          prompt: "[Notwendigkeit im Nebensatz] Welche Fortsetzung ist korrekt?",
          options: ["..., dass die Meldung heute werden korrigiert muss", "..., dass die Meldung muss heute korrigiert werden", "..., dass die Meldung heute korrigiert werden muss", "..., dass die Meldung heute korrigiert muss werden"],
          correct: 2,
          rule: "Im Nebensatz endet die Kette mit Partizip II + werden + muss."
        },
        {
          type: "mc", topic: "Ersatzinfinitiv Passiv", level: "B2/C1",
          prompt: "[Perfekt, Ersatzinfinitiv] Welche Fassung enthält die richtige Verbkette?",
          options: ["Die Akte ist geprüft worden müssen.", "Die Akte hat geprüft werden müssen.", "Die Akte hat geprüft worden müssen.", "Die Akte hat prüfen werden gemusst."],
          correct: 1,
          rule: "Perfekt des Modalpassivs: hat + Partizip II + werden + Modalverb im Infinitiv."
        },
        {
          type: "mc", topic: "hat im Nebensatz", level: "B2/C1",
          prompt: "[Perfekt, Nebensatz] Welche Wortstellung ist korrekt?",
          options: ["dass die Datei gestern gesichert werden müssen hat", "dass die Datei hat gesichert werden müssen gestern", "dass die Datei gestern hat gesichert werden müssen", "dass die Datei gestern ist gesichert worden müssen"],
          correct: 2,
          rule: "Das finite hat steht im Nebensatz vor der Ersatzinfinitivkette."
        },
        {
          type: "mc", topic: "Konjunktiv 2 Passiv", level: "B2/C1",
          prompt: "[Irreale Vergangenheit, Notwendigkeit] Welche Form ist korrekt?",
          options: ["Der Zaun wäre repariert worden müssen.", "Der Zaun hätte repariert worden müssen.", "Der Zaun hätte reparieren werden gemusst.", "Der Zaun hätte repariert werden müssen."],
          correct: 3,
          rule: "Auch mit hätte lautet der Passivkern Partizip II + werden + müssen."
        },
        {
          type: "mc", topic: "Präteritum Modalpassiv", level: "B2/C1",
          prompt: "[Vergangene Notwendigkeit] Welche Form ist korrekt?",
          options: ["Der Raum musste täglich gelüftet werden.", "Der Raum muss täglich gelüftet worden.", "Der Raum hatte täglich gelüftet worden.", "Der Raum musste täglich lüften werden."],
          correct: 0,
          rule: "Im Präteritum ist musste finit, danach folgt Partizip II + werden."
        },
        {
          type: "gap", topic: "Perfektpartizip werden", level: "B2/C1",
          prompt: "[Modalpassiv, Perfekt] Das Formular hat rechtzeitig ausgefüllt ___ müssen.",
          answer: "werden",
          rule: "In der Ersatzinfinitivkette steht der Passivinfinitiv werden, nicht worden."
        },
        {
          type: "gap", topic: "Nebensatz Modalverb", level: "B2/C1",
          prompt: "[Notwendigkeit, Nebensatz, Präsens] Es ist klar, dass der Fehler heute beseitigt werden ___ .",
          answer: "muss",
          rule: "Im Nebensatz steht das finite Modalverb muss am Satzende."
        },
        {
          type: "gap", topic: "finites Hilfsverb", level: "B2/C1",
          prompt: "[Modalpassiv, Perfekt, Nebensatz] Wir wissen, dass der Vorgang ___ geprüft werden müssen.",
          answer: "hat",
          rule: "Im Perfekt steht das finite Hilfsverb hat vor der Ersatzinfinitivkette."
        },
        {
          type: "words", topic: "Präsens Hauptsatz", level: "B2/C1",
          prompt: "Ordne die Wörter. Beginne mit: „Die Abteilung“.",
          words: ["heute", "werden.", "Die", "Abteilung", "informiert", "muss"],
          answer: "Die Abteilung muss heute informiert werden.",
          rule: "Muss steht in Position zwei; Partizip II + werden bilden den Passivkern."
        },
        {
          type: "words", topic: "Nebensatz Präsens", level: "B2/C1",
          prompt: "Ordne die Wörter. Beginne mit: „Ich weiß“. Verwende die Reihenfolge aus dem Inputsatz.",
          words: ["beseitigt", "werden", "muss.", "Risiko", "dass", "das", "heute", "Ich", "weiß,"],
          answer: "Ich weiß, dass das Risiko heute beseitigt werden muss.",
          rule: "Im dass-Satz steht die finite Modalform muss am Ende."
        },
        {
          type: "words", topic: "Perfekt Hauptsatz", level: "B2/C1",
          prompt: "Ordne die Wörter. Beginne mit: „Die Liste“.",
          words: ["müssen.", "aktualisiert", "werden", "hat", "Die", "Liste", "gestern"],
          answer: "Die Liste hat gestern aktualisiert werden müssen.",
          rule: "Hat steht in Position zwei, danach folgt die Ersatzinfinitivkette Partizip + werden + müssen."
        },
        {
          type: "words", topic: "Perfekt Nebensatz", level: "B2/C1",
          prompt: "Ordne die Wörter. Beginne mit: „Er berichtet“. Setze den erklärten Nebensatz danach.",
          words: ["müssen.", "hat", "dass", "werden", "freigegeben", "Er", "berichtet,", "der", "Plan"],
          answer: "Er berichtet, dass der Plan hat freigegeben werden müssen.",
          rule: "Im Nebensatz steht hat vor dem Cluster freigegeben werden müssen."
        }
      ]
    },
    "b2c1-m03-c16": {
      status: "ready",
      subtitle: "Passivhandlungen mit man, Aktiv und Nominalisierung stilistisch variieren",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Alternativen zum Passiv verschieben den Blick auf einen nicht genannten Handelnden oder auf den Vorgang selbst. Mit man steht der unbestimmte menschliche Agens im Aktiv, etwa Man prüft die Unterlagen. Ein konkreter Agens wird aktiv genannt: Die Fachstelle prüft die Unterlagen. Eine Nominalisierung mit einer Handlungsbezeichnung wie Prüfung, Durchführung oder Anmeldung eignet sich für Anweisungen und Überschriften, wenn die Satzhandlung abstrakter wirken darf: Die Prüfung der Unterlagen erfolgt bis Freitag. Ein reflexiver Sachverhalt kann einen Prozess ohne Passiv darstellen, sofern das Verb diese Konstruktion zulässt: Der Schalter lässt sich leicht öffnen, der Deckel öffnet sich dagegen. Passiv bleibt sinnvoll, wenn der Handlungsgegenstand im Vordergrund steht; man ist nicht immer gleichwertig, weil es menschliche Handelnde nahelegt und nicht für reine technische Abläufe passt.",
        merksatz: "Passiv für den Vorgangsträger; man für allgemeine Menschen; Aktiv für einen konkreten Agens; Nominalisierung für kompakten, formellen Prozessbezug.",
        probe: "Frage, ob ein Mensch, eine bekannte Stelle, ein Vorgang oder nur ein textlicher Knickpunkt ausgedrückt werden soll. Prüfe dann, ob das ausgewählte Aktivverb wirklich dieselbe Bedeutung trägt und ob eine Nominalisierung noch verständlich bleibt.",
        signalWords: ["man", "Aktivsatz mit Agens", "Nominalisierung", "erfolgt", "findet statt", "Reflexivform"],
        typicalTrap: "Man bezeichnet nicht identisch den fehlenden Agens eines technischen Passivs. Die Lampe wird per Sensor eingeschaltet wird mit Man schaltet die Lampe ein nur richtig, wenn ein menschlicher Handelnder tatsächlich gemeint ist.",
        examples: [
          { ok: "Man darf den Raum während des Alarms nicht betreten.", bad: "Man ist den Raum während des Alarms nicht betretbar.", why: "Die Aktivregel mit man drückt die allgemeine menschliche Regel natürlich aus." },
          { ok: "Die Prüfkommission kontrolliert alle Angaben.", bad: "Die Prüfkommission geprüft alle Angaben.", why: "Mit konkretem Agens bildet das Aktiv eine finite Verbform." },
          { ok: "Bis Freitag erfolgt die Prüfung der Unterlagen.", bad: "Bis Freitag erfolgt das Prüfen sein.", why: "Die Nominalisierung Prüfung ist grammatisch und stilistisch passend." },
          { ok: "Die Tür öffnet sich automatisch.", bad: "Die Tür geöffnet sich automatisch.", why: "Die unpersönlich-reflexive Form lautet öffnet sich." },
          { ok: "Der Text lässt sich leicht lesen.", bad: "Der Text lässt leicht lesen sich.", why: "Bei sich lassen steht sich beim finiten Verb und der Infinitiv am Ende." }
        ],
        tables: [
          {
            title: "Passiv und stilistische Alternativen",
            headers: ["Ziel", "Form", "Beispiel", "Eignung"],
            rows: [
              ["Handlungsgegenstand betonen", "Vorgangspassiv", "Die Daten werden geprüft.", "Agens bleibt im Hintergrund"],
              ["unbestimmte Menschen", "man + Aktiv", "Man prüft die Daten.", "allgemeiner menschlicher Agens"],
              ["konkrete Stelle nennen", "Aktiv", "Die Redaktion prüft die Daten.", "transparenter Verantwortlicher"],
              ["formeller Prozess", "Nominalisierung", "Die Prüfung der Daten erfolgt.", "kompakt, abstrakt"],
              ["Eigenschaft statt Prozess", "sich lassen / sich-Form", "Die Datei öffnet sich.", "technischer oder inhärenter Ablauf"]
            ]
          },
          {
            title: "Wahl der Form nach Inhalt",
            headers: ["Situation", "Passiv", "Alternative", "Prüffrage"],
            rows: [
              ["allgemeine Regel", "Hier wird leise gesprochen.", "Hier spricht man leise.", "Menschlicher Handelnder plausibel?"],
              ["verantwortliche Person bekannt", "Der Vertrag wird von Anna geprüft.", "Anna prüft den Vertrag.", "Soll der Agens sichtbar sein?"],
              ["Anleitung", "Der Filter wird eingesetzt.", "Setzen Sie den Filter ein.", "Adressat direkt ansprechen?"],
              ["Aushang/Überschrift", "Die Anlage wird kontrolliert.", "Kontrolle der Anlage", "Knappe Prozessbenennung nötig?"],
              ["technischer Ablauf", "Das System wird automatisch aktualisiert.", "Das System aktualisiert sich automatisch.", "Erlaubt das Verb reflexiven Gebrauch?"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "man-Alternative", level: "B2",
          prompt: "[Allgemeine menschliche Regel] Welche Alternative zu Hier wird nicht geraucht ist stilistisch klar?",
          options: ["Hier raucht es sich nicht.", "Hier darf man das Rauchen.", "Hier raucht man nicht.", "Hier raucht sich niemand werden."],
          correct: 2,
          rule: "Für eine allgemeine menschliche Regel ist man + Aktiv die passende Alternative."
        },
        {
          type: "mc", topic: "Aktiv mit Agens", level: "B2",
          prompt: "[Konkrete Prüfstelle bekannt] Welche Aktivform entspricht Der Text wird von der Redaktion geprüft?",
          options: ["Die Redaktion wird den Text prüfen.", "Die Redaktion geprüft den Text.", "Die Redaktion prüft den Text.", "Den Text die Redaktion prüft."],
          correct: 2,
          rule: "Der konkrete Agens wird zum Subjekt, prüfen steht als finite Aktivform."
        },
        {
          type: "mc", topic: "Nominalisierung", level: "B2",
          prompt: "[Formeller Aushang] Welche Variante ist knapp und grammatisch?",
          options: ["Das Geprüftsein erfolgt montags.", "Die Prüfung der Personaldaten erfolgt montags.", "Montags die Personaldaten Prüfung erfolgen.", "Die Personaldaten geprüft montags."],
          correct: 1,
          rule: "Die Nominalisierung Prüfung der Personaldaten + erfolgt ist eine klare Passivalternative."
        },
        {
          type: "mc", topic: "technische Reflexivform", level: "B2",
          prompt: "[Automatischer Vorgang, Verb öffnen mit reflexiver Bedeutung] Welche Alternative ist passend?",
          options: ["Man öffnet das Fenster automatisch von selbst.", "Das Fenster öffnet sich automatisch.", "Das Fenster lässt öffnen automatisch.", "Das Fenster wird sich geöffnet."],
          correct: 1,
          rule: "Bei inhärentem technischem Ablauf kann das Fenster öffnet sich automatisch verwendet werden."
        },
        {
          type: "mc", topic: "Passiv vs. man", level: "B2",
          prompt: "[Keine Menschen als Agens: automatische Messung] Welche Fassung bewahrt die Bedeutung am besten?",
          options: ["Die Temperatur wird automatisch gemessen.", "Man misst die Temperatur automatisch.", "Die Temperatur misst sich jemanden.", "Die Temperatur misst automatisch man."],
          correct: 0,
          rule: "Beim automatischen technischen Vorgang vermeidet das Passiv den menschlichen Agens, den man nahelegt."
        },
        {
          type: "mc", topic: "direkte Anweisung", level: "B2",
          prompt: "[Anleitung mit direktem Adressaten] Welche Aktivalternative ist eindeutig?",
          options: ["Der Filter einsetzen wird.", "Es wird Filter einsetzen.", "Der Filter setzt sich jemanden ein.", "Setzen Sie den Filter ein."],
          correct: 3,
          rule: "Für einen direkt angesprochenen Adressaten ist der Imperativ die klare Aktivalternative."
        },
        {
          type: "gap", topic: "man", level: "B2",
          prompt: "[Allgemeine menschliche Regel] In Besprechungen spricht ___ über vertrauliche Zahlen nur intern.",
          answer: "man",
          rule: "Man bezeichnet hier Menschen allgemein, ohne einen konkreten Agens zu nennen."
        },
        {
          type: "gap", topic: "Nominalisierung", level: "B2",
          prompt: "[Formeller Prozess, Durchführung] Bis Freitag erfolgt die ___ der Sicherheitsprüfung.",
          answer: "Durchführung",
          rule: "Die Nominalisierung Durchführung ersetzt eine Passivhandlung in formellem Stil."
        },
        {
          type: "gap", topic: "sich lassen", level: "B2",
          prompt: "[Möglichkeit, sich lassen, Präsens] Der Schalter ___ sich leicht bedienen.",
          answer: "lässt",
          altAnswers: ["laesst"],
          rule: "Bei sich lassen + Infinitiv steht im Präsens lässt."
        },
        {
          type: "words", topic: "Aktivsatz", level: "B2",
          prompt: "Ordne die Wörter. Beginne mit: „Die Redaktion“.",
          words: ["vor", "Artikel", "Die", "Redaktion", "prüft", "Veröffentlichung.", "den"],
          answer: "Die Redaktion prüft den Artikel vor Veröffentlichung.",
          rule: "Der konkrete Agens bildet das Subjekt; prüft steht als finite Aktivform in Position zwei."
        },
        {
          type: "words", topic: "man-Satz", level: "B2",
          prompt: "Ordne die Wörter. Beginne mit: „In diesem Bereich“.",
          words: ["leise.", "man", "In", "spricht", "diesem", "Bereich"],
          answer: "In diesem Bereich spricht man leise.",
          rule: "Nach dem Vorfeld steht spricht in Position zwei, danach folgt man."
        },
        {
          type: "words", topic: "Nominalisierung", level: "B2",
          prompt: "Ordne die Wörter. Beginne mit: „Die Kontrolle“.",
          words: ["statt.", "der", "findet", "Anlage", "morgens", "Die", "Kontrolle"],
          answer: "Die Kontrolle der Anlage findet morgens statt.",
          rule: "Die Nominalisierung Kontrolle bildet das Subjekt; findet steht in Position zwei."
        },
        {
          type: "words", topic: "sich lassen", level: "B2",
          prompt: "Ordne die Wörter. Beginne mit: „Diese Datei“.",
          words: ["Datei", "Diese", "komprimieren.", "leicht", "sich", "lässt"],
          answer: "Diese Datei lässt sich leicht komprimieren.",
          rule: "Bei der Passiversatzform steht lässt in Position zwei und komprimieren am Ende."
        }
      ]
    },
    "b2c1-m03-c17": {
      status: "ready",
      subtitle: "Sich lassen, sein + zu, Adjektivformen und Pflichtkonstruktionen disambiguieren",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Formen mit Passivbedeutung ersetzen das Vorgangspassiv, tragen aber unterschiedliche Modalität. Sich lassen + Infinitiv und sein + zu + Infinitiv können [Möglichkeit] ausdrücken, wenn Kontextmarker wie leicht, problemlos, kaum oder überall vorkommen: Das Schloss lässt sich leicht öffnen; der kleine Riss ist kaum zu sehen. Die Adjektivformen -bar und -lich können ebenfalls eine objektive Möglichkeit benennen: lösbar, leserlich. Muss und soll im Passiv werden für [Notwendigkeit/Pflicht] mit sein + zu + Infinitiv paraphrasiert, wenn Marker wie unbedingt, bis Freitag oder streng eine Pflicht anzeigen: Der Bericht ist bis Freitag zu prüfen. Haben + zu + Infinitiv bleibt dagegen aktiv: Der Redakteur hat den Bericht bis Freitag zu prüfen. Gehören + Partizip II ist eine umgangssprachlich geprägte Pflichtkonstruktion, etwa Das gehört geprüft, und wird an formellen Prüfstellen meist vermieden oder nur als Erkennungsform genannt. Passiv können lässt sich leicht öffnen darf nicht mit der kausativen reflexiven Konstruktion Er lässt sich die Haare schneiden verwechselt werden: Dort bleibt er aktiver Veranlasser, lässt jemand anderen arbeiten und trägt das Reflexivpronomen als Akkusativ- oder Dativbezug.",
        merksatz: "[Möglichkeit]: sich lassen + Infinitiv, sein + zu + leicht/problemlos/kaum, -bar/-lich. [Pflicht]: sein + zu + unbedingt/bis Freitag/streng; haben + zu bleibt aktiv.",
        probe: "Markiere zuerst die gemeinte Modalität. Suche dann Marker: leicht oder kaum zeigt Möglichkeit, unbedingt oder bis Freitag Pflicht. Bei sich lassen prüfe außerdem, ob das Subjekt die betroffene Sache ist oder ob ein Mensch als Auftraggeber eine Dienstleistung veranlasst.",
        signalWords: ["sich lassen + Infinitiv", "sein + zu + Infinitiv", "haben + zu bleibt aktiv", "-bar/-lich", "gehören + Partizip", "[Möglichkeit]/[Pflicht]"],
        typicalTrap: "Sein + zu + Infinitiv ist mehrdeutig. Ohne leicht, kaum, unbedingt oder bis Freitag kann es Möglichkeit oder Pflicht bedeuten; ein guter Übungskontext muss diese Modalität explizit markieren.",
        examples: [
          { ok: "Das Schloss lässt sich leicht öffnen.", bad: "Das Schloss lässt leicht öffnen sich.", why: "Sich steht beim finiten lässt; der Infinitiv öffnet den Satz ab." },
          { ok: "Der Fehler ist mit bloßem Auge kaum zu sehen.", bad: "Der Fehler ist unbedingt kaum zu sehen.", why: "Kaum signalisiert Möglichkeit; unbedingt würde Pflicht markieren und widerspricht dem Kontext." },
          { ok: "Die Unterlagen sind bis Freitag unbedingt zu prüfen.", bad: "Die Unterlagen haben bis Freitag zu prüfen.", why: "Bei passiver Pflicht ist das Subjekt die Sache: sein + zu; haben + zu wäre aktiv." },
          { ok: "Der Redakteur hat den Text bis Freitag zu prüfen.", bad: "Der Redakteur ist den Text bis Freitag zu prüfen.", why: "Aktive Pflicht mit verantwortlichem menschlichem Subjekt lautet haben + zu." },
          { ok: "Der Auftraggeber lässt sich die Haare schneiden.", bad: "Der Auftraggeber lässt sich leicht schneiden.", why: "Die kausative Lesart mit Haare bezeichnet eine veranlasste Dienstleistung, nicht die passive Ersatzform." }
        ],
        tables: [
          {
            title: "Passiversatz nach Modalität",
            headers: ["Modalität", "Form", "Kontextmarker", "Beispiel"],
            rows: [
              ["[Möglichkeit]", "sich lassen + Infinitiv", "leicht, problemlos, gut", "Der Fehler lässt sich leicht finden."],
              ["[Möglichkeit]", "sein + zu + Infinitiv", "kaum, überall, problemlos", "Der kleine Fehler ist kaum zu erkennen."],
              ["[Möglichkeit]", "-bar/-lich Adjektiv", "gut, ohne Hindernis", "Das Paket ist transportabel; die Schrift ist leserlich."],
              ["[Notwendigkeit/Pflicht]", "sein + zu + Infinitiv", "unbedingt, bis Freitag, streng", "Der Bericht ist bis Freitag zu prüfen."],
              ["[Aktive Pflicht]", "haben + zu + Infinitiv", "verantwortliches Agens", "Die Leitung hat den Bericht zu prüfen."]
            ]
          },
          {
            title: "Ähnliche Formen, verschiedene Rollen",
            headers: ["Konstruktion", "Rolle des Subjekts", "Bedeutung", "Beispiel"],
            rows: [
              ["sich lassen", "betroffene Sache", "passive Möglichkeit", "Das Fenster lässt sich öffnen."],
              ["lassen + sich + Objekt", "aktive veranlassende Person", "Dienstleistung verursachen", "Sie lässt sich den Reifen wechseln."],
              ["sein + zu", "Sache im Passiv", "Möglichkeit oder Pflicht laut Marker", "Das Tor ist kaum zu öffnen."],
              ["haben + zu", "handelnde Person/Gruppe", "aktive Pflicht", "Wir haben das Tor zu öffnen."],
              ["gehören + Partizip II", "Sache/Vorgang", "kolloquiale Pflicht", "Das gehört gründlich geprüft."]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Möglichkeit mit sich lassen", level: "C1",
          prompt: "[Möglichkeit: problemlos] Welche Passiversatzform passt?",
          options: ["Die Klappe lässt sich reinigen müssen.", "Die Klappe lässt sich problemlos reinigen.", "Die Klappe hat sich reinigen zu lassen.", "Die Klappe lässt problemlos reinigen."],
          correct: 1,
          rule: "Problemlos + sich lassen + Infinitiv markiert eindeutige Möglichkeit."
        },
        {
          type: "mc", topic: "Pflicht mit sein zu", level: "C1",
          prompt: "[Notwendigkeit: unbedingt bis Montag] Welche Form ist passivisch?",
          options: ["Die Akte hat bis Montag geprüft zu werden.", "Die Akte ist bis Montag unbedingt zu prüfen.", "Die Akte lässt sich bis Montag prüfen müssen.", "Die Akte hat den Bericht zu prüfen."],
          correct: 1,
          rule: "Bis Montag unbedingt signalisiert Pflicht; sein + zu + Infinitiv ist passivisch."
        },
        {
          type: "mc", topic: "aktive Pflicht", level: "C1",
          prompt: "[Aktive Pflicht: verantwortliche Person] Welche Form ist korrekt?",
          options: ["Der Verwalter ist den Vertrag zu prüfen.", "Der Verwalter lässt den Vertrag sich prüfen.", "Der Verwalter hat den Vertrag zu prüfen.", "Der Verwalter gehört den Vertrag zu prüfen."],
          correct: 2,
          rule: "Haben + zu + Infinitiv bei menschlichem Agens bleibt aktiv und drückt Pflicht aus."
        },
        {
          type: "mc", topic: "sein zu Möglichkeit", level: "C1",
          prompt: "[Möglichkeit: kaum] Welche Lesart ist eindeutig?",
          options: ["Das Symbol ist streng zu erkennen.", "Das Symbol hat kaum zu erkennen.", "Das Symbol ist kaum zu erkennen.", "Das Symbol wird kaum erkennen."],
          correct: 2,
          rule: "Kaum zu erkennen bezeichnet die eingeschränkte Möglichkeit des Erkennens."
        },
        {
          type: "mc", topic: "kausative lassen-Form", level: "C1",
          prompt: "Welche Aussage enthält eine von einer Person veranlasste Dienstleistung?",
          options: ["Er lässt sich den Anzug ändern.", "Das Gerät lässt sich leicht öffnen.", "Die Nummer lässt sich kaum lesen.", "Er lässt sich leicht überzeugen."],
          correct: 0,
          rule: "Er lässt sich den Anzug ändern ist kausativ: Er veranlasst die Änderung an seinem Anzug."
        },
        {
          type: "mc", topic: "Adjektiv mit Passivbedeutung", level: "C1",
          prompt: "[Möglichkeit des Lesens] Welche Form bezeichnet eine Eigenschaft mit Passivbedeutung?",
          options: ["Die Handschrift hat gelesen zu werden.", "Die Handschrift gehört lesen.", "Die Handschrift wird gelesen lassen.", "Die Handschrift ist leserlich."],
          correct: 3,
          rule: "Leserlich bedeutet, dass etwas gelesen werden kann; es drückt eine Eigenschaft aus."
        },
        {
          type: "gap", topic: "sich lassen", level: "C1",
          prompt: "[Möglichkeit, Präsens] Das Problem ___ sich mit diesem Verfahren leicht lösen.",
          answer: "lässt",
          altAnswers: ["laesst"],
          rule: "Lässt mit leicht und sich + Infinitiv markiert passive Möglichkeit."
        },
        {
          type: "gap", topic: "Infinitivmarker", level: "C1",
          prompt: "[Notwendigkeit, Passiversatz] Die Lieferkette ist bis Freitag ___ überprüfen.",
          answer: "zu",
          rule: "In der Pflichtlesart verbindet sein + zu + Infinitiv das Subjekt mit der notwendigen Prüfung."
        },
        {
          type: "gap", topic: "aktive Pflicht", level: "C1",
          prompt: "[Aktive Pflicht, hilfsverbartiges Vollverb] Die Gruppe hat den Vertrag streng einzuhalten; sie ___ ihn also selbst beachten.",
          answer: "muss",
          rule: "Haben + zu ist aktiv; die aktive Pflicht kann mit muss paraphrasiert werden."
        },
        {
          type: "words", topic: "sich lassen Möglichkeit", level: "C1",
          prompt: "Ordne die Wörter. Beginne mit: „Der Verschluss“.",
          words: ["öffnen.", "Der", "Verschluss", "leicht", "sich", "lässt"],
          answer: "Der Verschluss lässt sich leicht öffnen.",
          rule: "Leicht markiert Möglichkeit; lässt steht als finite Form in Position zwei."
        },
        {
          type: "words", topic: "Pflicht sein zu", level: "C1",
          prompt: "Ordne die Wörter. Beginne mit: „Die Daten“. [Notwendigkeit: bis Montag]",
          words: ["zu", "Die", "Daten", "Montag", "sind", "prüfen.", "bis", "unbedingt"],
          answer: "Die Daten sind bis Montag unbedingt zu prüfen.",
          rule: "Bis Montag und unbedingt markieren Pflicht; sein + zu + Infinitiv bleibt passivisch."
        },
        {
          type: "words", topic: "haben zu aktiv", level: "C1",
          prompt: "Ordne die Wörter. Beginne mit: „Die Redaktion“.",
          words: ["vor", "Freitag", "kontrollieren.", "Die", "Redaktion", "hat", "zu", "den", "Beitrag"],
          answer: "Die Redaktion hat den Beitrag vor Freitag zu kontrollieren.",
          rule: "Haben + zu mit menschlichem Subjekt bleibt aktive Pflicht."
        },
        {
          type: "words", topic: "kausatives lassen", level: "C1",
          prompt: "Ordne die Wörter. Beginne mit: „Sie“. Gemeint ist eine veranlasste Dienstleistung.",
          words: ["schneiden.", "Haar", "Sie", "sich", "kurz", "lässt", "das"],
          answer: "Sie lässt sich das Haar kurz schneiden.",
          rule: "Hier veranlasst Sie die Dienstleistung; das Haar ist das Akkusativobjekt der kausativen Form."
        }
      ]
    },
    "b2c1-m03-c18": {
      status: "ready",
      subtitle: "Subjektloses Passiv, Dativkongruenz und Rezipientenpassiv klar bilden",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Verben ohne Akkusativobjekt können im persönlichen Passiv nicht einfach ein Subjekt erhalten. Das unpersönliche Passiv verwendet deshalb die 3. Person Singular mit Platzhalter-es: Es wird viel diskutiert; Es wird den Gästen geholfen. Bei Den Gästen wird geholfen ist das Verb trotz pluralischem Dativ-Objekt im Singular; *Den Gästen werden geholfen ist falsch. Das es steht nur, wenn das Vorfeld sonst leer bleibt. Besetzt eine Angabe das Vorfeld, fällt es weg: Heute wird nicht gearbeitet, Hier wird nicht geraucht. Auch im passivischen Dativsatz bleibt der Dativ erhalten: Dem Kind wird geholfen. Das Rezipientenpassiv oder Adressatenpassiv mit bekommen/kriegen setzt den Nutznießenden oder Betroffenen als Subjekt: Die Mitarbeiter bekommen die Kosten erstattet. Bekommen ist neutral, kriegen umgangssprachlich; in formellem Register ist erhalten ebenfalls möglich: Die Mitarbeiter erhalten die Kosten erstattet. Den formalen Ausdruck erhalten nicht als falsche Alternative zu bekommen markieren.",
        merksatz: "Unpersönliches Passiv: 3. Person Singular. Es steht nur im leeren Vorfeld. Rezipientenpassiv: bekommen/kriegen; kriegen ist umgangssprachlich, erhalten formal.",
        probe: "Prüfe, ob der Aktivsatz ein Akkusativobjekt hat. Fehlt es, bleibt das Passiv unpersönlich und das Verb im Singular. Prüfe danach das Vorfeld: Besetzt ein Element das Vorfeld, fällt es weg. Bei bekommen/kriegen suche den Empfänger oder Begünstigten, der als Subjekt auftritt.",
        signalWords: ["Es wird diskutiert", "Hier wird nicht geraucht", "Dativ bleibt Dativ", "Den Gästen wird geholfen", "Rezipientenpassiv", "bekommen/kriegen/erhalten"],
        typicalTrap: "Der Plural des Dativs löst keine Pluralform des Verbs aus: Den Gästen wird geholfen. Kriegen wirkt in formellen Texten sehr locker; bekommen oder formales erhalten sind meist passender.",
        examples: [
          { ok: "Es wird lange über die Lösung diskutiert.", bad: "Es werden lange über die Lösung diskutiert.", why: "Das unpersönliche Passiv verlangt die 3. Person Singular." },
          { ok: "Heute wird im Büro nicht geraucht.", bad: "Heute es wird im Büro nicht geraucht.", why: "Bei besetztem Vorfeld fällt der Platzhalter es weg." },
          { ok: "Den Gästen wird am Eingang geholfen.", bad: "Den Gästen werden am Eingang geholfen.", why: "Der Dativ Plural ändert die singuläre Verbkongruenz nicht." },
          { ok: "Die Angestellten bekommen die Fahrtkosten erstattet.", bad: "Die Angestellten bekommen die Fahrtkosten erstatten.", why: "Im Rezipientenpassiv steht das Partizip II erstattet." },
          { ok: "Der Antragsteller erhält die Gebühr erstattet.", bad: "Der Antragsteller kriegt die Gebühr erstattet, sagt die Behörde im formellen Bescheid.", why: "Erhalten ist formal möglich; kriegen wäre für diesen Registerkontext zu umgangssprachlich." }
        ],
        tables: [
          {
            title: "Unpersönliches Passiv und Vorfeld",
            headers: ["Vorfeld", "Passivform", "Verbzahl", "Hinweis"],
            rows: [
              ["leer", "Es wird gearbeitet.", "Singular", "es als Platzhalter"],
              ["Heute", "Heute wird gearbeitet.", "Singular", "kein es bei gefülltem Vorfeld"],
              ["Hier", "Hier wird nicht geraucht.", "Singular", "Ortsangabe im Vorfeld"],
              ["Dativplural", "Den Gästen wird geholfen.", "Singular", "Gästen ist kein Nominativsubjekt"],
              ["Nebensatz", "dass lange diskutiert wird", "Singular", "wird steht am Ende"]
            ]
          },
          {
            title: "Dativpassiv und Rezipientenpassiv",
            headers: ["Konstruktion", "Subjektrolle", "Dativrolle", "Beispiel"],
            rows: [
              ["unpersönlich", "kein persönliches Subjekt", "dem Kind", "Dem Kind wird geholfen."],
              ["Rezipient bekommen", "Nutznießender/Betroffener", "optional", "Die Firma bekommt die Kosten erstattet."],
              ["Rezipient erhalten", "Nutznießender/Betroffener", "optional", "Die Firma erhält die Kosten formal erstattet."],
              ["Rezipient kriegen", "Nutznießender/Betroffener", "optional", "Er kriegt das Ticket gestrichen. [umgangssprachlich]"],
              ["Registerwahl", "—", "—", "bekommen neutral, kriegen umgangssprachlich, erhalten formal"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "unpersönliches Passiv", level: "C1",
          prompt: "Welche Fassung verlangt wegen des fehlenden Akkusativobjekts die 3. Person Singular?",
          options: ["Es werden viel über das Projekt diskutiert.", "Es wird über viel das Projekt diskutiert.", "Es wird viel über das Projekt diskutiert.", "Es ist viel über das Projekt diskutieren."],
          correct: 2,
          rule: "Das unpersönliche Passiv mit Platzhalter-es steht in der 3. Person Singular."
        },
        {
          type: "mc", topic: "Vorfeld-es", level: "C1",
          prompt: "Welche Fassung ist korrekt, wenn Heute das Vorfeld besetzt?",
          options: ["Heute es wird nicht gearbeitet.", "Heute wird nicht gearbeitet.", "Heute wird nicht arbeiten.", "Heute werden nicht gearbeitet."],
          correct: 1,
          rule: "Bei besetztem Vorfeld fällt das Platzhalter-es weg."
        },
        {
          type: "mc", topic: "Dativ Singular", level: "C1",
          prompt: "[Dativ Plural] Welche Verbform ist korrekt?",
          options: ["Den Gästen werden geholfen.", "Den Gästen wird geholfen.", "Den Gästen sind geholfen worden.", "Die Gäste wird geholfen."],
          correct: 1,
          rule: "Der Dativ Plural ist kein Subjekt; wird steht in der 3. Person Singular."
        },
        {
          type: "mc", topic: "Rezipientenpassiv", level: "C1",
          prompt: "[Neutraler Empfänger der Erstattung] Welche Konstruktion ist angemessen?",
          options: ["Die Kunden werden die Kosten erstattet.", "Die Kunden bekommen die Kosten erstatten.", "Die Kunden bekommen die Kosten erstattet.", "Die Kunden kriegen die Kosten erstattet müssen."],
          correct: 2,
          rule: "Im neutralen Rezipientenpassiv steht bekommen + Partizip II erstattet."
        },
        {
          type: "mc", topic: "formales Register", level: "C1",
          prompt: "[Formeller Behördenbrief] Welche Rezipientenform ist ebenfalls gültig?",
          options: ["Die Antragsteller erhalten die Gebühr erstattet.", "Die Antragsteller erhalten die Gebühr erstatten.", "Die Antragsteller kriegen die Gebühr formell erstattet.", "Die Antragsteller erhalten die Gebühr erstattet worden."],
          correct: 0,
          rule: "Erhalten + Partizip II ist eine formale, gültige Variante neben bekommen."
        },
        {
          type: "mc", topic: "kriegen Register", level: "C1",
          prompt: "Welche Einordnung von kriegen im Rezipientenpassiv stimmt?",
          options: ["Es ist ausschließlich falsch.", "Es ist nur in der Höflichkeitsform möglich.", "Es ist immer formeller als erhalten.", "Es ist eine umgangssprachliche, aber verständliche Variante."],
          correct: 3,
          rule: "Kriegen ist besonders in Umgangssprache geläufig; erhalten ist die formale Alternative."
        },
        {
          type: "gap", topic: "Dativkongruenz", level: "C1",
          prompt: "[Dativ Plural] Den verletzten Kindern ___ sofort geholfen.",
          answer: "wird",
          rule: "Auch bei pluralischem Dativ bleibt das unpersönliche Passiv im Singular."
        },
        {
          type: "gap", topic: "Vorfeld-es", level: "C1",
          prompt: "[Besetztes Vorfeld] Im Labor ___ nicht telefoniert.",
          answer: "wird",
          rule: "Das finite Passivverb ist wird; ein zusätzliches es ist im besetzten Vorfeld ausgeschlossen."
        },
        {
          type: "gap", topic: "Rezipientenpassiv", level: "C1",
          prompt: "[Neutrales Register, Erstattung] Die Reisenden ___ die Gebühren erstattet.",
          answer: "bekommen",
          rule: "Bekommen bildet das neutrale Rezipientenpassiv."
        },
        {
          type: "words", topic: "unpersönliches Passiv", level: "C1",
          prompt: "Ordne die Wörter. Beginne mit: „Es“.",
          words: ["diskutiert.", "lange", "Es", "über", "wird", "Vorschlag", "den"],
          answer: "Es wird lange über den Vorschlag diskutiert.",
          rule: "Es füllt das Vorfeld; wird steht in der 3. Person Singular."
        },
        {
          type: "words", topic: "Dativpassiv", level: "C1",
          prompt: "Ordne die Wörter. Beginne mit: „Den Gästen“.",
          words: ["geholfen.", "beim", "wird", "Gästen", "Den", "Eintritt"],
          answer: "Den Gästen wird beim Eintritt geholfen.",
          rule: "Das finite Verb wird steht im Singular trotz des pluralischen Dativs Den Gästen."
        },
        {
          type: "words", topic: "Vorfeld ohne es", level: "C1",
          prompt: "Ordne die Wörter. Beginne mit: „Heute“.",
          words: ["wird", "leiser", "gearbeitet.", "im", "Heute", "Besprechungsraum"],
          answer: "Heute wird im Besprechungsraum leiser gearbeitet.",
          rule: "Heute besetzt das Vorfeld, daher steht kein es."
        },
        {
          type: "words", topic: "Rezipientenpassiv", level: "C1",
          prompt: "Ordne die Wörter. Beginne mit: „Die Studierenden“.",
          words: ["erstattet.", "Die", "Studierenden", "Gebühren", "bekommen", "die"],
          answer: "Die Studierenden bekommen die Gebühren erstattet.",
          rule: "Die Empfänger sind das Subjekt; erstattet ist das Partizip II im Rezipientenpassiv."
        }
      ]
    },
    "b2c1-m03-c19": {
      status: "ready",
      subtitle: "Passivfähigkeit, Verbvalenz und mehrdeutige Verben sicher prüfen",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Ein Passiv ist nicht automatisch mit jedem Verb möglich. Typische Restriktionen betreffen Zustands-, Besitz- und Wissensverben wie haben, besitzen, kennen, wissen sowie bekommen und kriegen im Sinn des Erhaltens, außerdem kosten und wiegen in der Gewichtslesart, umfassen und es gibt. Verben für Geschehen wie passieren, geschehen, stattfinden haben kein passivierbares Agens. Echte reflexive Verben mit sich als untrennbarem Bestandteil lassen kein reguläres persönliches Passiv zu: Ich beeile mich ist nicht *Ich werde mich beeilt. Sein-Zustandswechselverben wie einschlafen, sterben und ankommen sind intransitiv und bezeichnen kein typisches Akkusativ-Passiv. Mehrdeutige Verben brauchen Kontext: erhalten als bekommen ist nicht passivierbar, aber erhalten als bewahren erlaubt Das Verfahren wird erhalten; wiegen als Gewicht haben ist nicht passivierbar, wiegen als transitives Abwiegen schon: Der Sack wird gewogen; fahren ohne Akkusativobjekt ist keine normale persönliche Passivform, aber ein transitives Fahrzeug fahren kann im Passiv stehen. Passivfähigkeit folgt aus Valenz, Bedeutung und der konkreten Konstruktion, nicht allein aus der Wortform.",
        merksatz: "Aktivverb + Satzvalenz prüfen: Akkusativobjekt ist oft passivierbar, aber Zustands-, Besitz-, Ereignis-, echte Reflexiv- und Sein-Wechselverben sind eingeschränkt. Bei mehrdeutigen Verben zählt die Lesart.",
        probe: "Bilde keinen mechanischen Passivsatz nur anhand der Verbform. Bestimme Bedeutung, Ergänzungen und mögliche Agenshandlung. Ersetze im Zweifelsfall den Kontext: etwas wiegen = messen oder ein Gewicht haben; etwas erhalten = bewahren oder empfangen; jemanden fahren = transportieren oder sich selbst bewegen.",
        signalWords: ["Zustandsverb", "Besitzverb", "Ereignisverb", "echtes Reflexiv", "sein-Zustandswechsel", "transitive Lesart", "Valenz"],
        typicalTrap: "Erhalten und wiegen sind nicht generell nicht passivierbar. Er erhält den Brief ist eine Empfangslesart; Der Bestand wird erhalten ist Passiv der Bewahrungslesart. Der Sack wiegt zehn Kilo ist Zustand, Der Sack wird genau gewogen ist Vorgang des Abwiegens.",
        examples: [
          { ok: "Der Text wird von der Redaktion bearbeitet.", bad: "Das Haus wird von der Familie besessen.", why: "Besitzen ist ein Zustands-/Besitzverb und bildet kein reguläres Vorgangspassiv." },
          { ok: "Der Unfall passierte am Morgen.", bad: "Der Unfall wurde am Morgen passiert.", why: "Passieren als geschehen ist kein passivierbares Handlungsverb." },
          { ok: "Die Kandidatin beeilte sich.", bad: "Die Kandidatin wurde sich beeilt.", why: "Beeilen ist echt reflexiv; das obligatorische sich lässt kein solches Passiv zu." },
          { ok: "Der Bestand wird langfristig erhalten.", bad: "Der Brief wird vom Empfänger erhalten.", why: "In der Bewahrungslesart ist erhalten transitiv und passivierbar; als empfangen erhält man den Brief, aber kein Agenspassiv." },
          { ok: "Der Sack wird auf der Waage gewogen.", bad: "Zehn Kilo wird vom Sack gewogen.", why: "Auf der Waage gewogen ist das transitive Abwiegen; zehn Kilo wiegen war die nicht passivierbare Gewichtslesart." }
        ],
        tables: [
          {
            title: "Typische nicht passivierbare Gruppen",
            headers: ["Gruppe", "Beispiele", "Grund", "Korrekte Alternative"],
            rows: [
              ["Zustand/Besitz", "haben, besitzen, kennen, wissen", "kein Vorgangsagens", "Die Firma hat das Gebäude."],
              ["Erhalten/Bekommen", "einen Brief bekommen/erhalten", "Empfang, kein Handlungsobjekt", "Sie bekam den Brief."],
              ["Masse/Zustand", "wiegen zehn Kilo, kosten", "Zustandseigenschaft", "Der Sack wiegt zehn Kilo."],
              ["Geschehen", "passieren, geschehen, stattfinden", "Ereignis ohne normaler Agens", "Das Treffen findet morgen statt."],
              ["echtes Reflexiv / sein-Wechsel", "sich beeilen, einschlafen, sterben", "Valenz oder Zustandswechsel", "Die Person schlief ein."]
            ]
          },
          {
            title: "Mehrdeutige Verben: Lesart entscheidet",
            headers: ["Verb", "nicht/kaum passivierbare Lesart", "passivierbare Lesart", "Beispiel Passiv"],
            rows: [
              ["erhalten", "einen Brief empfangen", "Bestand bewahren", "Der Bestand wird erhalten."],
              ["wiegen", "zehn Kilo wiegen", "etwas abwiegen", "Der Sack wird gewogen."],
              ["fahren", "selbst/intransitiv reisen", "jemanden/etwas transportieren", "Die Kinder werden gefahren."],
              ["bekommen", "etwas empfangen", "als bekommen-Passiv anders analysieren", "Sie bekommt Kosten erstattet. [Rezipient]"],
              ["kriegen", "etwas empfangen, umgangssprachlich", "Rezipientenpassiv", "Er kriegt das Geld überwiesen. [umgangssprachlich]"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Besitzverb", level: "C1",
          prompt: "Welche Begründung gegen Das Gebäude wird von der Firma besessen stimmt?",
          options: ["Besitzen braucht immer werden statt sein.", "Besitzen hat kein passivierbares Vorgangsagens.", "Besitzen bildet nur ein Zustandspassiv.", "Besitzen verlangt im Passiv immer durch."],
          correct: 1,
          rule: "Besitzen bezeichnet einen Zustand bzw. Besitz und bildet kein reguläres Vorgangspassiv."
        },
        {
          type: "mc", topic: "Ereignisverb", level: "C1",
          prompt: "Welche Fassung bleibt grammatisch und bedeutungsgerecht?",
          options: ["Der Termin wurde morgen stattgefunden.", "Es wird vom Termin stattgefunden.", "Der Termin wird morgen stattfinden.", "Der Termin ist morgen stattgefunden worden."],
          correct: 2,
          rule: "Stattfinden nennt ein Ereignis; es ist nicht als Vorgangspassiv passivierbar."
        },
        {
          type: "mc", topic: "mehrdeutiges erhalten", level: "C1",
          prompt: "[Lesart: bewahren, nicht empfangen] Welche Passivform ist möglich?",
          options: ["Die Nachricht wird vom Amt erhalten.", "Der Brief wird von Mira erhalten.", "Der Bestand wird langfristig erhalten.", "Das Geschenk wird als Paket erhalten."],
          correct: 2,
          rule: "Erhalten ist in der Bewahrungslesart transitiv und passivierbar, in der Empfangslesart nicht."
        },
        {
          type: "mc", topic: "mehrdeutiges wiegen", level: "C1",
          prompt: "[Intransitive Gewichtslesart] Welche Form ist korrekt?",
          options: ["Der Koffer wird acht Kilo gewogen.", "Der Koffer wiegt acht Kilo.", "Acht Kilo wird vom Koffer gewogen.", "Der Koffer ist acht Kilo gewogen worden."],
          correct: 1,
          rule: "Wiegen im Sinn eines Eigengewichts ist ein Zustand und bleibt aktiv."
        },
        {
          type: "mc", topic: "echtes Reflexiv", level: "C1",
          prompt: "Welcher Satz lässt sich mit dem echten Reflexivverb nicht als Vorgangspassiv bilden?",
          options: ["Die Teilnehmer beeilten sich.", "Die Teilnehmer planten den Ablauf.", "Die Teilnehmer begrüßten die Gäste.", "Die Teilnehmer reparierten das Gerät."],
          correct: 0,
          rule: "Sich beeilen ist echt reflexiv; daraus entsteht kein Vorgangspassiv *wurden sich beeilt."
        },
        {
          type: "mc", topic: "transitives fahren", level: "C1",
          prompt: "[Transportierte Person als Objekt] Welche Passivform ist möglich?",
          options: ["Der Chauffeur wird in die Stadt gefahren.", "Die Kinder werden in die Stadt fuhren.", "Die Kinder sind in die Stadt gefahren werden.", "Die Kinder werden vom Chauffeur in die Stadt gefahren."],
          correct: 3,
          rule: "Fahren ist in der transitiven Transportlesart passivierbar; Die Kinder sind das alte Akkusativobjekt."
        },
        {
          type: "gap", topic: "Geschehen", level: "C1",
          prompt: "[Ereignisverb, Präsens] Die Konferenz ___ morgen im Hauptgebäude statt.",
          answer: "findet",
          rule: "Stattfinden bezeichnet ein Ereignis und bildet kein reguläres Vorgangspassiv."
        },
        {
          type: "gap", topic: "Bewahrungslesart", level: "C1",
          prompt: "[Erhalten = bewahren, Vorgangspassiv Präsens] Die historische Fassade ___ langfristig erhalten.",
          answer: "wird",
          rule: "In der transitive Bewahrungslesart ist wird + erhalten möglich."
        },
        {
          type: "gap", topic: "Reflexivverb", level: "C1",
          prompt: "[Echtes Reflexivverb, Präsens] Die Kollegin beeilt ___ vor jeder Abfahrt.",
          answer: "sich",
          rule: "Bei beeilen ist sich obligatorischer reflexiver Bestandteil; das Verb bleibt aktiv."
        },
        {
          type: "words", topic: "Ereignisverb", level: "C1",
          prompt: "Ordne die Wörter. Beginne mit: „Das Treffen“.",
          words: ["statt.", "morgen", "findet", "Hauptgebäude", "im", "Das", "Treffen"],
          answer: "Das Treffen findet morgen im Hauptgebäude statt.",
          rule: "Stattfinden wird als Ereignisverb aktiv verwendet."
        },
        {
          type: "words", topic: "transitives wiegen", level: "C1",
          prompt: "Ordne die Wörter. Beginne mit: „Der Sack“. Gemeint ist Abwiegen, nicht sein Eigengewicht.",
          words: ["gewogen.", "wird", "genau", "Waage", "der", "auf", "Der", "Sack"],
          answer: "Der Sack wird auf der Waage genau gewogen.",
          rule: "Hier ist wiegen transitiv: Jemand wiegt den Sack; das Passiv ist möglich."
        },
        {
          type: "words", topic: "Erhaltungslesart", level: "C1",
          prompt: "Ordne die Wörter. Beginne mit: „Der Park“. Gemeint ist Bewahren.",
          words: ["erhalten.", "Generation", "wird", "für", "Der", "die", "nächste", "Park"],
          answer: "Der Park wird für die nächste Generation erhalten.",
          rule: "In der Bedeutung bewahren bildet erhalten ein reguläres Vorgangspassiv."
        },
        {
          type: "words", topic: "transitives fahren", level: "C1",
          prompt: "Ordne die Wörter. Beginne mit: „Die Kinder“.",
          words: ["gefahren.", "Fahrdienst", "in", "Die", "Kinder", "werden", "vom", "die", "Schule"],
          answer: "Die Kinder werden vom Fahrdienst in die Schule gefahren.",
          rule: "In der Transportlesart ist fahren transitiv passivierbar; der Fahrdienst ist der Agens."
        }
      ]
    }
  },
  partnerseiten: {
    "b2c1-m03": {
      number: 3,
      title: "Passiv – Wechselspiele",
      prompt: "Spielt zu zweit ein Wechselspiel zu einem realistischen Prozess: Eine Person beschreibt Ereignisse zunächst im Passiv und baut schrittweise Informationen zu Zeit, Agens, Instrument und Modalität ein; die andere formuliert passende Aktiv- oder Passiversatzformen und gibt zurück, welche Perspektive dadurch entsteht. Nach vier Durchgängen werden die Rollen gewechselt. Allein sprecht ihr dieselben Sätze laut, nehmt nach fünf Sekunden eine Perspektivwechsel-Aufnahme und vergleicht schließlich die Formulierungen schriftlich. Geeignet sind etwa eine Beschwerdebearbeitung, eine Reparatur, eine Veranstaltungsplanung oder eine Anmeldeprüfung.",
      prompts: [
        "Perspektive wechseln: Beschreibe einen Prozess zuerst als Vorgangspassiv und markiere dann, ob der Agens, ein Verfahren mit durch oder ein Werkzeug mit mit ergänzt werden soll.",
        "Aspekt klären: Formuliere zwei Sätze zum selben Gegenstand, einmal als laufenden Prozess mit werden + Partizip II und einmal als Ergebnis mit sein + Partizip II.",
        "Modalität vereinbaren: Paraphrasiere [Möglichkeit] mit sich lassen oder sein + zu + kaum und [Notwendigkeit/Pflicht] mit sein + zu + bis Freitag; halte haben + zu als aktive Pflicht bereit.",
        "Rollen wechseln: Gib einen Vorgang im unpersönlichen Passiv wieder, ersetze danach den Vorfeld-Platzhalter es durch eine Zeit- oder Ortsangabe und bilde zum Abschluss eine Rezipientenform."
      ],
      redemittel: [
        "Der Antrag wird zunächst von der zuständigen Stelle geprüft.",
        "Durch ein transparentes Verfahren wird die Auswahl nachvollziehbar gemacht.",
        "Die Unterschrift muss mit einem zugelassenen Gerät erfasst werden.",
        "Die Anlage ist bereits repariert; sie ist gestern repariert worden.",
        "Es wird im Team ausführlich über die Ergebnisse diskutiert.",
        "Heute wird nicht weiter an der Analyse gearbeitet.",
        "Das Problem lässt sich problemlos lösen, aber bis Freitag muss es gelöst werden.",
        "Der Bericht ist kaum ohne Kontext zu verstehen.",
        "Die Unterlagen sind unbedingt bis Montag zu prüfen.",
        "Die Leitung hat die Unterlagen selbst zu prüfen; die Mitarbeitenden bekommen sie anschließend zugeschickt."
      ]
    }
  }
});

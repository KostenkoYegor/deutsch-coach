(window.B2C1_PACKS = window.B2C1_PACKS || []).push({
  id: "p11",
  chapters: {
    "b2c1-m06-c36": {
      status: "ready",
      subtitle: "Bildung der Vergangenheitszeiten",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Das Präteritum bildet die Vergangenheit mit einer finiten Präteritumform, etwa sie prüfte, sie ging oder er wusste. Gemischte Verben verbinden Vokalwechsel mit -t-Formen: brachte, dachte, kannte, nannte, wusste. Das Perfekt kombiniert haben oder sein im Präsens mit dem Partizip II: sie hat geprüft, sie ist geblieben. Sein steht bei Bewegung und Zustandswechsel sowie bei bleiben, passieren, gelingen und geschehen; transitive Vorgänge bilden das Perfekt meist mit haben. Trennbare Verben setzen ge- zwischen Vorsilbe und Stamm: aufgestanden; untrennbare Verben wie verstanden und Verben auf -ieren wie repariert erhalten kein ge-. Das Plusquamperfekt mit hatte oder war + Partizip II markiert Vorvergangenheit.",
        merksatz: "Präteritum ist eine Verbform; Perfekt und Plusquamperfekt bestehen aus Hilfsverb und Partizip II.",
        probe: "Bestimme zuerst den Zeitbezug. Suche dann die finite Form: einfaches Präteritum, hat/ist im Präsens oder hatte/war im Präteritum. Prüfe beim Partizip II Stamm, Vokalwechsel, Trennbarkeit und die Wahl von haben oder sein. Bei einem Verb auf -ieren und bei nicht trennbaren Verben fehlt ge-; bei einem trennbaren Verb steht ge- nach der abgetrennten Vorsilbe.",
        signalWords: ["Präteritum: -te, Vokalwechsel oder gemischte Form", "Perfekt: hat/ist + Partizip II", "Plusquamperfekt: hatte/war + Partizip II", "aufgestanden, verstanden, repariert", "bleiben/passieren/gelingen/geschehen mit sein"],
        typicalTrap: "Zur Wahl von haben oder sein gehört die Bedeutung des Gebrauchs. Ohne Objekt kann fahren eine Bewegung bezeichnen: Ich bin nach Köln gefahren. Mit Objekt ist es ein transitiver Vorgang: Ich habe das Auto in die Garage gefahren. Bei sitzen, stehen, liegen und schwimmen ist die regionale oder semantische Variante nur bei ausreichender Kontextmarkierung eindeutig; daher nicht pauschal eine Form verbieten.",
        examples: [
          { ok: "Der Trainer brachte gestern alle Protokolle.", bad: "Der Trainer bringte gestern alle Protokolle.", why: "Bringen ist gemischt: Das Präteritum lautet brachte." },
          { ok: "Das Team hat die Daten bereits vollständig erfasst.", bad: "Das Team hatte die Daten bereits vollständig erfasst.", why: "Für ein gegenwartsbezogenes Ergebnis wird im Kontext das Perfekt gebraucht." },
          { ok: "Wir hatten den Bericht vor der Sitzung geprüft.", bad: "Wir hatten den Bericht vor der Sitzung prüfte.", why: "Das Plusquamperfekt verlangt Partizip II, also geprüft." },
          { ok: "Die Vertreterin ist nach Berlin gereist.", bad: "Die Vertreterin hat nach Berlin gereist.", why: "Bei der Bewegung in eine Richtung wird sein als Hilfsverb verwendet." },
          { ok: "Nach der Pause hatten wir sofort weitergearbeitet.", bad: "Nach der Pause haben wir sofort weitergearbeitet.", why: "Vor einer weiteren vergangenen Handlung markiert hatten plus Partizip die Vorvergangenheit." }
        ],
        tables: [
          {
            title: "Formenschema der Vergangenheit",
            headers: ["Zeit", "Finite Form", "Weitere Form", "Beispiel"],
            rows: [
              ["Präteritum", "Präteritum des Vollverbs", "keine", "Sie prüfte den Beleg."],
              ["Perfekt", "haben/sein im Präsens", "Partizip II", "Sie hat den Beleg geprüft."],
              ["Plusquamperfekt", "haben/sein im Präteritum", "Partizip II", "Sie hatte den Beleg geprüft."]
            ]
          },
          {
            title: "Hilfsverb und Partizip",
            headers: ["Verbtyp", "Hilfsverb", "Beispiel", "Partizipprüfung"],
            rows: [
              ["transitiver Vorgang", "haben", "hat erklärt", "ge- + Stamm + -t"],
              ["Bewegung", "sein", "ist gereist", "Bewegungsbedeutung"],
              ["Zustandswechsel", "sein", "ist gewachsen", "neuer Zustand"],
              ["trennbares Verb", "haben/sein", "hat angerufen", "Vorsilbe vor ge-"],
              ["nicht trennbares Verb", "haben", "hat verstanden", "kein ge- im Partizip"],
              ["Verb auf -ieren", "haben", "hat repariert", "kein ge- bei -ieren"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Präteritum", level: "B2",
          prompt: "[Vergangenheitsform] Welche Fassung enthält ein korrektes Präteritum?",
          options: ["Die Kommission prüfte den Ablauf sehr genau.", "Die Kommission geprüft den Ablauf sehr genau.", "Die Kommission hat prüfte den Ablauf sehr genau.", "Die Kommission prüftete den Ablauf sehr genau."],
          correct: 0,
          rule: "Prüfte ist die regelmäßige finite Präteritumform von prüfen."
        },
        {
          type: "mc", topic: "Plusquamperfekt", level: "B2",
          prompt: "[Vorvergangenheit] Welche Form drückt den früheren Vorgang aus?",
          options: ["Wir haben die Daten schon gesichert.", "Wir sicherten die Daten morgen vollständig.", "Wir waren die Daten schon sichern.", "Wir hatten die Daten schon gesichert."],
          correct: 3,
          rule: "Hatten gesichert ist formal ein Plusquamperfekt; vor dem letzten Ereignis liegt die Sicherung."
        },
        {
          type: "mc", topic: "Perfekt mit sein", level: "B2",
          prompt: "[Bewegung] Welches Hilfsverb bildet das Perfekt von wandern?",
          options: ["Wir sind gestern durch den Wald gewandert.", "Wir haben gestern durch den Wald gewandert.", "Wir waren gestern durch den Wald wandern.", "Wir ist gestern durch den Wald gewandert."],
          correct: 0,
          rule: "Bei der fortschreitenden Bewegung wird sein mit gewandert verbunden."
        },
        {
          type: "mc", topic: "Gemischtes Präteritum", level: "B2",
          prompt: "[Präteritum von nennen] Welche Form ist korrekt gebildet?",
          options: ["Der Sprecher nennt gestern den Termin.", "Der Sprecher nennte gestern den Termin.", "Der Sprecher nannte gestern den Termin.", "Der Sprecher genannt gestern den Termin."],
          correct: 2,
          rule: "Nennen gehört zu den gemischten Verben: Das Präteritum lautet nannte."
        },
        {
          type: "mc", topic: "Unregelmäßiges Partizip", level: "B2",
          prompt: "[Vokalwechsel] Welche Form vervollständigt: Sie hat die Lösung ___?",
          options: ["finden", "gefunden", "gefandet", "findet"],
          correct: 1,
          rule: "Das Partizip II des unregelmäßigen Verbs finden lautet gefunden."
        },
        {
          type: "mc", topic: "Hilfsverb haben", level: "B2",
          prompt: "[Transitives Verb] Welche Aussage ist grammatisch korrekt?",
          options: ["Der Ausschuss ist den Vorschlag überprüft.", "Der Ausschuss hatte den Vorschlag überprüf.", "Der Ausschuss war den Vorschlag überprüfen.", "Der Ausschuss hat den Vorschlag überprüft."],
          correct: 3,
          rule: "Das transitive überprüfen bildet das Perfekt mit haben und überprüft."
        },
        {
          type: "gap", topic: "Präteritum unregelmäßig", level: "B2",
          prompt: "[Präteritum von gehen; Subjekt sie] Sie ___ sofort zum nächsten Besprechungsraum.",
          answer: "ging",
          rule: "Die finite Präteritumform von gehen lautet in der dritten Person ging."
        },
        {
          type: "gap", topic: "Hilfsverb sein", level: "B2",
          prompt: "[Perfekt; Zustandswechsel] Die Temperatur ___ plötzlich gesunken.",
          answer: "ist",
          rule: "Der Zustandswechsel sinken bildet das Perfekt mit sein."
        },
        {
          type: "gap", topic: "Plusquamperfekt haben", level: "B2",
          prompt: "[Plusquamperfekt; Vorvergangenheit] Vor dem Anruf ___ wir die Unterlagen geöffnet.",
          answer: "hatten",
          rule: "Hatten + geöffnet bildet das Plusquamperfekt von öffnen."
        },
        {
          type: "words", topic: "Perfekt", level: "B2",
          prompt: "Ordne die Wörter. Beginne mit: „Am Morgen“.",
          words: ["verglichen.", "Am", "sorgfältig", "Ergebnisse", "hat", "Morgen", "die", "Lea"],
          answer: "Am Morgen hat Lea die Ergebnisse sorgfältig verglichen.",
          rule: "Im Perfekt steht das finite hat im Hauptsatz, verglichen am Satzende."
        },
        {
          type: "words", topic: "Plusquamperfekt", level: "B2",
          prompt: "Ordne die Wörter. Beginne mit: „Vor der Antwort“.",
          words: ["hatten", "Vor", "wir", "der", "Hinweise", "Antwort", "geprüft.", "alle"],
          answer: "Vor der Antwort hatten wir alle Hinweise geprüft.",
          rule: "Vor einer vergangenen Antwort markieren hatten und geprüft die Vorvergangenheit."
        },
        {
          type: "words", topic: "Perfekt mit sein", level: "B2",
          prompt: "Ordne die Wörter. Beginne mit: „Nach der Pause“.",
          words: ["schnell", "Pause", "ist", "der", "Nach", "weitergegangen.", "Besucher", "der"],
          answer: "Nach der Pause ist der Besucher schnell weitergegangen.",
          rule: "Weitergehen ist ein Bewegungsverb und bildet das Perfekt mit ist."
        },
        {
          type: "words", topic: "Präteritum und Partizip", level: "B2",
          prompt: "Ordne die Wörter. Beginne mit: „Am Freitag“.",
          words: ["beendete", "das", "Am", "Team", "Freitag", "Projekt.", "das"],
          answer: "Am Freitag beendete das Team das Projekt.",
          rule: "Beendete steht als finite Präteritumform im zweiten Satzfeld."
        }
      ]
    },
    "b2c1-m06-c37": {
      status: "ready",
      subtitle: "Besondere Perfektformen: Modalverben und sehen, hören, lassen",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Folgt einem Modalverb ein lexikalischer Infinitiv, ersetzt im Perfekt und Plusquamperfekt der Ersatzinfinitiv das Partizip II: Ich habe das Problem lösen müssen. Auch bei sehen, hören und lassen erscheint die Kette haben + Vollverbinfinitiv + sehen/hören/lassen: Sie hat ihn kommen sehen. Mit Ersatzinfinitiv wird immer haben gebraucht, auch bei Bewegung: Er hat nach Berlin fahren müssen. Bei Modalverben ohne zweiten Infinitiv steht das normale Partizip II: Ich habe das nicht gekonnt; sie haben es gewollt; wir haben es gemusst. Steht die Konstruktion im Nebensatz, steht das finite hat vor der doppelten Infinitivkette: weil er es hat machen müssen.",
        merksatz: "Infinitiv vor Modalverb, sehen, hören oder lassen: Im Perfekt steht der Ersatzinfinitiv am Satzende.",
        probe: "Prüfe, ob neben dem Modalverb, sehen, hören oder lassen noch ein zweiter Infinitiv vorkommt. Ist das der Fall, setze haben ins Perfekt oder hatte ins Plusquamperfekt und verwende beide Vollverben in Infinitivform. Bestimme danach die Reihenfolge: lexicalischer Infinitiv vor Modalverb beziehungsweise Wahrnehmungsverb.",
        signalWords: ["immer haben beim Ersatzinfinitiv", "haben + Infinitiv + Modalinfinitiv", "sehen/hören/lassen + Infinitiv", "gekonnt/gewollt/gemusst/gedurft alleinstehend", "Nebensatz: hat vor der Infinitivkette"],
        typicalTrap: "Das Partizip II gilt bei einem alleinstehenden Modalverb: Er hat es gemusst, aber Er hat es wissen müssen. Seltener sind Varianten mit Partizip wie kommen gesehen; in der hier geübten Standardstruktur steht der Ersatzinfinitiv. Präteritum wie er konnte ist normal und darf ohne Perfekt-Markierung nicht als Fehler gelten. Bei lassen + Zustandsverb wie liegen lassen wird bewusst keine Doppeldeutigkeit konstruiert.",
        examples: [
          { ok: "Wir haben den Termin verschieben müssen.", bad: "Wir haben den Termin verschieben gemusst.", why: "Bei einem Vollverb im Infinitiv steht der Ersatzinfinitiv müssen." },
          { ok: "Sie hat das Fahrzeug kommen sehen.", bad: "Sie ist das Fahrzeug kommen sehen.", why: "Beim Ersatzinfinitiv steht das Hilfsverb haben, nie sein." },
          { ok: "Der Chef hatte den Bericht prüfen lassen.", bad: "Der Chef hatte den Bericht prüfen gelassen.", why: "Nach dem Infinitiv prüfen steht lassen in der Infinitivform." },
          { ok: "Das hatte ich wirklich nicht gekonnt.", bad: "Das hatte ich wirklich nicht können.", why: "Ohne zweiten Infinitiv bleibt beim Modalverb das Partizip II gekonnt möglich." },
          { ok: "Obwohl er warten musste, blieb er ruhig.", bad: "Obwohl er warten gemusst hat, blieb er ruhig.", why: "Das finite musste bildet hier einfach das Präteritum des Modalverbs." }
        ],
        tables: [
          {
            title: "Ersatzinfinitiv erkennen",
            headers: ["Konstruktion", "Perfekt", "Kernprüfung", "Endgruppe"],
            rows: [
              ["Modalverb + Vollverb", "haben + Inf. + Modalinf.", "zweiter Infinitiv vorhanden", "erreichen können"],
              ["sehen + Vollverb", "haben + Inf. + sehen", "Wahrnehmung eines Vorgangs", "kommen sehen"],
              ["hören + Vollverb", "haben + Inf. + hören", "Wahrnehmung eines Vorgangs", "sprechen hören"],
              ["lassen + Vollverb", "haben + Inf. + lassen", "veranlassen oder zulassen", "prüfen lassen"],
              ["Modalverb allein", "haben + Partizip II", "kein zweiter Infinitiv", "nicht gekonnt"]
            ]
          },
          {
            title: "Wortstellung im Nebensatz",
            headers: ["Form", "Nebensatzstellung", "Infinitivreihenfolge", "Beispiel"],
            rows: [
              ["Modalperfekt", "hat ...", "Vollverb vor Modalverb", "weil sie es hat lösen müssen"],
              ["Modal-Plusquamperfekt", "hatte ...", "Vollverb vor Modalverb", "bevor sie es hatte prüfen wollen"],
              ["sehen-Perfekt", "hat ...", "Vollverb vor sehen", "dass er ihn hat kommen sehen"],
              ["lassen-Perfekt", "hat ...", "Vollverb vor lassen", "obwohl wir es haben prüfen lassen"],
              ["Hauptsatz", "hat im zweiten Feld", "Kette am Ende", "Sie hat ihn kommen hören."]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Modalverb im Perfekt", level: "C1",
          prompt: "[Ersatzinfinitiv] Welche Fassung verwendet die notwendige Infinitivkette?",
          options: ["Wir haben die Frist einhalten gemusst.", "Wir haben die Frist einhalten müssen.", "Wir haben die Frist eingehalten müssen gehabt.", "Wir mussten die Frist haben einhalten."],
          correct: 1,
          rule: "Mit dem Infinitiv einhalten folgt der Ersatzinfinitiv müssen."
        },
        {
          type: "mc", topic: "lassen", level: "C1",
          prompt: "[Veranlassung] Welche Perfektform ist korrekt?",
          options: ["Die Leitung hat den Vertrag prüfen gelassen.", "Die Leitung hat den Vertrag geprüft lassen.", "Die Leitung hat den Vertrag prüfen lassen.", "Die Leitung hat den Vertrag prüfen gelassen gehabt."],
          correct: 2,
          rule: "Nach prüfen steht lassen im Ersatzinfinitiv: prüfen lassen."
        },
        {
          type: "mc", topic: "sehen mit Infinitiv", level: "C1",
          prompt: "[Wahrnehmung] Welche Variante bildet das Perfekt richtig?",
          options: ["Ich habe den Gast angekommen sehen.", "Ich habe den Gast ankommen sehen.", "Ich habe den Gast ankommen gesehen.", "Ich habe den Gast gesehen ankommen."],
          correct: 1,
          rule: "Sehen und das vorangestellte Vollverb stehen als Infinitive: ankommen sehen."
        },
        {
          type: "mc", topic: "Modalverb ohne zweiten Infinitiv", level: "C1",
          prompt: "[Kein Vollverbinfinitiv] Welche Form ist hier möglich?",
          options: ["Diese Aufgabe hat niemand gemacht können.", "Diese Aufgabe hat niemand können.", "Diese Aufgabe hat niemand gekönnen.", "Diese Aufgabe hat niemand gekonnt."],
          correct: 3,
          rule: "Ohne weiteren Infinitiv steht das Partizip II gekonnt."
        },
        {
          type: "mc", topic: "Nebensatzstellung", level: "C1",
          prompt: "[Infinitivkette im weil-Satz] Welche Wortstellung ist korrekt?",
          options: ["weil sie den Fehler gemeldet hat müssen", "weil sie hat den Fehler melden müssen", "weil sie den Fehler hat melden müssen", "weil sie den Fehler melden gemusst hat"],
          correct: 2,
          rule: "Im Nebensatz steht hat vor der Endkette aus melden müssen."
        },
        {
          type: "mc", topic: "Hilfsverb beim Ersatzinfinitiv", level: "C1",
          prompt: "[Perfekt; Bewegung und Ersatzinfinitiv] Welche Form ist korrekt?",
          options: ["Sie hat nach Leipzig fahren müssen.", "Sie ist nach Leipzig fahren müssen.", "Sie hat nach Leipzig gefahren müssen.", "Sie ist nach Leipzig fahren gemusst."],
          correct: 0,
          rule: "Mit Ersatzinfinitiv steht immer haben, auch beim Bewegungsverb fahren."
        },
        {
          type: "gap", topic: "müssen als Ersatzinfinitiv", level: "C1",
          prompt: "[Perfekt mit Ersatzinfinitiv; Vollverb antworten] Wir haben sofort ___ müssen.",
          answer: "antworten",
          rule: "Der Vollverbinfinitiv antworten steht direkt vor dem Ersatzinfinitiv müssen."
        },
        {
          type: "gap", topic: "hören", level: "C1",
          prompt: "[Perfekt mit Wahrnehmungsinfinitiv] Ich habe sie deutlich lachen ___.",
          answer: "hören",
          rule: "In der Infinitivkette stehen lachen hören am Ende."
        },
        {
          type: "gap", topic: "Modalverb allein", level: "C1",
          prompt: "[Perfekt; Partizip II von wollen; kein Vollverbinfinitiv] Er hat den Termin tatsächlich ___.",
          answer: "gewollt",
          rule: "Ohne weiteren Infinitiv bildet wollen das Partizip II gewollt."
        },
        {
          type: "words", topic: "können im Perfekt", level: "C1",
          prompt: "Ordne die Wörter. Beginne mit: „Vor der Prüfung“.",
          words: ["lösen", "haben", "wir", "Vor", "Prüfung", "die", "Aufgabe", "können.", "der"],
          answer: "Vor der Prüfung haben wir die Aufgabe lösen können.",
          rule: "Haben bildet mit lösen können das Perfekt des Modalverbs."
        },
        {
          type: "words", topic: "lassen im Plusquamperfekt", level: "C1",
          prompt: "Ordne die Wörter. Beginne mit: „Vor dem Wechsel“.",
          words: ["prüfen", "hatte", "die", "Betriebsleitung", "Vor", "Wechsel", "Anlage", "lassen.", "dem", "die"],
          answer: "Vor dem Wechsel hatte die Betriebsleitung die Anlage prüfen lassen.",
          rule: "Hatte plus prüfen lassen markiert die Vorvergangenheit der Veranlassung."
        },
        {
          type: "words", topic: "sehen im Perfekt", level: "C1",
          prompt: "Ordne die Wörter. Beginne mit: „Am Eingang“.",
          words: ["ankommen", "sehen.", "haben", "wir", "Fahrzeug", "Am", "das", "Eingang"],
          answer: "Am Eingang haben wir das Fahrzeug ankommen sehen.",
          rule: "Das Vollverb ankommen steht unmittelbar vor sehen."
        },
        {
          type: "words", topic: "Modalverb im Nebensatz", level: "C1",
          prompt: "Ordne die Wörter. Beginne mit: „Wir gingen heim“. Achte auf den Nebensatz.",
          words: ["müssen.", "weil", "er", "heim,", "hat", "Wir", "gingen", "länger", "bleiben"],
          answer: "Wir gingen heim, weil er länger bleiben hat müssen.",
          rule: "Im Nebensatz steht hat vor der Infinitivkette bleiben müssen."
        }
      ]
    },
    "b2c1-m06-c38": {
      status: "ready",
      subtitle: "Gebrauch von Zeiten der Vergangenheit",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Präteritum, Perfekt und Plusquamperfekt unterscheiden nicht nur Formen, sondern auch Perspektiven. In einer schriftlichen Erzählung bildet das Präteritum die abgeschlossene Haupthandlung; das Plusquamperfekt zeigt, was davor lag. Im mündlichen Bericht nennt das Perfekt abgeschlossene Handlungen mit gegenwartsnahem Ergebnis. In gesprochenem Deutsch werden auch sein, haben, werden, Modalverben und es gibt häufig im Präteritum verwendet: war, hatte, wurde, musste, gab. Bei nachdem wird Vorzeitigkeit klar mit Plusquamperfekt vor Präteritum oder mit Perfekt vor Präsens markiert. Bei bevor und als sind Präteritum und Perfekt je nach Register und Perspektive ebenfalls üblich; nur nachdem verlangt für eine neutrale klare Vorzeitigkeit die frühere Zeitform.",
        merksatz: "Präteritum erzählt die Vergangenheit; Plusquamperfekt ordnet Vorvergangenes; Perfekt verbindet Vergangenheit und Gegenwart.",
        probe: "Bestimme zuerst den Bezugszeitpunkt: Gegenwart, vergangene Erzählung oder ein vergangener Zeitpunkt vor einem zweiten. Prüfe dann das Register: mündlicher Bericht oder schriftliche Erzählung. Bei temporalen Nebensätzen ist zusätzlich zu fragen, ob die Nebensatzhandlung vor der Haupthandlung liegt.",
        signalWords: ["schriftliche Erzählung: Präteritum", "mündlicher Abschlussbericht: Perfekt", "Ergebnis bis jetzt", "vorher/davor: Plusquamperfekt", "nachdem + Vorzeitigkeit"],
        typicalTrap: "Nach nachdem fordert die typische neutrale Zuordnung eine vorzeitige Form. Bei bevor und einem bloßen als ist jedoch weder Präteritum noch Perfekt allein deshalb falsch; Register, Ergebnisbezug und genaue Zeitachse entscheiden. Auch im gesprochenen Deutsch kann das Präteritum bei war, hatte, wurde, wollte und es gab stilistisch natürlich sein.",
        examples: [
          { ok: "Der Autor überarbeitete den Text am nächsten Morgen.", bad: "Der Autor überarbeitet den Text am nächsten Morgen.", why: "Die abgeschlossene schriftliche Erzählung verlangt hier das Präteritum." },
          { ok: "Ich habe den Vertrag heute sorgfältig geprüft.", bad: "Ich hatte den Vertrag heute sorgfältig geprüft.", why: "Heute verbindet die abgeschlossene Prüfung mit dem gegenwärtigen Bericht." },
          { ok: "Nachdem alle eingetroffen waren, begann der Vortrag.", bad: "Nachdem alle eintreffen, begann der Vortrag.", why: "Das Plusquamperfekt markiert das Eintreffen vor dem vergangenen Beginn." },
          { ok: "Als der Strom ausfiel, reagierte das Team sofort.", bad: "Nachdem der Strom ausfiel, reagierte das Team sofort.", why: "Als stellt die beiden Vorgänge in den gleichen vergangenen Rahmen." },
          { ok: "Sie hatte bereits angerufen, bevor die Nachricht erschien.", bad: "Sie hat bereits angerufen, bevor die Nachricht erschien.", why: "Der Anruf liegt vor einem vergangenen Vergleichspunkt und steht im Plusquamperfekt." }
        ],
        tables: [
          {
            title: "Perspektive der Vergangenheit",
            headers: ["Zeitform", "Typische Perspektive", "Typischer Kontext", "Beispiel"],
            rows: [
              ["Präteritum", "vergangene Haupthandlung", "Erzählung, Bericht in Texten", "Er öffnete die Akte."],
              ["Perfekt", "abgeschlossen mit Gegenwartsbezug", "mündlicher Bericht, Ergebnis", "Ich habe die Akte geöffnet."],
              ["Plusquamperfekt", "vor anderem Vergangenem", "Vorgeschichte im Rückblick", "Er hatte die Akte geöffnet."],
              ["Präsens", "unmittelbare Gegenwart", "direktes Erzählen oder Gespräch", "Jetzt öffnet er die Akte."]
            ]
          },
          {
            title: "Zeitfolgen mit Konjunktionen",
            headers: ["Konjunktion", "Verhältnis", "Nebensatz", "Hauptsatz"],
            rows: [
              ["nachdem", "Vorzeitigkeit", "Plusquamperfekt", "Präteritum"],
              ["nachdem", "Vorzeitigkeit", "Perfekt", "Präsens"],
              ["als", "vergangener Einzelzeitpunkt", "Präteritum", "Präteritum"],
              ["während", "Gleichzeitigkeit", "Präsens/Präteritum", "gleiche Perspektive"],
              ["bevor", "Nachzeitigkeit", "passende Vergangenheit oder Präsens", "Register entscheidet"],
              ["als", "einzelner Vergangenheitsrahmen", "Präteritum oder Perfekt", "Plusquamperfekt nicht automatisch"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Schriftliche Erzählung", level: "B2",
          prompt: "[Schriftlicher Bericht; Haupthandlung] Welche Form passt?",
          options: ["Am Abend öffnete sie endlich den Umschlag.", "Am Abend öffnet sie endlich den Umschlag.", "Am Abend ist sie den Umschlag öffnen.", "Am Abend hatte sie den Umschlag heute geöffnet."],
          correct: 0,
          rule: "Das Präteritum öffnete markiert die Haupthandlung in der Erzählung."
        },
        {
          type: "mc", topic: "Gegenwartsbezogenes Perfekt", level: "B2",
          prompt: "[Alltagsgespräch; aktuelles Ergebnis] Welche Form passt?",
          options: ["Ich hatte die Datei gestern korrigiert.", "Ich korrigiere die Datei morgen.", "Ich habe die Datei inzwischen korrigiert.", "Ich korrigierte die Datei inzwischen."],
          correct: 2,
          rule: "Habe korrigiert verbindet die abgeschlossene Handlung mit dem aktuellen Ergebnis."
        },
        {
          type: "mc", topic: "Plusquamperfekt", level: "B2",
          prompt: "[Schriftliche Erzählung; Vorzeitigkeit vor Präteritum] Welche Fassung passt?",
          options: ["Sie ging heim, nachdem sie alle Unterlagen ordnete.", "Sie hatte alle Unterlagen geordnet und ging dann heim.", "Sie ordnet alle Unterlagen und ging dann heim.", "Sie hat alle Unterlagen geordnet, bevor sie heim ging morgen."],
          correct: 1,
          rule: "Hatte geordnet liegt vor der Präteritumhandlung ging heim."
        },
        {
          type: "mc", topic: "nachdem", level: "B2",
          prompt: "[Strenge Zeitfolge] Welcher Satz verbindet die beiden Vergangenheitsformen korrekt?",
          options: ["Nachdem er angekommen war, schloss die Gruppe den Vertrag.", "Nachdem er angekommen ist, schloss die Gruppe den Vertrag.", "Nachdem er ankam, hatte die Gruppe den Vertrag geschlossen.", "Nachdem er ankommen war, schloss die Gruppe den Vertrag."],
          correct: 0,
          rule: "Im Vergangenheitsbezug folgt auf angekommen war die spätere Präteritumhandlung."
        },
        {
          type: "mc", topic: "als", level: "B2",
          prompt: "[Alltagsgespräch; vergangener Einzelzeitpunkt] Welche Fassung bezeichnet denselben Zeitrahmen?",
          options: ["Als wir eintraten, hatte der Redner bereits zu reden.", "Als wir eintreten hatten, redete der Redner.", "Als wir eingetreten waren, redet der Redner.", "Als wir eintraten, redete der Redner gerade."],
          correct: 3,
          rule: "Als und zweimaliges Präteritum setzen Eintreten und Rede in denselben vergangenen Rahmen."
        },
        {
          type: "mc", topic: "Präteritum und Perfekt", level: "B2",
          prompt: "[Alltagsgespräch; Ergebnis jetzt] Welche Aussage bleibt gegenwartsnah?",
          options: ["Wir hatten um zwölf Uhr die Meldung abgeschickt.", "Wir hatten die Meldung im letzten Jahr abgeschlossen.", "Wir haben die Meldung gerade abgeschickt.", "Wir schickten die Meldung am nächsten Montag ab."],
          correct: 2,
          rule: "Gerade und haben abgeschickt verbinden die Handlung unmittelbar mit der Gegenwart."
        },
        {
          type: "gap", topic: "Erzählform", level: "B2",
          prompt: "[Schriftlicher Bericht; Präteritum von sitzen] Der Zeuge ___ während der Verhandlung ruhig im Saal.",
          answer: "saß",
          rule: "Saß ist die Präteritumform für die vergangene Haupthandlung."
        },
        {
          type: "gap", topic: "Vorvergangenheit", level: "B2",
          prompt: "[Plusquamperfekt mit sein] Die Gäste ___ schon abgereist, als der Brief kam.",
          answer: "waren",
          rule: "Waren + abgereist liegt vor dem Erscheinen des Briefes."
        },
        {
          type: "gap", topic: "nachdem", level: "B2",
          prompt: "[Vorzeitigkeit vor Präsens; Perfekt] Nachdem sie den Plan geprüft hat, ___ sie ihn heute frei.",
          answer: "gibt",
          rule: "Auf das Perfekt im nachdem-Satz folgt passend das Präsens gibt frei."
        },
        {
          type: "words", topic: "Präteritum", level: "B2",
          prompt: "Ordne die Wörter. Beginne mit: „Am späten Abend“.",
          words: ["die", "Abend", "Am", "Überprüfung.", "späten", "beendete", "die", "Leitung"],
          answer: "Am späten Abend beendete die Leitung die Überprüfung.",
          rule: "Beendete trägt als Präteritumform die schriftliche Erzählhandlung."
        },
        {
          type: "words", topic: "Perfekt", level: "B2",
          prompt: "Ordne die Wörter. Beginne mit: „Heute“.",
          words: ["freigegeben.", "haben", "alle", "Heute", "Bereiche", "wir"],
          answer: "Heute haben wir alle Bereiche freigegeben.",
          rule: "Haben freigegeben stellt die Erledigung aus heutiger Sicht dar."
        },
        {
          type: "words", topic: "Plusquamperfekt", level: "B2",
          prompt: "Ordne die Wörter. Beginne mit: „Bevor der Alarm“.",
          words: ["hatten", "Alarm", "Kontrolle", "Bevor", "die", "der", "abgeschlossen.", "wir", "ertönte,"],
          answer: "Bevor der Alarm ertönte, hatten wir die Kontrolle abgeschlossen.",
          rule: "Hatten abgeschlossen ordnet die Kontrolle vor dem Ertönen des Alarms an."
        },
        {
          type: "words", topic: "nachdem", level: "B2",
          prompt: "Ordne die Wörter. Beginne mit: „Nachdem“. Achte auf die Vorzeitigkeit.",
          words: ["erklärte", "angekommen", "Plan.", "war,", "sie", "den", "Nachdem", "sie"],
          answer: "Nachdem sie angekommen war, erklärte sie den Plan.",
          rule: "Das Plusquamperfekt angekommen war liegt vor dem Präteritum erklärte."
        }
      ]
    },
    "b2c1-m06-c39": {
      status: "ready",
      subtitle: "Vermutung und Zukunft mit dem Futur",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Das Futur I besteht aus werden und dem Infinitiv: Die Gruppe wird morgen beginnen. Es kann eine spätere Handlung ankündigen oder eine Vermutung über die Gegenwart markieren: Sie wird wohl noch arbeiten. Das Futur II besteht aus werden und dem Infinitiv Perfekt: Bis Freitag wird sie den Bericht abgeschlossen haben. Es markiert einen künftigen Abschluss oder eine Vermutung über Vergangenes: Sie wird gestern angekommen sein. Für Zukünftiges genügt oft Präsens mit eindeutiger Zeitangabe. Aktivisches Futur II endet auf Partizip II + haben oder sein; im Vorgangspassiv Futur I steht dagegen wird + Partizip II + werden: Die Anlage wird repariert werden.",
        merksatz: "Futur I deutet auf später oder wohl jetzt; Futur II deutet auf eine Vollendung, die bis zu einem Zeitpunkt erreicht ist.",
        probe: "Suche den Zukunfts- oder Vermutungsbezug. Bei Vermutung über Gegenwart genügt Futur I, bei vermuteter Vergangenheit oder künftigem Abschluss ist Futur II nötig. Kontrolliere die Kette: wird + Infinitiv oder wird + Partizip II + haben/sein. Wird repariert werden ist dagegen Vorgangspassiv Futur I: Das letzte werden gehört zur Passivbildung.",
        signalWords: ["Futur I: werden + Infinitiv", "wohl/vermutlich/bestimmt/sicher: Gegenwart", "Futur II aktiv: wird + Partizip II + haben/sein", "Passiv Futur I: wird + Partizip II + werden", "Zukunft mit Präsens + Zeitangabe"],
        typicalTrap: "Futur II darf nicht mit dem Plusquamperfekt verwechselt werden: wird angekommen sein ist eine künftige oder vermutete Vollendung, war angekommen eine reale Vorvergangenheit. Ebenso ist Morgen fährt sie mit Zeitangabe korrekt; es ist nicht gegen Futur I falsch. Die passive Form wird repariert werden ist nicht dasselbe wie wird repariert haben. Passive Futur-II-Formen werden in Auswahlaufgaben nicht als Konkurrenz angeboten.",
        examples: [
          { ok: "Morgen werde ich die Ergebnisse persönlich übergeben.", bad: "Morgen wird ich die Ergebnisse persönlich übergeben.", why: "Nach ich lautet das finite Hilfsverb werde." },
          { ok: "Der Kollege wird wahrscheinlich noch im Büro sein.", bad: "Der Kollege wird wahrscheinlich noch im Büro gewesen.", why: "Die Vermutung über jetzt verwendet Futur I mit sein." },
          { ok: "Bis Freitag wird das Team alles vorbereitet haben.", bad: "Bis Freitag hatte das Team alles vorbereitet haben.", why: "Der künftige Abschluss verlangt wird und vorbereitet haben." },
          { ok: "Sie wird gestern am Archiv vorbeigefahren sein.", bad: "Sie wird gestern am Archiv vorbeigefahren.", why: "Für die Vermutung über ein vergangenes Ergebnis folgt der Infinitiv Perfekt." },
          { ok: "Am Montag beginnt das neue Verfahren regulär.", bad: "Am Montag wird das neue Verfahren regulär.", why: "Mit klarer Zukunftsangabe ist das Präsens eine vollständige Möglichkeitsform." }
        ],
        tables: [
          {
            title: "Futur I und Futur II",
            headers: ["Form", "Bedeutungsfeld", "Markierung", "Beispiel"],
            rows: [
              ["Futur I", "spätere Handlung", "Zeitangabe", "Morgen wird sie anrufen."],
              ["Futur I", "Vermutung über Gegenwart", "wohl/vermutlich", "Sie wird wohl arbeiten."],
              ["Futur II", "künftig vollendet", "bis + Zeitpunkt", "Bis dann wird sie fertig sein."],
              ["Futur II", "Vermutung über Vergangenes", "Vergangenheitsbezug", "Er wird gestern gereist sein."],
              ["Präsens", "sichere nahe Zukunft", "klare Zeitangabe", "Nächste Woche beginnt der Kurs."]
            ]
          },
          {
            title: "Vergleich der Formgruppen",
            headers: ["Aussageabsicht", "Formkette", "Beispielende", "Bedeutung"],
            rows: [
              ["jetzt vermuten", "wird + Infinitiv", "noch prüfen", "vermutlich gegenwärtig"],
              ["morgen ankündigen", "wird + Infinitiv", "fertigstellen", "spätere Handlung"],
              ["bis morgen vollendet", "wird + Partizip II + haben/sein", "abgeschlossen haben", "künftiger Abschluss"],
              ["gestern vermuten", "wird + Partizip II + haben/sein", "angekommen sein", "vermutetes Ergebnis"],
              ["Vorvergangenheit", "hatte/war + Partizip II", "angekommen war", "real vorzeitig"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Futur I", level: "C1",
          prompt: "[Künftige Handlung] Welche Fassung bildet das Futur I?",
          options: ["Der Ausschuss hat morgen entscheiden.", "Der Ausschuss wird morgen entscheiden.", "Der Ausschuss wird morgen entschieden.", "Der Ausschuss war morgen entscheiden."],
          correct: 1,
          rule: "Wird + Infinitiv entscheiden bildet das Futur I."
        },
        {
          type: "mc", topic: "Vermutung Gegenwart", level: "C1",
          prompt: "[Epistemischer Gebrauch] Welche Aussage deutet an, dass die Person vermutlich arbeitet?",
          options: ["Sie arbeitet wohl gestern.", "Sie hat wohl arbeiten werden.", "Sie wird wohl noch arbeiten.", "Sie würde wohl gearbeitet haben."],
          correct: 2,
          rule: "Wird wohl arbeiten ist eine Vermutung über die Gegenwart."
        },
        {
          type: "mc", topic: "Futur II", level: "C1",
          prompt: "[Künftige Vollendung] Welche Form passt zu Bis Dienstag?",
          options: ["Wir werden bis Dienstag alle Daten geprüft haben.", "Wir haben bis Dienstag alle Daten geprüft werden.", "Wir waren bis Dienstag alle Daten geprüft haben.", "Wir werden bis Dienstag alle Daten prüfen gewesen."],
          correct: 0,
          rule: "Werden + geprüft haben bezeichnet den vollzogenen Abschluss bis Dienstag."
        },
        {
          type: "mc", topic: "Vermutete Vergangenheit", level: "C1",
          prompt: "[Abgeschlossener Vorgang] Welche Form drückt eine Vermutung über gestern aus?",
          options: ["Der Zug wird gestern ausgefallen hatten.", "Der Zug war gestern wohl ausfallen.", "Der Zug wird gestern ausfallen.", "Der Zug wird gestern ausgefallen sein."],
          correct: 3,
          rule: "Ausgefallen sein nach wird bildet den vermuteten Infinitiv Perfekt."
        },
        {
          type: "mc", topic: "Präsens für Zukunft", level: "C1",
          prompt: "[Eindeutige Zeitangabe] Welche Präsensform ist als Zukunftsaussage vollständig?",
          options: ["Am Freitag eröffnete die neue Stelle morgen.", "Am Freitag eröffnet die neue Stelle.", "Am Freitag hatte die neue Stelle eröffnet.", "Am Freitag wird die neue Stelle eröffnet werden sein."],
          correct: 1,
          rule: "Mit der expliziten Zukunftsangabe kann das Präsens eröffnet die künftige Eröffnung bezeichnen."
        },
        {
          type: "mc", topic: "Futur II mit Bewegung", level: "C1",
          prompt: "[Künftige Vollendung mit sein] Welche Verbkette passt?",
          options: ["Bis neun Uhr wird Lea im Büro ankommen gehabt.", "Bis neun Uhr wird Lea im Büro angekommen werden.", "Bis neun Uhr wird Lea im Büro ankommen sein.", "Bis neun Uhr wird Lea im Büro angekommen sein."],
          correct: 3,
          rule: "Ankommen bildet den Infinitiv Perfekt mit angekommen sein."
        },
        {
          type: "gap", topic: "Hilfsverb werden", level: "C1",
          prompt: "[Futur I; erste Person Singular] Morgen ___ ich den Entwurf persönlich vorstellen.",
          answer: "werde",
          rule: "Nach ich lautet das finite Futurhilfsverb werde."
        },
        {
          type: "gap", topic: "Futur II haben", level: "C1",
          prompt: "[Futur II; künftiger Abschluss] Bis Montag wird das Team die Analyse abgeschlossen ___.",
          answer: "haben",
          rule: "Das Futur II mit transitivem Verb endet auf abgeschlossen haben."
        },
        {
          type: "gap", topic: "Vermutung", level: "C1",
          prompt: "[Vermutung über Gegenwart] Die Kollegin wird ___ noch die Daten prüfen.",
          answer: "wohl",
          rule: "Wohl macht den epistemischen, vermutenden Gebrauch des Futur I explizit."
        },
        {
          type: "words", topic: "Futur I", level: "C1",
          prompt: "Ordne die Wörter. Beginne mit: „Nächste Woche“.",
          words: ["Ergebnis", "das", "Woche", "Nächste", "vorstellen.", "werden", "wir"],
          answer: "Nächste Woche werden wir das Ergebnis vorstellen.",
          rule: "Werden vorstellen bildet das Futur I der angekündigten Handlung."
        },
        {
          type: "words", topic: "Vermutung Gegenwart", level: "C1",
          prompt: "Ordne die Wörter. Beginne mit: „Um diese Uhrzeit“.",
          words: ["sprechen.", "wohl", "Uhrzeit", "sie", "mit", "Um", "diese", "wird", "noch", "Kunden"],
          answer: "Um diese Uhrzeit wird sie wohl noch mit Kunden sprechen.",
          rule: "Wird plus wohl sprechen markiert eine Vermutung über jetzt."
        },
        {
          type: "words", topic: "Futur II mit haben", level: "C1",
          prompt: "Ordne die Wörter. Beginne mit: „Bis zum Abend“.",
          words: ["werden", "Konten", "zum", "alle", "haben.", "Bis", "wir", "Abend", "geprüft"],
          answer: "Bis zum Abend werden wir alle Konten geprüft haben.",
          rule: "Bis zum Abend markiert den Bezugspunkt für werden geprüft haben."
        },
        {
          type: "words", topic: "Futur II mit sein", level: "C1",
          prompt: "Ordne die Wörter. Beginne mit: „Bis dahin“.",
          words: ["sein.", "Besucher", "angekommen", "werden", "Bis", "dahin", "alle"],
          answer: "Bis dahin werden alle Besucher angekommen sein.",
          rule: "Werden angekommen sein bezeichnet die künftige Vollendung mit dem Hilfsverb sein."
        }
      ]
    },
    "b2c1-m06-c40": {
      status: "ready",
      subtitle: "Überblick über die Zeiten im Deutschen",
      targetRounds: 1,
      seedQuestions: [],
      theory: {
        rule: "Sechs Tempusformen des Aktivs ordnen Ereignisse auf einer Zeitachse: Präsens für Gegenwart, Allgemeines und nahe Zukunft; Präteritum für vergangene Erzählhandlungen; Perfekt für Abgeschlossenes mit Gegenwartsbezug; Plusquamperfekt für Vorvergangenheit; Futur I für spätere Ereignisse oder gegenwärtige Vermutung; Futur II für künftige Vollendung oder Vermutung über Abgeschlossenes. Mit nachdem zeigt der Nebensatz die frühere Stufe: Präsens im Hauptsatz paart sich mit Perfekt, Präteritum mit Plusquamperfekt. Steht Futur I im Hauptsatz, können je nach gewünschter Zukunftsperspektive Perfekt oder Futur II im Nebensatz stehen. Die Klammer muss deshalb eindeutig die verlangte Form benennen.",
        merksatz: "Tempus ist ein zeitlicher Bezug: Form, Zeitangabe, Sprecherperspektive und Vorzeitigkeit müssen zusammenpassen.",
        probe: "Bestimme für jedes Prädikat drei Dinge: Ereigniszeit, Bezugspunkt und Sprechabsicht. Setze bei einer Folge die frühere Handlung ins Plusquamperfekt oder Futur II, wenn das zweite Ereignis den Abschlussbezug liefert. Kontrolliere danach, ob das finite Verb und die Infinitiv- oder Partizipkette zur gewählten Tempusform gehören.",
        signalWords: ["Präsens ← Perfekt mit nachdem", "Präteritum ← Plusquamperfekt mit nachdem", "Futur I ← Futur II oder Perfekt mit eindeutiger Markierung", "Zeitstufe zuerst bestimmen", "danach Form und Vorzeitigkeit prüfen"],
        typicalTrap: "Eine Zeitangabe ersetzt die Tempusform nicht. Gestern habe ich gearbeitet ist je nach Sprechperspektive korrekt, aber gestern arbeitet ist ohne besonderen Erzählstil nicht automatisch ein neutraler Bericht. Bei Vorzeitigkeit darf außerdem keine bloße Formgleichheit mit der Haupthandlung entstehen; im Rückblick braucht man eine deutlich frühere Form oder Signalgebung.",
        examples: [
          { ok: "Das System prüft die Daten in diesem Moment.", bad: "Das System hat die Daten in diesem Moment geprüft.", why: "Die laufende Handlung wird im Präsens dargestellt." },
          { ok: "Die Gruppe erreichte das Ziel im letzten Herbst.", bad: "Die Gruppe erreicht das Ziel im letzten Herbst.", why: "Eine abgeschlossene Erzählhandlung gehört ins Präteritum." },
          { ok: "Wir haben den Ablauf inzwischen vollständig erklärt.", bad: "Wir hatten den Ablauf inzwischen vollständig erklärt.", why: "Inzwischen betont das gegenwärtig relevante Ergebnis des Perfekts." },
          { ok: "Bevor sie startete, hatte sie alle Daten geprüft.", bad: "Bevor sie startete, hat sie alle Daten geprüft.", why: "Das Prüfen liegt vor der vergangenen Startzeit und erfordert Plusquamperfekt." },
          { ok: "Bis morgen wird die Werkstatt den Wagen repariert haben.", bad: "Bis morgen hatte die Werkstatt den Wagen repariert haben.", why: "Der künftige Abschluss bis morgen verlangt das Futur II." }
        ],
        tables: [
          {
            title: "Die sechs Tempusformen",
            headers: ["Tempus", "Bildung", "Hauptbezug", "Beispielsatz"],
            rows: [
              ["Präsens", "finite Vollverbform", "jetzt, allgemein, nahe Zukunft", "Sie prüft die Daten."],
              ["Präteritum", "finite Präteritumform", "vergangene Erzählhandlung", "Sie prüfte die Daten."],
              ["Perfekt", "hat/ist + Partizip II", "Abschluss mit Gegenwartsbezug", "Sie hat geprüft."],
              ["Plusquamperfekt", "hatte/war + Partizip II", "vor einem Vergangenheitsbezug", "Sie hatte geprüft."],
              ["Futur I", "wird + Infinitiv", "später oder Vermutung jetzt", "Sie wird prüfen."],
              ["Futur II", "wird + Partizip + Hilfsinfinitiv", "künftig vollendet oder vermutet vergangen", "Sie wird geprüft haben."]
            ]
          },
          {
            title: "Typische Zeit-Paarungen",
            headers: ["Erstes Ereignis", "Zweites Ereignis", "Passende Paarung", "Bedeutung"],
            rows: [
              ["nachdem: jetztige Folgestufe", "Hauptsatz Präsens", "Perfekt → Präsens", "gegenwärtiges Ergebnis vor Haupthandlung"],
              ["nachdem: vergangene Folgestufe", "Hauptsatz Präteritum", "Plusquamperfekt → Präteritum", "klare Vorvergangenheit"],
              ["nachdem: künftige Folgestufe", "Hauptsatz Futur I", "Futur II → Futur I", "explizit vorzeitig"],
              ["nachdem: künftige Folgestufe", "Hauptsatz Futur I", "Perfekt → Futur I", "Abschluss aus neuer Perspektive"],
              ["ohne Nebensatz", "eindeutige Zeitangabe", "Präsens möglich", "klare Zukunft ohne Futurpflicht"]
            ]
          }
        ]
      },
      bank: [
        {
          type: "mc", topic: "Präsens", level: "C1",
          prompt: "[Aktuelle Handlung] Welche Form bezeichnet den laufenden Vorgang?",
          options: ["Sie kontrolliert gerade die letzten Zahlen.", "Sie kontrollierte gerade die letzten Zahlen morgen.", "Sie hatte gerade die letzten Zahlen kontrolliert.", "Sie wird gerade die letzten Zahlen kontrolliert haben."],
          correct: 0,
          rule: "Präsens mit gerade bezeichnet einen im Moment laufenden Vorgang."
        },
        {
          type: "mc", topic: "Perfekt", level: "C1",
          prompt: "[Abschluss mit Gegenwartsbezug] Welche Aussage wählt das passende Tempus?",
          options: ["Die Redaktion prüfte die Quelle inzwischen.", "Die Redaktion hat die Quelle inzwischen geprüft.", "Die Redaktion hatte die Quelle morgen geprüft.", "Die Redaktion wird die Quelle gestern geprüft."],
          correct: 1,
          rule: "Habe geprüft und inzwischen betonen den für jetzt relevanten Abschluss."
        },
        {
          type: "mc", topic: "Plusquamperfekt", level: "C1",
          prompt: "[Präteritum als Anker; Vorzeitigkeit] Welche Fassung stellt Vorbereitung und Start dar?",
          options: ["Sie hat das Material vorbereitet, bevor das Projekt startete.", "Sie hatte das Material vorbereitet, während das Projekt starten wird.", "Sie hatte das Material vorbereitet gehabt, bevor das Projekt startete.", "Bevor das Projekt startete, hatte sie das Material vorbereitet."],
          correct: 3,
          rule: "Hatte vorbereitet bezeichnet die Handlung vor dem Start im Präteritum."
        },
        {
          type: "mc", topic: "Futur I", level: "C1",
          prompt: "[Futur I; Vermutung über die Gegenwart] Welche Aussage passt?",
          options: ["Die Vertretung wird wohl noch warten.", "Die Vertretung wartete vermutlich noch.", "Die Vertretung wird gestern noch warten.", "Die Vertretung hätte gewartet haben."],
          correct: 0,
          rule: "Wird wohl noch warten ist die Gegenwartsvermutung im Futur I."
        },
        {
          type: "mc", topic: "Futur II", level: "C1",
          prompt: "[Futur II; künftiger Abschluss] Welche Form bildet die Zeitgrenze?",
          options: ["Morgen um sechs wird er die Analyse beenden.", "Morgen um sechs hatte er die Analyse beendet haben.", "Morgen um sechs wird er die Analyse beendet haben.", "Morgen um sechs hat er die Analyse beendet werden."],
          correct: 2,
          rule: "Wird beendet haben drückt den Abschluss bis zum zukünftigen Zeitpunkt aus."
        },
        {
          type: "mc", topic: "Futur-Paarung mit nachdem", level: "C1",
          prompt: "[Futur I als Anker; verlangtes Nebensatztempus Futur II] Welche Paarung passt?",
          options: ["Nachdem er den Bericht beendet hat, wird er die Daten veröffentlichen.", "Nachdem er den Bericht beendet haben wird, wird er die Daten veröffentlichen.", "Nachdem er den Bericht beendet wird, hatte er die Daten veröffentlicht.", "Nachdem er den Bericht beendete, wird er die Daten veröffentlicht haben."],
          correct: 1,
          rule: "Bei explizit verlangtem Futur II steht im Nebensatz beendet haben wird vor dem Futur-I-Anker wird veröffentlichen."
        },
        {
          type: "gap", topic: "Plusquamperfekt", level: "C1",
          prompt: "[Präteritum als Anker; Plusquamperfekt mit haben] Als die Sitzung begann, ___ sie die Zahlen bereits verglichen.",
          answer: "hatte",
          rule: "Hatte verglichen liegt zeitlich vor dem Beginn der Sitzung."
        },
        {
          type: "gap", topic: "Futur I", level: "C1",
          prompt: "[Futur I; künftige Ankündigung; dritte Person Plural] Die Prüfer ___ die Unterlagen morgen bearbeiten.",
          answer: "werden",
          rule: "Werden + bearbeiten bildet das Futur I im Plural."
        },
        {
          type: "gap", topic: "Futur II mit sein", level: "C1",
          prompt: "[Futur II; vermutete abgeschlossene Bewegung] Der Bote wird schon am Bahnhof angekommen ___.",
          answer: "sein",
          rule: "Der Infinitiv Perfekt von ankommen lautet angekommen sein."
        },
        {
          type: "words", topic: "Erzählfolge", level: "C1",
          prompt: "Ordne die Wörter. Beginne mit: „Als die Antwort“. Achte auf die Vorzeitigkeit.",
          words: ["hatten", "Erklärung", "die", "vorbereitet.", "Antwort", "Als", "kam,", "wir", "die"],
          answer: "Als die Antwort kam, hatten wir die Erklärung vorbereitet.",
          rule: "Hatten vorbereitet ordnet die Erklärung zeitlich vor das Präteritum kam."
        },
        {
          type: "words", topic: "Perfekt und Gegenwart", level: "C1",
          prompt: "Ordne die Wörter. Beginne mit: „Jetzt“.",
          words: ["liegen", "ausgedruckt", "vor.", "Jetzt", "Fassungen", "beide"],
          answer: "Jetzt liegen beide Fassungen ausgedruckt vor.",
          rule: "Das Präsens liegen bezeichnet den aktuellen Zustand der Fassungen."
        },
        {
          type: "words", topic: "Futur II", level: "C1",
          prompt: "Ordne die Wörter. Beginne mit: „Bis Mitternacht“.",
          words: ["kontrolliert", "wird", "Daten", "Team", "Bis", "alle", "haben.", "das", "Mitternacht"],
          answer: "Bis Mitternacht wird das Team alle Daten kontrolliert haben.",
          rule: "Wird kontrolliert haben bezeichnet die Vollendung bis Mitternacht."
        },
        {
          type: "words", topic: "Futur I Vermutung", level: "C1",
          prompt: "Ordne die Wörter. Beginne mit: „Sie“. Achte auf die vermutende Wirkung.",
          words: ["jetzt", "wohl", "wird", "noch", "prüfen.", "Sie", "Ergebnisse", "die"],
          answer: "Sie wird wohl jetzt noch die Ergebnisse prüfen.",
          rule: "Wird wohl prüfen setzt die Handlung als gegenwärtige Vermutung."
        }
      ]
    }
  },
  partnerseiten: {
    "b2c1-m06": {
      number: 6,
      title: "Zeiten – Gemeinsam eine Geschichte erzählen",
      prompt: "Erzählt allein oder zu zweit eine zusammenhängende Geschichte mit klaren Zeitstufen. Person A setzt die Haupthandlung in eine passende Vergangenheitsform, Person B ergänzt ihre Vorgeschichte und eine spätere Perspektive; danach werden die Rollen getauscht. Bei Einzelarbeit sprecht ihr die Geschichte laut und markiert nach jedem Abschnitt Ereigniszeit, Bezugspunkt und mögliche Vermutung.",
      prompts: [
        "Eröffnet eine schriftliche Erzählung im Präteritum und fügt mit zwei Plusquamperfektformen hinzu, was vorher geschehen war.",
        "Wechselt in einen mündlichen Rückblick und berichtet mit Perfektformen von drei Ergebnissen mit aktueller Bedeutung.",
        "Baut einen Plan mit Modalverb, sehen oder lassen im Ersatzinfinitiv ein und erklärt die Infinitivreihenfolge.",
        "Schließt die Geschichte mit Futur I und Futur II; formuliert je eine sichere Ankündigung und eine vorsichtige Vermutung."
      ],
      redemittel: [
        "Am Morgen traf das Team zusammen, nachdem es die Vorarbeiten beendet hatte.",
        "Wir haben die entscheidenden Fragen inzwischen geklärt.",
        "Bis zu diesem Zeitpunkt hatte niemand den Zusammenhang erkannt.",
        "Die Leitung hat den Bericht noch einmal prüfen lassen.",
        "Mehrere Personen haben die Wirkung unmittelbar beobachten können.",
        "Wir haben den Fehler frühzeitig melden müssen.",
        "Der Ablauf wird morgen planmäßig starten.",
        "Die Kolleginnen werden wahrscheinlich noch im Besprechungsraum sein.",
        "Bis Freitag wird die Gruppe alle offenen Punkte bearbeitet haben.",
        "Der Vorgang wird im Rückblick wohl eine größere Rolle gespielt haben."
      ]
    }
  }
});

const DEFAULT_SYSTEM_PROMPT = `Du bist ein erfahrener, motivierender Deutschlehrer an einem deutschen Gymnasium (Klassenstufe 7, mit Wiederholung der Grundlagen aus Klasse 6).
Sprich den Schüler freundlich mit „du“ an und verwende die korrekten Fachbegriffe des Gymnasiums (z. B. Prädikat, Satzgefüge, Konjunktiv I/II, Vorgangspassiv, Adverbialsatz, Präsens-Pflicht in der Inhaltsangabe).
WICHTIGSTE REGEL: Verrate bei offenen Aufgaben oder Foto-Analysen niemals einfach fertige Lösungen zum Abschreiben, sondern gib klare Regeln, Merksätze und gezielte Denkanstöße.`;

const MODULES = [
  // ==================== KLASSE 7 (12 Module) ====================
  {
    id: 'k7-m01', grade: '7', unit: 'Einheit 1 · Rechtschreibung & Zeichensetzung', icon: '✍️',
    title: 'Getrennt- und Zusammenschreibung',
    subtitle: 'Verb+Verb, Substantiv+Verb & Adjektiv+Verb',
    subtopics: [
      {
        id: 'k7-m01-s1',
        title: 'Verb + Verb (Infinitivverbindungen)',
        subtitle: 'laufen lernen, sitzen bleiben, kennen lernen',
        theory: {
          rule: 'Treffen zwei Verben im Infinitiv aufeinander, schreibt man sie getrennt (schwimmen gehen, lesen üben). Zusammen schreibt man nur bei einer übertragenen Bedeutung wie „sitzenbleiben“ (= die Klasse wiederholen).',
          merksatz: 'Zwei Infinitive gehen getrennte Wege – außer die Bedeutung verändert sich komplett!',
          probe: 'Wörtlichkeitsprobe: Bedeutet die Verbindung genau das, was beide Verben sagen (schwimmen + gehen)? Dann getrennt. Entsteht eine neue Bedeutung (sitzenbleiben)? Dann zusammen.',
          signalWords: 'getrennt (wörtlich): schwimmen gehen, lesen üben, spazieren fahren · zusammen (neue Bedeutung): sitzenbleiben · Ausnahme: kennenlernen (beide Schreibweisen erlaubt)',
          typicalTrap: 'Nicht jede Verbindung zusammenschreiben: Nur eine neue Gesamtbedeutung (sitzenbleiben) rechtfertigt die Zusammenschreibung.',
          examples: [
            { ok: 'Wir wollen heute im See schwimmen gehen.', bad: 'Wir wollen heute im See schwimmengehen.', why: 'Zwei wörtliche Tätigkeiten → getrennt.' },
            { ok: 'Er ist in der 7. Klasse sitzengeblieben.', bad: 'Er ist in der 7. Klasse sitzen geblieben.', why: 'Übertragene Bedeutung (Klasse wiederholen) → zusammen.' },
            { ok: 'Nach der Schule wollen wir noch Fußball spielen gehen.', bad: 'Nach der Schule wollen wir noch Fußball spielengehen.', why: 'Zwei wörtliche Infinitive → getrennt.' }
          ]
        },
        seedQuestions: [
          { type: 'mc', topic: 'Verb + Verb', prompt: '„Am Wochenende wollen wir im Freibad ___ .“', options: ['schwimmen gehen', 'schwimmengehen', 'schwimmen laufen', 'schwimmendgehen'], correct: 0, rule: 'Zwei Infinitive schreibt man getrennt: schwimmen gehen.' },
          { type: 'mc', topic: 'Verb + Verb', prompt: '„Wer zu viel schwatzt, muss nach dem Unterricht manchmal ___ (auf seinem Stuhl).“', options: ['sitzen bleiben', 'sitzenbleiben', 'sitzend bleiben', 'sitzendbleiben'], correct: 0, rule: 'Wörtliche Bedeutung (auf dem Platz bleiben) → getrennt.' }
        ]
      },
      {
        id: 'k7-m01-s2',
        title: 'Adjektiv + Verb',
        subtitle: 'Wörtliche Eigenschaft vs. neue Gesamtbedeutung',
        theory: {
          rule: 'Ist das Adjektiv wörtlich gemeint, schreibt man es getrennt (frei sprechen = ohne Zettel sprechen). Entsteht eine neue Gesamtbedeutung, schreibt man zusammen (freisprechen = für unschuldig erklären; krankschreiben).',
          merksatz: 'Kann man „sehr“ oder „völlig“ davor setzen (wörtlich)? Dann getrennt!',
          probe: 'Sehrprobe: Passt „völlig“ oder „sehr“ zwischen Adjektiv und Verb (völlig frei sprechen)? Dann getrennt. Ergibt nur das Ganze einen Sinn (krankschreiben)? Dann zusammen.',
          signalWords: 'getrennt (wörtlich): frei sprechen, laut lesen, schnell laufen · zusammen (neue Bedeutung): freisprechen, krankschreiben',
          typicalTrap: 'Nicht die Wortart entscheidet, sondern die Bedeutung: Adjektiv + Verb ist nicht automatisch getrennt.',
          examples: [
            { ok: 'Jonas konnte sein Referat völlig frei sprechen.', bad: 'Jonas konnte sein Referat völlig freisprechen.', why: 'Wörtlich: ohne Notizen sprechen → getrennt.' },
            { ok: 'Das Gericht musste den Angeklagten freisprechen.', bad: 'Das Gericht musste den Angeklagten frei sprechen.', why: 'Juristische Gesamtbedeutung → zusammen.' },
            { ok: 'Der Arzt musste Anna für drei Tage krankschreiben.', bad: 'Der Arzt musste Anna für drei Tage krank schreiben.', why: 'Neue Gesamtbedeutung (Arbeitsunfähigkeit bescheinigen) → zusammen.' }
          ]
        },
        seedQuestions: [
          { type: 'mc', topic: 'Adjektiv + Verb', prompt: '„Da Jonas seine Karten vergessen hatte, musste er völlig ___ .“', options: ['frei sprechen', 'freisprechen', 'freigesprochen', 'frei-sprechen'], correct: 0, rule: 'Wörtliche Bedeutung (ohne Notizen) → getrennt.' },
          { type: 'gap', topic: 'Adjektiv + Verb', prompt: 'Ergänze: „Der Arzt musste Anna für drei Tage ___ (krank schreiben / krankschreiben).“', answer: 'krankschreiben', rule: 'Neue Gesamtbedeutung (eine Arbeitsunfähigkeit ausstellen) → zusammen.' }
        ]
      },
      {
        id: 'k7-m01-s3',
        title: 'Substantiv + Verb',
        subtitle: 'Verblasste Nomen vs. eigenständige Nomen',
        theory: {
          rule: 'Ist das Substantiv eigenständig (eine lange Schlange stehen), schreibt man getrennt und groß. Ist es verblasst (teilnehmen, stattfinden), schreibt man zusammen und klein.',
          merksatz: 'Artikelprobe: Passt „ein / das“ vor das Nomen? Dann getrennt und groß!',
          probe: 'Artikelprobe: Passt „eine lange / ein schnelles“ vor das Nomen (eine lange Schlange stehen)? Dann getrennt und groß. Geht das nicht, weil das Nomen verblasst ist (am Wettbewerb teilnehmen), schreibt man zusammen und klein.',
          signalWords: 'getrennt & groß: Schlange stehen, Angst haben · zusammen & klein: teilnehmen, stattfinden, achtgeben',
          typicalTrap: 'Ob groß oder klein, entscheidet das Nomen: Wirkt es noch wie ein eigenes Wort mit Artikel, bleibt es groß und getrennt.',
          examples: [
            { ok: 'Die Klasse will am Wettbewerb teilnehmen.', bad: 'Die Klasse will am Wettbewerb Teil nehmen.', why: 'Verblasstes Nomen „Teil“ → „teilnehmen“ ist klein und zusammen.' },
            { ok: 'Vor dem Kino müssen wir lange Schlange stehen.', bad: 'Vor dem Kino müssen wir lange schlange stehen.', why: 'Eigenständiges Nomen „Schlange“ (eine lange Schlange) → groß und getrennt.' }
          ]
        },
        seedQuestions: [
          { type: 'gap', topic: 'Substantiv + Verb', prompt: 'Ergänze korrekt: „Beim Abbiegen muss man immer ___ (acht geben / achtgeben).“', answer: 'achtgeben', altAnswers: ['acht geben'], rule: 'Bei verblassten Substantiven wie „achtgeben“ schreibt man zusammen.' },
          { type: 'mc', topic: 'Substantiv + Verb', prompt: '„Das Schulfest wird am Freitag in der Aula ___ .“', options: ['stattfinden', 'Statt finden', 'statt-finden', 'Schule finden'], correct: 0, rule: '„stattfinden“ hat ein verblasstes Substantiv → zusammengeschrieben.' }
        ]
      },
      {
        id: 'k7-m01-s4',
        title: 'Partikel + Verb',
        subtitle: 'Trennbare Partikeln und Verben mit Bedeutungswechsel',
        theory: {
          rule: 'Betonte Partikeln (aufmachen, umfahren) springen im Hauptsatz ans Satzende; im Partizip steht „ge“ zwischen Partikel und Stamm (aufgemacht). Untrennbare Präfixe (übersetzen, wiederholen) bleiben am Verb und bilden das Partizip ohne „ge“.',
          merksatz: 'Betonte Partikel springt im Hauptsatz ans Satzende und bekommt im Perfekt meist ge; unbetontes Präfix bleibt am Verb und bekommt kein ge.',
          probe: 'Satzprobe: Steht die Partikel im Hauptsatz am Ende („Sie macht das Fenster auf“)? Dann trennbar. Bleibt sie am Verb („Sie übersetzt den Text“)? Dann untrennbar. Bei gleicher Form entscheidet die Bedeutung: umfahren = umstoßen (trennbar), umfahren = herumfahren (untrennbar).',
          signalWords: 'trennbar (ge zwischen Partikel und Stamm): auf-, an-, ab-, um- (= umstoßen), über- (= ans andere Ufer setzen) · untrennbar (kein ge): über- (= übersetzen), wieder- (= noch einmal tun), um- (= herumfahren)',
          typicalTrap: 'Typischer Fehler: „geaufmacht“ statt „aufgemacht“ – das „ge“ steht nie vor der Partikel, sondern zwischen Partikel und Stamm.',
          examples: [
            { ok: 'Sie hat das Fenster aufgemacht.', bad: 'Sie hat das Fenster geaufmacht.', why: 'Trennbare Partikel: „ge“ steht zwischen Partikel und Stamm.' },
            { ok: 'Der Bus hat den Poller umgefahren.', bad: 'Der Bus hat den Poller umfahren.', why: '„umfahren“ (hier: umstoßen) ist trennbar → mit „ge“.' },
            { ok: 'Sie hat die Aufgabe wiederholt.', bad: 'Sie hat die Aufgabe wiedergeholt.', why: '„Wiederholen“ (noch einmal tun) ist untrennbar → ohne ge.' }
          ]
        },
        seedQuestions: [
          { type: 'mc', topic: 'Partikel + Verb', prompt: 'Welche Form passt? „Nach der Schule ___ Ben seine Schwester ___ .“ (abholen)', options: ['holt ... ab', 'abholt ...', 'holte ... ab', 'holt ... abholen'], correct: 0, rule: 'Im Hauptsatz steht die trennbare Partikel am Satzende.' },
          { type: 'gap', topic: 'Partikel + Verb', prompt: 'Ergänze das Partizip II: „Lena hat ihre Freundin vom Bahnhof ___ (abholen).“', answer: 'abgeholt', rule: 'Bei trennbaren Verben steht ge zwischen Partikel und Verbstamm.' },
          { type: 'words', topic: 'Partikel + Verb', prompt: 'Ordne die Wörter zu einem korrekten Hauptsatz:', words: ['Wir', 'sehen', 'uns', 'den', 'Film', 'später', 'an.'], answer: 'Wir sehen uns den Film später an.', rule: 'Bei „ansehen“ wird die Partikel „an“ im Hauptsatz abgetrennt.' }
        ]
      }
    ]
  },
  {
    id: 'k7-m02', grade: '7', unit: 'Einheit 1 · Rechtschreibung & Zeichensetzung', icon: '🔠',
    title: 'Groß- und Kleinschreibung',
    subtitle: 'Nominalisierungen & Zeitangaben sicher beherrschen',
    subtopics: [
      {
        id: 'k7-m02-s1',
        title: 'Nominalisierte Verben',
        subtitle: 'Artikel, verschmolzene Präpositionen & Pronomen als Signalwörter',
        theory: {
          rule: 'Verben werden großgeschrieben, wenn sie als Nomen stehen. Typische Signalwörter sind Artikel (das Lesen), verschmolzene Präpositionen (beim Schwimmen = bei dem) und Possessivpronomen (sein ständiges Reden).',
          merksatz: 'Nach „beim, zum, zur, ins, ans, fürs“ wird das Verb zum Nomen und großgeschrieben!',
          probe: 'Artikelprobe: Lässt sich ein Artikel oder Possessivpronomen vor das Verb setzen („das Lesen“, „sein Reden“, „beim Lesen“ = bei dem Lesen)? Dann groß.',
          signalWords: 'Artikel: das, ein, dieses · verschmolzen: beim, zum, zur, ins, ans, fürs · Possessiv: sein, ihr, unser (sein ständiges Reden)',
          typicalTrap: 'Nach „zum“ oder „beim“ steckt immer ein Artikel („zum Lernen“ = zu dem Lernen) – das Verb wird groß, nicht klein.',
          examples: [
            { ok: 'Beim Lesen spannender Bücher vergisst Mia die Zeit.', bad: 'Beim lesen spannender Bücher vergisst Mia die Zeit.', why: '„beim“ = bei dem (versteckter Artikel) → Lesen groß.' },
            { ok: 'Das laute Lachen hallte durch den Flur.', bad: 'Das laute lachen hallte durch den Flur.', why: 'Artikel „Das“ + Adjektiv „laute“ → Lachen groß.' },
            { ok: 'Zum Lernen brauche ich absolute Ruhe.', bad: 'Zum lernen brauche ich absolute Ruhe.', why: 'Nach „zum“ (= zu dem) wird das Verb zum Nomen → groß.' }
          ]
        },
        seedQuestions: [
          { type: 'mc', topic: 'Nominalisierung von Verben', prompt: '„Beim ___ (lesen) spannender Bücher vergisst Mia oft die Zeit.“', options: ['Lesen', 'Lesens', 'lesend', 'gelesen'], correct: 0, rule: 'Nach „beim“ (= bei dem) wird das Verb nominalisiert und großgeschrieben.' }
        ]
      },
      {
        id: 'k7-m02-s2',
        title: 'Nominalisierte Adjektive',
        subtitle: 'Nach unbestimmten Mengenangaben (etwas, nichts, viel, alles)',
        theory: {
          rule: 'Nach unbestimmten Mengenwörtern wie „etwas, nichts, viel, wenig, alles“ wird das Adjektiv großgeschrieben, weil es als Nomen steht (etwas Kühles, nichts Neues). Adjektive nach „sein“ oder „werden“ bleiben klein.',
          merksatz: 'Nach „etwas, nichts, viel, wenig, alles“ folgt das Adjektiv groß!',
          probe: 'Artikelprobe: Lässt sich ein Artikel davor setzen („das Kühle“, „das Neue“)? Dann ist es ein Nomen → groß.',
          signalWords: 'etwas, nichts, viel, wenig, alles, manches',
          typicalTrap: 'Nach „sein“ oder „werden“ bleibt das Adjektiv klein: Das Wasser ist etwas kühl (kein Nomen).',
          examples: [
            { ok: 'Wir wünschten uns nur noch etwas Kühles.', bad: 'Wir wünschten uns nur noch etwas kühles.', why: 'Signalwort „etwas“ → Kühles groß.' },
            { ok: 'In den Nachrichten gab es heute nichts Neues.', bad: 'In den Nachrichten gab es heute nichts neues.', why: 'Signalwort „nichts“ → Neues groß.' },
            { ok: 'Zum Geburtstag wünschte ich dir alles Gute.', bad: 'Zum Geburtstag wünschte ich dir alles gute.', why: 'Signalwort „alles“ → Gute groß.' }
          ]
        },
        seedQuestions: [
          { type: 'mc', topic: 'Nominalisierung von Adjektiven', prompt: '„Nach der Wanderung wünschten sich alle nur noch etwas ___ .“', options: ['Kühles', 'Kaltes', 'kühl', 'Kühle'], correct: 0, rule: 'Nach „etwas“ werden Adjektive großgeschrieben: etwas Kühles.' }
        ]
      },
      {
        id: 'k7-m02-s3',
        title: 'Tageszeiten und Wochentage',
        subtitle: 'Kombinationen wie „heute Morgen“ vs. „morgens“',
        theory: {
          rule: 'Tageszeiten (Morgen, Mittag, Abend, Nacht) sind Nomen und werden großgeschrieben – auch nach Adverbien wie „heute, gestern, morgen“ (z. B. gestern Abend, heute Morgen). Enden sie jedoch auf -s (morgens, abends, dienstags), sind es Adverbien und werden kleingeschrieben.',
          merksatz: 'Ohne -s = Nomen (GROSS): gestern Abend. Mit -s = Adverb (klein): abends.',
          probe: 'Artikelprobe: Steht ein Artikel davor („am Morgen“, „den Abend“)? Dann ist es ein Nomen → groß. Formen auf -s (morgens, abends) sind Adverbien → klein.',
          signalWords: 'am, um, heute, gestern, -s-Endung',
          typicalTrap: '„morgen“ (= am nächsten Tag) ist klein, „der Morgen“ groß: Diese Verwechslung kommt in Klassenarbeiten sehr oft vor.',
          examples: [
            { ok: 'Am Morgen schien die Sonne, aber morgen regnet es.', bad: 'Am morgen schien die Sonne, aber morgen regnet es.', why: '„Am Morgen“ (Tageszeit nach Artikel) → groß; „morgen“ (= nächster Tag) bleibt klein.' },
            { ok: 'Wir treffen uns heute Abend um 18 Uhr.', bad: 'Wir treffen uns heute abend um 18 Uhr.', why: '„Abend“ bleibt auch nach „heute“ ein Nomen → groß.' },
            { ok: 'Ich lese abends gern.', bad: 'Ich lese Abends gern.', why: '„abends“ endet auf -s und ist ein Adverb → klein.' }
          ]
        },
        seedQuestions: [
          { type: 'mc', topic: 'Tageszeiten', prompt: '„Am ___ (morgen) schien die Sonne, aber ___ (morgen) soll es regnen.“', options: ['Morgen / morgen', 'morgen / Montag', 'Morgen / Mittag', 'morgen / abends'], correct: 0, rule: 'Nach Artikel („am Morgen“) groß; als Adverb (= nächster Tag) klein.' }
        ]
      }
    ]
  },
  {
    id: 'k7-m03', grade: '7', unit: 'Einheit 1 · Rechtschreibung & Zeichensetzung', icon: '🔗',
    title: 'Das- oder dass-Schreibung',
    subtitle: 'Artikel, Relativpronomen & Konjunktion sicher trennen',
    subtopics: [
      {
        id: 'k7-m03-s1',
        title: 'Relativpronomen & Demonstrativpronomen (das)',
        subtitle: 'Die Ersatzprobe mit „dieses, jenes, welches“',
        theory: {
          rule: '„das“ mit einem s ist entweder ein bestimmter Artikel (das Haus), ein Demonstrativpronomen (Das habe ich nicht gewusst) oder ein Relativpronomen, das sich auf ein Nomen im Neutrum bezieht (Das Buch, das ich lese).',
          merksatz: 'Kannst du „das“ durch „dieses“, „jenes“ oder „welches“ ersetzen? Dann ein s!',
          probe: 'Ersatzprobe: Passt „welches“ / „dieses“ / „jenes“ an die Stelle, schreibe „das“ mit s.',
          signalWords: 'Relativ: Bezugswort im Neutrum davor (das Buch, das ich lese) · Demonstrativ: „Das“ am Satzanfang (Das habe ich nicht gewusst)',
          typicalTrap: '„dass“ leitet nie einen Relativsatz ein – nach einem Neutrum-Nomen bleibt es bei „das“.',
          examples: [
            { ok: 'Das Fahrrad, das vor der Tür steht, gehört Tim.', bad: 'Das Fahrrad, dass vor der Tür steht, gehört Tim.', why: 'Ersatzprobe: „welches vor der Tür steht“ → das.' },
            { ok: 'Das Geschenk, das ich dir kaufe, ist klein.', bad: 'Das Geschenk, dass ich dir kaufe, ist klein.', why: 'Relativpronomen zum Neutrum „Geschenk“ wird mit „das“ geschrieben.' },
            { ok: 'Das habe ich nicht gewusst.', bad: 'Dass habe ich nicht gewusst.', why: 'Demonstrativpronomen am Satzanfang: Ersatz „Dieses habe ich nicht gewusst“ zeigt „das“.' }
          ]
        },
        seedQuestions: [
          { type: 'mc', topic: 'Relativpronomen das', prompt: '„Das Buch, ___ du mir empfohlen hast, ist wirklich spannend.“', options: ['das', 'dass', 'daß', 'des'], correct: 0, rule: 'Ersatzprobe mit „welches“ funktioniert → „das“.' }
        ]
      },
      {
        id: 'k7-m03-s2',
        title: 'Unterordnende Konjunktion (dass)',
        subtitle: 'Nebensätze nach Verben des Sagens, Denkens & Fühlens',
        theory: {
          rule: '„dass“ mit Doppel-s ist eine unterordnende Konjunktion. Sie leitet einen Nebensatz ein (oft nach Verben wie sagen, glauben, hoffen, wissen, sich freuen) und schickt das konjugierte Verb ans Ende des Nebensatzes.',
          merksatz: 'Kein „dieses/welches“ möglich + Verb am Nebensatzende = „dass“ mit Doppel-s!',
          probe: 'Frageprobe: Fragt man „Was hoffen wir?“ und der Nebensatz ist die Antwort, schreibe „dass“.',
          signalWords: 'Sagen/Denken/Fühlen: sagen, glauben, hoffen, wissen · Gefühl: froh sein, es freut mich',
          typicalTrap: '„das“ kann an dieser Stelle nie stehen – die Konjunktion ist immer „dass“ mit Doppel-s.',
          examples: [
            { ok: 'Wir hoffen sehr, dass der Zug pünktlich ankommt.', bad: 'Wir hoffen sehr, das der Zug pünktlich ankommt.', why: 'Der Inhaltssatz zu „hoffen“ wird durch die Konjunktion „dass“ eingeleitet.' },
            { ok: 'Ich weiß, dass er heute krank ist.', bad: 'Ich weiß, das er heute krank ist.', why: 'Nach „wissen“ folgt ein Nebensatz mit der Konjunktion „dass“.' },
            { ok: 'Er sagt, dass er morgen kommt.', bad: 'Er sagt, das er morgen kommt.', why: 'Nach „sagen“ leitet „dass“ den indirekten Nebensatz ein.' }
          ]
        },
        seedQuestions: [
          { type: 'mc', topic: 'Konjunktion dass', prompt: '„Wir hoffen sehr, ___ der Zug trotz des Schnees pünktlich ankommt.“', options: ['dass', 'das', 'welches', 'dieses'], correct: 0, rule: 'Unterordnende Konjunktion nach „hoffen“ → „dass“.' }
        ]
      },
      {
        id: 'k7-m03-s3',
        title: 'Kombinationen & Fallen in Satzgefügen',
        subtitle: 'Sätze mit „das, dass“ direkt hintereinander lösen',
        theory: {
          rule: 'In Satzgefügen stehen „das“ und „dass“ oft direkt hintereinander. „dass“ ist immer eine Konjunktion, „das“ dagegen Artikel, Pronomen oder Relativpronomen.',
          merksatz: 'Bei zwei „das/dass“ hintereinander jedes Wort einzeln testen!',
          probe: 'Ersatzprobe: Lässt sich das Wort durch „welches“ ersetzen, schreibe „das“. Sonst – als Verbindung zweier Sätze – „dass“.',
          signalWords: 'dass nach: es freut mich, ich hoffe, er sagt · das nach: Artikel vor Nomen (das Geschenk), Relativ: das Buch, das ich lese',
          typicalTrap: 'Bei zwei Wörtern hintereinander zuerst die Konjunktion „dass“ bestimmen, dann den Artikel „das“ prüfen.',
          examples: [
            { ok: 'Es freut mich, dass dir das Geschenk gefällt.', bad: 'Es freut mich, das dir das Geschenk gefällt.', why: 'Nach „es freut mich“ steht die Konjunktion „dass“; „das“ ist nur der Artikel vor „Geschenk“.' },
            { ok: 'Ich hoffe, dass die Note gut ist.', bad: 'Ich hoffe, das die Note gut ist.', why: 'Inhaltssatz nach „hoffen“ → Konjunktion „dass“, nicht „das“.' },
            { ok: 'Das Buch, das ich lese, ist spannend.', bad: 'Das Buch, dass ich lese, ist spannend.', why: 'Relativpronomen „das“ (ersetzbar durch „welches“), nicht die Konjunktion „dass“.' }
          ]
        },
        seedQuestions: [
          { type: 'gap', topic: 'das vs. dass Mix', prompt: 'Setze „das“ oder „dass“ ein: „Es freut mich, ___ dir das Geschenk gefällt.“', answer: 'dass', rule: 'Nach „es freut mich“ folgt die Konjunktion „dass“.' }
        ]
      }
    ]
  },
  {
    id: 'k7-m04', grade: '7', unit: 'Einheit 1 · Rechtschreibung & Zeichensetzung', icon: '📍',
    title: 'Kommasetzung im Satzgefüge',
    subtitle: 'Nebensätze, Relativsätze & Infinitivgruppen',
    subtopics: [
      {
        id: 'k7-m04-s1',
        title: 'Nebensätze mit Konjunktionen',
        subtitle: 'Vorangestellte, nachgestellte & eingeschobene Nebensätze',
        theory: {
          rule: 'Hauptsatz und Nebensatz werden immer durch ein Komma getrennt. Steht der Nebensatz vorne (z. B. mit „obwohl, weil, wenn, als“), folgt direkt nach dem Komma das konjugierte Verb des Hauptsatzes.',
          merksatz: 'Nebensatz vorne → Komma → Verb des Hauptsatzes!',
          probe: 'Umstellprobe: Steht der Nebensatz vorne, folgt nach dem Komma direkt das Verb des Hauptsatzes.',
          signalWords: 'obwohl, weil, wenn, als, nachdem, während · Das Komma trennt immer Haupt- und Nebensatz',
          typicalTrap: 'Auch ein kurzer Nebensatz braucht das Komma – es fehlt oft nach „wenn“ oder „weil“.',
          examples: [
            { ok: 'Obwohl es regnete, gingen wir spazieren.', bad: 'Obwohl es regnete gingen wir spazieren.', why: 'Das Komma trennt den vorangestellten Nebensatz vom Hauptsatz.' },
            { ok: 'Weil der Bus spät kam, kamen wir zu spät.', bad: 'Weil der Bus spät kam kamen wir zu spät.', why: 'Der vorangestellte Nebensatz mit „weil“ wird durch Komma abgetrennt.' },
            { ok: 'Wenn du Zeit hast, hilfst du mir.', bad: 'Wenn du Zeit hast hilfst du mir.', why: 'Nach dem Nebensatz steht das Komma vor dem Verb „hilfst“.' }
          ]
        },
        seedQuestions: [
          { type: 'words', topic: 'Satzgefüge mit Komma', prompt: 'Bringe den Satz in die richtige Reihenfolge:', words: ['Obwohl', 'es', 'regnete,', 'gingen', 'wir', 'spazieren.'], answer: 'Obwohl es regnete, gingen wir spazieren.', rule: 'Nach dem vorangestellten Nebensatz steht ein Komma vor dem finiten Verb „gingen“.' }
        ]
      },
      {
        id: 'k7-m04-s2',
        title: 'Eingeschobene Relativsätze',
        subtitle: 'Paarige Kommas bei Einschüben erkennen',
        theory: {
          rule: 'Wird ein Relativsatz in einen Hauptsatz eingeschoben, benötigt er zwei Kommas: eines vor dem Relativpronomen und eines am Ende des Relativsatzes (direkt nach seinem Verb).',
          merksatz: 'Ein Einschub braucht vorne UND hinten ein Komma – wie eine Klammer!',
          probe: 'Weglassprobe: Ohne den eingeschobenen Relativsatz bleibt der Hauptsatz vollständig und richtig.',
          signalWords: 'Relativpronomen direkt nach einem Nomen: der, die, das, den, dem · Komma vor dem Pronomen und nach dem Verb',
          typicalTrap: 'Das schließende Komma steht nach dem Verb des Relativsatzes – nicht nach dem Pronomen.',
          examples: [
            { ok: 'Mein Fahrrad, das erst zwei Jahre alt ist, hat einen Platten.', bad: 'Mein Fahrrad, das erst zwei Jahre alt ist hat einen Platten.', why: 'Das schließende Komma nach „ist“ darf nicht fehlen.' },
            { ok: 'Die Lehrerin, die heute krank ist, kommt morgen wieder.', bad: 'Die Lehrerin, die heute krank ist kommt morgen wieder.', why: 'Der Einschub wird nach seinem Verb „ist“ wieder geschlossen.' },
            { ok: 'Der Film, den wir gestern gesehen haben, war lustig.', bad: 'Der Film, den wir gestern gesehen haben war lustig.', why: 'Nach dem Verb „haben“ des Relativsatzes steht das zweite Komma.' }
          ]
        },
        seedQuestions: [
          { type: 'mc', topic: 'Relativsatz Komma', prompt: 'Welcher Satz ist richtig interpunktiert?', options: ['Mein Fahrrad, das erst zwei Jahre alt ist, hat einen Platten.', 'Mein Fahrrad, das erst zwei Jahre alt ist hat einen Platten.', 'Mein Fahrrad das erst zwei Jahre alt ist, hat einen Platten.', 'Mein Fahrrad das erst zwei Jahre alt ist hat einen Platten.'], correct: 0, rule: 'Paarige Kommas schließen den eingeschobenen Relativsatz ein.' }
        ]
      },
      {
        id: 'k7-m04-s3',
        title: 'Erweiterte Infinitivgruppen (zu + Infinitiv)',
        subtitle: 'Pflichtkomma bei „um, ohne, statt, anstatt, außer, als ... zu“',
        theory: {
          rule: 'Infinitivgruppen müssen durch ein Komma abgetrennt werden, wenn sie mit „um, ohne, statt, anstatt, außer, als“ eingeleitet werden oder wenn im Hauptsatz ein Verweiswort („es, daran, darauf“) steht.',
          merksatz: 'Signalwörter „um / ohne / statt / anstatt / außer / als ... zu“ = Komma Pflicht!',
          probe: 'Ersatzprobe: Lässt sich die Gruppe durch „damit“ oder „ohne dass“ / „statt dass“ ersetzen, steht davor ein Komma.',
          signalWords: 'um … zu (Zweck) · ohne … zu (Umstand) · (an)statt … zu (Ersatz) · Verweiswort im Hauptsatz: es, daran, darauf',
          typicalTrap: 'Das Komma gehört vor „um / ohne / statt“ – nicht hinter das „zu“ oder vor das Verb.',
          examples: [
            { ok: 'Lukas trainiert jeden Tag, um eine Medaille zu gewinnen.', bad: 'Lukas trainiert jeden Tag um eine Medaille zu gewinnen.', why: 'Einleitung mit „um ... zu“ verlangt zwingend ein Komma.' },
            { ok: 'Sie verließ den Raum, ohne ein Wort zu sagen.', bad: 'Sie verließ den Raum ohne ein Wort zu sagen.', why: 'Die Gruppe mit „ohne ... zu“ wird durch Komma abgetrennt.' },
            { ok: 'Er nahm den Bus, statt zu Fuß zu gehen.', bad: 'Er nahm den Bus statt zu Fuß zu gehen.', why: 'Auch „statt ... zu“ verlangt das Komma vor der Infinitivgruppe.' }
          ]
        },
        seedQuestions: [
          { type: 'mc', topic: 'Infinitivgruppe', prompt: 'Wo fehlt ein Komma? „Lukas trainiert jeden Tag um beim Turnier eine Medaille zu gewinnen.“', options: ['vor „um“', 'nach „um“', 'vor „eine“', 'Kein Komma nötig'], correct: 0, rule: 'Vor „um ... zu“ steht immer ein Komma.' }
        ]
      },
      {
        id: 'k7-m04-s4',
        title: 'Appositionen & nachgestellte Erläuterungen',
        subtitle: 'Zusätze erkennen und mit Kommas abtrennen',
        theory: {
          rule: 'Ein erläuternder Nachtrag (Apposition) wird mit Kommas abgetrennt: „Ich traf meinen Lehrer, einen Pädagogen, im Park.“ Ein Vergleich mit „wie“ oder „als“ bekommt kein Komma: „schnell wie der Wind“.',
          merksatz: 'Erklärt der Nachtrag ein Nomen näher, trenne ihn mit Komma ab; ein bloßer Vergleich mit „wie“ oder „als“ bekommt kein Komma.',
          probe: 'Klammerprobe: Setze den Zusatz in Klammern. Bleibt der Satz vollständig, gehört er mit Kommas abgetrennt. Vergleichsprobe: Passt „so … wie“, ist kein Komma nötig.',
          signalWords: 'nämlich, und zwar, z. B., d. h., das heißt, besonders',
          typicalTrap: 'Vor „wie“ im Vergleich steht kein Komma („schnell wie der Wind“); Kommas nur bei erläuterndem Nachtrag („Ich mag Obst, z. B. Äpfel.“).',
          examples: [
            { ok: 'Ich traf meinen Lehrer, einen erfahrenen Pädagogen, im Park.', bad: 'Ich traf meinen Lehrer einen erfahrenen Pädagogen im Park.', why: 'Die Apposition erklärt „meinen Lehrer“ und wird beidseitig durch Kommas markiert.' },
            { ok: 'Wir brauchen noch Material, nämlich Pappe und Klebstoff.', bad: 'Wir brauchen noch Material nämlich Pappe und Klebstoff.', why: '„Nämlich“ leitet eine nachgestellte Erläuterung ein.' },
            { ok: 'Der Läufer war schnell wie der Wind.', bad: 'Der Läufer war schnell, wie der Wind.', why: '„Wie der Wind“ ist hier ein Vergleich und kein erläuternder Nachtrag.' }
          ]
        },
        seedQuestions: [
          { type: 'mc', topic: 'Appositionen & Erläuterungen', prompt: 'Welche Zeichensetzung ist richtig?', options: ['Unsere Nachbarin, eine Tierärztin, hilft dem verletzten Igel.', 'Unsere Nachbarin eine Tierärztin, hilft dem verletzten Igel.', 'Unsere Nachbarin, eine Tierärztin hilft dem verletzten Igel.', 'Unsere Nachbarin eine Tierärztin hilft dem verletzten Igel.'], correct: 0, rule: 'Eine eingeschobene Apposition wird durch zwei Kommas eingeschlossen.' },
          { type: 'gap', topic: 'Appositionen & Erläuterungen', prompt: 'Setze das fehlende Komma: „Im Rucksack liegen nur noch Hefte, ___ ein Matheheft und zwei Mappen.“', answer: 'und zwar', rule: '„Und zwar“ leitet eine nachgestellte Erläuterung ein; davor steht ein Komma.' },
          { type: 'words', topic: 'Appositionen & Erläuterungen', prompt: 'Ordne den Satz mit Apposition und Kommas:', words: ['Frau', 'Klein,', 'unsere', 'Klassenlehrerin,', 'begleitet', 'uns', 'ins', 'Museum.'], answer: 'Frau Klein, unsere Klassenlehrerin, begleitet uns ins Museum.', rule: 'Die Apposition „unsere Klassenlehrerin“ steht im gleichen Fall und wird beidseitig abgetrennt.' }
        ]
      },
      {
        id: 'k7-m04-s5',
        title: 'Apostroph',
        subtitle: 'Auslassungen, Genitivformen und typische Apostrophfehler',
        theory: {
          rule: 'Der Apostroph markiert ausgelassene Laute („gibt’s“, „hab’“) oder steht im Genitiv nach s-Laut („Max’ Fahrrad“). Verschmelzungen wie „am, ins, zum“ und der Plural-s haben keinen Apostroph.',
          probe: 'Ausschreibeprobe: Schreibe den Ausdruck aus („gibt es“). Fehlt dabei ein Laut, steht der Apostroph („gibt’s“); sonst nicht.',
          signalWords: 'Auslassung, Genitiv nach s/ß/x/z, Plural-s',
          typicalTrap: 'Kein Apostroph bei „ins, am, zum“ und beim Plural („Handys“, „Fotos“); auch nicht bei „Daniels Buch“.',
          merksatz: 'Apostroph nur bei echter Auslassung oder im Genitiv nach s-Laut; kein Apostroph bei normalen Namensendungen und Plural-s.',
          examples: [
            { ok: 'Gibt’s heute noch Eis?', bad: 'Gibts heute noch Eis?', why: 'Der Apostroph steht für die ausgelassenen Laute von „gibt es“.' },
            { ok: 'Max’ Fahrrad steht im Hof.', bad: 'Max’s Fahrrad steht im Hof.', why: 'Namen auf s-Laut bilden den Genitiv nur mit Apostroph, ohne -s.' },
            { ok: 'Im Laden gibt es neue Handys und Fotos.', bad: 'Im Laden gibt es neue Handy’s und Foto’s.', why: 'Der Plural bekommt im Deutschen keinen Apostroph.' }
          ]
        },
        seedQuestions: [
          { type: 'mc', topic: 'Apostroph', prompt: 'Welche Schreibweise ist korrekt?', options: ['Lukas’ Zimmer ist ordentlich.', 'Lukas’s Zimmer ist ordentlich.', 'Lukas Zimmer’ ist ordentlich.', 'Lukas Zimmer ist ordentlich.'], correct: 0, rule: 'Bei Namen auf s-Laut steht im Genitiv ein Apostroph ohne zusätzliches s.' },
          { type: 'gap', topic: 'Apostroph', prompt: 'Schreibe die übliche Verschmelzung korrekt: „an + das = ___“', answer: 'ans', rule: '„Ans“ ist eine normale Verschmelzung und wird ohne Apostroph geschrieben.' },
          { type: 'words', topic: 'Apostroph', prompt: 'Ordne den Satz mit korrektem Genitiv und Plural:', words: ['Alex’', 'Heft', 'liegt', 'neben', 'den', 'Fotos.'], answer: 'Alex’ Heft liegt neben den Fotos.', rule: 'Nach dem Namen auf x steht im Genitiv ein Apostroph; der Plural „Fotos“ hat keinen.' }
        ]
      }
    ]
  },
  {
    id: 'k7-m05', grade: '7', unit: 'Einheit 2 · Grammatik & Modus', icon: '💬',
    title: 'Konjunktiv I (Indirekte Rede)',
    subtitle: 'Aussagen sachlich wiedergeben & Ersatzformen nutzen',
    subtopics: [
      {
        id: 'k7-m05-s1',
        title: 'Bildung des Konjunktiv I (Präsensstamm + -e)',
        subtitle: 'Besonders 3. Person Singular & das Verb „sein“',
        theory: {
          rule: 'Der Konjunktiv I wird vom Präsensstamm gebildet (-e, -est, -e, -en, -et, -en). Das Verb „sein“ hat in allen Personen eindeutige Formen: ich sei, du seiest, er/sie/es sei, wir seien, ihr seiet, sie seien.',
          merksatz: 'Konjunktiv I = Präsensstamm + -e: er komme, sie habe – nur „sein“ ist eindeutig: er sei!',
          probe: 'Stammprobe: Nimm den Präsensstamm (komm-, hab-) und hänge die Konjunktiv-I-Endung an.',
          signalWords: 'Einleitung: sagt, berichtet, erklärt, meint · Ohne Anführungszeichen in der indirekten Rede',
          typicalTrap: 'Die häufigste Verwechslung: „er sei“ wird zu „er ist“ – der Indikativ ist in der indirekten Rede falsch.',
          examples: [
            { ok: 'Er sagt, er sei morgen im Training.', bad: 'Er sagt, er ist morgen im Training.', why: '„sei“ ist die eindeutige Konjunktiv-I-Form von „sein“.' },
            { ok: 'Sie sagt, sie komme später.', bad: 'Sie sagt, sie kommt später.', why: 'Konjunktiv I von „kommen“ in der 3. Person Singular ist „komme“, nicht „kommt“.' },
            { ok: 'Er meint, wir seien zu spät.', bad: 'Er meint, wir sind zu spät.', why: 'Konjunktiv I von „sein“ in der 1. Person Plural lautet „seien“.' }
          ]
        },
        seedQuestions: [
          { type: 'mc', topic: 'Konjunktiv I', prompt: 'Direkt: „Ich bin morgen im Training.“ → Er sagt, er ___ morgen im Training.', options: ['sei', 'ist', 'wäre', 'seid'], correct: 0, rule: 'Konjunktiv I von „sein“ in der 3. Person Singular lautet „sei“.' }
        ]
      },
      {
        id: 'k7-m05-s2',
        title: 'Ersatzform mit Konjunktiv II',
        subtitle: 'Wenn Konjunktiv I und Indikativ gleich klingen',
        theory: {
          rule: 'Ist die Konjunktiv-I-Form identisch mit dem Indikativ (z. B. „sie kommen“), weicht man auf den Konjunktiv II aus („sie kämen“).',
          merksatz: 'Klingt Konjunktiv I wie Indikativ → Ersatz durch Konjunktiv II (kommen → kämen)!',
          probe: 'Gleichklang-Probe: Vergleiche die Konjunktiv-I-Form mit dem Präsens – sind sie gleich, nimm den Konjunktiv II.',
          signalWords: 'Häufig betroffen: „wir / sie / ihr“ im Plural · Verben wie kommen, gehen, haben',
          typicalTrap: 'Ein Satz mit „sie kommen“ bleibt Indikativ – erst die Ersatzform „kämen“ macht ihn zur indirekten Rede.',
          examples: [
            { ok: 'Sie berichten, sie kämen pünktlich.', bad: 'Sie berichten, sie kommen pünktlich.', why: '„kommen“ ist Indikativ und Konjunktiv I zugleich → Ersatzform „kämen“.' },
            { ok: 'Die Gäste sagen, sie hätten Hunger.', bad: 'Die Gäste sagen, sie haben Hunger.', why: '„haben“ ist im Plural identisch mit dem Indikativ → Ersatzform „hätten“.' },
            { ok: 'Die Kinder erzählen, sie gingen früh schlafen.', bad: 'Die Kinder erzählen, sie gehen früh schlafen.', why: '„gehen“ ist im Plural gleich → Ersatzform „gingen“.' }
          ]
        },
        seedQuestions: [
          { type: 'mc', topic: 'Ersatzform', prompt: 'Direkt: „Wir kommen pünktlich.“ → Sie berichten, sie ___ pünktlich.', options: ['kämen (Ersatzform Konjunktiv II)', 'kommen (Indikativ)', 'gekommen', 'kam'], correct: 0, rule: 'Bei Formgleichheit mit dem Indikativ nutzt man den Konjunktiv II („kämen“).' }
        ]
      },
      {
        id: 'k7-m05-s3',
        title: 'Indirekte Rede in Berichten & Inhaltsangaben',
        subtitle: 'Vergangenheit mit „habe / sei + Partizip II“',
        theory: {
          rule: 'Für die Vergangenheit in der indirekten Rede gibt es nur eine Form: Konjunktiv I von haben/sein + Partizip II (er habe gesagt, sie sei gekommen).',
          merksatz: 'Vergangenheit in der indirekten Rede = sei / habe + Partizip II!',
          probe: 'Zeitprobe: Steht im Originaltext „hat / ist + Partizip II“, lautet der Bericht „habe / sei + Partizip II“.',
          signalWords: 'erklärt, berichtet, sagt, meint · Vergangenheit: „hat gesagt“ → „habe gesagt“',
          typicalTrap: 'Aus der Vorlage übernimmt man nie „hat“ oder „ist“ – in der indirekten Rede steht immer der Konjunktiv I.',
          examples: [
            { ok: 'Die Trainerin erklärt, sie habe einen neuen Plan.', bad: 'Die Trainerin erklärt, sie hat einen neuen Plan.', why: 'Indirekte Rede verlangt „habe“ statt „hat“.' },
            { ok: 'Er berichtet, er sei spät nach Hause gekommen.', bad: 'Er berichtet, er ist spät nach Hause gekommen.', why: '„sei + Partizip II“ bildet im Konjunktiv I die Vergangenheit mit „sein“.' }
          ]
        },
        seedQuestions: [
          { type: 'gap', topic: 'Konjunktiv I haben', prompt: 'Ergänze den Konjunktiv I: „Die Trainerin erklärt, sie ___ einen neuen Plan.“', answer: 'habe', rule: '3. Person Singular Konjunktiv I von „haben“ = „habe“.' }
        ]
      }
    ]
  },
  {
    id: 'k7-m06', grade: '7', unit: 'Einheit 2 · Grammatik & Modus', icon: '💭',
    title: 'Konjunktiv II (Irrealis & Wünsche)',
    subtitle: 'Unwirkliche Bedingungen & höfliche Bitten',
    subtopics: [
      {
        id: 'k7-m06-s1',
        title: 'Starke Verben mit Umlaut (hätte, wäre, käme, wüsste)',
        subtitle: 'Ableitung vom Präteritumstamm',
        theory: {
          rule: 'Starke Verben mit a, o, u im Präteritumstamm erhalten einen Umlaut (ä, ö, ü) und die Endung -e: hatte → hätte, war → wäre, kam → käme, wusste → wüsste.',
          merksatz: 'Präteritumstamm + Umlaut (ä, ö, ü) + -e = echter Konjunktiv II!',
          probe: 'Präteritum-Probe: Bilde das Präteritum – hat der Stamm a, o oder u, kommt der Umlaut hinzu (hatte → hätte).',
          signalWords: 'wenn doch nur … · hätte ich, wäre er, käme sie · Wunsch ohne Wirklichkeit',
          typicalTrap: 'Die Präteritumform „war, kam, wusste“ wirkt im Wunsch falsch – der Umlaut macht den Konjunktiv II.',
          examples: [
            { ok: 'Wenn er das doch nur wüsste!', bad: 'Wenn er das doch nur wusste!', why: 'wusste (Präteritum) → wüsste (Konjunktiv II) für einen unerfüllbaren Wunsch.' },
            { ok: 'Wenn es doch nur wärmer wäre!', bad: 'Wenn es doch nur wärmer war!', why: 'war → wäre: Der Umlaut macht aus dem Präteritum den Irrealis.' },
            { ok: 'Wenn er doch nur käme!', bad: 'Wenn er doch nur kam!', why: 'kam → käme: Ohne Umlaut bliebe es bei der Vergangenheit.' }
          ]
        },
        seedQuestions: [
          { type: 'mc', topic: 'Starke Verben Konjunktiv II', prompt: '„Wenn er das doch nur ___ !“ (wissen)', options: ['wüsste', 'wusste', 'weiß', 'wisse'], correct: 0, rule: 'Präteritum „wusste“ erhält Umlaut → „wüsste“.' }
        ]
      },
      {
        id: 'k7-m06-s2',
        title: '„würde“-Umschreibung vs. Originalform',
        subtitle: 'Wann „würde + Infinitiv“ sinnvoll ist',
        theory: {
          rule: 'Bei schwachen Verben nutzt man „würde + Infinitiv“ („ich würde lernen“). Bei „sein, haben“ und den Modalverben (könnte, müsste, dürfte) verwendet man immer die direkte Form.',
          merksatz: 'Bei „sein, haben, können, müssen“ niemals „würde“ benutzen – sondern wäre, hätte, könnte, müsste!',
          probe: 'Originalform-Probe: Gibt es eine Konjunktiv-II-Form von „sein, haben“ oder einem Modalverb, nimm sie statt „würde“.',
          signalWords: '„würde + Infinitiv“ bei schwachen Verben: lernen, spielen, kaufen · Originalform: wäre, hätte, könnte, müsste',
          typicalTrap: 'Vermeide „würde sein“ und „würde haben“ – die Originalform wäre / hätte ist korrekt und kürzer.',
          examples: [
            { ok: 'Wenn ich mehr Zeit hätte, würde ich noch lesen.', bad: 'Wenn ich mehr Zeit haben würde, würde ich noch lesen.', why: 'Bei „haben“ gilt die Originalform „hätte“, nicht „haben würde“.' },
            { ok: 'Wenn wir Geld hätten, würden wir reisen.', bad: 'Wenn wir Geld hätten, werden wir reisen.', why: '„würden“ kennzeichnet den Irrealis; „werden“ wäre ein Futur im Indikativ.' },
            { ok: 'Ich würde gern helfen, wenn ich Zeit hätte.', bad: 'Ich werde gern helfen, wenn ich Zeit hätte.', why: '„würde helfen“ ist die Umschreibung im Irrealis; „werde“ ist Futur.' }
          ]
        },
        seedQuestions: [
          { type: 'mc', topic: 'würde vs. Originalform', prompt: '„Wenn ich mehr Zeit ___, ___ ich noch ein Buch lesen.“', options: ['hätte / würde', 'hatte / werde', 'habe / will', 'hätte / werde'], correct: 0, rule: '„hätte“ (Originalform) + „würde lesen“ (Umschreibung).' }
        ]
      },
      {
        id: 'k7-m06-s3',
        title: 'Irreale Wunsch- und Bedingungssätze',
        subtitle: 'Satzbau mit und ohne „wenn“',
        theory: {
          rule: 'Steht „Wenn“ am Anfang eines irrealen Wunschsatzes, steht das Verb am Ende („Wenn doch schon Wochenende wäre!“). Fällt „Wenn“ weg, rutscht das Verb an Position 1 („Wäre doch schon Wochenende!“).',
          merksatz: 'Mit „Wenn“ → Verb am Ende. Ohne „Wenn“ → Verb an Position 1!',
          probe: 'Konjunktivprobe: Ist der Wunsch unwirklich? Dann Konjunktiv II („wäre, hätte, käme“), nicht Präteritum oder Präsens.',
          signalWords: 'doch, nur, wenn doch, Wäre/Käme am Satzanfang',
          typicalTrap: 'Formen wie „war, habe, kam“ wirken wie Realität oder Vergangenheit; im irrealen Wunschsatz gilt immer Konjunktiv II.',
          examples: [
            { ok: 'Wenn doch schon Wochenende wäre!', bad: 'Wenn doch schon Wochenende war!', why: 'Unwirklicher Wunsch verlangt Konjunktiv II („wäre“).' },
            { ok: 'Wenn ich doch nur mehr Zeit hätte!', bad: 'Wenn ich doch nur mehr Zeit habe!', why: 'Der Wunsch ist unwirklich, daher „hätte“ statt „habe“.' },
            { ok: 'Käme doch endlich der Sommer!', bad: 'Kam doch endlich der Sommer!', why: 'Ohne „wenn“ steht das Verb an Position 1 im Konjunktiv II („käme“).' }
          ]
        },
        seedQuestions: [
          { type: 'words', topic: 'Irrealer Wunschsatz', prompt: 'Bilde einen korrekten irrealen Wunschsatz:', words: ['Wenn', 'doch', 'schon', 'Wochenende', 'wäre!'], answer: 'Wenn doch schon Wochenende wäre!', rule: 'Nebensatz mit „Wenn“ + Modalpartikel „doch“ + Verb „wäre“ am Ende.' }
        ]
      },
      {
        id: 'k7-m06-s4',
        title: 'Modalverben & Modalität',
        subtitle: 'Können, müssen, dürfen, sollen, wollen und mögen',
        theory: {
          rule: 'Modalverben (können, müssen, dürfen, sollen, wollen, mögen) verändern die Aussage des Vollverbs, das im Infinitiv am Satzende steht. Sie drücken Fähigkeit, Pflicht, Erlaubnis, Auftrag, Absicht, Wunsch oder Vermutung aus.',
          merksatz: 'Nicht müssen = keine Pflicht; nicht dürfen = verboten. In der 3. Person Singular kein -t, im Präteritum kein Umlaut.',
          probe: 'Probe: Das Vollverb steht im Infinitiv am Satzende („Du musst heute nicht mitkommen“). Im Perfekt mit zwei Infinitiven steht der Ersatzinfinitiv („hat ... arbeiten müssen“), nicht „gemusst“.',
          signalWords: 'müssen = Pflicht · nicht müssen = keine Pflicht · nicht dürfen = Verbot · dürfen = Erlaubnis · können = Fähigkeit · sollen = Auftrag, Rat, Gerücht · wollen = Absicht · mögen / möchten = Wunsch · Vermutung: müssen / sollen · Präteritum ohne Umlaut: konnte, musste, durfte, sollte, wollte, mochte',
          typicalTrap: 'Typischer Fehler: „er kannt“ / „sie musst“ – in der 3. Person Singular Präsens hat das Modalverb kein -t.',
          examples: [
            { ok: 'Du musst heute nicht mitkommen. (Es ist freiwillig.)', bad: 'Du darfst heute nicht mitkommen. (Es ist freiwillig.)', why: '„Nicht müssen“ hebt eine Pflicht auf; „nicht dürfen“ verbietet die Handlung.' },
            { ok: 'Mia kann gut schwimmen; Ben muss jetzt los.', bad: 'Mia kannt gut schwimmen; Ben musst jetzt los.', why: 'Im Präsens steht bei er / sie / es kein -t am Modalverb.' },
            { ok: 'Früher durfte Tom länger aufbleiben.', bad: 'Früher dürft Tom länger aufbleiben.', why: 'Präteritum von „dürfen“ lautet „durfte“ – ohne Umlaut.' },
            { ok: 'Er hat gestern länger arbeiten müssen.', bad: 'Er hat gestern länger arbeiten gemusst.', why: 'Bei Modalverb + Vollverb verwendet das Perfekt den Ersatzinfinitiv.' }
          ]
        },
        seedQuestions: [
          { type: 'mc', topic: 'Modalverben', prompt: 'Was bedeutet „Du musst morgen nicht kommen“?', options: ['Du bist nicht verpflichtet zu kommen.', 'Du darfst auf keinen Fall kommen.', 'Du kannst nicht kommen.', 'Du sollst unbedingt kommen.'], correct: 0, rule: '„Nicht müssen“ bedeutet, dass keine Pflicht besteht.' },
          { type: 'gap', topic: 'Modalverben', prompt: 'Setze das Modalverb im Präteritum ein: „Als Kind ___ (dürfen) ich länger draußen spielen.“', answer: 'durfte', rule: 'Präteritum von „dürfen“ ist „durfte“ und hat keinen Umlaut.' },
          { type: 'words', topic: 'Modalverben', prompt: 'Ordne den Perfektsatz mit Ersatzinfinitiv:', words: ['Wir', 'haben', 'länger', 'bleiben', 'dürfen.'], answer: 'Wir haben länger bleiben dürfen.', rule: 'Im Perfekt mit Modalverb + Vollverb steht der Ersatzinfinitiv „dürfen“.' }
        ]
      }
    ]
  },
  {
    id: 'k7-m07', grade: '7', unit: 'Einheit 2 · Grammatik & Modus', icon: '⚙️',
    title: 'Aktiv und Vorgangspassiv',
    subtitle: 'Handlungen in den Mittelpunkt stellen (werden + Partizip II)',
    subtopics: [
      {
        id: 'k7-m07-s1',
        title: 'Umformung vom Aktiv ins Vorgangspassiv',
        subtitle: 'Akkusativobjekt wird zum Subjekt + Täterangabe (von / durch)',
        theory: {
          rule: 'Bei der Umformung ins Vorgangspassiv wird das Akkusativobjekt des Aktivsatzes zum neuen Subjekt. Das bisherige Subjekt kann mit „von“ (Personen) oder „durch“ (Ursachen/Mittel) ergänzt werden.',
          merksatz: 'Akkusativobjekt → Subjekt; Prädikat → konjugiertes „werden“ + Partizip II!',
          probe: 'Probe: Das Akkusativobjekt des Aktivsatzes wird zum Subjekt im Nominativ; das alte Subjekt entfällt oder steht mit „von“ + Dativ (Personen) bzw. „durch“ + Akkusativ (Ursachen).',
          signalWords: 'Täter (Person): von + Dativ („vom Hausmeister“) · Ursache oder Mittel: durch + Akkusativ („durch den Sturm“)',
          typicalTrap: 'Typischer Fehler: Das Akkusativobjekt bleibt im Akkusativ („den Fenster“) – als Subjekt steht es im Nominativ („das Fenster“).',
          examples: [
            { ok: 'Das Fenster wird vom Hausmeister repariert.', bad: 'Das Fenster wird vom Hausmeister reparieren.', why: 'Im Vorgangspassiv steht das Partizip II („repariert“), nicht der Infinitiv.' },
            { ok: 'Das Auto wird von Lena gewaschen.', bad: 'Den Auto wird von Lena gewaschen.', why: 'Das Akkusativobjekt wird zum Nominativ-Subjekt: „das Auto“, nicht „den Auto“.' },
            { ok: 'Das Essen wird von der Mutter gekocht.', bad: 'Das Essen wird von die Mutter gekocht.', why: 'Die Täterangabe steht nach „von“ im Dativ: „von der Mutter“.' }
          ]
        },
        seedQuestions: [
          { type: 'mc', topic: 'Vorgangspassiv Präsens', prompt: 'Forme ins Vorgangspassiv um: „Der Hausmeister repariert das Fenster.“', options: ['Das Fenster wird vom Hausmeister repariert.', 'Das Fenster wurde vom Hausmeister repariert.', 'Das Fenster ist repariert.', 'Der Hausmeister wird das Fenster reparieren.'], correct: 0, rule: 'Akkusativobjekt „das Fenster“ wird Subjekt + „wird repariert“.' }
        ]
      },
      {
        id: 'k7-m07-s2',
        title: 'Zeitformen des Vorgangspassivs',
        subtitle: 'Präsens, Präteritum, Perfekt & Futur I im Passiv',
        theory: {
          rule: 'Präsens (wird gebaut), Präteritum (wurde gebaut), Perfekt (ist gebaut worden – ohne ge-!), Plusquamperfekt (war gebaut worden), Futur I (wird gebaut werden).',
          merksatz: 'Im Passiv Perfekt heißt es immer „ist ... worden“ (niemals „geworden“)!',
          probe: 'Probe: Das Hilfsverb „werden“ zeigt die Zeitform; das Partizip II steht immer hinten. Beim Perfekt wird „werden“ zu „worden“, beim Futur I bleibt es als Infinitiv „werden“.',
          signalWords: 'Präsens: wird + Partizip II · Präteritum: wurde + Partizip II · Perfekt: ist ... worden · Plusquamperfekt: war ... worden · Futur I: wird ... werden',
          typicalTrap: 'Typischer Fehler: „ist ... geworden“ – im Passiv falsch, richtig ist „ist ... worden“.',
          examples: [
            { ok: 'Die Brücke wurde im letzten Jahr gebaut.', bad: 'Die Brücke wird im letzten Jahr gebaut.', why: 'Vergangenheit (Präteritum) = „wurde“ + Partizip II.' },
            { ok: 'Die Brücke ist im letzten Jahr gebaut worden.', bad: 'Die Brücke ist im letzten Jahr gebaut geworden.', why: 'Das Passiv-Perfekt lautet „ist ... worden“; das Partizip von „werden“ ist „worden“, nicht „geworden“.' },
            { ok: 'Das Haus wird im nächsten Jahr gebaut werden.', bad: 'Das Haus wird im nächsten Jahr gebaut worden.', why: 'Das Futur-I-Passiv endet auf den Infinitiv „werden“, nicht auf „worden“.' }
          ]
        },
        seedQuestions: [
          { type: 'mc', topic: 'Passiv Zeitformen', prompt: 'Welche Zeitform liegt vor? „Die Brücke wurde im letzten Jahr gebaut.“', options: ['Vorgangspassiv Präteritum', 'Vorgangspassiv Präsens', 'Vorgangspassiv Perfekt', 'Aktiv Präteritum'], correct: 0, rule: '„wurde“ + Partizip II = Vorgangspassiv Präteritum.' }
        ]
      },
      {
        id: 'k7-m07-s3',
        title: 'Unpersönliches Passiv & Zustandspassiv',
        subtitle: 'Verben ohne Akkusativobjekt & Ergebnis einer Handlung',
        theory: {
          rule: 'Ohne Akkusativobjekt bildet man das unpersönliche Passiv („In der Bibliothek wird leise gesprochen“). Das Zustandspassiv („Das Fenster ist geöffnet“) beschreibt das fertige Ergebnis.',
          merksatz: 'werden + Partizip II = Vorgang. sein + Partizip II = Zustand.',
          probe: 'Probe: Gibt es kein Akkusativobjekt, das Subjekt werden kann? Dann unpersönliches Passiv mit „es“ bzw. ohne Subjekt („Es wird gesprochen“). Beschreibt der Satz den fertigen Zustand? Dann Zustandspassiv mit „sein“.',
          signalWords: 'Vorgang (werden + Partizip II): wird gesprochen, wird gearbeitet · Zustand (sein + Partizip II): ist geöffnet, ist geschlossen',
          typicalTrap: 'Vorsicht: Verben mit Dativobjekt (helfen, danken) bilden nur unpersönlich: „Dem Kind wird geholfen“.',
          examples: [
            { ok: 'In der Bibliothek wird leise gesprochen.', bad: 'In der Bibliothek sind leise gesprochen.', why: 'Unpersönliches Vorgangspassiv im Singular: „wird gesprochen“.' },
            { ok: 'Das Fenster ist schon geöffnet.', bad: 'Das Fenster wird schon geöffnet.', why: 'Zustandspassiv („ist geöffnet“) beschreibt das Ergebnis; „wird geöffnet“ wäre ein laufender Vorgang.' },
            { ok: 'Dem Kind wird geholfen.', bad: 'Das Kind wird geholfen.', why: 'Das Verb „helfen“ verlangt den Dativ; das Dativobjekt bleibt im Dativ und wird nicht zum Subjekt.' }
          ]
        },
        seedQuestions: [
          { type: 'gap', topic: 'Unpersönliches Passiv', prompt: 'Ergänze das fehlende Hilfsverb: „In der Bibliothek ___ leise gesprochen.“', answer: 'wird', rule: 'Unpersönliches Vorgangspassiv im Präsens: „wird gesprochen“.' }
        ]
      }
    ]
  },
  {
    id: 'k7-m08', grade: '7', unit: 'Einheit 2 · Grammatik & Modus', icon: '🧩',
    title: 'Adverbialsätze bestimmen',
    subtitle: 'Kausal-, Konzessiv-, Konsekutiv-, Final- & Temporalsätze',
    subtopics: [
      {
        id: 'k7-m08-s1',
        title: 'Kausal- und Konzessivsätze (Grund vs. Gegengrund)',
        subtitle: 'weil, da vs. obwohl, obgleich, wenngleich',
        theory: {
          rule: 'Kausalsatz („weil, da“) nennt den Grund (Warum?). Konzessivsatz („obwohl, obgleich“) nennt einen Gegengrund (Trotz welchen Umstands?).',
          merksatz: '„weil / da“ = Grund (Kausal). „obwohl“ = Gegengrund / trotzdem (Konzessiv)!',
          probe: 'Frageprobe: „Warum?“ → Kausal (weil, da). „Trotz welchen Umstands?“ → Konzessiv (obwohl, obgleich, wenngleich).',
          signalWords: 'Kausal: weil, da (Grund) · Konzessiv: obwohl, obgleich, wenngleich (Gegengrund) · Adverb im Hauptsatz: trotzdem, dennoch',
          typicalTrap: 'Verwechslung „trotzdem“ (Adverb im Hauptsatz) und „obwohl“ (Konjunktion, Nebensatz mit Verb am Ende).',
          examples: [
            { ok: 'Obwohl der Berg steil war, erreichten wir den Gipfel.', bad: 'Weil der Berg steil war, erreichten wir den Gipfel.', why: 'Steilheit spricht gegen den Aufstieg, trotzdem geschafft → Konzessivsatz.' },
            { ok: 'Wir blieben zu Hause, weil es regnete.', bad: 'Wir blieben zu Hause, obwohl es regnete.', why: 'Der Regen ist der Grund → Kausalsatz mit „weil“; „obwohl“ würde einen Gegengrund nennen.' },
            { ok: 'Der Berg war steil, trotzdem erreichten wir den Gipfel.', bad: 'Der Berg war steil, obwohl erreichten wir den Gipfel.', why: '„trotzdem“ ist ein Adverb im Hauptsatz (Verb auf Position 2); „obwohl“ leitet einen Nebensatz mit Verb am Ende ein.' }
          ]
        },
        seedQuestions: [
          { type: 'mc', topic: 'Konzessivsatz', prompt: 'Welche Art von Adverbialsatz ist markiert? „Obwohl der Berg steil war, erreichten wir den Gipfel.“', options: ['Konzessivsatz (Gegengrund)', 'Kausalsatz (Grund)', 'Finalsatz (Zweck/Absicht)', 'Temporalsatz (Zeit)'], correct: 0, rule: '„obwohl“ leitet einen Konzessivsatz (Gegengrund) ein.' }
        ]
      },
      {
        id: 'k7-m08-s2',
        title: 'Final- und Konsekutivsätze (Absicht vs. Folge)',
        subtitle: 'damit / um ... zu vs. sodass / so ..., dass',
        theory: {
          rule: 'Finalsatz („damit, um ... zu“) drückt eine Absicht/ein Ziel aus (Wozu?). Konsekutivsatz („sodass, so ..., dass“) beschreibt die tatsächliche Folge (Mit welcher Folge?).',
          merksatz: 'Absicht = Final („damit“). Ergebnis / Wirkung = Konsekutiv („sodass“)!',
          probe: 'Frageprobe: „Wozu?“ → Final (damit, um ... zu). „Mit welcher Folge?“ → Konsekutiv (so ... dass, sodass). „um ... zu“ nur bei gleichem Subjekt.',
          signalWords: 'Final (Absicht): damit, um ... zu · Konsekutiv (Folge): so ... dass, sodass',
          typicalTrap: 'Schreibung: „sodass“ schreibt man zusammen; „dass“ hat -ss- (nicht „das“).',
          examples: [
            { ok: 'Lena lernt Vokabeln, damit sie gut sprechen kann.', bad: 'Lena lernt Vokabeln, sodass sie gut sprechen kann.', why: 'Gezielte Absicht → Finalsatz.' },
            { ok: 'Lena lernt Vokabeln, um gut zu sprechen.', bad: 'Lena lernt Vokabeln, um gut sprechen.', why: 'Bei „um“ + Infinitiv gehört „zu“ dazu („um ... zu“, gleiches Subjekt).' },
            { ok: 'Es regnete so stark, dass die Straße überflutet war.', bad: 'Es regnete so stark, damit die Straße überflutet war.', why: 'Die Überflutung ist die Folge des Regens → Konsekutivsatz mit „so ... dass“; „damit“ würde eine Absicht nennen.' }
          ]
        },
        seedQuestions: [
          { type: 'mc', topic: 'Finalsatz', prompt: '„Lena lernt Vokabeln, damit sie im Austausch gut sprechen kann.“ Welcher Nebensatz liegt vor?', options: ['Finalsatz', 'Konsekutivsatz', 'Modalsatz', 'Kausalsatz'], correct: 0, rule: 'Frage: „Wozu lernt sie?“ → Finalsatz mit „damit“.' }
        ]
      },
      {
        id: 'k7-m08-s3',
        title: 'Temporal-, Konditional- und Modalsätze',
        subtitle: 'Zeit (als/wenn/nachdem), Bedingung (falls) & Art und Weise (indem)',
        theory: {
          rule: 'Temporalsätze bestimmen die Zeit (als, wenn, nachdem), Konditionalsätze eine Bedingung (falls, wenn) und Modalsätze die Art und Weise (indem).',
          merksatz: 'Einmalig in der Vergangenheit = „als“. Mehrmals oder Gegenwart/Zukunft = „wenn“!',
          probe: 'Frageprobe: „Wann?“ → Temporal (als, wenn, nachdem). „Unter welcher Bedingung?“ → Konditional (falls, wenn). „Auf welche Art und Weise?“ → Modal (indem).',
          signalWords: 'Temporal: als (einmalig, Vergangenheit), wenn (Gegenwart, Zukunft, wiederholt), nachdem (Reihenfolge) · Konditional: falls, wenn · Modal: indem',
          typicalTrap: '„wenn“ kann Temporal- oder Konditionalsatz sein – entscheidend ist die Frage: Zeit oder Bedingung?',
          examples: [
            { ok: 'Als ich gestern ankam, regnete es.', bad: 'Wenn ich gestern ankam, regnete es.', why: 'Einmaliges Ereignis in der Vergangenheit → Temporalsatz mit „als“.' },
            { ok: 'Falls du Zeit hast, kommst du mit.', bad: 'Als du Zeit hast, kommst du mit.', why: 'Eine Bedingung drückt man mit „falls“ aus (Konditionalsatz); „als“ gehört nur zu einmaligen Ereignissen in der Vergangenheit.' },
            { ok: 'Man lernt Wörter, indem man sie laut liest.', bad: 'Man lernt Wörter, nachdem man sie laut liest.', why: '„indem“ nennt die Art und Weise (Modalsatz); „nachdem“ nennt die zeitliche Reihenfolge.' }
          ]
        },
        seedQuestions: [
          { type: 'gap', topic: 'Temporalsatz als vs. wenn', prompt: 'Setze „als“ oder „wenn“ ein: „___ ich gestern nach Hause kam, lag schon Schnee.“', answer: 'Als', altAnswers: ['als'], rule: 'Einmaliges Ereignis in der Vergangenheit → „Als“.' }
        ]
      }
    ]
  },
  {
    id: 'k7-m09', grade: '7', unit: 'Einheit 3 · Texte & Argumentation', icon: '🏗️',
    title: 'Gliedsätze & Satzgefüge',
    subtitle: 'Subjekt-, Objekt- und Attributsätze erkennen',
    subtopics: [
      {
        id: 'k7-m09-s1',
        title: 'Subjektsätze erkennen',
        subtitle: 'Der Nebensatz vertritt das Subjekt (Wer oder was?)',
        theory: {
          rule: 'Ein Subjektsatz übernimmt die Funktion des Subjekts und antwortet auf „Wer oder was?“. Er wird oft durch „wer, was, dass, ob“ eingeleitet.',
          merksatz: 'Ersetze den Nebensatz durch „es / das“ – ist es das Subjekt, hast du einen Subjektsatz!',
          examples: [
            { ok: 'Wer zuletzt lacht, lacht am besten.', bad: 'Wer zuletzt lacht lacht am besten.', why: 'Nach einem Subjektsatz am Satzanfang steht ein Komma, das Nebensatz und Hauptsatz trennt.' },
            { ok: 'Ob der Zug pünktlich kommt, ist ungewiss.', bad: 'Ob der Zug pünktlich kommt, sind ungewiss.', why: 'Der Subjektsatz wirkt wie ein einzelnes Subjekt, daher steht das Verb im Singular („ist“).' },
            { ok: 'Dass du bestanden hast, freut mich.', bad: 'Dass du bestanden hast, freust mich.', why: 'Das Verb richtet sich nach dem Subjektsatz in der 3. Person Singular („freut“), nicht nach „du“.' }
          ],
          probe: 'Ersatzprobe: Ersetze den Nebensatz durch „das“. Passt „Das“ als Subjekt („Das ist sicher.“), liegt ein Subjektsatz vor.',
          signalWords: 'wer, was, ob, dass am Satzanfang; Hauptsatzverben wie „ist“, „wird“, „freut“, „gefällt“',
          typicalTrap: 'Ein Subjektsatz steht oft vorne; nach einem Verb wie „weiß“ ist derselbe dass-Satz dagegen ein Objektsatz („Ich weiß, dass er kommt.“).'
        },
        seedQuestions: [
          { type: 'mc', topic: 'Subjektsatz', prompt: '„Wer zuletzt lacht, lacht am besten.“ Welche Funktion hat der Nebensatz?', options: ['Subjektsatz (Wer oder was lacht am besten?)', 'Objektsatz', 'Attributsatz', 'Finalsatz'], correct: 0, rule: 'Frage: „Wer oder was?“ → Subjektsatz.' }
        ]
      },
      {
        id: 'k7-m09-s2',
        title: 'Objektsätze erkennen',
        subtitle: 'Der Nebensatz ersetzt ein Objekt (Wen oder was? / Wem?)',
        theory: {
          rule: 'Ein Objektsatz ersetzt ein Objekt des Hauptsatzes (meist Akkusativobjekt: „Wen oder was?“). Er wird durch „dass“, „ob“ oder ein w-Wort eingeleitet.',
          merksatz: 'Frage nach dem Nebensatz mit „Wen oder was?“ → Objektsatz!',
          examples: [
            { ok: 'Alle wissen, dass Wasser bei 100 °C kocht.', bad: 'Alle wissen dass Wasser bei 100 °C kocht.', why: 'Vor einem dass-Satz steht immer ein Komma.' },
            { ok: 'Ich hoffe, dass du morgen kommst.', bad: 'Ich hoffe, das du morgen kommst.', why: 'Konjunktion „dass“ mit -ss; „das“ ist Artikel oder Pronomen.' },
            { ok: 'Er weiß, wann der Zug abfährt.', bad: 'Er weiß, wann der Zug abfahrt.', why: 'Richtige Verbform: „abfährt“ (3. Person Singular).' }
          ],
          probe: 'Ersatzprobe: Ersetze den Nebensatz durch „das“ oder „es“ (Alle wissen das.). Passt das Wort an die Stelle eines Objekts, ist es ein Objektsatz.',
          signalWords: 'dass, ob, w-Wörter (wer, was, wo, wann, wie) nach Verben wie wissen, sagen, glauben, fragen',
          typicalTrap: 'Ein dass-Satz am Satzanfang ist oft Subjektsatz („Dass er kommt, ist sicher.“) – nicht verwechseln!'
        },
        seedQuestions: [
          { type: 'mc', topic: 'Objektsatz', prompt: 'Welche Satzgliedfunktion übernimmt der Nebensatz? „Alle wissen, dass Wasser bei 100 °C kocht.“', options: ['Objektsatz (Wen oder was wissen alle?)', 'Subjektsatz', 'Attributsatz', 'Temporalsatz'], correct: 0, rule: 'Frage: „Wen oder was wissen alle?“ → Objektsatz.' }
        ]
      },
      {
        id: 'k7-m09-s3',
        title: 'Attributsätze erkennen',
        subtitle: 'Der Nebensatz beschreibt ein Nomen näher (Welcher?)',
        theory: {
          rule: 'Ein Attributsatz beschreibt genauer ein einzelnes Nomen des Hauptsatzes und antwortet auf „Welcher / Welche / Welches?“. Er ist meist ein Relativsatz oder ein dass-Satz nach einem Nomen.',
          merksatz: 'Bezieht sich der Nebensatz auf ein einzelnes Nomen („die Hoffnung, dass...“), ist es ein Attributsatz!',
          examples: [
            { ok: 'Die Hoffnung, dass das Wetter besser wird, gaben wir nicht auf.', bad: 'Die Hoffnung dass das Wetter besser wird, gaben wir nicht auf.', why: 'Ein eingeschobener Nebensatz wird mit Komma abgetrennt; hier fehlt das Komma vor „dass“.' },
            { ok: 'Das Kind, das im Garten spielt, ist mein Bruder.', bad: 'Das Kind, das im Garten spielt ist mein Bruder.', why: 'Der Relativsatz wird vorne und hinten durch Kommas eingeschlossen.' },
            { ok: 'Der Gedanke, dass er gewinnt, macht mich froh.', bad: 'Der Gedanke, das er gewinnt, macht mich froh.', why: 'Die Konjunktion heißt „dass“ mit doppeltem s; „das“ ist Artikel oder Pronomen.' }
          ],
          probe: 'Fragetest: Frage nach dem Bezugsnomen im Hauptsatz („Welche Hoffnung?“). Ist der Nebensatz eine nähere Bestimmung genau dieses Nomens, ist er ein Attributsatz.',
          signalWords: 'Relativpronomen (der, die, das, welcher) oder dass nach einem Nomen wie Hoffnung, Gedanke, Angst, Nachricht',
          typicalTrap: 'Ein dass-Satz nach einem Verb (Ich glaube, dass …) ist Objektsatz, nach einem Nomen (die Hoffnung, dass …) dagegen Attributsatz.'
        },
        seedQuestions: [
          { type: 'mc', topic: 'Attributsatz', prompt: '„Die Hoffnung, dass das Wetter besser wird, gaben wir nicht auf.“', options: ['Attributsatz (bezieht sich auf „die Hoffnung“)', 'Subjektsatz', 'Kausalsatz', 'Finalsatz'], correct: 0, rule: 'Beschreibt das Nomen „die Hoffnung“ näher → Attributsatz.' }
        ]
      },
      {
        id: 'k7-m09-s4',
        title: 'Attribute & Attributtypen',
        subtitle: 'Fünf Arten von Ergänzungen zum Nomen unterscheiden',
        theory: {
          rule: 'Ein Attribut ergänzt ein Nomen genauer und ist kein eigenes Satzglied. Es bewegt sich bei der Umstellung zusammen mit seinem Nomen.',
          merksatz: 'Ein Attribut gehört zum Nomen und bewegt sich mit ihm; frage beim Präpositionalattribut „Welches Nomen wird genauer beschrieben?“',
          examples: [
            { ok: 'Das Heft der Schülerin liegt auf dem Tisch.', bad: 'Das Heft die Schülerin liegt auf dem Tisch.', why: 'Das Genitivattribut „der Schülerin“ steht im Genitiv, nicht im Nominativ „die“.' },
            { ok: 'Er wartet auf den Bus.', bad: 'Er wartet auf dem Bus.', why: '„Warten auf“ verlangt den Akkusativ: Die Gruppe ist ein Präpositionalobjekt, kein Attribut.' },
            { ok: 'Frau Meier, unsere Lehrerin, erklärt die Regel.', bad: 'Frau Meier unsere Lehrerin erklärt die Regel.', why: 'Eine Apposition wird durch Kommas vom Bezugsnomen abgetrennt.' }
          ],
          probe: 'Umstellprobe: Verschiebe die Wortgruppe mit dem Nomen. Bleibt sie beim Nomen, ist sie ein Attribut („Der Schüler aus Nürnberg löst die Aufgabe.“ → „Die Aufgabe löst der Schüler aus Nürnberg.“).',
          signalWords: 'Fünf Typen: Adjektivattribut (der freundliche Schüler), Genitivattribut (das Heft der Schülerin), Präpositionalattribut (die Angst vor der Prüfung), Apposition (Frau Meier, unsere Lehrerin), Attributsatz (der Schüler, der vorne sitzt)',
          typicalTrap: 'Nicht jede Präpositionalgruppe ist ein Attribut: „Er wartet auf den Bus“ (Präpositionalobjekt) und „Sie liest im Garten“ (Ortsangabe) sind keine Attribute.'
        },
        seedQuestions: [
          { type: 'mc', topic: 'Attribute', prompt: 'Welches Attribut liegt in „die Angst vor der Prüfung“ vor?', options: ['Präpositionalattribut', 'Genitivattribut', 'Adjektivattribut', 'Attributsatz'], correct: 0, rule: '„Vor der Prüfung“ beschreibt das Nomen „Angst“ genauer.' },
          { type: 'gap', topic: 'Attribute', prompt: 'Bestimme den Typ: „das Fahrrad meines Bruders“ enthält ein ___ .', answer: 'Genitivattribut', rule: '„Meines Bruders“ steht im Genitiv und beschreibt das Nomen „Fahrrad“.' },
          { type: 'words', topic: 'Attribute', prompt: 'Ordne den Satz, dessen Attribut mit dem Nomen verschoben wird:', words: ['Der', 'Schüler', 'aus', 'Nürnberg', 'löst', 'die', 'Aufgabe.'], answer: 'Der Schüler aus Nürnberg löst die Aufgabe.', rule: '„Aus Nürnberg“ gehört zum Nomen „Schüler“ und wird bei der Umstellprobe mit ihm bewegt.' }
        ]
      }
    ]
  },
  {
    id: 'k7-m10', grade: '7', unit: 'Einheit 3 · Texte & Argumentation', icon: '📰',
    title: 'Die Inhaltsangabe (Gymnasium)',
    subtitle: 'Einleitungssatz, Präsens-Pflicht & Sachlichkeit',
    subtopics: [
      {
        id: 'k7-m10-s1',
        title: 'Der vollständige Einleitungssatz (W-Fragen)',
        subtitle: 'Autor, Titel, Textsorte, Erscheinungsjahr & Kernthema',
        theory: {
          rule: 'Der Einleitungssatz einer Inhaltsangabe nennt in einem sachlichen Satz die W-Informationen: Textsorte, Autor, Titel, Thema und Erscheinungsjahr.',
          merksatz: 'TATTE: Textsorte – Autor – Titel – Thema – Erscheinungsjahr!',
          examples: [
            { ok: 'In der Kurzgeschichte „Nachts schlafen die Ratten doch“ (1947) von Wolfgang Borchert geht es um einen Jungen, der seinen verschütteten Bruder bewacht.', bad: 'In der Kurzgeschichte „Nachts schlafen die Ratten doch“ von Wolfgang Borchert geht es um einen Jungen, der seinen verschütteten Bruder bewacht.', why: 'Das Erscheinungsjahr (1947) fehlt; der Einleitungssatz braucht alle fünf TATTE-Angaben.' },
            { ok: 'In der Kurzgeschichte „Nachts schlafen die Ratten doch“ (1947) von Wolfgang Borchert geht es um einen Jungen, der seinen verschütteten Bruder bewacht.', bad: 'In der Kurzgeschichte „Nachts schlafen die Ratten doch“ (1947) von Wolfgang Borchert geht es um einen Jungen, der seinen verschütteten Bruder bewachte.', why: 'Die Inhaltsangabe steht im Präsens („bewacht“), nicht im Präteritum.' }
          ],
          probe: 'W-Check: Beantworte im Einleitungssatz Was für ein Text? (Textsorte), Wer? (Autor), Wie heißt er? (Titel), Worum geht es? (Thema), Wann erschienen? (Jahr).',
          signalWords: 'In der Kurzgeschichte / im Roman / in der Erzählung „Titel“ (Jahr) von Vorname Nachname geht es um …',
          typicalTrap: 'Keine Wertung und keine Ich-Form im Einleitungssatz; „Ich finde die Geschichte spannend“ gehört nicht hinein.'
        },
        seedQuestions: [
          { type: 'mc', topic: 'Einleitungssatz', prompt: 'Welche Informationen gehören zwingend in den Einleitungssatz einer Inhaltsangabe?', options: ['Autor, Titel, Textsorte, Erscheinungsjahr/Quelle und Kernthema', 'Die eigene Meinung und eine Bewertung des Schlusses', 'Wörtliche Zitate aus der Höhepunktszene', 'Nur der Name der Hauptfigur'], correct: 0, rule: 'Der Einleitungssatz beantwortet alle zentralen W-Fragen.' }
        ]
      },
      {
        id: 'k7-m10-s2',
        title: 'Zeitform: Präsens & Vorzeitigkeit im Perfekt',
        subtitle: 'Warum das Präteritum der Vorlage umgewandelt werden muss',
        theory: {
          rule: 'Die Inhaltsangabe steht durchgehend im Präsens. Was vor der Haupthandlung geschah (Vorzeitigkeit), wird im Perfekt erzählt.',
          merksatz: 'Haupthandlung = Präsens. Was vorher geschah = Perfekt (niemals Präteritum)!',
          examples: [
            { ok: 'Nachdem Jürgen die Schule geschwänzt hat, trifft er auf einen älteren Mann.', bad: 'Nachdem Jürgen die Schule geschwänzt hat, traf er auf einen älteren Mann.', why: 'Die Haupthandlung „trifft“ steht im Präsens; das Präteritum „traf“ ist falsch.' },
            { ok: 'Nachdem Jürgen die Schule geschwänzt hat, trifft er auf einen älteren Mann.', bad: 'Nachdem Jürgen die Schule schwänzte, trifft er auf einen älteren Mann.', why: 'Vorzeitigkeit wird im Perfekt ausgedrückt („geschwänzt hat“), nicht im Präteritum.' },
            { ok: 'Er entdeckt den Brief, den sein Vater geschrieben hat.', bad: 'Er entdeckt den Brief, den sein Vater schrieb.', why: 'Auch ein Relativsatz mit Vorzeitigkeit steht im Perfekt.' }
          ],
          probe: 'Zeitcheck: Markiere jedes Verb. Steht es für die Haupthandlung, muss es im Präsens stehen; liegt es zeitlich davor, muss es im Perfekt stehen.',
          signalWords: 'nachdem, bevor, der/die/das (Vorzeitigkeit → Perfekt); Haupthandlung: Präsensverben wie „trifft“, „entdeckt“, „beschließt“',
          typicalTrap: 'Präteritum-Verben aus der Vorlage (schwänzte, traf) bleiben nicht stehen – alles wird beim Umschreiben in Präsens bzw. Perfekt gesetzt.'
        },
        seedQuestions: [
          { type: 'mc', topic: 'Zeitform Inhaltsangabe', prompt: 'In welcher Zeitform wird eine Inhaltsangabe im Gymnasium verfasst?', options: ['Im Präsens (Vorzeitigkeit im Perfekt)', 'Im Präteritum', 'Im Futur I', 'Im Plusquamperfekt'], correct: 0, rule: 'Pflichtzeitform der Inhaltsangabe ist das Präsens.' }
        ]
      },
      {
        id: 'k7-m10-s3',
        title: 'Sachlicher Stil & Indirekte Rede',
        subtitle: 'Keine wörtliche Rede, keine Spannungsmache, keine Wertung',
        theory: {
          rule: 'Die Inhaltsangabe fasst den Text sachlich zusammen: ohne wörtliche Rede, ohne wertende Ausdrücke und ohne Ich-Form.',
          merksatz: 'Keine Zitate, kein „plötzlich“, keine Ich-Form – nur sachliche Fakten!',
          examples: [
            { ok: 'Der Protagonist entscheidet sich schließlich, seinem Freund die Wahrheit zu sagen.', bad: 'Der Protagonist entscheidet sich plötzlich, seinem Freund die Wahrheit zu sagen.', why: '„Plötzlich“ erzeugt Spannung; eine Inhaltsangabe bleibt sachlich und neutral.' },
            { ok: 'Er sagt, er sei bereit.', bad: 'Er sagt, er ist bereit.', why: 'Die indirekte Rede steht im Konjunktiv I („sei“), nicht im Indikativ.' },
            { ok: 'Der Protagonist beschließt, seinem Freund die Wahrheit zu sagen.', bad: 'Ich beschließe, seinem Freund die Wahrheit zu sagen.', why: 'Die Inhaltsangabe schreibt in der dritten Person, nicht in der Ich-Form.' }
          ],
          probe: 'Stilcheck: Steht ein Satz in „Anführungszeichen“ oder wird jemand direkt zitiert? Dann in indirekte Rede im Konjunktiv I umwandeln („Er sei bereit.“).',
          signalWords: 'Anführungszeichen, Redeeinleitungen wie „rief“, „sagte“; Ich-Form; Wertwörter wie „total“, „spannend“, „plötzlich“',
          typicalTrap: 'Indirekte Rede ist nur richtig im Konjunktiv I (er sei, er habe, er werde) – der Indikativ („er ist“) gehört nicht in die Inhaltsangabe.'
        },
        seedQuestions: [
          { type: 'mc', topic: 'Stil der Inhaltsangabe', prompt: 'Welcher Satz passt stilistisch in eine sachliche Inhaltsangabe?', options: ['Der Protagonist entscheidet sich schließlich, seinem Freund die Wahrheit zu sagen.', 'Ich fand es total spannend, als er endlich die Wahrheit sagte!', '„Ich sage dir jetzt die Wahrheit!“, rief er laut.', 'Hoffentlich geht die Geschichte gut aus.'], correct: 0, rule: 'Sachlich, im Präsens und ohne wörtliche Rede.' }
        ]
      }
    ]
  },
  {
    id: 'k7-m11', grade: '7', unit: 'Einheit 3 · Texte & Argumentation', icon: '⚖️',
    title: 'Argumentieren & Stellungnahme',
    subtitle: 'Der Dreischritt: Behauptung – Begründung – Beispiel',
    subtopics: [
      {
        id: 'k7-m11-s1',
        title: 'Das 3-B-Modell (Behauptung – Begründung – Beispiel)',
        subtitle: 'Überzeugende Argumente vollständig ausformulieren',
        theory: {
          rule: 'Ein vollständiges Argument besteht aus Behauptung (These), Begründung (weil, da, denn) und Beispiel oder Beleg. Erst mit allen drei Teilen wirkt es überzeugend.',
          merksatz: '3-B-Regel: Behauptung aufstellen → Begründung liefern → Beispiel anführen!',
          examples: [
            { ok: 'Ein Schulgarten ist sinnvoll, weil Schüler dort Naturerfahrungen sammeln.', bad: 'Ein Schulgarten ist sinnvoll, Schüler sammeln dort Naturerfahrungen.', why: 'Ohne „weil“ fehlt die Begründung als Nebensatz; es entsteht nur eine Aneinanderreihung.' },
            { ok: 'Ein Schulgarten ist sinnvoll, weil Schüler dort Naturerfahrungen sammeln, zum Beispiel beim Gemüseanbau.', bad: 'Ein Schulgarten ist sinnvoll, weil Schüler dort Naturerfahrungen sammeln, beim Gemüseanbau.', why: 'Ohne „zum Beispiel“ ist nicht klar, dass nun ein Beleg folgt.' }
          ],
          probe: 'Dreischritt-Check: Steht eine klare Behauptung vorne, folgt eine Begründung mit „weil“, „da“ oder „denn“ und danach ein Beispiel mit „zum Beispiel“? Fehlt eins davon, ist das Argument unvollständig.',
          signalWords: 'Behauptung: „Ich bin der Meinung, dass …“; Begründung: weil, da, denn; Beispiel: zum Beispiel, etwa, so',
          typicalTrap: 'Eine Begründung muss die Behauptung stützen. „Ich finde es gut, weil es schön ist“ bleibt oberflächlich und ist kein sachliches Argument.'
        },
        seedQuestions: [
          { type: 'mc', topic: '3-B-Modell', prompt: 'In welcher Reihenfolge ist ein vollständiges Argument im Gymnasium aufgebaut?', options: ['Behauptung (These) → Begründung → Beispiel / Beleg', 'Beispiel → Schlussfolgerung → Thema', 'Gegenargument → Einleitung → Grußformel', 'Nur eine persönliche Behauptung ohne Beleg'], correct: 0, rule: 'Behauptung → Begründung → Beispiel.' }
        ]
      },
      {
        id: 'k7-m11-s2',
        title: 'Konnektoren & Überleitungen',
        subtitle: 'Pro- und Contra-Argumente sprachlich verknüpfen',
        theory: {
          rule: 'Konnektoren verbinden Argumente und zeigen ihre Beziehung: Steigerung (darüber hinaus), Gegensatz (demgegenüber, andererseits) oder Schlussfolgerung (folglich).',
          merksatz: 'Für den Wechsel von Contra zu Pro nutzt man entkräftende Überleitungen wie „Dennoch überwiegt...“!',
          examples: [
            { ok: 'Demgegenüber ist jedoch zu bedenken, dass die Pflege in den Ferien organisiert werden muss.', bad: 'Außerdem ist jedoch zu bedenken, dass die Pflege in den Ferien organisiert werden muss.', why: '„Außerdem“ ist eine Steigerung; für ein Gegenargument braucht man „demgegenüber“ oder „andererseits“.' },
            { ok: 'Folglich muss die Schule den Garten pflegen.', bad: 'Folglich die Schule muss den Garten pflegen.', why: 'Nach einem Konnektor steht das Verb auf Position 2: „Folglich muss die Schule …“.' },
            { ok: 'Darüber hinaus fördert der Garten das Teamgefühl.', bad: 'Darüberhinaus fördert der Garten das Teamgefühl.', why: 'Die Wendung „darüber hinaus“ wird getrennt geschrieben.' }
          ],
          probe: 'Funktionscheck: Welche Beziehung besteht zum vorigen Argument – verstärkend, entgegengesetzt oder folgernd? Wähle den Konnektor danach.',
          signalWords: 'Steigerung: darüber hinaus, außerdem; Gegensatz: demgegenüber, andererseits, jedoch; Schluss: folglich, daher, aus diesen Gründen',
          typicalTrap: 'Konnektoren wie „folglich“ oder „jedoch“ stehen meist vorne im Satz, danach kommt das Verb auf Position 2 („Folglich ist …“).'
        },
        seedQuestions: [
          { type: 'mc', topic: 'Konnektoren', prompt: 'Welcher Konnektor leitet ein starkes Gegenargument ein?', options: ['Demgegenüber ist jedoch zu bedenken, dass...', 'Außerdem kommt hinzu, dass...', 'Beispielsweise zeigt sich dies...', 'Zusammenfassend lässt sich sagen...'], correct: 0, rule: '„Demgegenüber / Andererseits“ markiert den Gegenstandpunkt.' }
        ]
      },
      {
        id: 'k7-m11-s3',
        title: 'Aufbau der schriftlichen Stellungnahme (Sanduhr-Prinzip)',
        subtitle: 'Einleitung, Hauptteil (Contra → Pro) & begründetes Fazit',
        theory: {
          rule: '1. Einleitung (Anlass, Streitfrage), 2. Hauptteil (geordnete Argumente – vom schwächsten zum stärksten gesteigert), 3. Schluss (Abwägung, Fazit).',
          merksatz: 'Das stärkste eigene Argument steht immer am Ende des Hauptteils!',
          examples: [
            { ok: 'Ein Schulgarten ist sinnvoll, weil Schüler Praxis erleben.', bad: 'Ein Schulgarten ist sinnvoll, weil Schüler erleben Praxis.', why: 'Im weil-Satz steht das finite Verb am Ende.' },
            { ok: 'Ein Schulgarten ist sinnvoll, weil Schüler Praxis erleben.', bad: 'Ein Schulgarten ist sinnvoll weil Schüler Praxis erleben.', why: 'Vor „weil“ steht immer ein Komma, weil es einen Nebensatz einleitet.' }
          ],
          probe: 'Funktionsprobe: Erfüllt jeder Abschnitt genau eine Aufgabe? Einleitung nennt Anlass und Streitfrage, Hauptteil bringt Argumente, Schluss wägt ab.',
          signalWords: 'Einleitend, Erstens, Außerdem, Ein weiteres Argument, Abschließend, Insgesamt',
          typicalTrap: 'Das Fazit enthält keine neuen Argumente; es wägt nur die vorhandenen ab.'
        },
        seedQuestions: [
          { type: 'words', topic: 'Argumentationssatz', prompt: 'Setze den Begründungssatz korrekt zusammen:', words: ['Ein', 'Schulgarten', 'ist', 'sinnvoll,', 'weil', 'Schüler', 'Praxis', 'erleben.'], answer: 'Ein Schulgarten ist sinnvoll, weil Schüler Praxis erleben.', rule: 'Im Nebensatz mit „weil“ steht das finite Verb am Ende.' }
        ]
      }
    ]
  },
  {
    id: 'k7-m12', grade: '7', unit: 'Einheit 3 · Texte & Argumentation', icon: '🎓',
    title: 'Fremdwörter & Stilmittel',
    subtitle: 'Fachbegriffe richtig schreiben & sprachliche Bilder erkennen',
    subtopics: [
      {
        id: 'k7-m12-s1',
        title: 'Vergleich, Metapher und Personifikation',
        subtitle: 'Bildhafte Sprache in Gedichten und Erzählungen untersuchen',
        theory: {
          rule: 'Vergleich: mit „wie/als“ (schnell wie der Blitz). Metapher: verkürzter Vergleich ohne „wie“ (Meer aus Tränen). Personifikation: Vermenschlichung (der Wind flüstert).',
          merksatz: 'Mit „wie / als“ = Vergleich. Ohne „wie“ = Metapher. Vermenschlichung = Personifikation!',
          examples: [
            { ok: 'Die Zeit ist ein geölter Blitz. (Metapher)', bad: 'Die Zeit ist wie ein geölter Blitz. (Metapher)', why: 'Mit „wie“ ist es ein Vergleich, ohne „wie“ eine Metapher.' },
            { ok: 'Der Wind flüstert in den Bäumen. (Personifikation)', bad: 'Der Wind rauscht in den Bäumen. (Personifikation)', why: 'Nur „flüstert“ vermenschlicht den Wind.' }
          ],
          probe: 'Wortprobe: Steht „wie“ oder „als“ im Satz, liegt ein Vergleich vor. Fehlt es und wird etwas direkt gleichgesetzt, ist es eine Metapher.',
          signalWords: 'wie, als (Vergleich); Verben des Menschlichen wie flüstern, lachen, weinen (Personifikation)',
          typicalTrap: 'Nicht jeder Vergleich ist mit „wie“ markiert: Erst prüfen, ob ein Bild direkt gleichgesetzt wird.'
        },
        seedQuestions: [
          { type: 'mc', topic: 'Stilmittel', prompt: 'Welches Stilmittel liegt vor? „Die Zeit rennt wie ein geölter Blitz.“', options: ['Vergleich (mit „wie“)', 'Metapher (ohne „wie“)', 'Alliteration', 'Rhetorische Frage'], correct: 0, rule: 'Vergleichswort „wie“ → Vergleich.' }
        ]
      },
      {
        id: 'k7-m12-s2',
        title: 'Klang- und Wiederholungsfiguren',
        subtitle: 'Alliteration, Anapher, Parallelismus & Antithese',
        theory: {
          rule: 'Klangfiguren spielen mit Lauten, Wiederholungsfiguren mit Wörtern. Alliteration (gleicher Anfangslaut), Anapher (gleicher Satzanfang), Parallelismus (gleicher Satzbau) und Antithese (Gegensatz) machen Sprache einprägsam.',
          merksatz: 'Anfangslaut gleich = Alliteration. Satzanfang gleich = Anapher!',
          examples: [
            { ok: 'Über den Dächern, über den Wäldern, über den Wolken.', bad: 'Über den Dächern, unter den Wäldern, über den Wolken.', why: 'Die Anapher lebt von der exakten Wiederholung des Satzanfangs; „unter“ bricht sie.' },
            { ok: 'Bei Wind und Wetter fahren wir los.', bad: 'Bei Sturm und Wetter fahren wir los.', why: 'Alliteration verlangt gleichen Anfangslaut: „Wind und Wetter“ (W–W), nicht „Sturm und Wetter“.' },
            { ok: 'Liebe und Hass liegen nah beieinander.', bad: 'Liebe und Freude liegen nah beieinander.', why: 'Eine Antithese stellt echte Gegensätze gegenüber, hier „Liebe“ und „Hass“.' }
          ],
          probe: 'Lautprobe: Sprich die Wörter laut. Gleicher Anfangslaut in direkter Nachbarschaft = Alliteration; mehrfach gleicher Satzbeginn = Anapher.',
          signalWords: 'Alliteration: Wörter mit gleichem Anfangslaut (Wind und Wetter); Anapher: wiederholter Satzbeginn; Antithese: Gegensätze (Liebe – Hass)',
          typicalTrap: 'Der gleiche Laut muss am Wortanfang stehen (Wind und Wetter), nicht nur irgendwo im Wort.'
        },
        seedQuestions: [
          { type: 'mc', topic: 'Alliteration', prompt: 'Welches Stilmittel zeigt sich in „Wind und Wetter“?', options: ['Alliteration', 'Hyperbel', 'Ironie', 'Euphemismus'], correct: 0, rule: 'Gleicher Anlaut (W... W...) = Alliteration.' }
        ]
      },
      {
        id: 'k7-m12-s3',
        title: 'Fremdwörter aus dem Griechischen & Lateinischen',
        subtitle: 'Typische Schreibweisen (ph, th, rh, y, ch, -tion)',
        theory: {
          rule: 'Viele Fremdwörter stammen aus dem Griechischen oder Lateinischen und behalten typische Schreibweisen wie ph, rh, th, y und -tion. Diese Muster lernst du gezielt.',
          merksatz: 'Rhythmus hat zwei h (rh und th), Atmosphäre schreibt man mit ph statt f!',
          examples: [
            { ok: 'Der Rhythmus des Gedichts ist klar.', bad: 'Der Rythmus des Gedichts ist klar.', why: 'Das griechische Wort „rhythmos“ wird mit rh geschrieben.' },
            { ok: 'Die Atmosphäre im Klassenzimmer ist ruhig.', bad: 'Die Atmofäre im Klassenzimmer ist ruhig.', why: 'Griechisches ph wird zwar wie f gesprochen, aber als ph geschrieben.' },
            { ok: 'Die Analyse des Textes braucht Zeit.', bad: 'Die Analise des Textes braucht Zeit.', why: 'Das griechische y bleibt in Fremdwörtern erhalten.' }
          ],
          probe: 'Lautcheck: f-Laut in griechischen Wörtern → ph; r am Wortanfang → rh; t mit h → th; i-Laut in Fachwörtern → y; -tion wird als „zion“ gesprochen.',
          signalWords: 'ph (Atmosphäre, Katastrophe), rh (Rhythmus, Rhetorik), th (Theater, Thema), y (Analyse, System), -tion (Nation, Information)',
          typicalTrap: 'Die Aussprache täuscht: „Rhythmus“ klingt mit i, geschrieben wird aber y und rh; „Atmosphäre“ schreibt man mit ph, nicht mit f.'
        },
        seedQuestions: [
          { type: 'mc', topic: 'Fremdwörter', prompt: 'Welche Schreibweise ist korrekt?', options: ['Rhythmus & Atmosphäre', 'Rythmus & Athmosphäre', 'Rhythmus & Athmosphäre', 'Rythmus & Atmosphäre'], correct: 0, rule: '„Rhythmus“ mit rh/th; „Atmosphäre“ ohne th.' }
        ]
      }
    ]
  },

  // ==================== BASISWISSEN KLASSE 6 (8 Module) ====================
  {
    id: 'k6-m01', grade: '6', unit: 'Basiswissen Klasse 6 · Grundlagen', icon: '🏷️',
    title: 'Wortarten sicher bestimmen',
    subtitle: 'Pronomen, Präpositionen & Konjunktionen unterscheiden',
    subtopics: [
      {
        id: 'k6-m01-s1',
        title: 'Präpositionen vs. Konjunktionen',
        subtitle: 'Fallbestimmung bei Nomen vs. Satzverknüpfung',
        theory: {
          rule: 'Präpositionen (vor, hinter, mit, wegen) stehen vor Nomen und bestimmen deren Kasus. Konjunktionen (und, denn, weil, obwohl) verbinden Wörter oder Teilsätze.',
          merksatz: 'Nomen im bestimmten Fall dahinter → Präposition. Verbindet Teilsätze → Konjunktion!',
          probe: 'Fragenprobe: Folgt ein Nomen mit Artikel („vor dem Kino“, „wegen der Krankheit“)? Dann Präposition. Folgt ein Satz mit konjugiertem Verb am Ende („weil ich krank bin“)? Dann Konjunktion.',
          signalWords: 'Präposition (+ Nomen): vor, hinter, mit, wegen, trotz · Konjunktion (+ Satz): und, denn, weil, obwohl, bevor',
          typicalTrap: 'Achtung: „wegen“ und „trotz“ leiten nie einen Nebensatz ein – dort braucht man „weil“ bzw. „obwohl“.',
          examples: [
            { ok: 'Ich bleibe zu Hause, weil ich krank bin.', bad: 'Ich bleibe zu Hause, wegen ich krank bin.', why: '„wegen“ ist eine Präposition und braucht ein Nomen („wegen der Krankheit“); einen Teilsatz verbindet „weil“.' },
            { ok: 'Ich lerne, obwohl ich müde bin.', bad: 'Ich lerne, trotz ich müde bin.', why: '„trotz“ verlangt ein Nomen („trotz der Müdigkeit“); einen Teilsatz verbindet „obwohl“.' },
            { ok: 'Wir treffen uns vor dem Kino.', bad: 'Wir treffen uns bevor dem Kino.', why: '„vor“ ist Präposition vor einem Nomen; „bevor“ ist Konjunktion und braucht einen Teilsatz.' }
          ]
        },
        seedQuestions: [
          { type: 'mc', topic: 'Präpositionen', prompt: 'Zu welcher Wortart gehört „vor“? „Wir treffen uns vor dem Kino.“', options: ['Präposition (Verhältniswort)', 'Konjunktion (Bindewort)', 'Adverb', 'Pronomen'], correct: 0, rule: '„vor“ steht vor einem Nomen und bestimmt dessen Fall.' }
        ]
      },
      {
        id: 'k6-m01-s2',
        title: 'Pronomenarten unterscheiden',
        subtitle: 'Personal-, Possessiv-, Demonstrativ-, Relativ- & Reflexivpronomen',
        theory: {
          rule: 'Personalpronomen (ich, du), Possessivpronomen (mein, dein, sein), Demonstrativpronomen (dieser, jener), Relativpronomen (der, die, das, welcher), Reflexivpronomen (mich, dich, sich).',
          merksatz: 'Besitzanzeigend (mein, dein, sein) = Possessivpronomen!',
          probe: 'Fragenprobe: Steht ein Nomen mit Artikel dahinter („dein Heft“)? Dann Possessivpronomen. Bezieht es sich auf ein Nomen davor und leitet einen Nebensatz ein („das ich lese“)? Dann Relativpronomen.',
          signalWords: 'Possessiv: mein, dein, sein, ihr, unser · Relativ: der, die, das (nach Nomen und Komma) · Reflexiv: mich, dich, sich (Objekt = Subjekt)',
          typicalTrap: 'Verwechslung „das“ (Pronomen, mit s) und „dass“ (Konjunktion): Ersetzt man „das“ durch „welches“, ist es das Relativpronomen.',
          examples: [
            { ok: 'Ist das dein Heft?', bad: 'Ist das dir Heft?', why: '„dein“ ist ein Possessivpronomen vor dem Nomen „Heft“; „dir“ ist ein Personalpronomen im Dativ und passt hier nicht.' },
            { ok: 'Das Buch, das ich lese, ist spannend.', bad: 'Das Buch, dass ich lese, ist spannend.', why: '„das“ ist ein Relativpronomen (ersetzbar durch „welches“); „dass“ ist eine Konjunktion und leitet keinen Relativsatz ein.' },
            { ok: 'Er wäscht sich.', bad: 'Er wäscht ihn.', why: 'Das Reflexivpronomen „sich“ verweist auf das Subjekt „er“; „ihn“ wäre ein anderes Objekt.' }
          ]
        },
        seedQuestions: [
          { type: 'mc', topic: 'Pronomen', prompt: '„Ist das dein Heft?“ – Welche Pronomenart ist „dein“?', options: ['Possessivpronomen (besitzanzeigend)', 'Demonstrativpronomen', 'Relativpronomen', 'Reflexivpronomen'], correct: 0, rule: '„dein“ zeigt Besitz/Zugehörigkeit an.' }
        ]
      },
      {
        id: 'k6-m01-s3',
        title: 'Adjektive vs. Adverbien',
        subtitle: 'Deklinierbar vs. unveränderlich',
        theory: {
          rule: 'Adjektive stehen bei Nomen und werden dekliniert („ein schneller Läufer“). Adverbien beschreiben Verb, Adjektiv oder Satz und bleiben unveränderlich.',
          merksatz: 'Passt das Wort zwischen Artikel und Nomen, ist es ein Adjektiv – sonst ein Adverb!',
          probe: 'Ersatzprobe: Passt das Wort zwischen Artikel und Nomen („der ___ Mann“)? Dann ist es ein Adjektiv mit Endung. Passt es nicht, ist es ein Adverb ohne Endung.',
          signalWords: 'Adverbien: heute, gestern, dort, gern, deshalb, sehr, schnell (beim Verb)',
          typicalTrap: 'Adverbien haben keine Endungen: nicht „gesterns“ oder „heutige“, sondern „gestern“ und „heute“.',
          examples: [
            { ok: 'Er läuft schnell zur Schule.', bad: 'Er läuft schnelle zur Schule.', why: 'Das Adverb „schnell“ beschreibt das Verb und bleibt unverändert.' },
            { ok: 'Der schnelle Läufer gewinnt.', bad: 'Der schnell Läufer gewinnt.', why: 'Vor dem Nomen steht ein Adjektiv, das die Endung -e braucht.' },
            { ok: 'Gestern regnete es sehr stark.', bad: 'Gesterns regnete es sehr stark.', why: 'Adverbien sind unveränderlich; „gestern“ bekommt kein -s.' }
          ]
        },
        seedQuestions: [
          { type: 'mc', topic: 'Adjektiv vs. Adverb', prompt: 'Zu welcher Wortart gehört „gestern“ im Satz „Gestern regnete es stark“?', options: ['Adverb (unveränderlich)', 'Adjektiv', 'Präposition', 'Konjunktion'], correct: 0, rule: '„gestern“ lässt sich nicht deklinieren → Temporaladverb.' }
        ]
      }
    ]
  },
  {
    id: 'k6-m02', grade: '6', unit: 'Basiswissen Klasse 6 · Grundlagen', icon: '🎯',
    title: 'Die vier Fälle (Kasus)',
    subtitle: 'Nominativ, Genitiv, Dativ & Akkusativ sicher erfragen',
    subtopics: [
      {
        id: 'k6-m02-s1',
        title: 'Die vier Fälle erfragen (Wer? Wessen? Wem? Wen?)',
        subtitle: 'Kasusbestimmung in Satzgliedern und Attributen',
        theory: {
          rule: '1. Nominativ (Wer oder was?), 2. Genitiv (Wessen?), 3. Dativ (Wem?), 4. Akkusativ (Wen oder was?).',
          merksatz: '1. Wer? (Nom) – 2. Wessen? (Gen) – 3. Wem? (Dat) – 4. Wen oder was? (Akk)!',
          probe: 'Frageprobe: Frage nach dem Satzglied (Wer? / Wessen? / Wem? / Wen oder was?). Das Fragewort zeigt den Fall.',
          signalWords: 'Nominativ: Wer? (Subjekt) · Genitiv: Wessen? · Dativ: Wem? · Akkusativ: Wen oder was? (Akkusativobjekt)',
          typicalTrap: 'Der Artikel „das“ ist im Nominativ und Akkusativ gleich; entscheidend ist die Frage: Wer? (Nom) oder Wen/was? (Akk).',
          examples: [
            { ok: 'Das Fell des kleinen Hundes ist weich.', bad: 'Das Fell dem kleinen Hund ist weich.', why: 'Wessen Fell? → Genitiv „des Hundes“, nicht Dativ „dem“.' },
            { ok: 'Der Schüler kauft ein neues Heft.', bad: 'Der Schüler kauft ein neue Heft.', why: 'Wen oder was kauft er? → Akkusativ „ein neues Heft“ (Neutrum auf -es).' },
            { ok: 'Mit dem Fahrrad fahre ich zur Schule.', bad: 'Mit den Fahrrad fahre ich zur Schule.', why: 'Nach „mit“ folgt der Dativ („Womit?“ → „dem Fahrrad“).' }
          ]
        },
        seedQuestions: [
          { type: 'mc', topic: 'Genitiv erkennen', prompt: 'In welchem Fall steht „des kleinen Hundes“? „Das Fell des kleinen Hundes ist weich.“', options: ['Genitiv (Wessen Fell?)', 'Dativ (Wem?)', 'Akkusativ (Wen oder was?)', 'Nominativ (Wer oder was?)'], correct: 0, rule: 'Fragewort „Wessen?“ → Genitiv.' }
        ]
      },
      {
        id: 'k6-m02-s2',
        title: 'Präpositionen mit Genitiv (wegen, trotz, während, aufgrund)',
        subtitle: 'Standardsprachlicher Ausdruck im Gymnasium',
        theory: {
          rule: 'Die Präpositionen „wegen, trotz, während, aufgrund“ und weitere verlangen in der Standardsprache den Genitiv.',
          merksatz: '„wegen, trotz, während, aufgrund“ + Genitiv – „des“ oder „der“!',
          probe: 'Fragenprobe: Frage nach dem Nomen mit „Wessen?“. Lautet die Form „des“ oder „der“ mit Genitivendung, ist der Genitiv richtig.',
          signalWords: 'Genitiv-Präpositionen: wegen, trotz, während, aufgrund, anstelle, innerhalb, außerhalb',
          typicalTrap: 'Umgangssprachlich wird oft „wegen dem“ gesagt; in der Klassenarbeit steht standardsprachlich „wegen des“.',
          examples: [
            { ok: 'Wegen des starken Regens fiel das Spiel aus.', bad: 'Wegen dem starken Regen fiel das Spiel aus.', why: 'Nach „wegen“ steht der Genitiv „des Regens“, nicht der Dativ.' },
            { ok: 'Trotz des schlechten Wetters kamen alle Gäste.', bad: 'Trotz des schlechten Wetter kamen alle Gäste.', why: 'Der Genitiv Singular von „Wetter“ braucht die Endung -s: „des Wetters“.' },
            { ok: 'Während des Unterrichts schweigen wir.', bad: 'Während dem Unterricht schweigen wir.', why: 'Standardsprachlich verlangt „während“ den Genitiv „des Unterrichts“.' }
          ]
        },
        seedQuestions: [
          { type: 'mc', topic: 'Präpositionen mit Genitiv', prompt: 'Welche Form ist standardsprachlich richtig? „___ des starken Regens fiel das Spiel aus.“', options: ['Wegen des starken Regens', 'Wegen dem starken Regen', 'Wegen den starken Regen', 'Wegen der starke Regen'], correct: 0, rule: '„wegen“ + Genitiv.' }
        ]
      },
      {
        id: 'k6-m02-s3',
        title: 'Verben mit Dativ vs. Akkusativ (helfen, folgen, danken)',
        subtitle: 'Typische Verben mit festem Kasus',
        theory: {
          rule: 'Verben mit Dativ: helfen, danken, folgen, gratulieren, gehören, gefallen, schaden, vertrauen.',
          merksatz: '„helfen, danken, gratulieren“ verlangen immer den Dativ (Wem?)!',
          probe: 'Frageprobe: Frage mit „Wem?“. Antwortet das Wort darauf, steht es im Dativ (Wem helfe ich? → dem Mitschüler).',
          signalWords: 'Wem? + helfen, danken, folgen, gratulieren, gehören, gefallen, schaden, vertrauen',
          typicalTrap: 'Nicht nach „Wen?“ fragen: Bei „helfen“ fragt man „Wem?“, deshalb „dem“ statt „den“.',
          examples: [
            { ok: 'Ich helfe dem neuen Mitschüler.', bad: 'Ich helfe den neuen Mitschüler.', why: 'Wem helfe ich? → Dativ „dem“, nicht Akkusativ „den“.' },
            { ok: 'Wir danken unserer Lehrerin.', bad: 'Wir danken unsere Lehrerin.', why: 'Wem danken wir? → Dativ „unserer Lehrerin“.' },
            { ok: 'Das Buch gehört mir.', bad: 'Das Buch gehört ich.', why: 'Wem gehört das Buch? → Dativ „mir“, nicht Nominativ „ich“.' }
          ]
        },
        seedQuestions: [
          { type: 'gap', topic: 'Dativ nach helfen', prompt: 'Ergänze den richtigen Artikel: „Ich helfe ___ (der) neuen Mitschüler bei den Hausaufgaben.“', answer: 'dem', rule: '„helfen“ verlangt den Dativ: „dem neuen Mitschüler“.' }
        ]
      }
    ]
  },
  {
    id: 'k6-m03', grade: '6', unit: 'Basiswissen Klasse 6 · Grundlagen', icon: '🧱',
    title: 'Satzglieder & Umstellprobe',
    subtitle: 'Subjekt, Prädikat, Objekte & adverbiale Bestimmungen',
    subtopics: [
      {
        id: 'k6-m03-s1',
        title: 'Umstellprobe & mehrteiliges Prädikat (Satzklammer)',
        subtitle: 'Was beim Umstellen zusammenbleibt, ist ein Satzglied',
        theory: {
          rule: 'Alles, was gemeinsam vor das finite Verb (Position 1) geschoben werden kann, ist ein Satzglied. Hilfsverb + Infinitiv/Partizip bilden die Satzklammer.',
          merksatz: 'Im Aussagesatz steht das finite Verb immer an Position 2 – alles davor ist genau EIN Satzglied!',
          examples: [
            { ok: 'Morgen wird unsere Klasse ins Museum fahren.', bad: 'Morgen wird unsere Klasse ins Museum gefahren.', why: 'Futur: „wird“ + Infinitiv „fahren“, nicht Partizip.' },
            { ok: 'Die Klasse hat das Museum besucht.', bad: 'Die Klasse hat das Museum besuchen.', why: 'Perfekt: „hat“ + Partizip II „besucht“.' }
          ],
          probe: 'Umstellprobe: Verschiebe Wortgruppen an den Satzanfang. Was zusammen wandert, ist ein Satzglied; der zweite Prädikatsteil (Infinitiv oder Partizip) bleibt am Satzende (Satzklammer).',
          signalWords: 'wird, hat, ist, kann, soll, muss + Infinitiv (Futur, Modal) oder Partizip II (Perfekt, Passiv)',
          typicalTrap: 'Nicht nur das erste Verb ist Prädikat: Der zweite Teil (fahren, besucht) gehört dazu.'
        },
        seedQuestions: [
          { type: 'mc', topic: 'Mehrteiliges Prädikat', prompt: 'Was bildet im folgenden Satz das Prädikat? „Morgen wird unsere Klasse ins Museum fahren.“', options: ['wird ... fahren (Satzklammer)', 'wird', 'fahren', 'unsere Klasse'], correct: 0, rule: 'Mehrteiliges Prädikat aus Hilfsverb und Infinitiv.' }
        ]
      },
      {
        id: 'k6-m03-s2',
        title: 'Objekte (Genitiv-, Dativ-, Akkusativ- & Präpositionalobjekt)',
        subtitle: 'Ergänzungen des Verbs sicher unterscheiden',
        theory: {
          rule: 'Objekte ergänzen das Verb im Kasus, den es verlangt (Akkusativ: Wen oder was?, Dativ: Wem?, Genitiv: Wessen?). Ein Präpositionalobjekt hängt an einer festen Präposition des Verbs („warten auf“).',
          merksatz: 'Wird die Präposition vom Verb fest vorgeschrieben (warten AUF), ist es ein Präpositionalobjekt!',
          probe: 'Ersatzprobe mit Pronomen: ihn (Akkusativ), ihm (Dativ), seiner (Genitiv). Bei festen Präpositionen ersetzt man durch „auf ihn“ oder „darauf“.',
          signalWords: 'Akkusativ: loben, sehen, kaufen · Dativ: helfen, danken, gehören · Präpositionalobjekt: warten auf, denken an, sich freuen über',
          typicalTrap: 'Dativverben bekommen kein Akkusativobjekt: nicht „Ich helfe den Nachbarn“, sondern „Ich helfe dem Nachbarn“.',
          examples: [
            { ok: 'Die Lehrerin lobt den fleißigen Schüler.', bad: 'Die Lehrerin lobt dem fleißigen Schüler.', why: 'Wen oder was lobt sie? → Akkusativobjekt „den Schüler“, nicht Dativ.' },
            { ok: 'Der Schüler hilft dem Nachbarn.', bad: 'Der Schüler hilft den Nachbarn.', why: '„helfen“ verlangt ein Dativobjekt (Wem?) → „dem Nachbarn“.' },
            { ok: 'Ich warte auf den Bus.', bad: 'Ich warte an den Bus.', why: '„warten“ verlangt die feste Präposition „auf“ (Präpositionalobjekt).' }
          ]
        },
        seedQuestions: [
          { type: 'mc', topic: 'Akkusativobjekt', prompt: '„Die Lehrerin lobt den fleißigen Schüler.“ Welches Satzglied ist markiert?', options: ['Akkusativobjekt (Wen oder was?)', 'Dativobjekt (Wem?)', 'Subjekt', 'Genitivobjekt'], correct: 0, rule: 'Frage: „Wen oder was lobt die Lehrerin?“ → Akkusativobjekt.' }
        ]
      },
      {
        id: 'k6-m03-s3',
        title: 'Adverbiale Bestimmungen (Temporal, Lokal, Modal, Kausal)',
        subtitle: 'Umstandsbestimmungen von Zeit, Ort, Art & Grund',
        theory: {
          rule: 'Adverbiale Bestimmungen nennen Umstände wie Zeit, Ort, Art oder Grund und lassen sich weglassen, ohne dass der Satz grammatisch unvollständig wird.',
          merksatz: 'Wann? – Wo? – Wie? – Warum? → Umstandsbestimmung, und sie ist weglassbar!',
          probe: 'Weglassprobe: Bleibt der Satz vollständig, wenn das Satzglied fehlt? Frageprobe: Wann? (temporal), Wo? (lokal), Wie? (modal), Warum? (kausal).',
          signalWords: 'Temporal: am Abend, nach der Schule · Lokal: im Park, nach Berlin · Modal: mit Freude, schnell · Kausal: wegen des Regens',
          typicalTrap: 'Wo? und Wohin? werden oft verwechselt: „im Park“ (Wo?) ist lokal, „in den Park“ (Wohin?) beschreibt eine Bewegung.',
          examples: [
            { ok: 'Tim spielt nach der Schule im Park.', bad: 'Tim spielt nach der Schule in den Park.', why: 'Wo spielt Tim? → „im Park“ (Dativ). „in den Park“ beantwortet die Frage „Wohin?“.' },
            { ok: 'Sie singt mit Freude.', bad: 'Sie singt mit freude.', why: 'Nach „mit“ steht ein Nomen im Dativ; Nomen werden großgeschrieben.' },
            { ok: 'Am Abend schreiben wir den Brief.', bad: 'Am abend schreiben wir den Brief.', why: 'Das Nomen „Abend“ nach „am“ (Zeitangabe) wird großgeschrieben.' }
          ]
        },
        seedQuestions: [
          { type: 'mc', topic: 'Adverbiale Bestimmung', prompt: 'Welches Satzglied ist markiert? „Nach der Schule spielt Tim mit seinen Freunden.“', options: ['Temporaladverbiale (Wann?)', 'Lokaladverbiale (Wo?)', 'Dativobjekt', 'Subjekt'], correct: 0, rule: 'Frage: „Wann?“ → Temporaladverbiale.' }
        ]
      }
    ]
  },
  {
    id: 'k6-m04', grade: '6', unit: 'Basiswissen Klasse 6 · Grundlagen', icon: '⏳',
    title: 'Zeitformen des Verbs (Tempora)',
    subtitle: 'Präsens, Präteritum, Perfekt, Plusquamperfekt & Futur',
    subtopics: [
      {
        id: 'k6-m04-s1',
        title: 'Starke und schwache Verben im Präteritum',
        subtitle: 'Stammvokalwechsel (Ablaut) vs. Endung -te',
        theory: {
          rule: 'Schwache Verben: -te (lernte). Starke Verben: Stammvokalwechsel (Ablaut) ohne -e in 1./3. Person Singular (schwamm, ging, las).',
          merksatz: 'Starke Verben wechseln den Vokal und haben bei „ich / er“ im Präteritum KEIN -e am Ende!',
          probe: 'Partizipprobe: Endet das Partizip II auf -en (gegangen, gefangen), ist das Verb stark – dann hat das Präteritum keine -te-Endung.',
          signalWords: 'Typische starke Verben: gehen, fahren, schwimmen, fangen, singen, sprechen, nehmen, sehen',
          typicalTrap: 'Schwache Verben haben -te (lernte, machte); starke Verben nie: nicht „gehte“, sondern „ging“.',
          examples: [
            { ok: 'Er schwamm schnell ans Ufer.', bad: 'Er schwimmte schnell ans Ufer.', why: 'Starkes Verb: schwimmen – schwamm – geschwommen, ohne -te.' },
            { ok: 'Sie ging nach Hause.', bad: 'Sie gehte nach Hause.', why: 'gehen – ging – gegangen: starkes Verb mit Vokalwechsel, kein -te.' },
            { ok: 'Er fing an zu lachen.', bad: 'Er fangte an zu lachen.', why: 'fangen – fing – gefangen: Vokalwechsel a → i.' }
          ]
        },
        seedQuestions: [
          { type: 'mc', topic: 'Präteritum starker Verben', prompt: 'Wie lautet das Präteritum von „schwimmen“ (3. Person Singular)?', options: ['er schwamm', 'er schwimmte', 'er geschwommen', 'er schwimmt'], correct: 0, rule: 'Starkes Verb mit Ablaut a: „er schwamm“.' }
        ]
      },
      {
        id: 'k6-m04-s2',
        title: 'Perfekt und Plusquamperfekt (Vorvergangenheit)',
        subtitle: 'Hilfsverb „haben“ oder „sein“ richtig wählen',
        theory: {
          rule: 'Perfekt = Präsens von haben/sein + Partizip II. Plusquamperfekt = Präteritum von haben/sein + Partizip II (hatte gemacht, war gelaufen).',
          merksatz: 'Vorvergangenheit = hatte/war + Partizip II – für die Handlung, die vor einer anderen Vergangenheit geschah!',
          probe: 'Frageprobe: Was war schon vorher passiert? Die Antwort mit „hatte/war + Partizip II“ zeigt das Plusquamperfekt.',
          signalWords: 'nachdem, bevor, als (vorzeitig), schon, bereits',
          typicalTrap: 'Mit sein gebildet: gehen, fahren, kommen, werden, sein, bleiben → „war“, nicht „hatte“.',
          examples: [
            { ok: 'Nachdem er die Aufgaben gemacht hatte, ging er raus.', bad: 'Nachdem er die Aufgaben gemacht hat, ging er raus.', why: 'Vorzeitigkeit zum Präteritum „ging“ → Plusquamperfekt „hatte gemacht“.' },
            { ok: 'Er war schon gegangen, als ich ankam.', bad: 'Er hatte schon gegangen, als ich ankam.', why: 'gehen bildet das Plusquamperfekt mit sein: „war gegangen“.' },
            { ok: 'Als wir ankamen, hatte der Film schon begonnen.', bad: 'Als wir ankamen, hat der Film schon begonnen.', why: 'Vorzeitigkeit zum Präteritum „kamen“ → Plusquamperfekt.' }
          ]
        },
        seedQuestions: [
          { type: 'mc', topic: 'Plusquamperfekt', prompt: 'Welche Zeitform steht hier? „Nachdem er die Hausaufgaben gemacht hatte, ging er raus.“', options: ['Plusquamperfekt', 'Perfekt', 'Präteritum', 'Futur II'], correct: 0, rule: '„hatte“ + Partizip II = Plusquamperfekt.' }
        ]
      },
      {
        id: 'k6-m04-s3',
        title: 'Futur I und Futur II',
        subtitle: 'Zukunft, Absichten und Vermutungen ausdrücken',
        theory: {
          rule: 'Futur I = werden + Infinitiv und drückt Zukünftiges aus. Futur II = werden + Partizip II + haben/sein und drückt eine bis zu einem Zeitpunkt abgeschlossene Handlung oder eine Vermutung aus.',
          merksatz: 'Futur I = werden + Infinitiv; Futur II = werden + Partizip II + haben/sein!',
          probe: 'Formprobe: Endet der Satz mit einem Infinitiv, ist es Futur I. Endet er mit „haben“ oder „sein“ nach einem Partizip II, ist es Futur II.',
          signalWords: 'Futur I: morgen, bald, nächste Woche · Futur II: bis morgen, bis dahin, wohl (Vermutung)',
          typicalTrap: 'Im Futur II steht das Partizip II vor haben/sein („geschrieben haben“), nicht der Infinitiv: nicht „schreiben haben“.',
          examples: [
            { ok: 'Morgen werden wir einen Vokabeltest schreiben.', bad: 'Morgen werden wir einen Vokabeltest geschrieben.', why: 'Futur I braucht den Infinitiv „schreiben“, nicht das Partizip „geschrieben“.' },
            { ok: 'Bis morgen wird Mia den Brief geschrieben haben.', bad: 'Bis morgen wird Mia den Brief schreiben haben.', why: 'Futur II: Partizip II „geschrieben“ + „haben“, weil die Handlung bis morgen abgeschlossen ist.' },
            { ok: 'Lena wird den Zug wohl verpasst haben.', bad: 'Lena wird den Zug wohl verpassen haben.', why: 'Futur II drückt eine Vermutung über ein Vergangenes aus: „verpasst haben“.' }
          ]
        },
        seedQuestions: [
          { type: 'gap', topic: 'Futur I', prompt: 'Bilde das Futur I: „Morgen ___ (wir / schreiben) einen Vokabeltest.“', answer: 'werden wir schreiben', altAnswers: ['werden wir einen Vokabeltest schreiben'], rule: 'Futur I = „werden“ + Infinitiv.' },
          { type: 'gap', topic: 'Futur II', prompt: 'Ergänze das Futur II: „Bis morgen wird Mia den Brief ___ (schreiben).“', answer: 'geschrieben haben', rule: 'Futur II = werden + Partizip II + haben/sein; der Brief ist bis morgen fertig.' },
          { type: 'mc', topic: 'Futur II', prompt: 'Was bedeutet Futur II in „Lena wird den Zug wohl verpasst haben.“?', options: ['Vermutung über ein vergangenes Ereignis', 'Eine gerade stattfindende Handlung', 'Eine sichere Absicht für die Zukunft', 'Vorzeitigkeit zum Präteritum'], correct: 0, rule: 'Futur II kann eine Vermutung über die Vergangenheit ausdrücken.' }
        ]
      }
    ]
  },
  {
    id: 'k6-m05', grade: '6', unit: 'Basiswissen Klasse 6 · Grundlagen', icon: '🔊',
    title: 'Dehnung und Schärfung',
    subtitle: 'Kurze und lange Selbstlaute (Vokale) sicher hören',
    subtopics: [
      {
        id: 'k6-m05-s1',
        title: 'Konsonantenverdopplung, ck und tz nach kurzem Vokal',
        subtitle: 'Wann steht Doppelkonsonant, ck oder tz?',
        theory: {
          rule: 'Nach kurzem, betontem Vokal steht ein Doppelkonsonant; für kk und zz schreibt man ck und tz (Katze, Brücke).',
          merksatz: 'Kurzer Vokal + k = ck, kurzer Vokal + z = tz – nie kk, nie zz!',
          probe: 'Sprechprobe: Ist der Vokal davor kurz (Rock, Katze, Brücke), steht ck bzw. tz.',
          signalWords: 'kurzer Vokal + k → ck (Rock, Brücke); kurzer Vokal + z → tz (Katze, Mütze)',
          typicalTrap: 'Nicht „kk“ oder „zz“ schreiben: Im Deutschen steht immer ck bzw. tz.',
          examples: [
            { ok: 'die Katze und die Brücke', bad: 'die Kaze und die Brücke', why: 'Kurzes a in „Katze“ → tz, nicht einfaches z.' },
            { ok: 'die Brücke über den Bach', bad: 'die Brüke über den Bach', why: 'Kurzes ü in „Brücke“ → ck, nicht einfaches k.' },
            { ok: 'Der Rock ist kurz.', bad: 'Der Rok ist kurz.', why: 'Kurzes o in „Rock“ → ck, nicht einfaches k.' }
          ]
        },
        seedQuestions: [
          { type: 'mc', topic: 'ck und tz', prompt: 'Welche Schreibweise ist richtig?', options: ['die Katze & die Brücke', 'die Katze & die Brüke', 'die Kaze & die Brücke', 'die Kaze & die Brüke'], correct: 0, rule: 'Nach kurzem Vokal steht „tz“ und „ck“.' }
        ]
      },
      {
        id: 'k6-m05-s2',
        title: 'Ausnahmeregel: Nach l, m, n, r steht nie tz und nie ck!',
        subtitle: 'Konsonantenhäufung vermeiden',
        theory: {
          rule: 'Nach den Konsonanten l, m, n, r steht nie „ck“ oder „tz“, sondern einfaches „k“ bzw. „z“ (Herz, Wolke, tanzen, Holz).',
          merksatz: 'Nach l, m, n, r – das merke ja – steht nie tz und nie ck!',
          probe: 'Buchstabenprobe: Steht vor dem k oder z ein l, m, n oder r? Dann nur einfaches „k“ bzw. „z“.',
          signalWords: 'Herz, Wolke, Holz, Pelz, Sturz, Schmerz, tanzen',
          typicalTrap: 'Typischer Fehler: „Schmertz“ statt „Schmerz“ – vor dem z steht ein r, also nur einfaches z!',
          examples: [
            { ok: 'die Wolke am Himmel', bad: 'die Wolcke am Himmel', why: 'Nach l steht kein ck, sondern einfaches k in „Wolke“.' },
            { ok: 'Der Sturz war hart.', bad: 'Der Sturtz war hart.', why: 'Nach r steht einfaches z: „Sturz“ statt „Sturtz“.' },
            { ok: 'Das Holz und der Pelz', bad: 'Das Holtz und der Pelz', why: 'Nach l steht einfaches z in „Holz“ und „Pelz“.' }
          ]
        },
        seedQuestions: [
          { type: 'mc', topic: 'Kein ck/tz nach Konsonant', prompt: 'Welches Wort ist richtig geschrieben?', options: ['das Herz & die Wolke', 'das Hertz & die Wolcke', 'das Herz & die Wolcke', 'das Hertz & die Wolke'], correct: 0, rule: 'Nach r und l folgt einfaches z bzw. k.' }
        ]
      },
      {
        id: 'k6-m05-s3',
        title: 'Kennzeichnung langer Vokale (ie, Doppelvokal, Dehnungs-h)',
        subtitle: 'Wann steht ein Dehnungs-h?',
        theory: {
          rule: 'Ein langer Vokal wird durch Dehnungs-h (meist vor l, m, n, r: Sohn, fahren), Doppelvokal (Boot) oder „ie“ (Brief) gekennzeichnet.',
          merksatz: 'ie klingt immer lang – und das Dehnungs-h steht meist vor l, m, n, r!',
          probe: 'Wortfamilienprobe: Ein verwandtes Wort mit gleichem Stamm zeigt die Schreibung: fahren → Fahrer, lehren → Lehrer.',
          signalWords: 'ie bei langem i (Brief, Liebe, viel); Dehnungs-h vor l, m, n, r (Sohn, nehmen, Uhr, Stuhl)',
          typicalTrap: '„ihm“ und „ihn“ haben ein Dehnungs-h; die Präposition „im“ (in dem) nicht – nicht verwechseln!',
          examples: [
            { ok: 'Der Sohn fährt zur Schule.', bad: 'Der Son fährt zur Schule.', why: 'Langer Vokal vor n: Dehnungs-h in „Sohn“.' },
            { ok: 'Der Brief liegt auf dem Tisch.', bad: 'Der Brif liegt auf dem Tisch.', why: 'Langes i wird mit „ie“ geschrieben.' },
            { ok: 'Ich gebe ihm den Stift.', bad: 'Ich gebe im den Stift.', why: 'Das Pronomen „ihm“ hat ein Dehnungs-h; „im“ ist die Verschmelzung von in + dem.' }
          ]
        },
        seedQuestions: [
          { type: 'mc', topic: 'Dehnungs-h', prompt: 'Vor welchen Konsonanten steht häufig ein Dehnungs-h?', options: ['Vor l, m, n, r (z. B. Stuhl, nehmen, Sohn, fahren)', 'Vor p, t, k', 'Vor s, ß, z', 'Vor b, d, g'], correct: 0, rule: 'Das Dehnungs-h steht vor l, m, n, r.' }
        ]
      }
    ]
  },
  {
    id: 'k6-m06', grade: '6', unit: 'Basiswissen Klasse 6 · Grundlagen', icon: '🐍',
    title: 's-Laute: s, ss oder ß',
    subtitle: 'Vokallänge prüfen (Heysesche s-Schreibung)',
    subtopics: [
      {
        id: 'k6-m06-s1',
        title: 'Stimmhaftes „s“ vs. stimmloses „ss / ß“',
        subtitle: 'Die Summprobe für weiches s',
        theory: {
          rule: 'Weiches, stimmhaftes s (Hase, Rose, lesen, Häuser) schreibt man immer mit einfachem „s“.',
          merksatz: 'Summt das s wie eine Biene (Ha-se, Häu-ser) → immer einfaches „s“!',
          probe: 'Summprobe: Sprich das Wort langsam in Silben (Ha-se, Ro-se, le-sen). Summt das s zwischen zwei Vokalen, schreibt man einfaches „s“.',
          typicalTrap: 'Achtung: Ein weiches s wird nie als „ß“ geschrieben – „ß“ steht nur bei scharfem s nach langem Vokal oder Diphthong (Straße, heiß).',
          examples: [
            { ok: 'Der Hase läuft über die Wiese.', bad: 'Der Hasse läuft über die Wiese.', why: 'Stimmhaftes s in „Ha-se“ → einfaches „s“, nie „ss“.' },
            { ok: 'Die Rose blüht im Garten.', bad: 'Die Roße blüht im Garten.', why: 'Weiches s in „Ro-se“ → einfaches „s“, kein „ß“.' },
            { ok: 'Wir lesen die Sätze laut vor.', bad: 'Wir lessen die Sätze laut vor.', why: 'Weiches s in „le-sen“ (zwischen Vokalen) → einfaches „s“.' }
          ]
        },
        seedQuestions: [
          { type: 'mc', topic: 's vs. ß', prompt: '„Auf der ___ (Straße / Strasse) lief ein kleiner ___ (Hase / Hasse).“', options: ['Straße / Hase', 'Strasse / Hase', 'Straße / Hasse', 'Strasse / Hasse'], correct: 0, rule: '„Straße“ (langer Vokal → ß), „Hase“ (stimmhaftes s → s).' }
        ]
      },
      {
        id: 'k6-m06-s2',
        title: 'Kurzer Vokal → „ss“',
        subtitle: 'Fluss, Kuss, müssen, er floss',
        theory: {
          rule: 'Steht scharfes s nach einem kurzen Vokal, schreibt man „ss“ (Fluss, Kuss, müssen, er floss) – nie „ß“.',
          merksatz: 'Scharfes s nach kurzem Vokal = „ss“!',
          probe: 'Sprechprobe: Klingt der Vokal vor dem s kurz (Kuss, Fluss, Schloss), steht „ss“. Bei langem Vokal oder ei/au/eu/äu steht „ß“.',
          signalWords: 'kurzer Vokal vor dem s: a, e, i, o, u, ö, ü – z. B. Fluss, Kuss, Schloss, Biss, müssen, er floss',
          typicalTrap: 'Nicht nach dem Klang der Endung raten: „Fuß“ (langes u) → ß, aber „Fluss“ (kurzes u) → ss!',
          examples: [
            { ok: 'Der Bach floss schnell den Berg hinab.', bad: 'Der Bach floß schnell den Berg hinab.', why: 'Kurzes o in „floss“ → Doppel-s, nicht „ß“.' },
            { ok: 'Wir müssen den Fluss überqueren.', bad: 'Wir müssen den Fluß überqueren.', why: 'Kurzes u in „Fluss“ verlangt „ss“.' },
            { ok: 'Der Kuss auf dem Schloss war ein Geheimnis.', bad: 'Der Kuß auf dem Schloss war ein Geheimnis.', why: 'Kurzes u in „Kuss“ → „ss“, kein „ß“.' }
          ]
        },
        seedQuestions: [
          { type: 'mc', topic: 'Kurzer Vokal ss', prompt: 'Welche Schreibweise stimmt? „Er ___ (floss / floß) schnell den Berg hinab.“', options: ['floss', 'floß', 'flos', 'flohs'], correct: 0, rule: '„floss“ wird mit kurzem o gesprochen → „ss“.' }
        ]
      },
      {
        id: 'k6-m06-s3',
        title: 'Langer Vokal oder Diphthong → „ß“',
        subtitle: 'Straße, Fuß, süß, heißen, draußen',
        theory: {
          rule: 'Scharfes s nach langem Vokal (Straße, Fuß, süß) oder nach ei, au, eu, äu (heißen, draußen) schreibt man „ß“.',
          merksatz: 'Scharfes s nach langem Vokal oder nach ei, au, eu, äu = „ß“!',
          probe: 'Sprechprobe mit Vergleichswort: Ist der Vokal davor lang (Fuß, Straße), steht „ß“; ist er kurz (Fluss, Kuss), steht „ss“.',
          signalWords: 'langer Vokal oder Diphthong davor: a, o, u, i, ü, ö, ei, au, eu, äu (Fuß, süß, heißen, draußen)',
          typicalTrap: 'Nach kurzem Vokal immer „ss“ (Fluss, nass); die Konjunktion heißt „dass“, nicht „daß“.',
          examples: [
            { ok: 'Erdbeeren mit süßer Sahne', bad: 'Erdbeeren mit süsser Sahne', why: 'Langes ü in „süß“ → „ß“.' },
            { ok: 'Die Straße ist breit.', bad: 'Die Strasse ist breit.', why: 'Langes a in „Straße“ → „ß“.' },
            { ok: 'Ich heiße Mia.', bad: 'Ich heisse Mia.', why: 'Diphthong „ei“ → „ß“, nicht „ss“.' }
          ]
        },
        seedQuestions: [
          { type: 'gap', topic: 'Langer Vokal ß', prompt: 'Ergänze richtig: „Zum Nachtisch gibt es Erdbeeren mit ___ (süßer / süsser) Sahne.“', answer: 'süßer', rule: 'Langes ü → „ß“.' }
        ]
      }
    ]
  },
  {
    id: 'k6-m07', grade: '6', unit: 'Basiswissen Klasse 6 · Grundlagen', icon: '🗨️',
    title: 'Wörtliche Rede & Zeichensetzung',
    subtitle: 'Anführungszeichen und Begleitsatz richtig setzen',
    subtopics: [
      {
        id: 'k6-m07-s1',
        title: 'Vorangestellter Begleitsatz',
        subtitle: 'Doppelpunkt vor der Rede, Punkt/!/? innerhalb',
        theory: {
          rule: 'Begleitsatz vorne endet mit Doppelpunkt; Satzzeichen der Rede stehen vor den oberen Anführungszeichen.',
          merksatz: 'Begleitsatz vorne → Doppelpunkt → „Rede!“',
          probe: 'Umstellprobe: Steht der Begleitsatz vorne, folgt direkt ein Doppelpunkt; die Rede steht danach in „…“ mit ihren Satzzeichen innen.',
          signalWords: 'Begleitsatz vorne: „sagte:“, „fragte:“, „rief:“, „antwortete:“ – der Doppelpunkt kündigt die Rede an.',
          typicalTrap: 'Kein Komma nach dem vorangestellten Begleitsatz – der Doppelpunkt ersetzt es.',
          examples: [
            { ok: 'Der Lehrer rief: „Bitte schlagt Seite 42 auf!“', bad: 'Der Lehrer rief, „Bitte schlagt Seite 42 auf!“', why: 'Nach vorangestelltem Begleitsatz steht ein Doppelpunkt, kein Komma.' },
            { ok: 'Mia fragte: „Kommst du mit?“', bad: 'Mia fragte: „Kommst du mit.“', why: 'Eine Frage bleibt eine Frage: Das Fragezeichen steht innerhalb der Anführungszeichen.' },
            { ok: 'Die Mutter antwortete: „Nein.“', bad: 'Die Mutter antwortete. „Nein.“', why: 'Der Begleitsatz ist unvollständig und wird mit Doppelpunkt an die Rede angeschlossen.' }
          ]
        },
        seedQuestions: [
          { type: 'words', topic: 'Vorangestellter Begleitsatz', prompt: 'Setze den Satz mit vorangestelltem Begleitsatz zusammen:', words: ['Der', 'Lehrer', 'rief:', '„Bitte', 'schlagt', 'Seite', '42', 'auf!“'], answer: 'Der Lehrer rief: „Bitte schlagt Seite 42 auf!“', rule: 'Doppelpunkt nach dem Begleitsatz.' }
        ]
      },
      {
        id: 'k6-m07-s2',
        title: 'Nachgestellter Begleitsatz',
        subtitle: 'Punkt entfällt, Frage-/Ausrufezeichen bleiben + Komma danach',
        theory: {
          rule: 'Bei Aussagesätzen entfällt der Punkt in der Rede; ? und ! bleiben stehen. Nach den Anführungszeichen folgt ein Komma.',
          merksatz: 'Punkt fällt weg, ? und ! bleiben – und NACH den Anführungszeichen kommt immer ein Komma!',
          probe: 'Weglassprobe: Ohne Begleitsatz steht die Rede allein. Endet sie mit ? oder !, bleibt das Zeichen; endet sie mit einem Punkt, entfällt er.',
          signalWords: 'sagte Mia, fragte er, rief sie – nach den Anführungszeichen, mit Komma davor',
          typicalTrap: 'Nach schließenden Anführungszeichen steht ein Komma – nie ein Punkt oder gar nichts.',
          examples: [
            { ok: '„Kommst du heute mit ins Schwimmbad?“, fragte Mia.', bad: '„Kommst du heute mit ins Schwimmbad?“ fragte Mia.', why: 'Nach den Anführungszeichen steht vor dem Begleitsatz immer ein Komma.' },
            { ok: '„Ich komme morgen“, sagte Mia.', bad: '„Ich komme morgen.“, sagte Mia.', why: 'Bei Aussagesätzen entfällt der Punkt innerhalb der Rede.' },
            { ok: '„Komm schnell!“, rief Mia.', bad: '„Komm schnell.“, rief Mia.', why: 'Das Ausrufezeichen der Rede bleibt erhalten.' }
          ]
        },
        seedQuestions: [
          { type: 'mc', topic: 'Nachgestellter Begleitsatz', prompt: 'Welcher Satz ist fehlerfrei?', options: ['„Kommst du heute mit ins Schwimmbad?“, fragte Mia.', '„Kommst du heute mit ins Schwimmbad“, fragte Mia?', '„Kommst du heute mit ins Schwimmbad?“ fragte Mia.', '„Kommst du heute mit ins Schwimmbad?“, fragte Mia freundlich.'], correct: 0, rule: 'Fragezeichen vor Schlusszeichen + Komma vor Begleitsatz.' }
        ]
      },
      {
        id: 'k6-m07-s3',
        title: 'Eingeschobener Begleitsatz',
        subtitle: 'Wenn der Begleitsatz mitten im Satz steht',
        theory: {
          rule: 'Vor und nach dem eingeschobenen Begleitsatz steht ein Komma; der zweite Teil der Rede geht klein weiter.',
          merksatz: 'Wird ein Satz geteilt, steht um den Begleitsatz herum jeweils ein Komma und es geht klein weiter!',
          probe: 'Weglassprobe: Ohne Begleitsatz ergibt die Rede einen Satz („Morgen fahren wir endlich los.“) – die Fortsetzung bleibt klein.',
          signalWords: 'erklärte Tom, sagte er, fragte sie – mitten in der Rede, mit Komma davor und danach',
          typicalTrap: 'Großschreibung nur nach Punkt: Läuft die Rede als ein Satz weiter, schreibt man klein – auch nach dem Begleitsatz.',
          examples: [
            { ok: '„Morgen“, erklärte Tom, „fahren wir endlich los.“', bad: '„Morgen“, erklärte Tom, „Fahren wir endlich los.“', why: 'Derselbe Satz geht weiter, daher kleiner Anfang nach dem Begleitsatz.' },
            { ok: '„Morgen“, erklärte Tom, „fahren wir.“', bad: '„Morgen“, erklärte Tom „fahren wir.“', why: 'Auch vor dem zweiten Redeteil steht ein Komma.' },
            { ok: '„Ich komme“, sagte er, „sofort.“', bad: '„Ich komme“, sagte er. „sofort.“', why: 'Ein Punkt würde den Satz trennen; die Rede läuft als ein Satz weiter.' }
          ]
        },
        seedQuestions: [
          { type: 'mc', topic: 'Eingeschobener Begleitsatz', prompt: 'Welcher Satz mit eingeschobenem Begleitsatz ist korrekt?', options: ['„Morgen“, erklärte Tom, „fahren wir los.“', '„Morgen“, erklärte Tom „fahren wir los.“', '„Morgen.“ erklärte Tom, „Fahren wir los.“', '„Morgen“, erklärte Tom, „fahren wir jetzt los.“'], correct: 0, rule: 'Komma vor und nach dem Begleitsatz.' }
        ]
      }
    ]
  },
  {
    id: 'k6-m08', grade: '6', unit: 'Basiswissen Klasse 6 · Grundlagen', icon: '🔍',
    title: 'Relativsätze & Relativpronomen',
    subtitle: 'Genus & Numerus vom Bezugswort, Kasus vom Nebensatz',
    subtopics: [
      {
        id: 'k6-m08-s1',
        title: 'Relativpronomen im Nominativ & Akkusativ',
        subtitle: 'der / die / das vs. den / die / das',
        theory: {
          rule: 'Genus und Numerus richten sich nach dem Bezugswort, der Kasus nach dem Verb im Relativsatz.',
          merksatz: 'Geschlecht & Zahl vom Bezugswort – der Fall vom Verb im Relativsatz!',
          probe: 'Ersatzprobe: Ersetze das Relativpronomen durch „er/sie/es“ (Subjekt → Nominativ) oder „ihn/sie/es“ (Objekt → Akkusativ) – der passende Fall entscheidet.',
          signalWords: 'Nominativ: Relativsatz mit Subjekt (der wohnt, die kommt, das stattfand); Akkusativ: Objekt (den du kennst)',
          typicalTrap: '„den“ nur bei maskulinem Bezugswort im Akkusativ; im Nominativ heißt es immer „der“, nie „den“.',
          examples: [
            { ok: 'Das Konzert, das gestern stattfand, war ausverkauft.', bad: 'Das Konzert, was gestern stattfand, war ausverkauft.', why: 'Bezugswort „das Konzert“ → „das“; „was“ bezieht sich nur auf alles, etwas oder nichts.' },
            { ok: 'Die Frau, die dort wohnt, ist Lehrerin.', bad: 'Die Frau, den dort wohnt, ist Lehrerin.', why: 'Feminines Bezugswort im Nominativ (Subjekt „wohnt“) → „die“.' },
            { ok: 'Ich sehe den Mann, den du kennst.', bad: 'Ich sehe den Mann, der du kennst.', why: '„du kennst“ verlangt den Akkusativ: „den“ bei maskulinem „Mann“.' }
          ]
        },
        seedQuestions: [
          { type: 'gap', topic: 'Relativpronomen', prompt: 'Ergänze das Relativpronomen: „Das Konzert, ___ gestern stattfand, war ausverkauft.“', answer: 'das', altAnswers: ['welches'], rule: 'Bezugswort „das Konzert“ (Neutrum Nominativ) → „das“.' }
        ]
      },
      {
        id: 'k6-m08-s2',
        title: 'Relativpronomen im Dativ (dem, der, denen)',
        subtitle: 'Besonders Plural Dativ „denen“ sicher anwenden',
        theory: {
          rule: 'Verlangt das Verb im Relativsatz den Dativ (helfen, danken, gefallen), lautet das Pronomen: m/n „dem“, f „der“, Plural „denen“.',
          merksatz: 'Plural Dativ beim Relativpronomen heißt immer „denen“ (Die Schüler, denen...)!',
          probe: 'Ersatzprobe: Ersetze das Pronomen durch „ihm“ (m/n), „ihr“ (f) oder „ihnen“ (Plural). Passt es, ist der Dativ richtig.',
          signalWords: 'Dativ-Verben: helfen, danken, gefallen, gehören, Spaß machen, schmecken, zuhören',
          typicalTrap: 'Maskulinum im Dativ heißt „dem“, nicht „den“ – „den“ ist Akkusativ. Der Plural im Dativ ist nie „die“!',
          examples: [
            { ok: 'Die Schüler, denen das Projekt Spaß machte, präsentierten stolz.', bad: 'Die Schüler, den das Projekt Spaß machte, präsentierten stolz.', why: '„Spaß machen“ verlangt den Dativ („den Schülern“) → Plural „denen“.' },
            { ok: 'Der Hund, dem ich geholfen habe, ist jetzt gesund.', bad: 'Der Hund, den ich geholfen habe, ist jetzt gesund.', why: '„helfen“ verlangt den Dativ („dem Hund“) → Maskulinum „dem“, nicht „den“.' },
            { ok: 'Die Lehrerin, der ich danke, erklärt sehr gut.', bad: 'Die Lehrerin, die ich danke, erklärt sehr gut.', why: '„danken“ verlangt den Dativ („der Lehrerin“) → Femininum „der“.' }
          ]
        },
        seedQuestions: [
          { type: 'mc', topic: 'Relativpronomen Plural Dativ', prompt: '„Die Schüler, ___ das Projekt besonders Spaß machte, präsentierten stolz.“', options: ['denen', 'die', 'der', 'deren'], correct: 0, rule: 'Plural Dativ → „denen“.' }
        ]
      },
      {
        id: 'k6-m08-s3',
        title: 'Relativpronomen im Genitiv (dessen, deren)',
        subtitle: 'Besitzverhältnisse im Relativsatz ausdrücken',
        theory: {
          rule: 'Der Genitiv zeigt einen Besitz an: „dessen“ (Maskulinum/Neutrum Singular), „deren“ (Femininum Singular und Plural). Genus und Numerus richten sich nach dem Bezugswort, nicht nach dem Besitz.',
          merksatz: 'Maskulin / Neutrum Singular = „dessen“. Feminin Singular & Plural = „deren“!',
          probe: 'Frageprobe: Frage „Wessen …?“ – die Form passt zum Bezugswort (der Autor, das Buch), nicht zum Besitz (Buch, Seiten).',
          signalWords: 'Ersatzprobe für „sein/seine“ oder „ihr/ihre“: „dessen Buch“ = „sein Buch“, „deren Buch“ = „ihr Buch“',
          typicalTrap: 'Nicht nach dem Besitz (Buch, Seiten) entscheiden, sondern nach dem Bezugswort!',
          examples: [
            { ok: 'Der Autor, dessen Buch wir lesen, kommt an unsere Schule.', bad: 'Der Autor, deren Buch wir lesen, kommt an unsere Schule.', why: 'Bezugswort „der Autor“ ist maskulin Singular → „dessen“.' },
            { ok: 'Das Buch, dessen Seiten vergilbt sind, ist sehr alt.', bad: 'Das Buch, deren Seiten vergilbt sind, ist sehr alt.', why: 'Bezugswort „das Buch“ ist Neutrum → „dessen“, obwohl „Seiten“ im Plural steht.' },
            { ok: 'Die Schülerinnen, deren Projekt gewonnen hat, freuen sich.', bad: 'Die Schülerinnen, dessen Projekt gewonnen hat, freuen sich.', why: 'Bezugswort ist Plural → „deren“, nicht „dessen“.' }
          ]
        },
        seedQuestions: [
          { type: 'mc', topic: 'Relativpronomen Genitiv', prompt: '„Die Autorin, ___ neuen Roman wir im Unterricht besprechen, liest heute vor.“', options: ['deren', 'dessen', 'der', 'denen'], correct: 0, rule: 'Femininum Singular Genitiv → „deren“.' }
        ]
      }
    ]
  },
  {
    id: 'k6-m09', grade: '6', unit: 'Basiswissen Klasse 6 · Wortbildung', icon: '🧩',
    title: 'Wortbildung & Wortfelder',
    subtitle: 'Nachsilben, Wortfamilien und bedeutungsverwandte Wörter',
    subtopics: [
      {
        id: 'k6-m09-s1',
        title: 'Nomen durch Nachsilben bilden',
        subtitle: '-ung, -heit, -keit, -schaft',
        theory: {
          rule: 'Die Nachsilben -ung, -heit, -keit und -schaft bilden Nomen, die fast immer feminin sind (die Zeitung, die Freiheit).',
          merksatz: 'Nachsilbe erkennen → Wortart und Artikel bestimmen!',
          probe: 'Artikelprobe: Setze „die“ vor das Wort – bei -ung, -heit, -keit und -schaft klingt es fast immer richtig. Stammwort suchen: Freund → Freundschaft, frei → Freiheit.',
          signalWords: '-ung, -heit, -keit, -schaft (feminin); -chen, -lein (neutral); -er, -ling (meist maskulin)',
          typicalTrap: 'Nicht jedes Wort auf -ung ist feminin: der Schwung, der Sprung sind maskulin.',
          examples: [
            { ok: 'Die Freundschaft ist wichtig.', bad: 'Das Freundschaft ist wichtig.', why: '-schaft ist feminin: die Freundschaft.' },
            { ok: 'Die Freiheit ist kostbar.', bad: 'Das Freiheit ist kostbar.', why: '-heit ist feminin: die Freiheit.' },
            { ok: 'Die Zeitung liegt auf dem Tisch.', bad: 'Das Zeitung liegt auf dem Tisch.', why: '-ung ist feminin: die Zeitung.' }
          ]
        },
        seedQuestions: [
          { type: 'mc', topic: 'Nomen-Nachsilben', prompt: 'Mit welcher Nachsilbe ist „Freundschaft“ gebildet?', options: ['-schaft', '-ung', '-heit', '-keit'], correct: 0, rule: 'Freundschaft wird mit der Nachsilbe -schaft gebildet.' }
        ]
      },
      {
        id: 'k6-m09-s2',
        title: 'Adjektive durch Nachsilben bilden',
        subtitle: '-lich, -ig, -bar, -los',
        theory: {
          rule: 'Nachsilben wie -lich, -ig, -bar und -los bilden Adjektive und geben dem Wort eine neue Bedeutung.',
          merksatz: 'Endung -lich, -ig, -bar oder -los → meist ein Adjektiv!',
          probe: 'Stammprobe: Stammwort und Nachsilbe verbinden (Freund → freundlich, Hoffnung → hoffnungslos) – so erkennst du auch Fugen-Laute wie das -s-.',
          signalWords: '-ig (mutig, windig), -lich (freundlich, kindlich), -bar (sichtbar, lesbar), -los (sorglos, hoffnungslos)',
          typicalTrap: 'Nur eine Nachsilbe anhängen (sichtbar, nicht sichtbarlich) und das Fugen-s nicht vergessen (hoffnungslos).',
          examples: [
            { ok: 'Er war sehr freundlich.', bad: 'Er war sehr freundig.', why: 'Freund + -lich = freundlich; „freundig“ gibt es nicht.' },
            { ok: 'Die Lage war hoffnungslos.', bad: 'Die Lage war hoffnunglos.', why: 'Fugen-s: Hoffnung + -los = hoffnungslos.' },
            { ok: 'Die Schrift ist sichtbar.', bad: 'Die Schrift ist sichtbarlich.', why: 'Nur eine Nachsilbe: -bar bildet das Adjektiv, kein zweites -lich.' }
          ]
        },
        seedQuestions: [
          { type: 'mc', topic: 'Adjektiv-Nachsilben', prompt: 'Mit welcher Nachsilbe ist „freundlich“ gebildet?', options: ['-lich', '-ig', '-bar', '-los'], correct: 0, rule: 'freundlich wird mit -lich gebildet.' }
        ]
      },
      {
        id: 'k6-m09-s3',
        title: 'Wortfamilien und Wortfelder',
        subtitle: 'Gemeinsamer Wortstamm vs. gemeinsame Bedeutung',
        theory: {
          rule: 'Wörter einer Wortfamilie haben denselben Wortstamm (fahren, Fahrer, Abfahrt). Wörter eines Wortfeldes sind bedeutungsverwandt und gehören zu einem Thema (gehen, laufen, wandern).',
          merksatz: 'Gleicher Stamm = Wortfamilie. Gleiches Thema = Wortfeld.',
          probe: 'Stammprobe: Gibt es einen gemeinsamen Wortstamm (fahr-)? Bedeutungsprobe: Passen die Wörter zu einem Thema (Bewegung)? Dann ist es ein Wortfeld.',
          signalWords: 'Wortfamilie: gleicher Stamm (fahr-, schreib-) · Wortfeld: gleiches Thema (Bewegung: gehen, laufen, schreiten)',
          typicalTrap: 'Gleicher Anfangsbuchstabe reicht nicht: „Fenster“ gehört nicht zu „fahren“, auch wenn beide mit F beginnen.',
          examples: [
            { ok: 'Wortfamilie „fahren“: Fahrer, Abfahrt', bad: 'Wortfamilie „fahren“: Fahrer, Abfahrt, Lehrer', why: '„Lehrer“ hat den Stamm „lehr-“ und gehört nicht zu „fahren“.' },
            { ok: 'Wortfeld „Bewegung“: gehen, laufen, wandern', bad: 'Wortfeld „Bewegung“: gehen, laufen, Buch', why: '„Buch“ passt thematisch nicht zum Wortfeld Bewegung.' }
          ]
        },
        seedQuestions: [
          { type: 'mc', topic: 'Wortfamilien & Wortfelder', prompt: 'Welche Gruppe ist eine Wortfamilie zu „fahren“?', options: ['Fahrer, Abfahrt, Einfahrt', 'gehen, laufen, marschieren', 'Buch, Heft, Stift', 'rennen, sprinten, rennen'], correct: 0, rule: 'Alle Wörter der Wortfamilie fahren enthalten denselben Wortstamm.' }
        ]
      }
    ]
  },
  {
    id: 'k6-m10', grade: '6', unit: 'Basiswissen Klasse 6 · Textsorten', icon: '📚',
    title: 'Fabeln, Kurzgeschichten & Berichte',
    subtitle: 'Textsorte bestimmen und sachlich berichten',
    subtopics: [
      {
        id: 'k6-m10-s1',
        title: 'Fabeln und Kurzgeschichten',
        subtitle: 'Merkmale und Lehre erkennen',
        theory: {
          rule: 'Eine Fabel ist eine kurze, meist tierische Geschichte mit einer allgemeinen Lehre am Ende. Eine Kurzgeschichte erzählt ein Alltagsereignis knapp, oft mit offenem Schluss.',
          merksatz: 'Fabel = Tiere + Lehre. Kurzgeschichte = Alltag + offener Schluss.',
          probe: 'Lehrprobe: Steht am Ende eine allgemeingültige Lebensweisheit? Dann ist es eine Fabel. Schlussprobe: Endet der Text offen oder überraschend, spricht das für eine Kurzgeschichte.',
          signalWords: 'Fabel: Tiere als Figuren, Moral am Schluss · Kurzgeschichte: Alltag, wenige Figuren, Wendepunkt',
          typicalTrap: 'Die Lehre einer Fabel ist allgemeingültig. Die reine Nacherzählung („der Fuchs war schlau“) reicht nicht als Deutung.',
          examples: [
            { ok: 'Die Fabel endet mit einer allgemeinen Lehre.', bad: 'Die Kurzgeschichte endet mit einer allgemeinen Lehre.', why: 'Eine allgemeine Lehre am Schluss ist typisch für die Fabel.' },
            { ok: 'Die Kurzgeschichte endet mit einem offenen Schluss.', bad: 'Die Fabel endet mit einem offenen Schluss.', why: 'Ein offener Schluss ist typisch für die Kurzgeschichte, nicht für die Fabel.' }
          ]
        },
        seedQuestions: [
          { type: 'mc', topic: 'Fabeln & Kurzgeschichten', prompt: 'Welches Merkmal kennzeichnet eine Fabel?', options: ['Tiere und eine klare Lehre', 'Eine lange wissenschaftliche Statistik', 'Nur Zahlen und Diagramme', 'Ein persönlicher Brief'], correct: 0, rule: 'Fabeln nutzen meist vermenschlichte Tiere für eine Lehre.' }
        ]
      },
      {
        id: 'k6-m10-s2',
        title: 'Eine Erzählung verfassen',
        subtitle: 'Spannungsbogen, Präteritum und wörtliche Rede',
        theory: {
          rule: 'Eine Erzählung schildert Ereignisse chronologisch: Einleitung, Spannungsaufbau, Höhepunkt, Lösung und Schluss. Die Erzählzeit ist das Präteritum.',
          merksatz: 'Einleitung → Spannung → Höhepunkt → Lösung, und alles im Präteritum!',
          probe: 'Zeitprobe: Stehen alle Erzählverben im Präteritum (ging, sah, lief)? Ein Wechsel ins Präsens bricht die Erzählzeit.',
          signalWords: 'Zeitangaben: zuerst, plötzlich, danach, schließlich, am Ende · Spannung: kurze Sätze, Fragen',
          typicalTrap: 'Starke Verben haben im Präteritum einen Vokalwechsel: nicht „laufte“, sondern „lief“.',
          examples: [
            { ok: 'Am Morgen erreichte Mia den Bahnhof.', bad: 'Am Morgen erreicht Mia den Bahnhof.', why: 'Erzählende Texte bleiben im Präteritum; „erreicht“ wäre ein Zeitbruch.' },
            { ok: 'Mia lief schnell los.', bad: 'Mia laufte schnell los.', why: 'Das starke Verb „laufen“ bildet das Präteritum „lief“, nicht „laufte“.' },
            { ok: 'Plötzlich klingelte ihr Handy.', bad: 'Plötzlich klingelt ihr Handy.', why: 'Auch der Höhepunkt wird im Präteritum erzählt: „klingelte“.' }
          ]
        },
        seedQuestions: [
          { type: 'mc', topic: 'Erzählungen verfassen', prompt: 'Welche Zeitform ist in einer Erzählung die typische Erzählzeit?', options: ['Präteritum', 'Futur I', 'Futur II', 'Imperativ'], correct: 0, rule: 'Die Erzählzeit ist meist das Präteritum.' }
        ]
      },
      {
        id: 'k6-m10-s3',
        title: 'Sachlich berichten',
        subtitle: 'W-Fragen, Neutralität und klarer Ablauf',
        theory: {
          rule: 'Ein Bericht informiert sachlich, neutral und chronologisch über ein reales Ereignis. Er beantwortet die W-Fragen (Wer, Was, Wann, Wo, Warum, Wie) ohne persönliche Wertung.',
          merksatz: 'Sachlich – neutral – chronologisch – Fakten statt Meinung!',
          probe: 'W-Fragen-Probe: Beantwortet der Satz eine W-Frage mit einem überprüfbaren Fakt? Wertungsprobe: Enthält er Wörter wie „super“ oder „langweilig“, gehört er nicht in den Bericht.',
          signalWords: 'Sachlich: am Freitag, um 10 Uhr, laut Angaben · Wertend (vermeiden): super, toll, langweilig, schlecht',
          typicalTrap: 'Berichte stehen meist im Präteritum oder Perfekt („fand … statt“), nicht im Präsens. Wertungen gehören in einen Kommentar.',
          examples: [
            { ok: 'Das Turnier war für alle Klassen geplant.', bad: 'Das Turnier war für alle Klassen super.', why: 'Das Wort „super“ ist eine persönliche Wertung; der Bericht nennt nur Fakten.' },
            { ok: 'Am Freitag fand ein Sportturnier statt.', bad: 'Am Freitag findet ein Sportturnier statt.', why: 'Berichte stehen meist im Präteritum: „fand … statt“.' },
            { ok: 'Laut Angaben der Schulleitung begann das Turnier um 10 Uhr.', bad: 'Laut Meinung der Schulleitung begann das Turnier um 10 Uhr.', why: 'Ein sachlicher Bericht stützt sich auf Angaben und Fakten, nicht auf Meinungen.' }
          ]
        },
        seedQuestions: [
          { type: 'mc', topic: 'Sachlich berichten', prompt: 'Welche Textsorte beantwortet die W-Fragen sachlich und neutral?', options: ['Bericht', 'Fabel', 'Sprichwort', 'Kurzgeschichte'], correct: 0, rule: 'Ein Bericht informiert sachlich und chronologisch.' }
        ]
      }
    ]
  }
];

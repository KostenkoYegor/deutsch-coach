// Format: [catIdx, posCode, term, forms, clue, wrong, sentence]
const RAW_VOCAB_DATA_PART2 = [
  // ==================== 8: GESUNDHEIT, KÖRPER & SPORT (100 Wörter) ====================
  [8, 'N', 'die Gesundheit', 'nur Sg.', 'Zustand körperlichen und geistigen Wohlbefindens', 'die Gesuntheit', 'Regelmäßige Bewegung an der frischen Luft stärkt ___.'],
  [8, 'N', 'die Bewegung', 'Pl. -en', 'körperliche Aktivität oder Ortsveränderung', 'die Bewegunk', 'Nach langem Sitzen tut etwas ___ im Freien besonders gut.'],
  [8, 'N', 'die Ernährung', 'nur Sg.', 'Aufnahme von Nahrung und Getränken', 'die Ernärung', 'Eine ausgewogene ___ mit viel Gemüse liefert wichtige Vitamine.'],
  [8, 'N', 'die Ausdauer', 'nur Sg.', 'Fähigkeit, eine Belastung lange durchzuhalten', 'die Ausdauher', 'Durch regelmäßiges Radfahren verbessert man seine ___.'],
  [8, 'N', 'die Kraft', 'Pl. Kräfte', 'körperliche Stärke oder Energie', 'die Krafft', 'Für den Klimmzug braucht man viel ___ in den Armen.'],
  [8, 'N', 'das Gleichgewicht', 'nur Sg.', 'stabiler Zustand, ohne nach einer Seite zu kippen', 'das Gleichgewichd', 'Beim Turnen auf dem Schwebebalken ist ein gutes ___ entscheidend.'],
  [8, 'N', 'die Muskulatur', 'nur Sg.', 'Gesamtheit aller Muskeln des Körpers', 'die Muskulatuhr', 'Vor dem Training sollte man ___ gründlich aufwärmen.'],
  [8, 'N', 'das Gelenk', 'Pl. -e', 'bewegliche Verbindung zwischen zwei Knochen', 'das Gelenck', 'Dehnübungen halten Sehnen und ___ geschmeidig.'],
  [8, 'N', 'die Wirbelsäule', 'Pl. -n', 'zentrale Stütze des menschlichen Skeletts', 'die Wirbelssäule', 'Eine aufrechte Sitzhaltung entlastet die gesamte ___.'],
  [8, 'N', 'der Kreislauf', 'nur Sg.', 'Strömung des Blutes durch Herz und Gefäße', 'der Kreißlauf', 'Wechselduschen und Sport regen den ___ an.'],
  [8, 'N', 'die Atmung', 'nur Sg.', 'Aufnahme von Sauerstoff und Abgabe von Kohlendioxid', 'die Athmung', 'Eine ruhige, tiefe ___ hilft gegen Nervosität vor Prüfungen.'],
  [8, 'N', 'die Erholung', 'nur Sg.', 'Pause und Regeneration nach körperlicher oder geistiger Arbeit', 'die Erholunk', 'Ausreichend Schlaf ist die beste ___ für Körper und Gehirn.'],
  [8, 'N', 'die Verletzung', 'Pl. -en', 'Schädigung des Körpers durch einen Unfall oder Überlastung', 'die Verlezung', 'Durch gutes Aufwärmen beugt man ___ im Sport vor.'],
  [8, 'N', 'der Verband', 'Pl. -bände', 'Mullbinde zum Schutz einer Wunde', 'der Verbant', 'Die Schulärztin legte einen sauberen ___ um das Handgelenk.'],
  [8, 'N', 'das Fieber', 'nur Sg.', 'erhöhte Körpertemperatur bei einer Krankheit', 'das Fiber', 'Mit hohem ___ sollte man im Bett bleiben und viel trinken.'],
  [8, 'N', 'die Erkältung', 'Pl. -en', 'harmloser Infekt mit Schnupfen und Husten', 'die Erkältunk', 'Bei einer ___ helfen Tee, Ruhe und frische Luft.'],
  [8, 'N', 'das Medikament', 'Pl. -e', 'Arzneimittel zur Heilung oder Linderung von Beschwerden', 'das Medikamänt', 'Man nimmt ___ nur nach Rücksprache mit einem Arzt ein.'],
  [8, 'N', 'die Untersuchung', 'Pl. -en', 'ärztliche Prüfung des Gesundheitszustands', 'die Untersuchunk', 'Bei der jährlichen ___ prüft der Arzt Sehkraft und Gehör.'],
  [8, 'N', 'die Impfung', 'Pl. -en', 'vorbeugende medizinische Maßnahme gegen Infektionskrankheiten', 'die Impfunk', 'Eine ___ schützt zuverlässig vor vielen schweren Krankheiten.'],
  [8, 'N', 'der Wettkampf', 'Pl. -kämpfe', 'sportlicher Vergleich nach festen Regeln', 'der Wetkampf', 'Vor dem ___ bereiten sich alle Turner konzentriert vor.'],
  [8, 'N', 'die Mannschaft', 'Pl. -en', 'Sportteam, das gemeinsam antritt', 'die Manschaft', 'Unsere ___ hat das Schul-Turnier ohne Niederlage gewonnen.'],
  [8, 'N', 'der Schiedsrichter', 'Pl. -', 'unparteiischer Leiter eines Spiels oder Wettkampfs', 'der Schidsrichter', 'Alle Spieler müssen die Entscheidungen des ___ respektieren.'],
  [8, 'N', 'die Niederlage', 'Pl. -n', 'verlorenes Spiel oder Misserfolg', 'die Niderlage', 'Auch aus einer knappen ___ kann ein Team viel lernen.'],
  [8, 'N', 'der Sieg', 'Pl. -e', 'Gewinn eines Wettkampfs oder Spiels', 'der Sik', 'Nach dem verdienten ___ jubelte die gesamte Klasse.'],
  [8, 'N', 'die Leistung', 'Pl. -en', 'sportliches Ergebnis oder erbrachte Anstrengung', 'die Leistunk', 'Für diese persönliche Best___ hat er monatelang trainiert.'],
  [8, 'N', 'die Übung', 'Pl. -en', 'gezieltes Training einer Bewegung oder Aufgabe', 'die Übunk', 'Mit täglicher ___ gelingt der Handstand immer sicherer.'],
  [8, 'N', 'die Haltung', 'Pl. -en', 'Art, wie man den Körper hält, oder innere Einstellung', 'die Halltunk', 'Beim Turnen wird besonders auf eine saubere Körper___ geachtet.'],
  [8, 'N', 'die Spannung', 'Pl. -en', 'Anspannung der Muskeln oder innere Erwartung', 'die Spanung', 'Für einen geraden Sprung braucht man volle Körper___.'],
  [8, 'N', 'das Vitamin', 'Pl. -e', 'lebenswichtiger Nährstoff in Obst und Gemüse', 'das Vietamin', 'Frische Äpfel und Paprika enthalten viele wertvolle ___.'],
  [8, 'N', 'der Durst', 'nur Sg.', 'Bedürfnis des Körpers nach Flüssigkeit', 'der Durscht', 'Beim Sport sollte man trinken, bevor großer ___ entsteht.'],
  [8, 'N', 'der Appetit', 'nur Sg.', 'Lust auf Essen', 'der Apetit', 'Nach der langen Radtour hatten alle großen ___.'],
  [8, 'N', 'die Hygiene', 'nur Sg.', 'Sauberkeit zur Vorbeugung von Krankheiten', 'die Hügiene', 'Regelmäßiges Händewaschen gehört zur täglichen ___.'],
  [8, 'N', 'der Puls', 'Pl. -e', 'fühlbarer Herzschlag in den Adern', 'der Pulls', 'Nach dem Sprint schlägt ___ deutlich schneller als in Ruhe.'],
  [8, 'N', 'die Kondition', 'nur Sg.', 'körperliche Leistungsfähigkeit und Fitness', 'die Kondizion', 'Durch Schwimmen und Laufen baut man eine gute ___ auf.'],
  [8, 'N', 'das Ziel', 'Pl. -e', 'Endpunkt einer Laufstrecke oder angestrebter Erfolg', 'das Zil', 'Kurz vor dem ___ mobilisierte sie noch einmal alle Kräfte.'],
  [8, 'V', 'trainieren', 'trainierte, hat trainiert', 'regelmäßig für eine Sportart oder Fähigkeit üben', 'trenieren', 'Wir ___ zweimal pro Woche in der Sporthalle.'],
  [8, 'V', 'aufwärmen', 'wärmte auf, hat aufgewärmt', 'den Körper vor dem Sport langsam auf Belastung vorbereiten', 'aufwährmen', 'Vor jedem Wettkampf ___ wir uns zwanzig Minuten gründlich ___.'],
  [8, 'V', 'dehnen', 'dehnte, hat gedehnt', 'Muskeln und Sehnen vorsichtig strecken', 'denen', 'Nach dem Laufen ___ wir die Beinmuskulatur.'],
  [8, 'V', 'ernähren', 'ernährte, hat ernährt', 'sich mit Nahrung versorgen', 'ernären', 'Wer sich gesund ___, hat im Unterricht mehr Energie.'],
  [8, 'V', 'erholen', 'erholte, hat erholt', 'nach einer Anstrengung wieder neue Kräfte sammeln', 'erolen', 'Am Wochenende ___ wir uns bei einem Spaziergang im Wald.'],
  [8, 'V', 'untersuchen', 'untersuchte, hat untersucht', 'medizinisch prüfen, ob alles in Ordnung ist', 'untersuhchen', 'Der Arzt ___ das verstauchte Sprunggelenk sehr vorsichtig.'],
  [8, 'V', 'heilen', 'heilte, ist geheilt', 'wieder gesund werden oder eine Wunde schließen', 'hailen', 'Mit ausreichend Ruhe ___ die kleine Verletzung schnell.'],
  [8, 'V', 'pflegen', 'pflegte, hat gepflegt', 'sich fürsorglich um Kranke oder den eigenen Körper kümmern', 'pflejen', 'Man sollte Zähne und Haut täglich sorgfältig ___.'],
  [8, 'V', 'schwitzen', 'schwitzte, hat geschwitzt', 'bei Hitze oder Sport Schweiß absondern', 'schwizen', 'Beim schnellen Radfahren bergauf kommt man ordentlich ins ___.'],
  [8, 'V', 'atmen', 'atmete, hat geatmet', 'Luft ein- und ausziehen', 'atmenn', 'Atme ruhig durch die Nase ein und langsam wieder aus.'],
  [8, 'V', 'springen', 'sprang, ist gesprungen', 'sich mit Schwung vom Boden abstoßen', 'springenn', 'Sie ___ elegant über das Sprungpferd.'],
  [8, 'V', 'werfen', 'warf, hat geworfen', 'einen Ball oder Gegenstand durch die Luft schleudern', 'werffen', 'Im Sportunterricht ___ wir heute mit dem Schlagball.'],
  [8, 'V', 'fangen', 'fing, hat gefangen', 'einen geworfenen Ball sicher mit den Händen greifen', 'fangenn', 'Der Torwart ___ den scharfen Schuss souverän.'],
  [8, 'V', 'siegen', 'siegte, hat gesiegt', 'einen Wettkampf gewinnen', 'sijen', 'Am Ende ___ die Mannschaft mit dem besseren Zusammenspiel.'],
  [8, 'V', 'verlieren', 'verlor, hat verloren', 'in einem Spiel unterliegen', 'verliren', 'Fairness zeigt sich besonders darin, wie man nach dem ___ reagiert.'],
  [8, 'V', 'teilnehmen', 'nahm teil, hat teilgenommen', 'bei einem Wettbewerb oder Kurs mitmachen', 'tailnehmen', 'Über hundert Schüler ___ am Stadtlauf ___.'],
  [8, 'V', 'bewegen', 'bewegte, hat bewegt', 'den Körper aktiv einsetzen oder die Lage ändern', 'bewejen', 'Kinder und Jugendliche sollten sich jeden Tag ausreichend ___.'],
  [8, 'V', 'entspannen', 'entspannte, hat entspannt', 'Anspannung abbauen und zur Ruhe kommen', 'entspanen', 'Lesen und ruhige Musik helfen dabei, abends zu ___.'],
  [8, 'V', 'stärken', 'stärkte, hat gestärkt', 'kräftiger und widerstandsfähiger machen', 'stärcken', 'Schwimmen ___ die gesamte Rückenmuskulatur.'],
  [8, 'V', 'schonen', 'schonte, hat geschont', 'nicht überlasten und vor Schaden bewahren', 'schohnen', 'Nach einer Zerrung muss man das Bein einige Tage ___.'],
  [8, 'V', 'vorbeugen', 'beugte vor, hat vorgebeugt', 'durch rechtzeitige Maßnahmen verhindern, dass etwas entsteht', 'forbeugen', 'Mit guten Schuhen ___ man Blasen beim Wandern ___.'],
  [8, 'V', 'kühlen', 'kühlte, hat gekühlt', 'eine geprellte Stelle mit Kälte behandeln', 'külen', 'Nach einem Stoß sollte man das Knie sofort ___.'],
  [8, 'V', 'verbinden', 'verband, hat verbunden', 'eine Wunde mit einem Verband versorgen', 'verbinten', 'Die Sanitäter ___ die kleine Schürfwunde fachgerecht.'],
  [8, 'V', 'messen', 'maß, hat gemessen', 'Tempo, Weite oder Temperatur genau bestimmen', 'meßen', 'Wir ___ nach dem Sprint unseren Puls.'],
  [8, 'V', 'steigern', 'steigerte, hat gesteigert', 'Leistung oder Tempo schrittweise erhöhen', 'steijern', 'Durch kontinuierliches Üben konnte er seine Ausdauer deutlich ___.'],
  [8, 'V', 'durchhalten', 'hielt durch, hat durchgehalten', 'trotz Anstrengung bis zum Ende weitermachen', 'durchhallten', 'Auf dem letzten Kilometer mussten alle kräftig ___.'],
  [8, 'V', 'balancieren', 'balancierte, hat balanciert', 'das Gleichgewicht auf einer schmalen Fläche halten', 'balanzieren', 'Sie ___ sicher über den schmalen Balken.'],
  [8, 'V', 'klettern', 'kletterte, ist geklettert', 'sich mit Händen und Füßen nach oben bewegen', 'kletern', 'In der Kletterhalle ___ wir gesichert bis unter das Dach.'],
  [8, 'V', 'schwimmen', 'schwamm, ist geschwommen', 'sich im Wasser fortbewegen', 'schwimenn', 'Im Sommer ___ wir regelmäßig Bahnen im Freibad.'],
  [8, 'V', 'schlafen', 'schlief, hat geschlafen', 'ruhen und neue Energie tanken', 'schlaffen', 'Schüler sollten nachts mindestens acht bis neun Stunden ___.'],
  [8, 'A', 'gesund', 'gesünder, am gesündesten', 'frei von Krankheit und körperlich wohlauf', 'gesunt', 'Eine ___ Lebensweise verbindet Bewegung, Schlaf und gute Ernährung.'],
  [8, 'A', 'fit', 'fitter, am fittesten', 'körperlich leistungsfähig und trainiert', 'fitt', 'Wer regelmäßig Fahrrad fährt, bleibt das ganze Jahr über ___.'],
  [8, 'A', 'beweglich', 'beweglicher, am beweglichsten', 'gelenkig und geschmeidig', 'bewechlich', 'Durch regelmäßiges Dehnen bleibt der Körper ___.'],
  [8, 'A', 'ausdauernd', 'ausdauernder, am ausdauerndsten', 'fähig, lange durchzuhalten ohne aufzugeben', 'ausdauhernd', 'Langstreckenläufer müssen besonders ___ trainieren.'],
  [8, 'A', 'erschöpft', 'erschöpfter, am erschöpftesten', 'sehr müde nach großer körperlicher Anstrengung', 'erschöpfd', 'Nach dem Turnier fielen alle glücklich, aber ___ ins Bett.'],
  [8, 'A', 'wach', 'wacher, am wachsten', 'ausgeschlafen und aufmerksam', 'wah', 'Frische Luft im Klassenzimmer hält alle Schüler ___.'],
  [8, 'A', 'müde', 'müder, am müdesten', 'rufebedürftig und schläfrig', 'müte', 'Wer zu spät schläft, ist am nächsten Morgen im Unterricht ___.'],
  [8, 'A', 'sportlich', 'sportlicher, am sportlichsten', 'aktiv im Sport und gut durchtrainiert', 'sportlih', 'Die ganze Familie unternimmt am Wochenende gerne ___ Ausflüge.'],
  [8, 'A', 'fair', 'fairer, am fairsten', 'den Spielregeln und dem Respekt entsprechend', 'fähr', 'Ein ___ Zweikampf kommt ganz ohne Fouls aus.'],
  [8, 'A', 'schmerzhaft', 'schmerzhafter, am schmerzhaftesten', 'mit körperlichen Schmerzen verbunden', 'schmerzhafft', 'Ein Sonnenbrand ist nicht nur ___, sondern auch schädlich für die Haut.'],
  [8, 'A', 'hygienisch', 'hygienischer, am hygienischsten', 'sauber und gesundheitsfördernd', 'hügienisch', 'In der Schulküche gelten besonders strenge ___ Vorschriften.'],
  [8, 'A', 'ausgewogen', 'ausgewogener, am ausgewogensten', 'im richtigen Verhältnis zusammengestellt', 'ausgewojen', 'Zu einer ___ Mahlzeit gehören Kohlenhydrate, Eiweiß und Vitamine.'],
  [8, 'A', 'kräftig', 'kräftiger, am kräftigsten', 'stark und voller Energie', 'kräfftich', 'Ein ___ Frühstück gibt Energie für den ganzen Vormittag.'],
  [8, 'A', 'entspannt', 'entspannter, am entspanntesten', 'ruhig, locker und ohne Verkrampfung', 'entspanntt', 'Mit ___ Schultern schreibt es sich deutlich leichter.'],
  [8, 'A', 'empfindlich', 'empfindlicher, am empfindlichsten', 'leicht reizbar oder verletzlich', 'empfintlich', 'Helle Haut reagiert im Sommer besonders ___ auf starke Sonne.'],
  [8, 'A', 'frisch', 'frischer, am frischesten', 'unverbraucht, kühl und belebend', 'frish', 'In den Pausen lüften wir das Zimmer für ___ Sauerstoff.'],
  [8, 'A', 'regelmäßig', 'regelmäßiger, am regelmäßigsten', 'in gleichmäßigen Abständen wiederkehrend', 'regelmäsig', '___ Training bringt mehr als eine einzige lange Einheit im Monat.'],
  [8, 'A', 'langsam', 'langsamer, am langsamsten', 'mit geringem Tempo', 'lanksam', 'Nach einer Pause sollte man das Training ___ wieder steigern.'],
  [8, 'A', 'schnell', 'schneller, am schnellsten', 'mit hohem Tempo', 'schnel', 'Auf den letzten Metern zog sie noch einmal ___ an.'],
  [8, 'A', 'sauber', 'sauberer, am saubersten', 'rein, ordentlich und technisch einwandfrei ausgeführt', 'sauper', 'Eine ___ Technik ist beim Turnen wichtiger als bloße Kraft.'],
  [8, 'D', 'täglich', 'unveränderlich', 'jeden Tag', 'täglih', 'Schon zwanzig Minuten Bewegung ___ verbessern die Konzentration.'],
  [8, 'D', 'barfuß', 'unveränderlich', 'ohne Schuhe und Socken', 'barfußs', 'Auf der Turnmatte turnen wir meistens ___.'],
  [8, 'D', 'aufrecht', 'unveränderlich', 'gerade aufgerichtet', 'aufrechd', 'Beim Schreiben am Schreibtisch sollte man ___ sitzen.'],
  [8, 'D', 'vorsichtig', 'unveränderlich', 'behutsam und aufmerksam', 'vorsichtich', 'Nach der Verletzung belastete er den Fuß zunächst nur ___.'],
  [8, 'D', 'ausreichend', 'unveränderlich', 'genug, in erforderlichem Maß', 'ausreichendt', 'An heißen Tagen muss man ___ Wasser trinken.'],
  [8, 'D', 'draußen', 'unveränderlich', 'an der frischen Luft', 'draussen', 'Wir verbringen die große Pause am liebsten ___.'],
  [8, 'D', 'gemeinsam', 'unveränderlich', 'als Team zusammen', 'gemeinsamm', '___ feuerte die Klasse ihre Staffel beim Wettkampf an.'],
  [8, 'D', 'nacheinander', 'unveränderlich', 'einer nach dem anderen', 'naheinander', 'Alle Turner zeigten ___ ihre Kür am Barren.'],
  [8, 'D', 'rechtzeitig', 'unveränderlich', 'früh genug', 'rechdzeitig', 'Wir kamen ___ vor dem Startschuss am Stadion an.'],
  [8, 'D', 'gesundheitlich', 'unveränderlich', 'die Gesundheit betreffend', 'gesuntheitlich', 'Nach der Erkältung geht es ihm ___ wieder bestens.'],
  [8, 'P', 'gegen', '+ Akkusativ', 'im sportlichen Wettstreit mit einem Gegner', 'gejen', 'Am Samstag spielt unsere Schulmannschaft ___ das Nachbargymnasium.'],
  [8, 'P', 'nach', '+ Dativ', 'zeitlich im Anschluss an etwas', 'nah', '___ dem Training trinken alle erst einmal eine Flasche Wasser.'],
  [8, 'P', 'vor', '+ Dativ / Akkusativ', 'zeitlich früher als etwas', 'for', '___ dem Start kontrolliert jeder noch einmal seine Schnürsenkel.'],
  [8, 'P', 'während', '+ Genitiv', 'im Verlauf einer Aktivität', 'währent', '___ des Wettkampfs herrschte in der Halle gespannte Stille.'],
  [8, 'P', 'damit', 'finale Konjunktion', 'zu dem Zweck, dass', 'damitt', 'Wir wärmen uns gut auf, ___ sich niemand beim Sprint verletzt.'],

  // ==================== 9: ALLTAG, WOHNEN & HAUSHALT (100 Wörter) ====================
  [9, 'N', 'der Alltag', 'nur Sg.', 'gewöhnlicher Ablauf eines normalen Tages', 'der Altak', 'Eine klare Struktur erleichtert den ___ zwischen Schule und Freizeit.'],
  [9, 'N', 'die Wohnung', 'Pl. -en', 'mehrere Räume in einem Haus, in denen man wohnt', 'die Wonung', 'Unsere ___ liegt im zweiten Stock und hat einen sonnigen Balkon.'],
  [9, 'N', 'das Gebäude', 'Pl. -', 'größeres Bauwerk wie ein Haus, eine Schule oder ein Museum', 'das Gebäute', 'Das historische ___ der Bibliothek wurde liebevoll renoviert.'],
  [9, 'N', 'das Stockwerk', 'Pl. -e', 'Etage eines Hauses', 'das Stokwerk', 'Im dritten ___ befindet sich der Physik- und Chemiesaal.'],
  [9, 'N', 'der Keller', 'Pl. -', 'unterirdisches Geschoss eines Hauses', 'der Keler', 'Im ___ stehen unsere Fahrräder trocken und sicher.'],
  [9, 'N', 'das Dach', 'Pl. Dächer', 'oberster Abschluss eines Gebäudes', 'das Dah', 'Auf dem ___ der Schule erzeugen Solarmodule sauberen Strom.'],
  [9, 'N', 'die Einrichtung', 'Pl. -en', 'Möbel und Ausstattung eines Zimmers oder einer Wohnung', 'die Einrichtunk', 'Eine praktische ___ sorgt für Ordnung am Arbeitsplatz.'],
  [9, 'N', 'der Schreibtisch', 'Pl. -e', 'Tisch zum Lernen, Lesen und Schreiben', 'der Schreibtissh', 'Auf meinem ___ liegen nur das Heft, ein Stift und das Tablet.'],
  [9, 'N', 'das Regal', 'Pl. -e', 'Gestell mit Fächern für Bücher und Ordner', 'das Regahl', 'Im ___ stehen alle Nachschlagewerke griffbereit nebeneinander.'],
  [9, 'N', 'die Beleuchtung', 'nur Sg.', 'Lichtquellen in einem Raum', 'die Beleuchtunk', 'Eine gute ___ am Arbeitsplatz schont beim Lesen die Augen.'],
  [9, 'N', 'der Haushalt', 'Pl. -e', 'Führung einer Wohnung mit Einkauf, Kochen und Ordnung', 'der Haußhalt', 'Alle Familienmitglieder helfen im ___ regelmäßig mit.'],
  [9, 'N', 'die Ordnung', 'nur Sg.', 'übersichtlicher Zustand, in dem alles seinen Platz hat', 'die Ordnunk', 'Wer ___ hält, muss vor den Hausaufgaben nicht lange suchen.'],
  [9, 'N', 'der Einkauf', 'Pl. -käufe', 'Besorgung von Lebensmitteln und Dingen des täglichen Bedarfs', 'der Ainkauf', 'Mit einem Einkaufszettel vergisst man beim ___ nichts.'],
  [9, 'N', 'die Kleidung', 'nur Sg.', 'alles, was man zum Anziehen trägt', 'die Klaitung', 'Im Herbst braucht man wetterfeste ___ für den Schulweg.'],
  [9, 'N', 'die Mahlzeit', 'Pl. -en', 'Essen zu einer bestimmten Tageszeit (Frühstück, Mittag, Abend)', 'die Malzeit', 'Gemeinsame ___ sind eine gute Gelegenheit zum Erzählen.'],
  [9, 'N', 'das Rezept', 'Pl. -e', 'Anleitung zum Kochen oder Backen', 'das Rezepsd', 'Nach diesem ___ gelingt der Apfelkuchen garantiert.'],
  [9, 'N', 'die Zutat', 'Pl. -en', 'einzelnes Lebensmittel für ein Gericht', 'die Zuhtat', 'Für den Obstsalat schneiden wir alle ___ in kleine Stücke.'],
  [9, 'N', 'das Geschirr', 'nur Sg.', 'Teller, Tassen, Schüsseln und Besteck', 'das Geschir', 'Nach dem Abendessen räumen wir ___ gemeinsam in die Spülmaschine.'],
  [9, 'N', 'der Vorrat', 'Pl. -räte', 'Menge an Lebensmitteln oder Dingen, die man aufbewahrt', 'der Forrat', 'Im Schrank haben wir immer einen kleinen ___ an Nudeln und Reis.'],
  [9, 'N', 'die Mülltrennung', 'nur Sg.', 'Sortieren von Abfällen nach Papier, Glas, Plastik und Biomüll', 'die Mültrennung', 'Konsequente ___ ist im Alltag ein einfacher Beitrag zum Umweltschutz.'],
  [9, 'N', 'der Nachbar', 'Pl. -n', 'Person, die nebenan wohnt', 'der Nachbahr', 'Unsere ___ gießen im Urlaub unsere Blumen auf dem Balkon.'],
  [9, 'N', 'die Miete', 'Pl. -n', 'monatliche Zahlung für die Nutzung einer Wohnung', 'die Mite', 'Die ___ wird jeweils am Anfang des Monats überwiesen.'],
  [9, 'N', 'der Schlüssel', 'Pl. -', 'Werkzeug zum Öffnen und Abschließen von Türen und Schlössern', 'der Schlüßel', 'Steck deinen Haus___ immer in dasselbe Fach im Rucksack!'],
  [9, 'N', 'das Werkzeug', 'Pl. -e', 'Hammer, Schraubendreher oder Zange für Reparaturen', 'das Werkzeuk', 'Mit dem richtigen ___ lässt sich der lockere Stuhl schnell reparieren.'],
  [9, 'N', 'die Reparatur', 'Pl. -en', 'Ausbesserung eines kaputten Gegenstands', 'die Reparatuhr', 'Eine kleine ___ am Fahrrad kann man oft selbst erledigen.'],
  [9, 'N', 'die Gewohnheit', 'Pl. -en', 'fester Ablauf im Tagesrhythmus', 'die Gewonheit', 'Abends den Rucksack für den nächsten Schultag zu packen ist eine kluge ___.'],
  [9, 'N', 'die Freizeit', 'nur Sg.', 'Zeit ohne Schule oder Arbeit zur freien Gestaltung', 'die Freizait', 'In seiner ___ spielt er gerne Schach oder fährt Fahrrad.'],
  [9, 'N', 'der Termin', 'Pl. -e', 'feste Verabredung zu einer bestimmten Uhrzeit', 'der Termien', 'Am Nachmittag habe ich noch einen ___ beim Zahnarzt.'],
  [9, 'N', 'die Einladung', 'Pl. -en', 'freundliche Aufforderung zu einem Besuch oder Fest', 'die Einladunk', 'Vielen Dank für die herzliche ___ zu deiner Geburtstagsfeier!'],
  [9, 'N', 'der Gast', 'Pl. Gäste', 'Besucher, der eingeladen wurde', 'der Gaßt', 'Für unsere ___ decken wir den Tisch besonders schön.'],
  [9, 'N', 'die Heizung', 'Pl. -en', 'Anlage zum Erwärmen von Räumen', 'die Haizung', 'Während des Stoßlüftens dreht man ___ kurz herunter.'],
  [9, 'N', 'der Stromverbrauch', 'nur Sg.', 'Menge an verbrauchter elektrischer Energie', 'der Strohmverbrauch', 'Wer Geräte ganz ausschaltet, senkt den ___ im Haushalt.'],
  [9, 'N', 'die Waschmaschine', 'Pl. -n', 'Gerät zum Reinigen von Kleidung', 'die Waschmaschiene', 'Sportkleidung wird nach dem Training in ___ gewaschen.'],
  [9, 'N', 'der Briefkasten', 'Pl. -kästen', 'Behälter am Haus für Post und Zeitungen', 'der Brifkasten', 'Morgens liegt die Tageszeitung pünktlich im ___.'],
  [9, 'N', 'die Umgebung', 'nur Sg.', 'nähere Nachbarschaft und Landschaft rund um den Wohnort', 'die Umgebunk', 'In unserer ___ gibt es einen schönen Park mit einem See.'],
  [9, 'V', 'aufräumen', 'räumte auf, hat aufgeräumt', 'Dinge an ihren festen Platz legen und Ordnung schaffen', 'aufräuhmen', 'Am Abend ___ wir gemeinsam den Schreibtisch ___.'],
  [9, 'V', 'putzen', 'putzte, hat geputzt', 'gründlich reinigen und sauber machen', 'puzen', 'Vor dem Besuch ___ wir die Fenster und den Flur.'],
  [9, 'V', 'lüften', 'lüftete, hat gelüftet', 'die Fenster öffnen, um frische Luft hereinzulassen', 'lüfften', 'Wir ___ das Zimmer morgens fünf Minuten lang kräftig durch.'],
  [9, 'V', 'einkaufen', 'kaufte ein, hat eingekauft', 'Lebensmittel oder Waren im Geschäft besorgen', 'ainkaufen', 'Auf dem Wochenmarkt ___ wir frisches Obst und Brot ___.'],
  [9, 'V', 'kochen', 'kochte, hat gekocht', 'eine warme Mahlzeit zubereiten', 'kohchen', 'Am Sonntag ___ wir gemeinsam ein neues Pastagericht.'],
  [9, 'V', 'backen', 'backte, hat gebacken', 'Brot oder Kuchen im Ofen zubereiten', 'baken', 'Für das Klassenfest ___ wir zwei Bleche Streuselkuchen.'],
  [9, 'V', 'spülen', 'spülte, hat gespült', 'Geschirr mit Wasser und Spülmittel reinigen', 'spühlen', 'Nach dem Kochen ___ wir Töpfe und Pfannen sofort ab.'],
  [9, 'V', 'waschen', 'wusch, hat gewaschen', 'Kleidung oder Hände mit Wasser reinigen', 'washen', 'Vor dem Essen ___ sich alle gründlich die Hände.'],
  [9, 'V', 'reparieren', 'reparierte, hat repariert', 'etwas Defektes wieder funktionsfähig machen', 'repariren', 'Wir ___ den platten Fahrradreifen mit einem Flickzeug.'],
  [9, 'V', 'einrichten', 'richtete ein, hat eingerichtet', 'eine Wohnung oder ein Zimmer mit Möbeln gestalten', 'ainrichten', 'Er hat sein Zimmer mit einem hellen Lesesessel gemütlich ___.'],
  [9, 'V', 'sortieren', 'sortierte, hat sortiert', 'Dinge nach bestimmten Merkmalen ordnen', 'sortiren', 'Am Ende des Halbjahres ___ wir alle Arbeitsblätter in den Ordner.'],
  [9, 'V', 'wegwerfen', 'warf weg, hat weggeworfen', 'etwas Unbrauchbares in den Müll geben', 'wekwerfen', 'Gut erhaltene Bücher sollte man verschenken, statt sie ___.'],
  [9, 'V', 'aufbewahren', 'bewahrte auf, hat aufbewahrt', 'etwas sicher an einem festen Ort lagern', 'aufbewaren', 'Wichtige Zeugnisse ___ man in einer stabilen Mappe ___.'],
  [9, 'V', 'wecken', 'weckte, hat geweckt', 'jemanden aus dem Schlaf holen', 'weken', 'Der Wecker ___ mich an Schultagen pünktlich um halb sieben.'],
  [9, 'V', 'anziehen', 'zog an, hat angezogen', 'Kleidungsstücke anlegen', 'anzien', 'Bei kühlem Morgenwind ___ man besser eine Jacke ___.'],
  [9, 'V', 'ausziehen', 'zog aus, hat ausgezogen', 'Kleidung ablegen oder aus einer Wohnung wegziehen', 'auszien', 'Im Flur ___ alle Besucher ihre nassen Schuhe ___.'],
  [9, 'V', 'einladen', 'lud ein, hat eingeladen', 'jemanden bitten, zu Besuch zu kommen', 'ainladen', 'Zum Geburtstag ___ er seine besten Freunde aus der Klasse ___.'],
  [9, 'V', 'besuchen', 'besuchte, hat besucht', 'zu jemandem gehen, um Zeit miteinander zu verbringen', 'besuhchen', 'In den Ferien ___ wir unsere Verwandten in Sachsen-Anhalt.'],
  [9, 'V', 'wohnen', 'wohnte, hat gewohnt', 'an einem bestimmten Ort zu Hause sein', 'wonen', 'Viele Schüler ___ in der Nähe einer S-Bahn-Station.'],
  [9, 'V', 'umziehen', 'zog um, ist umgezogen', 'in eine andere Wohnung wechseln', 'umzien', 'Letztes Jahr ist die Familie in eine größere Wohnung ___.'],
  [9, 'V', 'mieten', 'mietete, hat gemietet', 'eine Wohnung oder ein Fahrrad gegen Bezahlung nutzen', 'miten', 'Im Urlaub ___ wir für einen Tag zwei Fahrräder.'],
  [9, 'V', 'abschließen', 'schloss ab, hat abgeschlossen', 'eine Tür mit dem Schlüssel zusperren oder eine Arbeit beenden', 'abschlißen', 'Vergiss nicht, das Fahrrad am Bahnhof sicher ___.'],
  [9, 'V', 'gelingen', 'gelang, ist gelungen', 'gut klappen (z. B. ein Kuchen oder eine Aufgabe)', 'gelingenn', 'Der erste selbst gebackene Zopf ist sofort perfekt ___.'],
  [9, 'V', 'schmecken', 'schmeckte, hat geschmeckt', 'einen bestimmten Geschmack haben', 'schmeken', 'Die selbst gemachte Gemüsesuppe ___ allen hervorragend.'],
  [9, 'V', 'decken', 'deckte, hat gedeckt', 'Teller und Besteck auf den Tisch legen', 'deken', 'Vor dem Abendessen ___ wir gemeinsam den Esstisch.'],
  [9, 'V', 'abtrocknen', 'trocknete ab, hat abgetrocknet', 'gespültes Geschirr mit einem Tuch trocken reiben', 'abtroknen', 'Einer spült das Geschirr, der andere ___ es sofort ___.'],
  [9, 'V', 'bügeln', 'bügelte, hat gebügelt', 'Kleidung mit einem heißen Bügeleisen glätten', 'bügelln', 'Für das Konzert wird das weiße Hemd frisch ___.'],
  [9, 'V', 'sparen', 'sparte, hat gespart', 'Energie, Wasser oder Geld im Alltag schonen', 'spahren', 'Beim Zähneputzen drehen wir den Wasserhahn zu und ___ Wasser.'],
  [9, 'V', 'verabreden', 'verabredete, hat verabredet', 'ein gemeinsames Treffen ausmachen', 'verabretten', 'Wir ___ uns für morgen Nachmittag auf dem Sportplatz.'],
  [9, 'V', 'feiern', 'feierte, hat gefeiert', 'ein Fest oder einen Erfolg fröhlich begehen', 'faiern', 'Nach den letzten Prüfungen ___ die Klasse ein kleines Sommerfest.'],
  [9, 'A', 'gemütlich', 'gemütlicher, am gemütlichsten', 'behaglich, angenehm und einladend', 'gemütlih', 'An regnerischen Tagen ist es im Lesesessel besonders ___.'],
  [9, 'A', 'ordentlich', 'ordentlicher, am ordentlichsten', 'aufgeräumt, sauber und sorgfältig', 'ordentlih', 'Ein ___ Heft erleichtert das Wiederholen vor der Klassenarbeit.'],
  [9, 'A', 'sauber', 'sauberer, am saubersten', 'ohne Schmutz und Flecken', 'sauper', 'In der Schulküche hinterlässt jede Gruppe ihren Platz ___.'],
  [9, 'A', 'hell', 'heller, am hellsten', 'gut beleuchtet und lichtdurchflutet', 'hel', 'Ein ___ Arbeitsplatz am Fenster fördert die Konzentration.'],
  [9, 'A', 'dunkel', 'dunkler, am dunkelsten', 'mit wenig Licht', 'dunckel', 'Im Winter ist es morgens auf dem Schulweg noch ___.'],
  [9, 'A', 'geräumig', 'geräumiger, am geräumigsten', 'viel Platz bietend', 'geräumich', 'Das neue Klassenzimmer ist angenehm ___ und freundlich.'],
  [9, 'A', 'praktisch', 'praktischer, am praktischsten', 'nützlich und im Alltag leicht handhabbar', 'pracktisch', 'Ein Rucksack mit gepolstertem Tablet-Fach ist sehr ___.'],
  [9, 'A', 'kaputt', 'nicht steigerbar', 'beschädigt und nicht mehr funktionsfähig', 'kaput', 'Ein ___ Fahrradlicht muss sofort repariert werden.'],
  [9, 'A', 'frisch', 'frischer, am frischesten', 'neu zubereitet, unverdorben oder kühl', 'frish', 'Zum Frühstück essen wir ___ Vollkornbrötchen.'],
  [9, 'A', 'lecker', 'leckerer, am leckersten', 'sehr gut schmeckend', 'leker', 'Das selbst gekochte Mittagessen war äußerst ___.'],
  [9, 'A', 'satt', 'satter, am sattesten', 'nicht mehr hungrig', 'sat', 'Nach zwei Tellern Eintopf waren alle rundum ___.'],
  [9, 'A', 'hungrig', 'hungriger, am hungrigsten', 'Appetit und Verlangen nach Essen habend', 'hungrich', 'Nach vier Stunden Unterricht kommen alle ___ nach Hause.'],
  [9, 'A', 'durstig', 'durstiger, am durstigsten', 'Verlangen nach einem Getränk habend', 'durstich', 'Nach dem Sportunterricht sind alle ziemlich ___.'],
  [9, 'A', 'bequem', 'bequemer, am bequemsten', 'angenehm zu sitzen oder zu tragen', 'bequäm', 'Für lange Spaziergänge braucht man ___ Schuhe.'],
  [9, 'A', 'wetterfest', 'wetterfester, am wetterfestesten', 'gegen Regen und Wind geschützt', 'weterfest', 'Mit einer ___ Jacke macht auch ein kurzer Schauer nichts aus.'],
  [9, 'A', 'sparsam', 'sparsamer, am sparsamsten', 'wenig Strom oder Wasser verbrauchend', 'spahrsam', 'Moderne Haushaltsgeräte arbeiten besonders ___.'],
  [9, 'A', 'ruhig', 'ruhiger, am ruhigsten', 'ohne Lärm und Hektik', 'ruhich', 'Unsere Wohnung liegt in einer ___ Seitenstraße.'],
  [9, 'A', 'zentral', 'zentraler, am zentralsten', 'mitten im Ort und gut erreichbar gelegen', 'zentrahl', 'Die Bibliothek liegt sehr ___ in der Nähe des Hauptbahnhofs.'],
  [9, 'A', 'pünktlich', 'pünktlicher, am pünktlichsten', 'genau zur verabredeten Zeit', 'pünktlih', 'Alle Gäste erschienen ___ zur Feier.'],
  [9, 'A', 'gastfreundlich', 'gastfreundlicher, am gastfreundlichsten', 'Besucher herzlich aufnehmend und bewirtend', 'gaßtfreundlich', 'Die Familie empfing die Austauschschüler sehr ___.'],
  [9, 'D', 'morgens', 'unveränderlich', 'jeden Morgen', 'morjens', '___ trinkt er zum Frühstück ein Glas Wasser und einen Tee.'],
  [9, 'D', 'mittags', 'unveränderlich', 'zur Mittagszeit', 'mitags', '___ essen viele Schüler gemeinsam in der Mensa.'],
  [9, 'D', 'abends', 'unveränderlich', 'am Abend', 'abents', '___ packt er schon alle Hefte für den nächsten Tag ein.'],
  [9, 'D', 'zuhause', 'unveränderlich', 'in der eigenen Wohnung, daheim', 'zuhauße', 'Nach der Schule erledige ich ___ erst einmal die Hausaufgaben.'],
  [9, 'D', 'drinnen', 'unveränderlich', 'im Inneren des Hauses', 'drinen', 'Bei Sturm bleiben wir lieber ___ und spielen ein Brettspiel.'],
  [9, 'D', 'nebenan', 'unveränderlich', 'im Nachbarzimmer oder Nachbarhaus', 'nebenahn', 'Im Raum ___ probt gerade die Schulband.'],
  [9, 'D', 'oben', 'unveränderlich', 'in einem höheren Stockwerk', 'obenn', 'Ganz ___ im Regal stehen die großen Lexika.'],
  [9, 'D', 'unten', 'unveränderlich', 'im Erdgeschoss oder weiter unten', 'undenn', '___ im Flur steht der Schirmständer.'],
  [9, 'D', 'regelmäßig', 'unveränderlich', 'in festen Abständen', 'regelmäsig', 'Wir gießen die Zimmerpflanzen ___ jeden Mittwoch.'],
  [9, 'D', 'selbstverständlich', 'unveränderlich', 'ganz natürlich und ohne Frage', 'selbstverständlih', 'Nach dem Essen helfen alle ___ beim Abräumen.'],
  [9, 'P', 'in', '+ Dativ / Akkusativ', 'innerhalb eines Raumes oder in einen Raum hinein', 'inn', 'Die Bücher stehen ordentlich ___ dem Regal.'],
  [9, 'P', 'auf', '+ Dativ / Akkusativ', 'oben auf einer Fläche', 'auff', 'Auf dem Schreibtisch herrscht vorbildliche Ordnung.'],
  [9, 'P', 'zwischen', '+ Dativ / Akkusativ', 'in der Mitte von zwei Objekten', 'zwishen', 'Das Lesebuch liegt ___ dem Heft und dem Wörterbuch.'],
  [9, 'P', 'außerhalb', '+ Genitiv', 'nicht innerhalb eines bestimmten Bereichs', 'außerhallp', '___ der Schulzeit treffen wir uns oft im Park.'],
  [9, 'P', 'bevor', 'temporale Konjunktion', 'ehe etwas anderes geschieht', 'befor', '___ du das Haus verlässt, prüfe noch einmal deinen Rucksack.'],

  // ==================== 10: REISEN, VERKEHR & GEOGRAFIE (100 Wörter) ====================
  [10, 'N', 'die Reise', 'Pl. -n', 'Fahrt oder Flug an einen entfernteren Ort', 'die Reiße', 'Eine gute Planung macht jede ___ entspannter.'],
  [10, 'N', 'der Verkehr', 'nur Sg.', 'Bewegung von Fahrzeugen und Fußgängern auf Straßen und Schienen', 'der Ferker', 'Öffentliche Verkehrsmittel entlasten ___ in der Innenstadt.'],
  [10, 'N', 'die Verbindung', 'Pl. -en', 'Zug- oder Buslinie zwischen zwei Orten', 'die Verbindunk', 'Zwischen Nürnberg und Regensburg gibt es stündlich eine gute ___.'],
  [10, 'N', 'der Fahrplan', 'Pl. -pläne', 'Übersicht über Abfahrts- und Ankunftszeiten von Zügen und Bussen', 'der Farplan', 'Ein Blick auf ___ zeigt, wann der nächste Regionalzug abfährt.'],
  [10, 'N', 'die Verspätung', 'Pl. -en', 'Eintreffen nach der geplanten Zeit', 'die Verspätunk', 'Wegen einer Baustelle hatte der Zug zehn Minuten ___.'],
  [10, 'N', 'der Anschluss', 'Pl. -schlüsse', 'weiterführender Zug oder Bus nach dem Umsteigen', 'der Anschluß', 'Trotz der kleinen Verzögerung erreichten wir unseren ___ pünktlich.'],
  [10, 'N', 'der Bahnsteig', 'Pl. -e', 'Plattform am Bahnhof, an der die Züge halten', 'der Bansteig', 'Der Regionalexpress fährt heute von ___ 4 ab.'],
  [10, 'N', 'die Fahrkarte', 'Pl. -n', 'Ticket für die Fahrt mit Bus oder Bahn', 'die Farkarte', 'Vor dem Einsteigen löst man eine gültige ___.'],
  [10, 'N', 'die Richtung', 'Pl. -en', 'Kurs oder Himmelsrichtung, in die man sich bewegt', 'die Richtunk', 'Wir fahren mit dem Fahrrad in ___ Süden am Fluss entlang.'],
  [10, 'N', 'die Entfernung', 'Pl. -en', 'räumlicher Abstand zwischen zwei Punkten', 'die Entfernunk', 'Auf einer Landkarte lässt sich ___ mithilfe des Maßstabs berechnen.'],
  [10, 'N', 'der Maßstab', 'Pl. -stäbe', 'Verhältnis zwischen einer Strecke auf der Karte und der Wirklichkeit', 'der Masstab', 'Im Geografieunterricht arbeiten wir mit Karten im ___ 1 : 50.000.'],
  [10, 'N', 'die Grenze', 'Pl. -n', 'Trennlinie zwischen zwei Ländern oder Regionen', 'die Grennze', 'Innerhalb Europas kann man viele ___ ohne Kontrollen überqueren.'],
  [10, 'N', 'die Hauptstadt', 'Pl. -städte', 'Regierungssitz eines Landes oder Bundeslandes', 'die Haupstadt', 'Berlin ist die ___ der Bundesrepublik Deutschland.'],
  [10, 'N', 'das Bundesland', 'Pl. -länder', 'Teilstaat innerhalb Deutschlands (z. B. Bayern oder Sachsen-Anhalt)', 'das Bunndesland', 'Deutschland besteht aus sechzehn ___.'],
  [10, 'N', 'die Landschaft', 'Pl. -en', 'sichtbares Erscheinungsbild einer Gegend (Berge, Seen, Wälder)', 'die Lantschaft', 'Die abwechslungsreiche ___ lädt zum Wandern und Radfahren ein.'],
  [10, 'N', 'die Insel', 'Pl. -n', 'vollständig von Wasser umgebene Landmasse', 'die Insell', 'Rügen ist die größte deutsche ___ in der Ostsee.'],
  [10, 'N', 'die Halbinsel', 'Pl. -n', 'Landmasse, die an drei Seiten von Wasser umgeben ist', 'die Hallbinsel', 'Fischland-Darß-Zingst ist eine bekannte ___ an der Ostsee.'],
  [10, 'N', 'der Kontinent', 'Pl. -e', 'großer Erdteil wie Europa, Asien oder Afrika', 'der Kontinänt', 'Auf der Erde gibt es sieben ___.'],
  [10, 'N', 'der Äquator', 'nur Sg.', 'gedachte Kreislinie genau in der Mitte zwischen Nord- und Südpol', 'der Equator', 'Am ___ sind Tag und Nacht das ganze Jahr über fast gleich lang.'],
  [10, 'N', 'die Klimazone', 'Pl. -n', 'Gürtel auf der Erde mit ähnlichen Temperatur- und Niederschlagsbedingungen', 'die Kliemazone', 'Mitteleuropa liegt in der gemäßigten ___.'],
  [10, 'N', 'der Hafen', 'Pl. Häfen', 'Anlegeplatz für Schiffe an der Küste oder an einem großen Fluss', 'der Haffen', 'Im Hamburger ___ legen riesige Containerschiffe an.'],
  [10, 'N', 'die Brücke', 'Pl. -n', 'Bauwerk, das einen Fluss, ein Tal oder eine Straße überquert', 'die Brüke', 'Über eine alte Stein___ gelangt man direkt in die Altstadt.'],
  [10, 'N', 'die Kreuzung', 'Pl. -en', 'Stelle, an der sich zwei oder mehr Straßen schneiden', 'die Kreuzunk', 'An unübersichtlichen ___ müssen Radfahrer besonders aufmerksam sein.'],
  [10, 'N', 'der Radweg', 'Pl. -e', 'eigener Fahrstreifen für Fahrräder', 'der Ratweg', 'Ein gut ausgebauter ___ macht den Schulweg deutlich sicherer.'],
  [10, 'N', 'die Orientierung', 'nur Sg.', 'Fähigkeit, sich im Raum oder auf einer Karte zurechtzufinden', 'die Orientirung', 'Kompass und Landkarte helfen bei der ___ im Gelände.'],
  [10, 'N', 'das Gepäck', 'nur Sg.', 'Koffer, Taschen und Rucksäcke auf einer Reise', 'das Gepäk', 'Für eine Wochenendfahrt reicht ein leichter Rucksack als ___.'],
  [10, 'N', 'die Unterkunft', 'Pl. -künfte', 'Ort zum Übernachten auf Reisen (z. B. Jugendherberge)', 'die Unterkunfft', 'Für die Klassenfahrt buchten wir eine gemütliche ___ am See.'],
  [10, 'N', 'die Sehenswürdigkeit', 'Pl. -en', 'bekanntes Bauwerk oder Naturdenkmal für Besucher', 'die Senswürdigkeit', 'Bei der Stadtführung besichtigten wir die wichtigsten ___.'],
  [10, 'N', 'der Ausflug', 'Pl. -flüge', 'kürzere gemeinsame Fahrt oder Wanderung in die Umgebung', 'der Ausfluk', 'Am Wandertag unternimmt unsere Klasse einen ___ in die Fränkische Schweiz.'],
  [10, 'N', 'die Bevölkerung', 'nur Sg.', 'Gesamtheit der Einwohner eines Ortes oder Landes', 'die Bevölkerunk', 'In großen Städten wächst ___ oft schneller als auf dem Land.'],
  [10, 'N', 'der Einwohner', 'Pl. -', 'Person, die dauerhaft in einer Stadt oder einem Land lebt', 'der Ainwohner', 'Nürnberg hat über eine halbe Million ___.'],
  [10, 'N', 'die Gegend', 'Pl. -en', 'bestimmtes Gebiet oder Region', 'die Gejent', 'In dieser ___ gibt es viele gut beschilderte Wanderwege.'],
  [10, 'N', 'der Kompass', 'Pl. -e', 'Navigationsgerät, dessen Nadel nach Norden zeigt', 'der Kompas', 'Mithilfe eines ___ bestimmt man sofort die Himmelsrichtungen.'],
  [10, 'N', 'die Himmelsrichtung', 'Pl. -en', 'Norden, Osten, Süden oder Westen', 'die Himelsrichtung', 'Die Sonne geht im Osten auf und im Westen unter – das verrät die ___.'],
  [10, 'N', 'der Verkehrsteilnehmer', 'Pl. -', 'jeder, der sich auf Straßen oder Wegen bewegt', 'der Ferkersteilnehmer', 'Alle ___ müssen gegenseitig Rücksicht nehmen.'],
  [10, 'V', 'reisen', 'reiste, ist gereist', 'eine Fahrt oder Reise unternehmen', 'reißen', 'Mit dem Zug ___ man entspannt und umweltfreundlich durch das Land.'],
  [10, 'V', 'abfahren', 'fuhr ab, ist abgefahren', 'eine Fahrt beginnen (Zug, Bus)', 'abfaren', 'Der Regionalzug ___ pünktlich um 9:15 Uhr vom Hauptbahnhof ___.'],
  [10, 'V', 'ankommen', 'kam an, ist angekommen', 'das Reiseziel erreichen', 'ankomen', 'Nach einer Stunde Fahrt ___ wir wohlbehalten am Ziel ___.'],
  [10, 'V', 'umsteigen', 'stieg um, ist umgestiegen', 'von einem Verkehrsmittel in ein anderes wechseln', 'umsteijen', 'Am Hauptbahnhof müssen wir in die S-Bahn ___.'],
  [10, 'V', 'orientieren', 'orientierte, hat orientiert', 'die eigene Lage und Richtung bestimmen', 'orientiren', 'Wir ___ uns am Kirchturm und am Verlauf des Flusses.'],
  [10, 'V', 'entdecken', 'entdeckte, hat entdeckt', 'etwas Neues oder Unbekanntes auffinden', 'entdeken', 'Bei einer Radtour ___ man oft versteckte Wege in der Natur.'],
  [10, 'V', 'besichtigen', 'besichtigte, hat besichtigt', 'ein Bauwerk oder eine Ausstellung interessiert ansehen', 'besichtijen', 'In der Altstadt ___ wir die mittelalterliche Burg.'],
  [10, 'V', 'übernachten', 'übernachtete, hat übernachtet', 'die Nacht an einem fremden Ort verbringen', 'übernachden', 'Auf der Klassenfahrt ___ wir in einer Jugendherberge.'],
  [10, 'V', 'wandern', 'wanderte, ist gewandert', 'eine längere Strecke zu Fuß durch die Natur gehen', 'wandernn', 'Am Sonntag ___ wir zwölf Kilometer durch das Tal.'],
  [10, 'V', 'radeln', 'radelte, ist geradelt', 'mit dem Fahrrad fahren', 'radelln', 'Wir ___ am Ufer des Wöhrder Sees entlang.'],
  [10, 'V', 'überqueren', 'überquerte, hat überquert', 'eine Straße, einen Fluss oder ein Gebirge kreuzen', 'überquähren', 'Fußgänger ___ die Straße immer an der grünen Ampel.'],
  [10, 'V', 'abbiegen', 'bog ab, ist abgebogen', 'die Fahrtrichtung an einer Kreuzung ändern', 'abbijen', 'Nach der Brücke müssen wir links in den Parkweg ___.'],
  [10, 'V', 'bremsen', 'bremste, hat gebremst', 'die Geschwindigkeit verringern oder anhalten', 'bremßen', 'Auf nassem Laub sollte man mit dem Fahrrad rechtzeitig ___.'],
  [10, 'V', 'beschleunigen', 'beschleunigte, hat beschleunigt', 'schneller werden', 'beschleunijen', 'Auf freier Strecke ___ der Zug schnell auf sein Reisetempo.'],
  [10, 'V', 'verpassen', 'verpasste, hat verpasst', 'einen Zug oder Bus nicht mehr rechtzeitig erreichen', 'verpaßen', 'Zum Glück haben wir den Anschlusszug nicht ___.'],
  [10, 'V', 'reservieren', 'reservierte, hat reserviert', 'einen Sitzplatz oder ein Zimmer im Voraus sichern', 'reserviren', 'Für die Gruppenfahrt ___ wir Plätze im Großraumwagen.'],
  [10, 'V', 'packen', 'packte, hat gepackt', 'Koffer oder Rucksack für eine Reise füllen', 'paken', 'Wir ___ eine Regenjacke, Proviant und eine Trinkflasche ein.'],
  [10, 'V', 'starten', 'startete, ist gestartet', 'eine Fahrt, Wanderung oder einen Flug beginnen', 'starrten', 'Wir ___ früh am Morgen, um die kühle Luft zu nutzen.'],
  [10, 'V', 'landen', 'landete, ist gelandet', 'aus der Luft auf dem Boden aufsetzen', 'lannden', 'Das Flugzeug ___ bei klarem Himmel pünktlich auf der Landebahn.'],
  [10, 'V', 'grenzen', 'grenzte, hat gegrenzt', 'an ein anderes Land oder Gebiet anstoßen', 'grennzen', 'Deutschland ___ an neun verschiedene Nachbarstaaten.'],
  [10, 'V', 'liegen', 'lag, hat gelegen', 'sich geografisch an einem bestimmten Ort befinden', 'lijen', 'Nürnberg ___ in Franken im Norden Bayerns.'],
  [10, 'V', 'erkunden', 'erkundete, hat erkundet', 'eine unbekannte Gegend neugierig durchstreifen', 'erkunten', 'Mit dem Stadtplan in der Hand ___ wir das historische Zentrum.'],
  [10, 'V', 'führen', 'führte, hat geführt', 'einen Weg leiten oder eine Gruppe begleiten', 'füren', 'Der schmale Pfad ___ direkt zu einem Aussichtspunkt.'],
  [10, 'V', 'folgen', 'folgte, ist gefolgt', 'einem Weg, Fluss oder einer Markierung nachgehen', 'follgen', 'Wir ___ den gelben Wanderzeichen bis zur Burgruine.'],
  [10, 'V', 'zurückkehren', 'kehrte zurück, ist zurückgekehrt', 'an den Ausgangspunkt zurückkommen', 'zurükkehren', 'Am späten Nachmittag ___ wir zufrieden nach Hause ___.'],
  [10, 'V', 'messen', 'maß, hat gemessen', 'die Länge einer Strecke auf der Karte ermitteln', 'meßen', 'Wir ___ die Luftlinie zwischen beiden Städten mit dem Lineal.'],
  [10, 'V', 'verbinden', 'verband, hat verbunden', 'zwei Orte durch eine Straße oder Bahnlinie verknüpfen', 'verbinten', 'Die neue Schnellfahrstrecke ___ beide Städte in kurzer Zeit.'],
  [10, 'V', 'umgeben', 'umgab, hat umgeben', 'ringsherum einschließen', 'umgepen', 'Hohe Berge ___ das malerische Alpental.'],
  [10, 'V', 'steigen', 'stieg, ist gestiegen', 'hinaufgehen oder an Höhe gewinnen', 'steijen', 'Der Weg ___ hinter dem Dorf stetig an.'],
  [10, 'V', 'verirren', 'verirrte, hat verirrt', 'vom richtigen Weg abkommen', 'veriren', 'Dank der guten Beschilderung hat sich niemand im Wald ___.'],
  [10, 'A', 'geografisch', 'nicht steigerbar', 'die Erdkunde und Lage betreffend', 'geographish', 'Die ___ Lage an zwei Flüssen begünstigte den Handel.'],
  [10, 'A', 'international', 'internationaler, am internationalsten', 'zwischen mehreren Ländern stattfindend, weltweit', 'internazional', 'Auf dem Flughafen hört man viele ___ Sprachen.'],
  [10, 'A', 'einheimisch', 'nicht steigerbar', 'aus der eigenen Region oder dem eigenen Land stammend', 'ainheimisch', 'Ein ___ Wanderführer zeigte uns die schönsten Aussichtspunkte.'],
  [10, 'A', 'fremd', 'fremder, am fremdesten', 'unbekannt und nicht vertraut', 'fremt', 'Auf Reisen lernt man ___ Kulturen und Bräuche kennen.'],
  [10, 'A', 'entfernt', 'entfernter, am entferntesten', 'in einem bestimmten Abstand gelegen', 'entferrnt', 'Das nächste Dorf ist nur drei Kilometer ___.'],
  [10, 'A', 'nah', 'näher, am nächsten', 'in geringer Entfernung gelegen', 'na', 'Die Bushaltestelle liegt ganz ___ an unserer Schule.'],
  [10, 'A', 'direkt', 'direkter, am direktesten', 'ohne Umweg oder Zwischenhalt', 'direckt', 'Es gibt eine ___ Zugverbindung ohne Umsteigen.'],
  [10, 'A', 'pünktlich', 'pünktlicher, am pünktlichsten', 'ohne Verspätung', 'pünktlih', 'Heute waren alle Züge auf der Strecke erfreulich ___.'],
  [10, 'A', 'sichtbar', 'sichtbarer, am sichtbarsten', 'mit den Augen klar erkennbar', 'sichdbar', 'Bei klarem Wetter sind die Alpen schon von Weitem ___.'],
  [10, 'A', 'abwechslungsreich', 'abwechslungsreicher, am abwechslungsreichsten', 'vielfältig und nicht eintönig', 'abwekslungsreich', 'Die Route führt durch eine sehr ___ Landschaft.'],
  [10, 'A', 'touristisch', 'touristischer, am touristischsten', 'den Reiseverkehr betreffend', 'turistisch', 'Im Sommer ist die Küste ein beliebtes ___ Ziel.'],
  [10, 'A', 'öffentlich', 'öffentlicher, am öffentlichsten', 'für alle zugänglich (z. B. Nahverkehr)', 'öfentlich', 'Der ___ Nahverkehr ist in großen Städten gut ausgebaut.'],
  [10, 'A', 'steil', 'steiler, am steilsten', 'stark ansteigend', 'stail', 'Der Aufstieg zum Aussichtsturm war kurz, aber recht ___.'],
  [10, 'A', 'malerisch', 'malerischer, am malerischsten', 'wie gemalt aussehend, besonders schön', 'malerish', 'Das kleine Fachwerkdorf liegt ___ an einem Hang.'],
  [10, 'A', 'beliebt', 'beliebter, am beliebtesten', 'von vielen gern besucht oder gemocht', 'belipt', 'Der See ist am Wochenende ein ___ Ausflugsziel.'],
  [10, 'A', 'dicht', 'dichter, am dichtesten', 'eng zusammenstehend oder stark befahren', 'dichd', 'In Großstädten ist das Straßennetz besonders ___.'],
  [10, 'A', 'ländlich', 'ländlicher, am ländlichsten', 'auf dem Land gelegen, dörflich', 'läntlich', 'In ___ Regionen fahren Busse oft seltener als in der Stadt.'],
  [10, 'A', 'städtisch', 'städtischer, am städtischsten', 'zur Stadt gehörend', 'stättisch', 'Im ___ Bereich gelten meist Tempo 30 oder 50.'],
  [10, 'A', 'historisch', 'historischer, am historischsten', 'geschichtlich bedeutsam und alt', 'historish', 'Viele deutsche Städte besitzen eine gut erhaltene ___ Altstadt.'],
  [10, 'A', 'sicher', 'sicherer, am sichersten', 'gefahrlos und geschützt', 'sicherr', 'Ein gut beleuchteter Radweg macht die Heimfahrt im Herbst ___.'],
  [10, 'D', 'unterwegs', 'unveränderlich', 'auf dem Weg, während der Fahrt', 'unterwechs', '___ machten wir an einer schönen Lichtung eine kurze Pause.'],
  [10, 'D', 'geradeaus', 'unveränderlich', 'ohne abzubiegen direkt nach vorn', 'geradeauß', 'Gehen Sie an der Ampel noch zweihundert Meter ___.'],
  [10, 'D', 'links', 'unveränderlich', 'auf der linken Seite', 'lincks', 'Nach dem Rathaus biegt die Straße scharf nach ___ ab.'],
  [10, 'D', 'rechts', 'unveränderlich', 'auf der rechten Seite', 'rechds', 'Auf der ___ Seite des Flusses verläuft ein breiter Radweg.'],
  [10, 'D', 'nördlich', 'unveränderlich', 'in Richtung Norden gelegen', 'nörtlich', 'Die Ostsee liegt ___ von Berlin.'],
  [10, 'D', 'südlich', 'unveränderlich', 'in Richtung Süden gelegen', 'sütlich', 'Die Alpen liegen ___ von München.'],
  [10, 'D', 'östlich', 'unveränderlich', 'in Richtung Osten gelegen', 'ößtlich', 'Die Elbe fließt durch Regionen ___ des Harzes.'],
  [10, 'D', 'westlich', 'unveränderlich', 'in Richtung Westen gelegen', 'weßtlich', 'Der Rhein verläuft weitgehend im ___ Teil Deutschlands.'],
  [10, 'D', 'hinüber', 'unveränderlich', 'auf die andere Seite', 'hinüberr', 'Über die Fußgängerbrücke gelangt man schnell ___ in den Park.'],
  [10, 'D', 'zurück', 'unveränderlich', 'wieder an den Ausgangsort', 'zurük', 'Am Abend fuhren wir mit dem Regionalzug wieder ___.'],
  [10, 'P', 'nach', '+ Dativ', 'in Richtung auf eine Stadt oder ein Land (ohne Artikel)', 'nah', 'Nächste Woche fährt unsere Klasse ___ Regensburg.'],
  [10, 'P', 'zu', '+ Dativ', 'in Richtung auf eine Person oder ein bestimmtes Ziel', 'zuh', 'Wir radeln am Nachmittag ___ dem neuen Aussichtsturm.'],
  [10, 'P', 'bis', '+ Akkusativ', 'räumlicher oder zeitlicher Endpunkt', 'biß', 'Von hier ___ zum Bahnhof sind es nur zehn Minuten zu Fuß.'],
  [10, 'P', 'entlang', '+ Akkusativ', 'parallel an einer Strecke folgend', 'entlank', 'Wir wanderten den gesamten Nachmittag das Ufer ___.'],
  [10, 'P', 'sobald', 'temporale Konjunktion', 'in dem Augenblick, in dem', 'soballt', '___ der Zug hält, steigen erst die ankommenden Fahrgäste aus.'],

  // ==================== 11: KULTUR, KUNST & GESCHICHTE (100 Wörter) ====================
  [11, 'N', 'die Geschichte', 'Pl. -n', 'Vergangenheit der Menschheit oder eine erzählte Handlung', 'die Geschichde', 'Aus ___ kann man viel für die Gegenwart lernen.'],
  [11, 'N', 'die Vergangenheit', 'nur Sg.', 'Zeit, die bereits geschehen ist', 'die Vergangenhait', 'Alte Bauwerke erzählen uns viel über ___ einer Stadt.'],
  [11, 'N', 'die Gegenwart', 'nur Sg.', 'aktuelle Zeit, in der wir heute leben', 'die Gegenwahrt', 'Im Präsens beschreibt man Ereignisse der ___.'],
  [11, 'N', 'das Jahrhundert', 'Pl. -e', 'Zeitraum von hundert Jahren', 'das Jarhundert', 'Im 15. ___ erfand Johannes Gutenberg den Buchdruck.'],
  [11, 'N', 'das Mittelalter', 'nur Sg.', 'geschichtliche Epoche etwa vom 6. bis zum 15. Jahrhundert', 'das Mitelalter', 'Im ___ entstanden viele mächtige Burgen und Dome.'],
  [11, 'N', 'die Epoche', 'Pl. -n', 'längerer, prägender Zeitabschnitt in Geschichte, Kunst oder Literatur', 'die Epohche', 'Die Romantik ist eine bekannte ___ der deutschen Literatur.'],
  [11, 'N', 'die Quelle', 'Pl. -n', 'historisches Zeugnis wie eine Urkunde, Münze oder Chronik', 'die Quele', 'Im Geschichtsunterricht untersuchen wir schriftliche und bildliche ___.'],
  [11, 'N', 'die Urkunde', 'Pl. -n', 'offizielles historisches Schriftstück', 'die Urkunnde', 'Eine alte ___ belegt die Gründung der Stadt vor über 900 Jahren.'],
  [11, 'N', 'die Erfindung', 'Pl. -en', 'neuartige technische oder kulturelle Schöpfung', 'die Erfindunk', 'Der Buchdruck mit beweglichen Lettern war eine weltbewegende ___.'],
  [11, 'N', 'die Kultur', 'Pl. -en', 'Gesamtheit der geistigen, künstlerischen und sozialen Leistungen', 'die Kultuhr', 'Sprache, Musik und Architektur sind wichtige Teile unserer ___.'],
  [11, 'N', 'die Kunst', 'Pl. Künste', 'schöpferisches Gestalten in Malerei, Musik, Literatur oder Theater', 'die Kunßt', 'Im Museum betrachten wir Gemälde aus verschiedenen Epochen der ___.'],
  [11, 'N', 'das Gemälde', 'Pl. -', 'gemaltes Bild eines Künstlers', 'das Gemällte', 'Das berühmte ___ hängt gut geschützt hinter Spezialglas.'],
  [11, 'N', 'die Ausstellung', 'Pl. -en', 'öffentliche Präsentation von Kunstwerken oder Fundstücken', 'die Ausstellunk', 'Im Stadtmuseum eröffnet morgen eine neue ___ zum Mittelalter.'],
  [11, 'N', 'das Denkmal', 'Pl. -mäler', 'Bauwerk oder Standbild zur Erinnerung an eine Person oder ein Ereignis', 'das Denkmahl', 'Auf dem Marktplatz steht ein großes ___ aus Bronze.'],
  [11, 'N', 'die Architektur', 'nur Sg.', 'Baukunst und Gestaltung von Gebäuden', 'die Architektuhr', 'Gotische Kathedralen beeindrucken durch ihre hohe, lichtvolle ___.'],
  [11, 'N', 'die Bühne', 'Pl. -n', 'erhöhter Spielbereich im Theater oder Konzertsaal', 'die Büne', 'Alle Schauspieler standen bei der Premiere sicher auf ___.'],
  [11, 'N', 'die Aufführung', 'Pl. -en', 'Darbietung eines Theaterstücks oder Konzerts vor Publikum', 'die Auffürung', 'Die Theater-AG probt seit Monaten für die große ___.'],
  [11, 'N', 'der Zuschauer', 'Pl. -', 'Besucher im Theater, Kino oder Stadion', 'der Zuschauher', 'Am Ende klatschten ___ begeistert Beifall.'],
  [11, 'N', 'die Rolle', 'Pl. -n', 'Figur, die ein Schauspieler im Theaterstück darstellt', 'die Role', 'Sie spielt die Haupt___ in unserer Schulaufführung.'],
  [11, 'N', 'das Instrument', 'Pl. -e', 'Musikgerät zum Erzeugen von Tönen', 'das Instrumänt', 'Im Schulorchester spielen viele verschiedene ___ zusammen.'],
  [11, 'N', 'die Melodie', 'Pl. -n', 'folge von Tönen, die musikalisch zusammengehören', 'die Mellodie', 'Diese bekannte ___ erkennt man schon nach den ersten drei Takten.'],
  [11, 'N', 'der Rhythmus', 'Pl. -men', 'regelmäßige zeitliche Gliederung in Musik und Sprache (mit rh und th)', 'der Rythmus', 'In einer Ballade unterstützt der ___ oft die Spannung der Handlung.'],
  [11, 'N', 'das Gedicht', 'Pl. -e', 'lyrischer Text in Versen und Strophen', 'das Gedichd', 'Wir lernen ein bekanntes Herbst___ auswendig.'],
  [11, 'N', 'die Sage', 'Pl. -n', 'überlieferte Erzählung mit historischem Kern und fantastischen Elementen', 'die Sahge', 'Viele Burgen in Deutschland sind mit alten ___ verbunden.'],
  [11, 'N', 'das Märchen', 'Pl. -', 'wunderbare Erzählung ohne festen Ort und feste Zeit', 'das Märchenn', 'Die Brüder Grimm sammelten viele bekannte deutsche ___.'],
  [11, 'N', 'die Fabel', 'Pl. -n', 'kurze Erzählung mit Tieren, die eine moralische Lehre vermittelt', 'die Fabell', 'In ___ handeln Tiere wie Menschen und zeigen typische Schwächen.'],
  [11, 'N', 'das Symbol', 'Pl. -e', 'Sinnbild, das über sich selbst hinaus auf etwas Tieferes verweist', 'das Simbol', 'Die weiße Taube gilt weltweit als ___ für den Frieden.'],
  [11, 'N', 'der Brauch', 'Pl. Bräuche', 'überlieferte Sitte oder Gewohnheit in einer Gemeinschaft', 'der Brauh', 'Das Laternenlaufen im November ist ein schöner alter ___.'],
  [11, 'N', 'das Fest', 'Pl. -e', 'feierliche Veranstaltung aus einem besonderen Anlass', 'das Feßt', 'Das jährliche Schulfest bringt Schüler, Eltern und Lehrer zusammen.'],
  [11, 'N', 'die Herrschaft', 'Pl. -en', 'Machtausübung eines Königs, Kaisers oder einer Regierung', 'die Herschafft', 'Im Mittelalter lag ___ meist in den Händen des Adels.'],
  [11, 'N', 'das Reich', 'Pl. -e', 'großes Staatsgebiet unter einem Herrscher', 'das Reih', 'Im Römischen ___ wurden viele Straßen und Aquädukte gebaut.'],
  [11, 'N', 'die Entdeckung', 'Pl. -en', 'Auffinden bisher unbekannter Länder, Dinge oder Zusammenhänge', 'die Entdekung', 'Archäologische ___ liefern wichtige Hinweise auf frühere Kulturen.'],
  [11, 'N', 'der Ursprung', 'Pl. -sprünge', 'Anfang oder Herkunft einer Sprache, eines Brauchs oder Flusses', 'der Ursprunk', 'Viele Fachwörter haben ihren ___ im Altgriechischen oder Lateinischen.'],
  [11, 'N', 'das Erbe', 'nur Sg.', 'kulturelle oder materielle Güter, die von früheren Generationen stammen', 'das Errbe', 'Historische Altstädte sind ein wertvolles kulturelles ___.'],
  [11, 'N', 'die Vielfalt', 'nur Sg.', 'großer Reichtum an unterschiedlichen Formen, Sprachen und Ideen', 'die Vilfalt', 'Die kulturelle ___ Europas zeigt sich in seinen vielen Sprachen.'],
  [11, 'V', 'entstehen', 'entstand, ist entstanden', 'sich bilden und seinen Anfang nehmen', 'entsten', 'Viele europäische Städte ___ im Mittelalter an wichtigen Handelswegen.'],
  [11, 'V', 'erfinden', 'erfand, hat erfunden', 'etwas völlig Neues ersinnen und entwickeln', 'erfinten', 'Johannes Gutenberg ___ den modernen Buchdruck in Mainz.'],
  [11, 'V', 'entdecken', 'entdeckte, hat entdeckt', 'etwas Vorhandenes erstmals auffinden', 'entdeken', 'Archäologen ___ bei Ausgrabungen gut erhaltene römische Münzen.'],
  [11, 'V', 'überliefern', 'überlieferte, hat überliefert', 'Geschichten oder Wissen von Generation zu Generation weitergeben', 'überlifern', 'Viele Sagen wurden zunächst nur mündlich ___.'],
  [11, 'V', 'gestalten', 'gestaltete, hat gestaltet', 'künstlerisch formen und ausarbeiten', 'gestallten', 'Im Kunstunterricht ___ wir ein Bühnenbild aus Pappe und Farbe.'],
  [11, 'V', 'malen', 'malte, hat gemalt', 'mit Farben und Pinsel ein Bild erschaffen', 'mahlen', 'Albrecht Dürer ___ berühmte Porträts und Naturstudien in Nürnberg.'],
  [11, 'V', 'zeichnen', 'zeichnete, hat gezeichnet', 'mit Stift oder Kohle Linien auf Papier bringen', 'zeihnen', 'Wir ___ die Burg aus verschiedenen Perspektiven.'],
  [11, 'V', 'bauen', 'baute, hat gebaut', 'ein Gebäude oder Denkmal errichten', 'bauhen', 'Die Römer ___ stabile Steinbrücken, die bis heute stehen.'],
  [11, 'V', 'renovieren', 'renovierte, hat renoviert', 'ein altes Gebäude erneuern und instand setzen', 'renofieren', 'Das historische Rathaus wurde über zwei Jahre aufwendig ___.'],
  [11, 'V', 'ausstellen', 'stellte aus, hat ausgestellt', 'Kunstwerke öffentlich zeigen', 'ausstelen', 'Im Museum werden derzeit Funde aus der Bronzezeit ___.'],
  [11, 'V', 'aufführen', 'führte auf, hat aufgeführt', 'ein Theaterstück oder Musikwerk vor Publikum spielen', 'auffüren', 'Am Freitag ___ unsere Klasse eine moderne Fabel ___.'],
  [11, 'V', 'proben', 'probte, hat geprobt', 'ein Stück oder Konzert vor der Aufführung einstudieren', 'probenn', 'Der Schulchor ___ jede Woche im Musiksaal.'],
  [11, 'V', 'komponieren', 'komponierte, hat komponiert', 'ein Musikstück erfinden und aufschreiben', 'komponiren', 'Ludwig van Beethoven ___ neun berühmte Sinfonien.'],
  [11, 'V', 'dichten', 'dichtete, hat gedichtet', 'Verse und Gedichte verfassen', 'dichden', 'Friedrich Schiller ___ viele bekannte Balladen.'],
  [11, 'V', 'erinnern', 'erinnerte, hat erinnert', 'an etwas Vergangenes denken oder daran mahnen', 'erinern', 'Gedenktafeln ___ an wichtige Ereignisse der Geschichte.'],
  [11, 'V', 'bewahren', 'bewahrte, hat bewahrt', 'Kulturgüter oder Traditionen vor dem Vergessen schützen', 'bewaren', 'Museen ___ wertvolle Kunstwerke für kommende Generationen.'],
  [11, 'V', 'verändern', 'veränderte, hat verändert', 'im Laufe der Zeit wandeln', 'veränndern', 'Der Buchdruck ___ die Verbreitung von Wissen grundlegend.'],
  [11, 'V', 'herrschen', 'herrschte, hat geherrscht', 'regieren oder als Zustand bestehen', 'herschen', 'Im Mittelalter ___ im Land das Lehnswesen.'],
  [11, 'V', 'gründen', 'gründete, hat gegründet', 'eine Stadt oder Einrichtung ins Leben rufen', 'grünten', 'Viele Städte wurden an Flussübergängen ___.'],
  [11, 'V', 'erforschen', 'erforschte, hat erforscht', 'historische Ereignisse anhand von Quellen untersuchen', 'erforschenn', 'Historiker ___ das Alltagsleben im alten Ägypten.'],
  [11, 'V', 'deuten', 'deutete, hat gedeutet', 'die Bedeutung eines Kunstwerks oder Symbols erschließen', 'deuden', 'Wir ___ die Farben auf dem Gemälde als Zeichen der Hoffnung.'],
  [11, 'V', 'beschreiben', 'beschrieb, hat beschrieben', 'ein Bild oder Bauwerk genau in Worte fassen', 'beschreipen', 'Bei der Bildbeschreibung ___ wir zuerst den Vordergrund.'],
  [11, 'V', 'beeinflussen', 'beeinflusste, hat beeinflusst', 'auf eine Epoche oder einen Künstler wirken', 'beeinflußen', 'Die Antike ___ die Kunst der Renaissance stark.'],
  [11, 'V', 'prägen', 'prägte, hat geprägt', 'einer Zeit oder Kultur seinen Stempel aufdrücken', 'präjen', 'Diese Erfindung ___ das gesamte neunzehnte Jahrhundert.'],
  [11, 'V', 'staunen', 'staunte, hat gestaunt', 'von einem Kunstwerk beeindruckt sein', 'staunenn', 'Die Besucher ___ über die feinen Details der alten Handschrift.'],
  [11, 'A', 'historisch', 'historischer, am historischsten', 'zur Geschichte gehörend, geschichtlich verbürgt', 'historish', 'Im Unterricht unterscheiden wir zwischen Sage und ___ Wahrheit.'],
  [11, 'A', 'kulturell', 'kultureller, am kulturellsten', 'die Kultur betreffend', 'kulturel', 'Das Konzert war ein großer ___ Höhepunkt des Schuljahres.'],
  [11, 'A', 'künstlerisch', 'künstlerischer, am künstlerischsten', 'die Kunst betreffend, schöpferisch', 'künstlerish', 'Jeder Schüler brachte seine eigenen ___ Ideen in das Projekt ein.'],
  [11, 'A', 'antike', 'nicht steigerbar', 'aus dem alten Griechenland oder Rom stammend', 'antiek', 'Im Museum bewunderten wir ___ Vasen und Münzen.'],
  [11, 'A', 'mittelalterlich', 'nicht steigerbar', 'aus der Zeit des Mittelalters stammend', 'mitelalterlich', 'Die ___ Stadtmauer ist fast vollständig erhalten.'],
  [11, 'A', 'berühmt', 'berühmter, am berühmtesten', 'weit bekannt und hoch geschätzt', 'berümt', 'Das ___ Gemälde zieht jedes Jahr tausende Besucher an.'],
  [11, 'A', 'wertvoll', 'wertvoller, am wertvollsten', 'von hohem ideellem oder materiellem Wert', 'wertfol', 'Alte Handschriften sind besonders ___ historische Quellen.'],
  [11, 'A', 'beeindruckend', 'beeindruckender, am beeindruckendsten', 'starke Bewunderung hervorrufend', 'beeindrukend', 'Die hohe Kuppel des Doms wirkt äußerst ___.'],
  [11, 'A', 'traditionell', 'traditioneller, am traditionellsten', 'einer alten Überlieferung folgend', 'tradizionell', 'Zum Fest wurden ___ Lieder gesungen.'],
  [11, 'A', 'modern', 'moderner, am modernsten', 'zeitgenössisch, der Gegenwart entsprechend', 'moderrn', 'Neben alten Fachwerkhäusern stehen heute ___ Glasgebäude.'],
  [11, 'A', 'bunt', 'bunter, am buntesten', 'farbenfroh und vielfältig', 'bunnt', 'Die Glasfenster der Kirche leuchten in ___ Farben.'],
  [11, 'A', 'musikalisch', 'musikalischer, am musikalischsten', 'die Musik betreffend oder begabt für Musik', 'musikalish', 'Unsere Klasse gestaltet die ___ Begleitung der Feier.'],
  [11, 'A', 'dramatisch', 'dramatischer, am dramatischsten', 'zum Theater gehörend oder äußerst spannend', 'dramatish', 'Im dritten Akt erreicht der Konflikt seinen ___ Höhepunkt.'],
  [11, 'A', 'lyrisch', 'lyrischer, am lyrischsten', 'gedichthaft und stimmungsvoll', 'lürisch', 'Das ___ Ich spricht in dem Gedicht über den Herbstabend.'],
  [11, 'A', 'episch', 'epischer, am epischsten', 'erzählend (Romane, Kurzgeschichten, Sagen)', 'epish', 'Romane und Fabeln gehören zur ___ Dichtung.'],
  [11, 'A', 'symbolisch', 'symbolischer, am symbolischsten', 'sinnbildlich gemeint', 'simbolisch', 'Die Brücke hat in der Geschichte auch eine ___ Bedeutung.'],
  [11, 'A', 'weltbekannt', 'nicht steigerbar', 'auf der ganzen Erde berühmt', 'welltbekannt', 'Goethes „Zauberlehrling“ ist eine ___ Ballade.'],
  [11, 'A', 'ursprünglich', 'ursprünglicher, am ursprünglichsten', 'anfänglich, vom Ursprung her', 'ursprünklich', 'Das Gebäude diente ___ als Getreidespeicher.'],
  [11, 'A', 'einzigartig', 'einzigartiger, am einzigartigsten', 'in seiner Art einmalig', 'ainzigartig', 'Jedes handgemalte Bild ist ein ___ Kunstwerk.'],
  [11, 'A', 'lebendig', 'lebendiger, am lebendigsten', 'anschaulich und voller Leben', 'lebentig', 'Durch die Dialoge wird die Geschichte besonders ___ dargestellt.'],
  [11, 'D', 'damals', 'unveränderlich', 'zu jener früheren Zeit', 'damahls', '___ gab es noch keine gedruckten Schulbücher für alle.'],
  [11, 'D', 'früher', 'unveränderlich', 'in vergangenen Zeiten', 'früer', '___ wurden Briefe oft mit einer Gänsefeder geschrieben.'],
  [11, 'D', 'heutzutage', 'unveränderlich', 'in der heutigen Zeit, gegenwärtig', 'heutzutahge', '___ kann man in digitalen Archiven weltweit forschen.'],
  [11, 'D', 'einst', 'unveränderlich', 'vor langer Zeit (oder in ferner Zukunft)', 'ainst', 'Auf diesem Hügel stand ___ eine mächtige Burg.'],
  [11, 'D', 'jahrhundertelang', 'unveränderlich', 'über mehrere Jahrhunderte hinweg', 'jarhundertelang', 'Die Kathedrale wurde ___ immer weiter ausgebaut.'],
  [11, 'D', 'künstlerisch', 'unveränderlich', 'in der Art der Kunst', 'künstlerish', 'Das Thema wurde im Theaterstück sehr ___ umgesetzt.'],
  [11, 'D', 'mündlich', 'unveränderlich', 'gesprochen, nicht aufgeschrieben', 'müntlich', 'Märchen wurden früher vor allem ___ weitergegeben.'],
  [11, 'D', 'schriftlich', 'unveränderlich', 'aufgeschrieben in Textform', 'schrifftlich', 'Erst später hielt man die Geschichten ___ fest.'],
  [11, 'D', 'öffentlich', 'unveränderlich', 'vor Publikum', 'öfentlich', 'Das Orchester tritt am Samstag ___ im Stadtpark auf.'],
  [11, 'D', 'ursprünglich', 'unveränderlich', 'am Anfang, zu Beginn', 'ursprünklich', 'Die Burg stammte ___ aus dem zwölften Jahrhundert.'],
  [11, 'P', 'seit', '+ Dativ', 'von einem Zeitpunkt in der Vergangenheit bis heute', 'seid', '___ über fünfhundert Jahren verändert der Buchdruck die Welt.'],
  [11, 'P', 'aus', '+ Dativ', 'Herkunft oder Material', 'auß', 'Die Statue besteht vollständig ___ hellem Marmor.'],
  [11, 'P', 'vor', '+ Dativ', 'zeitlicher Abstand vor der Gegenwart', 'for', '___ rund zweitausend Jahren bauten die Römer hier ein Kastell.'],
  [11, 'P', 'während', '+ Genitiv', 'im Verlauf einer Epoche', 'währent', '___ der Renaissance blühten Wissenschaft und Kunst neu auf.'],
  [11, 'P', 'als', 'temporale Konjunktion', 'einmaliges Ereignis in der Vergangenheit', 'alls', '___ der Vorhang aufging, wurde es im Saal ganz still.'],

  // ==================== 12: ZEIT, MENGE & VERÄNDERUNG (100 Wörter) ====================
  [12, 'N', 'der Zeitraum', 'Pl. -räume', 'begrenzte Zeitspanne zwischen Anfang und Ende', 'der Zaitraum', 'Über einen ___ von vier Wochen beobachteten wir das Wachstum der Pflanze.'],
  [12, 'N', 'der Zeitpunkt', 'Pl. -e', 'genauer Augenblick oder Termin', 'der Zaitpunkt', 'Zu diesem ___ war noch niemandem die Lösung bekannt.'],
  [12, 'N', 'die Dauer', 'nur Sg.', 'Länge einer Zeitspanne', 'die Dauher', 'Die ___ der Klassenarbeit beträgt genau 45 Minuten.'],
  [12, 'N', 'der Beginn', 'nur Sg.', 'Anfang oder Start eines Vorgangs', 'der Begin', 'Zu ___ der Stunde klären wir noch offene Fragen.'],
  [12, 'N', 'das Ende', 'Pl. -n', 'Abschluss oder letzter Teil', 'das Ennde', 'Am ___ des Schuljahres findet ein großes Sportfest statt.'],
  [12, 'N', 'die Pause', 'Pl. -n', 'Unterbrechung zum Ausruhen zwischen Arbeitsphasen', 'die Pauße', 'Nach vierzig Minuten Lernen tut eine kurze ___ gut.'],
  [12, 'N', 'der Augenblick', 'Pl. -e', 'sehr kurzer Moment', 'der Aujenblick', 'In diesem entscheidenden ___ blieb der Torwart ganz ruhig.'],
  [12, 'N', 'die Entwicklung', 'Pl. -en', 'allmähliche Veränderung oder Entfaltung über die Zeit', 'die Entwicklunk', 'Im Aufsatz beschreiben wir ___ der Hauptfigur vom Anfang bis zum Schluss.'],
  [12, 'N', 'die Veränderung', 'Pl. -en', 'Wandel oder Unterschied gegenüber dem früheren Zustand', 'die Verännderung', 'Im Herbst sieht man die ___ der Natur an den bunten Blättern.'],
  [12, 'N', 'der Wandel', 'nur Sg.', 'tiefgreifende Veränderung über längere Zeit', 'der Wanndel', 'Der technische ___ schafft viele neue Arbeitsplätze.'],
  [12, 'N', 'die Zunahme', 'Pl. -n', 'Anstieg oder Vergrößerung einer Menge', 'die Zuname', 'Im Frühling freut man sich über die ___ der Sonnenstunden.'],
  [12, 'N', 'die Abnahme', 'Pl. -n', 'Rückgang oder Verringerung einer Menge', 'die Abname', 'Durch Recycling zeigt sich eine deutliche ___ des Restmülls.'],
  [12, 'N', 'der Anteil', 'Pl. -e', 'bestimmter Teil einer Gesamtmenge', 'der Antail', 'Der ___ erneuerbarer Energien steigt jedes Jahr weiter an.'],
  [12, 'N', 'die Mehrheit', 'Pl. -en', 'überwiegender Teil einer Menge oder Gruppe', 'die Merheit', 'Die überwiegende ___ der Klasse stimmte für das Projekt.'],
  [12, 'N', 'die Hälfte', 'Pl. -n', 'einer von zwei genau gleichen Teilen (50 Prozent)', 'die Hällfte', 'Wir haben bereits mehr als ___ des Lernpfads geschafft.'],
  [12, 'N', 'das Viertel', 'Pl. -', 'einer von vier gleichen Teilen (25 Prozent)', 'das Firtel', 'Nach einer ___stunde waren alle Aufgaben gelöst.'],
  [12, 'N', 'die Anzahl', 'nur Sg.', 'gesamte Zahl einzelner Dinge oder Personen', 'die Anzal', 'Die ___ der richtig gelösten Übungen steigt stetig.'],
  [12, 'N', 'die Menge', 'Pl. -n', 'größere Ansammlung oder bestimmtes Maß', 'die Menje', 'Eine kleine ___ Wasser reicht für das Experiment völlig aus.'],
  [12, 'N', 'der Mangel', 'Pl. Mängel', 'Fehlen von etwas Notwendigem oder Fehler', 'der Manngel', 'Bei Wasser___ lassen Pflanzen ihre Blätter hängen.'],
  [12, 'N', 'der Überschuss', 'Pl. -schüsse', 'Menge, die über den eigentlichen Bedarf hinausgeht', 'der Überschuß', 'Den ___ an Strom speichert die Solaranlage in einer Batterie.'],
  [12, 'N', 'das Tempo', 'nur Sg.', 'Geschwindigkeit eines Ablaufs', 'das Tempoh', 'Jeder kann in dieser App in seinem eigenen ___ lernen.'],
  [12, 'N', 'die Wiederholung', 'Pl. -en', 'erneutes Tun zur Festigung oder als Stilmittel', 'die Widerholung', 'Regelmäßige ___ verankert Vokabeln sicher im Langzeitgedächtnis.'],
  [12, 'N', 'der Ablauf', 'Pl. -läufe', 'zeitliche Reihenfolge einzelner Schritte', 'der Ablauff', 'Ein klarer ___ hilft dabei, in der Prüfung ruhig zu bleiben.'],
  [12, 'N', 'die Stufe', 'Pl. -n', 'Abschnitt einer Entwicklung oder Treppe', 'die Stuffe', 'Mit jeder geschafften ___ wird das nächste Thema leichter.'],
  [12, 'N', 'der Fortschritt', 'Pl. -e', 'Vorankommen in einer Aufgabe oder Entwicklung', 'der Fortschrit', 'Dein persönlicher ___ wird übersichtlich in Prozent angezeigt.'],
  [12, 'N', 'der Rückgang', 'Pl. -gänge', 'Verminderung einer Zahl oder Größe', 'der Rükgang', 'Ein ___ der Fehlerquote zeigt, dass das Training wirkt.'],
  [12, 'N', 'die Steigerung', 'Pl. -en', 'Erhöhung oder Komparation von Adjektiven (Positiv, Komparativ, Superlativ)', 'die Steijerung', 'Bei „gut – besser – am besten“ liegt eine unregelmäßige ___ vor.'],
  [12, 'N', 'die Grenze', 'Pl. -n', 'Höchst- oder Mindestwert, der nicht überschritten wird', 'die Grennze', 'Im 60-Sekunden-Sprint zählt jede Sekunde bis zur Zeit___.'],
  [12, 'N', 'der Abstand', 'Pl. -stände', 'zeitlicher oder räumlicher Zwischenraum', 'der Abstant', 'Kurze Übungen in regelmäßigem ___ wirken am besten.'],
  [12, 'N', 'die Gleichzeitigkeit', 'nur Sg.', 'Stattfinden zweier Ereignisse zur selben Zeit', 'die Gleichzaitigkeit', 'Die Konjunktion „während“ drückt ___ aus.'],
  [12, 'N', 'die Vorzeitigkeit', 'nur Sg.', 'Stattfinden eines Ereignisses vor einem anderen', 'die Vorzaitigkeit', 'Nach „nachdem“ steht im Deutschen oft das Plusquamperfekt für ___.'],
  [12, 'N', 'der Alltag', 'nur Sg.', 'regelmäßiger Tagesverlauf', 'der Altak', 'Zehn Minuten Üben lassen sich leicht in den ___ einbauen.'],
  [12, 'N', 'die Gelegenheit', 'Pl. -en', 'günstiger Moment, etwas zu tun', 'die Gelegenhait', 'Nutze jede ___, neue Wörter in eigenen Sätzen anzuwenden.'],
  [12, 'N', 'der Zufall', 'Pl. -fälle', 'unvorhergesehenes Zusammentreffen', 'der Zufal', 'Die Karten werden vor jeder Spielrunde per ___ gemischt.'],
  [12, 'N', 'die Reihenfolge', 'Pl. -n', 'Abfolge von Elementen nacheinander', 'die Reienfolge', 'Bringe die Wortkarten in die richtige ___.'],
  [12, 'V', 'beginnen', 'begann, hat begonnen', 'anfangen oder starten', 'beginen', 'Wir ___ jede Einheit mit einer kurzen Wiederholung.'],
  [12, 'V', 'enden', 'endete, hat geendet', 'aufhören und zum Abschluss kommen', 'ennden', 'Die Unterrichtsstunde ___ um 13:05 Uhr.'],
  [12, 'V', 'dauern', 'dauerte, hat gedauert', 'eine bestimmte Zeit in Anspruch nehmen', 'dauhern', 'Eine kurze Übungsrunde ___ nur etwa drei Minuten.'],
  [12, 'V', 'warten', 'wartete, hat gewartet', 'ruhig bleiben, bis jemand kommt oder etwas geschieht', 'warrten', 'Wir ___ am Bahnsteig auf den pünktlichen Regionalzug.'],
  [12, 'V', 'beeilen', 'beeilte, hat beeilt', 'etwas besonders schnell tun', 'beailen', 'Wenn man rechtzeitig losgeht, muss man sich nicht ___.'],
  [12, 'V', 'verschieben', 'verschob, hat verschoben', 'auf einen späteren Termin legen oder räumlich bewegen', 'verschiben', 'Wegen des Regens wurde das Sportfest auf Freitag ___.'],
  [12, 'V', 'wachsen', 'wuchs, ist gewachsen', 'größer oder umfangreicher werden', 'waksen', 'Mit jeder Woche ___ dein sicherer Wortschatz weiter.'],
  [12, 'V', 'zunehmen', 'nahm zu, hat zugenommen', 'mehr werden, ansteigen', 'zunemen', 'Im März ___ die Tageslänge spürbar ___.'],
  [12, 'V', 'abnehmen', 'nahm ab, hat abgenommen', 'weniger werden, zurückgehen', 'abnemen', 'Durch konsequentes Üben ___ die Zahl der Flüchtigkeitsfehler ___.'],
  [12, 'V', 'verdoppeln', 'verdoppelte, hat verdoppelt', 'zweimal so groß oder viel machen', 'verdopeln', 'Mit dem Tagesziel-Bonus kannst du deine Punkte fast ___.'],
  [12, 'V', 'halbieren', 'halbierte, hat halbiert', 'in zwei genau gleiche Teile teilen', 'halbiren', 'Durch konzentriertes Arbeiten hat er seine Fehlerzahl ___.'],
  [12, 'V', 'ergänzen', 'ergänzte, hat ergänzt', 'Fehlendes hinzufügen und vervollständigen', 'ergännzen', '___ das fehlende Wort in der Lücke!'],
  [12, 'V', 'fortsetzen', 'setzte fort, hat fortgesetzt', 'nach einer Pause weitermachen', 'fortsezen', 'Du kannst dein Training jederzeit genau an dieser Stelle ___.'],
  [12, 'V', 'unterbrechen', 'unterbrach, hat unterbrochen', 'etwas vorübergehend anhalten', 'unterbrehchen', 'Ein kurzer Feueralarm ___ den Unterricht für zehn Minuten.'],
  [12, 'V', 'wiederholen', 'wiederholte, hat wiederholt', 'noch einmal durchführen', 'widerholen', 'Falsch beantwortete Fragen ___ wir am Ende der Runde noch einmal.'],
  [12, 'V', 'verändern', 'veränderte, hat verändert', 'anders machen oder umgestalten', 'veränndern', 'Ein einziges Komma kann den Sinn eines Satzes ___.'],
  [12, 'V', 'bleiben', 'blieb, ist geblieben', 'unverändert bestehen oder an einem Ort verweilen', 'blaiben', 'Auch im Nebensatz ___ die Grundbedeutung des Verbs erhalten.'],
  [12, 'V', 'geschehen', 'geschah, ist geschehen', 'passieren, sich ereignen', 'gescheen', 'In einer Inhaltsangabe wird erzählt, was in der Geschichte ___.'],
  [12, 'V', 'stattfinden', 'fand statt, hat stattgefunden', 'abgehalten werden (Veranstaltung)', 'statfinden', 'Der Vorlesewettbewerb ___ in der Aula ___.'],
  [12, 'V', 'vergehen', 'verging, ist vergangen', 'ablaufen (Zeit)', 'vergeen', 'Beim spannenden Spielen ___ die Zeit wie im Flug.'],
  [12, 'V', 'nutzen', 'nutzte, hat genutzt', 'sinnvoll verwenden', 'nuzen', 'Wir ___ die zehn Minuten vor dem Gong für ein kurzes Quiz.'],
  [12, 'V', 'zählen', 'zählte, hat gezählt', 'die Anzahl bestimmen oder wichtig sein', 'zälen', 'Bei der Bewertung ___ sowohl Inhalt als auch sprachliche Richtigkeit.'],
  [12, 'V', 'schätzen', 'schätzte, hat geschätzt', 'eine Menge oder Länge ungefähr bestimmen', 'schäzen', 'Versuche zuerst, die Höhe des Turms realistisch zu ___.'],
  [12, 'V', 'erreichen', 'erreichte, hat erreicht', 'einen bestimmten Wert oder ein Ziel erlangen', 'ereichen', 'Du hast heute schon 100 Prozent deines Tagesziels ___!'],
  [12, 'V', 'überschreiten', 'überschritt, hat überschritten', 'über eine Grenze hinausgehen', 'überschreiten', 'Der Aufsatz sollte die vorgegebene Wortzahl nicht weit ___.'],
  [12, 'V', 'genügen', 'genügte, hat genügt', 'ausreichen, genug sein', 'genüjen', 'Oft ___ schon ein einziges treffendes Beispiel als Beleg.'],
  [12, 'V', 'fehlen', 'fehlte, hat gefehlt', 'nicht vorhanden sein', 'felen', 'In diesem Satz ___ noch das schließende Komma.'],
  [12, 'V', 'sammlen', 'sammelte, hat gesammelt', 'zusammentragen und anhäufen', 'sameln', 'Mit jeder gelösten Aufgabe ___ du weitere Erfahrungspunkte.'],
  [12, 'V', 'wechseln', 'wechselte, hat gewechselt', 'tauschen oder von einem Zustand in einen anderen übergehen', 'wekseln', 'Zwischen Aktiv und Passiv kann man gezielt ___.'],
  [12, 'V', 'beschleunigen', 'beschleunigte, hat beschleunigt', 'den Ablauf schneller machen', 'beschleunijen', 'Gute Merkregeln ___ das Lösen von Rechtschreibaufgaben.'],
  [12, 'A', 'häufig', 'häufiger, am häufigsten', 'oft vorkommend', 'häuffig', 'Das Wort „nämlich“ gehört zu den ___ Rechtschreibfallen.'],
  [12, 'A', 'selten', 'seltener, am seltensten', 'wenig vorkommend', 'sellten', 'Wer die Regeln kennt, macht solche Fehler nur noch ___.'],
  [12, 'A', 'ständig', 'nicht steigerbar', 'ununterbrochen, immer wieder', 'ständich', 'Durch ___ Üben wird die richtige Schreibweise zur Gewohnheit.'],
  [12, 'A', 'plötzlich', 'nicht steigerbar', 'unerwartet und rasch', 'plözlich', 'Ein ___ Wetterumschwung überraschte die Wanderer.'],
  [12, 'A', 'allmählich', 'nicht steigerbar', 'langsam und stufenweise', 'almählich', 'Mit jedem Kapitel wird die Handlung ___ spannender.'],
  [12, 'A', 'kurz', 'kürzer, am kürzesten', 'von geringer zeitlicher oder räumlicher Ausdehnung', 'kurrz', 'Eine ___ Wiederholung am Abend festigt den Lernstoff.'],
  [12, 'A', 'lang', 'länger, am längsten', 'von großer zeitlicher oder räumlicher Ausdehnung', 'lank', 'Auch ___ Satzgefüge bleiben übersichtlich, wenn man die Verben markiert.'],
  [12, 'A', 'gegenwärtig', 'nicht steigerbar', 'jetzig, aktuell bestehend', 'gegenwärtich', 'Die ___ Situation erfordert eine kluge Planung.'],
  [12, 'A', 'zukünftig', 'nicht steigerbar', 'in der Zukunft liegend', 'zukünftich', 'Für ___ Aufsätze hast du jetzt eine tolle Formelsammlung.'],
  [12, 'A', 'vergangen', 'nicht steigerbar', 'zurückliegend, vorbei', 'vergangenn', 'In den ___ Wochen hast du schon viele Themen gemeistert.'],
  [12, 'A', 'zahlreich', 'zahlreicher, am zahlreichsten', 'in großer Anzahl vorhanden', 'zalreich', 'Im Gedicht finden sich ___ Personifikationen und Metaphern.'],
  [12, 'A', 'einzeln', 'nicht steigerbar', 'für sich allein stehend', 'ainzeln', 'Jedes ___ Satzglied lässt sich mit der Umstellprobe verschieben.'],
  [12, 'A', 'gesamt', 'nicht steigerbar', 'vollständig, alle Teile umfassend', 'gesammt', 'Der ___ Wortschatz umfasst 1.500 ausgewählte Wörter.'],
  [12, 'A', 'gleichzeitig', 'nicht steigerbar', 'zur selben Zeit stattfindend', 'gleichzaitig', 'Man kann nicht zwei Dinge ___ mit voller Aufmerksamkeit tun.'],
  [12, 'A', 'endgültig', 'nicht steigerbar', 'abschließend und nicht mehr zu ändern', 'entgültig', 'Lies den Satz noch einmal, bevor du die Antwort ___ abgibst.'],
  [12, 'A', 'vorläufig', 'nicht steigerbar', 'vorerst gültig, noch nicht endgültig', 'vorläuffig', 'Das ist zunächst nur ein ___ Entwurf für die Einleitung.'],
  [12, 'A', 'ewig', 'nicht steigerbar', 'ohne Ende, sehr lange dauernd', 'ewich', 'Gute Geschichten bleiben oft ___ im Gedächtnis.'],
  [12, 'A', 'knapp', 'knapper, am knappsten', 'gerade noch ausreichend oder kurz gehalten', 'knap', 'Die Zeit reichte bis zur letzten Sekunde ___ aus.'],
  [12, 'A', 'doppelt', 'nicht steigerbar', 'zweifach vorhanden', 'dopelt', 'Nach einem kurzen Vokal steht oft ein ___ Konsonant.'],
  [12, 'A', 'halb', 'nicht steigerbar', 'zur Hälfte, 50 Prozent', 'hallp', 'Eine ___ Stunde konzentriertes Arbeiten bringt mehr als zwei Stunden Ablenkung.'],
  [12, 'D', 'bereits', 'unveränderlich', 'schon', 'beraits', 'Du hast ___ die Hälfte der heutigen Einheit geschafft.'],
  [12, 'D', 'inzwischen', 'unveränderlich', 'mittlerweile, in der Zwischenzeit', 'inzwishen', '___ beherrscht er die Kommasetzung bei Relativsätzen sicher.'],
  [12, 'D', 'künftig', 'unveränderlich', 'in Zukunft', 'künftich', '___ achte ich bei Nominalisierungen noch genauer auf Signalwörter.'],
  [12, 'D', 'meistens', 'unveränderlich', 'in den meisten Fällen', 'maißtens', 'Nach „beim“ steht ___ ein nominalisiertes Verb.'],
  [12, 'D', 'manchmal', 'unveränderlich', 'ab und zu, gelegentlich', 'manchmahl', '___ hilft es, einen schwierigen Satz laut vorzulesen.'],
  [12, 'D', 'niemals', 'unveränderlich', 'zu keiner Zeit, nie', 'nimals', 'Nach „nämlich“ schreibt man ___ ein h.'],
  [12, 'D', 'stets', 'unveränderlich', 'immer, fortwährend', 'stehts', 'Eine Inhaltsangabe wird ___ im Präsens verfasst.'],
  [12, 'D', 'sofort', 'unveränderlich', 'augenblicklich, ohne Warten', 'soford', 'Die Auswertung zeigt ___ die passende Grammatikregel an.'],
  [12, 'D', 'schließlich', 'unveränderlich', 'am Ende, zuletzt', 'schlißlich', 'Nach langem Überlegen fand sie ___ die perfekte Formulierung.'],
  [12, 'D', 'kaum', 'unveränderlich', 'fast nicht, nur sehr wenig', 'kauhm', 'Mit dieser Strategie passieren ___ noch Flüchtigkeitsfehler.'],
  [12, 'P', 'seitdem', 'temporale Konjunktion', 'von dem Zeitpunkt an, als', 'seidtem', '___ wir regelmäßig üben, machen die Klassenarbeiten viel weniger Stress.'],
  [12, 'P', 'nachdem', 'temporale Konjunktion', 'als etwas zuvor abgeschlossen war (Vorzeitigkeit)', 'nahdem', '___ er den Text gründlich gelesen hatte, begann er mit der Gliederung.'],
  [12, 'P', 'bis', 'temporale Konjunktion', 'solange, bis ein Zustand eintritt', 'biß', 'Wir üben die unregelmäßigen Verben, ___ jede Form sicher sitzt.'],
  [12, 'P', 'innerhalb', '+ Genitiv', 'im Verlauf eines Zeitraums oder Raumes', 'inerhalb', '___ weniger Minuten lassen sich zwanzig Vokabeln wiederholen.'],
  [12, 'P', 'ab', '+ Dativ', 'von einem bestimmten Zeitpunkt an', 'ap', '___ der siebten Klasse spielen Erörterung und Textanalyse eine größere Rolle.'],

  // ==================== 13: EIGENSCHAFTEN & BEWERTUNGEN (100 Wörter) ====================
  [13, 'N', 'die Qualität', 'Pl. -en', 'Güte und Wert einer Arbeit oder Sache', 'die Qualittät', 'Die ___ eines Aufsatzes erkennt man an Klarheit und Struktur.'],
  [13, 'N', 'der Wert', 'Pl. -e', 'Bedeutung, Nutzen oder moralischer Grundsatz', 'der Wehrt', 'Ehrlichkeit und Verlässlichkeit sind wichtige ___ im Zusammenleben.'],
  [13, 'N', 'die Bedeutung', 'Pl. -en', 'Wichtigkeit oder Sinngehalt', 'die Bedeutunk', 'Für das Textverständnis ist ___ der Schlüsselwörter zentral.'],
  [13, 'N', 'der Nutzen', 'nur Sg.', 'praktischer Vorteil und Gewinn', 'der Nuzen', 'Der ___ eines großen Wortschatzes zeigt sich in jedem Fach.'],
  [13, 'N', 'der Mangel', 'Pl. Mängel', 'Fehler oder Schwachstelle', 'der Manngel', 'Bei der Überarbeitung beseitigen wir sprachliche ___.'],
  [13, 'N', 'der Vorzug', 'Pl. -züge', 'besondere Stärke oder positiver Aspekt', 'der Forzug', 'Ein großer ___ dieser Methode ist ihre Übersichtlichkeit.'],
  [13, 'N', 'die Besonderheit', 'Pl. -en', 'auffälliges, spezielles Merkmal', 'die Besonnderheit', 'Eine ___ dieses Gedichts ist der ungewöhnliche Reimaufbau.'],
  [13, 'N', 'die Ähnlichkeit', 'Pl. -en', 'Übereinstimmung in vielen Merkmalen', 'die Änlichkeit', 'Zwischen beiden Erzählungen besteht eine auffällige ___.'],
  [13, 'N', 'der Gegensatz', 'Pl. -sätze', 'völliger Unterschied oder Kontrast', 'der Gegensaz', 'Im ___ zur Kurzgeschichte hat ein Roman viele Handlungsstränge.'],
  [13, 'N', 'die Genauigkeit', 'nur Sg.', 'Sorgfalt und Präzision bis ins Detail', 'die Genauichkeit', 'Bei der Bestimmung der Fälle ist hohe ___ gefragt.'],
  [13, 'N', 'die Klarheit', 'nur Sg.', 'Verständlichkeit und eindeutige Form', 'die Klarhait', 'Kurze, gut gebaute Sätze sorgen für große ___.'],
  [13, 'N', 'die Vielfalt', 'nur Sg.', 'Reichtum an verschiedenen Möglichkeiten', 'die Vilfalt', 'Die ___ an Konjunktionen macht Texte abwechslungsreich.'],
  [13, 'N', 'die Wirksamkeit', 'nur Sg.', 'Kraft, eine gewünschte Wirkung zu erzielen', 'die Wirksammkeit', 'Die ___ eines Arguments hängt stark vom gewählten Beispiel ab.'],
  [13, 'N', 'die Schwierigkeit', 'Pl. -en', 'Problem oder Hindernis, das Anstrengung erfordert', 'die Schwirigkeit', 'Auch größere ___ lassen sich Schritt für Schritt meistern.'],
  [13, 'N', 'die Leichtigkeit', 'nur Sg.', 'Mühelosigkeit beim Ausführen einer Aufgabe', 'die Leichdigkeit', 'Mit zunehmender Übung gelingen die Aufgaben mit großer ___.'],
  [13, 'N', 'die Sicherheit', 'nur Sg.', 'Gewissheit und souveränes Beherrschen', 'die Sicherhait', 'Durch regelmäßiges Training gewinnt man ___ in der Rechtschreibung.'],
  [13, 'N', 'die Ordnung', 'nur Sg.', 'klare Gliederung und Übersicht', 'die Ordnunk', 'Eine logische ___ der Argumente überzeugt den Leser.'],
  [13, 'N', 'die Wirkung', 'Pl. -en', 'Eindruck oder Folge, die etwas hervorruft', 'die Wirkunk', 'Im Aufsatz untersuchen wir ___ der Metaphern auf den Leser.'],
  [13, 'N', 'der Maßstab', 'Pl. -stäbe', 'Vergleichsgröße für eine Bewertung', 'der Masstab', 'Klarheit und Korrektheit sind die wichtigsten ___ für gute Texte.'],
  [13, 'N', 'das Merkmal', 'Pl. -e', 'typisches Kennzeichen einer Textsorte oder Sache', 'das Merkmahl', 'Ein offener Anfang ist ein typisches ___ der Kurzgeschichte.'],
  [13, 'N', 'die Stärke', 'Pl. -n', 'besonders gut entwickelte Fähigkeit', 'die Stärcke', 'Anschauliches Beschreiben ist eine seiner größten ___.'],
  [13, 'N', 'die Schwäche', 'Pl. -n', 'Punkt, der noch verbessert werden kann', 'die Schwähche', 'Durch gezieltes Üben verwandelt man eine ___ in eine Stärke.'],
  [13, 'N', 'die Ausgewogenheit', 'nur Sg.', 'harmonisches Gleichgewicht verschiedener Seiten', 'die Ausgewojenheit', 'In einer Erörterung achtet man auf ___ zwischen Pro und Contra.'],
  [13, 'N', 'die Originalität', 'nur Sg.', 'Eigenständigkeit und Einfallsreichtum', 'die Origjinalität', 'Der Aufsatz überzeugte durch sprachliche ___ und treffende Bilder.'],
  [13, 'N', 'die Zuverlässigkeit', 'nur Sg.', 'Verlässlichkeit und Beständigkeit', 'die Zuverläßigkeit', 'Sein Fleiß und seine ___ sind vorbildlich.'],
  [13, 'N', 'der Standard', 'Pl. -s', 'anerkanntes Qualitätsniveau oder Richtwert', 'der Standart', 'Saubere Zeichensetzung gehört zum festen ___ im Gymnasium.'],
  [13, 'N', 'die Ausnahme', 'Pl. -n', 'Abweichung vom Üblichen', 'die Ausname', 'Diese Schreibweise bildet eine wichtige ___ von der Grundregel.'],
  [13, 'N', 'die Richtung', 'Pl. -en', 'Tendenz oder Orientierung', 'die Richtunk', 'Die Diskussion entwickelte sich in eine sehr konstruktive ___.'],
  [13, 'N', 'der Vergleich', 'Pl. -e', 'Gegenüberstellung zur Bewertung', 'der Vergleih', 'Im direkten ___ zeigt sich, welche Formulierung präziser ist.'],
  [13, 'N', 'das Fazit', 'Pl. -e', 'abschließende Bewertung oder Zusammenfassung', 'das Faziet', 'Als ___ lässt sich festhalten, dass sich sorgfältiges Lesen lohnt.'],
  [13, 'N', 'die Kritik', 'Pl. -en', 'prüfende Beurteilung mit Lob und Verbesserungsvorschlägen', 'die Kritick', 'Konstruktive ___ hilft jedem Schreiber dabei, noch besser zu werden.'],
  [13, 'N', 'das Lob', 'nur Sg.', 'anerkennende Worte für eine gute Leistung', 'das Lop', 'Verdientes ___ motiviert für die nächsten Herausforderungen.'],
  [13, 'N', 'die Verbesserung', 'Pl. -en', 'Fortschritt gegenüber einem früheren Stand', 'die Verbeßerung', 'Im Vergleich zum letzten Test ist eine klare ___ erkennbar.'],
  [13, 'N', 'der Höhepunkt', 'Pl. -e', 'wichtigster und spannendster Moment', 'der Höepunkt', 'Der ___ der Ballade liegt kurz vor dem überraschenden Schluss.'],
  [13, 'N', 'die Grundlage', 'Pl. -n', 'tragende Basis', 'die Grundlahge', 'Ein sicherer Grundwortschatz ist ___ für alle weiterführenden Klassen.'],
  [13, 'V', 'bewerten', 'bewertete, hat bewertet', 'den Wert oder die Qualität einer Leistung einschätzen', 'bewerrten', 'Wir ___ die Argumente danach, wie überzeugend sie belegt sind.'],
  [13, 'V', 'beurteilen', 'beurteilte, hat beurteilt', 'nach sorgfältiger Prüfung ein Urteil fällen', 'beurtailen', 'Um einen Text fair zu ___, muss man ihn bis zum Ende lesen.'],
  [13, 'V', 'vergleichen', 'verglich, hat verglichen', 'Gemeinsamkeiten und Unterschiede herausarbeiten', 'vergleischen', 'Wir ___ beide Lösungen miteinander.'],
  [13, 'V', 'unterscheiden', 'unterschied, hat unterschieden', 'Merkmale trennen und auseinanderhalten', 'unterscheiten', 'Man muss zwischen Ursache und Wirkung sauber ___.'],
  [13, 'V', 'übertreffen', 'übertraf, hat übertroffen', 'besser oder größer sein als erwartet', 'übertrefen', 'Das Ergebnis der Projektgruppe ___ alle Erwartungen.'],
  [13, 'V', 'entsprechen', 'entsprach, hat entsprochen', 'mit einer Erwartung oder Regel übereinstimmen', 'entsprehchen', 'Der Aufbau des Briefes ___ genau den formalen Vorgaben.'],
  [13, 'V', 'abweichen', 'wich ab, ist abgewichen', 'von einer Regel oder Richtung abgehen', 'abweischen', 'Diese Form ___ von der normalen Konjugation ___.'],
  [13, 'V', 'eignen', 'eignete, hat geeignet', 'für einen bestimmten Zweck gut passen', 'aignen', 'Dieses Beispiel ___ sich hervorragend für die Einleitung.'],
  [13, 'V', 'genügen', 'genügte, hat genügt', 'den Anforderungen voll ausreichen', 'genüjen', 'Eine klare, knappe Antwort ___ hier vollkommen.'],
  [13, 'V', 'wirken', 'wirkte, hat gewirkt', 'einen bestimmten Eindruck hervorrufen', 'wircken', 'Durch die kurzen Sätze ___ die Szene besonders dramatisch.'],
  [13, 'V', 'auffallen', 'fiel auf, ist aufgefallen', 'deutlich ins Auge springen und bemerkt werden', 'auffalen', 'Beim Lesen ___ sofort die vielen Alliterationen ___.'],
  [13, 'V', 'kennzeichnen', 'kennzeichnete, hat gekennzeichnet', 'charakterisieren und durch Merkmale bestimmen', 'kenzeichnen', 'Sachlichkeit und Präsens ___ eine gute Inhaltsangabe.'],
  [13, 'V', 'verbessern', 'verbesserte, hat verbessert', 'besser machen und Fehler beheben', 'verbeßern', 'Durch das Ersetzen schwacher Verben lässt sich der Stil stark ___.'],
  [13, 'V', 'verschlechtern', 'verschlechterte, hat verschlechtert', 'ungünstiger oder schwächer machen', 'verschlechdern', 'Unübersichtliche Schachtelsätze ___ die Lesbarkeit.'],
  [13, 'V', 'loben', 'lobte, hat gelobt', 'positiv hervorheben', 'lobenn', 'Die Lehrerin ___ besonders den logischen Schluss des Aufsatzes.'],
  [13, 'V', 'kritisieren', 'kritisierte, hat kritisiert', 'Schwächen benennen und hinterfragen', 'kritisiren', 'Man sollte immer die Sache ___ und niemals die Person.'],
  [13, 'V', 'bestätigen', 'bestätigte, hat bestätigt', 'als richtig und gültig anerkennen', 'bestätijen', 'Die Probe ___ unsere Vermutung sofort.'],
  [13, 'V', 'bezweifeln', 'bezweifelte, hat bezweifelt', 'in Frage stellen', 'bezweiffeln', 'Niemand ___ den großen Nutzen regelmäßigen Lesens.'],
  [13, 'V', 'bevorzugen', 'bevorzugte, hat bevorzugt', 'etwas lieber wählen als etwas anderes', 'beforzugen', 'Viele Schüler ___ klare Beispiele gegenüber abstrakten Regeln.'],
  [13, 'V', 'vernachlässigen', 'vernachlässigte, hat vernachlässigt', 'etwas Wichtiges zu wenig beachten', 'vernachläßigen', 'Auch beim schnellen Tippen darf man die Großschreibung nicht ___.'],
  [13, 'V', 'hervorheben', 'hob hervor, hat hervorgehoben', 'als besonders wichtig betonen', 'hervorhepen', 'Fettgedruckte Signalwörter ___ die wichtigsten Hinweise ___.'],
  [13, 'V', 'vereinfachen', 'vereinfachte, hat vereinfacht', 'leichter verständlich und handhabbar machen', 'verainfachen', 'Eine gute Eselsbrücke ___ selbst schwierige Ausnahmen.'],
  [13, 'V', 'erschweren', 'erschwerte, hat erschwert', 'schwieriger machen', 'erschwähren', 'Fehlende Kommas ___ das schnelle Erfassen eines Satzgefüges.'],
  [13, 'V', 'steigern', 'steigerte, hat gesteigert', 'erhöhen oder komlarieren', 'steijern', 'Die Spannung ___ sich von Strophe zu Strophe.'],
  [13, 'V', 'überzeugen', 'überzeugte, hat überzeugt', 'durch Qualität oder Argumente gewinnen', 'überzeujen', 'Der Vortrag ___ durch seinen klaren Aufbau und freie Rede.'],
  [13, 'V', 'täuschen', 'täuschte, hat getäuscht', 'einen falschen Eindruck erwecken', 'täushen', 'Der erste Eindruck kann manchmal ___.'],
  [13, 'V', 'gleichen', 'glich, hat geglichen', 'sehr ähnlich sein (mit Dativ)', 'gleischen', 'Keine Aufgabe ___ genau der anderen.'],
  [13, 'V', 'unterstreichen', 'unterstrich, hat unterstrichen', 'die Bedeutung einer Aussage verstärken', 'unterstreischen', 'Dieser Vergleich ___ die Hilfsbereitschaft der Figur.'],
  [13, 'V', 'abgrenzen', 'grenzte ab, hat abgegrenzt', 'klar voneinander trennen', 'abgrennzen', 'Wir ___ den Hauptteil sauber von der Einleitung ___.'],
  [13, 'V', 'präzisieren', 'präzisierte, hat präzisiert', 'genauer und treffender formulieren', 'präzisiren', 'Versuche, deine Behauptung im zweiten Satz noch etwas zu ___.'],
  [13, 'A', 'hervorragend', 'hervorragender, am hervorragendsten', 'ausgezeichnet, von höchster Qualität', 'hervoragend', 'Das war eine ___ Leistung im gesamten Training!'],
  [13, 'A', 'ausgezeichnet', 'ausgezeichneter, am ausgezeichnetsten', 'sehr gut und vorbildlich', 'ausgezeihnet', 'Er hat alle zwölf Spiele mit ___ Ergebnissen abgeschlossen.'],
  [13, 'A', 'angemessen', 'angemessener, am angemessensten', 'passend, richtig im Maß und Ton', 'angemeßen', 'In einem formellen Brief wählt man eine ___ Anrede.'],
  [13, 'A', 'treffend', 'treffender, am treffendsten', 'genau passend und präzise formuliert', 'trefend', 'Das Adjektiv beschreibt die Stimmung der Szene äußerst ___.'],
  [13, 'A', 'ausführlich', 'ausführlicher, am ausführlichsten', 'eingehend und detailliert', 'ausfürlich', 'Die Regel wird im Theorieteil ___ erklärt.'],
  [13, 'A', 'oberflächlich', 'oberflächlicher, am oberflächlichsten', 'nicht in die Tiefe gehend, ungenau', 'oberflählich', 'Wer nur ___ liest, übersieht wichtige Hinweise im Text.'],
  [13, 'A', 'eindeutig', 'eindeutiger, am eindeutigsten', 'klar und ohne Zweifel', 'eindeutich', 'Der Kontext macht die Bedeutung des Wortes völlig ___.'],
  [13, 'A', 'zweideutig', 'zweideutiger, am zweideutigsten', 'auf zwei verschiedene Arten verstehbar', 'zweideutich', 'Vermeide ___ Formulierungen in einer sachlichen Beschreibung.'],
  [13, 'A', 'wesentlich', 'wesentlicher, am wesentlichsten', 'entscheidend und im Kern wichtig', 'wesentlih', 'Zwischen beiden Textsorten gibt es einen ___ Unterschied.'],
  [13, 'A', 'unwesentlich', 'unwesentlicher, am unwesentlichsten', 'nebächlich, für das Ganze nicht wichtig', 'unwesentlih', 'Nebensächliche Details lässt man in der Zusammenfassung weg, weil sie ___ sind.'],
  [13, 'A', 'brauchbar', 'brauchbarer, am brauchbarsten', 'nützlich und gut verwendbar', 'brauchbahr', 'Für die Erörterung sammelten wir viele ___ Argumente.'],
  [13, 'A', 'unverzichtbar', 'nicht steigerbar', 'unbedingt nötig, nicht wegzudenken', 'unverzichdbar', 'Regelmäßiges Lesen ist ___ für ein sicheres Sprachgefühl.'],
  [13, 'A', 'überflüssig', 'überflüssiger, am überflüssigsten', 'unnötig und entbehrlich', 'überflüßig', 'Doppelte Wiederholungen desselben Wortes wirken meist ___.'],
  [13, 'A', 'konstruktiv', 'konstruktiver, am konstruktivsten', 'aufbauend, hilfreich und weiterführend', 'konstruktiw', 'Eine ___ Rückmeldung nennt sowohl Gelungenes als auch Tipps.'],
  [13, 'A', 'präzise', 'präziser, am präziseren', 'sehr genau und treffsicher', 'präsise', 'Je ___ deine Wortwahl ist, desto besser versteht man deinen Text.'],
  [13, 'A', 'vielfältig', 'vielfältiger, am vielfältigsten', 'abwechslungsreich und aus vielen Arten bestehend', 'vilfältig', 'Die deutsche Sprache bietet ___ Möglichkeiten, Sätze zu verknüpfen.'],
  [13, 'A', 'eintönig', 'eintöniger, am eintönigsten', 'langweilig und ohne Abwechslung', 'aintönig', 'Immer gleiche Satzanfänge machen einen Aufsatz schnell ___.'],
  [13, 'A', 'glaubhaft', 'glaubhafter, am glaubhaftesten', 'überzeugend und nachvollziehbar', 'glaubhafft', 'Durch konkrete Textbelege wird jede Deutung ___.'],
  [13, 'A', 'ungewöhnlich', 'ungewöhnlicher, am ungewöhnlichsten', 'besonders, nicht alltäglich', 'ungewönlich', 'Der Autor wählt einen ___ Einstieg mitten im Dialog.'],
  [13, 'A', 'typisch', 'typischer, am typischsten', 'kennzeichnend für eine bestimmte Art oder Gruppe', 'tüpisch', 'Das Präteritum ist das ___ Erzähltempus in Romanen.'],
  [13, 'D', 'äußerst', 'unveränderlich', 'in sehr hohem Maße, besonders', 'äußersd', 'Diese Übung ist ___ hilfreich vor einer Diktat-Klassenarbeit.'],
  [13, 'D', 'besonders', 'unveränderlich', 'in hohem Grade, vor allem', 'besonnders', 'Achte ___ auf die Endungen im Dativ und Genitiv.'],
  [13, 'D', 'relativ', 'unveränderlich', 'verhältnismäßig, im Vergleich', 'relatiw', 'Mit der Ersatzprobe lässt sich diese Frage ___ leicht klären.'],
  [13, 'D', 'ausgesprochen', 'unveränderlich', 'sehr, bemerkenswert', 'ausgesprohchen', 'Sein Aufsatz war ___ klar und überzeugend gegliedert.'],
  [13, 'D', 'einigermaßen', 'unveränderlich', 'bis zu einem gewissen Grad, ziemlich', 'einigermaasen', 'Nach zwei Runden fühlte er sich schon ___ sicher im Thema.'],
  [13, 'D', 'völlig', 'unveränderlich', 'ganz und gar, komplett', 'fölig', 'Deine Lösung stimmt mit der Musterlösung ___ überein.'],
  [13, 'D', 'keineswegs', 'unveränderlich', 'überhaupt nicht', 'keineswechs', 'Fremdwörter sind ___ unlernbar, wenn man ihre Bausteine kennt.'],
  [13, 'D', 'durchaus', 'unveränderlich', 'wirklich, tatsächlich, sehr wohl', 'durchauß', 'Diese Aufgabe ist mit etwas Nachdenken ___ lösbar.'],
  [13, 'D', 'vergleichsweise', 'unveränderlich', 'im Vergleich zu anderem', 'vergleichsweiße', 'Das Thema Aktiv und Passiv ist ___ übersichtlich.'],
  [13, 'D', 'insgesamt', 'unveränderlich', 'alles in allem betrachtet', 'insgesammt', '___ hast du heute ein beeindruckendes Ergebnis erzielt!'],
  [13, 'P', 'im Vergleich zu', '+ Dativ', 'gegenübergestellt mit', 'im Vergleih zu', '___ gestern hast du heute doppelt so viele Punkte gesammelt.'],
  [13, 'P', 'abgesehen von', '+ Dativ', 'außer, nicht mitgerechnet', 'abgesen von', '___ einem kleinen Tippfehler war der gesamte Text fehlerfrei.'],
  [13, 'P', 'anstelle', '+ Genitiv', 'als Ersatz für', 'anstele', '___ schwacher Verben setzen wir ausdrucksstarke Alternativen ein.'],
  [13, 'P', 'je ... desto', 'proportionale Konjunktion', 'in dem Maße, wie ... in demselben Maße', 'je ... deßto', '___ genauer man liest, ___ leichter erkennt man die Stilmittel.'],
  [13, 'P', 'während', 'adversative Konjunktion', 'im Gegensatz dazu, dass', 'währent', '___ das Präteritum im Roman dominiert, steht die Inhaltsangabe im Präsens.'],

  // ==================== 14: KONNEKTOREN, PRÄPOSITIONEN & STRUKTUR (100 Wörter) ====================
  [14, 'N', 'der Zusammenhang', 'Pl. -hänge', 'logische Verknüpfung zwischen Sätzen und Gedanken', 'der Zusamenhang', 'Konnektoren verdeutlichen den logischen ___ zweier Aussagen.'],
  [14, 'N', 'die Verknüpfung', 'Pl. -en', 'Verbindung von Hauptsätzen und Nebensätzen', 'die Verknüpfunk', 'Eine abwechslungsreiche ___ macht Texte flüssig lesbar.'],
  [14, 'N', 'der Hauptsatz', 'Pl. -sätze', 'selbstständiger Satz mit dem finiten Verb an zweiter Stelle', 'der Haupsatz', 'Im ___ steht das konjugierte Verb an Position zwei.'],
  [14, 'N', 'der Nebensatz', 'Pl. -sätze', 'abhängiger Teilsatz mit dem finiten Verb am Ende', 'der Nebensaz', 'Ein ___ wird immer durch Kommas vom Hauptsatz getrennt.'],
  [14, 'N', 'das Satzgefüge', 'Pl. -', 'Verbindung aus mindestens einem Hauptsatz und einem Nebensatz', 'das Sazgefüge', 'In einem ___ steht das Verb des Nebensatzes ganz am Ende.'],
  [14, 'N', 'die Satzreihe', 'Pl. -n', 'Verbindung von zwei oder mehr Hauptsätzen', 'die Sazreihe', 'In einer ___ werden Hauptsätze oft durch „und, aber, denn“ verbunden.'],
  [14, 'N', 'die Bedingung', 'Pl. -en', 'Voraussetzung, unter der etwas geschieht (Konditionalsatz)', 'die Bedingunk', 'Konjunktionen wie „wenn“ und „falls“ nennen eine ___.'],
  [14, 'N', 'die Begründung', 'Pl. -en', 'Angabe eines Grundes (Kausalsatz mit weil / da)', 'die Begrüntung', 'Eine ___ antwortet auf die Frage „Warum?“.'],
  [14, 'N', 'der Gegengrund', 'Pl. -gründe', 'Einschränkung oder Hindernis (Konzessivsatz mit obwohl)', 'der Gejengrund', 'Mit „obwohl“ leitet man einen ___ ein.'],
  [14, 'N', 'die Absicht', 'Pl. -en', 'Ziel oder Zweck einer Handlung (Finalsatz mit damit)', 'die Absichd', 'Finalsätze drücken immer eine klare ___ aus.'],
  [14, 'N', 'die Folge', 'Pl. -n', 'Wirkung eines Geschehens (Konsekutivsatz mit sodass)', 'die Follge', 'Ein Konsekutivsatz beschreibt die ___ einer Handlung.'],
  [14, 'N', 'die Einschränkung', 'Pl. -en', 'Begrenzung einer Aussage (z. B. allerdings, jedoch)', 'die Einschränkunk', 'Das Adverb „allerdings“ leitet oft eine ___ ein.'],
  [14, 'N', 'die Aufzählung', 'Pl. -en', 'Reihung gleichartiger Elemente', 'die Aufzälung', 'Bei einer ___ steht zwischen den Elementen ein Komma statt „und“.'],
  [14, 'N', 'der Bezug', 'Pl. -züge', 'inhaltliche Verbindung zu einem vorher genannten Wort', 'der Bezuk', 'Das Relativpronomen richtet sich nach seinem ___wort im Hauptsatz.'],
  [14, 'N', 'die Stellung', 'Pl. -en', 'Position eines Wortes oder Verbs im Satz', 'die Stelung', 'Die Verb___ unterscheidet Haupt- und Nebensatz eindeutig.'],
  [14, 'N', 'die Betonung', 'Pl. -en', 'Hervorhebung durch Satzstellung im Vorfeld', 'die Betonunk', 'Was besonders wichtig ist, rückt man an den Satzanfang zur ___.'],
  [14, 'N', 'der Übergang', 'Pl. -gänge', 'Verbindung zwischen zwei Absätzen oder Gedanken', 'der Übergank', 'Ein geschickter ___ verbindet Einleitung und Hauptteil.'],
  [14, 'N', 'die Gliederung', 'Pl. -en', 'übersichtliche Einteilung eines Textes in Sinnabschnitte', 'die Gliterung', 'Eine klare ___ hilft dem Leser, dem Gedankengang zu folgen.'],
  [14, 'N', 'der Abschnitt', 'Pl. -e', 'zusammengehörender Teil eines Textes', 'der Abschnit', 'Jedes neue Argument erhält im Hauptteil einen eigenen ___.'],
  [14, 'N', 'die Aussage', 'Pl. -n', 'inhaltlicher Kern eines Satzes', 'die Ausage', 'Durch Konnektoren wird ___ eines Satzpaares viel präziser.'],
  [14, 'N', 'der Fall', 'Pl. Fälle', 'grammatischer Kasus (Nominativ, Genitiv, Dativ, Akkusativ)', 'der Fal', 'Jede Präposition verlangt einen bestimmten ___.'],
  [14, 'N', 'die Wechselpräposition', 'Pl. -en', 'Präposition, die je nach Frage (Wo? / Wohin?) Dativ oder Akkusativ verlangt', 'die Wekselpräposition', '„In, an, auf, unter, über“ gehören zu den ___.'],
  [14, 'N', 'der Vergleich', 'Pl. -e', 'Gegenüberstellung mit „als“ (Ungleichheit) oder „wie“ (Gleichheit)', 'der Vergleih', 'Nach dem Komparativ steht beim ___ immer „als“.'],
  [14, 'N', 'die Verneinung', 'Pl. -en', 'Negation mit „nicht“ oder „kein“', 'die Vernainung', 'Nach einer ___ folgt häufig die berichtigende Konjunktion „sondern“.'],
  [14, 'N', 'der Hinweis', 'Pl. -e', 'Signalwort, das auf eine bestimmte Struktur aufmerksam macht', 'der Hinweiß', 'Einleitungswörter wie „dass“ sind sichere ___ auf einen Nebensatz.'],
  [14, 'N', 'die Logik', 'nur Sg.', 'folgerichtiges Denken und Verknüpfen', 'die Lohgik', 'Die ___ eines Textes hängt von passenden Bindewörtern ab.'],
  [14, 'N', 'die Klarheit', 'nur Sg.', 'Eindeutigkeit ohne Missverständnisse', 'die Klarhait', 'Präzise Präpositionen geben der Beschreibung mehr ___.'],
  [14, 'N', 'der Kern', 'Pl. -e', 'wesentlicher Mittelpunkt einer Aussage', 'der Kerrn', 'Der Hauptsatz enthält meist den inhaltlichen ___ der Mitteilung.'],
  [14, 'N', 'die Ergänzung', 'Pl. -en', 'hinzugefügte Information in einem Nebensatz', 'die Ergännzung', 'Ein Relativsatz liefert eine nähere ___ zu einem Nomen.'],
  [14, 'N', 'die Übersichtlichkeit', 'nur Sg.', 'leichte Lesbarkeit durch klare Struktur', 'die Übersichdlichkeit', 'Absätze und Konnektoren erhöhen ___ langer Texte.'],
  [14, 'N', 'der Stil', 'Pl. -e', 'Art und Weise des sprachlichen Ausdrucks', 'der Stiel', 'Abwechslungsreiche Satzanfänge verbessern den sprachlichen ___.'],
  [14, 'N', 'die Abwechslung', 'nur Sg.', 'Vielfalt statt ständiger Wiederholung', 'die Abwekslung', 'Nutze verschiedene Konnektoren für mehr ___ im Aufsatz.'],
  [14, 'N', 'der Fehler', 'Pl. -', 'Verstoß gegen eine grammatische Regel', 'der Feler', 'Ein typischer ___ ist die Verwechslung von „seid“ und „seit“.'],
  [14, 'N', 'die Probe', 'Pl. -n', 'grammatisches Testverfahren (Umstell-, Ersatz-, Weglassprobe)', 'die Prohbe', 'Mit der Ersatz___ prüfst du „das“ und „dass“ in zwei Sekunden.'],
  [14, 'N', 'das Signalwort', 'Pl. -wörter', 'Wort, das eine bestimmte Zeitform oder Schreibweise anzeigt', 'das Signahlwort', '„Gestern“ ist ein typisches ___ für das Präteritum oder Perfekt.'],
  [14, 'V', 'verbinden', 'verband, hat verbunden', 'zwei Sätze oder Satzteile miteinander verknüpfen', 'verbinten', 'Wir ___ beide Hauptsätze mit der Konjunktion „denn“.'],
  [14, 'V', 'einleiten', 'leitete ein, hat eingeleitet', 'einen Nebensatz mit einer Konjunktion oder einem Relativpronomen beginnen', 'ainleiten', 'Subjunktionen ___ einen Nebensatz ___ und schicken das Verb ans Ende.'],
  [14, 'V', 'begründen', 'begründete, hat begründet', 'eine Ursache nennen (weil / da)', 'begrünten', 'Er lernt regelmäßig, weil er seine Note verbessern möchte – so ___ man ein Ziel.'],
  [14, 'V', 'einschränken', 'schränkte ein, hat eingeschränkt', 'eine Aussage begrenzen (zwar ... aber / jedoch)', 'ainschränken', 'Mit „zwar ... aber“ kann man ein Argument fair ___.'],
  [14, 'V', 'folgern', 'folgerte, hat gefolgert', 'einen logischen Schluss ziehen (folglich / daher)', 'follgern', 'Aus den Fakten lässt sich ___, dass die Regel immer gilt.'],
  [14, 'V', 'vergleichen', 'verglich, hat verglichen', 'Unterschiede oder Gleichheit ausdrücken (als / wie)', 'vergleischen', 'Im Komparativ ___ man zwei Dinge mit „als“.'],
  [14, 'V', 'umstellen', 'stellte um, hat umgestellt', 'Satzglieder verschieben, um den Satzanfang zu variieren', 'umstelen', 'Du kannst den Nebensatz auch an den Anfang des Satzgefüges ___.'],
  [14, 'V', 'ersetzen', 'ersetzte, hat ersetzt', 'ein Wort probeweise gegen ein anderes austauschen', 'ersezen', 'Kann man „das“ durch „welches“ ___, schreibt man es mit einem s.'],
  [14, 'V', 'ergänzen', 'ergänzte, hat ergänzt', 'eine passende Konjunktion einfügen', 'ergännzen', '___ das passende Bindewort in die Lücke!'],
  [14, 'V', 'trennen', 'trennte, hat getrennt', 'Haupt- und Nebensatz durch ein Komma abgrenzen', 'trenen', 'Eingeschobene Relativsätze werden vorne und hinten durch Kommas ___.'],
  [14, 'V', 'beziehen', 'bezog, hat bezogen', 'auf ein bestimmtes Nomen verweisen', 'bezien', 'Das Relativpronomen ___ sich auf das Nomen direkt davor.'],
  [14, 'V', 'widersprechen', 'widersprach, hat widersprochen', 'einen Gegensatz formulieren (hingegen / allerdings)', 'wiedersprechen', 'Beide Aussagen ___ einander auf den ersten Blick.'],
  [14, 'V', 'hinzufügen', 'fügte hinzu, hat hinzugefügt', 'einen weiteren Gedanken anfügen (außerdem / darüber hinaus)', 'hinzufüjen', 'Mit „außerdem“ lässt sich ein zweites Argument elegant ___.'],
  [14, 'V', 'zusammenfassen', 'fasste zusammen, hat zusammengefasst', 'das Ergebnis abschließend bündeln (insgesamt / folglich)', 'zusamenfassen', 'Am Schluss ___ wir alle Ergebnisse kurz ___.'],
  [14, 'V', 'ausdrücken', 'drückte aus, hat ausgedrückt', 'eine logische Beziehung sprachlich darstellen', 'ausdrüken', '„Damit“ ___ immer ein Ziel oder eine Absicht ___.'],
  [14, 'V', 'verdeutlichen', 'verdeutlichte, hat verdeutlicht', 'einen Zusammenhang klar erkennbar machen', 'verdeutlihchen', 'Ein Beispiel ___ die abstrakte Regel sofort.'],
  [14, 'V', 'gliedern', 'gliederte, hat gegliedert', 'einen Text sinnvoll strukturieren', 'glidern', 'Konnektoren wie „zunächst, dann, schließlich“ ___ einen Ablauf.'],
  [14, 'V', 'unterordnen', 'ordnete unter, hat untergeordnet', 'einen Nebensatz von einem Hauptsatz abhängig machen', 'unterordnenn', 'Konjunktionen wie „weil“ und „obwohl“ ___ den Teilsatz ___.'],
  [14, 'V', 'nebenordnen', 'ordnete neben, hat nebengeordnet', 'zwei gleichrangige Hauptsätze verbinden (und, oder, aber, denn)', 'nebenordnenn', 'Nach „denn“ bleibt die Wortstellung im Hauptsatz unverändert, weil es ___.'],
  [14, 'V', 'vermeiden', 'vermied, hat vermieden', 'einen Grammatikfehler umgehen', 'vermeiten', 'So ___ du den häufigen Fehler, nach „weil“ Hauptsatzstellung zu nutzen.'],
  [14, 'V', 'prüfen', 'prüfte, hat geprüft', 'die richtige Konjunktion kontrollieren', 'prüffen', '___ immer, ob ein Grund oder eine Folge vorliegt!'],
  [14, 'V', 'erkennen', 'erkannte, hat erkannt', 'die Funktion eines Bindeworts bestimmen', 'erkenen', 'Am Verb am Satzende ___ man sofort den Nebensatz.'],
  [14, 'V', 'anwenden', 'wandte an, hat angewandt', 'Konnektoren sicher im eigenen Aufsatz gebrauchen', 'anwänden', 'Versuche, in deiner Erörterung mindestens fünf verschiedene Konnektoren ___.'],
  [14, 'V', 'variieren', 'variierte, hat variiert', 'abwechslungsreich gestalten', 'variiren', '___ deine Satzanfänge, statt jeden Satz mit „Dann“ zu beginnen!'],
  [14, 'V', 'bestimmen', 'bestimmte, hat bestimmt', 'den geforderten Kasus einer Präposition festlegen', 'bestimen', '„Trotz“ und „wegen“ ___ standardsprachlich den Genitiv.'],
  [14, 'V', 'klären', 'klärte, hat geklärt', 'die Bedeutung einer Konjunktion eindeutig festlegen', 'klähren', 'Ein Blick auf die Fragewörter ___ den Unterschied zwischen final und kausal.'],
  [14, 'V', 'betonen', 'betonte, hat betont', 'einen Teil einer Aussage hervorheben (insbesondere / vor allem)', 'betohnen', 'Mit „insbesondere“ ___ man das wichtigste Beispiel.'],
  [14, 'V', 'abschließen', 'schloss ab, hat abgeschlossen', 'einen Gedankengang beenden (abschließend / schließlich)', 'abschlißen', 'Mit „zusammenfassend“ lässt sich der Schlussabsatz gut ___.'],
  [14, 'V', 'aufbauen', 'baute auf, hat aufgebaut', 'einen logischen Gedankengang errichten', 'aufbauhen', 'So ___ du deine Argumentation schlüssig ___.'],
  [14, 'V', 'überleiten', 'leitete über, hat übergeleitet', 'von einem Thema zum nächsten führen', 'überlaiten', 'Dieser Satz ___ geschickt zum Gegenargument ___.'],
  [14, 'A', 'kausal', 'nicht steigerbar', 'einen Grund oder eine Ursache angebend (weil, da, denn)', 'kausahl', 'Ein ___ Nebensatz antwortet auf die Frage „Warum?“.'],
  [14, 'A', 'konditional', 'nicht steigerbar', 'eine Bedingung angebend (wenn, falls, sofern)', 'kondizionahl', 'Mit „falls“ leitet man einen ___ Nebensatz ein.'],
  [14, 'A', 'konzessiv', 'nicht steigerbar', 'einen Gegengrund oder eine Einräumung angebend (obwohl, obgleich)', 'konzesiw', 'Ein ___ Satz zeigt, dass etwas trotz eines Hindernisses geschieht.'],
  [14, 'A', 'final', 'nicht steigerbar', 'eine Absicht oder ein Ziel angebend (damit, um ... zu)', 'finahl', 'Die Frage „Wozu?“ führt immer zu einem ___ Nebensatz.'],
  [14, 'A', 'konsekutiv', 'nicht steigerbar', 'eine Folge oder Wirkung angebend (sodass)', 'konsekutiw', 'Ein ___ Nebensatz nennt die Wirkung eines Geschehens.'],
  [14, 'A', 'temporal', 'nicht steigerbar', 'ein zeitliches Verhältnis angebend (als, wenn, während, nachdem)', 'temporahl', 'Zeitliche Zusammenhänge drückt man durch ___ Konjunktionen aus.'],
  [14, 'A', 'modal', 'nicht steigerbar', 'die Art und Weise angebend (indem, dadurch dass)', 'modahl', 'Mit „indem“ bildet man einen ___ Nebensatz.'],
  [14, 'A', 'adversativ', 'nicht steigerbar', 'einen Gegensatz ausdrückend (während, hingegen, sondern)', 'adwersatiw', 'Gegensätze lassen sich mit ___ Konnektoren scharf herausarbeiten.'],
  [14, 'A', 'logisch', 'logischer, am logischsten', 'folgerichtig verknüpft', 'logish', 'Nur wenn die Konjunktion zum Inhalt passt, bleibt der Satz ___.'],
  [14, 'A', 'abwechslungsreich', 'abwechslungsreicher, am abwechslungsreichsten', 'vielfältig in der Wortwahl', 'abwekslungsreich', 'Ein ___ Satzbau macht jeden Aufsatz angenehmer zu lesen.'],
  [14, 'A', 'abhängig', 'nicht steigerbar', 'unselbstständig (Nebensatz vom Hauptsatz)', 'abhänig', 'Ein Nebensatz ist grammatisch immer vom Hauptsatz ___.'],
  [14, 'A', 'selbstständig', 'nicht steigerbar', 'allein stehend (Hauptsatz)', 'selbstständich', 'Ein Hauptsatz kann als ___ Satz allein stehen.'],
  [14, 'A', 'gleichrangig', 'nicht steigerbar', 'auf derselben grammatischen Ebene (zwei Hauptsätze)', 'gleichranig', '„Und, oder, aber“ verbinden ___ Satzteile oder Hauptsätze.'],
  [14, 'A', 'schlüssig', 'schlüssiger, am schlüssigsten', 'in sich stimmig und überzeugend aufgebaut', 'schlüßig', 'Eine ___ Argumentation verzichtet auf widersprüchliche Sprünge.'],
  [14, 'A', 'verständlich', 'verständlicher, am verständlichsten', 'klar und leicht nachvollziehbar', 'verständlih', 'Kurze Konnektoren machen komplexe Gedanken sofort ___.'],
  [14, 'A', 'korrekt', 'korrekter, am korrektesten', 'regelgerecht und fehlerfrei', 'korekt', 'Vor „sondern“ steht im Deutschen immer ein ___ Komma.'],
  [14, 'A', 'flüssig', 'flüssiger, am flüssigsten', 'ohne harte Brüche miteinander verbunden', 'flüßig', 'Gute Übergänge sorgen für einen ___ Lesefluss.'],
  [14, 'A', 'eindeutig', 'eindeutiger, am eindeutigsten', 'klar bestimmt', 'eindeutich', '„Seit“ mit t ist ___ eine zeitliche Präposition oder Konjunktion.'],
  [14, 'A', 'richtig', 'richtiger, am richtigsten', 'zutreffend und fehlerfrei', 'richdig', 'Wähle die ___ Konjunktion für den Sinnzusammenhang!'],
  [14, 'A', 'vollständig', 'vollständiger, am vollständigsten', 'komplett mit Haupt- und Nebensatz', 'volständig', 'Ein ___ Satzgefüge braucht mindestens zwei konjugierte Verben.'],
  [14, 'D', 'deshalb', 'Konjunktionaladverb', 'aus diesem Grund (Verb folgt direkt danach!)', 'deßhalb', 'Es regnet stark, ___ nehmen wir heute den Bus zur Schule.'],
  [14, 'D', 'trotzdem', 'Konjunktionaladverb', 'ungeachtet dessen (Verb folgt direkt danach!)', 'trozdem', 'Die Aufgabe war schwer, ___ hat er sie ohne Hilfe gelöst.'],
  [14, 'D', 'deswegen', 'Konjunktionaladverb', 'aus diesem Grund', 'deßwegen', 'Morgen schreiben wir einen Test, ___ wiederhole ich heute alle Regeln.'],
  [14, 'D', 'folglich', 'Konjunktionaladverb', 'als logische Konsequenz daraus', 'folglih', 'Alle Winkel im Dreieck ergeben 180 Grad, ___ misst der dritte Winkel 60 Grad.'],
  [14, 'D', 'allerdings', 'Konjunktionaladverb', 'jedoch, einschränkend betrachtet', 'alerdings', 'Das Buch ist dick, ___ liest es sich durch die kurzen Kapitel sehr schnell.'],
  [14, 'D', 'außerdem', 'Konjunktionaladverb', 'zusätzlich, darüber hinaus', 'außerdäm', 'Sport hält fit, ___ lernt man im Team fair miteinander umzugehen.'],
  [14, 'D', 'hingegen', 'Konjunktionaladverb', 'im Gegensatz dazu', 'hingegenn', 'Er liest am liebsten Krimis, seine Schwester ___ bevorzugt Sachbücher.'],
  [14, 'D', 'stattdessen', 'Konjunktionaladverb', 'anstelle dessen', 'statdessen', 'Wir fuhren nicht mit dem Auto, ___ nahmen wir den Regionalzug.'],
  [14, 'D', 'schließlich', 'Konjunktionaladverb', 'zuletzt, am Ende einer Aufzählung', 'schlißlich', 'Zuerst planten wir, dann schrieben wir und ___ korrigierten wir alles.'],
  [14, 'D', 'zwar', 'Partikel / Konjunktionaladverb', 'einräumend in Verbindung mit „aber / jedoch“', 'zwahr', 'Die Strecke ist ___ lang, aber sie führt wunderschön am Fluss entlang.'],
  [14, 'P', 'weil', 'kausale Konjunktion', 'aus dem Grund, dass (Nebensatz: Verb am Ende)', 'wail', 'Ich übe jeden Tag zehn Minuten, ___ ich im Aufsatz sicherer werden möchte.'],
  [14, 'P', 'da', 'kausale Konjunktion', 'weil (oft am Satzanfang für bekannte Gründe)', 'dah', '___ der Zug Verspätung hatte, kamen wir fünf Minuten später an.'],
  [14, 'P', 'obwohl', 'konzessive Konjunktion', 'ungeachtet der Tatsache, dass (Gegengrund)', 'obwol', '___ es kühl war, machten wir eine lange Radtour am See.'],
  [14, 'P', 'damit', 'finale Konjunktion', 'mit dem Ziel, dass (Absicht)', 'damitt', 'Wir markieren alle Verben, ___ wir keinen Nebensatz übersehen.'],
  [14, 'P', 'sodass', 'konsekutive Konjunktion', 'mit der Wirkung, dass (Folge)', 'sodaß', 'Sie erklärte die Regel sehr anschaulich, ___ jeder sie sofort verstand.']
];

// ==================== GESAMTWORTSCHATZ (1.500 WÖRTER) & UI ====================
const VOCAB_ITEMS = (() => {
  const part1 = typeof RAW_VOCAB_DATA_PART1 !== 'undefined' ? RAW_VOCAB_DATA_PART1 : [];
  const allRaw = part1.concat(RAW_VOCAB_DATA_PART2);
  return allRaw.map((row, idx) => {
    const [catIdx, posCode, term, forms, clue, wrong, sentence] = row;
    const catObj = VOCAB_CATEGORIES[catIdx] || { id: 'allgemein', name: 'Allgemein' };
    const posObj = POS_MAP[posCode] || { label: 'Wort' };
    const cleanTerm = term.replace(/^(der|die|das)\s+/i, '').trim();
    const filledSentence = sentence.replace('___', cleanTerm);
    return {
      id: 'voc-' + String(idx + 1).padStart(4, '0'),
      catIdx,
      cat: catObj.id,
      catName: catObj.name,
      pos: posCode,
      posLabel: posObj.label,
      term,
      cleanTerm,
      forms,
      clue,
      wrong,
      sentence,
      sentenceWords: filledSentence.split(/\s+/),
      rule: `${posObj.label} (${forms}) · ${catObj.name}`
    };
  });
})();

const vocabUIState = {
  selectedCat: 'all',
  selectedPos: 'all',
  selectedStatus: 'all',
  searchQuery: '',
  visibleCount: 40
};

function getVocabDeckForGame(catId = 'all', limit = 30) {
  let pool = catId === 'all' ? VOCAB_ITEMS : VOCAB_ITEMS.filter(v => v.cat === catId);
  if (!pool.length) pool = VOCAB_ITEMS;
  const mastered = (typeof state !== 'undefined' && state.masteredVocab) ? state.masteredVocab : {};
  const unmastered = pool.filter(v => !mastered[v.id]);
  const source = unmastered.length >= 8 ? unmastered : pool;
  return [...source].sort(() => Math.random() - 0.5).slice(0, limit);
}

function toggleVocabMastered(vocabId) {
  if (typeof state === 'undefined') return;
  if (!state.masteredVocab) state.masteredVocab = {};
  if (state.masteredVocab[vocabId]) {
    delete state.masteredVocab[vocabId];
  } else {
    state.masteredVocab[vocabId] = true;
    if (typeof addXP === 'function') addXP(5);
  }
  if (typeof saveState === 'function') saveState();
  renderWortschatzView();
}

function speakGermanWord(text) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'de-DE';
  utter.rate = 0.95;
  window.speechSynthesis.speak(utter);
}

function startVocabTraining(catId = 'all', gameId = 'sprint-def') {
  const deck = getVocabDeckForGame(catId, 35);
  if (typeof startTrainingGame === 'function') {
    startTrainingGame(gameId, deck, catId === 'all' ? 'Wortschatz-Mix (1.500 Wörter)' : (VOCAB_CATEGORIES.find(c => c.id === catId)?.name || 'Wortschatz'));
  }
}

function renderWortschatzView() {
  const host = document.getElementById('wortschatz-content') || document.getElementById('view-wortschatz');
  if (!host) return;

  const masteredMap = (typeof state !== 'undefined' && state.masteredVocab) ? state.masteredVocab : {};
  const totalCount = VOCAB_ITEMS.length;
  const masteredCount = Object.keys(masteredMap).length;
  const pct = totalCount ? Math.round((masteredCount / totalCount) * 100) : 0;

  const q = vocabUIState.searchQuery.trim().toLowerCase();
  const filtered = VOCAB_ITEMS.filter(item => {
    if (vocabUIState.selectedCat !== 'all' && item.cat !== vocabUIState.selectedCat) return false;
    if (vocabUIState.selectedPos !== 'all' && item.pos !== vocabUIState.selectedPos) return false;
    if (vocabUIState.selectedStatus === 'learned' && !masteredMap[item.id]) return false;
    if (vocabUIState.selectedStatus === 'open' && masteredMap[item.id]) return false;
    if (q) {
      return item.term.toLowerCase().includes(q) ||
             item.clue.toLowerCase().includes(q) ||
             item.sentence.toLowerCase().includes(q);
    }
    return true;
  });

  const shownItems = filtered.slice(0, vocabUIState.visibleCount);

  const catCardsHtml = VOCAB_CATEGORIES.map(cat => {
    const catItems = VOCAB_ITEMS.filter(v => v.cat === cat.id);
    const catDone = catItems.filter(v => masteredMap[v.id]).length;
    const catPct = catItems.length ? Math.round((catDone / catItems.length) * 100) : 0;
    const isActive = vocabUIState.selectedCat === cat.id;
    return `
      <div class="card" style="padding:14px; border:2px solid ${isActive ? 'var(--duo-blue)' : 'var(--border)'}; background:${isActive ? 'var(--duo-blue-bg)' : 'var(--card)'}; cursor:pointer; transition:transform .12s;"
           onclick="vocabUIState.selectedCat='${isActive ? 'all' : cat.id}'; vocabUIState.visibleCount=40; renderWortschatzView();">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:6px;">
          <span style="font-size:1.35rem;">${cat.icon}</span>
          <span style="font-size:0.78rem; font-weight:800; color:var(--duo-blue);">${catDone}/${catItems.length}</span>
        </div>
        <div style="font-weight:800; font-size:0.93rem; line-height:1.25; margin-bottom:4px;">${cat.name}</div>
        <div style="font-size:0.78rem; color:var(--muted); margin-bottom:8px; line-height:1.3;">${cat.desc}</div>
        <div style="height:6px; background:var(--border); border-radius:99px; overflow:hidden; margin-bottom:8px;">
          <div style="width:${catPct}%; height:100%; background:var(--duo-green);"></div>
        </div>
        <div style="display:flex; gap:6px;">
          <button class="btn-secondary" style="padding:5px 9px; font-size:0.76rem; flex:1;"
                  onclick="event.stopPropagation(); startVocabTraining('${cat.id}', 'karteikarten');">🗂️ Karten</button>
          <button class="btn-primary" style="padding:5px 9px; font-size:0.76rem; flex:1;"
                  onclick="event.stopPropagation(); startVocabTraining('${cat.id}', 'sprint-def');">⚡ Quiz</button>
        </div>
      </div>
    `;
  }).join('');

  const posButtonsHtml = [
    { id: 'all', label: 'Alle Wortarten' },
    { id: 'N', label: 'Nomen' },
    { id: 'V', label: 'Verben' },
    { id: 'A', label: 'Adjektive' },
    { id: 'D', label: 'Adverbien' },
    { id: 'P', label: 'Präp. / Konj.' }
  ].map(p => `
    <button class="${vocabUIState.selectedPos === p.id ? 'btn-primary' : 'btn-secondary'}"
            style="padding:6px 12px; font-size:0.82rem;"
            onclick="vocabUIState.selectedPos='${p.id}'; vocabUIState.visibleCount=40; renderWortschatzView();">${p.label}</button>
  `).join('');

  const rowsHtml = shownItems.map(item => {
    const posStyle = POS_MAP[item.pos] || { label: item.posLabel, bg: 'var(--duo-blue-bg)', color: 'var(--duo-blue)' };
    const isDone = !!masteredMap[item.id];
    return `
      <div class="card" style="padding:14px 16px; margin-bottom:10px; border-left:5px solid ${isDone ? 'var(--duo-green)' : posStyle.color};">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:8px;">
          <div>
            <span style="display:inline-block; padding:2px 8px; border-radius:99px; font-size:0.74rem; font-weight:800; background:${posStyle.bg}; color:${posStyle.color}; margin-right:6px;">
              ${posStyle.label}
            </span>
            <span style="font-size:0.78rem; color:var(--muted);">${item.forms}</span>
            <div style="font-size:1.12rem; font-weight:900; margin-top:4px;">${item.term}</div>
          </div>
          <div style="display:flex; gap:6px; align-items:center;">
            <button class="btn-secondary" style="padding:6px 10px; font-size:0.8rem;" title="Anhören"
                    onclick="speakGermanWord('${item.term.replace(/'/g, "\\'")}')">🔊</button>
            <button class="${isDone ? 'btn-primary' : 'btn-secondary'}" style="padding:6px 12px; font-size:0.8rem;"
                    onclick="toggleVocabMastered('${item.id}')">${isDone ? '✓ Gelernt' : 'Als gelernt markieren'}</button>
          </div>
        </div>
        <div style="margin-top:8px; font-size:0.94rem; color:var(--text);"><strong>Bedeutung:</strong> ${item.clue}</div>
        <div style="margin-top:4px; font-size:0.9rem; color:var(--muted); font-style:italic;">„${item.sentence.replace('___', `<strong>${item.cleanTerm}</strong>`)}“</div>
      </div>
    `;
  }).join('');

  host.innerHTML = `
    <div class="card" style="padding:18px; margin-bottom:16px; background:linear-gradient(135deg, var(--duo-blue-bg), var(--card));">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
        <div>
          <h2 style="margin:0 0 4px 0; font-size:1.35rem;">📖 Gymnasium-Wortschatz (1.500 Wörter)</h2>
          <div style="font-size:0.9rem; color:var(--muted);">15 Themenwelten · Nomen, Verben, Adjektive, Adverbien & Konnektoren für Klasse 7</div>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button class="btn-primary" onclick="startVocabTraining('${vocabUIState.selectedCat}', 'sprint-def')">⚡ Kategorie-Sprint starten</button>
          <button class="btn-secondary" onclick="startVocabTraining('${vocabUIState.selectedCat}', 'luecken-fuchs')">🦊 Lücken-Fuchs</button>
        </div>
      </div>
      <div style="margin-top:14px;">
        <div style="display:flex; justify-content:space-between; font-size:0.84rem; font-weight:800; margin-bottom:5px;">
          <span>Gesamtfortschritt: ${masteredCount} von ${totalCount} Wörtern gelernt</span>
          <span>${pct}%</span>
        </div>
        <div style="height:10px; background:var(--border); border-radius:99px; overflow:hidden;">
          <div style="width:${pct}%; height:100%; background:var(--duo-green); transition:width .3s;"></div>
        </div>
      </div>
    </div>

    <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(220px, 1fr)); gap:12px; margin-bottom:18px;">
      ${catCardsHtml}
    </div>

    <div class="card" style="padding:14px; margin-bottom:14px;">
      <div style="display:flex; gap:10px; flex-wrap:wrap; margin-bottom:10px;">
        <input type="text" value="${vocabUIState.searchQuery.replace(/"/g, '&quot;')}"
               placeholder="🔎 Wort, Bedeutung oder Beispielsatz suchen..."
               style="flex:1; min-width:220px; padding:10px 14px; border-radius:12px; border:2px solid var(--border); background:var(--bg); color:var(--text); font-size:0.95rem;"
               oninput="vocabUIState.searchQuery=this.value; vocabUIState.visibleCount=40; renderWortschatzView();" />
        <select style="padding:10px 12px; border-radius:12px; border:2px solid var(--border); background:var(--bg); color:var(--text); font-weight:700;"
                onchange="vocabUIState.selectedStatus=this.value; vocabUIState.visibleCount=40; renderWortschatzView();">
          <option value="all" ${vocabUIState.selectedStatus === 'all' ? 'selected' : ''}>Alle Wörter (${filtered.length})</option>
          <option value="open" ${vocabUIState.selectedStatus === 'open' ? 'selected' : ''}>Noch offen</option>
          <option value="learned" ${vocabUIState.selectedStatus === 'learned' ? 'selected' : ''}>Bereits gelernt</option>
        </select>
        ${vocabUIState.selectedCat !== 'all' ? `<button class="btn-secondary" onclick="vocabUIState.selectedCat='all'; renderWortschatzView();">✕ Filter zurücksetzen</button>` : ''}
      </div>
      <div style="display:flex; gap:6px; flex-wrap:wrap;">${posButtonsHtml}</div>
    </div>

    <div>
      ${rowsHtml || '<div class="card" style="padding:20px; text-align:center; color:var(--muted);">Keine Wörter für diesen Filter gefunden.</div>'}
    </div>

    ${filtered.length > vocabUIState.visibleCount ? `
      <div style="text-align:center; margin:16px 0;">
        <button class="btn-secondary" onclick="vocabUIState.visibleCount += 50; renderWortschatzView();">
          Weitere 50 Wörter anzeigen (${filtered.length - vocabUIState.visibleCount} verbleibend)
        </button>
      </div>
    ` : ''}
  `;
}

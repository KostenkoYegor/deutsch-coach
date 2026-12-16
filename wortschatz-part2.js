// ============================================================================
// Daniel DeutschCoach · Wortschatz Teil 2 (199 bereinigte Wörter · Klasse 6)
// ============================================================================
var __DC_REG__ = (typeof window !== "undefined" ? window : globalThis).__DC_VOCAB__ =
  (typeof window !== "undefined" ? window : globalThis).__DC_VOCAB__ || {
    parts: {},
    catIds: [
      "schule", "sprache", "denken", "gefuehle", "gesellschaft",
      "wirtschaft", "natur", "technik", "gesundheit", "alltag",
      "reisen", "kultur", "zeit", "eigenschaften", "konnektoren"
    ],
    posNorm: { N: "N", V: "V", A: "ADJ", ADJ: "ADJ", D: "ADV", ADV: "ADV", P: "PRÄP", PRÄP: "PRÄP", KONJ: "KONJ", PHR: "V" },
    register(partNum, klasse, rows) {
      const isP1 = partNum === 1;
      this.parts[partNum] = rows.map((r, i) => {
        const catIdx = Number(r[0]) || 0;
        const cat = (typeof VOCAB_CATEGORIES !== "undefined" && VOCAB_CATEGORIES[catIdx]?.id) || this.catIds[catIdx] || "schule";
        const pos = this.posNorm[String(r[1] || "N").trim()] || "N";
        const word = String(r[2] || "").trim();
        return isP1
          ? {
              id: "vp1_" + (i + 1), cat, catIdx, pos, klasse, grade: klasse, level: klasse,
              word, term: word, forms: String(r[3] || ""),
              meaning: String(r[4] || ""), clue: String(r[4] || ""),
              wrong: String(r[5] || ""), sentence: String(r[6] || ""), example: String(r[6] || "")
            }
          : {
              id: "vp" + partNum + "_" + (i + 1), cat, catIdx, pos, klasse, grade: klasse, level: klasse,
              word, term: word, forms: "",
              meaning: String(r[3] || ""), clue: String(r[3] || ""),
              wrong: "", sentence: "", example: String(r[4] || "")
            };
      });
      const seen = new Set();
      const all = [];
      [1, 2, 3, 4].forEach((n) => {
        (this.parts[n] || []).forEach((item) => {
          const k = item.word.toLowerCase();
          if (!seen.has(k)) { seen.add(k); all.push(item); }
        });
      });
      if (typeof window !== "undefined") window.ALL_VOCAB = all;
      return this.parts[partNum];
    }
  };

const VOCAB_PART2 = __DC_REG__.register(2, 6, [
  [11, "N", "die Epoche", "ein bestimmter großer Zeitabschnitt in der Geschichte oder Kunst", "Das Mittelalter ist eine bedeutende Epoche der europäischen Geschichte."],
  [11, "N", "die Urkunde", "ein wichtiges offizielles Dokument aus der Vergangenheit", "In einer alten Urkunde wurde die Gründung der Stadt festgehalten."],
  [11, "N", "das Mittelalter", "die Zeit zwischen Antike und Neuzeit (ca. 500 bis 1500)", "Im Mittelalter lebten viele Menschen auf dem Land oder in Burgen."],
  [11, "N", "die Antike", "das Zeitalter der alten Griechen und Römer", "Viele Theaterstücke stammen bereits aus der Antike."],
  [11, "N", "die Neuzeit", "die Epoche nach dem Mittelalter ab etwa 1500", "Mit dem Buchdruck begann in Europa die frühe Neuzeit."],
  [4, "N", "die Herrschaft", "die politische Macht über ein Land oder Volk", "Während seiner Herrschaft wurden zahlreiche neue Straßen gebaut."],
  [4, "N", "der Herrscher", "ein König, Kaiser oder Fürst mit großer Macht", "Der Herrscher erließ strenge Gesetze für das gesamte Reich."],
  [4, "N", "das Reich", "ein großes Herrschaftsgebiet eines Kaisers oder Königs", "Das Römische Reich erstreckte sich über weite Teile Europas."],
  [11, "N", "der Adel", "der gesellschaftlich bevorrechtigte Stand im Mittelalter", "Burgen gehörten früher meist Familien aus dem Adel."],
  [11, "N", "die Zunft", "ein Zusammenschluss von Handwerkern desselben Berufs", "Bäcker und Schmiede organisierten sich früher in einer eigenen Zunft."],
  [11, "N", "das Denkmal", "ein Bauwerk oder eine Statue zur Erinnerung an Vergangenes", "Auf dem Marktplatz steht ein Denkmal für einen berühmten Dichter."],
  [11, "N", "die Überlieferung", "die Weitergabe von Wissen und Geschichten über Generationen", "Nach alter Überlieferung stand hier einst ein großes Kloster."],
  [11, "N", "der Zeitzeuge", "eine Person, die ein historisches Ereignis selbst erlebt hat", "Im Unterricht berichtete ein Zeitzeuge von seinen Erinnerungen."],
  [11, "N", "die Chronik", "eine zeitlich geordnete Aufzeichnung von Ereignissen", "Die Stadtchronik beschreibt alle wichtigen Ereignisse seit 1350."],
  [12, "N", "der Wandel", "eine tiefgreifende Veränderung über längere Zeit", "Die Industrialisierung führte zu einem schnellen sozialen Wandel."],
  [11, "N", "die Aufklärung", "eine geistige Bewegung des 18. Jahrhunderts für Vernunft", "In der Aufklärung forderten Denker Bildung und Freiheit für alle."],
  [4, "N", "die Revolution", "ein gewaltsamer oder grundlegender politischer Umsturz", "Die Französische Revolution veränderte die Ordnung in ganz Europa."],
  [4, "N", "das Bündnis", "ein Zusammenschluss zur gegenseitigen Unterstützung", "Mehrere Städte schlossen ein Bündnis zum Schutz ihrer Handelswege."],
  [10, "N", "die Grenze", "die Trennlinie zwischen zwei Ländern oder Gebieten", "Flüsse bildeten früher oft eine natürliche Grenze zwischen Reichen."],
  [10, "N", "die Siedlung", "ein kleiner Ort, an dem sich Menschen dauerhaft niederlassen", "Archäologen fanden Überreste einer keltischen Siedlung."],
  [11, "N", "die Ausgrabung", "das gezielte Freilegen alter Gegenstände aus dem Boden", "Bei der Ausgrabung kamen antike Münzen und Tongefäße ans Licht."],
  [11, "N", "das Erbe", "kulturelle oder materielle Werte aus der Vergangenheit", "Die Altstadt gehört heute zum UNESCO-Weltkulturerbe."],
  [11, "N", "der Brauch", "eine traditionelle Gewohnheit einer Gemeinschaft", "Das Osterfeuer ist in vielen Regionen ein alter Brauch."],
  [4, "N", "die Reform", "eine planmäßige Verbesserung bestehender Verhältnisse", "Durch die Bildungsreform erhielten mehr Kinder Zugang zu Schulen."],
  [4, "N", "der Aufstand", "eine offene Auflehnung gegen die Obrigkeit", "Wegen hoher Steuern kam es im Land zu einem Aufstand."],
  [11, "N", "die Eroberung", "die gewaltsame Einnahme eines fremden Gebiets", "Nach der Eroberung der Festung übernahm der König die Kontrolle."],
  [11, "N", "die Kolonie", "ein von einem fremden Staat beherrschtes auswärtiges Gebiet", "Viele europäische Staaten besaßen früher Kolonien in Übersee."],
  [12, "N", "der Ursprung", "der Anfang oder die Herkunft einer Sache", "Der Ursprung vieler deutscher Wörter liegt im Lateinischen."],
  [12, "N", "das Jahrhundert", "ein Zeitraum von einhundert Jahren", "Im 19. Jahrhundert entstand das moderne Eisenbahnnetz."],
  [11, "V", "überliefern", "Wissen oder Geschichten an spätere Generationen weitergeben", "Diese Sage wurde über viele Jahrhunderte mündlich überliefert."],
  [4, "V", "herrschen", "die oberste Macht ausüben oder vorherrschend sein", "Im Land herrschte nach dem Vertrag endlich wieder Frieden."],
  [0, "V", "entdecken", "etwas bisher Unbekanntes auffinden", "Im 15. Jahrhundert entdeckten Seefahrer neue Seewege nach Indien."],
  [11, "V", "erobern", "ein Gebiet oder eine Stadt militärisch einnehmen", "Alexander der Große eroberte in kurzer Zeit ein riesiges Reich."],
  [11, "V", "prägen", "einer Zeit oder Person einen deutlichen Stempel aufdrücken", "Goethe und Schiller prägten die deutsche Literatur nachhaltig."],
  [11, "V", "bewahren", "etwas Wertvolles erhalten und vor Verlust schützen", "Museen bewahren historische Kunstwerke für kommende Generationen."],
  [4, "V", "verdrängen", "jemanden oder etwas von seinem Platz vertreiben", "Das Auto verdrängte nach und nach die Pferdekutsche aus den Städten."],
  [11, "ADJ", "historisch", "die Geschichte betreffend oder geschichtlich bedeutsam", "Der Fall der Berliner Mauer war ein historisches Ereignis."],
  [11, "ADJ", "mittelalterlich", "aus dem Mittelalter stammend", "In der Altstadt stehen noch viele mittelalterliche Fachwerkhäuser."],
  [11, "ADJ", "antik", "aus der Zeit der Griechen und Römer stammend", "Im Museum bewunderten wir antike Vasen und Statuen."],
  [11, "ADJ", "zeitgenössisch", "aus derselben Zeit stammend oder gegenwärtig", "Wir verglichen historische Gemälde mit zeitgenössischer Kunst."],
  [12, "ADJ", "ehemalig", "früher einmal bestehend, heute aber nicht mehr", "Das Gebäude war eine ehemalige Fabrik und ist heute ein Kulturzentrum."],
  [12, "ADJ", "ursprünglich", "am Anfang vorhanden oder unverfälscht", "Die Burg wurde im ursprünglichen Stil wieder aufgebaut."],
  [13, "ADJ", "bedeutend", "sehr wichtig und einflussreich", "Nürnberg war im Mittelalter eine bedeutende Handelsstadt."],
  [11, "ADJ", "kulturell", "die Kultur und Bildung einer Gesellschaft betreffend", "Das Theater bietet ein vielfältiges kulturelles Programm."],
  [11, "ADJ", "traditionell", "überlieferten Bräuchen entsprechend", "Beim Umzug trugen viele Teilnehmer traditionelle Trachten."],
  [12, "ADV", "damals", "zu jener vergangenen Zeit", "Damals gab es weder elektrisches Licht noch fließendes Wasser."],
  [12, "ADV", "einst", "vor langer Zeit in der Vergangenheit", "Wo heute ein Park liegt, stand einst eine gewaltige Stadtmauer."],
  [12, "ADV", "heutzutage", "in der heutigen Zeit, in der Gegenwart", "Heutzutage lassen sich Informationen in Sekunden weltweit abrufen."],
  [4, "V", "in Kraft treten", "ab einem bestimmten Zeitpunkt gültig werden", "Das neue Gesetz trat am ersten Januar in Kraft."],
  [8, "N", "die Ausdauer", "die Fähigkeit, körperliche Anstrengung lange durchzuhalten", "Für einen Langstreckenlauf braucht man viel Ausdauer."],
  [8, "N", "das Gleichgewicht", "der stabile Zustand, ohne zu schwanken oder zu fallen", "Beim Turnen auf dem Schwebebalken ist ein gutes Gleichgewicht nötig."],
  [8, "N", "die Beweglichkeit", "die Fähigkeit, Gelenke und Muskeln geschmeidig zu bewegen", "Regelmäßiges Dehnen verbessert die Beweglichkeit des Körpers."],
  [8, "N", "die Koordination", "das genaue Zusammenspiel von Nerven und Muskeln", "Ballspiele schulen die Hand-Auge-Koordination."],
  [8, "N", "der Wettkampf", "ein sportlicher Vergleich nach festen Regeln", "Am Wochenende findet der nächste Wettkampf im Schwimmen statt."],
  [8, "N", "die Mannschaft", "ein Team, das gemeinsam eine Sportart betreibt", "Unsere Mannschaft hat das Turnier ohne Niederlage gewonnen."],
  [8, "N", "der Schiedsrichter", "die unparteiische Person, die im Spiel auf die Regeln achtet", "Der Schiedsrichter unterbrach das Spiel nach einem Foul."],
  [8, "N", "die Fairness", "ein gerechtes, ehrliches und respektvolles Verhalten im Sport", "Fairness ist im Schulsport wichtiger als der bloße Sieg."],
  [8, "N", "die Verletzung", "eine Schädigung des Körpers durch einen Unfall oder Überlastung", "Wegen einer Verletzung am Knöchel musste er zwei Wochen pausieren."],
  [8, "N", "die Erholung", "die Ruhephase zur Regeneration nach Anstrengung", "Nach intensivem Training braucht der Körper ausreichend Erholung."],
  [8, "N", "die Ernährung", "die Aufnahme von Nahrung und Nährstoffen", "Eine ausgewogene Ernährung liefert Energie für Schule und Sport."],
  [8, "N", "der Nährstoff", "ein lebenswichtiger Bestandteil der Nahrung (z. B. Eiweiß, Vitamin)", "Obst und Gemüse enthalten viele wichtige Nährstoffe."],
  [8, "N", "der Stoffwechsel", "alle chemischen Vorgänge zur Energiegewinnung im Körper", "Bewegung an der frischen Luft regt den Stoffwechsel an."],
  [8, "N", "der Kreislauf", "der ständige Fluss des Blutes durch Herz und Gefäße", "Ausdauersport stärkt das Herz und den gesamten Kreislauf."],
  [8, "N", "die Atmung", "das Ein- und Ausatmen von Luft zur Sauerstoffaufnahme", "Bei Anstrengung wird die Atmung schneller und tiefer."],
  [8, "N", "der Muskel", "ein Gewebe im Körper, das Bewegung ermöglicht", "Vor dem Sprint sollten alle wichtigen Muskeln aufgewärmt werden."],
  [8, "N", "das Gelenk", "die bewegliche Verbindung zwischen zwei Knochen", "Das Knie ist das größte Gelenk im menschlichen Körper."],
  [8, "N", "die Haltung", "die Art, wie man seinen Körper hält oder trägt", "Langes Sitzen am Schreibtisch kann zu einer schlechten Haltung führen."],
  [2, "N", "die Konzentration", "die volle geistige Aufmerksamkeit auf eine Aufgabe", "Beim Bogenschießen entscheidet die Konzentration über den Treffer."],
  [8, "N", "die Belastung", "eine starke Beanspruchung von Körper oder Geist", "Zu hohe Belastung ohne Pausen schadet den Sehnen."],
  [8, "N", "die Vorbeugung", "Maßnahmen, um Krankheiten oder Unfälle zu verhindern", "Ein Helm dient beim Radfahren der Vorbeugung schwerer Kopfverletzungen."],
  [8, "N", "das Immunsystem", "das körpereigene Abwehrsystem gegen Krankheitserreger", "Genug Schlaf und Bewegung stärken das Immunsystem."],
  [3, "N", "die Disziplin", "Selbstbeherrschung und regelmäßiges Einhalten von Zielen", "Regelmäßiges Üben erfordert viel Disziplin und Geduld."],
  [3, "N", "der Teamgeist", "der starke Zusammenhalt innerhalb einer Gruppe", "Ohne guten Teamgeist kann keine Fußballmannschaft erfolgreich sein."],
  [8, "V", "trainieren", "planmäßig üben, um die eigene Leistung zu steigern", "Sie trainiert dreimal pro Woche im Leichtathletikverein."],
  [8, "V", "aufwärmen", "den Körper vor dem Sport langsam auf Belastung vorbereiten", "Wir wärmen uns zehn Minuten mit lockerem Laufen auf."],
  [8, "V", "dehnen", "Muskeln und Sehnen vorsichtig strecken", "Nach dem Laufen dehnt er seine Beinmuskulatur."],
  [8, "V", "stärken", "kräftiger und widerstandsfähiger machen", "Schwimmen stärkt besonders die Rückenmuskulatur."],
  [8, "V", "überlasten", "zu stark beanspruchen, sodass Schäden entstehen können", "Man sollte seine Gelenke beim Krafttraining nicht überlasten."],
  [8, "V", "ausgleichen", "ein Ungleichgewicht wieder ins Lot bringen", "Sport am Nachmittag gleicht das lange Sitzen in der Schule aus."],
  [8, "V", "reagieren", "schnell auf einen Reiz oder eine Situation antworten", "Der Torwart reagierte blitzschnell und hielt den Schuss."],
  [8, "V", "anfeuern", "jemanden durch Rufe und Klatschen motivieren", "Die ganze Klasse feuerte ihre Staffel beim Finale lautstark an."],
  [8, "V", "unterliegen", "in einem Wettkampf gegen jemanden verlieren", "Trotz starker Leistung unterlag unser Team knapp mit 1:2."],
  [8, "V", "siegen", "einen Wettkampf oder ein Spiel gewinnen", "Am Ende siegte die Mannschaft mit deutlichem Vorsprung."],
  [8, "ADJ", "körperlich", "den Körper betreffend", "Regelmäßige körperliche Bewegung hält fit und wach."],
  [2, "ADJ", "geistig", "den Verstand und das Denken betreffend", "Schach verlangt höchste geistige Anstrengung."],
  [8, "ADJ", "ausgewogen", "im richtigen Verhältnis zueinander stehend", "Eine ausgewogene Mischung aus Lernen, Sport und Freizeit ist ideal."],
  [8, "ADJ", "erschöpft", "sehr müde und ohne Kraft nach großer Anstrengung", "Nach dem Berglauf waren alle Teilnehmer völlig erschöpft."],
  [8, "ADJ", "geschmeidig", "leicht und beweglich ohne Steifheit", "Katzen bewegen sich besonders leise und geschmeidig."],
  [8, "ADJ", "leistungsfähig", "imstande, gute Leistungen zu erbringen", "Nach einer erholsamen Nacht ist man deutlich leistungsfähiger."],
  [8, "ADJ", "gesundheitsschädlich", "der Gesundheit schadend", "Zigarettenrauch ist extrem gesundheitsschädlich."],
  [8, "ADJ", "sportlich", "den Sport betreffend oder körperlich gewandt", "Er ist sehr sportlich und fährt jeden Tag mit dem Rad zur Schule."],
  [8, "V", "in Form sein", "körperlich gut trainiert und fit sein", "Vor dem Turnier ist die ganze Mannschaft bestens in Form."],
  [5, "N", "der Verbraucher", "eine Person, die Waren oder Dienstleistungen kauft und nutzt", "Verbraucher achten heute stärker auf die Herkunft von Lebensmitteln."],
  [5, "N", "der Wettbewerb", "das Streben mehrerer Unternehmen nach den gleichen Kunden", "Durch Wettbewerb entstehen oft bessere und günstigere Produkte."],
  [5, "N", "die Herstellung", "die Produktion oder Anfertigung von Waren", "Die Herstellung eines Smartphones erfordert zahlreiche Arbeitsschritte."],
  [5, "N", "die Ausgabe", "Geld, das für etwas bezahlt wird", "Ein Haushaltsbuch hilft dabei, alle Ausgaben im Blick zu behalten."],
  [9, "N", "die Rechnung", "die schriftliche Aufstellung über den Preis einer Leistung", "Nach der Reparatur erhielten wir eine detaillierte Rechnung."],
  [9, "N", "die Garantie", "das Versprechen des Herstellers, Fehler kostenlos zu beheben", "Auf das neue Fahrrad gibt es zwei Jahre Garantie."],
  [9, "N", "der Preisvergleich", "das Prüfen verschiedener Angebote für dasselbe Produkt", "Ein Preisvergleich vor dem Kauf spart oft viel Geld."],
  [9, "N", "die Verpackung", "die Hülle, die eine Ware schützt", "Unnötige Plastikverpackungen belasten die Umwelt."],
  [10, "N", "der Transport", "die Beförderung von Gütern oder Personen von Ort zu Ort", "Der Transport per Bahn ist klimafreundlicher als per Lkw."],
  [5, "N", "die Dienstleistung", "eine Arbeit, die für andere erbracht wird (z. B. Beratung)", "Friseure, Ärzte und Banken bieten verschiedene Dienstleistungen an."],
  [5, "N", "die Qualifikation", "die Eignung und Ausbildung für eine bestimmte Aufgabe", "Gute Sprachkenntnisse sind eine wichtige Qualifikation im Beruf."],
  [5, "N", "der Gewinn", "der Betrag, der nach Abzug aller Kosten übrig bleibt", "Das Unternehmen investierte seinen Gewinn in neue Maschinen."],
  [5, "N", "der Verlust", "ein finanzieller Schaden, wenn die Kosten höher sind als die Einnahmen", "Durch den Ausfall der Ernte erlitten die Bauern große Verluste."],
  [3, "V", "täuschen", "jemanden absichtlich in die Irre führen", "Manche Werbeversprechen täuschen über den wahren Preis hinweg."],
  [9, "V", "entsorgen", "Abfall fachgerecht beseitigen oder recyceln", "Alte Batterien müssen getrennt im Sondermüll entsorgt werden."],
  [9, "ADJ", "kostspielig", "sehr teuer und mit hohen Ausgaben verbunden", "Die Reparatur des alten Motors erwies sich als äußerst kostspielig."],
  [9, "ADV", "günstig", "zu einem vorteilhaften, niedrigen Preis", "Außerhalb der Ferienzeit sind Reisen oft günstiger."],
  [2, "V", "in Kauf nehmen", "einen Nachteil bewusst akzeptieren", "Für die ruhige Lage nimmt die Familie einen längeren Schulweg in Kauf."],
  [11, "N", "die Perspektive", "die räumliche Darstellung auf einer flachen Fläche", "Mit der Zentralperspektive wirken Straßen auf Bildern dreidimensional."],
  [11, "N", "der Vordergrund", "der Bereich eines Bildes, der dem Betrachter am nächsten ist", "Im Vordergrund des Gemäldes steht ein alter Baum."],
  [11, "N", "der Hintergrund", "der weit entfernte Bereich eines Bildes oder einer Bühne", "Im Hintergrund erkennt man schneebedeckte Berggipfel."],
  [11, "N", "der Kontrast", "ein starker Gegensatz zwischen Farben, Formen oder Tönen", "Der Kontrast zwischen Hell und Dunkel macht das Foto sehr spannend."],
  [11, "N", "die Komposition", "der geplante Aufbau eines Kunstwerks oder Musikstücks", "Die Komposition des Bildes lenkt den Blick genau auf die Mitte."],
  [11, "N", "die Skulptur", "ein dreidimensionales Kunstwerk aus Stein, Holz oder Metall", "Vor dem Museum steht eine moderne Skulptur aus Bronze."],
  [11, "N", "das Porträt", "die künstlerische Darstellung einer bestimmten Person", "Der Maler fertigte ein ausdrucksstarkes Porträt seines Freundes an."],
  [11, "N", "die Ausstellung", "eine öffentliche Präsentation von Kunstwerken", "Unsere Klasse besuchte eine Ausstellung über moderne Architektur."],
  [11, "N", "der Rhythmus", "die regelmäßige Gliederung von Tönen oder Bewegungen", "Das Schlagzeug gibt der gesamten Band den Rhythmus vor."],
  [11, "N", "die Melodie", "eine sinnvolle Folge von Tönen", "Diese eingängige Melodie erkennt man schon nach wenigen Sekunden."],
  [11, "N", "die Harmonie", "der wohlklingende Zusammenklang mehrerer Töne", "Chor und Orchester sangen und spielten in perfekter Harmonie."],
  [11, "N", "die Partitur", "die schriftliche Aufzeichnung aller Stimmen eines Musikstücks", "Der Dirigent liest während des Konzerts aus der großen Partitur."],
  [11, "N", "die Inszenierung", "die künstlerische Umsetzung eines Theaterstücks auf der Bühne", "Die moderne Inszenierung begeisterte das junge Publikum."],
  [11, "N", "die Kulisse", "der gemalte oder gebaute Hintergrund auf einer Bühne", "Hinter den Kulissen bereiteten sich die Schauspieler auf ihren Auftritt vor."],
  [11, "N", "das Bauwerk", "ein größeres errichtetes Gebäude oder Konstrukt", "Der Kölner Dom ist ein beeindruckendes gotisches Bauwerk."],
  [11, "N", "die Fassade", "die gestaltete Vorderseite eines Gebäudes", "Die Fassade des Rathauses wurde aufwendig restauriert."],
  [11, "N", "der Stil", "die charakteristische Ausdrucksweise einer Epoche oder Person", "Jeder Künstler entwickelt mit der Zeit seinen eigenen Stil."],
  [11, "N", "das Motiv", "der dargestellte Gegenstand oder das Thema eines Werks", "Wasser und Wolken waren ein Lieblingsmotiv vieler Maler."],
  [11, "V", "gestalten", "etwas planvoll und kreativ formen", "Wir gestalten im Kunstunterricht Plakate für das Schulfest."],
  [11, "V", "komponieren", "ein Musikstück erfinden und aufschreiben", "Mozart komponierte bereits im Kindesalter seine ersten Stücke."],
  [11, "V", "skizzieren", "mit wenigen schnellen Strichen entwerfen", "Vor dem Malen skizzierte er die Figuren mit Bleistift."],
  [11, "V", "betrachten", "etwas genau und aufmerksam ansehen", "Wenn man das Bild aus der Nähe betrachtet, sieht man jeden Pinselstrich."],
  [11, "V", "wirken", "einen bestimmten Eindruck beim Betrachter hervorrufen", "Durch die warmen Farben wirkt das Zimmer sehr einladend."],
  [11, "V", "restaurieren", "ein altes Kunstwerk oder Gebäude fachgerecht wiederherstellen", "Experten restaurieren das historische Deckengemälde."],
  [11, "ADJ", "abstrakt", "nicht gegenständlich, sondern mit freien Formen und Farben", "Abstrakte Bilder lassen viel Raum für eigene Deutungen."],
  [11, "ADJ", "gegenständlich", "erkennbare Dinge oder Personen abbildend", "Auf gegenständlichen Bildern erkennt man Landschaften oder Menschen."],
  [11, "ADJ", "symmetrisch", "spiegelbildlich gleichmäßig aufgebaut", "Die Fassade des Schlosses ist streng symmetrisch angelegt."],
  [11, "ADJ", "räumlich", "die Tiefe und den Raum betreffend", "Durch Schatten entsteht auf dem Papier ein räumlicher Eindruck."],
  [13, "ADJ", "eindrucksvoll", "starken Eindruck hinterlassend", "Das Konzert im großen Saal war ein eindrucksvolles Erlebnis."],
  [11, "V", "zur Geltung kommen", "besonders gut sichtbar und wirksam werden", "Vor der weißen Wand kommt das bunte Gemälde gut zur Geltung."],
  [0, "N", "die Hypothese", "eine begründete Vermutung, die erst geprüft werden muss", "Vor dem Versuch formulieren wir eine klare Hypothese."],
  [0, "N", "die Messung", "das genaue Bestimmen einer Größe mit einem Gerät", "Für verlässliche Werte wiederholten wir die Messung dreimal."],
  [0, "N", "der Nachweis", "der eindeutige Beleg für das Vorhandensein eines Stoffes", "Mit Kalkwasser gelingt der Nachweis von Kohlenstoffdioxid."],
  [0, "N", "der Zustand", "die aktuelle Beschaffenheit (z. B. fest, flüssig, gasförmig)", "Bei null Grad ändert Wasser seinen Aggregatzustand."],
  [7, "N", "der Wirkungsgrad", "das Verhältnis von genutzter zu zugeführter Energie", "Moderne Elektromotoren erreichen einen sehr hohen Wirkungsgrad."],
  [7, "N", "die Entwicklung", "die schrittweise Entstehung oder Verbesserung von Technik", "Die Entwicklung leistungsfähiger Akkus schreitet schnell voran."],
  [7, "N", "das Verfahren", "eine geregelte Methode zur Durchführung einer Aufgabe", "Mit diesem Verfahren lässt sich Trinkwasser sauber filtern."],
  [7, "N", "die Anlage", "eine größere technische Einrichtung aus mehreren Teilen", "Auf dem Dach wurde eine neue Photovoltaikanlage installiert."],
  [7, "N", "das Bauteil", "ein einzelnes Element einer Maschine oder Schaltung", "Jedes elektronische Bauteil wird vor dem Einbau geprüft."],
  [7, "N", "der Sensor", "ein Messfühler, der physikalische Größen erfasst", "Ein Sensor misst die genaue Temperatur im Kühlkreislauf."],
  [7, "N", "die Reibung", "der Widerstand zwischen zwei sich berührenden Flächen", "Öl verringert die Reibung zwischen beweglichen Metallteilen."],
  [7, "N", "der Druck", "die Kraft, die senkrecht auf eine Fläche wirkt", "Mit steigender Wassertiefe nimmt der Druck deutlich zu."],
  [0, "N", "die Ursache-Wirkung-Beziehung", "der Zusammenhang zwischen Auslöser und Folge", "In der Physik untersucht man genaue Ursache-Wirkung-Beziehungen."],
  [0, "V", "messen", "eine Größe mit einer Einheit exakt bestimmen", "Mit dem Thermometer messen wir die Temperatur der Flüssigkeit."],
  [0, "V", "auswerten", "gesammelte Daten ordnen und deuten", "Nach dem Versuch werten wir die Messreihe in einem Diagramm aus."],
  [7, "V", "umwandeln", "eine Form in eine andere überführen", "Ein Generator wandelt Bewegungsenergie in Strom um."],
  [7, "V", "erzeugen", "hervorbringen oder produzieren", "Windräder erzeugen Strom ohne schädliche Abgase."],
  [7, "V", "isolieren", "gegen Wärme, Kälte oder Strom abschirmen", "Kunststoff isoliert das Kupferkabel zuverlässig."],
  [0, "ADJ", "gasförmig", "im Zustand eines Gases vorliegend", "Wasserdampf ist der gasförmige Zustand von Wasser."],
  [0, "ADJ", "brennbar", "leicht entzündlich", "Brennbares Material darf nie neben einer offenen Flamme liegen."],
  [7, "V", "in Betrieb nehmen", "eine Maschine oder Anlage starten", "Die neue Forschungsanlage wird im Herbst in Betrieb genommen."],
  [1, "N", "die Wirkung", "die Veränderung oder Reaktion, die etwas auslöst", "Die klare Rede zeigte sofort Wirkung bei den Zuhörern."],
  [2, "N", "die Wirklichkeit", "die tatsächliche Realität im Gegensatz zur Vorstellung", "In Wirklichkeit sah der Fall ganz anders aus als vermutet."],
  [4, "N", "die Meinungsfreiheit", "das Recht, seine Ansicht frei zu äußern", "Die Meinungsfreiheit ist ein Grundpfeiler der Demokratie."],
  [4, "N", "die Solidarität", "der gegenseitige Beistand und Zusammenhalt", "In schwierigen Zeiten zeigten die Nachbarn große Solidarität."],
  [1, "N", "die Begründung", "der logische Grund, der eine These stützt", "Zu jedem Argument gehört eine nachvollziehbare Begründung."],
  [1, "N", "der Beleg", "ein konkretes Beispiel oder Zitat als Beweis", "Mit einem Beispiel aus dem Alltag wird das Argument überzeugender."],
  [1, "N", "die Stellungnahme", "eine begründete eigene Position zu einer Streitfrage", "Am Ende des Aufsatzes folgt eine klare eigene Stellungnahme."],
  [1, "N", "der Einwand", "ein Gegenargument gegen eine bestehende Ansicht", "Dein Einwand ist berechtigt und sollte bedacht werden."],
  [2, "N", "die Konsequenz", "die logische Folge einer Handlung oder Entscheidung", "Wer gegen Regeln verstößt, muss mit Konsequenzen rechnen."],
  [4, "N", "die Gewaltenteilung", "die Aufteilung der Staatsmacht auf Gesetzgebung, Regierung und Gerichte", "Die Gewaltenteilung verhindert den Missbrauch politischer Macht."],
  [4, "N", "das Grundgesetz", "die Verfassung der Bundesrepublik Deutschland", "Im Grundgesetz stehen die wichtigsten Grundrechte aller Menschen."],
  [1, "V", "argumentieren", "eine Ansicht mit logischen Gründen vertreten", "Im Deutschunterricht lernen wir, sachlich zu argumentieren."],
  [1, "V", "widerlegen", "durch Beweise zeigen, dass eine Aussage falsch ist", "Mit diesen Zahlen konnte er das Gerücht eindeutig widerlegen."],
  [4, "V", "benachteiligen", "jemanden ungerecht behandeln", "Niemand darf wegen seiner Herkunft benachteiligt werden."],
  [4, "V", "schlichten", "einen Streit zwischen anderen vermittelnd beenden", "Die Streitschlichter halfen beiden Schülern bei einer Lösung."],
  [13, "ADJ", "umstritten", "so, dass es darüber sehr verschiedene Meinungen gibt", "Das geplante Handyverbot ist an vielen Schulen stark umstritten."],
  [13, "ADJ", "angemessen", "passend und im richtigen Maß", "Die Strafe muss dem Vergehen angemessen sein."],
  [13, "ADJ", "widersprüchlich", "nicht zusammenpassend und sich selbst widersprechend", "Die Aussagen der beiden Zeugen waren völlig widersprüchlich."],
  [1, "V", "Stellung nehmen", "seine eigene Meinung zu einem Thema darlegen", "Im letzten Absatz sollst du zur Fragestellung Stellung nehmen."],
  [14, "KONJ", "infolgedessen", "als direkte Folge des zuvor Genannten", "Die Straße war vereist; infolgedessen fuhren alle Autos sehr langsam."],
  [14, "ADV", "einerseits", "auf der einen Seite (oft gefolgt von andererseits)", "Einerseits spart das Tablet Papier, andererseits lenkt es manchmal ab."],
  [14, "ADV", "darüber hinaus", "noch weiter gehend, zusätzlich", "Darüber hinaus sollte man auch die langfristigen Kosten beachten."],
  [14, "ADV", "teilweise", "nur zu einem Teil, nicht vollständig", "Die Aufgaben waren teilweise sehr anspruchsvoll."],
  [14, "V", "im Hinblick auf", "mit Blick auf, bezogen auf einen bestimmten Punkt", "Im Hinblick auf die Klassenarbeit wiederholen wir alle Zeitformen."],
  [14, "V", "auf den Punkt bringen", "das Wesentliche kurz und treffend sagen", "Mit diesem einen Satz hat sie das Problem genau auf den Punkt gebracht."],
  [14, "V", "eine Rolle spielen", "wichtig sein und Einfluss haben", "Bei der Bewertung spielt auch der sprachliche Ausdruck eine Rolle."],
  [14, "V", "in Frage kommen", "möglich oder geeignet sein", "Für das Referat kommen drei verschiedene Themen in Frage."],
  [14, "V", "zur Verfügung stehen", "nutzbar und vorhanden sein", "In der Schulbibliothek stehen über tausend Bücher zur Verfügung."],
  [14, "V", "Wert legen auf", "etwas für besonders wichtig halten", "Unser Deutschlehrer legt großen Wert auf klare Absätze."],
  [14, "V", "in Betracht ziehen", "etwas als Möglichkeit ernsthaft überlegen", "Wir sollten auch eine gemeinsame Gruppenarbeit in Betracht ziehen."],
  [14, "V", "außer Acht lassen", "etwas Wichtiges übersehen oder nicht berücksichtigen", "Diesen wichtigen Hinweis darf man bei der Deutung nicht außer Acht lassen."],
  [14, "V", "zu dem Schluss kommen", "nach Überlegung ein Ergebnis feststellen", "Nach dem Vergleich kommen wir zu dem Schluss, dass Option B sinnvoller ist."],
  [14, "PRÄP", "im Gegensatz zu", "anders als, im Unterschied zu", "Im Gegensatz zum Roman wird ein Drama für die Bühne geschrieben."],
  [14, "V", "sich im Klaren sein über", "etwas genau wissen und bewusst erkennen", "Man muss sich darüber im Klaren sein, dass Übung Zeit braucht."],
  [14, "V", "ins Auge fallen", "sofort auffallen und Aufmerksamkeit erregen", "Auf dem Plakat fällt sofort die große Überschrift ins Auge."],
  [14, "V", "Hand in Hand gehen", "eng zusammenhängen und gemeinsam wirken", "Leseverständnis und ein großer Wortschatz gehen Hand in Hand."],
  [14, "V", "den Faden verlieren", "beim Sprechen plötzlich nicht mehr wissen, was man sagen wollte", "Trotz kleiner Aufregung verlor er beim Vortrag nie den Faden."],
  [14, "V", "ins Schwarze treffen", "genau das Richtige sagen oder erraten", "Mit deiner Vermutung hast du völlig ins Schwarze getroffen."]
]);

if (typeof window !== 'undefined') window.VOCAB_PART2 = VOCAB_PART2;


/* Daniel DeutschCoach: meaning-based vocabulary categories */
;(function () {
  const categoryNames = ["Schule & Lernen","Sport & Fußball","Alltag & Familie","Reisen & Natur","Eigenschaften & Gefühle","Medien & Technik"];
  const markerPairs = [["\\b(schul|lern|lehr|unterricht|klasse|heft|buch|tafel|prüfung|aufgabe|grammatik|satz|lesen|schreib|rechn|wörterbuch|sprache|note|hausaufgabe)\\w*","школ|учеб|учиться|урок|класс|тетрад|книг|доска|экзамен|задани|грамматик|предложени|читать|писать|считать|словар|язык|оценк"],["\\b(sport|fußball|fussball|ball|tor|mannschaft|spieler|trainer|spiel|laufen|rennen|schwimm|turn|wettkampf|sieg|verlieren|trainier)\\w*","спорт|футбол|мяч|ворот|команд|игрок|тренер|игр|бежать|бег|плав|гимнаст|соревнован|побед|проигр|трениров"],["\\b(famil|eltern|mutter|vater|bruder|schwester|oma|opa|haus|wohnung|zimmer|küche|essen|trinken|kochen|kaufen|arbeit|morgen|abend|tag|woche|geld|kleidung|möbel)\\w*","семь|родител|мам|пап|брат|сестр|бабуш|дедуш|дом|квартир|комнат|кухн|ед|пить|готов|покуп|работ|утро|вечер|день|недел|деньг|одежд|мебел"],["\\b(reis|urlaub|natur|wald|baum|blume|pflanz|tier|meer|berg|fluss|see|strand|zug|bahnhof|fahrkarte|flug|wandern|wetter|himmel|regen|sonne|wind|land|stadt|dorf)\\w*","путешеств|отпуск|природ|лес|дерев|цвет|растен|животн|море|гор|рек|озер|пляж|поезд|вокзал|билет|самол|лететь|гуля|погод|неб|дожд|солнц|ветер|стран|город|деревн"],["\\b(freundlich|fröhlich|froh|traurig|wütend|ängstlich|mutig|klug|fleißig|faul|ruhig|laut|nett|hilfsbereit|ehrlich|Gefühl|Angst|Freude|Liebe|Hoffnung|Charakter|Eigenschaft|glücklich|unglücklich)\\w*","добр|весел|радост|груст|зл|сердит|испуган|смел|умн|старател|ленив|спокой|громк|мил|отзывчив|честн|чувств|страх|радост|любов|надежд|характер|свойств|счастлив|несчастлив"],["\\b(medi|computer|handy|telefon|internet|bildschirm|app|fernseh|radio|nachricht|zeitung|film|kamera|digital|technik|tastatur|maus|drucker|datei|netz|online|website|programm)\\w*","медиа|компьютер|телефон|мобильн|интернет|экран|приложен|телевиз|радио|новост|газет|фильм|камер|цифров|техник|клавиатур|мышь|принтер|файл|сеть|онлайн|сайт|программ"]];
  const entries = window.VOCAB_PART2 || window.RAW_VOCAB_DATA_PART2 || window.ALL_VOCAB || [];
  entries.forEach((entry) => {
    const searchable = String(entry.term || entry.word || "") + " " + String(entry.meaning || entry.definition || entry.translation || "");
    const scores = markerPairs.map(([de, ru]) =>
      (searchable.match(new RegExp(de, "gi")) || []).length +
      (searchable.match(new RegExp(ru, "gi")) || []).length
    );
    const highest = Math.max(0, ...scores);
    entry.themeCategory = highest ? categoryNames[scores.indexOf(highest)] : "Alltag & Familie";
  });
})();

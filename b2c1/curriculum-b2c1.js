(function (global) {
  "use strict";

  const modulesData = [
    {
      number: 1,
      title: "Wortpositionen im Satz",
      cefrRange: "B2/C1",
      partnerseite: { number: 1, title: "Wortpositionen – Gemeinsam eine Rede halten" },
      chapters: [
        ["Verbposition in einfachen Sätzen", "B2/C1"],
        ["Verbposition in Satzverbindungen", "B2"],
        ["Position von Dativ- und Akkusativobjekt", "B2"],
        ["Position der Angaben im Satz", "B2"],
        ["Informationen direkt zum Verb", "B2"],
        ["Position von nicht", "B2"],
        ["Position von auch und Fokuspartikeln", "C1"],
        ["Informationsverteilung im Satz", "C1"]
      ]
    },
    {
      number: 2,
      title: "Konjunktiv 2",
      cefrRange: "B2/C1",
      partnerseite: { number: 2, title: "Irreale Bedingungen in Gegenwart und Vergangenheit – Ratespiel" },
      chapters: [
        ["Konjunktiv 2 der Gegenwart: Formen", "B2"],
        ["Konjunktiv 2 der Vergangenheit: Formen", "B2/C1"],
        ["Höflichkeit, Vorschläge, Ratschläge und Vorwürfe", "B2"],
        ["Wünsche, irreale Wünsche, irreale Bedingungen", "B2/C1"],
        ["Irreale Vergleiche und irreale Folgen", "B2/C1"]
      ]
    },
    {
      number: 3,
      title: "Passiv",
      cefrRange: "B2/C1",
      partnerseite: { number: 3, title: "Passiv – Wechselspiele" },
      chapters: [
        ["Passiv in allen Zeiten", "B2/C1"],
        ["Passiv mit Modalverben in allen Zeiten", "B2/C1"],
        ["Alternativen zum Passiv", "B2"],
        ["Formen mit Passivbedeutung", "C1"],
        ["Passivsätze ohne Subjekt", "C1"],
        ["Wann ist Passiv möglich, wann nicht?", "C1"]
      ]
    },
    {
      number: 4,
      title: "Präpositionen",
      cefrRange: "B2/C1",
      partnerseite: { number: 4, title: "Präpositionen – Spiel: 5 in einer Reihe" },
      chapters: [
        ["Wechselpräpositionen", "B2"],
        ["Oft gebrauchte lokale Präpositionen", "B2"],
        ["Weitere lokale Präpositionen", "B2"],
        ["Die wichtigsten temporalen Präpositionen", "B2"],
        ["Weitere temporale Präpositionen", "B2"],
        ["Kausale Präpositionen", "B2"],
        ["Präpositionen der Redewiedergabe und Referenz", "C1"],
        ["Präpositionen mit verschiedenen Positionen", "B2/C1"],
        ["„Sprechende“ Präpositionen", "C1"],
        ["Bedeutungen von in, an, auf, über, unter, vor", "C1"],
        ["Bedeutungen von um, bei, von, nach, aus, mit, zu", "C1"]
      ]
    },
    {
      number: 5,
      title: "Verben, Adjektive, Nomen und ihre Ergänzungen",
      cefrRange: "B2/C1",
      partnerseite: { number: 5, title: "Verben und ihre Ergänzungen – Gemeinsam eine Geschichte erzählen" },
      chapters: [
        ["Verben mit Nominativ, Akkusativ und Dativ", "B2/C1"],
        ["Verben mit Genitiv", "C1"],
        ["Verben, Nomen und Adjektive mit Präpositionen", "B2"],
        ["Verben, Adjektive und Nomen mit festen Präpositionen mit Akkusativ", "B2"],
        ["Verben, Adjektive und Nomen mit festen Präpositionen mit Dativ", "B2"]
      ]
    },
    {
      number: 6,
      title: "Bildung der Zeiten",
      cefrRange: "B2/C1",
      partnerseite: { number: 6, title: "Zeiten – Gemeinsam eine Geschichte erzählen" },
      chapters: [
        ["Bildung der Vergangenheitszeiten", "B2"],
        ["Besondere Perfektformen: Modalverben und sehen, hören, lassen", "C1"],
        ["Gebrauch von Zeiten der Vergangenheit", "B2"],
        ["Vermutung und Zukunft mit dem Futur", "C1"],
        ["Überblick über die Zeiten im Deutschen", "C1"]
      ]
    },
    {
      number: 7,
      title: "Modalverben, lassen und (un)trennbare Verben",
      cefrRange: "B2/C1",
      partnerseite: null,
      chapters: [
        ["Modalverben in der Grundbedeutung", "B2"],
        ["Andere Bedeutung von Modalverben: Vermutungen über die Gegenwart", "B2"],
        ["Andere Bedeutung von Modalverben: Vermutungen über die Vergangenheit", "C1"],
        ["Das Verb lassen", "B2"],
        ["Trennbare und untrennbare Verben 1", "B2/C1"],
        ["Trennbare und untrennbare Verben 2", "C1"]
      ]
    },
    {
      number: 8,
      title: "Nomen, Artikel und Pronomen",
      cefrRange: "B2/C1",
      partnerseite: { number: 7, title: "Deklination – Würfelspiel" },
      chapters: [
        ["Genusregeln", "B2"],
        ["Artikelgebrauch", "B2"],
        ["Genitiv", "B2/C1"],
        ["n-Deklination", "B2"],
        ["Drei Deklinationen", "B2"],
        ["Deklination der Indefinit- und Possessivpronomen", "B2"],
        ["Indefinitpronomen für Menschen", "B2/C1"],
        ["Indefinitpronomen für Menschen und Dinge", "B2"]
      ]
    },
    {
      number: 9,
      title: "Adjektive",
      cefrRange: "B2/C1",
      partnerseite: { number: 8, title: "Adjektivendungen – Bildbeschreibung" },
      chapters: [
        ["Adjektivdeklination", "B2"],
        ["Artikelwörter und Adjektivdeklination", "C1"],
        ["Komparation", "B2/C1"],
        ["Partizip I und II als Adjektiv", "B2"]
      ]
    },
    {
      number: 10,
      title: "Indirekte Rede",
      cefrRange: "B2/C1",
      partnerseite: null,
      chapters: [
        ["Indirekte Rede und Konjunktiv 1", "B2"],
        ["Indirekte Rede – Vergangenheit", "B2"],
        ["Wiedergabe von Aufforderungen, Gerüchten und Selbstaussagen", "C1"]
      ]
    },
    {
      number: 11,
      title: "Nebensätze",
      cefrRange: "B2/C1",
      partnerseite: { number: 9, title: "Relativsätze – Gemeinsam einen Kriminalfall lösen" },
      chapters: [
        ["Temporale Nebensätze", "B2"],
        ["Kausale und konzessive Nebensätze", "B2/C1"],
        ["Konsekutive Nebensätze", "B2/C1"],
        ["Konditionale und adversative Nebensätze", "B2/C1"],
        ["Modale Nebensätze (Methode)", "B2/C1"],
        ["Infinitiv mit und ohne zu", "B2/C1"],
        ["Nebensatz mit dass und Infinitiv mit zu", "B2/C1"],
        ["Finale und modale Infinitiv- und Nebensätze", "B2"],
        ["Relativpronomen im Nominativ, Akkusativ und Dativ", "B2"],
        ["Relativpronomen im Genitiv", "B2/C1"],
        ["Relativpronomen mit w- und als", "B2/C1"]
      ]
    },
    {
      number: 12,
      title: "Besondere Wörter und Wortverbindungen",
      cefrRange: "B2/C1",
      partnerseite: null,
      chapters: [
        ["Doppelkonnektoren", "B2/C1"],
        ["Negationswörter", "B2"],
        ["Irgend…", "B2"],
        ["Position und Direktion", "B2"],
        ["Es", "B2"],
        ["Funktionsverbgefüge 1", "B2"],
        ["Funktionsverbgefüge 2", "C1"],
        ["Wörter mit da-", "B2"],
        ["Modalpartikeln", "B2"]
      ]
    },
    {
      number: 13,
      title: "Umformung von Sätzen",
      cefrRange: "C1",
      partnerseite: { number: 10, title: "Umformung von Sätzen – Wechselspiele" },
      chapters: [
        ["Nominalisierung", "C1"],
        ["Links- und Rechtsattribute", "C1"],
        ["Präposition – Adverb – Konnektor 1", "C1"],
        ["Präposition – Adverb – Konnektor 2", "C1"],
        ["Präposition – Adverb – Konnektor 3", "C1"]
      ]
    },
    {
      number: 14,
      title: "Und noch mehr Wissenswertes",
      cefrRange: "B2/C1",
      partnerseite: null,
      chapters: [
        ["Kommaregeln", "B2"],
        ["Besondere Formen der mündlichen Sprache", "C1"]
      ]
    }
  ];

  const icons = ["✍️", "🔮", "🔄", "🧭", "🧩", "⏳", "⚙️", "📚", "🎨", "💬", "🔗", "🧶", "🔀", "💡"];
  let chapterNumber = 1;

  global.B2C1_MODULES = modulesData.map((moduleData) => {
    const subtopics = moduleData.chapters.map(([title, cefr]) => {
      const numberText = String(chapterNumber).padStart(2, "0");
      const moduleNumberText = String(moduleData.number).padStart(2, "0");
      const subtopic = {
        id: `b2c1-m${moduleNumberText}-c${numberText}`,
        title,
        subtitle: "",
        theory: null,
        seedQuestions: [],
        chapterNumber,
        cefr,
        status: "planned",
        targetRounds: 1
      };
      chapterNumber += 1;
      return subtopic;
    });

    const moduleNumberText = String(moduleData.number).padStart(2, "0");
    return {
      id: `b2c1-m${moduleNumberText}`,
      grade: "b2c1",
      unit: `B2/C1 · Modul ${moduleData.number}`,
      icon: icons[moduleData.number - 1],
      title: moduleData.title,
      subtitle: "",
      subtopics,
      moduleNumber: moduleData.number,
      cefrRange: moduleData.cefrRange,
      partnerseite: moduleData.partnerseite
    };
  });

  global.B2C1_ANHANG_INDEX = [
    { id: "b2c1-anhang-01", number: 1, title: "Sprechtraining: Automatisierungsübungen", status: "planned" },
    { id: "b2c1-anhang-02", number: 2, title: "Schema für die Wortpositionen im Satz", status: "planned" },
    { id: "b2c1-anhang-03", number: 3, title: "Präpositionen mit Akkusativ, Dativ und Genitiv", status: "planned" },
    { id: "b2c1-anhang-04", number: 4, title: "Lernliste: Verben, Adjektive und Nomen mit Präpositionen – nach Präpositionen geordnet", status: "planned" },
    { id: "b2c1-anhang-05", number: 5, title: "Nachschlageliste: Verben, Adjektive und Nomen mit Präpositionen – alphabetisch geordnet", status: "planned" },
    { id: "b2c1-anhang-06", number: 6, title: "Verben und Adjektive mit Dativ, Genitiv und zwei Akkusativen", status: "planned" },
    { id: "b2c1-anhang-07", number: 7, title: "Lernliste: unregelmäßige Verben – nach Vokalen geordnet", status: "planned" },
    { id: "b2c1-anhang-08", number: 8, title: "Nachschlageliste: unregelmäßige Verben – alphabetisch geordnet", status: "planned" }
  ];

  global.B2C1_META = {
    trackKey: "b2c1",
    label: "B2/C1",
    moduleCount: 14,
    chapterCount: 88,
    partnerseiteCount: 10,
    anhangCount: 8
  };
})(typeof window !== "undefined" ? window : globalThis);

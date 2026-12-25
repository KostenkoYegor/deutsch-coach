// Daniel DeutschCoach · Wortschatz Teil 14 (Pronomen & Begleiter)
// Format: [catIdx, pos, word, forms, meaning, level, sentence]

if (typeof VOCAB_CATEGORIES !== "undefined") {
  if (!VOCAB_CATEGORIES.some((category) => category.name === "Pronomen & Begleiter")) {
    VOCAB_CATEGORIES.push({
      id: "pronomen",
      name: "Pronomen & Begleiter",
      icon: "🧩",
      desc: "Personal-, Possessiv-, Demonstrativ- und Indefinitpronomen sowie Begleiter"
    });
  }
}

var __DC_REG__ = (typeof window !== "undefined" ? window : globalThis).__DC_VOCAB__ =
  (typeof window !== "undefined" ? window : globalThis).__DC_VOCAB__ || {
    parts: {},
    catIds: [],
    posNorm: {}
  };

if (!__DC_REG__.catIds.includes("pronomen")) __DC_REG__.catIds.push("pronomen");
__DC_REG__.posNorm.PRON = "PRON";

const VOCAB_PART14_ROWS = [
  [30,"PRON","einer","einer/eine/eines; einem/einen","Неопределённое местоимение «один из многих; кто-то»; склоняется по роду и падежу: Nom. einer, Gen. eines, Dat. einem, Akk. einen.","B1","Einer der Gäste hat noch eine Frage."],
  [30,"PRON","beide","beider/beiden; beide Hände","Количественное местоимение «оба/обе/и тот и другой»; во множественном числе: beide, mit beiden.","A2","Beide Freunde kommen heute in die Schule."],
  [30,"PRON","ihr","euer/eure/eures","Притяжательное местоимение «её, их» или формальное «Ihr»; согласуется с родом и падежом: ihr Hund, ihre Katze, ihre Kinder.","A1","Laura zeigt mir ihr neues Auto."],
  [30,"PRON","was für","was für ein/eine/einen","Вопросительное определительное выражение «какой; что за»; перед Nomen употребляется: was für ein, was für eine, was für einen.","A2","Was für einen Film möchtest du sehen?"],
  [30,"PRON","jeder","jede/jedes; jedem/jeden","Определительное местоимение «каждый»; склоняется как прилагательное: jeder, jede, jedes; jedem, jeden.","A2","Jeder Schüler erhält ein eigenes Heft."],
  [30,"PRON","es","Nominativ es; Dativ ihm; Akkusativ es","Личное местоимение среднего рода «оно»; может быть безличным или формальным подлежащим: Es regnet, es ist spät.","A1","Es liegt ein Brief auf dem Tisch."],
  [30,"PRON","sein","sein/seine/seine; seinem/seinen","Притяжательное местоимение «его» или определитель перед существительным; склоняется как mein: sein Hund, seine Katze, sein Zimmer.","A1","Sein Hund wartet geduldig vor dem Haus."],
  [30,"PRON","keiner","keiner/keine/keines; keinem/keinen","Отрицательное неопределённое местоимение «никто; никакой»; склоняется по падежу и роду: keiner, keine, keines.","A2","Keiner hat die schwere Aufgabe verstanden."],
  [30,"PRON","sie","Nominativ sie; Dativ ihr; Akkusativ sie","Личное местоимение «она» или форма множественного числа «они»; вежливое Sie пишется с заглавной буквы.","A1","Sie liest jeden Abend ein Kapitel."],
  [30,"PRON","all","all-/alle; alles","Количественное/обобщающее местоимение «весь; всё»; возможны формы alles, alle, allem, allen.","B1","All dieses Papier muss recycelt werden."],
  [30,"PRON","anderer","anderer/andere/anderes; anderem/anderen","Неопределённое указательное местоимение «другой»; склоняется как прилагательное после артикля или без артикля.","A2","Ein anderer Weg führt zum Bahnhof."],
  [30,"PRON","einander","неизменяемое","Взаимное местоимение «друг друга»; используется с глаголами взаимного действия и возвратными формами.","B1","Die beiden Freunde helfen einander."],
  [30,"PRON","ich","Dativ mir; Akkusativ mich","Личное местоимение 1-го лица единственного числа «я»; формы косвенных падежей: mir и mich.","A1","Ich kann morgen mit der Gruppe kommen."],
  [30,"PRON","kein","kein/keine/kein; keinem/keinen","Отрицательный неопределённый артикль «никакой; ни один»; склоняется как ein, но с отрицательным смыслом.","A1","Kein Platz in diesem Bus ist frei."],
  [30,"PRON","man","неизменяемое","Неопределённо-личное местоимение «люди; все; мы» в общем обобщающем смысле: man sagt, man kann.","A2","Man sollte vor einer langen Fahrt Pause machen."],
  [30,"PRON","nichts","неизменяемое","Неопределённое отрицательное местоимение «ничто; ничего»; замещает целое нечто без рода и числа.","A2","Nichts hat die Schüler in der Aufgabe überrascht."],
  [30,"PRON","niemand","Dativ niemandem; Akkusativ niemanden","Неопределённое местоимение «никто»; неопределённая форма без рода; косвенные падежи: niemandem/niemanden.","A2","Niemand hat die verschlossene Tür geöffnet."],
  [30,"PRON","solch","solch ein/eine; solcher/solche/solches","Указательное определительное местоимение «такой»; согласуется с родом, числом и падежом существительного.","B1","Ich habe solch einen Fehler noch nie gemacht."],
  [30,"PRON","irgendetwas","неизменяемое","Неопределённое местоимение «что-нибудь; что-то»; обозначает неуточнённый предмет или явление.","A2","Irgendetwas hat in der Küche laut geklickt."],
  [30,"PRON","welcher","welche/welches; welchem/welchen","Вопросительное или относительное местоимение «какой/который»; склоняется как dieser.","A2","Welcher Bus fährt zum Bahnhof?"],
  [30,"PRON","dieser","diese/dieses; diesem/diesen","Указательное местоимение «этот»; согласуется с существительным в роде, числе и падеже.","A1","Dieser Schüler hat die Aufgabe selbst erledigt."],
  [30,"PRON","derjenige","diejenige/dasjenige; diejenigen","Относительно-указательное местоимение «тот, который»; склоняется по падежу и роду, часто вводит Relativsatz.","B1","Derjenige, der fragt, findet schneller eine Lösung."],
  [30,"PRON","derlei","неизменяемое","Указательное неопределённое местоимение «такого рода; подобный»; обычно определяет абстрактные или предметные группы.","B2","Bei derlei Problemen braucht man Geduld und klare Regeln."],
  [30,"PRON","du","Dativ dir; Akkusativ dich","Личное местоимение 2-го лица единственного числа «ты»; косвенные падежи: dir и dich.","A1","Du kannst mir bei den Hausaufgaben helfen."],
  [30,"PRON","etliche","etlicher/etliche/etliches","Неопределённое местоимение «несколько; немало»; множественная и падежная форма для количества людей или вещей.","B1","Etliche Besucher warteten vor dem Museum."],
  [30,"PRON","jemand","Dativ jemandem; Akkusativ jemanden","Неопределённое местоимение «кто-то»; обозначает неизвестное или неуточнённое лицо; падежи jemandem/jemanden.","A2","Jemand hat gestern Abend angerufen."],
  [30,"PRON","jener","jene/jenes; jenem/jenen","Указательное местоимение «тот»; маркирует более отдалённый предмет или человека и склоняется как dieser.","B1","Jener Weg führt direkt in die Altstadt."],
  [30,"PRON","mein","mein/meine/mein; meinem/meinen","Притяжательное местоимение «мой»; согласуется с существительным: mein Buch, meine Tasche, mein Heft.","A1","Mein Fahrrad steht vor dem Eingang."],
  [30,"PRON","paar","ein paar; einige/mehrere","Неопределённое количественное местоимение «пара; несколько»; чаще в устойчивом сочетании ein paar с множественным смыслом.","A2","Ein paar Minuten genügen für die kurze Pause."],
  [30,"PRON","welche","welcher/welches; welchen","Вопросительное или относительное местоимение «какие/которые» во множественном числе; может заменять существительное.","A2","Welche Bücher liegen auf dem Tisch?"],
  [30,"PRON","wir","Dativ uns; Akkusativ uns","Личное местоимение 1-го лица множественного числа «мы»; в Dativ и Akkusativ имеет форму uns.","A1","Wir fahren morgen zusammen in die Stadt."],
  [30,"PRON","irgendjemand","Dativ irgendjemandem; Akkusativ irgendjemanden","Неопределённое местоимение «кто-нибудь; кто-то»; обозначает совершенно неуточнённое лицо.","A2","Irgendjemand hat das Licht in der Küche angelassen."],
  [30,"PRON","das","das/die/der; diesem/diesen/dieser","Указательное местоимение или определительный артикль «это/этот/эта/это»; падежные формы зависят от функции в предложении.","A1","Das Buch liegt auf dem Tisch."],
  [30,"PRON","irgendein","irgendeine/irgendein; irgendeinem/irgendeinen","Неопределённый артиклевый Begleiter «какой-нибудь»; согласуется с существительным в роде и падеже.","A2","Irgendein Schlüssel passt vielleicht zu dem Schloss."],
  [30,"PRON","irgendwelche","irgendeinige Formen; irgendwelcher/welches","Неопределённое местоимение «какие-нибудь; любые» во множественном или падежном употреблении.","A2","Irgendwelche Fragen sind besser als gar keine."],
  [30,"PRON","jedermann","Dativ jedermann; Akkusativ jedermann","Формальное обобщающее местоимение «каждый человек»; почти неизменяемое, частично высокий/официальный стиль.","B2","Jedermann kann an der öffentlichen Veranstaltung teilnehmen."]
];

const VOCAB_PART14 = VOCAB_PART14_ROWS.map((row, index) => {
  const catIdx = Number(row[0]);
  const category = VOCAB_CATEGORIES[catIdx] || VOCAB_CATEGORIES[0];
  const word = String(row[2] || "").trim();
  return {
    id: "vp14_" + (index + 1),
    cat: category.id,
    catIdx,
    pos: "PRON",
    klasse: 7,
    grade: 7,
    level: String(row[5] || "A2"),
    themeCategory: "Pronomen & Begleiter",
    word,
    term: word,
    forms: String(row[3] || ""),
    meaning: String(row[4] || ""),
    clue: String(row[4] || ""),
    translation: String(row[4] || ""),
    wrong: "",
    sentence: String(row[6] || ""),
    example: String(row[6] || ""),
    articleEligible: false,
    pluralOnly: false
  };
});

__DC_REG__.parts[14] = VOCAB_PART14;
if (typeof window !== "undefined") window.VOCAB_PART14 = VOCAB_PART14;
if (typeof window !== "undefined") window.ALL_VOCAB = Object.values(__DC_REG__.parts).flat();

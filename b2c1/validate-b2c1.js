#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = __dirname;
const errors = [];
const warnings = [];
const realHtmlTag = /<\s*\/?\s*(?:script|style|div|span|table|tr|td|th|img|iframe|svg|a|b|i|br|p)\b/i;
const arg = process.argv.find((value) => value.startsWith("--min-bank="));
const requestedThreshold = arg ? Number(arg.split("=")[1]) : Number(process.env.B2C1_MIN_BANK || 12);
const minBank = Number.isInteger(requestedThreshold) && requestedThreshold > 0 ? requestedThreshold : 12;

function text(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function error(location, message) {
  errors.push(`${location}: ${message}`);
}

function warning(location, message) {
  warnings.push(`${location}: ${message}`);
}

function normalized(value) {
  return String(value || "").trim().toLocaleLowerCase("de-DE").replace(/\s+/g, " ");
}

function inspectStrings(value, location) {
  if (typeof value === "string") {
    if (realHtmlTag.test(value)) error(location, `enthält einen echten HTML-Tag: ${JSON.stringify(value)}`);
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((item, index) => inspectStrings(item, `${location}[${index}]`));
    return;
  }
  if (value && typeof value === "object") {
    Object.entries(value).forEach(([key, item]) => inspectStrings(item, `${location}.${key}`));
  }
}

function validateTheory(theory, location) {
  if (!theory || typeof theory !== "object" || Array.isArray(theory)) {
    error(location, "theory muss ein Objekt sein");
    return;
  }

  ["rule", "merksatz", "probe", "typicalTrap"].forEach((key) => {
    if (!text(theory[key])) error(`${location}.${key}`, "muss ein nicht leerer Text sein");
  });

  const signalsValid = Array.isArray(theory.signalWords)
    ? theory.signalWords.length > 0 && theory.signalWords.every(text)
    : text(theory.signalWords);
  if (!signalsValid) error(`${location}.signalWords`, "muss ein Text oder ein nicht leeres String-Array sein");

  if (!Array.isArray(theory.examples) || theory.examples.length < 4) {
    error(`${location}.examples`, "mindestens vier Beispiele erforderlich");
  } else {
    theory.examples.forEach((example, index) => {
      const itemLocation = `${location}.examples[${index}]`;
      if (!example || !text(example.ok) || !text(example.bad) || !text(example.why)) {
        error(itemLocation, "ok, bad und why müssen nicht leere Texte sein");
      } else if (example.ok === example.bad) {
        error(itemLocation, "ok und bad dürfen nicht identisch sein");
      }
    });
  }

  if (theory.tables !== undefined) {
    if (!Array.isArray(theory.tables)) {
      error(`${location}.tables`, "muss ein Array sein");
    } else {
      theory.tables.forEach((table, tableIndex) => {
        const tableLocation = `${location}.tables[${tableIndex}]`;
        if (!table || !Array.isArray(table.headers) || !table.headers.length || !table.headers.every(text)) {
          error(`${tableLocation}.headers`, "muss ein nicht leeres String-Array sein");
        }
        if (!Array.isArray(table.rows)) {
          error(`${tableLocation}.rows`, "muss ein Array sein");
        } else {
          table.rows.forEach((row, rowIndex) => {
            if (!Array.isArray(row) || !row.every((cell) => typeof cell === "string")) {
              error(`${tableLocation}.rows[${rowIndex}]`, "jede Zeile muss ein String-Array sein");
            }
            if (Array.isArray(table.headers) && Array.isArray(row) && row.length !== table.headers.length) {
              error(`${tableLocation}.rows[${rowIndex}]`, `hat ${row.length} Zellen statt ${table.headers.length}`);
            }
          });
        }
      });
    }
  }

  inspectStrings(theory, location);
}

function validateQuestion(question, index, location, prompts) {
  const qLocation = `${location}[${index}]`;
  if (!question || typeof question !== "object" || Array.isArray(question)) {
    error(qLocation, "muss ein Objekt sein");
    return null;
  }
  if (!["mc", "gap", "words"].includes(question.type)) error(`${qLocation}.type`, "nur mc, gap oder words erlaubt");
  if (!text(question.prompt)) error(`${qLocation}.prompt`, "muss nicht leer sein");
  if (!text(question.rule) && !text(question.explanation)) {
    error(qLocation, "rule oder explanation ist erforderlich");
  }

  const promptKey = normalized(question.prompt);
  if (promptKey) {
    if (prompts.has(promptKey)) error(`${qLocation}.prompt`, "ist innerhalb des Kapitels doppelt");
    prompts.add(promptKey);
  }

  if (question.type === "mc") {
    if (!Array.isArray(question.options) || question.options.length < 3) {
      error(`${qLocation}.options`, "mindestens drei Optionen erforderlich");
    } else {
      const optionKeys = question.options.map(normalized);
      if (new Set(optionKeys).size !== optionKeys.length) {
        error(`${qLocation}.options`, "enthält case-/trim-insensitive Duplikate");
      }
      if (!question.options.every(text)) error(`${qLocation}.options`, "alle Optionen müssen nicht leer sein");
    }
    if (!Number.isInteger(question.correct) || question.correct < 0 ||
        !Array.isArray(question.options) || question.correct >= question.options.length) {
      error(`${qLocation}.correct`, "muss ein gültiger ganzzahliger Optionsindex sein");
    }
  }

  if (question.type === "gap") {
    if (!text(question.answer)) error(`${qLocation}.answer`, "muss nicht leer sein");
    if (!String(question.prompt || "").includes("___")) error(`${qLocation}.prompt`, "muss ___ als Lücke enthalten");
    if (question.altAnswers !== undefined &&
        (!Array.isArray(question.altAnswers) || !question.altAnswers.every(text))) {
      error(`${qLocation}.altAnswers`, "muss ein Array nicht leerer Texte sein");
    }
  }

  if (question.type === "words") {
    if (!Array.isArray(question.words) || question.words.length < 3 || !question.words.every((word) => typeof word === "string" && word.length > 0)) {
      error(`${qLocation}.words`, "mindestens drei nicht leere String-Tokens erforderlich");
    }
    if (!text(question.answer)) {
      error(`${qLocation}.answer`, "muss nicht leer sein");
    } else if (Array.isArray(question.words)) {
      const answerTokens = question.answer.trim().split(/\s+/);
      const compare = (tokens) => [...tokens].sort();
      const reconstructed = compare(question.words);
      const expected = compare(answerTokens);
      if (JSON.stringify(reconstructed) !== JSON.stringify(expected)) {
        error(`${qLocation}.words`, "Tokens bilden answer mit der Leerzeichen-/Punktuationskonvention nicht exakt nach");
      }
      if (question.words.join(" ") === question.answer) {
        error(`${qLocation}.words`, "Anfangsfolge entspricht bereits der Lösung");
      }
    }
  }

  inspectStrings(question, qLocation);
  return question.type;
}

function validatePartnerseite(value, location) {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    error(location, "Eintrag muss ein Objekt sein");
    return;
  }
  ["prompts", "redemittel"].forEach((key) => {
    if (value[key] !== undefined &&
        (!Array.isArray(value[key]) || !value[key].every(text))) {
      error(`${location}.${key}`, "muss ein Array nicht leerer Texte sein");
    }
  });
  inspectStrings(value, location);
}

function validateAnhang(value, location) {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    error(location, "Eintrag muss ein Objekt sein");
    return;
  }
  if (value.intro !== undefined && typeof value.intro !== "string") error(`${location}.intro`, "muss ein Text sein");
  if (value.notes !== undefined &&
      !(typeof value.notes === "string" ||
        (Array.isArray(value.notes) && value.notes.every(text)))) {
    error(`${location}.notes`, "muss ein Text oder String-Array sein");
  }
  if (value.items !== undefined &&
      (!Array.isArray(value.items) ||
       !value.items.every((item) => typeof item === "string" || (item && typeof item === "object" && !Array.isArray(item))))) {
    error(`${location}.items`, "muss ein Array aus Strings oder Eintragsobjekten sein");
  }
  if (value.tables !== undefined) {
    if (!Array.isArray(value.tables)) {
      error(`${location}.tables`, "muss ein Array sein");
    } else {
      value.tables.forEach((table, index) => {
        const tableLocation = `${location}.tables[${index}]`;
        if (!table || !Array.isArray(table.headers) || !table.headers.length || !table.headers.every(text) ||
            !Array.isArray(table.rows) || !table.rows.every((row) => Array.isArray(row) &&
              row.length === table.headers.length && row.every((cell) => typeof cell === "string"))) {
          error(tableLocation, "hat keine valide headers/rows-Struktur");
        }
      });
    }
  }
  inspectStrings(value, location);
}

const sandbox = {
  console: {
    log() {},
    warn() {},
    error() {}
  }
};
sandbox.window = sandbox;
vm.createContext(sandbox);

function load(file) {
  const source = fs.readFileSync(file, "utf8");
  vm.runInContext(source, sandbox, { filename: file });
}

const curriculumFile = path.join(root, "curriculum-b2c1.js");
try {
  load(curriculumFile);
} catch (cause) {
  error("curriculum-b2c1.js", `konnte nicht geladen werden: ${cause.message}`);
}

const files = fs.readdirSync(root)
  .filter((file) => /^(?:p|anhang-).*\.js$/i.test(file) && file !== path.basename(__filename))
  .sort((a, b) => a.localeCompare(b, "de"));

sandbox.B2C1_PACKS = Array.isArray(sandbox.B2C1_PACKS) ? sandbox.B2C1_PACKS : [];
const packFiles = new Map();
for (const file of files) {
  const before = sandbox.B2C1_PACKS.length;
  try {
    load(path.join(root, file));
    sandbox.B2C1_PACKS.slice(before).forEach((pack) => packFiles.set(pack, file));
  } catch (cause) {
    error(file, `konnte nicht geladen werden: ${cause.message}`);
  }
}

const moduleIds = new Set((sandbox.B2C1_MODULES || []).map((item) => item.id));
const chapterIds = new Set((sandbox.B2C1_MODULES || []).flatMap((item) =>
  (item.subtopics || []).map((subtopic) => subtopic.id)));
const anhangIds = new Set((sandbox.B2C1_ANHANG_INDEX || []).map((item) => item.id));
const overrideOwners = new Map();
const packIds = new Set();
const summaries = [];
let readyPartnerseiten = 0;
let readyAnhang = 0;

for (const pack of sandbox.B2C1_PACKS) {
  const source = packFiles.get(pack) || "(unbekannt)";
  const location = `Pack ${pack && pack.id ? pack.id : "?"} (${source})`;
  inspectStrings(pack, location);
  if (!pack || typeof pack !== "object" || Array.isArray(pack)) {
    error(location, "Pack muss ein Objekt sein");
    continue;
  }
  if (!text(pack.id)) {
    error(location, "id muss nicht leer sein");
  } else if (packIds.has(pack.id)) {
    error(`${location}.id`, "Pack-ID ist doppelt");
  } else {
    packIds.add(pack.id);
  }

  const chapterSummaries = [];
  let readyCount = 0;
  Object.entries(pack.chapters || {}).forEach(([subId, chapter]) => {
    const chapterLocation = `${location}.${subId}`;
    if (!chapterIds.has(subId)) error(`${chapterLocation}`, "unbekannte Kapitel-ID");
    if (overrideOwners.has(subId)) {
      error(chapterLocation, `Kapitel wird bereits von ${overrideOwners.get(subId)} überschrieben`);
    } else {
      overrideOwners.set(subId, location);
    }
    const eligible = chapter && (chapter.status === "ready" || chapter.theory || chapter.bank);
    const counts = { mc: 0, gap: 0, words: 0 };
    const correctCounts = {};
    if (!chapter || typeof chapter !== "object" || Array.isArray(chapter)) {
      error(chapterLocation, "Kapitel muss ein Objekt sein");
    } else if (eligible) {
      validateTheory(chapter.theory, `${chapterLocation}.theory`);
      if (!Array.isArray(chapter.bank) || chapter.bank.length < minBank) {
        error(`${chapterLocation}.bank`, `mindestens ${minBank} Fragen erforderlich`);
      } else {
        const prompts = new Set();
        chapter.bank.forEach((question, index) => {
          const type = validateQuestion(question, index, `${chapterLocation}.bank`, prompts);
          if (counts[type] !== undefined) counts[type] += 1;
          if (type === "mc" && Number.isInteger(question.correct)) {
            correctCounts[question.correct] = (correctCounts[question.correct] || 0) + 1;
          }
        });
        const mcCount = counts.mc;
        Object.entries(correctCounts).forEach(([index, count]) => {
          if (mcCount >= 4 && count / mcCount > 0.5) {
            warning(chapterLocation, `correct=${index} dominiert mit ${count}/${mcCount}`);
          }
        });
      }
    }
    if (chapter && chapter.status === "ready") readyCount += 1;
    chapterSummaries.push({
      id: subId,
      status: chapter && chapter.status || "—",
      questions: Array.isArray(chapter && chapter.bank) ? chapter.bank.length : 0,
      mc: counts.mc,
      gap: counts.gap,
      words: counts.words,
      correct: Object.keys(correctCounts).sort().map((key) => `${key}:${correctCounts[key]}`).join(" ")
    });
  });

  Object.entries(pack.partnerseiten || {}).forEach(([moduleId, value]) => {
    const itemLocation = `${location}.partnerseiten.${moduleId}`;
    if (!moduleIds.has(moduleId)) error(itemLocation, "unbekannte Modul-ID");
    validatePartnerseite(value, itemLocation);
    if (value && typeof value === "object" && !Array.isArray(value) &&
        (Array.isArray(value.prompts) && value.prompts.length ||
         Array.isArray(value.redemittel) && value.redemittel.length)) {
      readyPartnerseiten += 1;
    }
  });

  Object.entries(pack.anhang || {}).forEach(([anhangId, value]) => {
    const itemLocation = `${location}.anhang.${anhangId}`;
    if (!anhangIds.has(anhangId)) error(itemLocation, "unbekannte Anhang-ID");
    validateAnhang(value, itemLocation);
    if (value && typeof value === "object" && !Array.isArray(value) &&
        ["intro", "notes", "tables", "items"].some((key) => Array.isArray(value[key])
          ? value[key].length > 0
          : text(value[key]))) {
      readyAnhang += 1;
    }
  });

  if (pack.moduleId && !moduleIds.has(pack.moduleId)) error(`${location}.moduleId`, "unbekannte Modul-ID");
  if (pack.subId && !chapterIds.has(pack.subId)) error(`${location}.subId`, "unbekannte Kapitel-ID");
  if (pack.anhangId && !anhangIds.has(pack.anhangId)) error(`${location}.anhangId`, "unbekannte Anhang-ID");

  summaries.push({ source, packId: pack.id || "?", ready: `${readyCount}/88`, chapters: chapterSummaries });
}

console.log(`B2/C1 Validierung: ${files.length} Pack-Dateien, Mindestbank ${minBank}`);
console.table(summaries.map(({ source, packId, ready }) => ({
  Datei: source,
  Pack: packId,
  "bereit/88": ready,
  Fehler: errors.filter((item) => item.includes(`Pack ${packId} (`)).length,
  Warnungen: warnings.filter((item) => item.includes(`Pack ${packId} (`)).length
})));
for (const summary of summaries) {
  console.log(`\n${summary.packId} Kapitel:`);
  console.table(summary.chapters);
}
console.log(`\nBereite Partnerseiten: ${readyPartnerseiten} · Bereite Anhang-Einträge: ${readyAnhang}`);
console.log(`Warnungen: ${warnings.length} · Fehler: ${errors.length}`);
warnings.forEach((item) => console.log(`WARNUNG ${item}`));
errors.forEach((item) => console.log(`FEHLER ${item}`));
process.exitCode = errors.length ? 1 : 0;

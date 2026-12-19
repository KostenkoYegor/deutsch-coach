(function (root, factory) {
  "use strict";
  const api = factory();
  if (root) root.LernpfadMap = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const PALETTES = [
    { key: "pitch", name: "Pitch Green", banner: "#2E8500", bannerLow: "#1E5C00", accent: "#58CC02", accentLow: "#3D9A00" },
    { key: "stadium", name: "Stadium Teal", banner: "#007A62", bannerLow: "#005746", accent: "#00B894", accentLow: "#00866B" },
    { key: "floodlight", name: "Floodlight Blue", banner: "#0B74B8", bannerLow: "#075285", accent: "#1CB0F6", accentLow: "#0E85BE" },
    { key: "indigo", name: "Matchday Indigo", banner: "#6342D6", bannerLow: "#492BA8", accent: "#8A6BFF", accentLow: "#5F40D1" },
    { key: "derby", name: "Derby Orange", banner: "#C4510C", bannerLow: "#943B06", accent: "#F27E24", accentLow: "#C45E12" },
    { key: "cup", name: "Cup Amber", banner: "#AD6200", bannerLow: "#7E4700", accent: "#F5A623", accentLow: "#C47E0C" }
  ];

  const FUTURE_DINO_POSES = [
    "assets/dino-coach.png",
    "assets/dino-juggle.png",
    "assets/dino-keeper.png",
    "assets/dino-chill.png",
    "assets/dino-lying.png",
    "assets/dino-trophy.png"
  ];

  const ICONS = {
    lesson: '<path d="M6 4.5h12v15H6z"/><path d="M9 9h6M9 13h6M9 17h4"/>',
    rules: '<path d="M5 4h14v16H5z"/><path d="M8 8h8M8 12h8M8 16h5"/><path d="m14 2 2 2 2-2"/>',
    check: '<path d="m6 12 4 4 8-9"/>',
    star: '<path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
    arrow: '<path d="m7 6 6 6-6 6M13 6l6 6-6 6"/>',
    ball: '<circle cx="12" cy="12" r="9"/><path d="m12 7 3 2-1 4h-4L9 9zM12 7l-.2-3M9 9 6 8M10 13l-2 3M14 13l3 3M15 9l3-1"/>',
    whistle: '<path d="M5 13h8l3-4 4 2-3 7H9a4 4 0 0 1-4-5Z"/><path d="M12 8 9 5M16 7l1-3"/><circle cx="8" cy="14" r="2"/>',
    board: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h2M14 12h2M8 16h8M12 16V8"/>',
    dumbbell: '<path d="M7 12h10M3 9v6M6 7v10M18 7v10M21 9v6"/>',
    lightning: '<path d="m13 2-8 11h6l-1 9 9-12h-6z"/>',
    trophy: '<path d="M7 4h10v5c0 4-2 6-5 6s-5-2-5-6zM7 6H3v2c0 3 2 5 5 5M17 6h4v2c0 3-2 5-5 5M12 15v5M8 21h8"/>'
  };
  const LESSON_ICONS = ["ball", "star", "whistle", "board", "lesson", "dumbbell", "lightning", "trophy"];

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function classKey(grade) {
    const key = String(grade).toLowerCase();
    if (["b2c1", "b2/c1"].includes(key)) return "b2c1";
    return ["kl6", "k6", "6"].includes(key) ? "k6" : "k7";
  }

  function pathChestId(grade, moduleId) {
    return `${classKey(grade)}:${String(moduleId || "")}`;
  }

  function getSOffset(index, viewportWidth) {
    const width = Math.max(320, Number(viewportWidth) || 1440);
    const amplitude = width <= 440 ? 48 : width <= 900 ? 64 : 92;
    const pattern = [0, 0.62, 1, 0.05, -0.78, -0.08];
    const raw = pattern[Math.abs(Number(index) || 0) % pattern.length] * amplitude;
    return Math.max(-amplitude, Math.min(amplitude, Math.round(raw)));
  }

  function chooseDinoPose(stageIndex, options) {
    const opts = options || {};
    if (opts.active) return "assets/dino-active.png";
    if (opts.complete) return "assets/dino-trophy.png";
    const available = FUTURE_DINO_POSES.filter((asset) => asset !== opts.previousAsset);
    const thematic = opts.hasDueMistakes ? "assets/dino-keeper.png" : null;
    if (thematic && thematic !== opts.previousAsset) return thematic;
    return available[Math.abs(Number(stageIndex) || 0) % available.length] || FUTURE_DINO_POSES[0];
  }

  function buildPathModel(modules, input) {
    const state = input && typeof input === "object" ? input : {};
    const grade = classKey(state.grade);
    const defaultRounds = Math.max(1, Number(state.trainingsPerSubtopic) || 30);
    const counts = state.completedCounts && typeof state.completedCounts === "object" ? state.completedCounts : {};
    const targetRounds = state.targetRounds && typeof state.targetRounds === "object" ? state.targetRounds : {};
    const plannedSubIds = new Set(Array.isArray(state.plannedSubIds) ? state.plannedSubIds.map(String) : []);
    const dueSubIds = new Set(Array.isArray(state.dueSubIds) ? state.dueSubIds.map(String) : []);
    const claimed = new Set(Array.isArray(state.claimedPathChests) ? state.claimedPathChests.map(String) : []);
    const flat = [];
    const stages = [];

    for (const [moduleIndex, module] of (Array.isArray(modules) ? modules : []).entries()) {
      const lessons = (Array.isArray(module.subtopics) ? module.subtopics : []).map((sub, subtopicIndex) => {
        const rounds = Math.max(1, Math.round(Number(targetRounds[sub.id]) || Number(sub.targetRounds) || defaultRounds));
        const count = Math.max(0, Math.min(rounds, Number(counts[sub.id]) || 0));
        const planned = plannedSubIds.has(String(sub.id)) || sub.status === "planned" ||
          (grade === "b2c1" && sub.status !== "ready");
        return {
          type: "lesson",
          id: String(sub.id),
          moduleId: String(module.id),
          moduleIndex,
          subtopicIndex,
          step: subtopicIndex + 1,
          title: String(sub.title || ""),
          subtitle: String(sub.subtitle || sub.focus || ""),
          example: String(sub.example || sub.theory?.examples?.[0]?.ok || ""),
          completedCount: count,
          progress: count / rounds,
          targetRounds: rounds,
          planned,
          mastered: !planned && count >= rounds,
          due: dueSubIds.has(String(sub.id)),
          active: false,
          directStart: false,
          x: getSOffset(flat.length + subtopicIndex, Number(state.viewportWidth) || 1440)
        };
      });
      const complete = lessons.length > 0 && lessons.every((lesson) => !lesson.planned && lesson.mastered);
      const started = lessons.some((lesson) => lesson.completedCount > 0);
      const stage = {
        id: String(module.id),
        index: moduleIndex,
        number: moduleIndex + 1,
        title: String(module.title || ""),
        subtitle: String(module.subtitle || module.goal || ""),
        palette: PALETTES[moduleIndex % PALETTES.length],
        lessons,
        masteredCount: lessons.filter((lesson) => lesson.mastered).length,
        totalCount: lessons.length,
        complete,
        started,
        hasDueMistakes: lessons.some((lesson) => lesson.due),
        active: false,
        chestId: pathChestId(grade, module.id),
        chestClaimed: claimed.has(pathChestId(grade, module.id))
      };
      stages.push(stage);
      flat.push(...lessons);
    }

    const activeLesson = flat.find((lesson) => !lesson.planned && !lesson.mastered) || null;
    if (activeLesson) {
      activeLesson.active = true;
      const activeStage = stages[activeLesson.moduleIndex];
      activeStage.active = true;
    }
    for (const stage of stages) {
      const first = stage.lessons[0];
      if (first && !first.planned && !stage.started && !stage.active) first.directStart = true;
    }

    let previousAsset = null;
    for (const stage of stages) {
      stage.dinoAsset = chooseDinoPose(stage.index, {
        active: stage.active,
        complete: stage.complete,
        hasDueMistakes: stage.hasDueMistakes,
        previousAsset
      });
      previousAsset = stage.dinoAsset;
      const active = stage.lessons.find((lesson) => lesson.active);
      stage.dinoSide = active ? (active.x > 0 ? "left" : "right") : stage.index % 2 === 0 ? "left" : "right";
    }

    return {
      grade,
      gradeLabel: grade === "k6" ? "Klasse 6" : grade === "b2c1" ? "B2/C1" : "Klasse 7",
      classNumber: grade === "k6" ? "6" : grade === "b2c1" ? "B2/C1" : "7",
      stages,
      lessons: flat,
      activeLesson,
      activeStage: activeLesson ? stages[activeLesson.moduleIndex] : null,
      allComplete: flat.length > 0 && flat.every((lesson) => lesson.mastered)
    };
  }

  function iconSvg(name, className) {
    return `<svg class="${className || "lp-icon"}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.lesson}</svg>`;
  }

  function progressSvg(progress) {
    const circumference = 150.8;
    const offset = circumference * (1 - Math.max(0, Math.min(1, Number(progress) || 0)));
    return `<svg class="lp-progress-ring" viewBox="0 0 56 56" aria-hidden="true">
      <circle class="lp-progress-track" cx="28" cy="28" r="24"/>
      <circle class="lp-progress-value" cx="28" cy="28" r="24" stroke-dasharray="${circumference}" stroke-dashoffset="${offset}"/>
    </svg>`;
  }

  function renderDino(stage) {
    const className = stage.dinoAsset.endsWith("dino-lying.png") ? " is-lying" : "";
    return `<figure class="lp-dino lp-dino-${stage.dinoSide} ${stage.active ? "is-active" : stage.complete ? "is-complete" : "is-future"}${className}" aria-hidden="true">
      <img src="${escapeHtml(stage.dinoAsset)}" width="${stage.dinoAsset.endsWith("dino-lying.png") ? "215" : "170"}" height="185" loading="${stage.active ? "eager" : "lazy"}" decoding="async" onerror="this.hidden=true;this.parentElement.style.display='none'">
      <span class="lp-dino-shadow"></span>
    </figure>`;
  }

  function renderLesson(lesson, stage) {
    const status = lesson.planned ? "planned" : lesson.mastered ? "mastered" : lesson.active ? "active" : lesson.completedCount > 0 ? "progress" : "new";
    const bubble = lesson.planned ? "" : lesson.active ? "Anstoß" : lesson.directStart ? "Direkt starten?" : "";
    const accent = stage.palette.accent;
    const accentLow = stage.palette.accentLow;
    return `<div class="lp-node-row" style="--lp-x:${lesson.x}px;--lp-stage-accent:${accent};--lp-stage-low:${accentLow}">
      ${bubble ? `<span class="lp-node-bubble ${lesson.active ? "is-active" : "is-direct"}">${bubble}</span>` : ""}
      <button type="button" class="lp-node lp-node-${status} ${lesson.directStart ? "lp-node-direct is-direct" : ""}" data-sub-id="${escapeHtml(lesson.id)}" aria-label="${escapeHtml(`${lesson.title}, ${lesson.planned ? "in Vorbereitung" : lesson.mastered ? "gemeistert" : "Lernknoten öffnen"}`)}" onclick="openLernpfadNode(event,'${escapeHtml(lesson.id)}')" style="--lp-node-accent:${lesson.directStart ? accent : ""};--lp-node-low:${lesson.directStart ? accentLow : ""}">
        ${lesson.completedCount > 0 && !lesson.mastered ? progressSvg(lesson.progress) : ""}
        <span class="lp-node-face">${lesson.mastered ? iconSvg("star", "lp-node-icon") : lesson.directStart ? iconSvg("arrow", "lp-node-icon") : iconSvg(LESSON_ICONS[lesson.subtopicIndex % LESSON_ICONS.length], "lp-node-icon")}</span>
        ${lesson.due ? '<span class="lp-node-weak" title="Fehler heute fällig"></span>' : ""}
      </button>
      <span class="lp-node-title" lang="de">${escapeHtml(lesson.title)}</span>
    </div>`;
  }

  function renderStage(stage, options) {
    const rulesDisabled = !stage.lessons.length;
    const chestReady = stage.complete && !stage.chestClaimed;
    const next = options.nextStage;
    const palette = stage.palette;
    return `${options.index > 0 ? `<div class="lp-stage-divider"><span>Nächste Etappe: ${escapeHtml(stage.title)}</span></div>` : ""}
    <section class="lp-stage" id="path-stage-${escapeHtml(stage.id)}" style="--lp-banner:${palette.banner};--lp-banner-low:${palette.bannerLow};--lp-accent:${palette.accent};--lp-accent-low:${palette.accentLow}" data-module-id="${escapeHtml(stage.id)}">
      <header class="lp-stage-banner">
        <button type="button" class="lp-overview-btn" onclick="openLernpfadOverview()">${iconSvg("lesson", "lp-small-icon")}<span>Etappen-Übersicht</span></button>
        <div class="lp-stage-heading">
          <span>ETAPPE ${stage.number} · ${options.grade === "b2c1" ? "B2/C1" : `KL. ${escapeHtml(options.classNumber)}`}</span>
          <div><h2>${escapeHtml(stage.title)}</h2><b>${stage.masteredCount}/${stage.totalCount}</b></div>
          ${stage.subtitle ? `<p>${escapeHtml(stage.subtitle)}</p>` : ""}
        </div>
        <button type="button" class="lp-rules-pill" onclick="openLernpfadRules('${escapeHtml(stage.id)}')" ${rulesDisabled ? "disabled" : ""}>${iconSvg("rules", "lp-small-icon")}<span>Regeln</span></button>
      </header>
      <div class="lp-track">
        ${renderDino(stage)}
        ${stage.lessons.map((lesson, index) => `
          ${renderLesson(lesson, stage)}
          ${index === 0 && stage.lessons.length > 1 ? `<button type="button" class="lp-rules-node" onclick="openLernpfadRules('${escapeHtml(stage.id)}','${escapeHtml(lesson.id)}')" aria-label="Regeln zu ${escapeHtml(lesson.title)} öffnen">${iconSvg("rules", "lp-node-icon")}<span>Regeln</span></button>` : ""}
        `).join("")}
        <button type="button" class="lp-chest ${chestReady ? "is-ready" : stage.chestClaimed ? "is-claimed" : "is-locked"}" data-chest-id="${escapeHtml(stage.chestId)}" onclick="claimLernpfadChest(event,'${escapeHtml(stage.id)}')" ${stage.complete ? "" : 'aria-disabled="true"'} aria-label="${stage.chestClaimed ? "Etappen-Bonus bereits erhalten" : chestReady ? "Etappen-Bonus mit 15 XP öffnen" : "Etappen-Bonus gesperrt"}">
          <span class="lp-chest-glow"></span>
          <svg class="lp-chest-svg" viewBox="0 0 92 72" fill="none" aria-hidden="true">
            <path class="lp-chest-lid" d="M11 28c0-14 9-22 22-22h26c13 0 22 8 22 22v8H11v-8Z"/>
            <path class="lp-chest-base" d="M11 31h70v29a7 7 0 0 1-7 7H18a7 7 0 0 1-7-7V31Z"/>
            <path class="lp-chest-band" d="M40 7h12v60H40zM11 31h70v12H11z"/>
            <path class="lp-chest-lock" d="M38 39h16v15H38z"/>
            <circle class="lp-chest-key" cx="46" cy="46" r="3"/>
          </svg>
          <span class="lp-chest-label">${stage.chestClaimed ? "Etappen-Bonus erhalten" : "Etappen-Bonus"}</span>
        </button>
        <button type="button" class="lp-cup ${stage.complete ? "is-earned" : ""}" onclick="showLernpfadStageStats('${escapeHtml(stage.id)}')" aria-label="Etappen-Statistik ${escapeHtml(stage.title)}">
          <svg viewBox="0 0 72 72" fill="none" aria-hidden="true"><path d="M21 9h30v10c0 13-6 22-15 22S21 32 21 19V9Z"/><path d="M21 15H10c0 14 6 20 18 20M51 15h11c0 14-6 20-18 20M36 41v13M24 63h24M29 54h14v9H29z"/></svg>
          <span>${stage.complete ? "Etappe geschafft!" : "Pokal"}</span>
        </button>
        ${stage.active ? "" : `<span class="lp-next-label">${next ? escapeHtml(next.title) : "Saison abgeschlossen"}</span>`}
      </div>
    </section>`;
  }

  function renderMap(model) {
    const activeId = model.activeLesson && model.activeLesson.id;
    return `<div class="lp-season-map" data-active-sub-id="${escapeHtml(activeId || "")}">
      ${model.stages.map((stage, index) => renderStage(stage, {
        index,
        grade: model.grade,
        classNumber: model.classNumber,
        nextStage: model.stages[index + 1] || null
      })).join("")}
    </div>`;
  }

  function renderOverview(model) {
    return `<div class="lp-overview-card" role="dialog" aria-modal="true" aria-labelledby="lp-overview-title">
      <button type="button" class="lp-layer-close" onclick="closeLernpfadLayer()" aria-label="Schließen">✕</button>
      <span class="lp-layer-kicker">${model.grade === "b2c1" ? "B2/C1" : `Klasse ${escapeHtml(model.classNumber)}`} · Saison-Spielplan</span>
      <h2 id="lp-overview-title">Etappen-Übersicht</h2>
      <div class="lp-overview-list">${model.stages.map((stage) => `
        <button type="button" class="${stage.active ? "is-current" : ""}" onclick="jumpToLernpfadStage('${escapeHtml(stage.id)}')">
          <span style="--lp-dot:${stage.palette.accent}">${stage.number}</span>
          <div><strong>${escapeHtml(stage.title)}</strong><small>${stage.masteredCount}/${stage.totalCount} gemeistert</small></div>
          ${stage.active ? "<b>Aktuell</b>" : ""}
        </button>`).join("")}</div>
    </div>`;
  }

  return {
    PALETTES,
    FUTURE_DINO_POSES,
    classKey,
    pathChestId,
    getSOffset,
    chooseDinoPose,
    buildPathModel,
    renderMap,
    renderOverview,
    escapeHtml
  };
});

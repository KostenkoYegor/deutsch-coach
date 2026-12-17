(function () {
  "use strict";

  let canvas = null;
  let context = null;
  let frame = 0;
  let lastFrame = 0;
  let observer = null;
  let sceneTime = 0;
  let bounce = 0;
  let ballKick = 0;
  let particles = [];
  let activeArenaTab = "kabine";
  let activeLockerTab = "kits";
  const ballImage = new Image();
  const crestImage = new Image();
  let ballReady = false;
  let crestReady = false;
  ballImage.onload = () => { ballReady = true; drawScene(performance.now()); };
  crestImage.onload = () => { crestReady = true; drawScene(performance.now()); };
  ballImage.onerror = () => { ballReady = false; drawScene(performance.now()); };
  crestImage.onerror = () => { crestReady = false; drawScene(performance.now()); };
  ballImage.src = "assets/ball-classic.png";
  crestImage.src = "assets/club-crest.png";

  const stadiumNames = ["Bolzplatz", "Vereinsplatz", "Stadtstadion", "Bundesliga-Arena", "Meister-Arena"];
  const skillNames = { technik: "Technik", schuss: "Schuss", ausdauer: "Ausdauer" };

  function currentState() {
    return typeof appState !== "undefined" ? appState : null;
  }

  function saveDinoChange() {
    DinoCore.migrateDino(currentState().xp, currentState().dino);
    appState.dino.updatedAt = Date.now();
    saveState(true);
    updateDinoNotifications();
  }

  window.openDinoArena = function (tab = "kabine") {
    activeTab = "arena";
    activeArenaTab = ["kabine", "leagues", "games"].includes(tab) ? tab : "kabine";
    document.querySelectorAll(".side-nav-item, .mobile-nav-item").forEach((item) =>
      item.classList.toggle("active", item.dataset.tab === "arena"));
    stopLoop();
    renderArena(document.getElementById("main-view"));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  function renderArena(container) {
    if (!container) return;
    const state = currentState();
    if (!state) return;
    state.dino = DinoCore.migrateDino(state.xp, state.dino);
    container.innerHTML = `
      <section class="arena-shell">
        <div class="section-head-card arena-heading">
          <div><span class="arena-eyebrow">DANIELS CLUB</span><h1 class="page-heading">Dino-Arena</h1><p class="page-sub">Dino #8 · ${DinoCore.ovr(state.dino)} OVR · ${DinoCore.availableXP(state.xp, state.dino.spentXP).toLocaleString("de-DE")} XP Transferbudget</p></div>
          <div class="arena-live-badge">● LIVE</div>
        </div>
        <div class="arena-stage-wrap">
          <canvas id="dino-arena-canvas" aria-label="Dino spielt mit einem Fußball im Stadion"></canvas>
          <button type="button" class="arena-kick-btn" id="arena-kick-btn" onclick="DinoArena.kick()">⚽ Anstoß</button>
          <span class="arena-speech" id="arena-speech">Anstoß! Bereit?</span>
          <div class="arena-canvas-label"><img src="assets/club-crest.png" alt="" onerror="this.style.display='none'"> ${stadiumNames[DinoCore.STADIUMS.findIndex((item) => item.id === state.dino.equipped.stadium)] || "Bolzplatz"}</div>
        </div>
        <nav class="arena-tabs" aria-label="Dino-Arena Bereiche">
          ${arenaTabButton("kabine", "Kabine")}
          ${arenaTabButton("leagues", "Ligen & Pokale")}
          ${arenaTabButton("games", "Spiele")}
        </nav>
        <div id="arena-tab-content">${renderArenaTab()}</div>
      </section>`;
    canvas = document.getElementById("dino-arena-canvas");
    context = canvas && canvas.getContext("2d");
    if (observer) observer.disconnect();
    observer = new ResizeObserver(resizeCanvas);
    observer.observe(canvas);
    canvas.addEventListener("pointerdown", kick);
    resizeCanvas();
    startLoop();
    updateDinoNotifications();
  }

  function arenaTabButton(id, title) {
    const dot = (id === "kabine" && hasKabineNotification()) || (id === "leagues" && currentState().dino.unseenRewards.length);
    return `<button type="button" class="arena-tab ${activeArenaTab === id ? "active" : ""}" onclick="DinoArena.setTab('${id}')">${title}${dot ? '<i class="nav-notification-dot"></i>' : ""}</button>`;
  }

  function renderArenaTab() {
    if (activeArenaTab === "leagues") {
      acknowledgeRewards();
      return renderLeagues();
    }
    if (activeArenaTab === "games") return renderGames();
    acknowledgeAffordable();
    return renderLocker();
  }

  function acknowledgeAffordable() {
    if (activeArenaTab !== "kabine") return;
    if (DinoCore.markAffordableSeen(currentState())) saveState(true);
  }

  function acknowledgeRewards() {
    if (!currentState().dino.unseenRewards.length) return;
    currentState().dino.unseenRewards = [];
    saveDinoChange();
  }

  function renderLocker() {
    const categories = [
      ["kits", "Trikots"], ["balls", "Bälle"], ["accessories", "Style"],
      ["stadiums", "Stadion"], ["skills", "Skills"], ["extras", "Extras"]
    ];
    return `<div class="locker-panel">
      <div class="locker-subtabs">${categories.map(([id, label]) =>
        `<button type="button" class="${activeLockerTab === id ? "active" : ""}" onclick="DinoArena.setLockerTab('${id}')">${label}</button>`).join("")}</div>
      <div class="shop-grid">${renderShopItems(activeLockerTab)}</div>
    </div>`;
  }

  function masteredSrsCount() {
    return Object.values(currentState().mistakes || {}).filter((item) =>
      item && (item.stage === "mastered" || item.correctStreak >= 4)).length;
  }

  function withRewardContext() {
    return { ...currentState(), masteredSrsErrors: masteredSrsCount() };
  }

  function renderShopItems(group) {
    const state = currentState();
    const dino = state.dino;
    const budget = DinoCore.availableXP(state.xp, dino.spentXP);
    if (group === "skills") {
      return ["technik", "schuss", "ausdauer"].map((skill) => {
        const level = dino.skills[skill];
        const cost = DinoCore.SKILL_COSTS[level - 1];
        const canBuy = level < 10 && budget >= cost;
        return `<article class="shop-card skill-card"><span class="shop-card-kicker">Level ${level} / 10</span><h3>${skillNames[skill]}</h3><div class="skill-pips">${Array.from({ length: 10 }, (_, index) => `<i class="${index < level ? "filled" : ""}"></i>`).join("")}</div><p>${level === 10 ? "Maximum erreicht" : `${cost} XP · nächstes Level`}</p><button type="button" class="duo-btn ${canBuy ? "btn-green" : "btn-outline"}" ${level === 10 ? "disabled" : ""} onclick="${canBuy ? `DinoArena.buySkill('${skill}')` : "switchTab('lernpfad')"}">${level === 10 ? "Maximal" : canBuy ? "Verbessern" : "XP im Lernpfad sammeln →"}</button></article>`;
      }).join("");
    }
    if (group === "extras") {
      const active = dino.streakFreeze.count >= 1;
      return `<article class="shop-card shop-card-wide"><div class="shop-icon">🎟️</div><span class="shop-card-kicker">Extras</span><h3>der Spielfrei-Joker <button type="button" class="audio-mini-btn" onclick="speakGermanWord('der Spielfrei-Joker')" aria-label="der Spielfrei-Joker vorlesen">🔊</button></h3><p>Schützt eine Serie bei genau einem verpassten Tag. Höchstens 1 aktiv.</p><button type="button" class="duo-btn ${active ? "btn-outline" : budget >= 200 ? "btn-green" : "btn-outline"}" ${active ? "disabled" : ""} onclick="${!active && budget >= 200 ? "DinoArena.buyJoker()" : "switchTab('lernpfad')"}">${active ? "Aktiv (1/1)" : budget >= 200 ? "200 XP kaufen" : "XP im Lernpfad sammeln →"}</button></article>`;
    }
    const list = DinoCore.CATALOG[group] || [];
    const equippedKey = group === "kits" ? "kit" : group === "balls" ? "ball" : group === "stadiums" ? "stadium" : "accessory";
    return list.map((item) => {
      const unlocked = dino.unlocked[group].includes(item.id);
      const equipped = dino.equipped[equippedKey] === item.id;
      const contextual = withRewardContext();
      const free = (item.freeAtStreak && state.streak >= item.freeAtStreak) || (item.freeAtMastered && masteredSrsCount() >= item.freeAtMastered);
      const affordable = unlocked || free || (Number.isFinite(item.price) && budget >= item.price);
      const preview = renderItemPreview(group, item);
      const requirement = item.freeAtStreak ? `kostenlos ab ${item.freeAtStreak} Tagen Serie` : item.freeAtMastered ? "kostenlos nach 10 gemeisterten SRS-Fehlern" : "";
      const priceText = unlocked ? "Freigeschaltet" : free ? "Jetzt kostenlos" : Number.isFinite(item.price) ? `${item.price} XP` : requirement;
      return `<article class="shop-card ${equipped ? "is-equipped" : ""}">
        ${preview}<span class="shop-card-kicker">${item.rarity || (group === "stadiums" ? "Arena" : "Ausrüstung")}</span>
        <h3>${escapeHtml(item.label)}: ${escapeHtml(item.name)} <button type="button" class="audio-mini-btn" onclick="speakGermanWord('${escapeHtml(item.label)} ${escapeHtml(item.name)}')" aria-label="Bezeichnung vorlesen">🔊</button></h3>
        ${requirement ? `<p>${requirement}${Number.isFinite(item.price) ? ` · oder ${item.price} XP` : ""}</p>` : ""}
        <p>${priceText}</p>
        <button type="button" class="duo-btn ${equipped ? "btn-outline" : affordable ? "btn-green" : "btn-outline"}" ${equipped ? "disabled" : ""}
          onclick="${equipped ? "" : affordable ? `DinoArena.buyItem('${group}','${item.id}',${free})` : "switchTab('lernpfad')"}">
          ${equipped ? "Im Einsatz" : unlocked ? "Anziehen" : affordable ? "Freischalten" : "XP im Lernpfad sammeln →"}
        </button>
      </article>`;
    }).join("");
  }

  function renderItemPreview(group, item) {
    if (group === "balls" && item.image) return `<div class="shop-preview ball-preview"><img src="${item.image}" alt="" onerror="this.replaceWith(document.createTextNode('⚽'))"></div>`;
    if (group === "kits") return `<div class="shop-preview kit-preview" style="--kit-primary:${item.colors.primary};--kit-secondary:${item.colors.secondary};--kit-trim:${item.colors.trim}"><i class="kit-shirt"></i>${item.id === "home-8" ? '<img src="assets/club-crest.png" alt="" onerror="this.style.display=\'none\'">' : ""}<b>8</b></div>`;
    if (group === "balls") return `<div class="shop-preview ball-preview" style="--ball-color:${item.color || "#38bdf8"}">⚽</div>`;
    if (group === "stadiums") return `<div class="shop-preview stadium-preview stadium-${item.id}"><i></i><b>▥</b></div>`;
    return `<div class="shop-preview accessory-preview">${({ cap: "🧢", sunglasses: "🕶️", boots: "🥾", captain: "🟠", crown: "👑" })[item.id] || "🏅"}</div>`;
  }

  function renderLeagues() {
    const state = currentState();
    const tier = DinoCore.currentLeagueTier(state.xp);
    const stars = DinoCore.championStars(state.xp);
    return `<section class="league-section">
      <div class="league-hero"><div><span class="player-rarity">Aktuelle Liga</span><h2>${DinoCore.LEAGUES[tier].name}</h2><p>${state.xp.toLocaleString("de-DE")} Gesamt-XP · ${DinoCore.availableXP(state.xp, state.dino.spentXP).toLocaleString("de-DE")} verfügbar</p></div><strong>${stars ? "★".repeat(stars) : "⚽"}</strong></div>
      <div class="league-road">${DinoCore.LEAGUES.map((league) => `<article class="${tier >= league.tier ? "is-reached" : "is-locked"}"><span>${league.tier + 1}</span><div><b>${league.name}</b><small>${league.xp.toLocaleString("de-DE")} XP</small></div><i>${tier >= league.tier ? "✓" : "🔒"}</i></article>`).join("")}</div>
      <h3>Pokalschrank</h3><div class="trophy-shelf">${DinoCore.LEAGUES.slice(1).map((league) => {
        const won = state.dino.unlocked.trophies.includes(league.trophy);
        return `<article class="${won ? "is-earned" : "is-locked"}"><span>🏆</span><b>${league.trophy}</b><small>${won ? league.name : `ab ${league.xp.toLocaleString("de-DE")} XP`}</small><button type="button" class="audio-mini-btn" onclick="speakGermanWord('${escapeHtml(league.trophy)}')" aria-label="Pokalaussprache">🔊</button></article>`;
      }).join("")}</div>
    </section>`;
  }

  function renderGames() {
    return `<div class="arena-games-grid">
      <article class="arena-game-card"><span>🤹</span><h2>Jonglieren</h2><p>Technik entscheidet, wie kontrolliert Dino den Ball hält.</p><small>Persönlicher Rekord: ${currentState().dino.records.jugglingBest}</small><button type="button" class="duo-btn btn-outline" disabled>Stage 3B · bald</button></article>
      <article class="arena-game-card"><span>🥅</span><h2>Elfmeterschießen</h2><p><strong>${currentState().dino.bonusPenalties}</strong> Bonus-Schüsse</p><small>Ein abgeschlossener Trainingsround gibt +1.</small><button type="button" class="duo-btn btn-outline" disabled>Stage 3B · bald</button></article>
    </div>`;
  }

  function buyItem(group, id, free) {
    const state = currentState();
    const item = (DinoCore.CATALOG[group] || []).find((entry) => entry.id === id);
    if (!item) return;
    const unlocked = state.dino.unlocked[group].includes(id);
    if (!unlocked) {
      const canFree = free || DinoCore.isItemAffordable(item, withRewardContext());
      if (!canFree) return;
      if (!free) state.dino.spentXP += item.price;
      state.dino.unlocked[group].push(id);
    }
    const equippedKey = group === "kits" ? "kit" : group === "balls" ? "ball" : group === "stadiums" ? "stadium" : "accessory";
    state.dino.equipped[equippedKey] = id;
    saveDinoChange();
    playArenaSound("buy");
    bounce = 0.6;
    rerender();
  }

  function buySkill(skill) {
    const state = currentState();
    const level = state.dino.skills[skill];
    const cost = DinoCore.SKILL_COSTS[level - 1];
    if (level >= 10 || DinoCore.availableXP(state.xp, state.dino.spentXP) < cost) return;
    state.dino.spentXP += cost;
    state.dino.skills[skill] += 1;
    saveDinoChange();
    playArenaSound("skill");
    kick();
    rerender();
  }

  function buyJoker() {
    const state = currentState();
    if (state.dino.streakFreeze.count || DinoCore.availableXP(state.xp, state.dino.spentXP) < 200) return;
    state.dino.spentXP += 200;
    state.dino.streakFreeze.count = 1;
    saveDinoChange();
    playArenaSound("buy");
    rerender();
  }

  function rerender() {
    renderArena(document.getElementById("main-view"));
  }

  function resizeCanvas() {
    if (!canvas || !context) return;
    const box = canvas.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.round(box.width * ratio));
    canvas.height = Math.max(1, Math.round(box.height * ratio));
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    drawScene(performance.now());
  }

  function startLoop() {
    if (frame) return;
    lastFrame = performance.now();
    frame = requestAnimationFrame(loop);
  }

  function stopLoop() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
  }

  function loop(now) {
    frame = 0;
    if (activeTab !== "arena" || document.hidden || !canvas) return;
    const delta = Math.min(34, now - lastFrame);
    lastFrame = now;
    sceneTime += delta / 1000;
    bounce = Math.max(0, bounce - delta / 900);
    ballKick = Math.max(0, ballKick - delta / 780);
    particles.forEach((particle) => { particle.x += particle.vx * delta; particle.y += particle.vy * delta; particle.life -= delta; particle.vy += 0.002 * delta; });
    particles = particles.filter((particle) => particle.life > 0);
    drawScene(now);
    frame = requestAnimationFrame(loop);
  }

  function drawScene() {
    if (!canvas || !context) return;
    const w = canvas.getBoundingClientRect().width;
    const h = canvas.getBoundingClientRect().height;
    if (!w || !h) return;
    const dark = document.documentElement.classList.contains("dark") || document.body.classList.contains("dark-mode");
    const state = currentState();
    const dino = state ? state.dino : DinoCore.defaultDino();
    context.clearRect(0, 0, w, h);
    drawStadium(w, h, dark, dino);
    drawDino(w * 0.48, h * 0.69 - Math.sin(bounce * Math.PI) * h * 0.14, Math.min(w, h) / 410, dino, dark, sceneTime, ballKick > 0);
    drawBall(w * 0.63 + Math.sin(sceneTime * 1.7) * ballKick * 42, h * 0.79 - Math.sin(ballKick * Math.PI) * 90, Math.min(w, h) / 18, dino.equipped.ball, dark);
    particles.forEach((particle) => {
      context.globalAlpha = Math.max(0, particle.life / 700);
      context.fillStyle = particle.color;
      context.beginPath();
      context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      context.fill();
    });
    context.globalAlpha = 1;
  }

  function drawStadium(w, h, dark, dino) {
    const tier = Math.max(0, DinoCore.STADIUMS.findIndex((item) => item.id === dino.equipped.stadium));
    const sky = context.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, dark ? "#0B1026" : tier >= 3 ? "#2D7DB5" : "#6FD1F1");
    sky.addColorStop(1, dark ? "#241A45" : "#D8F5FF");
    context.fillStyle = sky;
    context.fillRect(0, 0, w, h);
    if (dark) {
      context.fillStyle = "rgba(255,255,255,.5)";
      for (let index = 0; index < 18; index += 1) context.fillRect((index * 97) % w, (index * 43) % (h * 0.38), 2, 2);
      context.fillStyle = "rgba(255,248,190,.05)";
      for (let index = 0; index < 3; index += 1) {
        context.beginPath();
        context.moveTo((index + 0.5) * w / 3, h * 0.09);
        context.lineTo(index * w / 3, h * 0.74);
        context.lineTo((index + 1) * w / 3, h * 0.74);
        context.closePath();
        context.fill();
      }
    } else {
      context.fillStyle = "rgba(255,255,255,.62)";
      for (let index = 0; index < 4; index += 1) {
        const x = ((index * 220 + sceneTime * (5 + index)) % (w + 160)) - 80;
        context.beginPath();
        context.ellipse(x, h * (0.13 + index * 0.04), 35, 12, 0, 0, Math.PI * 2);
        context.fill();
      }
    }
    const standY = h * (0.34 + Math.max(0, 2 - tier) * 0.04);
    context.fillStyle = dark ? "#25243A" : tier >= 3 ? "#334155" : "#A8A29E";
    context.beginPath();
    context.moveTo(0, standY);
    context.quadraticCurveTo(w / 2, standY - 28, w, standY);
    context.lineTo(w, h * 0.67);
    context.lineTo(0, h * 0.67);
    context.closePath();
    context.fill();
    context.fillStyle = dark ? "#F97316" : "#F27E24";
    for (let index = 0; index < 34; index += 1) {
      context.globalAlpha = 0.3 + ((index * 7) % 5) / 10;
      context.fillRect(8 + (index * 47) % Math.max(1, w - 16), standY + 22 + (index % 4) * 15, 6, 4);
    }
    context.globalAlpha = 1;
    drawBanner(w * 0.12, standY - 24, 88, 34);
    drawBanner(w * 0.78, standY - 24, 88, 34);
    const field = context.createLinearGradient(0, h * 0.55, 0, h);
    field.addColorStop(0, dark ? "#14532D" : "#45A944");
    field.addColorStop(1, dark ? "#052E16" : "#16833B");
    context.fillStyle = field;
    context.fillRect(0, h * 0.63, w, h * 0.37);
    for (let index = 0; index < 6; index += 1) {
      context.fillStyle = index % 2 ? "rgba(255,255,255,.045)" : "rgba(0,0,0,.045)";
      context.fillRect(index * w / 6, h * 0.63, w / 6, h * 0.37);
    }
    context.strokeStyle = "rgba(255,255,255,.65)";
    context.lineWidth = 2;
    context.strokeRect(w * 0.67, h * 0.61, w * 0.29, h * 0.3);
    context.beginPath();
    context.moveTo(w / 2, h * 0.63);
    context.lineTo(w / 2, h);
    context.stroke();
  }

  function drawBanner(x, y, w, h) {
    context.fillStyle = "#F27E24";
    context.fillRect(x, y, w, h);
    context.fillStyle = "#311E8A";
    context.fillRect(x, y + h * 0.62, w, h * 0.38);
    context.strokeStyle = "#FFFFFF";
    context.strokeRect(x, y, w, h);
    if (crestReady) {
      context.save();
      context.beginPath();
      context.arc(x + 17, y + h / 2, 11, 0, Math.PI * 2);
      context.clip();
      context.drawImage(crestImage, x + 6, y + h / 2 - 11, 22, 22);
      context.restore();
    }
    context.fillStyle = "#FFFFFF";
    context.font = "900 10px sans-serif";
    context.fillText("DANIELS CLUB", x + 32, y + h / 2 + 4);
  }

  function drawDino(x, y, scale, dino, dark, time, celebration) {
    const kit = DinoCore.CATALOG.kits.find((item) => item.id === dino.equipped.kit) || DinoCore.CATALOG.kits[0];
    const bob = Math.sin(time * 2.2) * 2;
    context.save();
    context.translate(x, y + bob);
    context.scale(scale, scale);
    context.lineCap = "round";
    context.lineJoin = "round";
    if (dino.skills.ausdauer > 1) {
      context.shadowColor = dino.skills.ausdauer >= 7 ? "#C084FC" : "#FACC15";
      context.shadowBlur = 8 + dino.skills.ausdauer * 2;
    }
    context.fillStyle = "#6AB84B";
    context.strokeStyle = "#285D2D";
    context.lineWidth = 4;
    context.beginPath();
    context.ellipse(0, 18, 52, 65, -0.08, 0, Math.PI * 2);
    context.fill();
    context.stroke();
    context.shadowBlur = 0;
    context.beginPath();
    context.moveTo(-38, 47);
    context.quadraticCurveTo(-91, 43, -112, 18);
    context.quadraticCurveTo(-88, 18, -54, 25);
    context.closePath();
    context.fillStyle = "#6AB84B";
    context.fill();
    context.stroke();
    context.fillStyle = "#479134";
    for (let index = 0; index < 5; index += 1) {
      context.beginPath();
      context.moveTo(-43 + index * 9, -19 - index * 3);
      context.lineTo(-50 + index * 9, -42 - index * 2);
      context.lineTo(-32 + index * 9, -22 - index * 3);
      context.fill();
    }
    context.fillStyle = "#311E8A";
    if (dark) { context.strokeStyle = "rgba(255,255,255,.72)"; context.lineWidth = 7; }
    context.beginPath();
    context.moveTo(-35, 26);
    context.lineTo(-24, 91);
    context.lineTo(31, 91);
    context.lineTo(38, 28);
    context.closePath();
    if (dark) context.stroke();
    context.fill();
    context.fillStyle = "#311E8A";
    context.fillRect(-33, 71, 27, 59);
    context.fillRect(8, 71, 27, 59);
    context.fillStyle = "#F27E24";
    context.fillRect(-33, 70, 5, 58);
    context.fillRect(29, 70, 5, 58);
    context.fillRect(-32, 78, 25, 5);
    context.fillRect(9, 78, 25, 5);
    context.fillStyle = "#F27E24";
    context.beginPath();
    context.ellipse(-20, 133, 25, 10, -0.1, 0, Math.PI * 2);
    context.ellipse(23, 132, 25, 10, 0.1, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = "#FFFFFF";
    context.fillRect(-31, 88, 18, 3);
    context.fillRect(17, 88, 18, 3);

    context.fillStyle = kit.colors.primary;
    context.strokeStyle = dark && kit.colors.secondary === "#311E8A" ? "#B9B4FF" : kit.colors.secondary;
    context.lineWidth = 5;
    context.beginPath();
    context.moveTo(-48, -12);
    context.lineTo(-67, 30);
    context.lineTo(-43, 50);
    context.lineTo(-34, 34);
    context.lineTo(36, 34);
    context.lineTo(47, 50);
    context.lineTo(68, 25);
    context.lineTo(45, -12);
    context.closePath();
    context.fill();
    context.stroke();
    context.fillStyle = kit.colors.secondary;
    context.fillRect(-67, 17, 29, 17);
    context.fillRect(42, 17, 27, 17);
    context.fillStyle = "#FFFFFF";
    context.fillRect(-48, 20, 3, 20);
    context.fillRect(47, 20, 3, 20);
    context.fillStyle = kit.colors.trim;
    context.beginPath();
    context.moveTo(-14, -12);
    context.lineTo(0, 5);
    context.lineTo(14, -12);
    context.closePath();
    context.fill();
    context.strokeStyle = "#311E8A";
    context.lineWidth = 5;
    context.fillStyle = "#FFFFFF";
    context.font = "900 16px sans-serif";
    context.textAlign = "center";
    context.strokeText("DINO", 0, 25);
    context.fillText("DINO", 0, 25);
    context.font = "900 43px sans-serif";
    context.strokeText("8", 0, 62);
    context.fillText("8", 0, 62);
    if (kit.id === "home-8") {
      if (crestReady) {
        context.drawImage(crestImage, -32, 8, 23, 27);
      } else {
        drawFallbackCrest(-31, 9, 22, 26);
      }
    }

    context.fillStyle = "#6AB84B";
    context.beginPath();
    context.ellipse(2, -61, 57, 51, 0, 0, Math.PI * 2);
    context.fill();
    context.strokeStyle = "#285D2D";
    context.lineWidth = 4;
    context.stroke();
    context.fillStyle = "#6AB84B";
    context.beginPath();
    context.ellipse(22, -45, 45, 32, 0.1, 0, Math.PI * 2);
    context.fill();
    const blink = Math.sin(time * 0.9) > 0.985;
    [-22, 20].forEach((eyeX) => {
      context.fillStyle = "#FFFFFF";
      context.beginPath();
      context.ellipse(eyeX, -73, 13, blink ? 2 : 17, 0, 0, Math.PI * 2);
      context.fill();
      if (!blink) {
        context.fillStyle = "#7B4B22";
        context.beginPath();
        context.arc(eyeX + 2, -72, 8, 0, Math.PI * 2);
        context.fill();
        context.fillStyle = "#111827";
        context.beginPath();
        context.arc(eyeX + 3, -71, 4, 0, Math.PI * 2);
        context.fill();
        context.fillStyle = "#FFFFFF";
        context.beginPath();
        context.arc(eyeX + 6, -76, 2.5, 0, Math.PI * 2);
        context.fill();
      }
    });
    context.strokeStyle = "#285D2D";
    context.lineWidth = 5;
    context.beginPath();
    context.arc(2, -44, 35, 0.16, Math.PI - 0.16);
    context.stroke();
    context.fillStyle = "#FFFFFF";
    for (let index = 0; index < 6; index += 1) {
      context.beginPath();
      context.roundRect(-24 + index * 9, -25 - Math.abs(index - 2.5) * 2, 6, 7, 2);
      context.fill();
    }
    context.strokeStyle = "#479134";
    context.lineWidth = 2;
    context.beginPath();
    context.arc(-25, -92, 9, Math.PI, Math.PI * 1.8);
    context.arc(20, -92, 9, Math.PI, Math.PI * 1.8);
    context.stroke();
    drawAccessory(dino.equipped.accessory, celebration);
    context.restore();
  }

  function drawFallbackCrest(x, y, w, h) {
    context.fillStyle = "#311E8A";
    context.strokeStyle = "#F27E24";
    context.lineWidth = 3;
    context.beginPath();
    context.moveTo(x, y);
    context.lineTo(x + w, y);
    context.lineTo(x + w - 3, y + h * 0.7);
    context.lineTo(x + w / 2, y + h);
    context.lineTo(x + 3, y + h * 0.7);
    context.closePath();
    context.fill();
    context.stroke();
    context.strokeStyle = "#FFFFFF";
    context.beginPath();
    context.moveTo(x + 5, y + h / 2);
    context.quadraticCurveTo(x + w / 2, y + 3, x + w - 5, y + h / 2);
    context.stroke();
  }

  function drawAccessory(type, celebration) {
    if (type === "cap") {
      context.fillStyle = "#311E8A";
      context.beginPath();
      context.arc(-5, -106, 42, Math.PI, Math.PI * 2);
      context.fill();
      context.fillRect(0, -108, 54, 9);
    } else if (type === "sunglasses") {
      context.fillStyle = "#111827";
      context.fillRect(-38, -81, 33, 20);
      context.fillRect(7, -81, 33, 20);
      context.fillRect(-5, -75, 12, 5);
    } else if (type === "captain") {
      context.fillStyle = "#F27E24";
      context.fillRect(25, 16, 26, 12);
    } else if (type === "crown") {
      context.fillStyle = "#FACC15";
      context.beginPath();
      context.moveTo(-35, -103); context.lineTo(-24, -132); context.lineTo(-7, -110);
      context.lineTo(6, -140); context.lineTo(19, -109); context.lineTo(34, -130); context.lineTo(37, -102);
      context.closePath(); context.fill();
    } else if (type === "boots") {
      context.fillStyle = "#111827";
      context.fillRect(-31, 125, 25, 8);
      context.fillRect(10, 124, 26, 8);
    }
    if (celebration) {
      context.strokeStyle = "#6AB84B";
      context.lineWidth = 14;
      context.beginPath();
      context.moveTo(49, 15); context.lineTo(72, -34); context.lineTo(89, -60);
      context.stroke();
      context.fillStyle = "#FDE68A";
      context.font = "34px sans-serif";
      context.fillText("👍", 89, -65);
    }
  }

  function drawBall(x, y, radius, type, dark) {
    const spin = sceneTime * (1 + (currentState()?.dino.skills.technik || 1) * 0.18);
    context.save();
    context.translate(x, y);
    context.rotate(spin);
    context.shadowColor = type === "neon" ? "#C084FC" : type === "feuerball" ? "#F97316" : "rgba(0,0,0,.35)";
    context.shadowBlur = type === "classic" ? radius * 0.35 : radius * 0.9;
    if (type === "classic" && ballReady) {
      context.beginPath();
      context.arc(0, 0, radius, 0, Math.PI * 2);
      context.clip();
      context.drawImage(ballImage, -radius, -radius, radius * 2, radius * 2);
    } else {
      const item = DinoCore.CATALOG.balls.find((ball) => ball.id === type);
      context.fillStyle = item?.color || (dark ? "#E2E8F0" : "#FFFFFF");
      context.beginPath();
      context.arc(0, 0, radius, 0, Math.PI * 2);
      context.fill();
      context.strokeStyle = type === "gold" ? "#92400E" : "#111827";
      context.lineWidth = Math.max(1.5, radius * 0.1);
      context.beginPath();
      for (let index = 0; index < 6; index += 1) {
        const a = index * Math.PI / 3;
        const px = Math.cos(a) * radius * 0.42;
        const py = Math.sin(a) * radius * 0.42;
        if (index === 0) context.moveTo(px, py); else context.lineTo(px, py);
      }
      context.closePath();
      context.stroke();
    }
    context.restore();
  }

  function kick() {
    if (activeTab !== "arena") return;
    bounce = 1;
    ballKick = 1;
    playArenaSound("kick");
    const box = canvas.getBoundingClientRect();
    for (let index = 0; index < 12; index += 1) {
      particles.push({
        x: box.width * 0.63,
        y: box.height * 0.76,
        vx: (Math.random() - 0.5) * 0.16,
        vy: -Math.random() * 0.17,
        life: 500 + Math.random() * 400,
        size: 2 + Math.random() * 4,
        color: ["#F27E24", "#FFFFFF", "#FACC15", "#6AB84B"][index % 4]
      });
    }
    const sayings = ["Anstoß! Bereit?", "Sitzt wie ein Fallrückzieher!", "Knapp — Pfosten! Der nächste sitzt!", "Abpfiff! 3 Punkte für dich."];
    const speech = document.getElementById("arena-speech");
    if (speech) {
      speech.textContent = sayings[Math.floor(Math.random() * sayings.length)];
      speech.classList.add("show");
      setTimeout(() => speech.classList.remove("show"), 1800);
    }
  }

  function playArenaSound(kind) {
    if (!soundEnabled) return;
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    const audio = audioCtx || new Audio();
    audioCtx = audio;
    if (audio.state === "suspended") audio.resume();
    const frequencies = kind === "buy" ? [440, 660, 880] : kind === "skill" ? [520, 720] : kind === "fanfare" ? [392, 523, 659] : [130];
    const now = audio.currentTime;
    frequencies.forEach((frequency, index) => {
      const oscillator = audio.createOscillator();
      const gain = audio.createGain();
      oscillator.frequency.value = frequency;
      oscillator.type = kind === "kick" ? "triangle" : "sine";
      gain.gain.setValueAtTime(kind === "kick" ? 0.12 : 0.07, now + index * 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, now + index * 0.06 + 0.16);
      oscillator.connect(gain).connect(audio.destination);
      oscillator.start(now + index * 0.06);
      oscillator.stop(now + index * 0.06 + 0.18);
    });
  }

  function hasKabineNotification() {
    const state = currentState();
    if (!state || !state.dino) return false;
    const seen = new Set(state.dino.seenAffordableIds || []);
    return DinoCore.getAffordableIds(withRewardContext()).some((id) => !seen.has(id));
  }

  function updateDinoNotifications() {
    const state = currentState();
    if (!state) return;
    document.querySelectorAll("#dino-nav-dot, .chip-dino .nav-notification-dot").forEach((dot) =>
      dot.classList.toggle("hidden", !(hasKabineNotification() || state.dino.unseenRewards.length)));
  }

  function setArenaTab(tab) {
    activeArenaTab = tab;
    rerender();
  }

  function setLockerTab(tab) {
    activeLockerTab = tab;
    const content = document.getElementById("arena-tab-content");
    if (content) content.innerHTML = renderLocker();
    updateDinoNotifications();
  }

  window.showDinoPromotion = function (league) {
    playArenaSound("fanfare");
    const modal = document.createElement("div");
    modal.className = "modal-backdrop promotion-overlay";
    modal.innerHTML = `<div class="modal-card promotion-card"><span>🏆</span><h2>AUFSTIEG!</h2><h3>${escapeHtml(league.name)}</h3><p>${escapeHtml(league.trophy)}</p><p>+2 Bonus-Schüsse</p><button type="button" class="duo-btn btn-green" onclick="this.closest('.modal-backdrop').remove()">Weiter</button></div>`;
    document.body.appendChild(modal);
  };

  window.showDailyGreeting = function (force = false) {
    const state = currentState();
    if (!state) return;
    const today = DinoCore.localDate();
    if (!force && state.dino.lastGreetingDate === today) return;
    if (!force) {
      state.dino.lastGreetingDate = today;
      state.dino.updatedAt = Date.now();
      saveState(true);
    }
    const due = getActiveMistakes().filter((mistake) => mistake.nextReviewAt <= today).length;
    const league = DinoCore.LEAGUES[DinoCore.currentLeagueTier(state.xp)].name;
    const modal = document.getElementById("daily-greeting-modal");
    modal.innerHTML = `<div class="modal-card daily-greeting-card">
      <img src="assets/dino-welcome.webp" alt="Dino" onerror="this.style.display='none'">
      <div><span class="arena-eyebrow">ANSTOSS</span><h2 id="daily-greeting-title">Hallo, Daniel! Bereit für den Anstoß?</h2><p>🔥 ${state.streak} Tage · 🛡 ${escapeHtml(league)} · ${due} Fehler heute fällig</p>
      <div class="greeting-actions"><button type="button" class="duo-btn btn-green" onclick="DinoArena.closeGreeting();switchTab('lernpfad')">Los geht’s (Lernpfad)</button><button type="button" class="duo-btn btn-blue" onclick="DinoArena.closeGreeting();openDinoArena('kabine')">Zur Dino-Arena</button></div></div>
    </div>`;
    modal.classList.remove("hidden");
  };

  window.showStatisticsFocus = function (focus) {
    activeStatisticsPeriod = focus === "today" ? "today" : "7-days";
    switchTab("statistik");
  };

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopLoop();
    else if (activeTab === "arena") startLoop();
  });

  document.addEventListener("DinoStateChanged", updateDinoNotifications);
  document.addEventListener("DOMContentLoaded", () => {
    setTimeout(() => {
      if (currentState()) updateDinoNotifications();
    }, 0);
  });

  window.DinoArena = {
    kick,
    setTab: setArenaTab,
    setLockerTab,
    buyItem,
    buySkill,
    buyJoker,
    closeGreeting() { document.getElementById("daily-greeting-modal")?.classList.add("hidden"); },
    updateDinoNotifications,
    playArenaSound
  };
})();

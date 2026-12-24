(function () {
  "use strict";

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function getDatabase() {
    return window.firebaseDatabase || null;
  }

  function getLocalTodayStr(date = new Date()) {
    const d = date instanceof Date ? date : new Date(date);
    if (!Number.isFinite(d.getTime())) return "";
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function shiftLocalDate(dateStr, amount) {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(dateStr || ""));
    if (!match) return "";
    const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
    date.setDate(date.getDate() + amount);
    return getLocalTodayStr(date);
  }

  function getLastNDates(count) {
    const today = getLocalTodayStr();
    const dates = [];
    for (let index = count - 1; index >= 0; index -= 1) {
      dates.push(shiftLocalDate(today, -index));
    }
    return dates;
  }

  function numberOrZero(value) {
    const number = Number(value);
    return Number.isFinite(number) && number >= 0 ? number : 0;
  }

  function finiteOptionalNumber(value) {
    const number = Number(value);
    return Number.isFinite(number) && number >= 0 ? number : null;
  }

  function integerOrZero(value) {
    return Math.floor(numberOrZero(value));
  }

  function formatDuration(seconds) {
    const safe = integerOrZero(seconds);
    if (safe < 60) return `${safe} Sek.`;
    const minutes = Math.floor(safe / 60);
    const remainder = safe % 60;
    return remainder ? `${minutes} Min. ${remainder} Sek.` : `${minutes} Min.`;
  }

  function formatClock(value) {
    const date = value ? new Date(value) : null;
    if (!date || !Number.isFinite(date.getTime())) return "";
    return `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
  }

  function formatDateTime(row) {
    const value = row.endedAt || row.startedAt;
    const date = value ? new Date(value) : null;
    if (!date || !Number.isFinite(date.getTime())) return escapeHtml(row.date || "");
    return escapeHtml(`${row.date || getLocalTodayStr(date)} · ${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`);
  }

  function getDeviceKind() {
    const width = window.innerWidth || document.documentElement.clientWidth || 1024;
    const touch = navigator.maxTouchPoints > 0 || "ontouchstart" in window;
    if (width <= 640) return "mobile";
    if (touch && width <= 1024) return "tablet";
    return "desktop";
  }

  function getProfileKey() {
    return window.currentAuthProfile?.profileKey || null;
  }

  function canWriteSession() {
    return Boolean(getProfileKey() && window.isCloudHydrated && getDatabase());
  }

  function raceWithTimeout(promise, timeoutMs) {
    let timer = null;
    return Promise.race([
      Promise.resolve(promise),
      new Promise((resolve) => {
        timer = setTimeout(() => resolve(false), timeoutMs);
      })
    ]).finally(() => {
      if (timer) clearTimeout(timer);
    });
  }

  let unflushedSeconds = 0;
  let unflushedStartedAt = null;
  let lastInteractionAt = Date.now();
  const loggedRoundTokens = new Set();

  ["pointerdown", "touchstart", "click", "keydown", "input"].forEach((eventName) => {
    document.addEventListener(eventName, () => {
      lastInteractionAt = Date.now();
    }, { passive: true, capture: true });
  });

  function rememberRoundToken(token) {
    if (!token) return false;
    if (loggedRoundTokens.has(token)) return false;
    loggedRoundTokens.add(token);
    if (loggedRoundTokens.size > 500) {
      const oldest = loggedRoundTokens.values().next().value;
      if (oldest) loggedRoundTokens.delete(oldest);
    }
    return true;
  }

  function writeSessionRecord(record, timeoutMs = 2500) {
    if (!canWriteSession()) return Promise.resolve(false);
    const profileKey = getProfileKey();
    const sessionsRef = getDatabase().ref(`/users/${profileKey}/sessions`);
    const pushRef = sessionsRef.push();
    const pushKey = pushRef.key;
    if (!pushKey) return Promise.resolve(false);
    let setResult = false;
    const setPromise = pushRef.set(record)
      .then(() => { setResult = true; })
      .catch(() => { setResult = false; });
    return raceWithTimeout(setPromise, timeoutMs).then(() => setResult);
  }

  function logCompletedActivity(options = {}) {
    const roundToken = String(options.roundToken || "");
    if (!rememberRoundToken(roundToken || `auto-${Date.now()}-${Math.random().toString(36).slice(2)}`)) {
      return Promise.resolve(false);
    }
    if (!canWriteSession()) return Promise.resolve(false);
    if (options.reviewMode === true) return Promise.resolve(false);

    const type = ["exercise", "minigame", "vocab", "study_session"].includes(options.type)
      ? options.type
      : "exercise";
    const title = String(options.title || "Abgeschlossene Aktivität").trim().slice(0, 80) || "Abgeschlossene Aktivität";
    const started = options.startedAt ? new Date(options.startedAt) : new Date();
    const ended = options.endedAt ? new Date(options.endedAt) : new Date();
    const safeStart = Number.isFinite(started.getTime()) ? started : new Date();
    const safeEnd = Number.isFinite(ended.getTime()) ? ended : new Date();
    const durationSeconds = Math.max(0, Math.floor((safeEnd.getTime() - safeStart.getTime()) / 1000));

    const xpEarned = type === "study_session"
      ? null
      : finiteOptionalNumber(options.xpEarned);
    const correct = type === "study_session"
      ? null
      : finiteOptionalNumber(options.correct);
    const total = type === "study_session"
      ? null
      : finiteOptionalNumber(options.total);
    const mistakes = type === "study_session"
      ? null
      : finiteOptionalNumber(options.mistakes);

    const record = {
      type,
      title,
      date: getLocalTodayStr(safeEnd),
      startedAt: safeStart.toISOString(),
      endedAt: safeEnd.toISOString(),
      durationSeconds,
      xpEarned,
      correct,
      total,
      mistakes,
      device: ["desktop", "mobile", "tablet"].includes(options.device)
        ? options.device
        : getDeviceKind()
    };
    return writeSessionRecord(record, 2500);
  }

  function tickActiveSeconds(seconds = 1) {
    const delta = Math.max(0, Math.floor(numberOrZero(seconds)));
    if (!delta || !canWriteSession()) return;
    if (document.visibilityState !== "visible") return;
    if (Date.now() - lastInteractionAt > 30000) return;

    if (!unflushedStartedAt) unflushedStartedAt = Date.now();
    unflushedSeconds += delta;
    if (unflushedSeconds >= 240) {
      flush(2500);
    }
  }

  function snapshotAndReset(secondsMinimum = 30) {
    const seconds = Math.max(0, Math.floor(unflushedSeconds));
    const startedAt = unflushedStartedAt;
    unflushedSeconds = 0;
    unflushedStartedAt = null;
    if (seconds < secondsMinimum || !startedAt) return null;
    return {
      seconds,
      startedAt: new Date(startedAt),
      endedAt: new Date()
    };
  }

  function flush(timeoutMs = 2500, minimumSeconds = 30) {
    const snapshot = snapshotAndReset(minimumSeconds);
    if (!snapshot) return Promise.resolve(false);
    return logCompletedActivity({
      type: "study_session",
      title: "Lernzeit",
      startedAt: snapshot.startedAt,
      endedAt: snapshot.endedAt,
      xpEarned: null,
      correct: null,
      total: null,
      mistakes: null,
      roundToken: `study-${snapshot.startedAt.getTime()}-${snapshot.endedAt.getTime()}`
    }).catch(() => false);
  }

  function reset() {
    unflushedSeconds = 0;
    unflushedStartedAt = null;
  }

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") flush(2500);
  });
  window.addEventListener("pagehide", () => {
    flush(2500);
  });

  async function withTimeout(promise, timeoutMs = 12000) {
    let timer = null;
    try {
      return await Promise.race([
        Promise.resolve(promise),
        new Promise((_, reject) => {
          timer = setTimeout(() => reject(new Error("Timeout")), timeoutMs);
        })
      ]);
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  async function fetchProfileData(profileKey) {
    const database = getDatabase();
    if (!database) throw new Error("Keine Datenbankverbindung");
    const statePromise = withTimeout(database.ref(`/users/${profileKey}/state`).once("value"), 12000);
    const sessionsPromise = withTimeout(
      database.ref(`/users/${profileKey}/sessions`).orderByKey().limitToLast(50).once("value"),
      12000
    );
    const [stateResult, sessionsResult] = await Promise.allSettled([statePromise, sessionsPromise]);
    const state = stateResult.status === "fulfilled" ? stateResult.value.val() : null;
    const sessionsSnapshot = sessionsResult.status === "fulfilled" ? sessionsResult.value : null;
    const sessionObject = sessionsSnapshot ? (sessionsSnapshot.val() || {}) : {};
    const sessions = Object.entries(sessionObject).map(([key, value]) => ({
      _key: key,
      ...(value && typeof value === "object" ? value : {})
    }));
    sessions.sort((a, b) => {
      const aTime = new Date(a.endedAt || a.startedAt || 0).getTime();
      const bTime = new Date(b.endedAt || b.startedAt || 0).getTime();
      return (Number.isFinite(bTime) ? bTime : 0) - (Number.isFinite(aTime) ? aTime : 0);
    });
    return {
      state: state && typeof state === "object" ? state : null,
      sessions,
      stateError: stateResult.status === "rejected" ? stateResult.reason : null,
      sessionsError: sessionsResult.status === "rejected" ? sessionsResult.reason : null
    };
  }

  function getErrorMessage(error) {
    const code = error && error.code;
    const message = String(error && (error.message || error) || "");
    if (code === "PERMISSION_DENIED" || message.includes("PERMISSION_DENIED")) {
      return "Keine Leseberechtigung für dieses Profil.";
    }
    if (message.includes("Timeout")) return "Die Datenantwort hat zu lange gedauert.";
    return "Offline oder keine Verbindung.";
  }

  function isPostReset(row, resetAt) {
    if (!resetAt) return true;
    const endedAt = row.endedAt ? new Date(row.endedAt).getTime() : 0;
    return !Number.isFinite(endedAt) || endedAt >= resetAt;
  }

  function getLeague(state) {
    const xp = numberOrZero(state?.xp);
    try {
      if (window.DinoCore?.currentLeagueTier && window.DinoCore?.LEAGUES) {
        const tier = window.DinoCore.currentLeagueTier(xp);
        return window.DinoCore.LEAGUES[tier];
      }
    } catch (_) {}
    return null;
  }

  function getOpenMistakeCount(state) {
    const mistakes = state?.mistakes;
    if (!mistakes || typeof mistakes !== "object" || Array.isArray(mistakes)) return 0;
    return Object.values(mistakes).filter((mistake) => {
      if (!mistake || typeof mistake !== "object") return true;
      return mistake.stage !== "mastered";
    }).length;
  }

  function getProgress(state) {
    const completed = state?.completedTrainings && typeof state.completedTrainings === "object"
      ? state.completedTrainings
      : {};
    let themes = 0;
    const modules = new Set();
    Object.entries(completed).forEach(([subId, rounds]) => {
      if (Array.isArray(rounds) && rounds.length) themes += 1;
      const match = /^((?:[kK][67]|b2c1))-m\d+/i.exec(String(subId));
      if (match) modules.add(match[1].toLowerCase());
    });
    return { themes, modules: modules.size };
  }

  function summarizeProfile(data) {
    const state = data.state || {};
    const resetAt = Math.max(0, Number(state.resetAt) || 0);
    const today = getLocalTodayStr();
    const dates = getLastNDates(7);
    const oldest = dates[0];
    const recentSessions = data.sessions.filter((row) =>
      dates.includes(row.date) || (row.endedAt && dates.includes(getLocalTodayStr(new Date(row.endedAt))))
    );
    const postResetSessions = recentSessions.filter((row) => isPostReset(row, resetAt));

    let todayStudySeconds = 0;
    let weekStudySeconds = 0;
    postResetSessions.forEach((row) => {
      if (row.type !== "study_session") return;
      const rowDate = row.date || (row.endedAt ? getLocalTodayStr(new Date(row.endedAt)) : "");
      const seconds = integerOrZero(row.durationSeconds);
      if (rowDate >= oldest && rowDate <= today) weekStudySeconds += seconds;
      if (rowDate === today) todayStudySeconds += seconds;
    });

    const accuracyRows = postResetSessions.filter((row) =>
      row.type !== "study_session" &&
      Number.isFinite(Number(row.total)) &&
      Number(row.total) > 0 &&
      Number.isFinite(Number(row.correct))
    );
    const accuracyTotal = accuracyRows.reduce((sum, row) => sum + Number(row.total), 0);
    const accuracyCorrect = accuracyRows.reduce((sum, row) => sum + Number(row.correct), 0);
    const accuracy = accuracyTotal > 0 ? Math.round((accuracyCorrect / accuracyTotal) * 100) : null;

    const roundSessions = postResetSessions.filter((row) => row.type !== "study_session");
    const latestSession = postResetSessions.slice().sort((a, b) =>
      new Date(b.endedAt || b.startedAt || 0).getTime() - new Date(a.endedAt || a.startedAt || 0).getTime()
    )[0] || null;

    const bars = dates.map((date) => ({
      date,
      count: postResetSessions.filter((row) => {
        const rowDate = row.date || (row.endedAt ? getLocalTodayStr(new Date(row.endedAt)) : "");
        return rowDate === date;
      }).length
    }));
    const progress = getProgress(state);
    const league = getLeague(state);

    const oldestInWeek = data.sessions.length === 50
      ? data.sessions.slice().sort((a, b) => {
          const aDate = a.date || (a.endedAt ? getLocalTodayStr(new Date(a.endedAt)) : "");
          const bDate = b.date || (b.endedAt ? getLocalTodayStr(new Date(b.endedAt)) : "");
          return aDate.localeCompare(bDate);
        })[0]
      : null;
    const oldestDate = oldestInWeek
      ? (oldestInWeek.date || (oldestInWeek.endedAt ? getLocalTodayStr(new Date(oldestInWeek.endedAt)) : ""))
      : "";
    const truncationNote = data.sessions.length === 50 && oldestDate && oldestDate >= oldest && oldestDate <= today;

    return {
      resetAt,
      today,
      dates,
      todayStudySeconds,
      weekStudySeconds,
      accuracy,
      roundCount: roundSessions.length,
      latestSession,
      bars,
      progress,
      league,
      openMistakes: getOpenMistakeCount(state),
      truncationNote
    };
  }

  function typeBadge(type) {
    if (type === "minigame") return '<span class="pill-badge pill-blue">Minispiel</span>';
    if (type === "vocab") return '<span class="pill-badge pill-purple">Wortschatz</span>';
    if (type === "study_session") return '<span class="pill-badge pill-gray">Lernzeit</span>';
    return '<span class="pill-badge pill-green">Übung</span>';
  }

  function feedRow(row, resetAt) {
    const preReset = Boolean(resetAt && row.endedAt && new Date(row.endedAt).getTime() < resetAt);
    let detail = formatDuration(row.durationSeconds);
    const total = finiteOptionalNumber(row.total);
    if (row.type !== "study_session" && total !== null && total > 0) {
      const correct = integerOrZero(row.correct);
      detail += ` · ${correct}/${integerOrZero(total)} richtig`;
    }
    const xp = row.type !== "study_session" ? finiteOptionalNumber(row.xpEarned) : null;
    if (xp !== null) detail += ` · +${Math.round(xp)} XP`;

    return `
      <article class="activity-feed-row ${preReset ? "is-pre-reset" : ""}">
        <div class="activity-feed-main">
          ${typeBadge(row.type)}
          <div>
            <strong>${escapeHtml(row.title || "Aktivität")}</strong>
            <small>${formatDateTime(row)}</small>
          </div>
        </div>
        <div class="activity-feed-detail">
          ${preReset ? '<span class="pill-badge pill-gray">Vor dem Zurücksetzen</span>' : ""}
          <span>${escapeHtml(detail)}</span>
        </div>
      </article>
    `;
  }

  function renderBars(summary) {
    const max = Math.max(1, ...summary.bars.map((entry) => entry.count));
    return `
      <div class="activity-week-bars" aria-label="Aktivität der letzten 7 Tage">
        ${summary.bars.map((entry) => {
          const height = entry.count ? Math.max(18, Math.round((entry.count / max) * 100)) : 5;
          const label = escapeHtml(entry.date.slice(5).replace("-", "."));
          return `<div class="activity-week-bar" title="${escapeHtml(entry.date)}: ${entry.count} Einträge">
            <span style="height:${height}%"></span>
            <small>${label}</small>
          </div>`;
        }).join("")}
      </div>
    `;
  }

  function errorHtml(message) {
    return `<div class="empty-state activity-empty"><strong>Daten konnten nicht geladen werden</strong><p>${escapeHtml(message)}</p></div>`;
  }

  async function renderDanielsActivity(container) {
    if (!container) return;
    const profile = window.currentAuthProfile;
    const allowed = profile &&
      profile.role !== "student" &&
      typeof window.canViewProfile === "function" &&
      window.canViewProfile("daniel");
    if (!allowed) {
      container.innerHTML = `
        <div class="section-head-card activity-section-head activity-hero">
          <div><h1 class="page-heading">Daniels Aktivität</h1><p class="page-sub">Zugriff verweigert</p></div>
        </div>
        <div class="empty-state activity-empty"><strong>Nicht verfügbar</strong><p>Dieses Profil darf Daniels Aktivität nicht ansehen.</p></div>
      `;
      return;
    }

    container.innerHTML = `
      <div class="section-head-card activity-section-head activity-hero">
        <div>
          <h1 class="page-heading">Daniels Aktivität</h1>
          <p class="page-sub"><span class="pill-badge pill-gray">Nur lesen</span> <span id="activity-updated-at">Zuletzt aktualisiert: —</span></p>
        </div>
        <svg class="activity-hero-emblem" viewBox="0 0 96 96" aria-hidden="true">
          <defs><linearGradient id="activity-clock-gradient" x1="12" y1="12" x2="84" y2="84" gradientUnits="userSpaceOnUse"><stop stop-color="#818cf8"/><stop offset=".55" stop-color="#a78bfa"/><stop offset="1" stop-color="#22d3ee"/></linearGradient></defs>
          <circle cx="48" cy="48" r="39" fill="rgba(49,46,129,.38)" stroke="#c4b5fd" stroke-width="2"/>
          <circle cx="48" cy="48" r="25" fill="#312e81" stroke="url(#activity-clock-gradient)" stroke-width="4"/>
          <path d="M48 31v19l12 7" fill="none" stroke="#ecfeff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="48" cy="48" r="3" fill="#22d3ee"/>
          <path d="m70 18 3 6 6 3-6 3-3 6-3-6-6-3 6-3Z" fill="#fbbf24"/>
        </svg>
        <button type="button" class="duo-btn btn-outline activity-refresh-button" id="activity-refresh-button">Aktualisieren</button>
      </div>
      <div id="activity-daniel-body" class="activity-view">
        <div class="empty-state activity-empty"><strong>Aktivität wird geladen…</strong></div>
      </div>
    `;

    const refreshButton = container.querySelector("#activity-refresh-button");
    refreshButton?.addEventListener("click", () => load());

    async function load() {
      if (!allowed || window.currentAuthProfile?.profileKey !== profile.profileKey) return;
      const body = container.querySelector("#activity-daniel-body");
      if (!body) return;
      if (refreshButton) refreshButton.disabled = true;
      body.innerHTML = `<div class="empty-state activity-empty"><strong>Aktivität wird geladen…</strong></div>`;
      let data;
      try {
        data = await fetchProfileData("daniel");
      } catch (error) {
        body.innerHTML = errorHtml(getErrorMessage(error));
        if (refreshButton) refreshButton.disabled = false;
        return;
      }

      const updated = container.querySelector("#activity-updated-at");
      if (updated) updated.textContent = `Zuletzt aktualisiert: ${formatClock(new Date())}`;

      if (data.stateError || data.sessionsError) {
        const message = getErrorMessage(data.stateError || data.sessionsError);
        body.innerHTML = errorHtml(message);
        if (refreshButton) refreshButton.disabled = false;
        return;
      }
      if (!data.state && data.sessions.length === 0) {
        body.innerHTML = `
          <div class="empty-state activity-empty activity-empty-rich">
            <div class="activity-empty-icon" aria-hidden="true">
              <svg viewBox="0 0 96 96">
                <defs><linearGradient id="activity-empty-gradient" x1="12" y1="12" x2="84" y2="84"><stop stop-color="#818cf8"/><stop offset=".55" stop-color="#a78bfa"/><stop offset="1" stop-color="#22d3ee"/></linearGradient></defs>
                <circle cx="48" cy="48" r="38" fill="rgba(99,102,241,.12)" stroke="#c4b5fd" stroke-width="3"/>
                <circle cx="48" cy="48" r="22" fill="#312e81" stroke="url(#activity-empty-gradient)" stroke-width="3"/>
                <path d="M48 34v15l10 6" fill="none" stroke="#ecfeff" stroke-width="5" stroke-linecap="round"/>
              </svg>
            </div>
            <strong>Noch keine Aktivität vorhanden</strong>
            <p>Für Daniel sind weder Fortschritt noch abgeschlossene Sitzungen gespeichert.</p>
          </div>
        `;
        if (refreshButton) refreshButton.disabled = false;
        return;
      }

      const summary = summarizeProfile(data);
      const state = data.state || {};
      const leagueName = summary.league?.name || "Keine Liga";
      const xp = numberOrZero(state.xp);
      const streak = integerOrZero(state.streak);
      const sessionsLatest = summary.latestSession
        ? `${escapeHtml(summary.latestSession.date || "")}`
        : (state.lastActiveDate ? escapeHtml(state.lastActiveDate) : "Keine Sitzung");

      body.innerHTML = `
        <div class="activity-kpi-grid">
          <article class="widget-card activity-kpi"><span>Gesamt-XP & Liga</span><strong>${xp.toLocaleString("de-DE")} XP</strong><small>${escapeHtml(leagueName)}</small></article>
          <article class="widget-card activity-kpi"><span>Streak</span><strong>${streak} Tage</strong></article>
          <article class="widget-card activity-kpi"><span>Aktiv</span><strong>Heute ${formatDuration(summary.todayStudySeconds)}</strong><small>Letzte 7 Tage ${formatDuration(summary.weekStudySeconds)}</small></article>
          <article class="widget-card activity-kpi"><span>Genauigkeit</span><strong>${summary.accuracy === null ? "—" : `${summary.accuracy}%`}</strong><small>Letzte Runden</small></article>
          <article class="widget-card activity-kpi"><span>Offene Fehler</span><strong>${summary.openMistakes}</strong><small>SRS</small></article>
          <article class="widget-card activity-kpi"><span>Fortschritt</span><strong>${summary.progress.modules} Module</strong><small>${summary.progress.themes} Themen</small></article>
        </div>
        <section class="widget-card activity-overview-card">
          <div class="widget-header"><h3>Letzte 7 Tage</h3><span class="pill-badge pill-gray">${escapeHtml(sessionsLatest)}</span></div>
          ${renderBars(summary)}
        </section>
        ${summary.truncationNote ? '<p class="activity-truncation-note">Hinweis: Es wurden nur die neuesten 50 Sitzungseinträge geladen; die 7-Tage-Auswertung kann deshalb gekürzt sein.</p>' : ""}
        <section class="widget-card activity-feed-card">
          <div class="widget-header"><h3>Neueste Aktivität</h3><span class="pill-badge pill-gray">${data.sessions.length} Einträge</span></div>
          ${data.sessions.length
            ? `<div class="activity-feed">${data.sessions.slice(0, 50).map((row) => feedRow(row, summary.resetAt)).join("")}</div>`
            : `<div class="empty-state activity-empty"><strong>Noch keine Sitzungen</strong><p>Daniel hat noch keine abgeschlossene Aktivität gespeichert.</p></div>`}
        </section>
      `;
      if (refreshButton) refreshButton.disabled = false;
    }

    load();
  }

  async function renderAdminOverview(container) {
    const section = container?.querySelector("#admin-profile-overview");
    if (!section) return;
    const body = section.querySelector("#admin-profile-overview-body");
    const refresh = section.querySelector("#admin-profile-refresh");
    if (!body) return;
    if (refresh && !refresh.dataset.activityRefreshBound) {
      refresh.dataset.activityRefreshBound = "true";
      refresh.addEventListener("click", () => renderAdminOverview(container));
    }
    body.innerHTML = `<div class="empty-state activity-empty"><strong>Profile werden geladen…</strong></div>`;
    if (refresh) refresh.disabled = true;

    const accountKeys = window.PROFILE_ACCOUNTS ? Object.keys(window.PROFILE_ACCOUNTS).slice(0, 5) : [];
    const results = await Promise.allSettled(accountKeys.map((key) => fetchProfileData(key)));

    const rows = accountKeys.map((key, index) => {
      const account = window.PROFILE_ACCOUNTS[key];
      const result = results[index];
      if (result.status === "rejected") {
        return { account, status: "error", error: result.reason, data: null, summary: null };
      }
      const data = result.value;
      if (data.stateError || data.sessionsError) {
        return { account, status: "error", error: data.stateError || data.sessionsError, data, summary: summarizeProfile(data) };
      }
      if (!data.state && data.sessions.length === 0) {
        return { account, status: "empty", data, summary: summarizeProfile(data) };
      }
      return { account, status: "ok", data, summary: summarizeProfile(data) };
    });

    body.innerHTML = `
      <div class="activity-admin-table-wrap">
        <table class="activity-admin-table">
          <thead>
            <tr>
              <th>Profil</th><th>Status</th><th>Gesamt-XP & Liga</th><th>Streak</th>
              <th>Letzte Aktivität</th><th>Sitzungen & Lernzeit (7 Tage)</th>
              <th>Offene Fehler</th><th>Fortschritt</th><th></th>
            </tr>
          </thead>
          <tbody>
            ${rows.map((row) => {
              const account = row.account;
              const state = row.data?.state || {};
              const summary = row.summary;
              let statusLabel = "Noch keine Daten";
              if (row.status === "error") statusLabel = "Fehler beim Laden";
              if (row.status === "ok") statusLabel = "Aktiv";
              const leagueName = summary?.league?.name || "Keine Liga";
              const latest = summary?.latestSession
                ? escapeHtml(summary.latestSession.date || "")
                : (state.lastActiveDate ? escapeHtml(state.lastActiveDate) : "Keine Sitzung");
              const sessionsCount = summary ? summary.roundCount : 0;
              const learning = summary ? formatDuration(summary.weekStudySeconds) : "0 Sek.";
              const progress = summary?.progress || { modules: 0, themes: 0 };
              return `
                <tr class="activity-admin-row">
                  <td>
                    <div class="activity-account">
                      <span class="activity-avatar" style="background:${escapeHtml(account.avatarColor)};color:${escapeHtml(account.avatarTextColor)}">${escapeHtml(account.avatarLetter)}</span>
                      <div><strong>${escapeHtml(account.displayName)}</strong><small>${escapeHtml(account.subtitle)} · ${escapeHtml(account.badge)}</small></div>
                    </div>
                  </td>
                  <td><span class="pill-badge ${row.status === "ok" ? "pill-green" : row.status === "error" ? "pill-coral" : "pill-gray"}">${escapeHtml(statusLabel)}</span></td>
                  <td><strong>${numberOrZero(state.xp).toLocaleString("de-DE")} XP</strong><small>${escapeHtml(leagueName)}</small></td>
                  <td>${integerOrZero(state.streak)} Tage</td>
                  <td>${latest}</td>
                  <td><strong>${sessionsCount} Sitzungen</strong><small>${escapeHtml(learning)}</small></td>
                  <td>${summary ? summary.openMistakes : getOpenMistakeCount(state)}</td>
                  <td><strong>${progress.modules} Module</strong><small>${progress.themes} Themen</small></td>
                  <td>${account.key === "daniel" ? '<button type="button" class="duo-btn btn-outline activity-view-button" data-daniel-view>Aktivität ansehen</button>' : ""}</td>
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
      </div>
      ${rows.some((row) => row.summary?.truncationNote) ? '<p class="activity-truncation-note">Hinweis: Mindestens ein Profil hat genau 50 Sitzungseinträge; die 7-Tage-Auswertung kann deshalb gekürzt sein.</p>' : ""}
    `;

    body.querySelector("[data-daniel-view]")?.addEventListener("click", () => {
      if (typeof window.switchTab === "function") window.switchTab("activity");
    });
    if (refresh) refresh.disabled = false;
  }

  window.ActivityTracker = Object.freeze({
    logCompletedActivity,
    flush,
    reset,
    tickActiveSeconds,
    renderDanielsActivity,
    renderAdminOverview
  });
})();

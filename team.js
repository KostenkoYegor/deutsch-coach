(function () {
  "use strict";

  let debounceTimer = null;
  let renderRequestVersion = 0;
  let resetGeneration = 0;
  let trackedResetAt = 0;
  let trackedWeekKey = "";
  let trackedProfileKey = "";
  let trackedXpValue = null;
  let trackedTodayXpValue = null;
  const dailyXpCache = new Map();
  const lastSyncedByWeek = new Map();
  const inFlightByWeek = new Map();
  const baselineLoadedByWeek = new Map();
  const baselineReadInFlightByWeek = new Map();
  const postResetZeroByWeek = new Map();
  const CUP_BONUSES = Object.freeze({
    1: 3000,
    2: 1500,
    3: 500
  });
  const CUP_MEDALS = Object.freeze({
    1: { key: "gold", label: "Gold", shortLabel: "1." },
    2: { key: "silver", label: "Silber", shortLabel: "2." },
    3: { key: "bronze", label: "Bronze", shortLabel: "3." }
  });
  const WEEKLY_TEAM_GOAL_XP = 4800;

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

  function integerOrZero(value, maximum = null) {
    let number = Number(value);
    if (!Number.isFinite(number) || number < 0) number = 0;
    number = Math.floor(number);
    return maximum === null ? number : Math.min(number, maximum);
  }

  function numberOrZero(value) {
    const number = Number(value);
    return Number.isFinite(number) && number >= 0 ? number : 0;
  }

  function addLocalDays(date, amount) {
    const next = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12);
    next.setDate(next.getDate() + amount);
    return next;
  }

  function localDateSerial(date) {
    return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000;
  }

  function isoWeekInfo(date = new Date()) {
    const d = date instanceof Date ? date : new Date(date);
    const local = Number.isFinite(d.getTime())
      ? new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12)
      : new Date();
    const weekdayMondayBased = (local.getDay() + 6) % 7;
    const monday = addLocalDays(local, -weekdayMondayBased);
    const thursday = addLocalDays(monday, 3);
    const isoWeekYear = thursday.getFullYear();
    const jan4 = new Date(isoWeekYear, 0, 4, 12);
    const jan4MondayBased = (jan4.getDay() + 6) % 7;
    const firstThursday = addLocalDays(jan4, 3 - jan4MondayBased);
    const weekNumber = 1 + Math.floor((localDateSerial(thursday) - localDateSerial(firstThursday)) / 7);
    const dates = [];
    for (let index = 0; index < 7; index += 1) {
      dates.push(getLocalTodayStr(addLocalDays(monday, index)));
    }
    const weekKey = `${isoWeekYear}-W${String(weekNumber).padStart(2, "0")}`;
    const firstLabel = `${String(monday.getDate()).padStart(2, "0")}.${String(monday.getMonth() + 1).padStart(2, "0")}.`;
    const sunday = addLocalDays(monday, 6);
    const sundayLabel = `${String(sunday.getDate()).padStart(2, "0")}.${String(sunday.getMonth() + 1).padStart(2, "0")}.`;
    let label = `KW ${weekNumber} · ${firstLabel}–${sundayLabel}`;
    if (monday.getFullYear() !== sunday.getFullYear()) {
      label = `KW ${weekNumber} · ${String(monday.getDate()).padStart(2, "0")}.${String(monday.getMonth() + 1).padStart(2, "0")}.${monday.getFullYear()}–${String(sunday.getDate()).padStart(2, "0")}.${String(sunday.getMonth() + 1).padStart(2, "0")}.${sunday.getFullYear()}`;
    }
    return { weekKey, kwNumber: weekNumber, dates, label };
  }

  function getPastWeekInfo(weekKey) {
    const match = /^([0-9]{4})-W([0-9]{2})$/.exec(String(weekKey || ""));
    if (!match) return null;
    const isoYear = Number(match[1]);
    const weekNumber = Number(match[2]);
    if (!Number.isInteger(weekNumber) || weekNumber < 1 || weekNumber > 53) return null;
    const jan4 = new Date(isoYear, 0, 4, 12);
    const jan4MondayBased = (jan4.getDay() + 6) % 7;
    const monday = addLocalDays(jan4, -jan4MondayBased + (weekNumber - 1) * 7);
    const sunday = addLocalDays(monday, 6);
    const first = `${String(monday.getDate()).padStart(2, "0")}.${String(monday.getMonth() + 1).padStart(2, "0")}.`;
    const last = `${String(sunday.getDate()).padStart(2, "0")}.${String(sunday.getMonth() + 1).padStart(2, "0")}.`;
    let label = `KW ${weekNumber} · ${first}–${last}`;
    if (monday.getFullYear() !== sunday.getFullYear()) {
      label = `KW ${weekNumber} · ${String(monday.getDate()).padStart(2, "0")}.${String(monday.getMonth() + 1).padStart(2, "0")}.${monday.getFullYear()}–${String(sunday.getDate()).padStart(2, "0")}.${String(sunday.getMonth() + 1).padStart(2, "0")}.${sunday.getFullYear()}`;
    }
    return { weekKey, kwNumber: weekNumber, monday, sunday, label };
  }

  function stableJson(value) {
    if (Array.isArray(value)) return `[${value.map(stableJson).join(",")}]`;
    if (value && typeof value === "object") {
      return `{${Object.keys(value).sort().map((key) => `${JSON.stringify(key)}:${stableJson(value[key])}`).join(",")}}`;
    }
    return JSON.stringify(value);
  }

  function getLeagueName(totalXp) {
    try {
      if (window.DinoCore?.currentLeagueTier && window.DinoCore?.LEAGUES) {
        const tier = window.DinoCore.currentLeagueTier(totalXp);
        const league = window.DinoCore.LEAGUES[tier];
        return league?.name ? String(league.name).slice(0, 40) : "";
      }
    } catch (_) {}
    return "";
  }

  function getStateSnapshot() {
    if (typeof window.getTeamAppStateSnapshot === "function") {
      const snapshot = window.getTeamAppStateSnapshot();
      return snapshot && typeof snapshot === "object" ? snapshot : {};
    }
    return {};
  }

  function resetXpCacheIfNeeded(profileKey, weekKey, resetAt) {
    if (trackedProfileKey !== profileKey) {
      trackedProfileKey = profileKey;
      trackedResetAt = resetAt;
      trackedWeekKey = weekKey;
      dailyXpCache.clear();
      trackedXpValue = null;
      trackedTodayXpValue = null;
      return;
    }
    if (trackedWeekKey !== weekKey) {
      trackedWeekKey = weekKey;
      dailyXpCache.clear();
      trackedXpValue = null;
      trackedTodayXpValue = null;
    }
    if (resetAt > trackedResetAt) {
      trackedResetAt = resetAt;
      dailyXpCache.clear();
      trackedXpValue = null;
      trackedTodayXpValue = null;
    }
  }

  function computeSnapshot() {
    const profile = window.currentAuthProfile;
    const profileKey = profile?.profileKey || "";
    const state = getStateSnapshot();
    const week = isoWeekInfo(new Date());
    const resetAt = integerOrZero(state.resetAt);
    resetXpCacheIfNeeded(profileKey, week.weekKey, resetAt);

    const today = getLocalTodayStr();
    const resetDate = resetAt ? getLocalTodayStr(new Date(resetAt)) : "";
    const dailyStats = state.dailyStats && typeof state.dailyStats === "object" ? state.dailyStats : {};

    let activeSeconds = 0;
    let roundsCount = 0;
    week.dates.forEach((date) => {
      if (resetDate && date < resetDate) return;
      const row = dailyStats[date];
      if (!row || typeof row !== "object" || Array.isArray(row)) return;
      activeSeconds += integerOrZero(row.activeSeconds);
      roundsCount += integerOrZero(row.tasksTotal);
    });

    let todayXp = integerOrZero(state.todayXp);
    if (state.lastActiveDate !== today || (resetDate && today < resetDate)) todayXp = 0;
    const totalXp = integerOrZero(state.xp, 10000000);
    const cacheKey = `${week.weekKey}|${today}`;
    if (postResetZeroByWeek.get(week.weekKey) === true) {
      todayXp = 0;
      dailyXpCache.set(cacheKey, 0);
    } else {
      const existingToday = integerOrZero(dailyXpCache.get(cacheKey));
      dailyXpCache.set(cacheKey, Math.max(existingToday, todayXp));
    }

    const dailyXp = {};
    week.dates.forEach((date) => {
      const key = `${week.weekKey}|${date}`;
      const xp = integerOrZero(dailyXpCache.get(key));
      if (xp > 0) dailyXp[date] = xp;
    });

    let weeklyXp = Object.values(dailyXp).reduce((sum, xp) => sum + xp, 0);
    weeklyXp = integerOrZero(weeklyXp, 1000000);
    const daysActive = week.dates.filter((date) => {
      const xp = integerOrZero(dailyXpCache.get(`${week.weekKey}|${date}`));
      const row = dailyStats[date];
      const seconds = resetDate && date < resetDate
        ? 0
        : (row && typeof row === "object" ? integerOrZero(row.activeSeconds) : 0);
      return xp > 0 || seconds > 0;
    }).length;

    const streak = integerOrZero(state.streak, 3650);
    const league = getLeagueName(totalXp).slice(0, 40);
    const snapshot = {
      weekKey: week.weekKey,
      weeklyXp,
      activeSeconds: integerOrZero(activeSeconds, 604800),
      daysActive: integerOrZero(daysActive, 7),
      roundsCount: integerOrZero(roundsCount, 100000),
      totalXp,
      streak,
      resetAt,
      updatedAt: new Date().toISOString()
    };
    if (league) snapshot.league = league;
    if (Object.keys(dailyXp).length) snapshot.dailyXp = dailyXp;
    return snapshot;
  }

  function buildCanonicalSnapshot(snapshot) {
    return {
      weeklyXp: integerOrZero(snapshot.weeklyXp),
      activeSeconds: integerOrZero(snapshot.activeSeconds),
      daysActive: integerOrZero(snapshot.daysActive),
      roundsCount: integerOrZero(snapshot.roundsCount),
      totalXp: integerOrZero(snapshot.totalXp),
      streak: integerOrZero(snapshot.streak),
      league: typeof snapshot.league === "string" ? snapshot.league.slice(0, 40) : "",
      resetAt: integerOrZero(snapshot.resetAt),
      dailyXp: snapshot.dailyXp && typeof snapshot.dailyXp === "object"
        ? Object.keys(snapshot.dailyXp).sort().reduce((result, key) => {
            result[key] = integerOrZero(snapshot.dailyXp[key]);
            return result;
          }, {})
        : {}
    };
  }

  function canonicalSignature(snapshot) {
    return stableJson(buildCanonicalSnapshot(snapshot));
  }

  function hydrateOwnBaseline(weekKey, existing) {
    const week = isoWeekInfo(new Date());
    const state = getStateSnapshot();
    const resetAt = integerOrZero(state.resetAt);
    const resetDate = resetAt ? getLocalTodayStr(new Date(resetAt)) : "";
    const today = getLocalTodayStr();
    const existingUpdatedAt = existing && typeof existing.updatedAt === "string"
      ? Date.parse(existing.updatedAt)
      : NaN;
    const freshReset = resetAt > 0 &&
      (!Number.isFinite(existingUpdatedAt) || resetAt > existingUpdatedAt);

    dailyXpCache.clear();
    postResetZeroByWeek.delete(weekKey);

    if (freshReset) {
      postResetZeroByWeek.set(weekKey, true);
      dailyXpCache.set(`${weekKey}|${today}`, 0);
      trackedResetAt = resetAt;
      trackedWeekKey = weekKey;
      trackedProfileKey = window.currentAuthProfile?.profileKey || "";
      return true;
    }

    const existingDailyXp = existing?.dailyXp && typeof existing.dailyXp === "object"
      ? existing.dailyXp
      : {};

    week.dates.forEach((date) => {
      if (date >= today) return;
      if (resetDate && date < resetDate) return;
      const xp = integerOrZero(existingDailyXp[date], 1000000);
      if (xp > 0) dailyXpCache.set(`${weekKey}|${date}`, xp);
    });

    let currentVerifiedTodayXp = integerOrZero(state.todayXp, 1000000);
    if (state.lastActiveDate !== today || (resetDate && today < resetDate)) {
      currentVerifiedTodayXp = 0;
    }

    const existingTodayXp = integerOrZero(existingDailyXp[today], 1000000);
    dailyXpCache.set(`${weekKey}|${today}`, Math.max(existingTodayXp, currentVerifiedTodayXp));
    return true;
  }

  async function ensureBaselineLoaded(snapshot, timeoutMs = 2000) {
    const weekKey = snapshot?.weekKey || isoWeekInfo(new Date()).weekKey;
    if (baselineLoadedByWeek.get(weekKey) === true) {
      return true;
    }

    if (baselineReadInFlightByWeek.has(weekKey)) {
      await raceWithTimeout(baselineReadInFlightByWeek.get(weekKey).promise, timeoutMs);
      return baselineLoadedByWeek.get(weekKey) === true;
    }

    const profile = window.currentAuthProfile;
    const database = getDatabase();
    if (!profile?.profileKey || !database || !window.isCloudHydrated) return false;

    const generation = resetGeneration;
    const profileKey = profile.profileKey;
    const readPromise = database.ref(`/team/weekly/${weekKey}/${profileKey}`).once("value")
      .then((nextSnapshot) => ({
        ok: true,
        value: nextSnapshot ? nextSnapshot.val() : null
      }))
      .catch(() => ({ ok: false, value: null }));
    const entry = { generation, promise: readPromise };
    baselineReadInFlightByWeek.set(weekKey, entry);
    readPromise.finally(() => {
      if (baselineReadInFlightByWeek.get(weekKey) === entry) {
        baselineReadInFlightByWeek.delete(weekKey);
      }
    });

    const result = await raceWithTimeout(readPromise, timeoutMs);
    if (!result || result.ok !== true || generation !== resetGeneration) {
      return false;
    }

    if (result.value === null || result.value === undefined) {
      baselineLoadedByWeek.set(weekKey, true);
      return true;
    }

    hydrateOwnBaseline(weekKey, result.value);
    if (generation === resetGeneration &&
        window.currentAuthProfile?.profileKey === profileKey) {
      baselineLoadedByWeek.set(weekKey, true);
      return true;
    }
    return false;
  }

  function raceWithTimeout(promise, timeoutMs) {
    let timer = null;
    const timeout = new Promise((resolve) => {
      timer = setTimeout(() => resolve(false), timeoutMs);
    });
    return Promise.race([
      Promise.resolve(promise),
      timeout
    ]).finally(() => {
      if (timer) clearTimeout(timer);
    });
  }

  function buildWritePayload(snapshot) {
    const payload = {
      weeklyXp: integerOrZero(snapshot.weeklyXp, 1000000),
      activeSeconds: integerOrZero(snapshot.activeSeconds, 604800),
      daysActive: integerOrZero(snapshot.daysActive, 7),
      totalXp: integerOrZero(snapshot.totalXp, 10000000),
      streak: integerOrZero(snapshot.streak, 3650),
      updatedAt: new Date().toISOString(),
      roundsCount: integerOrZero(snapshot.roundsCount, 100000)
    };
    if (snapshot.league) payload.league = String(snapshot.league).slice(0, 40);
    if (snapshot.dailyXp && typeof snapshot.dailyXp === "object") {
      const dailyXp = {};
      Object.keys(snapshot.dailyXp).sort().forEach((key) => {
        if (/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(key)) {
          const xp = integerOrZero(snapshot.dailyXp[key], 1000000);
          if (xp > 0) dailyXp[key] = xp;
        }
      });
      if (Object.keys(dailyXp).length) payload.dailyXp = dailyXp;
    }
    return payload;
  }

  function startWrite(snapshot, timeoutMs = 2000) {
    const profile = window.currentAuthProfile;
    const database = getDatabase();
    if (!database || !window.isCloudHydrated || !profile?.inTeam) return Promise.resolve(false);
    const weekKey = snapshot.weekKey;
    const profileKey = profile.profileKey;
    if (!weekKey || !profileKey) return Promise.resolve(false);
    if (inFlightByWeek.has(weekKey)) return inFlightByWeek.get(weekKey).promise;

    const generation = resetGeneration;
    const payload = buildWritePayload(snapshot);
    let setResult = false;
    const setPromise = database.ref(`/team/weekly/${weekKey}/${profileKey}`).set(payload)
      .then(() => {
        setResult = true;
        if (generation === resetGeneration &&
            window.currentAuthProfile?.profileKey === profileKey &&
            window.isCloudHydrated) {
          lastSyncedByWeek.set(weekKey, {
            signature: canonicalSignature(snapshot),
            snapshot: { ...snapshot }
          });
        }
        return true;
      })
      .catch(() => {
        setResult = false;
        return false;
      })
      .finally(() => {
        const entry = inFlightByWeek.get(weekKey);
        if (entry && entry.generation === generation) inFlightByWeek.delete(weekKey);
      });

    const entry = { generation, promise: setPromise };
    inFlightByWeek.set(weekKey, entry);
    return raceWithTimeout(setPromise, timeoutMs).then(() => setResult);
  }

  function canSync() {
    const profile = window.currentAuthProfile;
    return Boolean(profile?.inTeam === true && window.isCloudHydrated && getDatabase());
  }

  function meaningfulDinoChange(snapshot) {
    const current = isoWeekInfo(new Date()).weekKey;
    const previous = lastSyncedByWeek.get(current);
    if (!previous) return true;
    const before = previous.snapshot || {};
    if (integerOrZero(snapshot.weeklyXp) !== integerOrZero(before.weeklyXp)) return true;
    if (integerOrZero(snapshot.roundsCount) !== integerOrZero(before.roundsCount)) return true;
    if (integerOrZero(snapshot.daysActive) !== integerOrZero(before.daysActive)) return true;
    if (integerOrZero(snapshot.streak) !== integerOrZero(before.streak)) return true;
    if (integerOrZero(snapshot.totalXp) !== integerOrZero(before.totalXp)) return true;
    if (integerOrZero(snapshot.resetAt) !== integerOrZero(before.resetAt)) return true;
    return integerOrZero(snapshot.activeSeconds) - integerOrZero(before.activeSeconds) >= 30;
  }

  async function syncIfChanged(options = {}) {
    if (!canSync()) return false;
    let snapshot = computeSnapshot();
    const weekKey = snapshot.weekKey;
    const optionsObject = typeof options === "number" ? { timeoutMs: options } : (options || {});
    const timeoutMs = integerOrZero(optionsObject.timeoutMs, 2000) || 2000;
    const baselineReady = await ensureBaselineLoaded(snapshot, timeoutMs);
    if (!baselineReady) return false;
    snapshot = computeSnapshot();
    const hydratedWeekKey = snapshot.weekKey;
    if (hydratedWeekKey !== weekKey) return false;

    const previous = lastSyncedByWeek.get(hydratedWeekKey);
    const signature = canonicalSignature(snapshot);

    if (!optionsObject.force &&
        (optionsObject.reason === "dino" || optionsObject.reason === "lifecycle") &&
        !meaningfulDinoChange(snapshot)) {
      return false;
    }

    if (previous && previous.signature === signature) return false;
    if (inFlightByWeek.has(hydratedWeekKey)) {
      await raceWithTimeout(inFlightByWeek.get(hydratedWeekKey).promise, timeoutMs);
      const latest = lastSyncedByWeek.get(hydratedWeekKey);
      if (latest && latest.signature === signature) return true;
    }
    return startWrite(snapshot, timeoutMs);
  }

  async function flush(timeoutMs = 2000) {
    if (debounceTimer) {
      clearTimeout(debounceTimer);
      debounceTimer = null;
    }
    if (!canSync()) return false;
    const deadline = Date.now() + Math.max(0, integerOrZero(timeoutMs, 2500));
    let snapshot = computeSnapshot();
    let weekKey = snapshot.weekKey;
    const remainingBaselineMs = Math.max(0, deadline - Date.now());
    const baselineReady = await ensureBaselineLoaded(snapshot, remainingBaselineMs);
    if (!baselineReady) return false;
    snapshot = computeSnapshot();
    weekKey = snapshot.weekKey;
    if (inFlightByWeek.has(weekKey)) {
      const remaining = Math.max(0, deadline - Date.now());
      await raceWithTimeout(inFlightByWeek.get(weekKey).promise, remaining);
      snapshot = computeSnapshot();
      weekKey = snapshot.weekKey;
    }
    const previous = lastSyncedByWeek.get(weekKey);
    if (previous && previous.signature === canonicalSignature(snapshot)) return true;
    return startWrite(snapshot, Math.max(0, deadline - Date.now()));
  }

  function reset() {
    resetGeneration += 1;
    renderRequestVersion += 1;
    if (debounceTimer) clearTimeout(debounceTimer);
    debounceTimer = null;
    inFlightByWeek.clear();
    baselineReadInFlightByWeek.clear();
    baselineLoadedByWeek.clear();
    postResetZeroByWeek.clear();
    lastSyncedByWeek.clear();
    dailyXpCache.clear();
    trackedResetAt = 0;
    trackedWeekKey = "";
    trackedProfileKey = "";
    trackedXpValue = null;
    trackedTodayXpValue = null;
  }

  function leaveTab() {
    renderRequestVersion += 1;
  }

  function fetchTeamSnapshot(timeoutMs = 12000) {
    const database = getDatabase();
    if (!database) return Promise.reject(new Error("Keine Datenbankverbindung"));
    const promise = database.ref("/team/weekly").orderByKey().limitToLast(52).once("value");
    let timer = null;
    return Promise.race([
      promise,
      new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error("Timeout")), timeoutMs);
      })
    ]).finally(() => {
      if (timer) clearTimeout(timer);
    });
  }

  function getErrorKind(error) {
    const code = error && error.code;
    const message = String(error && (error.message || error) || "");
    if (code === "PERMISSION_DENIED" || message.includes("PERMISSION_DENIED")) return "permission";
    if (message.includes("Timeout")) return "timeout";
    return "offline";
  }

  function normalizeSnapshot(key, value) {
    const row = value && typeof value === "object" && !Array.isArray(value) ? value : {};
    const normalized = {
      profileKey: String(key || ""),
      weeklyXp: integerOrZero(row.weeklyXp, 1000000),
      activeSeconds: integerOrZero(row.activeSeconds, 604800),
      daysActive: integerOrZero(row.daysActive, 7),
      totalXp: integerOrZero(row.totalXp, 10000000),
      streak: integerOrZero(row.streak, 3650),
      updatedAt: typeof row.updatedAt === "string" ? row.updatedAt.slice(0, 40) : ""
    };
    if (typeof row.league === "string") normalized.league = row.league.slice(0, 40);
    if (typeof row.roundsCount === "number" && Number.isFinite(row.roundsCount) && row.roundsCount >= 0) {
      normalized.roundsCount = integerOrZero(row.roundsCount, 100000);
    }
    if (row.dailyXp && typeof row.dailyXp === "object" && !Array.isArray(row.dailyXp)) {
      normalized.dailyXp = {};
      Object.keys(row.dailyXp).sort().forEach((dayKey) => {
        if (/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(dayKey)) {
          const xp = integerOrZero(row.dailyXp[dayKey], 1000000);
          if (xp > 0) normalized.dailyXp[dayKey] = xp;
        }
      });
    }
    return normalized;
  }

  function getProfileMetadata(profileKey) {
    const account = window.PROFILE_ACCOUNTS?.[profileKey];
    if (account) return account;
    const safeKey = String(profileKey || "unbekannt");
    return {
      key: safeKey,
      displayName: safeKey.charAt(0).toUpperCase() + safeKey.slice(1),
      subtitle: "Profil",
      badge: "Historisch",
      avatarLetter: safeKey.charAt(0).toUpperCase() || "?",
      avatarColor: "#94a3b8",
      avatarTextColor: "#ffffff"
    };
  }

  function formatClock(value) {
    const date = value ? new Date(value) : null;
    if (!date || !Number.isFinite(date.getTime())) return "–";
    return `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
  }

  function formatPastSnapshotTime(updatedAt) {
    if (!updatedAt) return "";
    const date = new Date(updatedAt);
    return Number.isFinite(date.getTime()) ? ` · ${formatClock(date)}` : "";
  }

  function updateTeamHeader(container, subtitle) {
    const page = container.querySelector(".team-page");
    if (!page) return;
    const profile = window.currentAuthProfile;
    const subtitleNode = page.querySelector("#team-header-subtitle");
    if (subtitleNode) subtitleNode.textContent = subtitle || isoWeekInfo(new Date()).label;

    const badge = page.querySelector("#team-profile-badge");
    if (badge) {
      const inTeam = profile?.inTeam === true;
      badge.className = `team-profile-badge ${inTeam ? "team-profile-badge-active" : "team-profile-badge-spectator"}`;
      badge.textContent = inTeam ? "Im Team" : "Zuschauer";
    }
  }

  function ensureTeamShell(container) {
    let page = container.querySelector(".team-page");
    if (!page) {
      container.innerHTML = `
        <div class="team-page">
          <div class="section-head-card team-header">
            <div>
              <h1 class="page-heading">Team &amp; Wochen-Cup</h1>
              <p class="page-sub" id="team-header-subtitle">${escapeHtml(isoWeekInfo(new Date()).label)}</p>
            </div>
            <svg class="team-header-trophy" viewBox="0 0 96 96" aria-hidden="true">
              <defs>
                <linearGradient id="team-trophy-gold" x1="0" y1="1" x2="1" y2="0">
                  <stop offset="0" stop-color="#d97706"/>
                  <stop offset=".5" stop-color="#fbbf24"/>
                  <stop offset="1" stop-color="#fde68a"/>
                </linearGradient>
              </defs>
              <circle cx="48" cy="48" r="41" fill="rgba(255,255,255,.055)" stroke="rgba(253,230,138,.38)" stroke-width="1.5"/>
              <path d="M31 25h34v9c0 13-7 22-17 22S31 47 31 34v-9Z" fill="url(#team-trophy-gold)" stroke="#fff7d6" stroke-width="1.4"/>
              <path d="M31 31H21v5c0 9 6 14 15 14M65 31h10v5c0 9-6 14-15 14M48 56v12M39 70h18" fill="none" stroke="#facc15" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
              <circle cx="48" cy="40" r="7" fill="#fff7d6" opacity=".7"/>
            </svg>
            <div class="team-header-actions">
              <span id="team-profile-badge" class="team-profile-badge team-profile-badge-spectator">Zuschauer</span>
              <button type="button" class="duo-btn btn-outline team-refresh-button" data-team-refresh>Aktualisieren</button>
            </div>
          </div>
          <div id="team-body"></div>
        </div>`;
      page = container.querySelector(".team-page");
    }

    const refresh = page?.querySelector("[data-team-refresh]");
    if (refresh && !refresh.dataset.teamRefreshBound) {
      refresh.dataset.teamRefreshBound = "true";
      refresh.addEventListener("click", () => render(container));
    }
    updateTeamHeader(container);
    return page;
  }

  function renderLoading(container) {
    ensureTeamShell(container);
    updateTeamHeader(container);
    const body = container.querySelector("#team-body");
    if (!body) return;
    body.innerHTML = `
      <div class="empty-state team-loading-card">
        <strong>Synchronisierung…</strong>
        <p>Die aktuelle Wochenübersicht wird geladen.</p>
      </div>`;
  }

  function renderError(container, kind) {
    const permission = kind === "permission";
    const title = permission
      ? "Team-Bereich ist in Firebase noch nicht freigeschaltet"
      : "Teamdaten momentan nicht erreichbar";
    const note = permission
      ? "Bitte die aktualisierte database.rules.json in der Firebase Console (Regeln) veröffentlichen und anschließend auf Aktualisieren klicken."
      : "Offline oder Timeout. Bitte die Verbindung prüfen und anschließend auf Aktualisieren klicken.";
    ensureTeamShell(container);
    updateTeamHeader(container);
    const body = container.querySelector("#team-body");
    if (!body) return;
    body.innerHTML = `
      <div class="empty-state team-error-state">
        <strong>${escapeHtml(title)}</strong>
        <p>${escapeHtml(note)}</p>
      </div>`;
  }

  function buildCurrentRows(currentMap, weekKey) {
    const rows = [];
    const accounts = window.PROFILE_ACCOUNTS && typeof window.PROFILE_ACCOUNTS === "object"
      ? window.PROFILE_ACCOUNTS
      : {};
    Object.values(accounts).filter((account) => account.inTeam === true).forEach((account) => {
      const row = currentMap[account.key]
        ? normalizeSnapshot(account.key, currentMap[account.key])
        : normalizeSnapshot(account.key, null);
      rows.push({ account, row });
    });
    rows.sort((left, right) =>
      right.row.weeklyXp - left.row.weeklyXp ||
      right.row.daysActive - left.row.daysActive ||
      right.row.activeSeconds - left.row.activeSeconds ||
      right.row.streak - left.row.streak ||
      left.account.displayName.localeCompare(right.account.displayName, "de")
    );
    return rows;
  }

  function sortCupRows(rows) {
    return rows.sort((left, right) =>
      right.row.weeklyXp - left.row.weeklyXp ||
      right.row.daysActive - left.row.daysActive ||
      right.row.activeSeconds - left.row.activeSeconds ||
      right.row.totalXp - left.row.totalXp ||
      left.account.displayName.localeCompare(right.account.displayName, "de")
    );
  }

  function getCupPlacements(weekMap) {
    if (!weekMap || typeof weekMap !== "object") return [];
    const accounts = window.PROFILE_ACCOUNTS && typeof window.PROFILE_ACCOUNTS === "object"
      ? window.PROFILE_ACCOUNTS
      : {};
    const rows = Object.values(accounts)
      .filter((account) => account.inTeam === true)
      .map((account) => ({
        account,
        row: weekMap[account.key]
          ? normalizeSnapshot(account.key, weekMap[account.key])
          : normalizeSnapshot(account.key, null)
      }))
      .filter((item) => item.row.weeklyXp > 0);
    return sortCupRows(rows).slice(0, 3).map((item, index) => ({
      ...item,
      place: index + 1,
      medal: CUP_MEDALS[index + 1],
      bonusXp: CUP_BONUSES[index + 1]
    }));
  }

  async function processCupPayouts(rawWeeks) {
    const profile = window.currentAuthProfile;
    const database = getDatabase();
    if (!database || !window.isCloudHydrated || profile?.inTeam !== true) return;
    const currentWeekKey = isoWeekInfo(new Date()).weekKey;
    const completedKeys = Object.keys(rawWeeks || {})
      .filter((key) => key !== currentWeekKey && /^[0-9]{4}-W(0[1-9]|[1-4][0-9]|5[0-3])$/.test(key))
      .sort((a, b) => b.localeCompare(a))
      .slice(0, 52);

    for (const weekKey of completedKeys) {
      const weekMap = rawWeeks[weekKey] && typeof rawWeeks[weekKey] === "object"
        ? rawWeeks[weekKey]
        : {};
      const placements = getCupPlacements(weekMap);
      const ownPlacement = placements.find((item) => item.account.key === profile.profileKey);
      if (!ownPlacement) continue;

      const payoutRef = database.ref(`/team/cups/${weekKey}/${profile.profileKey}`);
      let result;
      try {
        result = await payoutRef.transaction((existing) => {
          if (existing !== null && existing !== undefined) return;
          return {
            place: ownPlacement.place,
            medal: ownPlacement.medal.key,
            bonusXp: ownPlacement.bonusXp,
            weeklyXp: ownPlacement.row.weeklyXp,
            awardedAt: new Date().toISOString(),
            status: "awarded"
          };
        });
      } catch (_) {
        continue;
      }

      if (!result?.committed) continue;
      if (typeof window.awardWeeklyCupXP === "function") {
        window.awardWeeklyCupXP(ownPlacement.bonusXp);
      } else if (typeof window.awardXP === "function") {
        window.awardXP(ownPlacement.bonusXp, false, {
          countsForDailyGoal: false,
          skipAchievementCheck: false,
          skipSave: false
        });
      }
      if (typeof syncIfChanged === "function") {
        syncIfChanged({ force: true, timeoutMs: 2000 }).catch(() => {});
      }
    }
  }

  function buildOlympicStandings(rawWeeks) {
    const currentWeekKey = isoWeekInfo(new Date()).weekKey;
    const accounts = window.PROFILE_ACCOUNTS && typeof window.PROFILE_ACCOUNTS === "object"
      ? window.PROFILE_ACCOUNTS
      : {};
    const standings = Object.values(accounts)
      .filter((account) => account.inTeam === true)
      .map((account) => ({
        account,
        gold: 0,
        silver: 0,
        bronze: 0,
        seasonXp: 0,
        bonusXp: 0,
        totalCups: 0
      }));
    const standingsByKey = new Map(standings.map((item) => [item.account.key, item]));
    const completedKeys = Object.keys(rawWeeks || {})
      .filter((key) => key !== currentWeekKey && /^[0-9]{4}-W(0[1-9]|[1-4][0-9]|5[0-3])$/.test(key))
      .sort((a, b) => b.localeCompare(a))
      .slice(0, 52);

    completedKeys.forEach((weekKey) => {
      const weekMap = rawWeeks[weekKey] && typeof rawWeeks[weekKey] === "object"
        ? rawWeeks[weekKey]
        : {};
      getCupPlacements(weekMap).forEach((placement) => {
        const standing = standingsByKey.get(placement.account.key);
        if (!standing) return;
        if (placement.place === 1) standing.gold += 1;
        if (placement.place === 2) standing.silver += 1;
        if (placement.place === 3) standing.bronze += 1;
        standing.totalCups += 1;
        standing.seasonXp += placement.row.weeklyXp;
        standing.bonusXp += placement.bonusXp;
      });
    });

    standings.sort((left, right) =>
      right.gold - left.gold ||
      right.silver - left.silver ||
      right.bronze - left.bronze ||
      right.totalCups - left.totalCups ||
      right.seasonXp - left.seasonXp ||
      left.account.displayName.localeCompare(right.account.displayName, "de")
    );
    return standings.map((item, index) => ({ ...item, rank: index + 1 }));
  }

  function rankRows(rows) {
    if (!rows.length) return [];
    const topXp = rows[0].row.weeklyXp;
    let previousXp = null;
    let rank = 0;
    let tieCount = 0;
    rows.forEach((item, index) => {
      if (item.row.weeklyXp !== previousXp) {
        rank = index + 1;
        previousXp = item.row.weeklyXp;
        tieCount = item.row.weeklyXp > 0
          ? rows.filter((candidate) => candidate.row.weeklyXp === item.row.weeklyXp).length
          : 0;
      }
      item.rank = rank;
      item.shared = item.row.weeklyXp > 0 && tieCount > 1;
    });
    if (topXp === 0) {
      rows.forEach((item) => { item.rank = null; item.shared = false; });
    }
    return rows;
  }

  function renderTeam(container, fetchedValue) {
    const week = isoWeekInfo(new Date());
    const profile = window.currentAuthProfile;
    const rawWeeks = fetchedValue && typeof fetchedValue === "object" ? fetchedValue : {};
    const currentRaw = rawWeeks[week.weekKey] && typeof rawWeeks[week.weekKey] === "object"
      ? rawWeeks[week.weekKey]
      : {};
    const currentMap = { ...currentRaw };

    if (profile?.inTeam === true && baselineLoadedByWeek.get(week.weekKey) === true) {
      const local = computeSnapshot();
      currentMap[profile.profileKey] = buildWritePayload(local);
    }

    const rows = rankRows(buildCurrentRows(currentMap, week.weekKey));
    const teamXp = rows.reduce((sum, item) => sum + item.row.weeklyXp, 0);
    const goal = Number.isFinite(Number(window.WEEKLY_TEAM_GOAL_XP))
      ? integerOrZero(window.WEEKLY_TEAM_GOAL_XP, 100000)
      : WEEKLY_TEAM_GOAL_XP;
    const percent = goal > 0 ? Math.max(0, Math.min(100, Math.round((teamXp / goal) * 100))) : 0;
    const remaining = Math.max(0, goal - teamXp);
    const inTeam = profile?.inTeam === true;

    const latestUpdated = rows.map((item) => item.row.updatedAt).filter(Boolean)
      .map((value) => new Date(value).getTime()).filter(Number.isFinite).sort((a, b) => b - a)[0];
    const updatedLabel = latestUpdated ? formatClock(new Date(latestUpdated)) : "–";

    const topXp = rows.length ? rows[0].row.weeklyXp : 0;
    const rankingHtml = topXp === 0
      ? '<p class="team-start-message">Startet die erste Runde dieser Woche!</p>'
      : "";

    const rankingCards = rows.map((item) => {
      const account = item.account;
      const row = item.row;
      const rankLabel = topXp === 0
        ? "Bereit"
        : item.shared
          ? `Gleichstand · #${item.rank}`
          : `#${item.rank}`;
      const gap = topXp - row.weeklyXp;
      const gapLabel = gap === 0
        ? (topXp > 0 ? "Führungsposition" : "Noch 0 XP")
        : `${gap.toLocaleString("de-DE")} XP Rückstand`;
      const rankPodiumClass = topXp === 0
        ? "is-neutral"
        : item.rank === 1
          ? "is-first"
          : item.rank === 2
            ? "is-second"
            : item.rank === 3
              ? "is-third"
              : "is-neutral";
      const badgePodiumClass = rankPodiumClass === "is-first"
        ? "is-first"
        : rankPodiumClass === "is-second"
          ? "is-second"
          : rankPodiumClass === "is-third"
            ? "is-third"
            : "";
      const maxDailyXp = Math.max(1, ...Object.values(row.dailyXp || {}).map((xp) => integerOrZero(xp)));
      const pills = week.dates.map((date, index) => {
        const xp = integerOrZero(row.dailyXp?.[date]);
        const height = xp > 0 ? Math.max(18, Math.round((xp / maxDailyXp) * 100)) : 8;
        const dayLabel = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"][index];
        return `<div class="team-day-pill ${xp > 0 ? "has-xp" : ""}" title="${escapeHtml(`${dayLabel}: ${xp} XP`)}">
          <span class="team-day-bar" style="height:${height}%"></span>
          <small>${dayLabel}</small>
        </div>`;
      }).join("");
      const rounds = typeof row.roundsCount === "number"
        ? `<span><b>${row.roundsCount.toLocaleString("de-DE")}</b><small>Runden</small></span>`
        : "";
      return `
        <article class="team-rank-card ${rankPodiumClass}">
          <div class="team-rank-head">
            <span class="team-rank-badge ${badgePodiumClass}">${escapeHtml(rankLabel)}</span>
            <div class="team-account">
              <span class="team-avatar" style="background:${escapeHtml(account.avatarColor)};color:${escapeHtml(account.avatarTextColor)}">${escapeHtml(account.avatarLetter)}</span>
              <div><strong>${escapeHtml(account.displayName)}</strong><small>${escapeHtml(account.subtitle)} · ${escapeHtml(account.badge)}</small></div>
            </div>
          </div>
          <div class="team-rank-metrics">
            <span><b>${row.weeklyXp.toLocaleString("de-DE")} XP</b><small>Wochen-XP</small></span>
            <span><b>${Math.floor(row.activeSeconds / 60)} Min.</b><small>Aktiv</small></span>
            ${rounds}
            <span><b>${row.daysActive}/7</b><small>Tage aktiv</small></span>
            <span><b>${row.streak} Tage</b><small>Streak</small></span>
            <span><b>${row.totalXp.toLocaleString("de-DE")} XP</b><small>Gesamt-XP</small></span>
            <span><b>${escapeHtml(row.league || "–")}</b><small>Liga</small></span>
            <span><b>${escapeHtml(gapLabel)}</b><small>XP-Differenz</small></span>
          </div>
          <div class="team-week-pills" aria-label="Mo bis So">${pills}</div>
        </article>`;
    }).join("");

    const challengeItems = [];
    if (teamXp >= goal && goal > 0) challengeItems.push("Team-Ziel erreicht");
    if (rows.some((item) => item.row.daysActive >= 3)) challengeItems.push("3+ aktive Tage");
    if (topXp > 0) {
      const leaders = rows.filter((item) => item.row.weeklyXp === topXp);
      if (leaders.length === 1) challengeItems.push("Meiste XP der Woche");
      else challengeItems.push("Geteilte Spitzen-XP");
    }
    const challenges = challengeItems.length
      ? challengeItems.map((label, index) => `<span class="team-challenge-pill challenge-accent-${index % 3}">${escapeHtml(label)}</span>`).join("")
      : '<span class="team-challenge-empty">Noch keine Wochen-Challenge erreicht</span>';

    const historyKeys = Object.keys(rawWeeks)
      .filter((key) => key !== week.weekKey && /^[0-9]{4}-W(0[1-9]|[1-4][0-9]|5[0-3])$/.test(key))
      .sort((a, b) => b.localeCompare(a))
      .slice(0, 8);

    const historyCards = historyKeys.map((weekKey) => {
      const weekInfo = getPastWeekInfo(weekKey);
      const weekMap = rawWeeks[weekKey] && typeof rawWeeks[weekKey] === "object" ? rawWeeks[weekKey] : {};
      const placements = getCupPlacements(weekMap);
      const memberCells = placements.length
        ? placements.map((item) => {
          const medalIcon = item.medal.key === "gold"
            ? '<svg class="team-medal-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h10v5a5 5 0 0 1-10 0V3Z" fill="#fbbf24" stroke="#fef3c7" stroke-width="1"/><path d="M12 13v4m-4 4h8M9 17h6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>'
            : item.medal.key === "silver"
              ? '<svg class="team-medal-svg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="9" r="6" fill="#cbd5e1" stroke="#f1f5f9" stroke-width="1"/><path d="M12 15v6l-3-2-3 2v-7M12 21l3-2 3 2v-7" fill="#94a3b8" stroke="#e2e8f0" stroke-width=".8"/></svg>'
              : '<svg class="team-medal-svg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="9" r="6" fill="#d48a4a" stroke="#fed7aa" stroke-width="1"/><path d="M12 15v6l-3-2-3 2v-7M12 21l3-2 3 2v-7" fill="#a16207" stroke="#fdba74" stroke-width=".8"/></svg>';
          return `
          <div class="team-history-member team-history-${item.medal.key}">
            <span class="team-history-place-medal">${medalIcon}<b>${item.place}.</b></span>
            <span class="team-history-avatar" style="background:${escapeHtml(item.account.avatarColor)};color:${escapeHtml(item.account.avatarTextColor)}">${escapeHtml(item.account.avatarLetter)}</span>
            <div>
              <strong>${escapeHtml(item.account.displayName)}</strong>
              <small>${item.row.weeklyXp.toLocaleString("de-DE")} XP</small>
              <span class="team-history-bonus">+${item.bonusXp.toLocaleString("de-DE")} XP</span>
            </div>
          </div>`;
        }).join("")
        : '<div class="team-history-no-cups">Keine Runde · 0 XP</div>';
      const winnerBadge = placements.length
        ? `<span class="team-cup-winner"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h10v5a5 5 0 0 1-10 0V3Zm0 3H4v2c0 3 2 5 5 5m8-7h3v2c0 3-2 5-5 5M12 13v5m-4 3h8" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>${escapeHtml(placements[0].account.displayName)}</span>`
        : '<span class="team-cup-winner team-cup-neutral">Keine Runde</span>';
      const label = weekInfo ? weekInfo.label : escapeHtml(weekKey);
      return `
        <article class="team-history-card">
          <div class="team-history-head"><strong>${escapeHtml(label)}</strong>${winnerBadge}</div>
          <div class="team-history-members">${memberCells}</div>
        </article>`;
    }).join("");

    const historyHtml = historyCards
      ? `<div class="team-history-scroll"><div class="team-history-list">${historyCards}</div></div>`
      : '<div class="empty-state team-history-empty"><strong>Noch keine Vorwochen</strong><p>Abgeschlossene Wochen erscheinen hier.</p></div>';

    const olympicStandings = buildOlympicStandings(rawWeeks);
    const completedWeekCount = Object.keys(rawWeeks)
      .filter((key) => key !== week.weekKey && /^[0-9]{4}-W(0[1-9]|[1-4][0-9]|5[0-3])$/.test(key))
      .length;
    const standingsRows = olympicStandings.map((item) => `
      <tr class="${item.rank <= 3 ? `team-olympic-rank-${item.rank}` : ""}">
        <td class="team-olympic-rank">${item.rank}</td>
        <td>
          <div class="team-olympic-member">
            <span class="team-history-avatar" style="background:${escapeHtml(item.account.avatarColor)};color:${escapeHtml(item.account.avatarTextColor)}">${escapeHtml(item.account.avatarLetter)}</span>
            <strong>${escapeHtml(item.account.displayName)}</strong>
          </div>
        </td>
        <td class="team-medal-gold"><span class="team-cup-count team-cup-count-gold ${item.gold ? "" : "is-zero"}">${item.gold}</span></td>
        <td class="team-medal-silver"><span class="team-cup-count team-cup-count-silver ${item.silver ? "" : "is-zero"}">${item.silver}</span></td>
        <td class="team-medal-bronze"><span class="team-cup-count team-cup-count-bronze ${item.bronze ? "" : "is-zero"}">${item.bronze}</span></td>
        <td class="team-medal-total"><span class="team-cup-total">${item.totalCups}</span>${item.bonusXp > 0 ? `<small class="team-cup-bonus">+${item.bonusXp.toLocaleString("de-DE")} XP</small>` : ""}</td>
      </tr>`).join("");
    const podiumHolders = olympicStandings.filter((item) => item.totalCups > 0);
    const podiumByPlace = new Map(podiumHolders.map((item) => [item.rank, item]));
    const podiumStrip = completedWeekCount > 0 && podiumHolders.length
      ? `<div class="team-olympic-podium" aria-label="Olympisches Podium">
          ${[2, 1, 3].map((place) => {
            const item = podiumByPlace.get(place);
            if (!item) return '<div class="team-podium-slot is-empty"><span>–</span><small>Noch frei</small></div>';
            const className = place === 1 ? "is-gold" : place === 2 ? "is-silver" : "is-bronze";
            return `<div class="team-podium-slot ${className}">
              <span class="team-podium-place">${place}</span>
              <span class="team-podium-avatar" style="background:${escapeHtml(item.account.avatarColor)};color:${escapeHtml(item.account.avatarTextColor)}">${escapeHtml(item.account.avatarLetter)}</span>
              <strong>${escapeHtml(item.account.displayName)}</strong>
              <small>${item.totalCups} ${item.totalCups === 1 ? "Pokal" : "Pokale"}</small>
            </div>`;
          }).join("")}
        </div>`
      : "";
    const olympicHtml = standingsRows
      ? `<div class="team-olympic-table-wrap">${podiumStrip}<table class="team-olympic-table">
          <thead><tr><th>Rang</th><th>Mitglied</th><th title="Gold"><span class="team-medal-header team-medal-header-gold"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h10v5a5 5 0 0 1-10 0V3Z" fill="currentColor"/><path d="M12 13v4m-4 4h8" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>1.</span></th><th title="Silber"><span class="team-medal-header team-medal-header-silver"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="9" r="6" fill="currentColor"/><path d="M12 15v6M8 21l-3-2v-7m11 9 3-2v-7" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>2.</span></th><th title="Bronze"><span class="team-medal-header team-medal-header-bronze"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="9" r="6" fill="currentColor"/><path d="M12 15v6M8 21l-3-2v-7m11 9 3-2v-7" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>3.</span></th><th>Pokale</th></tr></thead>
          <tbody>${standingsRows}</tbody>
        </table></div>`
      : '<div class="empty-state team-history-empty"><strong>Keine Olympischen Tabellenwerte</strong></div>';

    processCupPayouts(rawWeeks).catch(() => {});

    ensureTeamShell(container);
    updateTeamHeader(
      container,
      `${week.label} · Zuletzt aktualisiert: ${escapeHtml(updatedLabel)} Uhr`
    );
    const body = container.querySelector("#team-body");
    if (!body) return;
    body.innerHTML = `
        ${inTeam ? "" : '<div class="team-spectator-note">Zuschauer-Modus: Du siehst das Team-Board, kannst aber keine Wochenwerte synchronisieren.</div>'}

        <section class="widget-card team-goal-card ${percent >= 100 ? "is-complete" : ""}">
          <div class="team-card-heading"><div><span class="team-eyebrow">GEMEINSAMES TEAM-ZIEL · 4 × 1.200 XP (480 XP/Tag)</span><h2>${teamXp.toLocaleString("de-DE")} / ${goal.toLocaleString("de-DE")} XP</h2></div><strong class="team-progress-percent">${percent}%</strong></div>
          <div class="team-progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="${goal}" aria-valuenow="${Math.min(teamXp, goal)}">
            <span class="team-progress-fill" style="width:${percent}%"></span>
            <span class="team-progress-tick is-25" aria-hidden="true"></span><span class="team-progress-tick is-50" aria-hidden="true"></span><span class="team-progress-tick is-75" aria-hidden="true"></span>
          </div>
          <div class="team-progress-milestones" aria-hidden="true"><span>25%</span><span>50%</span><span>75%</span></div>
          <p class="team-goal-caption">${remaining > 0 ? `Noch ${remaining.toLocaleString("de-DE")} XP bis zum Team-Ziel!` : "Team-Ziel erreicht!"}</p>
        </section>

        <section class="team-ranking-section">
          <div class="team-card-heading team-section-heading"><div><span class="team-eyebrow">Rangliste</span><h2>Aktuelle Woche</h2></div></div>
          ${rankingHtml}
          <div class="team-ranking-list">${rankingCards}</div>
          <div class="team-challenges"><strong>Wochen-Challenges</strong><div>${challenges}</div></div>
        </section>

        <section class="team-history-section">
          <div class="team-card-heading team-section-heading"><div><span class="team-eyebrow">Vorwochen-Pokal &amp; Verlauf</span><h2>Letzte Wochen</h2></div></div>
          ${historyHtml}
        </section>

        <section class="team-olympic-section">
          <div class="team-card-heading team-section-heading"><div><span class="team-eyebrow">52-Wochen-Saison · ${Math.min(52, completedWeekCount)} abgeschlossene KW</span><h2>Olympische Gesamtwertung</h2></div></div>
          ${olympicHtml}
        </section>`;
  }

  async function render(container) {
    if (!container) return;
    const requestVersion = ++renderRequestVersion;
    renderLoading(container);
    if (!window.currentAuthProfile) {
      if (requestVersion === renderRequestVersion) {
        renderError(container, "offline");
      }
      return;
    }

    if (window.currentAuthProfile.inTeam === true) {
      await syncIfChanged({ timeoutMs: 2000 });
    }
    let snapshot;
    try {
      snapshot = await fetchTeamSnapshot(12000);
    } catch (error) {
      if (requestVersion !== renderRequestVersion) return;
      renderError(container, getErrorKind(error));
      return;
    }
    if (requestVersion !== renderRequestVersion) return;
    renderTeam(container, snapshot?.val() || {});
  }

  document.addEventListener("DinoStateChanged", () => {
    if (!canSync()) return;
    if (debounceTimer) clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      debounceTimer = null;
      syncIfChanged({ reason: "dino", timeoutMs: 2000 }).catch(() => {});
    }, 1500);
  });

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden" && canSync()) {
      syncIfChanged({ reason: "lifecycle", timeoutMs: 2000 }).catch(() => {});
    }
  });

  window.addEventListener("pagehide", () => {
    if (canSync()) syncIfChanged({ reason: "lifecycle", timeoutMs: 2000 }).catch(() => {});
  });

  window.TeamLeaderboard = Object.freeze({
    syncIfChanged,
    flush,
    reset,
    render,
    leaveTab,
    getCurrentWeek: isoWeekInfo
  });
})();

// Firebase Authentication and profile-scoped RTDB hydration.
(function () {
  "use strict";

  const PROFILE_ACCOUNTS = Object.freeze({
    daniel: Object.freeze({ key: "daniel", displayName: "Daniel", subtitle: "Gymnasiast", badge: "Gymnasiast 7G", avatarLetter: "D", avatarColor: "#22c55e", avatarTextColor: "#111814", email: "daniel@deutsch-coach.example", role: "student", inTeam: true }),
    julia: Object.freeze({ key: "julia", displayName: "Julia", subtitle: "Mama", badge: "Mama", avatarLetter: "J", avatarColor: "#a855f7", avatarTextColor: "#111814", email: "julia@deutsch-coach.example", role: "parent", inTeam: true }),
    denis: Object.freeze({ key: "denis", displayName: "Denis", subtitle: "Papa", badge: "Papa", avatarLetter: "D", avatarColor: "#3b82f6", avatarTextColor: "#111814", email: "denis@deutsch-coach.example", role: "parent", inTeam: true }),
    yegor: Object.freeze({ key: "yegor", displayName: "Yegor", subtitle: "Onkel", badge: "Onkel", avatarLetter: "Y", avatarColor: "#f59e0b", avatarTextColor: "#111814", email: "yegor@deutsch-coach.example", role: "mentor", inTeam: true }),
    admin: Object.freeze({ key: "admin", displayName: "Admin", subtitle: "Verwaltung", badge: "Admin", avatarLetter: "A", avatarColor: "#ef4444", avatarTextColor: "#111814", email: "admin@deutsch-coach.example", role: "admin", inTeam: false })
  });

  window.PROFILE_ACCOUNTS = PROFILE_ACCOUNTS;

  const SELECTED_PROFILE_KEY = "deutschcoach_selected_profile_v1";
  let auth = null;
  let database = null;
  let stateListenerRef = null;
  let pendingCloudWrite = null;
  let pendingCloudTimer = null;
  let cloudWriteInFlight = null;
  let cloudWriteOperation = null;
  let cloudWriteProfileKey = null;
  let cloudWriteGeneration = 0;
  let inFlightLocalSignature = null;
  let lastLocalWriteSignature = null;
  let lastAppliedRemoteSignature = null;
  let cloudOnlineListenerInitialized = false;
  let roleRequestVersion = 0;

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function getFirebaseConfig() {
    if (window.DEUTSCH_COACH_FIREBASE_CONFIG) return window.DEUTSCH_COACH_FIREBASE_CONFIG;
    return {
      apiKey: "AIzaSyBYHlvJnWpFSC8WvpS71GUzCK9j5t4j0O8",
      authDomain: "deutsch-coach-4b692.firebaseapp.com",
      databaseURL: "https://deutsch-coach-4b692-default-rtdb.europe-west1.firebasedatabase.app",
      projectId: "deutsch-coach-4b692",
      appId: "1:172444131998:web:797b9e251bdcbad739918f"
    };
  }

  function isFirebaseConfigured(config) {
    return Boolean(
      config &&
      config.apiKey && !config.apiKey.startsWith("REPLACE") &&
      config.authDomain && !config.authDomain.startsWith("REPLACE") &&
      config.databaseURL && !config.databaseURL.startsWith("REPLACE") &&
      config.projectId && !config.projectId.startsWith("REPLACE") &&
      config.appId && !config.appId.startsWith("REPLACE")
    );
  }

  function setLoginBanner(message) {
    const banner = document.getElementById("login-error-banner");
    if (!banner) return;
    banner.textContent = message || "";
    banner.hidden = !message;
  }

  function setRoleFallback(message) {
    const modal = document.getElementById("login-modal");
    const fallback = document.getElementById("login-role-fallback");
    if (fallback) {
      fallback.hidden = !message;
      const text = document.getElementById("login-role-fallback-message");
      if (text) text.textContent = message || "";
    }
    if (modal) modal.classList.remove("hidden");
  }

  function showLoginModal() {
    const modal = document.getElementById("login-modal");
    if (modal) modal.classList.remove("hidden");
    setRoleFallback("");
  }

  function hideLoginModal() {
    document.getElementById("login-modal")?.classList.add("hidden");
  }

  function getSelectedProfileKey() {
    try {
      const saved = localStorage.getItem(SELECTED_PROFILE_KEY);
      if (saved && PROFILE_ACCOUNTS[saved]) return saved;
    } catch (_) {}
    return "daniel";
  }

  function syncLoginEmail() {
    const select = document.getElementById("login-profile-select");
    const email = document.getElementById("login-username");
    if (!select || !email) return;
    const account = PROFILE_ACCOUNTS[select.value];
    email.value = account ? account.email : "";
  }

  function buildLoginModal() {
    let modal = document.getElementById("login-modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "login-modal";
      modal.className = "modal-backdrop auth-modal-backdrop";
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      modal.setAttribute("aria-labelledby", "login-title");
      document.body.appendChild(modal);
    }
    const selected = getSelectedProfileKey();
    modal.innerHTML = `
      <div class="modal-card auth-modal-card">
        <div class="auth-modal-brand">
          <img src="assets/ball-classic.png" alt="" />
          <span>DeutschCoach</span>
        </div>
        <h1 class="modal-title" id="login-title">Anmelden</h1>
        <form id="login-form" class="auth-form" autocomplete="on">
          <label class="form-label" for="login-profile-select">Profil</label>
          <select id="login-profile-select" class="gap-text-input auth-select" autocomplete="off">
            ${Object.values(PROFILE_ACCOUNTS).map((account) => `
              <option value="${escapeHtml(account.key)}" ${account.key === selected ? "selected" : ""}>
                ${escapeHtml(account.displayName)} · ${escapeHtml(account.subtitle)}
              </option>
            `).join("")}
          </select>
          <input id="login-username" class="sr-only" type="email" autocomplete="username" tabindex="-1" aria-hidden="true" />
          <label class="form-label" for="login-password">Passwort</label>
          <div class="auth-password-row">
            <input id="login-password" type="password" class="gap-text-input" autocomplete="current-password" required />
            <button type="button" id="login-password-toggle" class="duo-btn btn-outline auth-password-toggle" aria-label="Passwort anzeigen">Anzeigen</button>
          </div>
          <label class="checkbox-row auth-check-row">
            <input id="login-persistence" type="checkbox" checked />
            <span>Angemeldet bleiben</span>
          </label>
          <div id="login-error-banner" class="auth-error-banner" role="alert" hidden></div>
          <button id="login-submit" type="submit" class="duo-btn btn-green auth-submit">Einloggen</button>
        </form>
        <div id="login-role-fallback" class="auth-role-fallback" hidden>
          <p id="login-role-fallback-message"></p>
          <div class="auth-role-actions">
            <button type="button" id="login-role-retry" class="duo-btn btn-blue">Erneut versuchen</button>
            <button type="button" id="login-role-logout" class="duo-btn btn-outline">Abmelden</button>
          </div>
        </div>
      </div>
    `;

    document.getElementById("login-profile-select")?.addEventListener("change", () => {
      syncLoginEmail();
      try { localStorage.setItem(SELECTED_PROFILE_KEY, document.getElementById("login-profile-select").value); } catch (_) {}
    });
    document.getElementById("login-password-toggle")?.addEventListener("click", (event) => {
      const input = document.getElementById("login-password");
      if (!input) return;
      const show = input.type === "password";
      input.type = show ? "text" : "password";
      event.currentTarget.textContent = show ? "Verbergen" : "Anzeigen";
      event.currentTarget.setAttribute("aria-label", show ? "Passwort verbergen" : "Passwort anzeigen");
    });
    document.getElementById("login-form")?.addEventListener("submit", loginWithPassword);
    document.getElementById("login-role-retry")?.addEventListener("click", retryRoleCheck);
    document.getElementById("login-role-logout")?.addEventListener("click", logoutUser);
    syncLoginEmail();
  }

  function canViewProfile(targetKey) {
    const profile = window.currentAuthProfile;
    if (!profile) return false;
    if (profile.role === "admin") return true;
    if (targetKey === profile.profileKey) return true;
    return ["julia", "denis", "yegor"].includes(profile.profileKey) && targetKey === "daniel";
  }

  function updateProfileChrome(profile) {
    document.title = `${profile.displayName} DeutschCoach · Gymnasium Kl. 6 & 7`;
    const brandSubtitle = document.querySelector(".brand-subtitle");
    if (brandSubtitle) brandSubtitle.textContent = `${profile.displayName} · ${profile.subtitle}`;
    document.querySelectorAll(".sidebar-student-avatar").forEach((node) => {
      node.textContent = profile.avatarLetter;
      node.style.background = profile.avatarColor;
      node.style.color = profile.avatarTextColor;
    });
    document.querySelectorAll(".sidebar-student > span:last-child").forEach((node) => {
      node.textContent = profile.badge;
    });
    const isAdmin = profile.role === "admin";
    document.querySelectorAll(".side-nav-admin, [data-more-tab='admin'], .mobile-admin-sync").forEach((node) => {
      node.classList.toggle("hidden", !isAdmin);
      node.hidden = !isAdmin;
    });
    const canViewActivity = profile.role !== "student" &&
      typeof canViewProfile === "function" &&
      canViewProfile("daniel");
    document.querySelectorAll(".side-nav-activity, [data-more-tab='activity']").forEach((node) => {
      node.classList.toggle("hidden", !canViewActivity);
      node.hidden = !canViewActivity;
    });
    if (typeof window.resetActiveTabForProfile === "function") {
      window.resetActiveTabForProfile(profile);
    }
  }

  function clearProfileChrome() {
    document.title = "DeutschCoach · Gymnasium Kl. 6 & 7";
  }

  function detachStateListener() {
    if (stateListenerRef) {
      try { stateListenerRef.ref.off("value", stateListenerRef.callback); } catch (_) {}
    }
    stateListenerRef = null;
  }

  function cancelPendingCloudWrite() {
    if (pendingCloudTimer) {
      clearTimeout(pendingCloudTimer);
      pendingCloudTimer = null;
    }
  }

  function scheduleProfileCloudSave(state) {
    if (!window.currentAuthProfile || !window.isCloudHydrated || !database) return Promise.resolve(false);
    const profileKey = window.currentAuthProfile.profileKey;
    const payload = cloneJson(state);
    const signature = getCloudStateSignature(payload);
    if (signature === lastLocalWriteSignature || signature === inFlightLocalSignature) {
      return Promise.resolve(false);
    }
    if (pendingCloudWrite?.profileKey === profileKey &&
        getCloudStateSignature(pendingCloudWrite.state) === signature) {
      return Promise.resolve(true);
    }
    pendingCloudWrite = { profileKey, state: payload, startedAt: Date.now(), generation: cloudWriteGeneration };
    cancelPendingCloudWrite();
    pendingCloudTimer = setTimeout(() => {
      flushPendingCloudSave(2500).catch(() => {});
    }, 600);
    return Promise.resolve(true);
  }

  function cloneJson(value) {
    if (typeof structuredClone === "function") return structuredClone(value);
    return JSON.parse(JSON.stringify(value));
  }

  async function flushPendingCloudSave(timeoutMs = 2500) {
    if (!database) return true;
    cancelPendingCloudWrite();
    if (cloudWriteOperation) {
      await cloudWriteInFlight;
      if (cloudWriteOperation) return false;
      if (pendingCloudWrite) return flushPendingCloudSave(timeoutMs);
      return true;
    }
    if (!pendingCloudWrite) return true;

    const write = pendingCloudWrite;
    pendingCloudWrite = null;
    if (!window.currentAuthProfile || !window.isCloudHydrated ||
      window.currentAuthProfile.profileKey !== write.profileKey) return true;

    const payload = window.serializeVocabMasteryState
      ? window.serializeVocabMasteryState(cloneJson(write.state))
      : cloneJson(write.state);
    const signature = getCloudStateSignature(payload);
    inFlightLocalSignature = signature;
    let timeoutTimer = null;
    let setSucceeded = false;
    let savedSignature = null;
    const generation = write.generation;
    const ref = database.ref(`/users/${write.profileKey}/state`);
    let operation;
    operation = ref.transaction((currentValue) => {
      if (generation !== cloudWriteGeneration) return;
      if (!currentValue) return payload;
      const current = currentValue && typeof currentValue === "object" ? currentValue : {};
      if (Number(current.resetAt || 0) > Number(payload.resetAt || 0)) return;
      if (Number(payload.resetAt || 0) > Number(current.resetAt || 0)) return payload;
      const currentCanonical = window.deserializeVocabMasteryState
        ? window.deserializeVocabMasteryState(current)
        : current;
      const incomingCanonical = window.deserializeVocabMasteryState
        ? window.deserializeVocabMasteryState(payload)
        : payload;
      const merged = { ...current, ...payload };
      if (window.DinoCore && (currentCanonical.dino || incomingCanonical.dino)) {
        const progress = window.DinoCore.mergeResetAware(currentCanonical, incomingCanonical);
        const preservedProgress = { ...merged, ...progress };
        preservedProgress.dino = progress.dino;
        Object.assign(merged, preservedProgress);
      }
      if (window.VocabMastery?.mergeState) {
        Object.assign(merged, window.VocabMastery.mergeState(currentCanonical, incomingCanonical));
      }
      return window.serializeVocabMasteryState
        ? window.serializeVocabMasteryState(merged)
        : merged;
    }).then((result) => {
        setSucceeded = Boolean(result?.committed);
        const saved = result?.snapshot?.val();
        if (saved && setSucceeded) {
          savedSignature = getCloudStateSignature(saved);
          lastLocalWriteSignature = savedSignature;
        }
        inFlightLocalSignature = null;
        if (setSucceeded) showCloudWarning("");
        return setSucceeded;
      })
      .catch((error) => {
        setSucceeded = false;
        inFlightLocalSignature = null;
        if (generation === cloudWriteGeneration && !pendingCloudWrite) pendingCloudWrite = write;
        showCloudWarning("Synchronisation wartet auf eine Verbindung. Neue Änderungen werden erst nach erfolgreicher Verbindung gespeichert.");
        throw error;
      }).finally(() => {
        if (cloudWriteOperation === operation) {
          cloudWriteOperation = null;
          cloudWriteProfileKey = null;
          cloudWriteInFlight = null;
        }
      });

    cloudWriteOperation = operation;
    cloudWriteProfileKey = write.profileKey;
    cloudWriteInFlight = Promise.race([
      operation.then(() => setSucceeded, () => false),
      new Promise((resolve) => {
        timeoutTimer = setTimeout(() => resolve(false), timeoutMs);
      })
    ]);

    let succeeded = false;
    try {
      succeeded = await cloudWriteInFlight;
    } finally {
      if (timeoutTimer) clearTimeout(timeoutTimer);
    }

    if (!succeeded) {
      if (generation === cloudWriteGeneration && !pendingCloudWrite) pendingCloudWrite = write;
      showCloudWarning("Synchronisation wartet auf eine Verbindung. Neue Änderungen werden erst nach erfolgreicher Verbindung gespeichert.");
      return false;
    }

    lastLocalWriteSignature = savedSignature || signature;
    showCloudWarning("");
    return true;
  }

  async function cancelProfileCloudSave(profileKey) {
    const hasMatchingWork = pendingCloudWrite?.profileKey === profileKey || cloudWriteProfileKey === profileKey;
    if (!hasMatchingWork) return;
    cloudWriteGeneration += 1;
    cancelPendingCloudWrite();
    if (pendingCloudWrite?.profileKey === profileKey) pendingCloudWrite = null;
    if (cloudWriteProfileKey === profileKey && cloudWriteOperation) {
      try { await cloudWriteOperation; } catch (_) {}
    }
  }

  async function removeVocabMasteryCloudEntry(encodedWordId, deletedAt, resetEpoch, state) {
    if (!database || !window.currentAuthProfile || !window.isCloudHydrated) return false;
    const profileKey = window.currentAuthProfile.profileKey;
    await cancelProfileCloudSave(profileKey);
    const updates = {};
    updates[`vocabMastery/${encodedWordId}`] = null;
    updates[`vocabMasteryUpdatedAt/${encodedWordId}`] = null;
    updates[`vocabMasteryDeletedAt/${encodedWordId}`] = Number(deletedAt);
    updates.vocabMasteryResetEpoch = Math.max(0, Number(resetEpoch) || 0);
    lastAppliedRemoteSignature = null;
    lastLocalWriteSignature = null;
    await database.ref(`/users/${profileKey}/state`).update(updates);
    if (state) {
      scheduleProfileCloudSave(state);
      if (!await flushPendingCloudSave(5000)) {
        throw new Error("Der gelöschte Fortschritt konnte nicht vollständig synchronisiert werden.");
      }
    }
    return true;
  }

  function normalizeCloudStateValue(value) {
    if (value === undefined || value === null) return undefined;
    if (typeof value === "number" && !Number.isFinite(value)) return undefined;
    if (Array.isArray(value)) {
      const normalized = [];
      value.forEach((item) => {
        const normalizedItem = normalizeCloudStateValue(item);
        if (normalizedItem !== undefined) normalized.push(normalizedItem);
      });
      return normalized.length ? normalized : undefined;
    }
    if (typeof value === "object") {
      const normalized = {};
      Object.keys(value).sort().forEach((key) => {
        const normalizedValue = normalizeCloudStateValue(value[key]);
        if (normalizedValue !== undefined) normalized[key] = normalizedValue;
      });
      return Object.keys(normalized).length ? normalized : undefined;
    }
    return value;
  }

  function getCloudStateSignature(value) {
    try {
      const canonical = window.deserializeVocabMasteryState && value && typeof value === "object"
        ? window.deserializeVocabMasteryState(value)
        : value;
      const cloudValue = window.serializeVocabMasteryState && canonical && typeof canonical === "object"
        ? window.serializeVocabMasteryState(canonical)
        : canonical;
      const normalized = normalizeCloudStateValue(cloudValue);
      return JSON.stringify(normalized === undefined ? null : normalized);
    } catch (_) {
      return "null";
    }
  }

  window.normalizeCloudStateValue = normalizeCloudStateValue;
  window.getCloudStateSignature = getCloudStateSignature;

  function showCloudWarning(message) {
    let warning = document.getElementById("auth-sync-warning");
    if (!warning) {
      warning = document.createElement("div");
      warning.id = "auth-sync-warning";
      warning.className = "auth-sync-warning";
      warning.setAttribute("role", "status");
      document.body.appendChild(warning);
    }
    warning.textContent = message;
    warning.hidden = !message;
  }

  function clearSessionState() {
    cloudWriteGeneration += 1;
    cancelPendingCloudWrite();
    pendingCloudWrite = null;
    inFlightLocalSignature = null;
    lastLocalWriteSignature = null;
    lastAppliedRemoteSignature = null;
    detachStateListener();
    window.VocabMastery?.resetProfile?.();
    window.isCloudHydrated = false;
    window.currentAuthProfile = null;
    window.ActivityTracker?.reset?.();
    window.TeamLeaderboard?.reset?.();
    if (typeof window.resetActiveTabForProfile === "function") {
      window.resetActiveTabForProfile(null);
    }
    if (typeof window.deactivateEngineProfile === "function") window.deactivateEngineProfile();
    window.DeutschCoachHistory?.resetSession?.();
  }

  function collectLegacyDanielState() {
    try {
      const legacyAppState = localStorage.getItem("daniel_deutschcoach_v6_SCHUELER-7G");
      if (!legacyAppState) return null;
      return JSON.parse(legacyAppState);
    } catch (_) {
      return null;
    }
  }

  function collectLegacyLocalData(profileKey) {
    const result = {};
    try {
      if (profileKey === "daniel") {
        const raw = collectLegacyDanielState();
        if (raw) result.appState = raw;
        const favorites = localStorage.getItem("daniel_deutschcoach_vocab_favorites_v1");
        const trainingMode = localStorage.getItem("daniel_deutschcoach_training_mode_v1");
        const sound = localStorage.getItem("daniel_deutschcoach_sound_v1");
        if (favorites !== null) result.favorites = favorites;
        if (trainingMode !== null) result.trainingMode = trainingMode;
        if (sound !== null) result.sound = sound;
      }
    } catch (_) {}
    return result;
  }

  async function hydrateProfile(profile) {
    if (!database) {
      if (typeof window.hideAppSplash === "function") window.hideAppSplash();
      return;
    }
    const profileKey = profile.profileKey;
    const ref = database.ref(`/users/${profileKey}/state`);
    let snapshot;
    try {
      snapshot = await withTimeout(ref.once("value"), 12000, "initial-state");
    } catch (_) {
      clearSessionState();
      showLoginModal();
      setLoginBanner("Offline-/Synchronisationsfehler: Der bestehende Cloud-Stand konnte nicht geladen werden. Es wurden keine Daten überschrieben.");
      if (typeof window.hideAppSplash === "function") window.hideAppSplash();
      return;
    }
    window.setSplashProgress?.(90);

    const remoteState = snapshot.val();
    let legacyData = null;
    if (profileKey === "daniel" && remoteState === null) legacyData = collectLegacyLocalData("daniel");

    if (typeof window.activateEngineProfile !== "function") {
      setLoginBanner("Die Lernoberfläche konnte nicht gestartet werden.");
      if (typeof window.hideAppSplash === "function") window.hideAppSplash();
      return;
    }
    let activated = false;
    try {
      activated = await window.activateEngineProfile(profile, remoteState, {
        legacyData,
        profileKey
      });
    } catch (_) {
      showLoginModal();
      setLoginBanner("Der Profilstand konnte nicht geladen werden.");
      if (typeof window.hideAppSplash === "function") window.hideAppSplash();
      return;
    }
    if (!activated) {
      showLoginModal();
      setLoginBanner("Der Profilstand konnte nicht geladen werden.");
      if (typeof window.hideAppSplash === "function") window.hideAppSplash();
      return;
    }

    hideLoginModal();
    showCloudWarning("");
    updateProfileChrome(profile);
    window.TeamLeaderboard?.syncIfChanged?.({ timeoutMs: 2000 }).catch(() => {});

    let cloudStateExists = remoteState !== null;
    const stateListener = (nextSnapshot) => {
      if (!window.currentAuthProfile || window.currentAuthProfile.profileKey !== profileKey) return;
      const remote = nextSnapshot.val();
      if (remote === null) {
        if (cloudStateExists && typeof window.applyCloudStateUpdate === "function") {
          cloudStateExists = false;
          lastAppliedRemoteSignature = null;
          window.applyCloudStateUpdate(null, false);
        }
        return;
      }
      cloudStateExists = true;
      if (typeof window.applyCloudStateUpdate === "function") {
        const remoteSignature = getCloudStateSignature(remote);
        const localSignature = typeof window.getLocalCloudStateSignature === "function"
          ? window.getLocalCloudStateSignature()
          : getCloudStateSignature(window.appState);
        if (remoteSignature === lastAppliedRemoteSignature ||
          remoteSignature === lastLocalWriteSignature ||
          remoteSignature === inFlightLocalSignature ||
          remoteSignature === localSignature) {
          return;
        }
        lastAppliedRemoteSignature = remoteSignature;
        window.applyCloudStateUpdate(remote, false);
      }
    };
    detachStateListener();
    ref.on("value", stateListener);
    stateListenerRef = { ref, callback: stateListener };
    if (!cloudOnlineListenerInitialized) {
      cloudOnlineListenerInitialized = true;
      window.addEventListener("online", () => {
        if (!window.isCloudHydrated || !window.currentAuthProfile || !pendingCloudWrite) return;
        cancelPendingCloudWrite();
        pendingCloudTimer = setTimeout(() => {
          flushPendingCloudSave(2500).catch(() => {});
        }, 600);
      });
    }
  }

  function withTimeout(promise, ms, label) {
    let timer = null;
    return Promise.race([
      promise,
      new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error(`Timeout: ${label}`)), ms);
      })
    ]).finally(() => {
      if (timer) clearTimeout(timer);
    });
  }

  async function checkRoleForUser(user) {
    const requestVersion = ++roleRequestVersion;
    if (!database) {
      if (typeof window.hideAppSplash === "function") window.hideAppSplash();
      return;
    }
    let snapshot;
    try {
      snapshot = await withTimeout(database.ref(`/roles/${user.uid}`).once("value"), 12000, "role");
    } catch (error) {
      if (requestVersion !== roleRequestVersion) return;
      const message = error && (error.code === "PERMISSION_DENIED" || error.message === "PERMISSION_DENIED")
        ? "Profilzuordnung fehlt in Firebase (/roles). Bitte Admin kontaktieren."
        : "Rollenprüfung dauert zu lange oder keine Verbindung.";
      setRoleFallback(message);
      if (typeof window.hideAppSplash === "function") window.hideAppSplash();
      return;
    }

    if (requestVersion !== roleRequestVersion) return;
    const roleInfo = snapshot.val();
    if (!roleInfo || typeof roleInfo !== "object" || !roleInfo.profileKey ||
        !roleInfo.role || !PROFILE_ACCOUNTS[roleInfo.profileKey]) {
      setRoleFallback("Profilzuordnung fehlt in Firebase (/roles). Bitte Admin kontaktieren.");
      if (typeof window.hideAppSplash === "function") window.hideAppSplash();
      return;
    }
    const account = PROFILE_ACCOUNTS[roleInfo.profileKey];
    if (roleInfo.role !== account.role) {
      setRoleFallback("Profilzuordnung fehlt in Firebase (/roles). Bitte Admin kontaktieren.");
      if (typeof window.hideAppSplash === "function") window.hideAppSplash();
      return;
    }
    window.setSplashProgress?.(75);
    const outgoingProfileKey = window.currentAuthProfile?.profileKey;
    if (outgoingProfileKey && outgoingProfileKey !== account.key) {
      window.VocabMastery?.abortAllRounds?.();
      await cancelProfileCloudSave(outgoingProfileKey);
      window.VocabMastery?.resetProfile?.();
    }
    window.currentAuthProfile = {
      uid: user.uid,
      profileKey: account.key,
      role: roleInfo.role,
      displayName: account.displayName,
      email: account.email,
      inTeam: account.inTeam,
      subtitle: account.subtitle,
      badge: account.badge,
      avatarLetter: account.avatarLetter,
      avatarColor: account.avatarColor,
      avatarTextColor: account.avatarTextColor
    };
    await hydrateProfile(window.currentAuthProfile);
  }

  function retryRoleCheck() {
    if (!auth || !auth.currentUser) return;
    setRoleFallback("");
    setLoginBanner("");
    checkRoleForUser(auth.currentUser);
  }

  async function loginWithPassword(event) {
    event.preventDefault();
    if (!auth) return;
    setLoginBanner("");
    const profileSelect = document.getElementById("login-profile-select");
    const passwordInput = document.getElementById("login-password");
    const remainChecked = document.getElementById("login-persistence")?.checked;
    const submit = document.getElementById("login-submit");
    const account = PROFILE_ACCOUNTS[profileSelect?.value];
    if (!account) {
      setLoginBanner("Bitte ein Profil auswählen.");
      return;
    }
    try { localStorage.setItem(SELECTED_PROFILE_KEY, account.key); } catch (_) {}

    submit.disabled = true;
    submit.textContent = "Einloggen…";
    try {
      try {
        const persistence = remainChecked
          ? firebase.auth.Auth.Persistence.LOCAL
          : firebase.auth.Auth.Persistence.SESSION;
        await auth.setPersistence(persistence);
      } catch (_) {}
      await auth.signInWithEmailAndPassword(account.email, passwordInput.value);
      passwordInput.value = "";
    } catch (error) {
      const code = error && error.code;
      if (code === "auth/invalid-credential" || code === "auth/wrong-password") {
        setLoginBanner("Falsches Passwort oder Konto nicht eingerichtet.");
      } else if (code === "auth/too-many-requests") {
        setLoginBanner("Zu viele Versuche. Bitte warte kurz und versuche es erneut.");
      } else if (code === "auth/network-request-failed") {
        setLoginBanner("Keine Verbindung. Bitte Netzwerk prüfen und erneut versuchen.");
      } else {
        setLoginBanner("Anmeldung fehlgeschlagen. Bitte Eingaben prüfen.");
      }
    } finally {
      submit.disabled = false;
      submit.textContent = "Einloggen";
    }
  }

  async function changePassword(currentPassword, newPassword, confirmPassword) {
    if (!auth || !auth.currentUser) return "Bitte zuerst anmelden.";
    if (typeof newPassword !== "string" || newPassword.length < 6) return "Das neue Passwort muss mindestens 6 Zeichen lang sein.";
    if (newPassword !== confirmPassword) return "Das neue Passwort und die Bestätigung stimmen nicht überein.";
    try {
      const credential = firebase.auth.EmailAuthProvider.credential(auth.currentUser.email, currentPassword);
      await auth.currentUser.reauthenticateWithCredential(credential);
    } catch (error) {
      const code = error && error.code;
      if (code === "auth/invalid-credential" || code === "auth/wrong-password") {
        return "Das aktuelle Passwort ist falsch.";
      }
      if (code === "auth/too-many-requests") return "Zu viele Versuche. Bitte warte kurz.";
      if (code === "auth/network-request-failed") return "Keine Verbindung. Bitte Netzwerk prüfen.";
      return "Die erneute Anmeldung ist fehlgeschlagen.";
    }
    try {
      await auth.currentUser.updatePassword(newPassword);
      return "";
    } catch (error) {
      const code = error && error.code;
      if (code === "auth/requires-recent-login") return "Aus Sicherheitsgründen ist eine erneute Anmeldung erforderlich.";
      if (code === "auth/weak-password") return "Das neue Passwort ist zu schwach.";
      if (code === "auth/network-request-failed") return "Keine Verbindung. Bitte Netzwerk prüfen.";
      return "Passwort konnte nicht geändert werden.";
    }
  }

  async function logoutUser() {
    const outgoingProfileKey = window.currentAuthProfile?.profileKey;
    if (window.isCloudHydrated && outgoingProfileKey) {
      if (typeof window.saveState === "function") window.saveState(true);
      await Promise.allSettled([
        flushPendingCloudSave(2500),
        window.ActivityTracker?.flush?.(2000, 10) || Promise.resolve(false),
        window.TeamLeaderboard?.flush?.(2000) || Promise.resolve(false)
      ]);
    }
    clearSessionState();
    clearProfileChrome();
    showLoginModal();
    setLoginBanner("");
    try {
      if (auth) await auth.signOut();
    } catch (_) {
      setLoginBanner("Abmelden fehlgeschlagen. Bitte Seite neu laden.");
    }
  }

  window.changePassword = changePassword;
  window.logoutUser = logoutUser;
  window.canViewProfile = canViewProfile;
  window.scheduleProfileCloudSave = scheduleProfileCloudSave;
  window.flushPendingCloudSave = flushPendingCloudSave;
  window.cancelProfileCloudSave = cancelProfileCloudSave;
  window.removeVocabMasteryCloudEntry = removeVocabMasteryCloudEntry;
  window.showCloudWarning = showCloudWarning;
  window.currentAuthProfile = null;
  window.isCloudHydrated = false;

  document.addEventListener("DOMContentLoaded", () => {
    buildLoginModal();
  });

  const config = getFirebaseConfig();
  if (!isFirebaseConfigured(config)) {
    window.addEventListener("DOMContentLoaded", () => {
      showLoginModal();
      setLoginBanner("Firebase ist noch nicht eingerichtet. Siehe FIREBASE_SETUP.md.");
      if (typeof window.hideAppSplash === "function") window.hideAppSplash();
    });
    return;
  }

  try {
    if (!firebase.apps.length) firebase.initializeApp(config);
    window.setSplashProgress?.(50);
    auth = firebase.auth();
    database = firebase.database();
    window.firebaseAuth = auth;
    window.firebaseDatabase = database;

    auth.onAuthStateChanged(async (user) => {
      window.setSplashProgress?.(60);
      if (!user) {
        clearSessionState();
        clearProfileChrome();
        showLoginModal();
        setLoginBanner("");
        window.setSplashProgress?.(100);
        if (typeof window.hideAppSplash === "function") window.hideAppSplash();
        return;
      }
      try {
        await checkRoleForUser(user);
      } catch (_) {
        setRoleFallback("Rollenprüfung oder Profilstand konnte nicht geladen werden.");
        if (typeof window.hideAppSplash === "function") window.hideAppSplash();
      }
    });
  } catch (_) {
    window.addEventListener("DOMContentLoaded", () => {
      showLoginModal();
      setLoginBanner("Firebase konnte nicht gestartet werden.");
      if (typeof window.hideAppSplash === "function") window.hideAppSplash();
    });
  }
})();

"use strict";

(function exposeLernsteinState(root) {
  const VERSION = 6;
  const categories = ["names", "hardness", "properties"];
  const modes = ["type", "flashcard", "choice", "matching", "review", "timed"];
  const properties = [
    "chemical_formula", "color", "other_colors", "streak", "luster", "cleavage",
    "density", "fracture", "transparency", "refractive_index", "crystal_system",
    "locations", "formation",
  ];

  function freshState() {
    return {
      schemaVersion: VERSION,
      language: "de",
      theme: "auto",
      themeOverride: null,
      themeOverrideDate: null,
      category: "names",
      mode: "type",
      property: "hardness",
      matchingVariant: "image",
      soundEnabled: true,
      photoVarietyEnabled: false,
      progress: {},
      markedStones: [],
      daily: {},
      goal: { scope: "starter20", group: "", size: 20 },
      gamification: {
        enabled: false,
        fundserie: { days: 0, lastDay: null, lastGraceWeek: null },
        dailyExpedition: { day: "", correct: 0 },
        weeklyExpedition: { week: "", masteredStones: [] },
        seals: [],
        ownedStones: [],
        groupRounds: [],
      },
    };
  }

  function objectOrEmpty(value) {
    return value && typeof value === "object" && !Array.isArray(value) ? value : {};
  }

  function uniqueStrings(value) {
    return [...new Set(Array.isArray(value) ? value.filter((item) => typeof item === "string") : [])];
  }

  function nonNegativeInteger(value, fallback = 0) {
    const number = Number(value);
    return Number.isFinite(number) ? Math.max(0, Math.floor(number)) : fallback;
  }

  function finiteTimestamp(value) {
    const number = Number(value);
    return Number.isFinite(number) && number >= 0 ? number : 0;
  }

  function localDateKey(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  function effectiveTheme(theme, override, overrideDate, date = new Date()) {
    if (overrideDate === localDateKey(date) && ["light", "dark"].includes(override)) return override;
    if (theme === "light" || theme === "dark") return theme;
    return isAutomaticDarkTime(date) ? "dark" : "light";
  }

  function normalizeProgress(value) {
    const progress = {};
    for (const [key, entry] of Object.entries(objectOrEmpty(value))) {
      if (!key.includes(":") || !entry || typeof entry !== "object" || Array.isArray(entry)) continue;
      progress[key] = {
        repetitions: nonNegativeInteger(entry.repetitions),
        lapses: nonNegativeInteger(entry.lapses),
        due: finiteTimestamp(entry.due),
        ...(entry.lastResult === "correct" || entry.lastResult === "incorrect" ? { lastResult: entry.lastResult } : {}),
        ...(Number.isFinite(Number(entry.lastSeen)) && Number(entry.lastSeen) >= 0
          ? { lastSeen: Number(entry.lastSeen) }
          : {}),
      };
    }
    return progress;
  }

  function normalizeDaily(value) {
    const daily = {};
    for (const [day, entry] of Object.entries(objectOrEmpty(value))) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || !entry || typeof entry !== "object" || Array.isArray(entry)) continue;
      daily[day] = { completed: nonNegativeInteger(entry.completed) };
    }
    return daily;
  }

  function normalizeState(saved, date = new Date()) {
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) {
      throw new TypeError("Lernstein-Daten müssen ein JSON-Objekt sein.");
    }

    const defaults = freshState();
    const state = { ...defaults, ...saved, schemaVersion: VERSION };
    if (!["de", "en"].includes(state.language)) state.language = defaults.language;
    const legacyTheme = saved.theme;
    const hasThemeOverride = saved.themeOverride !== undefined || saved.themeOverrideDate !== undefined;
    state.theme = "auto";
    if (!hasThemeOverride && ["light", "dark"].includes(legacyTheme)) {
      state.themeOverride = legacyTheme;
      state.themeOverrideDate = localDateKey(date);
    } else {
      state.themeOverride = ["light", "dark"].includes(saved.themeOverride) ? saved.themeOverride : null;
      state.themeOverrideDate = typeof saved.themeOverrideDate === "string"
        && /^\d{4}-\d{2}-\d{2}$/.test(saved.themeOverrideDate)
        ? saved.themeOverrideDate
        : null;
    }
    if (state.themeOverrideDate !== localDateKey(date)) {
      state.themeOverride = null;
      state.themeOverrideDate = null;
    }
    if (!categories.includes(state.category)) state.category = defaults.category;
    if (!modes.includes(state.mode)) state.mode = defaults.mode;
    if (state.mode === "timed") state.category = "names";
    if (!["image", "language"].includes(state.matchingVariant)) state.matchingVariant = defaults.matchingVariant;
    state.soundEnabled = saved.soundEnabled === undefined ? defaults.soundEnabled : saved.soundEnabled === true;
    state.photoVarietyEnabled = state.photoVarietyEnabled === true;
    if (!properties.includes(state.property)) state.property = defaults.property;
    state.progress = normalizeProgress(state.progress);
    state.daily = normalizeDaily(state.daily);
    state.markedStones = uniqueStrings(state.markedStones);

    const goal = { ...defaults.goal, ...objectOrEmpty(saved.goal) };
    if (!["starter20", "favorites", "family", "all"].includes(goal.scope)) goal.scope = defaults.goal.scope;
    goal.group = typeof goal.group === "string" ? goal.group : "";
    goal.size = Number.isFinite(Number(goal.size)) ? Math.max(1, Math.min(281, Math.round(Number(goal.size)))) : 20;
    state.goal = goal;

    const gamification = { ...defaults.gamification, ...objectOrEmpty(saved.gamification) };
    gamification.enabled = typeof saved.gamification?.enabled === "boolean"
      ? saved.gamification.enabled
      : defaults.gamification.enabled;
    gamification.fundserie = { ...defaults.gamification.fundserie, ...objectOrEmpty(gamification.fundserie) };
    gamification.dailyExpedition = { ...defaults.gamification.dailyExpedition, ...objectOrEmpty(gamification.dailyExpedition) };
    gamification.weeklyExpedition = { ...defaults.gamification.weeklyExpedition, ...objectOrEmpty(gamification.weeklyExpedition) };
    delete gamification.glanz;
    delete gamification.correctStreak;
    delete gamification.discoveredStones;
    delete gamification.dailyExpedition.rounds;
    delete gamification.dailyExpedition.claimed;
    delete gamification.dailyExpedition.correctStones;
    delete gamification.weeklyExpedition.newStones;
    delete gamification.weeklyExpedition.crystalSystems;
    gamification.fundserie.days = Number.isFinite(Number(gamification.fundserie.days))
      ? Math.max(0, Math.floor(Number(gamification.fundserie.days)))
      : 0;
    if (typeof gamification.fundserie.lastDay !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(gamification.fundserie.lastDay)) {
      gamification.fundserie.lastDay = null;
    }
    if (typeof gamification.fundserie.lastGraceWeek !== "string") gamification.fundserie.lastGraceWeek = null;
    gamification.dailyExpedition.day = typeof gamification.dailyExpedition.day === "string" ? gamification.dailyExpedition.day : "";
    gamification.dailyExpedition.correct = Number.isFinite(Number(gamification.dailyExpedition.correct))
      ? Math.max(0, Math.floor(Number(gamification.dailyExpedition.correct)))
      : 0;
    gamification.weeklyExpedition.week = typeof gamification.weeklyExpedition.week === "string" ? gamification.weeklyExpedition.week : "";
    for (const key of ["seals", "ownedStones", "groupRounds"]) {
      gamification[key] = uniqueStrings(gamification[key]);
    }
    gamification.weeklyExpedition.masteredStones = uniqueStrings(gamification.weeklyExpedition.masteredStones);
    if (!saved.gamification?.fundserie) {
      const practiced = Object.keys(state.daily)
        .filter((day) => state.daily[day]?.completed > 0 && /^\d{4}-\d{2}-\d{2}$/.test(day))
        .sort()
        .reverse();
      const latest = practiced[0];
      const now = new Date();
      const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
      const yesterdayDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
      const yesterday = `${yesterdayDate.getFullYear()}-${String(yesterdayDate.getMonth() + 1).padStart(2, "0")}-${String(yesterdayDate.getDate()).padStart(2, "0")}`;
      if (latest === today || latest === yesterday) {
        let days = 0;
        let cursor = new Date(`${latest}T12:00:00`);
        for (const day of practiced) {
          const expected = `${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, "0")}-${String(cursor.getDate()).padStart(2, "0")}`;
          if (day !== expected) break;
          days += 1;
          cursor.setDate(cursor.getDate() - 1);
        }
        gamification.fundserie.days = days;
        gamification.fundserie.lastDay = latest;
      }
    }
    state.gamification = gamification;
    return state;
  }

  function createBackup(state, exportedAt = new Date().toISOString()) {
    return {
      format: "lernstein-backup",
      version: VERSION,
      exportedAt,
      state: normalizeState(state),
    };
  }

  function parseBackup(text) {
    const backup = JSON.parse(text);
    if (!backup || backup.format !== "lernstein-backup" || !Number.isInteger(backup.version)
      || backup.version < 1 || backup.version > VERSION) {
      throw new TypeError("Diese Sicherungsdatei wird nicht unterstützt.");
    }
    return normalizeState(backup.state);
  }

  function normalizeSearchText(value) {
    return String(value || "")
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[’']/g, "")
      .replace(/[^\p{L}\p{N}]+/gu, " ")
      .trim()
      .replace(/\s+/g, " ");
  }

  function buildGemSearchIndex(gemstones) {
    return gemstones.map((gem) => ({
      gem,
      text: normalizeSearchText([
        gem.name?.de,
        gem.name?.en,
        gem.family?.de,
        gem.family?.en,
        ...(Array.isArray(gem.locations?.de) ? gem.locations.de : []),
        ...(Array.isArray(gem.locations?.en) ? gem.locations.en : []),
        gem.properties?.color?.de,
        gem.properties?.color?.en,
        gem.properties?.crystal_system?.de,
        gem.properties?.chemical_formula?.de,
        gem.properties?.hardness?.de,
      ].filter(Boolean).join(" ")),
    }));
  }

  function searchGemstones(gemstones, index, query) {
    const term = normalizeSearchText(query);
    if (!term) return gemstones;
    const matches = [];
    for (const entry of index) {
      if (entry.text.includes(term)) matches.push(entry.gem);
    }
    return matches;
  }

  function greetingPeriod(date = new Date()) {
    const minutes = date.getHours() * 60 + date.getMinutes();
    return minutes < 11 * 60 ? "morning" : minutes < 18 * 60 ? "day" : "evening";
  }

  function isAutomaticDarkTime(date = new Date()) {
    const minutes = date.getHours() * 60 + date.getMinutes();
    return minutes >= 21 * 60 || minutes < 7 * 60 + 30;
  }

  root.LernsteinState = {
    VERSION,
    freshState,
    normalizeState,
    createBackup,
    parseBackup,
    buildGemSearchIndex,
    searchGemstones,
    greetingPeriod,
    isAutomaticDarkTime,
    localDateKey,
    effectiveTheme,
  };
  if (typeof module !== "undefined" && module.exports) module.exports = root.LernsteinState;
})(globalThis);

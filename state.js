"use strict";

(function exposeLernsteinState(root) {
  const VERSION = 2;
  const categories = ["names", "hardness", "properties"];
  const modes = ["type", "flashcard", "choice", "matching", "review"];
  const properties = [
    "chemical_formula", "color", "other_colors", "streak", "luster", "cleavage",
    "density", "fracture", "transparency", "refractive_index", "crystal_system",
    "locations", "formation",
  ];

  function freshState() {
    return {
      schemaVersion: VERSION,
      language: "de",
      theme: "light",
      category: "names",
      mode: "type",
      property: "hardness",
      matchingVariant: "image",
      progress: {},
      markedStones: [],
      daily: {},
      goal: { scope: "starter20", group: "", size: 20 },
      gamification: {
        enabled: true,
        glanz: 0,
        correctStreak: 0,
        fundserie: { days: 0, lastDay: null, lastGraceWeek: null },
        dailyExpedition: { day: "", correct: 0, rounds: 0, claimed: false, correctStones: [] },
        weeklyExpedition: { week: "", newStones: [], crystalSystems: [] },
        seals: [],
        discoveredStones: [],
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

  function normalizeState(saved) {
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) {
      throw new TypeError("Lernstein-Daten müssen ein JSON-Objekt sein.");
    }

    const defaults = freshState();
    const state = { ...defaults, ...saved, schemaVersion: VERSION };
    if (!["de", "en"].includes(state.language)) state.language = defaults.language;
    if (!["light", "dark"].includes(state.theme)) state.theme = defaults.theme;
    if (!categories.includes(state.category)) state.category = defaults.category;
    if (!modes.includes(state.mode)) state.mode = defaults.mode;
    if (!["image", "language"].includes(state.matchingVariant)) state.matchingVariant = defaults.matchingVariant;
    if (!properties.includes(state.property)) state.property = defaults.property;
    state.progress = objectOrEmpty(state.progress);
    state.daily = objectOrEmpty(state.daily);
    state.markedStones = uniqueStrings(state.markedStones);

    const goal = { ...defaults.goal, ...objectOrEmpty(saved.goal) };
    if (!["starter20", "favorites", "family", "all"].includes(goal.scope)) goal.scope = defaults.goal.scope;
    goal.group = typeof goal.group === "string" ? goal.group : "";
    goal.size = Number.isFinite(Number(goal.size)) ? Math.max(1, Math.min(281, Math.round(Number(goal.size)))) : 20;
    state.goal = goal;

    const gamification = { ...defaults.gamification, ...objectOrEmpty(saved.gamification) };
    gamification.enabled = gamification.enabled !== false;
    gamification.glanz = Number.isFinite(Number(gamification.glanz)) ? Math.max(0, Math.floor(Number(gamification.glanz))) : 0;
    gamification.correctStreak = Number.isFinite(Number(gamification.correctStreak))
      ? Math.max(0, Math.floor(Number(gamification.correctStreak)))
      : 0;
    gamification.fundserie = { ...defaults.gamification.fundserie, ...objectOrEmpty(gamification.fundserie) };
    gamification.dailyExpedition = { ...defaults.gamification.dailyExpedition, ...objectOrEmpty(gamification.dailyExpedition) };
    gamification.weeklyExpedition = { ...defaults.gamification.weeklyExpedition, ...objectOrEmpty(gamification.weeklyExpedition) };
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
    gamification.dailyExpedition.claimed = gamification.dailyExpedition.claimed === true;
    gamification.weeklyExpedition.week = typeof gamification.weeklyExpedition.week === "string" ? gamification.weeklyExpedition.week : "";
    for (const key of ["seals", "discoveredStones", "ownedStones", "groupRounds"]) {
      gamification[key] = uniqueStrings(gamification[key]);
    }
    gamification.dailyExpedition.correctStones = uniqueStrings(gamification.dailyExpedition.correctStones);
    gamification.weeklyExpedition.newStones = uniqueStrings(gamification.weeklyExpedition.newStones);
    gamification.weeklyExpedition.crystalSystems = uniqueStrings(gamification.weeklyExpedition.crystalSystems);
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
    if (!backup || backup.format !== "lernstein-backup" || !Number.isInteger(backup.version) || backup.version > VERSION) {
      throw new TypeError("Diese Sicherungsdatei wird nicht unterstützt.");
    }
    return normalizeState(backup.state);
  }

  root.LernsteinState = { VERSION, freshState, normalizeState, createBackup, parseBackup };
  if (typeof module !== "undefined" && module.exports) module.exports = root.LernsteinState;
})(globalThis);

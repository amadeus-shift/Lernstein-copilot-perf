"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const {
  createBackup,
  freshState,
  normalizeState,
  parseBackup,
} = require("../state.js");

test("migrates the existing local state without losing learning progress", () => {
  const previous = {
    language: "en",
    category: "names",
    property: "crystal_system",
    progress: { "gem-001:crystal_system": { repetitions: 2, due: 1234 } },
    markedStones: ["gem-001"],
    daily: { "2026-11-30": { completed: 3 } },
  };

  const migrated = normalizeState(previous);

  assert.equal(migrated.schemaVersion, 5);
  assert.equal(migrated.language, "en");
  assert.deepEqual(migrated.progress["gem-001:crystal_system"], {
    repetitions: 2,
    lapses: 0,
    due: 1234,
  });
  assert.deepEqual(migrated.markedStones, ["gem-001"]);
  assert.equal(migrated.goal.scope, "starter20");
  assert.equal(migrated.gamification.enabled, true);
  assert.equal(migrated.photoVarietyEnabled, false);
});

test("keeps optional photo variety disabled unless explicitly enabled", () => {
  const enabled = normalizeState({ photoVarietyEnabled: true });
  const invalid = normalizeState({ photoVarietyEnabled: "yes" });

  assert.equal(enabled.photoVarietyEnabled, true);
  assert.equal(invalid.photoVarietyEnabled, false);
});

test("validates persisted progress counters and daily totals", () => {
  const state = normalizeState({
    progress: {
      "gem-001:names": { repetitions: -4, lapses: "bad", due: -1, lastResult: "unknown" },
      broken: { repetitions: 10 },
      "gem-002:hardness": "not-an-entry",
    },
    daily: {
      "2026-12-01": { completed: "bad" },
      invalid: { completed: 4 },
    },
  });
  assert.deepEqual(state.progress, {
    "gem-001:names": { repetitions: 0, lapses: 0, due: 0 },
  });
  assert.deepEqual(state.daily, { "2026-12-01": { completed: 0 } });
});

test("restores the new timed quiz mode", () => {
  const restored = normalizeState({ mode: "timed", category: "hardness" });
  assert.equal(restored.mode, "timed");
  assert.equal(restored.category, "names");
});

test("persists the enabled-by-default answer sound preference", () => {
  const enabledByDefault = freshState();
  const disabled = normalizeState({ soundEnabled: false });
  const invalid = normalizeState({ soundEnabled: "yes" });
  const restored = parseBackup(JSON.stringify(createBackup(disabled)));

  assert.equal(enabledByDefault.soundEnabled, true);
  assert.equal(disabled.soundEnabled, false);
  assert.equal(invalid.soundEnabled, false);
  assert.equal(restored.soundEnabled, false);
});

test("migrates Glanz rewards to mastery-based collection progress", () => {
  const previous = freshState();
  previous.schemaVersion = 2;
  previous.gamification.glanz = 134;
  previous.gamification.correctStreak = 4;
  previous.gamification.discoveredStones = ["gem-002"];
  previous.gamification.ownedStones = ["gem-001"];
  previous.gamification.dailyExpedition = {
    day: "2026-11-30",
    correct: 10,
    rounds: 1,
    claimed: true,
    correctStones: ["gem-002"],
  };
  previous.gamification.weeklyExpedition = {
    week: "2026-11-30",
    newStones: ["gem-002"],
    crystalSystems: ["cubic"],
  };

  const migrated = normalizeState(previous);

  assert.equal(Object.hasOwn(migrated.gamification, "glanz"), false);
  assert.equal(Object.hasOwn(migrated.gamification, "correctStreak"), false);
  assert.equal(Object.hasOwn(migrated.gamification, "discoveredStones"), false);
  assert.deepEqual(migrated.gamification.ownedStones, ["gem-001"]);
  assert.deepEqual(migrated.gamification.dailyExpedition, { day: "2026-11-30", correct: 10 });
  assert.deepEqual(migrated.gamification.weeklyExpedition, { week: "2026-11-30", masteredStones: [] });
});

test("round-trips the full learning state through a backup", () => {
  const state = freshState();
  Object.assign(state, {
    language: "en",
    theme: "dark",
    category: "properties",
    mode: "matching",
    property: "fracture",
    matchingVariant: "language",
    soundEnabled: false,
    photoVarietyEnabled: true,
    progress: {
      "gem-001:fracture": { repetitions: 3, lapses: 1, due: 1_800_000_000_000, lastResult: "correct", lastSeen: 1_700_000_000_000 },
    },
    markedStones: ["gem-001", "gem-007"],
    daily: { "2026-12-01": { completed: 7 } },
    goal: { scope: "family", group: "Quartz", size: 35 },
  });
  state.gamification.enabled = false;
  state.gamification.fundserie = { days: 12, lastDay: "2026-12-01", lastGraceWeek: "2026-W48" };
  state.gamification.dailyExpedition = { day: "2026-12-01", correct: 8 };
  state.gamification.weeklyExpedition = { week: "2026-W49", masteredStones: ["gem-001"] };
  state.gamification.seals = ["first", "perfect"];
  state.gamification.ownedStones = ["gem-001"];
  state.gamification.groupRounds = ["Quartz", "Feldspar"];

  const restored = parseBackup(JSON.stringify(createBackup(state, "2026-11-30T00:00:00.000Z")));

  assert.deepEqual(restored, state);
  const propertyState = parseBackup(JSON.stringify(createBackup({
    ...state,
    category: "properties",
    matchingVariant: "image",
  })));
  assert.equal(propertyState.category, "properties");
  assert.equal(propertyState.property, "fracture");
  assert.equal(propertyState.matchingVariant, "image");
});

test("keeps an explicit legacy theme manual and defaults new state to automatic", () => {
  assert.equal(freshState().theme, "auto");
  assert.equal(normalizeState({ theme: "light" }).theme, "light");
  assert.equal(normalizeState({ theme: "dark" }).theme, "dark");
  assert.equal(normalizeState({ theme: "automatic-ish" }).theme, "auto");
});

test("rejects unsupported backup files without normalizing them", () => {
  assert.throws(() => parseBackup('{"format":"other","version":2,"state":{}}'), /nicht unterstützt/);
  assert.throws(() => parseBackup('{"format":"lernstein-backup","version":0,"state":{}}'), /nicht unterstützt/);
  assert.throws(() => parseBackup('{"format":"lernstein-backup","version":99,"state":{}}'), /nicht unterstützt/);
  assert.throws(() => parseBackup('[]'), /nicht unterstützt/);
});

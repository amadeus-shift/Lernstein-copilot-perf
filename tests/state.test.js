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
    category: "properties",
    property: "crystal_system",
    progress: { "gem-001:crystal_system": { repetitions: 2, due: 1234 } },
    markedStones: ["gem-001"],
    daily: { "2026-11-30": { completed: 3 } },
  };

  const migrated = normalizeState(previous);

  assert.equal(migrated.schemaVersion, 2);
  assert.equal(migrated.language, "en");
  assert.deepEqual(migrated.progress, previous.progress);
  assert.deepEqual(migrated.markedStones, ["gem-001"]);
  assert.equal(migrated.goal.scope, "starter20");
  assert.equal(migrated.gamification.enabled, true);
});

test("round-trips the full learning state through a backup", () => {
  const state = freshState();
  state.goal = { scope: "family", group: "Quartz", size: 35 };
  state.gamification.glanz = 28;
  state.gamification.ownedStones = ["gem-001"];

  const restored = parseBackup(JSON.stringify(createBackup(state, "2026-11-30T00:00:00.000Z")));

  assert.deepEqual(restored.goal, state.goal);
  assert.equal(restored.gamification.glanz, 28);
  assert.deepEqual(restored.gamification.ownedStones, ["gem-001"]);
});

test("rejects unsupported backup files without normalizing them", () => {
  assert.throws(() => parseBackup('{"format":"other","version":2,"state":{}}'), /nicht unterstützt/);
  assert.throws(() => parseBackup('{"format":"lernstein-backup","version":99,"state":{}}'), /nicht unterstützt/);
  assert.throws(() => parseBackup('[]'), /nicht unterstützt/);
});

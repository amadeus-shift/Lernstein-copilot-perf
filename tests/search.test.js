"use strict";

const fs = require("node:fs");
const test = require("node:test");
const assert = require("node:assert/strict");
const StateStore = require("../state.js");
const gemstones = require("../data/gemstones.json");

function baselineSearch(query) {
  const normalize = (value) => String(value || "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim()
    .replace(/\s+/g, " ");
  const term = normalize(query);
  return gemstones.filter((gem) => {
    if (!term) return true;
    const text = [
      gem.name.de,
      gem.name.en,
      gem.family.de,
      gem.family.en,
      ...(gem.locations.de || []),
      ...(gem.locations.en || []),
      gem.properties.color.de,
      gem.properties.color.en,
      gem.properties.crystal_system?.de,
      gem.properties.chemical_formula?.de,
      gem.properties.hardness?.de,
    ].filter(Boolean).map(normalize).join(" ");
    return text.includes(term);
  });
}

test("indexed search preserves the former result set for representative queries", () => {
  const index = StateStore.buildGemSearchIndex(gemstones);
  for (const query of ["quartz", "grün", "green", "Brazil", "SiO2", "  ", "nonexistent mineral"]) {
    assert.deepEqual(
      StateStore.searchGemstones(gemstones, index, query).map((gem) => gem.id),
      baselineSearch(query).map((gem) => gem.id),
      query,
    );
  }
});

test("the collection search index is built once after loading the local dataset", () => {
  const app = fs.readFileSync(require.resolve("../app.js"), "utf8");
  assert.match(app, /collectionSearchIndex = StateStore\.buildGemSearchIndex\(gemstones\)/);
  assert.match(app, /StateStore\.searchGemstones\(gemstones, collectionSearchIndex, query\)/);
  assert.doesNotMatch(app, /const haystack = \[[\s\S]*?gem\.locations\.de/);
});

test("local time helpers use the required greeting and dark-theme boundaries", () => {
  const at = (hours, minutes) => new Date(2026, 11, 2, hours, minutes);
  assert.equal(StateStore.greetingPeriod(at(10, 59)), "morning");
  assert.equal(StateStore.greetingPeriod(at(11, 0)), "day");
  assert.equal(StateStore.greetingPeriod(at(17, 59)), "day");
  assert.equal(StateStore.greetingPeriod(at(18, 0)), "evening");
  assert.equal(StateStore.isAutomaticDarkTime(at(7, 29)), true);
  assert.equal(StateStore.isAutomaticDarkTime(at(7, 30)), false);
  assert.equal(StateStore.isAutomaticDarkTime(at(20, 59)), false);
  assert.equal(StateStore.isAutomaticDarkTime(at(21, 0)), true);
  assert.equal(StateStore.effectiveTheme("auto", null, null, at(7, 29)), "dark");
  assert.equal(StateStore.effectiveTheme("auto", null, null, at(7, 30)), "light");
  assert.equal(StateStore.effectiveTheme("auto", null, null, at(21, 0)), "dark");
  assert.equal(StateStore.effectiveTheme("auto", "light", "2026-12-02", at(23, 59)), "light");
  assert.equal(StateStore.effectiveTheme("auto", "light", "2026-12-02", new Date(2026, 11, 3, 0, 0)), "dark");
});

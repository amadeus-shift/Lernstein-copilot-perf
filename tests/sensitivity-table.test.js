"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const table = require("../data/sensitivity-table.json");
const app = fs.readFileSync(require.resolve("../app.js"), "utf8");
const css = fs.readFileSync(require.resolve("../styles.css"), "utf8");

const columns = ["acid", "lye", "heat", "ultrasound", "impact"];

test("includes every transcribed workshop table row and its page reference", () => {
  assert.equal(table.rows.length, 39);
  for (const row of table.rows) {
    assert.ok(row.stone.de);
    assert.ok(row.stone.en);
    assert.ok(row.pageRef);
    for (const column of columns) {
      assert.equal(typeof row.cells[column]?.marked, "boolean", `${row.stone.de}: ${column}`);
    }
  }
});

test("resolves every review note from the supplied page 42 scan", () => {
  const cellFor = (stone, column = "acid") => table.rows.find((row) => row.stone.de === stone).cells[column];

  assert.equal(table.status, "transcribed");
  assert.equal(cellFor("Spinell").note, "Borax");
  assert.equal(cellFor("Topas").note, "H2SO4");
  assert.equal(cellFor("Türkis").note, "Rhod.");
  assert.equal(cellFor("Spinell").quarters, 1);
  assert.equal(cellFor("Topas").quarters, 3);
  assert.equal(cellFor("Türkis").quarters, 4);
  assert.doesNotMatch(JSON.stringify(table), /needsReview|Bitte prüfen|Please review/);
  assert.equal(table.legend.meaning, "Die Bedeutung der dunklen Kennzeichnung ist in der Vorlage nicht erläutert.");
});

test("transcribes each source cell as zero to four filled quarters", () => {
  const observedQuarters = new Set();
  for (const row of table.rows) {
    for (const column of columns) {
      const cell = row.cells[column];
      assert.ok(Number.isInteger(cell.quarters), `${row.stone.de}: ${column}`);
      assert.ok(cell.quarters >= 0 && cell.quarters <= 4, `${row.stone.de}: ${column}`);
      assert.equal(cell.marked, cell.quarters > 0, `${row.stone.de}: ${column}`);
      observedQuarters.add(cell.quarters);
    }
  }

  assert.deepEqual([...observedQuarters].sort(), [0, 1, 2, 3, 4]);
  assert.equal(table.rows.find((row) => row.stone.de === "Peridot").cells.acid.quarters, 3);
});

test("corrects visible quarter counts against the supplied page 42 photo", () => {
  const quarters = (stone, column) => table.rows.find((row) => row.stone.de === stone).cells[column].quarters;
  assert.deepEqual([
    quarters("Lapislazuli", "acid"),
    quarters("Malachit", "acid"),
    quarters("Sodalith", "ultrasound"),
    quarters("Tansanit", "heat"),
    quarters("Tansanit", "ultrasound"),
    quarters("Topas", "heat"),
    quarters("Turmalin", "heat"),
    quarters("Turmalin", "ultrasound"),
    quarters("Zirkon", "heat"),
    quarters("Zirkon", "ultrasound"),
  ], [3, 3, 3, 3, 3, 3, 3, 2, 1, 1]);
});

test("renders every cell as a continuous bar with four equal segments", () => {
  assert.match(app, /const quarters = cell\?\.quarters;/);
  assert.match(app, /if \(cell\?\.note\) \{/);
  assert.doesNotMatch(app, /needsReview|sensitivityReview|is-review/);
  assert.match(app, /segment <= 4/);
  assert.match(app, /segment <= quarters/);
  assert.match(css, /\.sensitivity-level-bar\s*\{[^}]*display:\s*grid;[^}]*grid-template-columns:\s*repeat\(4,\s*1fr\);[^}]*\}/s);
  assert.match(css, /\.sensitivity-level-part:not\(:last-child\)\s*\{\s*border-right:/);
  assert.doesNotMatch(css.match(/\.sensitivity-level-bar\s*\{[^}]*\}/s)?.[0] || "", /gap:/);
});

"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const table = require("../data/workshop-sensitivity-pdf.json");

const columns = [
  "cleavage",
  "heat",
  "colorChange",
  "acids",
  "lyes",
  "ultrasound",
  "impact",
  "cementSolvents",
];

test("transcribes the separate three-page workshop PDF", () => {
  assert.equal(table.source.title, "Chemisches Verhalten der Edel- und Schmucksteine");
  assert.equal(table.source.author, "Benno Bühlmann");
  assert.equal(table.source.institution, "Schule für Gestaltung Zürich");
  assert.equal(table.source.course, "Fasser / Goldschmiede GO 17 A");
  assert.equal(table.source.pageCount, 3);
  assert.equal(table.rows.length, 38);
  assert.deepEqual(table.columns, columns);

  for (const row of table.rows) {
    assert.ok(row.stone);
    for (const column of columns) {
      assert.equal(typeof row.cells[column], "string", `${row.stone}: ${column}`);
    }
  }
});

test("preserves source wording and distinguishes blank cells from dashes", () => {
  const aquamarine = table.rows.find((row) => row.stone === "Aquamarin");
  const beryl = table.rows.find((row) => row.stone === "Beryll");
  const pyrite = table.rows.find((row) => row.stone === "Pyrit");

  assert.equal(aquamarine.cells.lyes, "-");
  assert.equal(beryl.cells.lyes, "");
  assert.equal(pyrite.cells.acids, "Salpetesäure löslich");
  assert.equal(table.legend, undefined);
});

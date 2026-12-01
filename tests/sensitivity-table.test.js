"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const table = require("../data/sensitivity-table.json");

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

test("flags uncertain cell notes without assigning them a meaning", () => {
  const reviewCells = table.rows.flatMap((row) =>
    columns.map((column) => row.cells[column]).filter((cell) => cell.needsReview));

  assert.ok(reviewCells.length > 0);
  for (const cell of reviewCells) assert.equal(cell.marked, true);
  assert.equal(table.legend.meaning, "Die Bedeutung der dunklen Kennzeichnung ist in der Vorlage nicht erläutert.");
});

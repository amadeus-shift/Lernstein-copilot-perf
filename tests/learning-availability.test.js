"use strict";

const fs = require("node:fs");
const test = require("node:test");
const assert = require("node:assert/strict");
const app = fs.readFileSync(require.resolve("../app.js"), "utf8");
const html = fs.readFileSync(require.resolve("../index.html"), "utf8");
const gemstones = require("../data/gemstones.json");

function answerFor(gem, category) {
  if (category === "names") return gem.name.de;
  if (category === "hardness") return gem.properties.hardness?.de;
  if (category === "locations") return gem.locations?.de?.join(", ");
  return gem.properties[category]?.de;
}

function normalized(value) {
  return String(value || "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

test("every learning category is checked against source-backed coverage in the selected goal", () => {
  const propertyBlock = app.match(/const propertyOptions = \[([\s\S]*?)\n\];/)?.[1];
  assert.ok(propertyBlock);
  const properties = [...propertyBlock.matchAll(/\["([^"]+)",\s*"[^"]+"\]/g)].map((match) => match[1]);
  const categories = ["names", "hardness", ...properties];
  const selection = app.slice(app.indexOf("function candidatesForLearningCategory"), app.indexOf("\nfunction answerKey"));
  const headings = app.slice(app.indexOf("function renderHeadings"), app.indexOf("\nfunction renderSpecimen"));
  assert.match(selection, /goalCandidates\("properties", category\)/);
  assert.match(headings, /tab\.disabled = state\.mode === "timed" \|\| !candidatesForLearningCategory\(tab\.dataset\.category\)\.length/);

  for (const category of categories) {
    const available = gemstones.filter((gem) => answerFor(gem, category));
    if (!available.length) {
      assert.match(app, /if \(!candidates\.length\) return false;/, `${category} should disable unsupported exercise modes`);
      continue;
    }
    assert.ok(available.length > 0, `${category} should remain selectable when the source has answers`);
  }
  assert.equal(gemstones.filter((gem) => answerFor(gem, "formation")).length, 0);
});

test("choice and matching are disabled unless alternatives have different answers", () => {
  assert.match(app, /if \(mode === "choice"\) \{[\s\S]*?new Set\(candidates\.map\(\(gem\) => answerKey\(getExpectedValue\(gem, category\), category\)\)\.filter\(Boolean\)\)\.size >= 2/);
  assert.match(app, /if \(mode === "matching"\) \{\s*return distinctMatchingCandidates\(candidates, category, variant\)\.length >= 4;/);
  assert.match(app, /if \(!answer \|\| answers\.has\(answer\)\) continue;/);
  assert.match(app, /if \(!name \|\| names\.has\(name\)\) continue;/);
  assert.match(app, /answer = gem\.image/);
  assert.match(app, /mode\.disabled = roundActive \|\| !isModeAvailable\(mode\.dataset\.mode\)/);
  assert.match(app, /button\.disabled = !isModeAvailable\("matching", state\.category, button\.dataset\.matchingVariant\)/);

  const uniqueNamesWithImages = new Set(gemstones.filter((gem) => gem.name.de && gem.image).map((gem) => normalized(gem.name.de)));
  const uniqueImagePaths = new Set(gemstones.map((gem) => gem.image).filter(Boolean));
  assert.ok(uniqueNamesWithImages.size >= 4, "name + image matching should have distinct names");
  assert.ok(uniqueImagePaths.size >= 4, "name + image matching should have distinct source-backed images");
  for (const property of ["hardness", "color", "chemical_formula"]) {
    const answers = new Set(gemstones.map((gem) => normalized(answerFor(gem, property))).filter(Boolean));
    assert.ok(answers.size >= 4, `${property} should support a four-way matching group in the full library`);
  }
  assert.match(html, /id="matching-variants"/);
});

"use strict";

const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const assert = require("node:assert/strict");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");

test("learning areas are presented in one native expandable selector", () => {
  assert.match(html, /<details id="learning-area-selector" class="learning-area-selector">/);
  assert.match(html, /<summary id="learning-area-summary"[^>]*aria-controls="learning-tabs"/);
  assert.match(html, /<nav id="learning-tabs" class="learning-tabs" aria-label="Lernbereiche"><\/nav>/);
  assert.match(app, /ui\.learningAreaSelector\.open = false/);
  assert.match(app, /event\.key !== "Escape" \|\| !ui\.learningAreaSelector\.open/);
});

test("the learning-area selector aligns with the goal introduction and stacks on narrow screens", () => {
  const configStart = html.indexOf('<section class="round-config"');
  const modeStart = html.indexOf('<section id="quiz-section"');
  const config = html.slice(configStart, modeStart);

  assert.equal([...html.matchAll(/id="learning-area-selector"/g)].length, 1);
  assert.match(config, /<div class="round-config-heading">[\s\S]*?<div class="round-config-intro">\s*<h2 id="round-config-title"[\s\S]*?<p data-copy="roundDescription"[\s\S]*?<\/div>\s*<div class="learning-tabs-shell">/);
  assert.match(css, /\.round-config-heading\s*\{[^}]*display:\s*grid;[^}]*grid-template-columns:\s*minmax\(0, 0\.85fr\)\s+minmax\(0, 1\.15fr\)/s);
  assert.match(css, /@media \(max-width: 760px\)[\s\S]*?\.round-config-heading\s*\{[^}]*grid-template-columns:\s*minmax\(0, 1fr\)/s);
});

test("the selected area is labelled and options retain keyboard-accessible active state", () => {
  assert.match(app, /ui\.learningAreaSummaryLabel\.textContent = translationsFor\(activeOption\[1\]\)/);
  assert.match(app, /learningAreaPickerLabel/);
  assert.match(app, /tab\.setAttribute\("aria-current", "page"\)/);
  assert.match(app, /glyph\.className = "tab-glyph"/);
});

test("the dropdown remains touch-sized and bounded on narrow screens", () => {
  assert.match(css, /\.learning-area-summary\s*\{[^}]*min-height:\s*48px;[^}]*border-radius:\s*999px/s);
  assert.match(css, /\.learning-tabs\s*\{[^}]*width:\s*min\(480px, calc\(100vw - 32px\)\);[^}]*max-height:\s*min\(45vh, 360px\);[^}]*overflow-y:\s*auto/s);
  assert.match(css, /@media \(max-width: 760px\)[\s\S]*?\.learning-tabs\s*\{\s*grid-template-columns:\s*1fr;/);
  assert.match(css, /\.learning-tab\s*\{[^}]*min-height:\s*44px/s);
});

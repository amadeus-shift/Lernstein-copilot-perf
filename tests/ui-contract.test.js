"use strict";

const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const assert = require("node:assert/strict");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
const uiBlock = app.match(/const ui = \{([\s\S]*?)\n\};/);

test("all static UI selectors used during app startup exist in the page", () => {
  assert.ok(uiBlock, "the app UI selector map should be present");
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]));
  const classes = new Set(
    [...html.matchAll(/\bclass="([^"]+)"/g)]
      .flatMap((match) => match[1].split(/\s+/)),
  );
  const selectors = [...uiBlock[1].matchAll(/document\.querySelector\("([^"]+)"\)/g)]
    .map((match) => match[1]);

  assert.ok(selectors.length > 0);
  for (const selector of selectors) {
    if (selector.startsWith("#")) {
      assert.ok(ids.has(selector.slice(1)), `missing UI element ${selector}`);
    } else if (selector.startsWith(".")) {
      assert.ok(classes.has(selector.slice(1)), `missing UI class ${selector}`);
    }
  }
});

test("mobile feedback keeps heart favorites, start navigation, and collapsed tables", () => {
  assert.match(html, /data-copy="startTab"/);
  assert.match(html, /<details class="sensitivity-details">/);
  assert.match(html, /<details class="workshop-pdf-section">/);
  assert.match(app, /"♥"/);
  assert.match(app, /normalizeHardnessDisplay/);
  assert.doesNotMatch(html, />Präparat</);
});

test("round mode includes sticky specimen and keyboard-aware answer positioning", () => {
  assert.match(app, /keyboard-open/);
  assert.match(app, /keyboardInset/);
  assert.match(app, /--keyboard-inset/);
  const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");
  assert.match(css, /top: env\(safe-area-inset-top\)/);
  assert.match(css, /bottom: calc\(var\(--keyboard-inset\)/);
  assert.match(css, /body\.keyboard-open/);
});

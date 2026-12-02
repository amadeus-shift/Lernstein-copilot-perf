"use strict";

const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const assert = require("node:assert/strict");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
const serviceWorker = fs.readFileSync(path.join(root, "service-worker.js"), "utf8");
const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");

function progressAttributes(id) {
  const element = html.match(new RegExp(`<progress\\b(?=[^>]*\\bid="${id}")[^>]*>`));
  assert.ok(element, `missing progress indicator #${id}`);
  return element[0];
}

test("loading bars are labelled and indeterminate until actual progress is available", () => {
  const indeterminateIds = [
    "app-loading-progress",
    "offline-progress",
    "update-progress",
    "home-specimen-image-progress",
    "sensitivity-loading-progress",
    "workshop-loading-progress",
    "import-progress",
  ];

  for (const id of indeterminateIds) {
    const attributes = progressAttributes(id);
    assert.match(attributes, /data-aria-copy=/, `${id} needs a localized accessible label`);
    assert.doesNotMatch(attributes, /\bvalue=/, `${id} must not start with an invented percentage`);
  }
  assert.doesNotMatch(progressAttributes("app-loading-progress"), /\bhidden\b/);
  assert.match(progressAttributes("photo-pack-progress"), /\bvalue="0"/);
  assert.match(css, /\.loading-progress\s*\{/);
});

test("async content paths show and clear their loading bars", () => {
  assert.match(app, /ui\.appLoadingProgress\.hidden = true/);
  assert.match(app, /ui\.sensitivityProgress\.hidden = false[\s\S]*?finally \{\s*ui\.sensitivityProgress\.hidden = true/);
  assert.match(app, /ui\.workshopProgress\.hidden = false[\s\S]*?finally \{\s*ui\.workshopProgress\.hidden = true/);
  assert.match(app, /ui\.importProgress\.hidden = false[\s\S]*?finally \{\s*ui\.importProgress\.hidden = true/);
  assert.match(app, /function trackImageLoading\(/);
  assert.match(app, /function updateHomeSpecimenImageState\(\)[\s\S]*?homeSpecimenImageProgress\.hidden = false/);
});

test("update and offline-cache bars use reported work counts without changing cache fallback behavior", () => {
  assert.match(app, /function setUpdateProgress\(completed, total\)/);
  assert.match(app, /ui\.updateProgress\.removeAttribute\("value"\)/);
  assert.match(serviceWorker, /if \(url\.pathname\.endsWith\("\/version\.json"\)\) throw error/);
  assert.match(app, /type === "APP_UPDATE_PROGRESS"/);
  assert.match(serviceWorker, /type: "APP_UPDATE_PROGRESS"[\s\S]*?completed: CORE_FILES\.length \+ completedImages[\s\S]*?total: CORE_FILES\.length \+ totalImages/);
  assert.match(serviceWorker, /type: "OFFLINE_CACHE_PROGRESS"[\s\S]*?completedImages/);
  assert.match(serviceWorker, /type: "PHOTO_PACK_CHECK_PROGRESS"[\s\S]*?completedImages/);
  assert.match(serviceWorker, /const cached = await cache\.match\(request\)/);
});

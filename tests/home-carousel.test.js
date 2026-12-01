"use strict";

const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const assert = require("node:assert/strict");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");

test("home specimen carousel has accessible dot navigation instead of a next-image button", () => {
  assert.match(html, /<nav id="home-carousel-pagination"[^>]*data-aria-copy="gemstoneCarousel"/);
  assert.doesNotMatch(html, /next-featured-stone|featured-next-button/);
  assert.match(app, /function renderHomeCarouselPagination\(gems\)/);
  assert.match(app, /button\.setAttribute\("aria-current", String\(index === homeCarouselIndex\)\)/);
  assert.match(app, /button\.setAttribute\("aria-label", translate\("carouselSlideLabel"/);
  assert.match(css, /\.home-carousel-dot\s*\{[\s\S]*?width: 44px;[\s\S]*?height: 40px;/);
});

test("carousel changes slides on horizontal touch swipes without auto-advancing", () => {
  assert.match(app, /pointerdown[\s\S]*?event\.pointerType !== "touch"/);
  assert.match(app, /window\.addEventListener\("pointerup"[\s\S]*?Math\.abs\(deltaX\) < 40[\s\S]*?homeCarouselIndex \+ direction/);
  assert.match(app, /window\.addEventListener\("pointercancel"[\s\S]*?homeSwipeStart = null/);
  assert.match(css, /\.home-specimen\s*\{[\s\S]*?touch-action: pan-y;/);
  const homeSpecimen = app.match(/function renderHomeSpecimen\([^)]*\) \{([\s\S]*?)\n\}/);
  assert.ok(homeSpecimen);
  assert.doesNotMatch(homeSpecimen[1], /setInterval/);
});

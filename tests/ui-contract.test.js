"use strict";

const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const assert = require("node:assert/strict");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");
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

test("the current app version is visible in settings and updates with the header version", () => {
  const settings = html.match(/<section id="settings-section"[\s\S]*?<\/section>/)?.[0];

  assert.ok(settings, "the settings section should be present");
  assert.match(settings, /<span data-copy="appVersion">App-Version<\/span>:\s*<span id="settings-app-version"/);
  assert.match(app, /settingsAppVersion:\s*document\.querySelector\("#settings-app-version"\)/);
  assert.match(app, /function renderAppVersion\(\)\s*\{\s*\[ui\.appVersion,\s*ui\.settingsAppVersion\]\.forEach/);
  assert.match(app, /function loadAppVersion\(\)[\s\S]*?renderAppVersion\(\)/);
});

test("the homepage heading is a localized time-of-day greeting, not a learning category", () => {
  const greetings = ["Morning", "Day", "Evening"];

  assert.match(html, /<h1 id="page-title">Guten Morgen<\/h1>/);
  assert.doesNotMatch(html, /<h1 id="page-title"[^>]*data-copy=/);
  assert.doesNotMatch(app, /pageTitle:\s*"/);
  for (const language of ["de", "en"]) {
    const values = greetings.map((period) => {
      const matches = [...app.matchAll(new RegExp(`greeting${period}:\\s*"([^"]+)"`, "g"))];
      assert.equal(matches.length, 2, `both languages should define greeting${period}`);
      return matches[language === "de" ? 0 : 1][1];
    });
    assert.deepEqual(values, language === "de"
      ? ["Guten Morgen", "Guten Tag", "Guten Abend"]
      : ["Good morning", "Good afternoon", "Good evening"]);
  }
  assert.match(app, /function updateGreeting\(\)[\s\S]*?StateStore\.greetingPeriod\(now\)[\s\S]*?translationsFor\(`greeting\$\{period/);
  assert.match(app, /function updateGreeting\(\)[\s\S]*?if \(roundActive \|\| ui\.homeConfig\.hidden\) return/);
  assert.match(app, /function updateGreeting\(\)[\s\S]*?next\.setHours\(11, 0, 0, 0\)/);
});

test("mobile feedback keeps heart favorites, start navigation, and collapsed tables", () => {
  assert.match(html, /data-copy="startTab"/);
  assert.match(html, /<details class="sensitivity-details">/);
  assert.match(html, /<details class="workshop-pdf-section">/);
  assert.match(app, /"♥"/);
  assert.match(app, /normalizeHardnessDisplay/);
  assert.doesNotMatch(html, />Präparat</);
});

test("top navigation is a localized keyboard-operable mobile disclosure", () => {
  assert.match(html, /id="topbar-menu-button"[^>]*aria-controls="topbar-menu-panel"[^>]*aria-expanded="false"/);
  assert.match(html, /id="topbar-nav"[^>]*data-aria-copy="primaryNavigation"/);
  for (const id of ["home-config", "quiz-section", "collection-section", "sensitivity-section", "settings-section"]) {
    assert.match(html, new RegExp(`id="${id}"[^>]*tabindex="-1"`));
  }
  assert.match(app, /function setTopbarMenuOpen/);
  assert.match(app, /max-width: 1016px/);
  assert.match(app, /event\.key !== "Escape"/);
  assert.match(app, /document\.querySelector\(link\.hash\)\?\.focus/);
  assert.match(app, /addEventListener\("hashchange"/);
  assert.match(app, /openNavigation: "Menü öffnen"/);
  assert.match(app, /closeNavigation: "Close menu"/);
  const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");
  assert.match(css, /\.topbar \{[^}]*display:\s*grid;[^}]*grid-template-columns:\s*minmax\(0, 1fr\) auto minmax\(0, 1fr\)/s);
  assert.match(css, /\.topbar-nav \{[^}]*justify-content:\s*center/s);
  assert.match(css, /\.topbar-tools \{[^}]*justify-self:\s*end/s);
  assert.match(css, /@media \(max-width: 1400px\)\s*\{\s*\.topbar\s*\{/);
  assert.match(css, /@media \(max-width: 1016px\)[\s\S]*?\.topbar\.is-menu-open \.topbar-menu-panel/);
  assert.match(css, /\.topbar-link\[aria-current="location"\]/);
});

test("timed quiz has a dedicated top-level link and the crossed-out library shortcut is gone", () => {
  assert.match(html, /href="#quiz-section" data-mode="timed"[^>]*>[\s\S]*data-copy="quizTab"/);
  const modePicker = html.match(/<div class="mode-picker"[^>]*>([\s\S]*?)<\/div>/)?.[1];
  assert.ok(modePicker);
  assert.doesNotMatch(modePicker, /data-mode="timed"/);
  assert.equal([...modePicker.matchAll(/class="mode-button(?: is-active)?"/g)].length, 4);
  assert.match(app, /if \(link\.dataset\.mode\) switchMode\(link\.dataset\.mode, \{ forceTimedNames: startsTimedQuiz \}\)/);
  assert.match(app, /if \(mode === "timed"\) return category === "names" && goalCandidates\("names"\)\.length > 0/);
  assert.match(app, /if \(startsTimedQuiz\) startRound\(\)/);
  assert.match(app, /button\.dataset\.mode === "timed"\) \{\s*startRound\(\);[\s\S]*?\.focus/);
  assert.match(app, /if \(startsTimedQuiz\) \{\s*event\.preventDefault\(\);[\s\S]*?window\.history\.pushState/);
  assert.match(app, /if \(startsTimedQuiz && roundActive\) \{\s*ui\.answerArea\.querySelector\("input, button:not\(\[disabled\]\)"\)\?\.focus/);
  assert.match(app, /ui\.startRoundButton\.hidden = state\.mode === "timed"/);
  assert.match(app, /const startsTimedQuiz = window\.location\.hash === "#quiz-section";\s*if \(startsTimedQuiz\) switchMode\("timed", \{ forceTimedNames: true \}\)/);
  assert.match(app, /if \(startsTimedQuiz\) startRound\(\);/);
  assert.doesNotMatch(html, /open-library-button|library-shortcut|data-copy="openLibrary"/);
  assert.doesNotMatch(app, /openLibraryButton/);
});

test("learning-goal controls align as a two-column form and stack at mobile widths", () => {
  assert.match(html, /class="round-config-intro"[\s\S]*?data-copy="roundTitle"[\s\S]*?data-copy="roundDescription"[\s\S]*?class="learning-tabs-shell"/);
  assert.match(html, /<label for="goal-scope"[\s\S]*?<select id="goal-scope"/);
  assert.match(html, /<label id="goal-group-label" for="goal-group"[\s\S]*?<select id="goal-group"/);
  const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");
  assert.match(css, /\.round-config-heading\s*\{[^}]*display:\s*grid;[^}]*grid-template-columns:\s*minmax\(0, 0\.85fr\)\s+minmax\(0, 1\.15fr\)/s);
  assert.match(css, /\.goal-controls\s*\{[^}]*display:\s*grid;[^}]*grid-template-columns:\s*minmax\(0, 0\.85fr\)\s+minmax\(0, 1\.15fr\)/s);
  assert.match(css, /\.round-config-heading \.learning-area-selector\s*\{[^}]*width:\s*100%/s);
  assert.match(css, /@media \(max-width: 760px\)[\s\S]*?\.round-config-heading\s*\{[^}]*grid-template-columns:\s*minmax\(0, 1fr\)/s);
  assert.match(css, /@media \(max-width: 760px\)[\s\S]*?\.goal-controls\s*\{[^}]*grid-template-columns:\s*minmax\(0, 1fr\)/s);
});

test("due-review is a localized start-page action instead of a generic mode", () => {
  assert.match(html, /<button id="review-start-button" class="stat-item review-stat-button" type="button" disabled aria-label=/);
  assert.doesNotMatch(html, /<button class="mode-button[^"]*" data-mode="review"/);
  assert.match(app, /ui\.reviewStartButton\.disabled = dueCount === 0/);
  assert.match(app, /ui\.reviewStartButton\.setAttribute\("aria-label", translate\("reviewDue", \{ count: dueCount \}\)\)/);
  assert.match(app, /ui\.reviewStartButton\.addEventListener\("click", \(\) => \{\s*switchMode\("review"\);\s*startRound\(\);/);
  assert.match(app, /reviewDue: "Fällige Steine wiederholen: \{count\}"/);
  assert.match(app, /reviewDue: "Review \{count\} due stones"/);
});

test("the active specimen image scales within its frame without cropping", () => {
  const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");
  assert.match(css, /\.round-active \.gem-image\s*\{[^}]*width:\s*100%;[^}]*height:\s*100%;[^}]*max-width:\s*calc\(100% - 20px\);[^}]*max-height:\s*min\(460px, calc\(40svh - 20px\)\);[^}]*object-fit:\s*contain;/s);
  assert.match(css, /@media \(max-width: 760px\)[\s\S]*?\.round-active \.gem-image\s*\{\s*max-height:\s*calc\(26svh - 16px\)/);
});

test("the image-led flip card and immediate self-rating transition are flashcard-only", () => {
  const renderer = app.slice(app.indexOf("function renderFlashcard"), app.indexOf("\nfunction rateFlashcard"));
  const actionBuilder = app.slice(app.indexOf("function appendFlashcardRatingActions"), app.indexOf("\nfunction renderFlashcard"));
  const rating = app.slice(app.indexOf("function rateFlashcard"), app.indexOf("\nfunction renderMatching"));
  assert.match(actionBuilder, /wrapper\.append\(actions\);\s*return actions;/);
  assert.match(renderer, /const isFlipCard = state\.mode === "flashcard"/);
  assert.match(renderer, /if \(isFlipCard\) \{[\s\S]*flashcard-front[\s\S]*flashcard-back/);
  assert.match(renderer, /card\.setAttribute\(\s*"aria-label"[\s\S]*flashcardRevealPrompt/);
  assert.match(renderer, /image\.alt = ""/);
  const revealHandler = renderer.slice(
    renderer.indexOf('card.addEventListener("click"'),
    renderer.indexOf("\n    });", renderer.indexOf('card.addEventListener("click"')),
  );
  assert.match(revealHandler, /card\.classList\.add\("is-revealed"\)/);
  assert.match(revealHandler, /back\.setAttribute\("aria-hidden", "false"\)/);
  assert.doesNotMatch(revealHandler, /renderAnswerArea/);
  assert.match(revealHandler, /appendFlashcardRatingActions\(wrapper\)[\s\S]*\.focus\(\{ preventScroll: true \}\)/);
  assert.match(rating, /if \(state\.mode === "flashcard" \|\| state\.mode === "review"\) \{\s*renderProgress\(\);\s*nextQuestion\(\);\s*return;/);
  assert.match(rating, /if \(state\.mode === "flashcard" \|\| state\.mode === "review"\)[\s\S]*?nextQuestion\(\);[\s\S]*?return;[\s\S]*?ui\.next\.hidden = false/);
  assert.match(renderer, /const actions = appendFlashcardRatingActions\(wrapper\);\s*if \(hasAnswered\) actions\.querySelectorAll\("button"\)/);
  assert.match(rating, /ui\.next\.hidden = false/);
  assert.match(app, /document\.body\.classList\.toggle\("round-flashcard", active && state\.mode === "flashcard"\)/);
  assert.match(app, /const leaveButtonTarget = active && state\.mode === "flashcard"[\s\S]*?\.exercise-topline[\s\S]*?prepend\(ui\.leaveRoundButton\)/);
  const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");
  assert.match(css, /\.round-active\.round-flashcard \.specimen-side\s*\{\s*display:\s*none/);
  assert.doesNotMatch(css, /\.round-active\.round-flashcard \.question-block\s*\{\s*order:\s*-1/);
  assert.match(css, /\.round-active\.round-flashcard \.question-hint\s*\{\s*display:\s*none !important;/);
  assert.match(renderer, /const answerLabel = getFlashcardAnswerLabel\(\)/);
  assert.match(renderer, /createElement\("span", "flashcard-label", answerLabel\)/);
  assert.match(css, /\.flashcard-front\[aria-hidden="true"\][\s\S]*?\.flashcard-back\[aria-hidden="true"\]\s*\{\s*visibility:\s*hidden/);
  assert.match(css, /\.flashcard-flip\s*\{[^}]*height:\s*clamp\(300px, 44svh, 480px\)/s);
  assert.match(css, /\.flashcard-flip\.is-revealed\s*\{\s*transform:\s*rotateY\(180deg\)/);
  assert.match(css, /\.flashcard-flip \.flashcard-specimen\s*\{[^}]*object-fit:\s*contain/s);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)[\s\S]*?\.flashcard-front\[aria-hidden="true"\][\s\S]*?display:\s*none/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)[\s\S]*?\.flashcard-back\s*\{\s*transform:\s*none/);
  assert.match(css, /@media \(max-width: 430px\)[\s\S]*?\.flashcard-flip\s*\{[^}]*grid-template-columns:\s*none/);
});

test("the start heading uses a localized greeting without a category title or theme selector", () => {
  assert.match(html, /<h1 id="page-title">Guten Morgen<\/h1>/);
  assert.doesNotMatch(html, /<h1 id="page-title"[^>]*data-copy=/);
  assert.doesNotMatch(html, /id="home-greeting"|id="theme-preference"/);
  assert.doesNotMatch(app, /ui\.pageTitle\.textContent = translationsFor\("(?:names|hardnessTab|propertiesTab)"\)/);
  assert.match(app, /ui\.pageTitle\.textContent = translationsFor\(`greeting/);
  assert.match(app, /state\.themeOverrideDate = todayKey\(\)/);
  assert.match(app, /effectiveTheme\(state\.theme, state\.themeOverride, state\.themeOverrideDate, date\)/);
  assert.match(app, /state\.themeOverrideDate === todayKey\(now\)/);
  assert.match(html, /id="gamification-toggle" type="checkbox"/);
  assert.doesNotMatch(html, /id="gamification-toggle" type="checkbox" checked/);
  assert.match(css, /\.learning-tabs\s*\{[^}]*right:\s*0;[^}]*box-sizing:\s*border-box/s);
  assert.match(css, /\.collection-favorite\s*\{[^}]*font-size:\s*26px/s);
});

test("navigation and source actions use consistent, valid line-icon geometry", () => {
  assert.match(html, /href="#sensitivity-section"[\s\S]*?m15 12-8\.5 8\.5/);
  assert.match(html, /href="#settings-section"[\s\S]*?M19\.4 15a1\.65 1\.65/);
  assert.match(html, /id="source-link"[\s\S]*?M14 3h7v7/);
  assert.match(css, /\.source-link svg\s*\{[^}]*stroke:\s*currentColor/s);
});

test("streak and review stats sit in the start-screen heading with compact mobile spacing", () => {
  const headingStart = html.indexOf('<section class="study-heading"');
  const statsStart = html.indexOf('<div class="study-stats"');
  const homeConfigStart = html.indexOf('<section id="home-config"');

  assert.ok(headingStart >= 0 && headingStart < statsStart && statsStart < homeConfigStart);
  assert.equal([...html.matchAll(/id="streak-value"/g)].length, 1);
  assert.equal([...html.matchAll(/id="due-value"/g)].length, 1);
  const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");
  assert.match(css, /@media \(max-width: 760px\)[\s\S]*?\.study-heading\s*\{[^}]*flex-direction:\s*column/s);
  assert.match(css, /@media \(max-width: 430px\)[\s\S]*?\.study-stats\s*\{[^}]*gap:\s*10px/s);
});

test("top status actions are icon-first exclusive panels inside the mobile menu", () => {
  assert.match(html, /id="topbar-menu-panel" class="topbar-menu-panel"[\s\S]*?class="topbar-tools"/);
  assert.match(html, /id="offline-status"[^>]*aria-controls="offline-panel"/);
  assert.match(html, /id="update-panel-trigger"[^>]*aria-controls="update-panel"/);
  assert.match(html, /id="install-panel-trigger"[^>]*aria-controls="install-panel"/);
  assert.doesNotMatch(html, /library-count|281 Steckbriefe aus der Enzyklopädie/);
  assert.doesNotMatch(app, /sourceCount/);
  assert.match(app, /function closeTopbarPanels\(\)/);
  assert.match(app, /function setTopbarPanelOpen\(panel, open\)\s*\{\s*if \(open\) closeTopbarPanels\(\)/);
  assert.match(app, /ui\.topbarMenuPanel\.contains\(event\.target\)/);
  assert.match(app, /lastPointerType = event\.pointerType/);
  assert.match(app, /lastPointerType === "touch" \|\| !canHover \? !isOpen : true/);
  assert.match(app, /lastPointerType !== "touch" && window\.matchMedia/);
  assert.match(app, /panel\.addEventListener\("pointerenter"/);
  assert.match(app, /event\.key !== "Escape"/);
  const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");
  assert.match(css, /\.topbar-panel\.is-open \.topbar-popover/);
  assert.match(css, /\.topbar\.is-menu-open \.topbar-menu-panel/);
});

test("sound cues honor the saved preference and use supported-only haptics", () => {
  assert.match(html, /id="sound-toggle" type="checkbox" checked/);
  assert.match(html, /data-copy="soundEnabled"/);
  assert.match(app, /function playFeedbackSound\(kind\)\s*\{\s*if \(!state\.soundEnabled\) return/);
  assert.match(app, /window\.AudioContext \|\| window\.webkitAudioContext/);
  assert.match(app, /function vibrateForOutcome\(kind\)\s*\{[\s\S]*typeof navigator\.vibrate !== "function"\) return;[\s\S]*navigator\.vibrate\(pattern\)/);
  assert.match(app, /ui\.soundToggle\.addEventListener\("change"/);
  assert.match(app, /target\.closest\("button, summary"\)/);
  assert.match(app, /event\.target instanceof HTMLSelectElement/);
  assert.match(app, /const completionCue = state\.mode === "timed" \? "quiz-complete" : "lesson-complete";\s*playFeedbackSound\(completionCue\)/);
  assert.match(app, /playFeedbackSound\(correct \? "correct" : "incorrect"\);\s*vibrateForOutcome\(correct \? "correct" : "incorrect"\)/);
  assert.match(app, /playFeedbackSound\(completionCue\);\s*vibrateForOutcome\(completionCue\)/);
  assert.doesNotMatch(app, /playSuccessSound/);
});

test("correct and incorrect outcomes have perceptible animations with reduced-motion support", () => {
  const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");
  assert.match(css, /\.feedback\.is-correct\s*\{[^}]*animation:\s*correct-feedback 1250ms/s);
  assert.match(css, /\.feedback\.is-incorrect\s*\{[^}]*animation:\s*incorrect-feedback 820ms/s);
  assert.match(css, /\.specimen-figure\.is-incorrect\s*\{\s*animation:\s*specimen-incorrect 680ms/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)[\s\S]*animation-duration:\s*0\.01ms\s*!important/);
});

test("typed answers reuse the check button to continue and keep the lower row compact", () => {
  assert.match(app, /form\.addEventListener\("submit", \(event\) => \{\s*event\.preventDefault\(\);\s*if \(hasAnswered\) \{\s*nextQuestion\(\)/);
  assert.match(app, /ui\.next\.hidden = state\.mode === "type"/);
  assert.match(app, /continueButton\.textContent = translationsFor\("continueQuestion"\)/);
  assert.match(app, /ui\.answerArea\.querySelector\("input, button:not\(\[disabled\]\)"\)\?\.focus/);
  const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");
  assert.match(css, /\.round-active\.round-typed-answer \.answer-area\s*\{[^}]*flex:\s*0 0 auto/s);
  assert.match(css, /\.round-active\.round-typed-answer \.next-row\s*\{[^}]*margin:\s*12px 0 0/s);
});

test("sensitivity table headers stick and desktop hover highlights whole rows", () => {
  const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");
  assert.match(css, /\.sensitivity-table-wrap\s*\{[^}]*max-height:[^}]*overflow:\s*auto/s);
  assert.match(css, /\.sensitivity-table th\s*\{[^}]*position:\s*sticky;[^}]*top:\s*0;[^}]*z-index:\s*2/s);
  assert.match(css, /\.workshop-sensitivity-table th:first-child\s*\{[^}]*z-index:\s*4/s);
  assert.match(css, /@media \(hover: hover\) and \(pointer: fine\)\s*\{[^}]*tbody tr:hover > td/s);
  assert.match(html, /class="sensitivity-table-wrap" tabindex="0" role="region" aria-labelledby="sensitivity-title"/);
  assert.match(html, /class="sensitivity-table-wrap workshop-pdf-table-wrap" tabindex="0" role="region"/);
});

test("sensitivity tables retain their data without the removed source notes and legend", () => {
  const removedCopy = [
    "Chemisches Verhalten der Edel- und Schmucksteine",
    "Eine separate Werkstatttabelle aus dem bereitgestellten PDF.",
    "PDF mit 3 Seiten; Seitenzahlen sind nicht angegeben.",
    "Benno Bühlmann · Schule für Gestaltung Zürich · Fasser / Goldschmiede GO 17 A",
    "Originalformulierungen bleiben erhalten",
    "Empfindlichkeitsangaben aus der bereitgestellten Tabelle, Seite 42.",
    "Vom Nutzer bereitgestellte Tabelle · Seite 42",
    "In der Vorlage markiert",
    "Nicht markiert",
    "Die Markierungen werden neutral dargestellt.",
  ];
  for (const copy of removedCopy) {
    assert.ok(!html.includes(copy), `unexpected source copy in page: ${copy}`);
    assert.ok(!app.includes(copy), `unexpected source copy in translations: ${copy}`);
  }
  assert.match(html, /id="sensitivity-table-body"/);
  assert.match(html, /id="workshop-sensitivity-table-body"/);
  assert.match(html, /class="sensitivity-table workshop-sensitivity-table"/);
  assert.match(html, /data-copy="workshopTableTitle"/);
});

test("mobile typed rounds keep the specimen sticky and dock the answer above the keyboard", () => {
  assert.match(app, /keyboardInset/);
  assert.match(app, /--keyboard-inset/);
  assert.doesNotMatch(app, /keyboardOpen|keyboard-open/);
  const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");
  assert.match(css, /\.round-active\.round-typed-answer \.answer-form\s*\{[^}]*position:\s*fixed;[^}]*bottom:\s*calc\(var\(--keyboard-inset\)/s);
  assert.doesNotMatch(css, /\.round-active \.next-row\s*\{[^}]*position:\s*sticky/s);
  const specimenSideRules = [
    ...css.matchAll(/\.round-active \.specimen-side\s*\{[^}]*\}/g),
  ].map(([rule]) => rule);
  assert.ok(specimenSideRules.some((rule) => /position:\s*sticky;/.test(rule)
    && /top:\s*env\(safe-area-inset-top\)/.test(rule)));
  assert.match(app, /form\.append\(input, submit\)/);
  assert.doesNotMatch(css, /body\.keyboard-open/);
  const specimenRules = [
    ...css.matchAll(/\.round-active \.(?:specimen-figure|gem-image)\s*\{[^}]*\}/g),
  ].map(([rule]) => rule).join("\n");
  assert.match(specimenRules, /\d+svh/);
  assert.doesNotMatch(specimenRules, /\d+d?vh\b/);
});

test("mobile rounds keep secondary actions compact and accessible", () => {
  assert.match(html, /id="bookmark-button"[^>]*data-aria-copy="difficult"/);
  assert.match(html, /id="source-link"[^>]*data-aria-copy="source"/);
  assert.match(app, /state\.category === "hardness"[\s\S]*?: "";/);
  const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");
  assert.match(css, /\.round-active \.bookmark-button\s*\{[^}]*min-height:\s*44px/s);
  assert.match(css, /\.round-active \.bookmark-button > span\[data-copy="difficult"\],[\s\S]*?#source-link > span\[data-copy="source"\]\s*\{\s*display:\s*none/);
  assert.match(css, /\.round-active \.next-row\s*\{[^}]*grid-template-columns:\s*minmax\(0, 1fr\) 44px;[^}]*grid-template-rows:\s*48px/);
  assert.match(css, /\.round-active \.next-row \.source-link\s*\{[^}]*width:\s*44px;[^}]*justify-content:\s*center/s);
  assert.match(css, /@media \(max-width: 760px\) and \(orientation: landscape\) and \(max-height: 500px\)/);
});

test("the leave-round action reuses the specimen or exercise header without adding a row", () => {
  const specimenStart = html.indexOf('<section class="specimen-side"');
  const leaveButton = html.indexOf('id="leave-round-button"');
  const specimenImage = html.indexOf('<figure class="specimen-figure"', specimenStart);
  const nextRow = html.slice(html.indexOf('<div class="next-row">'), html.indexOf("</div>", html.indexOf('<div class="next-row">')));
  const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");

  assert.ok(specimenStart < leaveButton && leaveButton < specimenImage);
  assert.doesNotMatch(nextRow, /leave-round-button/);
  assert.match(html, /id="leave-round-button"[^>]*data-aria-copy="leaveRound"/);
  assert.match(app, /const leaveButtonTarget = active && state\.mode === "flashcard"[\s\S]*?\.exercise-topline[\s\S]*?\.specimen-label[\s\S]*?prepend\(ui\.leaveRoundButton\)/);
  assert.match(css, /\.round-active\.round-flashcard \.specimen-side\s*\{\s*display:\s*none/);
  assert.match(css, /\.round-active:not\(\.round-flashcard\) \.specimen-label \.round-back-button\s*\{[^}]*position:\s*absolute/s);
  assert.match(css, /\.round-active\.round-flashcard \.exercise-topline \.round-back-button\s*\{[^}]*position:\s*absolute/s);
  assert.match(css, /\.round-active \.round-back-button \[data-copy="leaveRound"\]\s*\{\s*display:\s*none/);
});

test("incorrect answer feedback separates the solution as prominent semantic text", () => {
  assert.match(app, /createElement\("strong", "feedback-answer", answer\)/);
  assert.match(app, /correct \? undefined : displayValue\(expected\)/);
  const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");
  assert.match(css, /\.feedback-answer\s*\{[^}]*font-size:\s*clamp\(/s);
  assert.match(css, /\.feedback-answer\s*\{[^}]*font-weight:\s*800/s);
  assert.match(css, /\.feedback-answer\s*\{[^}]*overflow-wrap:\s*anywhere/s);
});

test("the color sample is hidden only while a learning round is active", () => {
  const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");
  assert.match(css, /\.round-active \.color-reading\s*\{\s*display:\s*none\s*!important;\s*\}/);
});

test("update-icon clicks start a check and only applied service-worker changes reload", () => {
  assert.match(app, /if \(panel === ui\.updateControl\) \{\s*setTopbarPanelOpen\(panel, true\);\s*handleUpdateAction\(\);/);
  assert.match(app, /if \(hasActiveServiceWorker && controller\) \{\s*markUpdateReady\(\);\s*reloadAfterAppliedUpdate\(\);/);
  assert.match(app, /if \(updateReloadScheduled\) return/);
  assert.match(app, /Date\.now\(\) - previousReload < 30_000/);
  assert.match(app, /if \(updateCheckInProgress \|\| updateReady\) return/);
  assert.match(app, /showUpdateFeedback\("currentVersion"\)/);
  assert.match(app, /showUpdateFeedback\("updateError"\)/);
});

test("the collection has a prominent app link, clear rank hierarchy, and no practice-again section", () => {
  const readme = fs.readFileSync(path.join(root, "README.md"), "utf8");
  assert.match(readme, /<a href="https:\/\/wasserfall-matrix\.github\.io\/Lernstein\/">[\s\S]*assets\/icon\.png[\s\S]*Lernstein öffnen/);
  assert.match(html, /data-copy="currentRankLabel"/);
  assert.match(html, /data-copy="rankProgressLabel"/);
  assert.match(html, /data-copy="ownedStonesLabel"/);
  assert.doesNotMatch(html, /difficult-list|difficult-list-wrap|data-copy="difficultList"/);
  assert.doesNotMatch(app, /function renderDifficultList/);
});

test("sensitivity rows omit page references while page-reference search remains available", () => {
  const sensitivityTable = html.match(/<table class="sensitivity-table">([\s\S]*?)<\/table>/)?.[1];
  assert.ok(sensitivityTable);
  assert.doesNotMatch(sensitivityTable, /data-copy="sensitivityPage"/);
  assert.match(app, /row\.pageRef \|\| ""/);
  assert.match(app, /const fixedValues = \[capitalizeName\(row\.stone\[state\.language\]\)\]/);
});

test("gallery thumbnails remain fully visible in compact, touch-sized carousel pagination", () => {
  const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");
  assert.match(css, /\.collection-gallery-image\s*\{[^}]*object-fit:\s*contain;/s);
  assert.match(css, /\.home-carousel-pagination\s*\{[^}]*gap:\s*0;/s);
  assert.match(css, /\.home-carousel-dot\s*\{[^}]*width:\s*44px;[^}]*height:\s*44px;/s);
});

"use strict";

const translations = {
  de: {
    install: "Installieren",
    names: "Namen",
    hardnessTab: "Mohs-Härte",
    propertiesTab: "Eigenschaften",
    pageTitle: "Lerne Stein für Stein.",
    pageDescription: "Erkenne den Edelstein. Entdecke, was ihn ausmacht.",
    streak: "Tage in Folge",
    due: "zur Wiederholung",
    specimen: "Präparat",
    colorReading: "Farbprobe",
    difficult: "Schwieriger Stein",
    type: "Eintippen",
    flashcard: "Karteikarte",
    choice: "Auswahl",
    matching: "Zuordnen",
    review: "Wiederholen",
    propertyLabel: "Eigenschaft zum Üben",
    next: "Nächster Stein",
    source: "Quelle ansehen",
    progressTitle: "Dein Lernstand",
    progressEmpty: "Dein Fortschritt bleibt auf diesem Gerät gespeichert.",
    progressDone: "Heute bearbeitet",
    difficultList: "Noch üben",
    collectionTitle: "Alle Präparate",
    searchLabel: "Steine durchsuchen",
    searchPlaceholder: "Name, Farbe oder Fundort suchen",
    attribution: "Edelstein-Steckbriefe und Bilder:",
    offlineNote: "Lernfortschritt wird nur auf diesem Gerät gespeichert.",
    questionName: "Welcher Stein ist das?",
    questionHardness: "Wie hart ist dieser Stein nach Mohs?",
    questionProperty: "Welche Angabe trifft auf {property} zu?",
    answerLabel: "Deine Antwort",
    answerPlaceholder: "Antwort eintippen …",
    check: "Prüfen",
    reveal: "Antwort aufdecken",
    knewIt: "Wusste ich",
    practiceAgain: "Noch üben",
    correct: "Richtig — gut erkannt.",
    incorrect: "Noch nicht. Die richtige Antwort ist:",
    selectPair: "Wähle erst links, dann die passende Angabe rechts.",
    wrongPair: "Das passt noch nicht. Versuch es erneut.",
    matched: "Zuordnung stimmt.",
    allMatched: "Alle Zuordnungen stimmen. Stark kombiniert!",
    continue: "Weiterlernen",
    roundReady: "Neue Runde",
    roundTitle: "Wähle deinen Modus",
    roundDescription: "10 Aufgaben. Der gewählte Modus bleibt bis zum Ende bestehen.",
    startRound: "Runde starten",
    roundComplete: "Runde beendet",
    newRound: "Neue Runde starten",
    roundResult: "{correct} von 10 richtig",
    roundResultDetail: "Modus: {mode}",
    noQuestions: "Für diese Eigenschaft liegen in der Quelle noch keine Angaben vor.",
    missingSource: "Keine Angabe in der Quelle",
    unavailableFormation: "Die Enzyklopädie nennt keine geologische Entstehung für diesen Eintrag.",
    noDue: "Nichts ist gerade fällig. Wir wiederholen einen Stein aus deinem Lernpfad.",
    noDifficult: "Noch keine schwierigen Steine markiert.",
    offlineChecking: "Offline-Daten werden geprüft …",
    offlineReady: "Offline-Bibliothek bereit",
    offlinePartial: "Offline-Bibliothek unvollständig: {count} Bilder fehlen",
    offlineMissing: "Offline-Bibliothek noch nicht vollständig",
    offlineRetry: "Tippen zum erneuten Laden der Bilder",
    offlineError: "Offline-Speicherung nicht verfügbar",
    onlineOnly: "Online verfügbar",
    online: "Online",
    offline: "Offline",
    loading: "Steine werden geladen …",
    loadError: "Die lokale Steinsammlung konnte nicht geladen werden. Lade die Seite neu, sobald eine Verbindung besteht.",
    storageError: "Der Browser kann Lernfortschritte nicht speichern.",
    savedLocal: "Fortschritt lokal gespeichert",
    sourceCount: "{count} Steckbriefe aus der Enzyklopädie",
    noSearchResults: "Keine passenden Steine gefunden.",
    searchResults: "{shown} von {total} Steinen",
    propertyName: "Name",
    propertyHardness: "Mohs-Härte",
    propertyFormula: "Chemische Formel",
    propertyColor: "Farbe",
    propertyOtherColors: "Weitere Farben",
    propertyStreak: "Strichfarbe",
    propertyLuster: "Glanz",
    propertyCleavage: "Spaltbarkeit",
    propertyDensity: "Dichte",
    propertyFracture: "Bruch",
    propertyTransparency: "Transparenz",
    propertyRefraction: "Lichtbrechung",
    propertyCrystalSystem: "Kristallsystem",
    propertyLocations: "Fundorte",
    propertyFormation: "Geologische Entstehung",
    incompleteHardness: "Die Quelle nennt 0.0 als Obergrenze; angezeigt wird nur der angegebene Wert.",
    answerFor: "Antwort für {name}",
    displayPair: "Bild",
    comparePair: "Angabe",
    streakLabel: "Serie",
    noSourceData: "Keine Übungsdaten für diesen Bereich.",
    difficultMarked: "Als schwierig markiert.",
    difficultUnmarked: "Markierung entfernt.",
    ariaLearningAreas: "Lernbereiche",
    ariaPracticeModes: "Übungsart",
    ariaDailyProgress: "Lernfortschritt heute",
    gemAlt: "Edelstein-Präparat",
    otherLanguage: "Name in der anderen Sprache",
    metaDescription: "Lerne Edelstein-Namen und ihre Eigenschaften mit Lernstein — zweisprachig, kostenlos und offline.",
    knownColors: "Bekannte Farben",
    matchingImage: "Name + Bild",
    matchingLanguage: "Deutsch + Englisch",
    propertyFracture: "Bruch",
    propertyOtherColors: "Weitere Farben",
  },
  en: {
    install: "Install",
    names: "Names",
    hardnessTab: "Mohs hardness",
    propertiesTab: "Properties",
    pageTitle: "Learn one stone at a time.",
    pageDescription: "Recognize the gemstone. Discover what makes it distinct.",
    streak: "day streak",
    due: "ready to review",
    specimen: "Specimen",
    colorReading: "Color sample",
    difficult: "Difficult stone",
    type: "Type answer",
    flashcard: "Flashcard",
    choice: "Choose",
    matching: "Match",
    review: "Review",
    propertyLabel: "Property to practice",
    next: "Next stone",
    source: "View source",
    progressTitle: "Your learning",
    progressEmpty: "Your progress stays on this device.",
    progressDone: "Practiced today",
    difficultList: "Practice again",
    collectionTitle: "All specimens",
    searchLabel: "Search gemstones",
    searchPlaceholder: "Search name, color, or location",
    attribution: "Gemstone profiles and images:",
    offlineNote: "Learning progress is stored only on this device.",
    questionName: "Which stone is this?",
    questionHardness: "How hard is this stone on the Mohs scale?",
    questionProperty: "What is the {property}?",
    answerLabel: "Your answer",
    answerPlaceholder: "Type your answer …",
    check: "Check",
    reveal: "Reveal answer",
    knewIt: "I knew it",
    practiceAgain: "Practice again",
    correct: "Correct — well recognized.",
    incorrect: "Not quite. The source answer is:",
    selectPair: "Choose on the left, then match it on the right.",
    wrongPair: "That is not a match yet. Try again.",
    matched: "Match found.",
    allMatched: "All pairs matched. Nicely done!",
    continue: "Keep learning",
    roundReady: "New round",
    roundTitle: "Choose your mode",
    roundDescription: "10 tasks. Your selected mode stays fixed until the end.",
    startRound: "Start round",
    roundComplete: "Round complete",
    newRound: "Start new round",
    roundResult: "{correct} of 10 correct",
    roundResultDetail: "Mode: {mode}",
    noQuestions: "The source has no facts for this property yet.",
    missingSource: "Not specified in the source",
    unavailableFormation: "The encyclopedia does not specify a geological formation for this entry.",
    noDue: "Nothing is due right now. Here is a stone from your learning path.",
    noDifficult: "No difficult stones marked yet.",
    offlineChecking: "Checking offline library …",
    offlineReady: "Offline library ready",
    offlinePartial: "Offline library incomplete: {count} images missing",
    offlineMissing: "Offline library is incomplete",
    offlineRetry: "Tap to retry downloading images",
    offlineError: "Offline storage is unavailable",
    onlineOnly: "Available online",
    online: "Online",
    offline: "Offline",
    loading: "Loading gemstones …",
    loadError: "The local gemstone collection could not be loaded. Reload when a connection is available.",
    storageError: "This browser cannot save learning progress.",
    savedLocal: "Progress saved locally",
    sourceCount: "{count} encyclopedia profiles",
    noSearchResults: "No matching gemstones found.",
    searchResults: "{shown} of {total} stones",
    propertyName: "Name",
    propertyHardness: "Mohs hardness",
    propertyFormula: "Chemical formula",
    propertyColor: "Color",
    propertyOtherColors: "Other colors",
    propertyStreak: "Streak",
    propertyLuster: "Luster",
    propertyCleavage: "Cleavage",
    propertyDensity: "Density",
    propertyFracture: "Fracture",
    propertyTransparency: "Transparency",
    propertyRefraction: "Refractive index",
    propertyCrystalSystem: "Crystal system",
    propertyLocations: "Locations",
    propertyFormation: "Geological formation",
    incompleteHardness: "The source lists 0.0 as the upper bound; only the available value is shown.",
    answerFor: "Answer for {name}",
    displayPair: "Image",
    comparePair: "Fact",
    streakLabel: "Streak",
    noSourceData: "No practice facts are available in this area.",
    difficultMarked: "Marked as difficult.",
    difficultUnmarked: "Mark removed.",
    ariaLearningAreas: "Learning areas",
    ariaPracticeModes: "Practice mode",
    ariaDailyProgress: "Learning progress today",
    gemAlt: "Gemstone specimen",
    otherLanguage: "Name in the other language",
    metaDescription: "Learn gemstone names and properties with Lernstein — bilingual and offline.",
    knownColors: "Known colors",
    matchingImage: "Name + image",
    matchingLanguage: "German + English",
  },
};

const propertyOptions = [
  ["chemical_formula", "propertyFormula"],
  ["color", "propertyColor"],
  ["other_colors", "propertyOtherColors"],
  ["streak", "propertyStreak"],
  ["luster", "propertyLuster"],
  ["cleavage", "propertyCleavage"],
  ["density", "propertyDensity"],
  ["fracture", "propertyFracture"],
  ["transparency", "propertyTransparency"],
  ["refractive_index", "propertyRefraction"],
  ["crystal_system", "propertyCrystalSystem"],
  ["locations", "propertyLocations"],
  ["formation", "propertyFormation"],
];

const learningOptions = [
  ["names", "names"],
  ["hardness", "propertyHardness"],
  ...propertyOptions,
];

const colorNames = {
  de: {
    weiß: "#f7f5eb", weiss: "#f7f5eb", farblos: "#d8e5e2", blau: "#5288c4", braun: "#80604a",
    grau: "#8c9997", gelb: "#e5bd45", schwarz: "#293436", orange: "#dc8040", rosa: "#d98ca4",
    rot: "#c45758", grün: "#4b946d", violett: "#8064a9", pink: "#d883aa",
  },
  en: {
    white: "#f7f5eb", colourless: "#d8e5e2", colorless: "#d8e5e2", blue: "#5288c4", brown: "#80604a",
    grey: "#8c9997", gray: "#8c9997", yellow: "#e5bd45", black: "#293436", orange: "#dc8040",
    pink: "#d98ca4", red: "#c45758", green: "#4b946d", violet: "#8064a9", purple: "#8064a9",
  },
};

const STORAGE_KEY = "lernstein-state-v1";
const translationsFor = (key) => translations[state.language][key] || key;
const ui = {
  libraryCount: document.querySelector("#library-count"),
  offlineButton: document.querySelector("#offline-status"),
  offlineLabel: document.querySelector("#offline-label"),
  installButton: document.querySelector("#install-button"),
  languageButton: document.querySelector("#language-button"),
  themeButton: document.querySelector("#theme-button"),
  learningTabs: document.querySelector("#learning-tabs"),
  tabs: [],
  pageTitle: document.querySelector("#page-title"),
  pageDescription: document.querySelector("#page-description"),
  streak: document.querySelector("#streak-value"),
  due: document.querySelector("#due-value"),
  index: document.querySelector("#specimen-index"),
  shortId: document.querySelector("#gem-short-id"),
  figure: document.querySelector("#specimen-figure"),
  specimenName: document.querySelector("#specimen-name"),
  specimenFamily: document.querySelector("#specimen-family"),
  colorReading: document.querySelector(".color-reading"),
  graphicLabel: document.querySelector("#graphic-label"),
  colorSwatches: document.querySelector("#color-swatches"),
  propertyScale: document.querySelector("#property-scale"),
  colorText: document.querySelector("#color-reading-text"),
  sourceNote: document.querySelector("#source-note"),
  roundStart: document.querySelector("#round-start"),
  roundResult: document.querySelector("#round-result"),
  roundResultTitle: document.querySelector("#round-result-title"),
  roundResultDetail: document.querySelector("#round-result-detail"),
  startRoundButton: document.querySelector("#start-round-button"),
  newRoundButton: document.querySelector("#new-round-button"),
  question: document.querySelector("#question-title"),
  hint: document.querySelector("#question-hint"),
  modes: [...document.querySelectorAll(".mode-button")],
  propertyWrap: document.querySelector("#property-picker-wrap"),
  propertyPicker: document.querySelector("#property-picker"),
  matchingVariants: document.querySelector("#matching-variants"),
  answerArea: document.querySelector("#answer-area"),
  feedback: document.querySelector("#feedback"),
  next: document.querySelector("#next-button"),
  source: document.querySelector("#source-link"),
  sequence: document.querySelector("#exercise-sequence"),
  bookmark: document.querySelector("#bookmark-button"),
  progressSummary: document.querySelector("#progress-summary"),
  progressTrack: document.querySelector(".progress-track"),
  progressFill: document.querySelector("#progress-track-fill"),
  progressCount: document.querySelector("#progress-count"),
  difficult: document.querySelector("#difficult-list"),
  collectionCount: document.querySelector("#collection-count"),
  collectionSearch: document.querySelector("#collection-search"),
  collectionStatus: document.querySelector("#collection-status"),
  collectionList: document.querySelector("#collection-list"),
};

function freshState() {
  return {
    language: "de",
    theme: "light",
    category: "names",
    mode: "type",
    property: "hardness",
    matchingVariant: "image",
    progress: {},
    markedStones: [],
    daily: {},
  };
}

let storageAvailable = true;
let state = freshState();
try {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
  if (saved && typeof saved === "object") {
    state = { ...freshState(), ...saved };
    if (!["de", "en"].includes(state.language)) state.language = "de";
    if (!["light", "dark"].includes(state.theme)) state.theme = "light";
    if (!["names", "hardness", "properties"].includes(state.category)) state.category = "names";
    if (!["type", "flashcard", "choice", "matching", "review"].includes(state.mode)) state.mode = "type";
    if (!["image", "language"].includes(state.matchingVariant)) state.matchingVariant = "image";
    if (!propertyOptions.some(([key]) => key === state.property)) state.property = "hardness";
    if (!state.progress || typeof state.progress !== "object") state.progress = {};
    if (!Array.isArray(state.markedStones)) state.markedStones = [];
    if (!state.daily || typeof state.daily !== "object") state.daily = {};
  }
} catch {
  storageAvailable = false;
}

let gemstones = [];
let currentGem = null;
let hasAnswered = false;
let answerRevealed = false;
let reviewFallback = false;
let sessionNumber = 0;
let roundActive = false;
let roundAnswered = 0;
let roundCorrect = 0;
let roundMatchingCounted = false;
const ROUND_LENGTH = 10;
let matchData = null;
let matchSelectedId = null;
let deferredInstallPrompt = null;
let offlineStatusKind = "checking";
let offlineMissingCount = 0;
let offlineWorker = null;

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    storageAvailable = true;
  } catch {
    storageAvailable = false;
  }
  if (!storageAvailable) showFeedback(translationsFor("storageError"), "note");
  renderProgress();
}

function todayKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function translate(key, values = {}) {
  let text = translationsFor(key);
  for (const [name, value] of Object.entries(values)) {
    text = text.replaceAll(`{${name}}`, String(value));
  }
  return text;
}

function applyLanguage() {
  document.documentElement.lang = state.language;
  document.title = state.language === "de" ? "Lernstein — Edelsteine lernen" : "Lernstein — Learn gemstones";
  document.querySelector('meta[name="description"]').content = translationsFor("metaDescription");
  document.querySelectorAll("[data-copy]").forEach((element) => {
    element.textContent = translationsFor(element.dataset.copy);
  });
  document.querySelectorAll("[data-placeholder]").forEach((element) => {
    element.placeholder = translationsFor(element.dataset.placeholder);
  });
  ui.languageButton.textContent = state.language === "de" ? "EN" : "DE";
  ui.languageButton.setAttribute("aria-label", state.language === "de" ? "Switch to English" : "Zu Deutsch wechseln");
  ui.installButton.setAttribute("aria-label", translationsFor("install"));
  ui.themeButton.setAttribute(
    "aria-label",
    state.theme === "dark"
      ? (state.language === "de" ? "Hellmodus aktivieren" : "Switch to light mode")
      : (state.language === "de" ? "Dunkelmodus aktivieren" : "Switch to dark mode"),
  );
  ui.collectionSearch.setAttribute("aria-label", translationsFor("searchLabel"));
  document.querySelector(".learning-tabs").setAttribute("aria-label", translationsFor("ariaLearningAreas"));
  document.querySelector(".mode-picker").setAttribute("aria-label", translationsFor("ariaPracticeModes"));
  ui.progressTrack.setAttribute("aria-label", translationsFor("ariaDailyProgress"));
  document.querySelector("#gem-fallback").setAttribute("aria-label", translationsFor("gemAlt"));
  ui.colorSwatches.setAttribute("aria-label", translationsFor("knownColors"));
  setOfflineStatus(offlineStatusKind);
}

function setTheme() {
  document.documentElement.dataset.theme = state.theme;
  const themeColor = document.querySelector('meta[name="theme-color"]');
  themeColor.content = state.theme === "dark" ? "#152426" : "#edf3f2";
  applyLanguage();
}

function normalizeAnswer(value) {
  return String(value || "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim()
    .replace(/\s+/g, " ");
}

function capitalizeName(value) {
  const text = String(value || "").trim();
  return text ? text.charAt(0).toLocaleUpperCase(state.language) + text.slice(1) : text;
}

function getPropertyLabel(property = state.property) {
  const option = propertyOptions.find(([key]) => key === property);
  if (property === "hardness") return translationsFor("propertyHardness");
  return option ? translationsFor(option[1]) : property;
}

function usableHardness(value) {
  if (typeof value !== "string") return value;
  const incompleteRange = value.match(/^(\d+(?:[.,]\d+)?)\s+(?:to|bis zu)\s+0(?:[.,]0)?$/i);
  return incompleteRange ? incompleteRange[1] : value;
}

function getExpectedValue(gem, category = state.category, property = state.property) {
  if (!gem) return null;
  if (category === "names") return capitalizeName(gem.name[state.language]) || null;
  if (category === "hardness") return usableHardness(gem.properties.hardness?.[state.language]) || null;
  if (property === "locations") {
    const locations = gem.locations?.[state.language];
    return Array.isArray(locations) && locations.length ? locations : null;
  }
  return gem.properties[property]?.[state.language] || null;
}

function displayValue(value) {
  if (value === null || value === undefined || value === "") return translationsFor("missingSource");
  if (Array.isArray(value)) return value.join(", ");
  return String(value);
}

function expectedForCurrent(gem = currentGem) {
  return getExpectedValue(gem);
}

function activeProgressKey(gem = currentGem) {
  const field = state.category === "properties" ? state.property : state.category;
  return `${gem.id}:${field}`;
}

function candidatesFor(category = state.category, property = state.property) {
  return gemstones.filter((gem) => getExpectedValue(gem, category, property) !== null);
}

function shuffled(values) {
  const result = [...values];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const other = Math.floor(Math.random() * (index + 1));
    [result[index], result[other]] = [result[other], result[index]];
  }
  return result;
}

function dueForGem(gem, category = state.category, property = state.property) {
  const field = category === "properties" ? property : category;
  const entry = state.progress[`${gem.id}:${field}`];
  return entry && Number(entry.due) <= Date.now();
}

function chooseGem() {
  const candidates = candidatesFor();
  reviewFallback = false;
  if (!candidates.length) {
    currentGem = gemstones[Math.floor(Math.random() * gemstones.length)] || null;
    return;
  }
  let pool = candidates;
  if (state.mode === "review") {
    const due = candidates.filter((gem) => dueForGem(gem));
    if (due.length) pool = due;
    else reviewFallback = true;
  }
  if (pool.length > 1 && currentGem) {
    const withoutPrevious = pool.filter((gem) => gem.id !== currentGem.id);
    if (withoutPrevious.length) pool = withoutPrevious;
  }
  currentGem = pool[Math.floor(Math.random() * pool.length)];
}

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function setGemImage(gem) {
  const oldImage = ui.figure.querySelector(".gem-image");
  if (oldImage) oldImage.remove();
  ui.figure.classList.remove("has-image");
  if (!gem?.image) return;
  const image = createElement("img", "gem-image");
  image.alt = translationsFor("gemAlt");
  image.decoding = "async";
  image.src = new URL(`./${gem.image}`, document.baseURI).href;
  image.addEventListener("load", () => ui.figure.classList.add("has-image"), { once: true });
  image.addEventListener("error", () => {
    image.remove();
    ui.figure.classList.remove("has-image");
  }, { once: true });
  ui.figure.insertBefore(image, document.querySelector("#gem-fallback"));
}

function splitColors(value) {
  if (!value) return [];
  return String(value).split(/[,;،]/).map((color) => color.trim()).filter(Boolean);
}

function renderColorReadout(gem) {
  const numericField = state.category === "hardness"
    ? "hardness"
    : state.category === "properties" && ["density", "refractive_index"].includes(state.property)
      ? state.property
      : null;
  if (numericField) {
    const rawValue = gem.properties[numericField]?.[state.language];
    const value = numericField === "hardness" ? usableHardness(rawValue) : rawValue;
    const incompleteRange = numericField === "hardness" && value !== rawValue;
    const numbers = String(value || "").match(/-?\d+(?:[.,]\d+)?/g)?.map((part) => Number(part.replace(",", "."))) || [];
    const bounds = numericField === "hardness" ? [1, 10] : numericField === "density" ? [1, 8] : [1, 3];
    const low = numbers[0] ?? bounds[0];
    const high = incompleteRange ? low : numbers[1] ?? low;
    const left = Math.max(0, Math.min(100, ((low - bounds[0]) / (bounds[1] - bounds[0])) * 100));
    const right = Math.max(left + 2.5, Math.min(100, ((high - bounds[0]) / (bounds[1] - bounds[0])) * 100));
    ui.graphicLabel.textContent = getPropertyLabel(numericField);
    ui.colorSwatches.hidden = true;
    ui.propertyScale.hidden = false;
    ui.propertyScale.replaceChildren();
    const minimum = createElement("span", "", String(bounds[0]));
    const track = createElement("div", "property-scale-track");
    const range = createElement("span", "property-scale-range");
    range.style.left = `${left}%`;
    range.style.width = `${Math.max(2.5, right - left)}%`;
    track.append(range);
    const maximum = createElement("span", "", String(bounds[1]));
    ui.propertyScale.setAttribute("role", "meter");
    ui.propertyScale.setAttribute("aria-valuemin", String(bounds[0]));
    ui.propertyScale.setAttribute("aria-valuemax", String(bounds[1]));
    ui.propertyScale.setAttribute("aria-valuenow", String((low + high) / 2));
    ui.propertyScale.setAttribute("aria-valuetext", displayValue(value));
    ui.propertyScale.setAttribute("aria-label", `${getPropertyLabel(numericField)}: ${displayValue(value)}`);
    ui.propertyScale.append(minimum, track, maximum);
    ui.colorText.textContent = displayValue(value);
    ui.sourceNote.hidden = !incompleteRange;
    ui.sourceNote.textContent = incompleteRange ? translationsFor("incompleteHardness") : "";
    ui.colorReading.hidden = false;
    return;
  }

  const colors = [
    ...splitColors(gem.properties.color?.[state.language]),
    ...splitColors(gem.properties.other_colors?.[state.language]),
  ].slice(0, 7);
  ui.graphicLabel.textContent = translationsFor("colorReading");
  ui.colorSwatches.hidden = false;
  ui.propertyScale.hidden = true;
  ui.colorSwatches.replaceChildren();
  for (const color of colors) {
    const swatch = createElement("span", "color-swatch");
    const colorMap = colorNames[state.language];
    swatch.style.backgroundColor = colorMap[color.toLowerCase()] || "#8b9b97";
    swatch.title = color;
    swatch.setAttribute("aria-label", color);
    ui.colorSwatches.append(swatch);
  }
  ui.colorText.textContent = colors.slice(0, 3).join(", ");
  ui.sourceNote.hidden = true;
  ui.sourceNote.textContent = "";
  ui.colorReading.hidden = false;
}

function buildPropertyPicker() {
  ui.propertyPicker.replaceChildren();
  for (const [key, labelKey] of propertyOptions) {
    const option = document.createElement("option");
    option.value = key;
    option.textContent = translationsFor(labelKey);
    ui.propertyPicker.append(option);
  }
  ui.propertyPicker.value = state.property;
}

function buildLearningTabs() {
  ui.learningTabs.replaceChildren();
  ui.tabs = [];
  for (const [category, labelKey] of learningOptions) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "learning-tab";
    button.dataset.category = category;
    const glyph = document.createElement("span");
    glyph.className = "tab-glyph";
    glyph.setAttribute("aria-hidden", "true");
    glyph.textContent = category === "names" ? "Aa"
      : category === "hardness" ? "7"
      : category === "chemical_formula" ? "⚗"
      : category === "locations" ? "⌖"
      : category === "formation" ? "◒"
      : "•";
    const label = document.createElement("span");
    label.textContent = translationsFor(labelKey);
    button.append(glyph, label);
    button.addEventListener("click", () => switchCategory(category));
    ui.learningTabs.append(button);
    ui.tabs.push(button);
  }
  renderHeadings();
}

function renderHeadings() {
  ui.tabs.forEach((tab) => {
    const tabCategory = tab.dataset.category;
    const active = tabCategory === "names"
      ? state.category === "names"
      : tabCategory === "hardness"
        ? state.category === "hardness"
        : state.category === "properties" && tabCategory === state.property;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-current", active ? "page" : "false");
  });
  ui.modes.forEach((mode) => {
    const active = mode.dataset.mode === state.mode;
    mode.classList.toggle("is-active", active);
    mode.setAttribute("aria-pressed", String(active));
  });
  ui.matchingVariants.hidden = state.mode !== "matching" || roundActive;
  ui.matchingVariants.querySelectorAll(".matching-variant").forEach((button) => {
    const active = button.dataset.matchingVariant === state.matchingVariant;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  ui.propertyWrap.hidden = state.category !== "properties";
  ui.propertyPicker.value = state.property;
  if (state.category === "names") {
    ui.pageTitle.textContent = translationsFor("names");
    ui.pageDescription.textContent = translationsFor("pageDescription");
    ui.question.textContent = translationsFor("questionName");
  } else if (state.category === "hardness") {
    ui.pageTitle.textContent = translationsFor("hardnessTab");
    ui.pageDescription.textContent = translationsFor("questionHardness");
    ui.question.textContent = translationsFor("questionHardness");
  } else {
    ui.pageTitle.textContent = translationsFor("propertiesTab");
    ui.pageDescription.textContent = getPropertyLabel();
    ui.question.textContent = translate("questionProperty", { property: getPropertyLabel().toLowerCase() });
  }
  ui.hint.textContent = state.category === "names"
    ? (state.language === "de" ? "Betrachte Form und Farbe des Präparats." : "Study the specimen's shape and color.")
    : state.category === "hardness"
      ? (state.language === "de" ? "Gib den Mohs-Wert so an, wie er in der Quelle steht." : "Enter the Mohs value as it appears in the source.")
      : (state.language === "de" ? "Jede Antwort führt zurück zum belegten Steckbrief." : "Every answer is tied back to its sourced profile.");
  if (state.mode === "review" && reviewFallback) ui.hint.textContent = translationsFor("noDue");
}

function renderSpecimen() {
  if (!currentGem) return;
  const sourceIndex = Number.parseInt(currentGem.id.slice(-3), 10);
  ui.index.textContent = `${String(sourceIndex).padStart(3, "0")} / ${String(gemstones.length).padStart(3, "0")}`;
  ui.shortId.textContent = String(sourceIndex).padStart(3, "0");
  setGemImage(currentGem);
  ui.specimenName.textContent = capitalizeName(currentGem.name[state.language]) || "";
  ui.specimenName.hidden = state.category === "names";
  ui.specimenFamily.textContent = currentGem.family[state.language] || "";
  ui.specimenFamily.hidden = state.category === "names";
  renderColorReadout(currentGem);
  ui.source.href = currentGem.source[state.language];
  ui.source.hidden = false;
  ui.bookmark.setAttribute("aria-pressed", String(state.markedStones.includes(currentGem.id)));
  ui.bookmark.firstElementChild.textContent = state.markedStones.includes(currentGem.id) ? "★" : "☆";
  ui.sequence.textContent = `${Math.max(1, sessionNumber)} / 10`;
}

function showFeedback(message, kind = "note") {
  ui.feedback.hidden = false;
  ui.feedback.className = `feedback is-${kind === "correct" ? "correct" : kind === "incorrect" ? "incorrect" : "note"}`;
  ui.feedback.textContent = message;
}

function hideFeedback() {
  ui.feedback.hidden = true;
  ui.feedback.textContent = "";
  ui.feedback.className = "feedback";
}

function numericAnswerMatches(user, expected) {
  const numberPattern = /-?\d+(?:[.,]\d+)?/g;
  const entered = String(user).match(numberPattern)?.map((value) => Number(value.replace(",", ".")));
  const sourced = String(expected).match(numberPattern)?.map((value) => Number(value.replace(",", ".")));
  if (!entered?.length || !sourced?.length || entered.length !== sourced.length) return false;
  return entered.every((value, index) => Math.abs(value - sourced[index]) < 0.0001);
}

function answersMatch(user, expected) {
  if (state.category === "names" && currentGem) {
    return [currentGem.name.de, currentGem.name.en].some((name) => normalizeAnswer(user) === normalizeAnswer(name));
  }
  if (Array.isArray(expected)) {
    const entered = normalizeAnswer(user).split(" ").filter(Boolean);
    const expectedNames = expected.map(normalizeAnswer);
    return entered.length > 0 && entered.every((part) => expectedNames.some((name) => name.includes(part)));
  }
  if (state.category === "hardness" || (state.category === "properties" && ["hardness", "density", "refractive_index"].includes(state.property))) {
    if (numericAnswerMatches(user, expected)) return true;
  }
  return normalizeAnswer(user) === normalizeAnswer(expected);
}

function markDailyPractice() {
  const day = todayKey();
  if (!state.daily[day]) state.daily[day] = { completed: 0 };
  state.daily[day].completed += 1;
}

function recordResult(gem, correct) {
  const field = state.category === "properties" ? state.property : state.category;
  const key = `${gem.id}:${field}`;
  const entry = state.progress[key] || { repetitions: 0, lapses: 0, due: 0 };
  if (correct) {
    const intervals = [1, 3, 7, 14, 30];
    entry.repetitions += 1;
    const days = intervals[Math.min(entry.repetitions - 1, intervals.length - 1)];
    entry.due = Date.now() + days * 24 * 60 * 60 * 1000;
    entry.lastResult = "correct";
  } else {
    entry.lapses += 1;
    entry.repetitions = 0;
    entry.due = Date.now() + 10 * 60 * 1000;
    entry.lastResult = "incorrect";
  }
  entry.lastSeen = Date.now();
  state.progress[key] = entry;
  markDailyPractice();
  sessionNumber += 1;
  persist();
}

function countRoundResult(correct) {
  if (!roundActive) return;
  roundAnswered += 1;
  if (correct) roundCorrect += 1;
  ui.sequence.textContent = `${Math.min(roundAnswered + 1, ROUND_LENGTH)} / ${ROUND_LENGTH}`;
}

function completeAnswer(userAnswer) {
  if (hasAnswered || !currentGem) return;
  const expected = expectedForCurrent();
  const correct = answersMatch(userAnswer, expected);
  hasAnswered = true;
  countRoundResult(correct);
  recordResult(currentGem, correct);
  showFeedback(
    correct ? translationsFor("correct") : `${translationsFor("incorrect")} ${displayValue(expected)}`,
    correct ? "correct" : "incorrect",
  );
  ui.next.hidden = false;
  disableCurrentControls();
  renderProgress();
}

function disableCurrentControls() {
  ui.answerArea.querySelectorAll("input, button").forEach((control) => {
    if (control !== ui.next) control.disabled = true;
  });
}

function renderTypedAnswer() {
  const form = createElement("form", "answer-form");
  const input = createElement("input", "answer-input");
  input.id = "answer-input";
  input.name = "answer";
  input.type = "text";
  input.autocomplete = "off";
  input.autocapitalize = "none";
  input.required = true;
  input.placeholder = translationsFor("answerPlaceholder");
  input.setAttribute("aria-label", translate("answerFor", { name: currentGem.name[state.language] }));
  input.disabled = hasAnswered;
  const submit = createElement("button", "primary-button", translationsFor("check"));
  submit.type = "submit";
  submit.disabled = hasAnswered;
  form.append(input, submit);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    completeAnswer(input.value);
  });
  ui.answerArea.append(form);
}

function optionValues() {
  const expected = expectedForCurrent();
  const eligible = candidatesFor().filter((gem) => gem.id !== currentGem.id);
  const wrong = shuffled(eligible)
    .map((gem) => getExpectedValue(gem))
    .filter((value) => value !== null && normalizeAnswer(displayValue(value)) !== normalizeAnswer(displayValue(expected)))
    .filter((value, index, values) => values.findIndex((other) => normalizeAnswer(displayValue(other)) === normalizeAnswer(displayValue(value))) === index)
    .slice(0, 3);
  return shuffled([expected, ...wrong]);
}

function renderChoices() {
  const list = createElement("div", "choice-list");
  const letters = ["A", "B", "C", "D"];
  optionValues().forEach((value, index) => {
    const button = createElement("button", "choice-option");
    button.type = "button";
    button.disabled = hasAnswered;
    const letter = createElement("span", "option-letter", letters[index]);
    letter.setAttribute("aria-hidden", "true");
    const label = createElement("span", "", displayValue(value));
    button.append(letter, label);
    button.addEventListener("click", () => completeAnswer(displayValue(value)));
    list.append(button);
  });
  ui.answerArea.append(list);
}

function renderFlashcard() {
  const wrapper = createElement("div", "flashcard-wrap");
  const card = createElement("button", "flashcard");
  card.type = "button";
  card.setAttribute("aria-expanded", String(answerRevealed));
  const label = createElement("span", "", answerRevealed ? translationsFor("knewIt") : translationsFor("reveal"));
  if (answerRevealed) {
    const value = createElement("strong", "flashcard-value", displayValue(expectedForCurrent()));
    card.append(value);
  } else {
    card.append(label);
  }
  card.disabled = hasAnswered;
  card.addEventListener("click", () => {
    answerRevealed = true;
    renderAnswerArea();
  });
  wrapper.append(card);
  if (answerRevealed) {
    const actions = createElement("div", "flashcard-actions");
    const again = createElement("button", "soft-button is-retry", translationsFor("practiceAgain"));
    again.type = "button";
    again.addEventListener("click", () => rateFlashcard(false));
    const knew = createElement("button", "soft-button is-success", translationsFor("knewIt"));
    knew.type = "button";
    knew.addEventListener("click", () => rateFlashcard(true));
    actions.append(again, knew);
    wrapper.append(actions);
    if (hasAnswered) actions.querySelectorAll("button").forEach((button) => { button.disabled = true; });
  }
  ui.answerArea.append(wrapper);
}

function rateFlashcard(correct) {
  if (hasAnswered) return;
  hasAnswered = true;
  countRoundResult(correct);
  recordResult(currentGem, correct);
  const message = correct
    ? translationsFor("correct")
    : `${translationsFor("incorrect")} ${displayValue(expectedForCurrent())}`;
  showFeedback(message, correct ? "correct" : "incorrect");
  ui.next.hidden = false;
  renderAnswerArea();
  renderProgress();
}

function renderMatching() {
  if (!matchData) createMatchData();
  if (!matchData) {
    ui.answerArea.append(createElement("p", "empty-state", translationsFor("noSourceData")));
    return;
  }
  const board = createElement("div", "matching-board");
  const left = createElement("div", "matching-column");
  const right = createElement("div", "matching-column");
  left.append(createElement("span", "matching-heading", translationsFor("propertyName")));
  right.append(createElement("span", "matching-heading",
    state.matchingVariant === "language" ? translationsFor("otherLanguage") : translationsFor("displayPair")));
  const rightOrder = shuffled(matchData.pairs);
  for (const pair of matchData.pairs) {
    const button = createElement("button", "match-option", capitalizeName(pair.gem.name[state.language]));
    button.type = "button";
    button.dataset.side = "left";
    button.dataset.gemId = pair.gem.id;
    if (matchData.matched.has(pair.gem.id)) {
      button.classList.add("is-matched");
      button.disabled = true;
    } else if (matchSelectedId === pair.gem.id) {
      button.classList.add("is-selected");
    }
    button.addEventListener("click", () => selectMatch("left", pair.gem.id));
    left.append(button);
  }
  for (const pair of rightOrder) {
    const button = createElement("button", "match-option");
    button.type = "button";
    button.dataset.side = "right";
    button.dataset.gemId = pair.gem.id;
    if (matchData.matched.has(pair.gem.id)) {
      button.classList.add("is-matched");
      button.disabled = true;
    }
    if (state.matchingVariant === "language") {
      button.textContent = capitalizeName(displayValue(pair.value));
    } else {
      const image = createElement("img", "match-image");
      image.src = pair.gem.image;
      image.alt = "";
      image.loading = "lazy";
      button.append(image);
    }
    button.addEventListener("click", () => selectMatch("right", pair.gem.id));
    right.append(button);
  }
  board.append(left, right);
  ui.answerArea.append(board);
  if (matchData.matched.size === matchData.pairs.length) {
    hasAnswered = true;
    countRoundResult(true);
    recordResult(currentGem, true);
    showFeedback(translationsFor("allMatched"), "correct");
    ui.next.hidden = false;
  }
}

function createMatchData() {
  const eligible = candidatesFor();
  if (eligible.length < 4) {
    matchData = null;
    return;
  }
  const pool = shuffled(eligible).slice(0, 4);
  matchData = {
    pairs: pool.map((gem) => ({
      gem,
      value: state.matchingVariant === "language"
        ? gem.name[state.language === "de" ? "en" : "de"]
        : getExpectedValue(gem),
    })),
    matched: new Set(),
  };
  matchSelectedId = null;
}

function selectMatch(side, gemId) {
  if (hasAnswered || !matchData) return;
  if (side === "left") {
    matchSelectedId = gemId;
    hideFeedback();
    renderAnswerArea();
    return;
  }
  if (!matchSelectedId) {
    showFeedback(translationsFor("selectPair"), "note");
    return;
  }
  if (matchSelectedId === gemId) {
    matchData.matched.add(gemId);
    matchSelectedId = null;
    hideFeedback();
    renderAnswerArea();
    renderProgress();
    return;
  }
  matchSelectedId = null;
  showFeedback(translationsFor("wrongPair"), "incorrect");
  renderAnswerArea();
}

function renderAnswerArea() {
  ui.answerArea.replaceChildren();
  if (!currentGem) {
    ui.answerArea.append(createElement("p", "empty-state", translationsFor("noSourceData")));
    return;
  }
  const expected = expectedForCurrent();
  if (expected === null) {
    const message = state.category === "properties" && state.property === "formation"
      ? translationsFor("unavailableFormation")
      : translationsFor("noQuestions");
    ui.answerArea.append(createElement("p", "empty-state", message));
    return;
  }
  if (state.mode === "matching") {
    renderMatching();
  } else if (state.mode === "flashcard" || state.mode === "review") {
    renderFlashcard();
  } else if (state.mode === "choice") {
    renderChoices();
  } else {
    renderTypedAnswer();
  }
}

function renderQuestion() {
  if (!currentGem) {
    ui.answerArea.replaceChildren(createElement("p", "empty-state", translationsFor("loading")));
    return;
  }
  hasAnswered = false;
  answerRevealed = false;
  matchData = null;
  matchSelectedId = null;
  hideFeedback();
  ui.next.hidden = true;
  renderHeadings();
  renderSpecimen();
  renderAnswerArea();
}

function nextQuestion() {
  if (!roundActive) return;
  if (roundAnswered >= ROUND_LENGTH) {
    finishRound();
    return;
  }
  sessionNumber += 1;
  chooseGem();
  renderQuestion();
}

function getModeLabel() {
  const labelKeys = {
    type: "type",
    flashcard: "flashcard",
    choice: "choice",
    matching: "matching",
    review: "review",
  };
  return translationsFor(labelKeys[state.mode] || "type");
}

function setRoundControlsVisible(active) {
  document.body.classList.toggle("round-active", active);
  ui.learningTabs.hidden = active;
  document.querySelector(".study-heading").hidden = active;
  document.querySelector(".progress-section").hidden = active;
  document.querySelector(".collection-section").hidden = active;
  document.querySelector(".topbar").hidden = active;
  ui.roundStart.hidden = active;
  ui.roundResult.hidden = true;
  ui.modes.forEach((button) => {
    button.disabled = active;
  });
  ui.next.hidden = true;
  ui.source.hidden = !active;
  ui.bookmark.hidden = !active;
  document.querySelector(".exercise-topline").hidden = !active;
  document.querySelector(".question-block").hidden = !active;
  ui.propertyWrap.hidden = !active || state.category !== "properties";
  ui.answerArea.hidden = !active;
  ui.feedback.hidden = true;
  ui.sequence.textContent = active ? `${Math.min(roundAnswered + 1, ROUND_LENGTH)} / ${ROUND_LENGTH}` : "0 / 10";
}

function showRoundSetup() {
  document.body.classList.remove("round-active");
  ui.learningTabs.hidden = false;
  document.querySelector(".topbar").hidden = false;
  document.querySelector(".study-heading").hidden = false;
  document.querySelector(".progress-section").hidden = false;
  document.querySelector(".collection-section").hidden = false;
  roundActive = false;
  roundAnswered = 0;
  roundCorrect = 0;
  ui.roundStart.hidden = false;
  ui.roundResult.hidden = true;
  ui.sequence.textContent = "0 / 10";
  ui.next.hidden = true;
  ui.source.hidden = true;
  ui.bookmark.hidden = true;
  document.querySelector(".exercise-topline").hidden = true;
  document.querySelector(".question-block").hidden = true;
  ui.propertyWrap.hidden = true;
  ui.answerArea.hidden = true;
  ui.feedback.hidden = true;
  ui.modes.forEach((button) => {
    button.disabled = false;
  });
}

function startRound() {
  roundActive = true;
  roundAnswered = 0;
  roundCorrect = 0;
  sessionNumber = 1;
  setRoundControlsVisible(true);
  chooseGem();
  renderQuestion();
  document.querySelector(".workbench").scrollIntoView({ behavior: "smooth", block: "start" });
}

function finishRound() {
  document.body.classList.remove("round-active");
  ui.learningTabs.hidden = false;
  document.querySelector(".topbar").hidden = false;
  document.querySelector(".study-heading").hidden = false;
  document.querySelector(".progress-section").hidden = false;
  document.querySelector(".collection-section").hidden = false;
  roundActive = false;
  setRoundControlsVisible(false);
  ui.roundStart.hidden = true;
  ui.roundResult.hidden = false;
  ui.roundResultTitle.textContent = translate("roundResult", { correct: roundCorrect });
  ui.roundResultDetail.textContent = translate("roundResultDetail", { mode: getModeLabel() });
  ui.sequence.textContent = `${ROUND_LENGTH} / ${ROUND_LENGTH}`;
  ui.next.hidden = true;
  ui.answerArea.hidden = true;
  ui.feedback.hidden = true;
  ui.source.hidden = true;
  ui.bookmark.hidden = true;
  document.querySelector(".exercise-topline").hidden = true;
  document.querySelector(".question-block").hidden = true;
  ui.propertyWrap.hidden = true;
  ui.modes.forEach((button) => {
    button.disabled = false;
  });
}

function renderDueAndStreak() {
  const now = Date.now();
  const dueCount = Object.values(state.progress).filter((entry) => Number(entry.due) <= now).length;
  ui.due.textContent = String(dueCount);
  const days = Object.keys(state.daily).filter((day) => state.daily[day]?.completed > 0).sort().reverse();
  const today = todayKey();
  const yesterday = todayKey(new Date(Date.now() - 24 * 60 * 60 * 1000));
  if (!days.length || (days[0] !== today && days[0] !== yesterday)) {
    ui.streak.textContent = "0";
    return;
  }
  let streak = 0;
  let expectedDate = new Date(`${days[0]}T12:00:00`);
  for (const day of days) {
    if (day !== todayKey(expectedDate)) break;
    streak += 1;
    expectedDate.setDate(expectedDate.getDate() - 1);
  }
  ui.streak.textContent = String(streak);
}

function renderProgress() {
  const count = state.daily[todayKey()]?.completed || 0;
  ui.progressCount.textContent = `${Math.min(count, 10)} / 10`;
  ui.progressTrack.setAttribute("aria-valuenow", String(Math.min(count, 10)));
  ui.progressFill.style.transform = `scaleX(${Math.min(count, 10) / 10})`;
  ui.progressSummary.textContent = count
    ? `${translationsFor("progressDone")}: ${count} / 10`
    : translationsFor("progressEmpty");
  renderDueAndStreak();
  renderDifficultList();
}

function renderDifficultList() {
  ui.difficult.replaceChildren();
  const marked = new Set(state.markedStones);
  const lapseByGem = new Map();
  for (const [key, entry] of Object.entries(state.progress)) {
    if (entry.lapses > 0) {
      const id = key.slice(0, key.lastIndexOf(":"));
      lapseByGem.set(id, (lapseByGem.get(id) || 0) + entry.lapses);
    }
  }
  const ids = new Set([...marked, ...lapseByGem.keys()]);
  const choices = [...ids]
    .map((id) => gemstones.find((gem) => gem.id === id))
    .filter(Boolean)
    .sort((a, b) => (lapseByGem.get(b.id) || 0) - (lapseByGem.get(a.id) || 0))
    .slice(0, 4);
  if (!choices.length) {
    ui.difficult.append(createElement("span", "collection-status", translationsFor("noDifficult")));
    return;
  }
  choices.forEach((gem) => {
    const button = createElement("button", "difficult-chip", capitalizeName(gem.name[state.language]));
    button.type = "button";
    button.addEventListener("click", () => {
      currentGem = gem;
      renderQuestion();
    });
    ui.difficult.append(button);
  });
}

function renderCollection(query = "") {
  const search = normalizeAnswer(query);
  const results = gemstones.filter((gem) => {
    if (!search) return true;
    const haystack = [
      gem.name.de,
      gem.name.en,
      gem.family.de,
      gem.family.en,
      ...(gem.locations.de || []),
      ...(gem.locations.en || []),
      gem.properties.color.de,
      gem.properties.color.en,
    ].filter(Boolean).map(normalizeAnswer).join(" ");
    return haystack.includes(search);
  });
  ui.collectionList.replaceChildren();
  const fragment = document.createDocumentFragment();
  for (const gem of results) {
    const row = createElement("div", "collection-row");
    const name = createElement("button", "", capitalizeName(gem.name[state.language]));
    name.type = "button";
    name.addEventListener("click", () => {
      currentGem = gem;
      document.querySelector(".workbench").scrollIntoView({ behavior: "smooth", block: "start" });
      renderQuestion();
    });
    const rawHardness = gem.properties.hardness[state.language];
    const hardnessValue = usableHardness(rawHardness);
    const hardness = createElement("span", "collection-detail", displayValue(hardnessValue));
    if (hardnessValue !== rawHardness) {
      hardness.title = translationsFor("incompleteHardness");
      hardness.setAttribute("aria-label", `${displayValue(hardnessValue)}. ${translationsFor("incompleteHardness")}`);
    }
    const family = createElement("span", "collection-family", gem.family[state.language] || "—");
    const source = createElement("a", "source-link", "↗");
    source.href = gem.source[state.language];
    source.target = "_blank";
    source.rel = "noreferrer";
    source.setAttribute("aria-label", `${translationsFor("source")}: ${capitalizeName(gem.name[state.language])}`);
    row.append(name, hardness, family, source);
    fragment.append(row);
  }
  ui.collectionList.append(fragment);
  ui.collectionCount.textContent = String(gemstones.length);
  ui.collectionStatus.textContent = results.length
    ? translate("searchResults", { shown: results.length, total: gemstones.length })
    : translationsFor("noSearchResults");
}

function switchCategory(category) {
  if (roundActive) return;
  if (category === "names" || category === "hardness") {
    state.category = category;
  } else {
    state.category = "properties";
    state.property = category;
  }
  chooseGem();
  persist();
  renderQuestion();
}

function switchMode(mode) {
  if (roundActive) return;
  state.mode = mode;
  chooseGem();
  persist();
  renderQuestion();
}

function setOfflineStatus(kind, detail) {
  offlineStatusKind = kind;
  if (kind === "partial" && Number.isFinite(Number(detail))) offlineMissingCount = Number(detail);
  ui.offlineButton.classList.remove("is-ready", "is-error");
  if (kind === "ready") {
    ui.offlineButton.classList.add("is-ready");
    ui.offlineLabel.textContent = translationsFor("offlineReady");
    ui.offlineButton.title = translationsFor("offlineReady");
  } else if (kind === "partial") {
    ui.offlineButton.classList.add("is-error");
    ui.offlineLabel.textContent = translate("offlinePartial", { count: offlineMissingCount });
    ui.offlineButton.title = translationsFor("offlineRetry");
  } else if (kind === "error") {
    ui.offlineButton.classList.add("is-error");
    ui.offlineLabel.textContent = translationsFor("offlineError");
    ui.offlineButton.title = translationsFor("offlineError");
  } else if (kind === "online") {
    ui.offlineLabel.textContent = translationsFor("online");
    ui.offlineButton.title = translationsFor("online");
  } else if (kind === "offline") {
    ui.offlineLabel.textContent = translationsFor("offline");
    ui.offlineButton.title = translationsFor("offline");
  } else {
    ui.offlineLabel.textContent = translationsFor("offlineChecking");
    ui.offlineButton.title = translationsFor("offlineChecking");
  }
  ui.offlineButton.setAttribute("aria-label", ui.offlineLabel.textContent);
}

async function registerOfflineWorker() {
  if (!("serviceWorker" in navigator)) {
    setOfflineStatus("error");
    return;
  }
  navigator.serviceWorker.addEventListener("message", (event) => {
    if (event.data?.type === "OFFLINE_CACHE_STATUS") {
      setOfflineStatus(event.data.missing ? "partial" : "ready", event.data.missing);
    }
  });
  try {
    await navigator.serviceWorker.register("./service-worker.js");
    const registration = await navigator.serviceWorker.ready;
    offlineWorker = navigator.serviceWorker.controller || registration.active;
    offlineWorker?.postMessage({ type: "CHECK_CACHE" });
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      offlineWorker = navigator.serviceWorker.controller || offlineWorker;
    });
  } catch {
    setOfflineStatus("error");
  }
}

function wireControls() {
  ui.modes.forEach((button) => button.addEventListener("click", () => switchMode(button.dataset.mode)));
  ui.matchingVariants.querySelectorAll(".matching-variant").forEach((button) => {
    button.addEventListener("click", () => {
      if (roundActive) return;
      state.matchingVariant = button.dataset.matchingVariant;
      persist();
      matchData = null;
      renderHeadings();
      if (state.mode === "matching") renderAnswerArea();
    });
  });
  ui.startRoundButton.addEventListener("click", startRound);
  ui.newRoundButton.addEventListener("click", () => {
    ui.roundResult.hidden = true;
    showRoundSetup();
  });
  ui.propertyPicker.addEventListener("change", () => {
    state.property = ui.propertyPicker.value;
    chooseGem();
    persist();
    renderQuestion();
  });
  ui.next.addEventListener("click", nextQuestion);
  ui.bookmark.addEventListener("click", () => {
    const marked = new Set(state.markedStones);
    if (marked.has(currentGem.id)) {
      marked.delete(currentGem.id);
      showFeedback(translationsFor("difficultUnmarked"), "note");
    } else {
      marked.add(currentGem.id);
      showFeedback(translationsFor("difficultMarked"), "note");
    }
    state.markedStones = [...marked];
    persist();
    renderSpecimen();
    ui.next.hidden = false;
  });
  ui.languageButton.addEventListener("click", () => {
    state.language = state.language === "de" ? "en" : "de";
    persist();
    applyLanguage();
    buildPropertyPicker();
    buildLearningTabs();
    buildLearningTabs();
    chooseGem();
    renderQuestion();
    renderCollection(ui.collectionSearch.value);
    renderProgress();
  });
  ui.themeButton.addEventListener("click", () => {
    state.theme = state.theme === "light" ? "dark" : "light";
    setTheme();
    persist();
  });
  ui.collectionSearch.addEventListener("input", () => renderCollection(ui.collectionSearch.value));
  ui.offlineButton.addEventListener("click", () => {
    offlineWorker?.postMessage({ type: "PRECACHE_IMAGES" });
    setOfflineStatus("checking");
  });
  window.addEventListener("offline", () => setOfflineStatus("offline"));
  window.addEventListener("online", () => setOfflineStatus("online"));
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
    ui.installButton.hidden = false;
  });
  ui.installButton.addEventListener("click", async () => {
    if (!deferredInstallPrompt) return;
    await deferredInstallPrompt.prompt();
    deferredInstallPrompt = null;
    ui.installButton.hidden = true;
  });
}

async function start() {
  wireControls();
  applyLanguage();
  setTheme();
  buildPropertyPicker();
  setOfflineStatus("checking");
  try {
    const response = await fetch("./data/gemstones.json");
    if (!response.ok) throw new Error(`Dataset request failed (${response.status})`);
    const data = await response.json();
    if (!Array.isArray(data) || data.length === 0) throw new Error("Dataset is empty or malformed");
    gemstones = data.filter((gem) => gem.name?.de && gem.name?.en && gem.properties && gem.source?.de && gem.source?.en);
    if (gemstones.length !== data.length) throw new Error("Dataset contains invalid gemstone records");
    ui.libraryCount.textContent = translate("sourceCount", { count: gemstones.length });
    ui.collectionCount.textContent = String(gemstones.length);
    buildLearningTabs();
    showRoundSetup();
    renderCollection();
    renderProgress();
    registerOfflineWorker();
  } catch (error) {
    console.error("Could not load local gemstone data:", error);
    ui.answerArea.replaceChildren(createElement("p", "empty-state", translationsFor("loadError")));
    ui.collectionStatus.textContent = translationsFor("loadError");
    setOfflineStatus("error");
  }
}

start();

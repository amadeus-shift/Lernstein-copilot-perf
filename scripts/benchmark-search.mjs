import { readFile } from "node:fs/promises";
import { performance } from "node:perf_hooks";
import StateStore from "../state.js";

const gemstones = JSON.parse(await readFile(new URL("../data/gemstones.json", import.meta.url), "utf8"));
const query = "quartz";
const repetitions = 1000;
const rounds = 5;

function baselineSearch(term) {
  const normalize = (value) => String(value || "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim()
    .replace(/\s+/g, " ");
  const normalizedTerm = normalize(term);
  return gemstones.filter((gem) => {
    if (!normalizedTerm) return true;
    const text = [
      gem.name.de,
      gem.name.en,
      gem.family.de,
      gem.family.en,
      ...(gem.locations.de || []),
      ...(gem.locations.en || []),
      gem.properties.color.de,
      gem.properties.color.en,
      gem.properties.crystal_system?.de,
      gem.properties.chemical_formula?.de,
      gem.properties.hardness?.de,
    ].filter(Boolean).map(normalize).join(" ");
    return text.includes(normalizedTerm);
  });
}

function median(values) {
  return [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)];
}

const indexBuildStart = performance.now();
const index = StateStore.buildGemSearchIndex(gemstones);
const indexBuildMs = performance.now() - indexBuildStart;

for (let run = 0; run < 100; run += 1) {
  baselineSearch(query);
  StateStore.searchGemstones(gemstones, index, query);
}

const baselineTimes = [];
const indexedTimes = [];
let resultIds = [];
for (let round = 0; round < rounds; round += 1) {
  let start = performance.now();
  for (let iteration = 0; iteration < repetitions; iteration += 1) baselineSearch(query);
  baselineTimes.push(performance.now() - start);

  start = performance.now();
  for (let iteration = 0; iteration < repetitions; iteration += 1) {
    resultIds = StateStore.searchGemstones(gemstones, index, query).map((gem) => gem.id);
  }
  indexedTimes.push(performance.now() - start);
}

const baselineMedianMs = median(baselineTimes);
const indexedMedianMs = median(indexedTimes);
const speedup = baselineMedianMs / indexedMedianMs;
const baselineIds = baselineSearch(query).map((gem) => gem.id);
if (JSON.stringify(resultIds) !== JSON.stringify(baselineIds)) {
  throw new Error("Indexed search returned different results from the baseline.");
}

console.log(JSON.stringify({
  datasetRecords: gemstones.length,
  query,
  queriesPerSample: repetitions,
  samples: rounds,
  baselineMedianMs: Number(baselineMedianMs.toFixed(3)),
  baselineMedianMsPerQuery: Number((baselineMedianMs / repetitions).toFixed(4)),
  indexedMedianMs: Number(indexedMedianMs.toFixed(3)),
  indexedMedianMsPerQuery: Number((indexedMedianMs / repetitions).toFixed(4)),
  indexBuildMs: Number(indexBuildMs.toFixed(3)),
  speedup: Number(speedup.toFixed(1)),
  identicalResults: true,
}, null, 2));

if (speedup < 10) {
  throw new Error(`Search speedup was ${speedup.toFixed(1)}x; the 10x target was not demonstrated.`);
}

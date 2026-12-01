"use strict";

const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const assert = require("node:assert/strict");
const {
  ROUND_DURATION_MS,
  addPoint,
  availabilityTier,
  createCandidateCycle,
  remainingSeconds,
  startCountdown,
  weightedShuffle,
} = require("../timed-quiz.js");

const root = path.join(__dirname, "..");

test("the timed quiz deadline counts down from exactly 60 seconds", () => {
  assert.equal(ROUND_DURATION_MS, 60_000);
  assert.equal(remainingSeconds(60_000, 0), 60);
  assert.equal(remainingSeconds(1_001, 1), 1);
  assert.equal(remainingSeconds(1, 1), 0);
  assert.equal(remainingSeconds(0, 1), 0);
});

test("the countdown expires at 60 seconds and can be stopped cleanly", () => {
  let now = 100;
  let tick;
  let cancelled;
  const seen = [];
  const countdown = startCountdown({
    now: () => now,
    schedule: (callback, intervalMs) => {
      assert.equal(intervalMs, 200);
      tick = callback;
      return "quiz-timer";
    },
    cancel: (timerId) => {
      cancelled = timerId;
    },
    onTick: (seconds) => seen.push(seconds),
  });

  assert.equal(countdown.deadline, 60_100);
  now = 60_099;
  tick();
  assert.equal(seen.at(-1), 1);
  now = 60_100;
  tick();
  assert.equal(seen.at(-1), 0);
  assert.equal(cancelled, "quiz-timer");
  countdown.stop();
  assert.equal(cancelled, "quiz-timer");

  let stoppedTimer;
  const stopped = startCountdown({
    now: () => 0,
    schedule: () => "stopped-timer",
    cancel: (timerId) => {
      stoppedTimer = timerId;
    },
    onTick: () => {},
  });
  stopped.stop();
  assert.equal(stoppedTimer, "stopped-timer");
});

test("only correct answers add one point", () => {
  assert.equal(addPoint(4, true), 5);
  assert.equal(addPoint(4, false), 4);
});

test("weighted candidate cycles include every eligible stone once before repeating", () => {
  const candidates = [
    { id: "gem-006", name: { de: "achat" } },
    { id: "gem-010", name: { de: "alexandrit" } },
    { id: "gem-001", name: { de: "aktinolith" } },
  ];
  const cycle = createCandidateCycle(candidates, () => 0);
  const firstCycle = candidates.map(() => cycle.next());
  const secondCycle = candidates.map(() => cycle.next());

  assert.deepEqual(new Set(firstCycle.map((gem) => gem.id)), new Set(candidates.map((gem) => gem.id)));
  assert.equal(new Set(firstCycle.map((gem) => gem.id)).size, candidates.length);
  assert.deepEqual(new Set(secondCycle.map((gem) => gem.id)), new Set(candidates.map((gem) => gem.id)));
  assert.equal(availabilityTier({ name: { de: "achat" } }), "common");
  assert.equal(availabilityTier({ name: { de: "alexandrit" } }), "occasional");
  assert.equal(availabilityTier({ name: { de: "aktinolith" } }), "rare");
});

test("common availability receives higher weighted selection odds", () => {
  const common = { id: "gem-006", name: { de: "achat" } };
  const rare = { id: "gem-001", name: { de: "aktinolith" } };
  assert.deepEqual(weightedShuffle([rare, common], () => 0.5), [common, rare]);
});

test("availability weighting is only connected to timed mode", () => {
  const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
  assert.match(app, /if \(state\.mode === "timed"\) \{\s*roundQueue = \[\];\s*timedQuizCycle = LernsteinTimedQuiz\.createCandidateCycle\(candidates\);/);
  assert.match(app, /roundQueue = shuffled\(candidates\)\.slice/);
  assert.match(app, /function showRoundSetup\(\) \{\s*stopTimedQuizTimer\(\)/);
  assert.match(app, /function startTimedQuizTimer\(\) \{\s*stopTimedQuizTimer\(\)/);
  assert.match(app, /if \(state\.mode === "timed"\) startTimedQuizTimer\(\)/);
});

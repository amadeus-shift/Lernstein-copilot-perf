"use strict";

(function exposeTimedQuiz(root) {
  const ROUND_DURATION_MS = 60_000;
  const TIER_WEIGHTS = { common: 5, occasional: 2, rare: 1 };
  // Keep these editable, qualitative trade-availability estimates together; unlisted German names default to rare.
  const AVAILABILITY_TIERS = {
    common: new Set([
      "achat", "aquamarin", "almandin", "bernstein", "amethyst", "apatit", "beryll",
      "chalcedon", "kalzit", "chrysokoll", "citrin", "bergkristall", "kyanit", "fluorit",
      "hämatit", "jade", "labradorit", "lapislazuli", "malachit", "obsidian", "onyx",
      "opal", "perle", "mondstein", "sonnenstein", "pyrit", "kompaktquarz", "rubin",
      "saphir", "sodalith", "spinell", "topas", "turmalin", "türkis", "unakit", "zirkon",
    ]),
    occasional: new Set([
      "alexandrit", "amazonit", "ammolit", "andesin", "aragonit", "azurit", "benitoit",
      "versteinertes holz", "brasilianit", "charoit", "chrysoberyll", "cordierit", "diopsid",
      "dioptas", "smaragd", "epidot", "grandidierit", "grossular", "hiddenit", "howlith",
      "jadeit", "jet", "kunzit", "lazulith", "lepidolith", "moldavit", "nephrit", "oligoklas",
      "peridot", "prehnit", "pyrop", "rhodochrosit", "rhodonit", "spessartin", "sugilit",
      "taaffeit", "tansanit", "tremolith",
    ]),
  };

  function availabilityTier(gem) {
    const name = gem.name?.de;
    if (AVAILABILITY_TIERS.common.has(name)) return "common";
    if (AVAILABILITY_TIERS.occasional.has(name)) return "occasional";
    return "rare";
  }

  function weightedShuffle(values, random = Math.random) {
    const remaining = [...values];
    const result = [];
    while (remaining.length) {
      const weights = remaining.map((gem) => TIER_WEIGHTS[availabilityTier(gem)]);
      const totalWeight = weights.reduce((sum, weight) => sum + weight, 0);
      let choice = random() * totalWeight;
      let index = weights.findIndex((weight) => (choice -= weight) < 0);
      if (index < 0) index = remaining.length - 1;
      result.push(remaining.splice(index, 1)[0]);
    }
    return result;
  }

  function createCandidateCycle(candidates, random = Math.random) {
    let remaining = [];
    return {
      next() {
        if (!remaining.length) remaining = weightedShuffle(candidates, random);
        return remaining.shift() || null;
      },
    };
  }

  function remainingSeconds(deadline, now) {
    return Math.max(0, Math.ceil((deadline - now) / 1000));
  }

  function startCountdown({ now, schedule, cancel, onTick, intervalMs = 200 }) {
    const deadline = now() + ROUND_DURATION_MS;
    let intervalId = null;
    let stopped = false;
    const tick = () => {
      if (stopped) return;
      const seconds = remainingSeconds(deadline, now());
      onTick(seconds);
      if (seconds === 0 && !stopped) {
        stopped = true;
        cancel(intervalId);
      }
    };
    intervalId = schedule(tick, intervalMs);
    return {
      deadline,
      stop() {
        if (stopped) return;
        stopped = true;
        cancel(intervalId);
      },
    };
  }

  function addPoint(score, correct) {
    return score + (correct ? 1 : 0);
  }

  function createReviewEntry(gem, givenAnswer, correct) {
    const answered = givenAnswer !== null && givenAnswer !== undefined;
    return {
      id: gem.id,
      image: gem.image,
      correctName: gem.name,
      givenAnswer: answered ? String(givenAnswer).trim() : null,
      status: answered ? (correct ? "correct" : "incorrect") : "unanswered",
    };
  }

  root.LernsteinTimedQuiz = {
    ROUND_DURATION_MS,
    addPoint,
    availabilityTier,
    createCandidateCycle,
    createReviewEntry,
    remainingSeconds,
    startCountdown,
    weightedShuffle,
  };
  if (typeof module !== "undefined" && module.exports) module.exports = root.LernsteinTimedQuiz;
})(globalThis);

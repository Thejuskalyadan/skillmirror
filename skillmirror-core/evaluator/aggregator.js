// evaluator/aggregator.js

function aggregateResults(verdicts) {
  const counts = {
    PASS: 0,
    PARTIAL: 0,
    FAIL: 0,
  };

  verdicts.forEach((v) => counts[v]++);

  // Decide level
  let level = "Beginner";
  if (counts.PASS >= 2) {
    level = "Intermediate";
  }

  // Decide confidence
  let confidence = "Low";
  if (counts.PASS >= 2 && counts.FAIL === 0) {
    confidence = "High";
  } else if (counts.PASS >= 1) {
    confidence = "Medium";
  }

  return {
    level,
    confidence,
    breakdown: counts,
  };
}

module.exports = aggregateResults;

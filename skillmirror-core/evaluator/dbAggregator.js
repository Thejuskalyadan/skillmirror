// evaluator/dbAggregator.js

function aggregateFromAttempts(attempts) {
  const counts = { PASS: 0, PARTIAL: 0, FAIL: 0 };

  attempts.forEach((a) => {
    if (counts[a.verdict] !== undefined) {
      counts[a.verdict]++;
    }
  });

  let level = "Beginner";
  if (counts.PASS >= 2) level = "Intermediate";

  let confidence = "Low";
  if (counts.PASS >= 2 && counts.FAIL === 0) confidence = "High";
  else if (counts.PASS >= 1) confidence = "Medium";

  return {
    level,
    confidence,
    breakdown: counts,
    attempts: attempts.length,
  };
}

module.exports = aggregateFromAttempts;

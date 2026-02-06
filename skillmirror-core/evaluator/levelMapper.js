// evaluator/levelMapper.js

function mapVerdictToLevel(verdict) {
  switch (verdict) {
    case "PASS":
      return "Intermediate";
    case "PARTIAL":
      return "Beginner";
    case "FAIL":
      return "Beginner (Needs Basics)";
    default:
      return "Unknown";
  }
}

module.exports = mapVerdictToLevel;

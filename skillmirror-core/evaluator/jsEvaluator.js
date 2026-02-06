// evaluator/jsEvaluator.js

function evaluateJSResult(task, executionResult, userCode) {
  if (executionResult.error) {
    return {
      verdict: "FAIL",
      reason: "Runtime error or timeout",
    };
  }

  if (executionResult.output === task.expectedOutput) {
    return {
      verdict: "PASS",
      reason: "Correct output and logic",
    };
  }

  let conceptUsed = false;

  if (task.expectedConcepts.includes("async/await")) {
    if (
      userCode.includes("async") ||
      userCode.includes("await") ||
      userCode.includes(".then(")
    ) {
      conceptUsed = true;
    }
  }

  if (task.expectedConcepts.includes("Promise")) {
    if (userCode.includes("Promise") || userCode.includes(".then(")) {
      conceptUsed = true;
    }
  }

  if (conceptUsed) {
    return {
      verdict: "PARTIAL",
      reason: "Correct approach used, but logic/output incorrect",
    };
  }

  return {
    verdict: "FAIL",
    reason: "Incorrect logic and missing core concepts",
  };
}

module.exports = evaluateJSResult;

// evaluator/explainer.js

function explainResult(task, executionResult, evaluation) {
  const feedback = [];

  if (evaluation.verdict === "PASS") {
    feedback.push("The solution produced the correct output.");

    if (task.expectedConcepts.includes("async/await")) {
      feedback.push("Async behavior was handled correctly.");
    }
  }

  if (evaluation.verdict === "PARTIAL") {
    feedback.push(
      "The code executed successfully but the output was incorrect."
    );
    feedback.push("There may be issues with logic or missing edge cases.");
  }

  if (evaluation.verdict === "FAIL") {
    feedback.push("The code failed to execute correctly.");
    feedback.push(
      "Core concepts required for this task were not demonstrated."
    );
  }

  return feedback;
}

module.exports = explainResult;

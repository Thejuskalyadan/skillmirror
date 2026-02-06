const jsTasks = require("./tasks/js_tasks");
const runUserCode = require("./sandbox/runner");
const evaluateJSResult = require("./evaluator/jsEvaluator");
const mapVerdictToLevel = require("./evaluator/levelMapper");
const aggregateResults = require("./evaluator/aggregator");

(async () => {
  const verdicts = [];

  for (const task of jsTasks) {
    console.log("\nTASK:", task.id);

    // TEMP simulated correct solution
    let userCode = `
async function fetchData() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(5), 1000);
  });
}

async function getResult() {
  const result = await fetchData();
  return result * 2;
}

getResult();
`;

    const executionResult = await runUserCode(userCode);
    const evaluation = evaluateJSResult(task, executionResult, userCode);
    const level = mapVerdictToLevel(evaluation.verdict);

    verdicts.push(evaluation.verdict);

    console.log("Verdict:", evaluation.verdict);
    console.log("Level:", level);
  }

  const finalResult = aggregateResults(verdicts);
  console.log("\nFINAL SKILL JUDGEMENT:", finalResult);
})();

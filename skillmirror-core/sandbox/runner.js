// sandbox/runner.js

const { VM } = require("vm2");

async function runUserCode(userCode) {
  const startTime = Date.now();

  try {
    const vm = new VM({
      timeout: 2000,
      sandbox: { setTimeout },
    });

    const result = vm.run(userCode);
    const finalResult = result instanceof Promise ? await result : result;

    return {
      output: finalResult,
      error: null,
      executionTime: Date.now() - startTime,
    };
  } catch (err) {
    return {
      output: null,
      error: err.message,
      executionTime: Date.now() - startTime,
    };
  }
}

module.exports = runUserCode;

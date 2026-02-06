const vm = require("vm");

async function evaluateDSA(userCode, task) {
  try {
    const wrappedCode = `
      ${userCode}
      module.exports = ${task.functionName};
    `;

    const sandbox = { module: {} };
    vm.createContext(sandbox);

    vm.runInContext(wrappedCode, sandbox, {
      timeout: 1000,
    });

    const userFunction = sandbox.module.exports;

    if (typeof userFunction !== "function") {
      return {
        success: false,
        message: "❌ Function not defined correctly",
      };
    }

    for (const test of task.testCases) {
      const result = userFunction(test.input);

      if (JSON.stringify(result) !== JSON.stringify(test.output)) {
        return {
          success: false,
          message: "❌ Wrong Answer",
        };
      }
    }

    return {
      success: true,
      message: "✅ All test cases passed",
    };
  } catch (err) {
    return {
      success: false,
      message: "Runtime Error",
      error: err.message,
    };
  }
}

module.exports = evaluateDSA;

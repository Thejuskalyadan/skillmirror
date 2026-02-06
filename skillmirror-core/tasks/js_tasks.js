// tasks /js_task.js


const jsTasks = [
  
  {
    id: "JS-ASYNC-01",
    skill: "JavaScript",
    difficulty: "Intermediate",
    taskPrompt: `
Fix the function so it returns the correct value.

function fetchData() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(5), 1000);
  });
}

function getResult() {
  const result = fetchData();
  return result * 2;
}
    
`,
    expectedConcepts: ["async/await", "Promise"],
    expectedOutput: 10
  },

  {
    id: "JS-BASIC-01",
    skill: "JavaScript",
    difficulty: "Beginner",
    taskPrompt: `
What will be the output of the following code?

console.log(typeof null);
`,
    expectedConcepts: ["typeof"],
    expectedOutput: "object"
  }, 
 {
  id: "JS-PROMISE-02",
  skill: "JavaScript",
  difficulty: "Intermediate",
  taskPrompt: `
What is the output?

Promise.resolve(3)
  .then(x => x * 2)
  .then(x => { return x + 1; });
`,
  expectedConcepts: ["Promise"],
  expectedOutput: 7
},
{
  id: "JS-BASIC-02",
  skill: "JavaScript",
  difficulty: "Beginner",
  taskPrompt: `
What will this print?

console.log(1 + "2" + 3);
`,
  expectedConcepts: ["type coercion"],
  expectedOutput: "123"
}
 


]
module.exports = jsTasks;
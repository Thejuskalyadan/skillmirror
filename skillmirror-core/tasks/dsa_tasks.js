module.exports = [
  {
    id: "reverse-string",
    skill: "javascript",
    title: "Reverse a String",
    description: "Given a string, return its reverse.",
    functionName: "reverseString",
    testCases: [
      { input: "abc", output: "cba" },
      { input: "hello", output: "olleh" },
    ],
  },

  {
    id: "sum-array",
    skill: "javascript",
    title: "Sum of Array",
    description: "Return the sum of all numbers in an array.",
    functionName: "sumArray",
    testCases: [
      { input: [1, 2, 3], output: 6 },
      { input: [5, 5], output: 10 },
    ],
  },

  {
    id: "find-max",
    skill: "javascript",
    title: "Find Maximum Element",
    description: "Return the largest number in an array.",
    functionName: "findMax",
    testCases: [
      { input: [1, 3, 2], output: 3 },
      { input: [10, 5, 7], output: 10 },
    ],
  },

  {
    id: "palindrome",
    skill: "javascript",
    title: "Check Palindrome",
    description: "Return true if the string is a palindrome, otherwise false.",
    functionName: "isPalindrome",
    testCases: [
      { input: "madam", output: true },
      { input: "hello", output: false },
    ],
  },

  {
    id: "count-vowels",
    skill: "javascript",
    title: "Count Vowels",
    description: "Return the number of vowels in a string.",
    functionName: "countVowels",
    testCases: [
      { input: "hello", output: 2 },
      { input: "education", output: 5 },
    ],
  },

  {
    id: "factorial",
    skill: "javascript",
    title: "Factorial of a Number",
    description: "Return the factorial of a number.",
    functionName: "factorial",
    testCases: [
      { input: 5, output: 120 },
      { input: 3, output: 6 },
    ],
  },

  {
    id: "fibonacci",
    skill: "javascript",
    title: "Fibonacci Number",
    description: "Return the nth Fibonacci number.",
    functionName: "fibonacci",
    testCases: [
      { input: 5, output: 5 },
      { input: 7, output: 13 },
    ],
  },

  {
    id: "remove-duplicates",
    skill: "javascript",
    title: "Remove Duplicates",
    description: "Remove duplicate elements from an array.",
    functionName: "removeDuplicates",
    testCases: [
      { input: [1, 2, 2, 3], output: [1, 2, 3] },
      { input: [4, 4, 4], output: [4] },
    ],
  },

  {
    id: "even-numbers",
    skill: "javascript",
    title: "Filter Even Numbers",
    description: "Return only even numbers from an array.",
    functionName: "getEvenNumbers",
    testCases: [
      { input: [1, 2, 3, 4], output: [2, 4] },
      { input: [7, 9, 10], output: [10] },
    ],
  },
];

async function generateChallenges(partialSkills) {
  const prompt = `
You are an AI coding mentor.

The user has partial knowledge in the following skills:
${partialSkills.join(", ")}

For each skill, generate exactly ONE coding challenge.

Rules:
- Each challenge must be specific to the skill
- Include a clear coding problem statement
- Beginner or Intermediate difficulty
- No solutions
- No explanations

Return ONLY valid JSON in this format:

{
  "challenges": [
    {
      "skill": "",
      "title": "",
      "description": "",
      "problem": "",
      "difficulty": ""
    }
  ]
}
`;

  const response = await fetch("http://localhost:11434/api/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "mistral",
      prompt,
      stream: false,
    }),
  });

  const data = await response.json();
  const text = data.response || "";

  const clean = text
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();

  return JSON.parse(clean);
}

module.exports = generateChallenges;

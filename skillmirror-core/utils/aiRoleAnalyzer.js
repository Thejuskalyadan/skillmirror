const { GoogleGenerativeAI } = require("@google/generative-ai");
const roleSkills = require("./roleSkills");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function analyzeRole({ targetRole, resumeText }) {
  if (!resumeText || resumeText.length < 50) {
    throw new Error("Resume text too short");
  }

  const normalizedRole = targetRole
    .toLowerCase()
    .replace(/developer/g, "")
    .replace(/\s+/g, " ")
    .trim();

  const requiredSkills = roleSkills[normalizedRole] || [];

  const model = genAI.getGenerativeModel({
    model: "gemini-1.5-flash",
  });

  const prompt = `
You are a strict resume evaluator.

TASK:
1. Extract ONLY skills explicitly mentioned in the resume.
2. Compare against REQUIRED SKILLS.
3. Do NOT invent skills.
4. Output must differ for different resumes.

REQUIRED SKILLS:
${requiredSkills.length ? requiredSkills.join(", ") : "Infer from resume"}

RESUME TEXT:
"""
${resumeText}
"""

Return ONLY valid JSON in this format:
{
  "readiness": number,
  "strongSkills": string[],
  "partialSkills": string[],
  // "missingSkills": string[],
  "nextTasks": string[]
}
`;

  const result = await model.generateContent(prompt);
  let text = result.response.text();

  // Gemini sometimes wraps JSON in markdown
  text = text.replace(/```json|```/g, "").trim();

  return JSON.parse(text);
}

module.exports = analyzeRole;

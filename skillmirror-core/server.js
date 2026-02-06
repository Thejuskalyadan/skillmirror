// server.js
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const multer = require("multer");
const fs = require("fs");
const pdfParse = require("pdf-parse");
const mammoth = require("mammoth");

// DB
const connectDB = require("./db/connect");

// Evaluators
const evaluateDSA = require("./evaluator/dsaEvaluator");
const dsaTasks = require("./tasks/dsa_tasks");

// AI
const analyzeRole = require("./utils/aiRoleAnalyzer");
const generateChallenges = require("./utils/aiChallengeGenerator");

const app = express();

/* -----------------------------
   MIDDLEWARE
----------------------------- */
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const upload = multer({ dest: "uploads/" });

/* -----------------------------
   HEALTH CHECK
----------------------------- */
app.get("/", (req, res) => {
  res.send("SkillMirror Engine is running");
});

/* -----------------------------
   DSA EXECUTION (OLD FLOW — KEPT)
----------------------------- */
app.post("/run-dsa", async (req, res) => {
  const { taskId, userCode } = req.body;

  const task = dsaTasks.find((t) => t.id === taskId);
  if (!task) return res.status(404).json({ error: "Task not found" });

  const result = await evaluateDSA(userCode, task);
  res.json(result);
});

/* -----------------------------
   RESUME TEXT EXTRACTION
----------------------------- */
async function extractResumeText(file) {
  const ext = file.originalname.split(".").pop().toLowerCase();

  if (ext === "pdf") {
    const buffer = fs.readFileSync(file.path);
    const data = await pdfParse(buffer);
    return data.text;
  }

  if (ext === "docx") {
    const result = await mammoth.extractRawText({ path: file.path });
    return result.value;
  }

  throw new Error("Unsupported file format");
}

/* -----------------------------
   POST /analyze-resume
----------------------------- */
app.post("/analyze-resume", upload.single("resume"), async (req, res) => {
  try {
    console.log("✅ /analyze-resume HIT");

    const { targetRole } = req.body;
    if (!req.file || !targetRole) {
      return res
        .status(400)
        .json({ error: "resume file and targetRole are required" });
    }

    // 1️⃣ Extract resume text
    const resumeText = await extractResumeText(req.file);
    const text = resumeText.toLowerCase();

    // 2️⃣ Skill detection map
    const skillMap = {
      JAVASCRIPT: ["javascript", "js", "es6"],
      PYTHON: ["python"],
      JAVA: ["java", "jvm"],
      REACT: ["react", "reactjs"],
      NODE: ["node", "express"],
      DSA: ["data structures", "algorithms", "dsa"],
      SQL: ["mysql", "postgres", "sql"],
      MONGODB: ["mongodb", "mongoose"],
    };

    const strong = [];
    const partial = [];

    // 3️⃣ Detect skills
    for (const skill in skillMap) {
      const hits = skillMap[skill].filter((k) => text.includes(k)).length;

      if (hits >= 2) strong.push(skill);
      else if (hits === 1) partial.push(skill);
    }

    // 4️⃣ Gemini generates challenges
    let challenges = [];

    if (partial.length > 0) {
      const aiResult = await generateChallenges(partial);
      challenges = aiResult.challenges;
    }

    // 5️⃣ Readiness score
    const total = strong.length + partial.length;
    const readiness =
      total === 0
        ? 0
        : Math.round(((strong.length + partial.length * 0.5) / total) * 100);

    // 6️⃣ Response
    return res.json({
      readiness,
      strong,
      partial,
      challenges,
      extractedText: resumeText,
    });
  } catch (err) {
    console.error("❌ Resume analysis error:", err.message);
    res.status(500).json({ error: err.message });
  }
});

/* -----------------------------
   SERVER START
----------------------------- */
const PORT = 5000;
connectDB();

app.listen(PORT, () => {
  console.log(`SkillMirror API running on http://localhost:${PORT}`);
});

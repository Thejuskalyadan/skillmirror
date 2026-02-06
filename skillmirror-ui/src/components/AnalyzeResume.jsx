import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { ResumeContext } from "../context/ResumeContext";

export default function AnalyzeResume() {
  const navigate = useNavigate();

  
  const [resumeText, setResumeText] = useState("");
  const {
  resumeResult,
  setResumeResult,
  targetRole,
  setTargetRole,
  resumeFile,
  setResumeFile,
} = useContext(ResumeContext);

  const [strong, setStrong] = useState([]);
  const [partial, setPartial] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleAnalyze = async () => {
    if (!targetRole || !resumeFile) {
      setError("Please provide role and resume");
      return;
    }

    setLoading(true);
    setError("");

    const formData = new FormData();
    formData.append("targetRole", targetRole);
    formData.append("resume", resumeFile);

    try {
      const res = await fetch("http://localhost:5000/analyze-resume", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setResumeResult(data);
      setStrong(data.strong || []);
      setPartial(data.partial || []);
      setResumeText(data.extractedText || "");
    } catch (err) {
      setError(err.message || "Failed to analyze resume");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-lg">
        <h2 className="text-4xl font-extrabold text-purple-600 text-center mb-6">
          SkillMirror – Resume Analyzer
        </h2>

        <input
          type="text"
          placeholder="Target Role"
          value={targetRole}
          onChange={(e) => setTargetRole(e.target.value)}
          className="w-full border rounded-lg px-4 py-2 mb-3"
        />

        <input
          type="file"
          accept=".pdf,.docx"
          onChange={(e) => setResumeFile(e.target.files[0])}
          className="w-full border rounded-lg px-4 py-2 mb-4 bg-white"
        />

        <button
          onClick={handleAnalyze}
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded-lg"
        >
          {loading ? "Analyzing..." : "Analyze Resume"}
        </button>

        {error && <p className="text-red-500 mt-3">{error}</p>}

        {resumeResult && (
          <div className="mt-6 space-y-4">
            {/* Readiness */}
            <div>
              <div className="flex justify-between mb-1">
                <span>Readiness</span>
                <span>{resumeResult.readiness}%</span>
              </div>
              <div className="w-full bg-gray-200 h-3 rounded">
                <div
                  className="bg-purple-600 h-3 rounded"
                  style={{ width: `${resumeResult.readiness}%` }}
                />
              </div>
            </div>

            {/* Skills */}
            <div className="grid grid-cols-2 gap-4">
              <SkillCard title="Strong" items={resumeResult.strong || []} />

              <SkillCard title="Partial" items={resumeResult.partial || []} />
            </div>

            {/* Challenges */}
            <div>
              <h3 className="font-semibold mb-2">Challenges</h3>
              {(resumeResult.challenges || []).map((c, i) => (
                <div
                  key={i}
                  onClick={() =>
                    navigate(`/challenge/${c.skill}`, {
                      state: { challenge: c },
                    })
                  }
                  className="cursor-pointer border p-3 rounded hover:bg-gray-100"
                >
                  <b>{c.title}</b>
                  <p className="text-sm">{c.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function SkillCard({ title, color, items }) {
  const colors = {
    green: "bg-green-50 border-green-200",
    yellow: "bg-yellow-50 border-yellow-200",
  };

  return (
    <div className={`border rounded p-3 ${colors[color]}`}>
      <h4 className="font-semibold mb-1">{title}</h4>
      <ul className="text-sm list-disc ml-4">
        {items.map((i, idx) => (
          <li key={idx}>{i}</li>
        ))}
      </ul>
    </div>
  );
}

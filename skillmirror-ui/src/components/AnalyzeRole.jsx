import { useState } from "react";

export default function AnalyzeRole() {
  const [targetRole, setTargetRole] = useState("");
  const [skillName, setSkillName] = useState("JavaScript");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleAnalyze = async () => {
    if (!targetRole.trim()) {
      setError("Please enter a role");
      return;
    }

    if (loading) return;

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await fetch("http://localhost:5000/analyze-role", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ targetRole, skillName }),
      });

      const data = await res.json();
      setResult(data);
    } catch {
      setError("Failed to connect to server");
    } finally {
      setLoading(false);
    }

  };

  return (
    /* PAGE WRAPPER — NO CENTERING */
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      {/* FORM CONTAINER (CENTERED & NARROW) */}
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-3xl mx-auto">
        <h2 className="text-4xl font-extrabold text-purple-600 text-center mb-6">
          SkillMirror – Resume Analyzer
        </h2>

        <input
          type="text"
          placeholder="Target Role (e.g. Frontend Developer Intern)"
          value={targetRole}
          onChange={(e) => {
            setTargetRole(e.target.value);
            setError("");
          }}
          className="w-full border rounded-lg px-4 py-2 mb-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
        />

        {/* <p className="text-sm font-medium text-gray-700 mb-1">Select Skill</p>

        <select
          value={skillName}
          onChange={(e) => setSkillName(e.target.value)}
          className="w-full border rounded-lg px-4 py-2 mb-4 bg-white focus:outline-none focus:ring-2 focus:ring-purple-500"
        >
          <option>JavaScript</option>
          <option>React</option>
          <option>Node.js</option>
          <option>Python</option>
          <option>Django</option>
          <option>Java</option>
          <option>C++</option>
        </select> */}

        <button
          onClick={handleAnalyze}
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
        >
          {loading ? "Analyzing..." : "Analyze Resume"}
        </button>

        {error && <p className="text-red-500 mt-3">{error}</p>}
      </div>

      {/* RESULTS SECTION — FULL WIDTH */}

      {result && (
        <div className="max-w-[1400px] mx-auto mt-12 px-2">
          {/* READINESS */}
          <div className="mb-6">
            <div className="flex justify-between mb-1">
              <span className="text-sm font-medium text-gray-700">
                Readiness
              </span>
              <span className="text-sm font-medium text-gray-700">
                {result.readiness}%
              </span>
            </div>

            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-purple-600 h-3 rounded-full transition-all duration-700"
                style={{ width: `${result.readiness}%` }}
              />
            </div>
          </div>

          {/* SKILL CARDS — ALIGNED */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full items-start">
            {/* STRONG */}
            <div className="bg-green-50 border border-green-300 rounded-2xl p-6 flex flex-col h-[360px]">
              <h3 className="text-lg font-semibold text-green-700 mb-3">
                Strong
              </h3>
              <div className="flex-1 overflow-y-auto">
                <ul className="list-disc list-inside space-y-2 text-sm text-green-800">
                  {result.strongSkills.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* PARTIAL */}
            <div className="bg-yellow-50 border border-yellow-300 rounded-2xl p-6 flex flex-col h-[360px]">
              <h3 className="text-lg font-semibold text-yellow-700 mb-3">
                Partial
              </h3>
              <div className="flex-1 overflow-y-auto">
                <ul className="list-disc list-inside space-y-2 text-sm text-yellow-800">
                  {result.partialSkills.map((s, i) => {
                    console.log(s);
                    return <li key={i}>{s}</li>;
                  })}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

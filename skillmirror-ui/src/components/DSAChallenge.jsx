import { useLocation } from "react-router-dom";
import { useState } from "react";

export default function DSAChallenge() {
  const location = useLocation();
  const challenge = location.state?.challenge;

  const [code, setCode] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  if (!challenge) {
    return (
      <div className="p-10 text-center">
        <h2 className="text-xl font-bold">No challenge found</h2>
        <p>Please go back and try again.</p>
      </div>
    );
  }

  const handleSubmit = async () => {
    setLoading(true);

    const res = await fetch("http://localhost:5000/analyze-code", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        challenge,
        userCode: code,
      }),
    });

    const data = await res.json();
    setResult(data);
    setLoading(false);
  };

  return (
    <div className="p-10 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold text-purple-600">{challenge.title}</h2>

      <p className="text-gray-700 mt-2">{challenge.description}</p>

      <textarea
        className="w-full h-72 border p-3 font-mono mt-4 rounded"
        placeholder="Write your solution here..."
        value={code}
        onChange={(e) => setCode(e.target.value)}
      />

      <button
        onClick={handleSubmit}
        disabled={loading}
        className="mt-4 bg-purple-600 text-white px-6 py-2 rounded-lg"
      >
        {loading ? "Reflecting..." : "Analyze My Solution"}
      </button>

      {result && (
        <div className="mt-6 bg-gray-50 border rounded p-4">
          <h3 className="font-bold mb-2">🪞 SkillMirror Feedback</h3>

          <p>
            <b>Skill Level:</b> {result.level}
          </p>
          <p>
            <b>Logic Quality:</b> {result.logic}
          </p>
          <p>
            <b>Weak Areas:</b> {result.weakness}
          </p>
          <p>
            <b>Suggestions:</b> {result.suggestions}
          </p>
        </div>
      )}
    </div>
  );
}

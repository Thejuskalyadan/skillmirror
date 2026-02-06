import { useLocation, useNavigate } from "react-router-dom";

export default function SkillChallenges() {
  const location = useLocation();
  const navigate = useNavigate();

  const challenge = location.state?.challenge;

  if (!challenge) {
    return (
      <div className="p-10 text-center">
        <h2 className="text-2xl font-bold mb-2">No Challenge Found</h2>
        <p className="text-gray-600">
          Please go back and select a challenge again.
        </p>
      </div>
    );
  }

  return (
    <div className="p-10 max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold mb-4 text-purple-600">
        {challenge.title}
      </h2>

      <p className="text-gray-700 mb-6">{challenge.description}</p>

      <div className="mb-6">
        {/* <span className="inline-block bg-yellow-100 text-yellow-800 px-3 py-1 rounded text-sm">
          Skill to improve: {challenge.skill}
        </span> */}
      </div>

      <button
        onClick={() =>
          navigate(`/dsa/${challenge.skill}`, {
            state: { challenge },
          })
        }
        className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
      >
        Start Challenge
      </button>
    </div>
  );
}

import { Routes, Route } from "react-router-dom";

import AnalyzeResume from "./components/AnalyzeResume";
import AnalyzeRole from "./components/AnalyzeRole";
import SkillChallenges from "./components/SkillChallenges";
import DSAChallenge from "./components/DSAChallenge";

function App() {
  return (
    <Routes>
      {/* default page */}
      <Route path="/" element={<AnalyzeResume />} />

      {/* analyze role */}
      <Route path="/analyze-role" element={<AnalyzeRole />} />

      {/* challenges */}
      <Route path="/challenge/:skill" element={<SkillChallenges />} />

      {/* single challenge */}
      <Route path="/dsa/:id" element={<DSAChallenge />} />
    </Routes>
  );
}

export default App;

import { createContext, useState } from "react";

export const ResumeContext = createContext();

export function ResumeProvider({ children }) {
  const [resumeResult, setResumeResult] = useState(null);
  const [targetRole, setTargetRole] = useState("");
  const [resumeFile, setResumeFile] = useState(null);

  return (
    <ResumeContext.Provider
      value={{
        resumeResult,
        setResumeResult,
        targetRole,
        setTargetRole,
        resumeFile,
        setResumeFile,
      }}
    >
      {children}
    </ResumeContext.Provider>
  );
}

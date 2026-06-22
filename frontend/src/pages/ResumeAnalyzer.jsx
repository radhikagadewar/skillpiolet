import { useState } from "react";

function ResumeAnalyzer() {

  const [resume, setResume] = useState(null);

  const [analysis, setAnalysis] = useState(null);

  const analyzeResume = () => {

    if (!resume) {
      alert("Please upload a resume");
      return;
    }

    setAnalysis({
      score: 85,
      skills: [
        "React",
        "JavaScript",
        "Node.js",
        "MongoDB"
      ],
      missingSkills: [
        "Docker",
        "AWS",
        "CI/CD"
      ],
      suggestions: [
        "Add more projects",
        "Improve ATS keywords",
        "Mention certifications"
      ]
    });

  };

  return (
    <div className="page-container">

      <div className="page-header">

        <h1>Resume Analyzer 📄</h1>

        <p>
          Upload your resume and get
          AI-powered insights instantly.
        </p>

      </div>

      <div className="resume-card">

        <h2>
          Upload Resume
        </h2>

        <input
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={(e) =>
            setResume(e.target.files[0])
          }
        />

        <button
          className="analyze-btn"
          onClick={analyzeResume}
        >
          Analyze Resume
        </button>

      </div>

      {analysis && (

        <div className="analysis-container">

          <div className="analysis-card">

            <h3>
              Resume Score
            </h3>

            <h1>
              {analysis.score}%
            </h1>

          </div>

          <div className="analysis-card">

            <h3>
              Skills Found
            </h3>

            <ul>

              {analysis.skills.map(
                (skill, index) => (
                  <li key={index}>
                    {skill}
                  </li>
                )
              )}

            </ul>

          </div>

          <div className="analysis-card">

            <h3>
              Missing Skills
            </h3>

            <ul>

              {analysis.missingSkills.map(
                (skill, index) => (
                  <li key={index}>
                    {skill}
                  </li>
                )
              )}

            </ul>

          </div>

          <div className="analysis-card">

            <h3>
              Suggestions
            </h3>

            <ul>

              {analysis.suggestions.map(
                (item, index) => (
                  <li key={index}>
                    {item}
                  </li>
                )
              )}

            </ul>

          </div>

        </div>

      )}

    </div>
  );
}

export default ResumeAnalyzer;
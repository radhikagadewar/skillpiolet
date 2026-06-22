import { useState } from "react";

function JobMatcher() {

  const [jobDescription, setJobDescription] = useState("");

  const [result, setResult] = useState(null);

  const handleMatch = () => {

    if (!jobDescription.trim()) {
      alert("Please enter a Job Description");
      return;
    }

    setResult({
      matchScore: 82,
      missingSkills: [
        "Docker",
        "AWS",
        "CI/CD"
      ]
    });
  };

  return (
    <div className="page-container">

      <div className="page-header">

        <h1>Job Matcher 💼</h1>

        <p>
          Compare your resume with a job description
          and find missing skills.
        </p>

      </div>

      <div className="content-card">

        <textarea
          placeholder="Paste Job Description Here..."
          value={jobDescription}
          onChange={(e) =>
            setJobDescription(e.target.value)
          }
          rows="10"
          style={{
            width: "100%",
            padding: "15px",
            borderRadius: "10px",
            border: "1px solid #ddd"
          }}
        />

        <br />
        <br />

        <button
          onClick={handleMatch}
          style={{
            background: "#2563eb",
            color: "white",
            padding: "12px 25px",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer"
          }}
        >
          Match Job
        </button>

      </div>

      {result && (

        <div
          className="content-card"
          style={{
            marginTop: "30px"
          }}
        >

          <h2>
            Match Score:
            {" "}
            {result.matchScore}%
          </h2>

          <br />

          <h3>
            Missing Skills
          </h3>

          <ul>

            {result.missingSkills.map(
              (skill, index) => (
                <li key={index}>
                  {skill}
                </li>
              )
            )}

          </ul>

        </div>

      )}

    </div>
  );
}

export default JobMatcher;
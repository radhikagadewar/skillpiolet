import { useState } from "react";

function MockInterview() {

  const [question] = useState(
    "What is React and why is it used?"
  );

  const [answer, setAnswer] = useState("");

  const [feedback, setFeedback] = useState("");

  const submitAnswer = () => {

    if (!answer.trim()) {
      alert("Please enter your answer");
      return;
    }

    setFeedback(
      "✅ Good Answer! You explained React correctly. Try mentioning Virtual DOM, Components, and State Management for a stronger answer."
    );

  };

  return (
    <div className="page-container">

      <div className="page-header">

        <h1>Mock Interview 🎤</h1>

        <p>
          Practice interview questions and improve
          your communication skills.
        </p>

      </div>

      <div className="content-card">

        <h2>
          Question:
        </h2>

        <p
          style={{
            fontSize: "18px",
            marginTop: "10px",
            marginBottom: "20px"
          }}
        >
          {question}
        </p>

        <textarea
          rows="8"
          placeholder="Type your answer here..."
          value={answer}
          onChange={(e) =>
            setAnswer(e.target.value)
          }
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
          onClick={submitAnswer}
          style={{
            background: "#2563eb",
            color: "white",
            border: "none",
            padding: "12px 25px",
            borderRadius: "10px",
            cursor: "pointer"
          }}
        >
          Submit Answer
        </button>

      </div>

      {feedback && (

        <div
          className="content-card"
          style={{
            marginTop: "30px"
          }}
        >

          <h2>
            AI Feedback
          </h2>

          <p
            style={{
              marginTop: "15px",
              lineHeight: "1.7"
            }}
          >
            {feedback}
          </p>

        </div>

      )}

    </div>
  );
}

export default MockInterview;
import { useState } from "react";

function CareerRoadmap() {
  const [goal, setGoal] = useState("");

  return (
    <div className="roadmap-page">

      <h1>Career Roadmap 🚀</h1>

      <div className="roadmap-box">
        <input
          type="text"
          placeholder="Enter Career Goal"
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
        />

        <button>
          Generate Roadmap
        </button>
      </div>

      <div className="roadmap-result">

        <div className="roadmap-card">
          <h3>Month 1</h3>
          <p>HTML & CSS</p>
        </div>

        <div className="roadmap-card">
          <h3>Month 2</h3>
          <p>JavaScript</p>
        </div>

        <div className="roadmap-card">
          <h3>Month 3</h3>
          <p>React</p>
        </div>

        <div className="roadmap-card">
          <h3>Month 4</h3>
          <p>Node.js</p>
        </div>

        <div className="roadmap-card">
          <h3>Month 5</h3>
          <p>MongoDB</p>
        </div>

        <div className="roadmap-card">
          <h3>Month 6</h3>
          <p>Projects & Interview Prep</p>
        </div>

      </div>

    </div>
  );
}

export default CareerRoadmap;
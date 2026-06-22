import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div
      style={{
        width: "240px",
        background: "#1e293b",
        padding: "25px",
      }}
    >
      <h2 style={{ color: "white" }}>
        SkillPilot
      </h2>

      <Link to="/dashboard">Dashboard</Link>
      <br />
      <Link to="/resume">Resume</Link>
      <br />
      <Link to="/job-match">Jobs</Link>
      <br />
      <Link to="/roadmap">Roadmap</Link>
      <br />
      <Link to="/interview">Interview</Link>
    </div>
  );
}

export default Sidebar;
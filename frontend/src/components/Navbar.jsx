import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        SkillPilot AI 🚀
      </div>

      <div className="nav-links">

        <Link to="/">
          Home
        </Link>

        <Link to="/dashboard">
          Dashboard
        </Link>

        <Link to="/resume">
          Resume Analyzer
        </Link>

        <Link to="/job-match">
          Job Matcher
        </Link>

        <Link to="/roadmap">
          Roadmap
        </Link>

        <Link to="/interview">
          Interview
        </Link>

      </div>

      <div className="nav-buttons">

        <Link
          to="/login"
          className="login-btn"
        >
          Login
        </Link>

        <Link
          to="/register"
          className="register-btn"
        >
          Register
        </Link>

      </div>

    </nav>
  );
}

export default Navbar;
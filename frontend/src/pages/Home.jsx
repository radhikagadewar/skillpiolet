import Navbar from "../components/Navbar";

function Home() {
  return (
    <>
      <Navbar />

      <div className="hero">

        <div className="hero-content">

          <h1>
            SkillPilot AI 🚀
          </h1>

          <h2>
            Your Personal Career Copilot
          </h2>

          <p>
            Analyze your Resume, Match Jobs,
            Generate AI Career Roadmaps,
            Practice Mock Interviews and
            become industry ready.
          </p>

          <div className="hero-buttons">

            <button className="primary-btn">
              Get Started
            </button>

            <button className="secondary-btn">
              Learn More
            </button>

          </div>

        </div>

      </div>

      <section className="features">

        <h2>Why Choose SkillPilot AI?</h2>

        <div className="feature-cards">

          <div className="feature-card">
            <h3>📄 Resume Analyzer</h3>
            <p>
              Upload your resume and get
              AI-powered feedback instantly.
            </p>
          </div>

          <div className="feature-card">
            <h3>💼 Job Matcher</h3>
            <p>
              Compare your profile with
              job descriptions and identify
              missing skills.
            </p>
          </div>

          <div className="feature-card">
            <h3>🗺 Career Roadmap</h3>
            <p>
              Generate a personalized
              learning path for your dream role.
            </p>
          </div>

          <div className="feature-card">
            <h3>🎤 Mock Interview</h3>
            <p>
              Practice technical interviews
              and receive instant feedback.
            </p>
          </div>

        </div>

      </section>
    </>
  );
}

export default Home;
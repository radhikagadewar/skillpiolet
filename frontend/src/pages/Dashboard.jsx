import Sidebar from "../components/Sidebar";
import ScoreCard from "../components/ScoreCard";

function Dashboard() {
  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: "#f4f7fc",
      }}
    >
      <Sidebar />

      <div
        style={{
          flex: 1,
          padding: "40px",
        }}
      >
        <h1
          style={{
            color: "#2563eb",
            marginBottom: "10px",
          }}
        >
          Dashboard 📊
        </h1>

        <p
          style={{
            color: "#64748b",
            marginBottom: "30px",
          }}
        >
          Welcome to SkillPilot AI
        </p>

        <div
          style={{
            display: "flex",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          <ScoreCard
            title="Resume Score"
            score={85}
          />

          <ScoreCard
            title="Job Readiness"
            score={78}
          />

          <ScoreCard
            title="Interview Score"
            score={90}
          />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
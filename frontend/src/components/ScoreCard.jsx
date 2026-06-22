function ScoreCard({ title, score }) {
  return (
    <div
      style={{
        background: "white",
        padding: "25px",
        width: "250px",
        borderRadius: "15px",
        textAlign: "center",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
      }}
    >
      <h3>{title}</h3>

      <h1
        style={{
          color: "#2563eb",
          marginTop: "10px",
        }}
      >
        {score}%
      </h1>
    </div>
  );
}

export default ScoreCard;
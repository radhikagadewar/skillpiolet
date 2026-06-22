function ResumeCard({
  score,
  skills,
  suggestions
}) {
  return (
    <div>

      <h2>Resume Analysis</h2>

      <h3>Score : {score}%</h3>

      <h3>Skills</h3>

      <ul>
        {skills.map((skill, index) => (
          <li key={index}>
            {skill}
          </li>
        ))}
      </ul>

      <h3>Suggestions</h3>

      <ul>
        {suggestions.map((item, index) => (
          <li key={index}>
            {item}
          </li>
        ))}
      </ul>

    </div>
  );
}

export default ResumeCard;
function SkillCard({ icon, title, description }) {
  return (
    <div className="skill-card">
      <h3>{icon} {title}</h3>
      <p>{description}</p>
    </div>
  );
}

export default SkillCard;
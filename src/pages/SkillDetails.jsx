import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";

function SkillDetails() {

  const { skillName } = useParams();
  
const handleStartLearning = () => {
  const enrolledSkills =
    JSON.parse(localStorage.getItem("enrolledSkills")) || [];

  if (enrolledSkills.includes(skillName)) {
    alert("You have already enrolled in this skill!");
    return;
  }

  enrolledSkills.push(skillName);

  localStorage.setItem(
    "enrolledSkills",
    JSON.stringify(enrolledSkills)
  );

  alert(`You successfully enrolled in ${skillName}!`);
};
  return (
    <>
      <Navbar />

      <div className="skill-details-container">

        <h1>{skillName}</h1>

       <p>
  Improve your knowledge of {skillName} with practical learning
  and hands-on experience.
</p>

<h2>What You Will Learn</h2>

<ul>
  <li>Basic concepts of {skillName}</li>
  <li>Important tools and technologies</li>
  <li>Practical implementation</li>
  <li>Real-world project development</li>
</ul>

<button onClick={handleStartLearning}>
  Start Learning
</button>

      </div>
    </>
  );
}

export default SkillDetails;
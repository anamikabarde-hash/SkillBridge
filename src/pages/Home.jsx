import Navbar from "../components/Navbar";
import SkillCard from "../components/SkillCard";

import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function Home() {
  const navigate = useNavigate();
    const skills = [
  {
    id: 1,
    icon: "☕",
    title: "Java Development",
    description: "Learn Java, OOP and Spring Boot."
  },
  {
    id: 2,
    icon: "⚛️",
    title: "React Development",
    description: "Build modern frontend applications."
  },
  {
    id: 3,
    icon: "🎨",
    title: "UI/UX Design",
    description: "Learn creative design and user experience."
  },
  {
    id: 4,
    icon: "🐍",
    title: "Python",
    description: "Explore programming with Python."
  },
  {
    id: 5,
    icon: "📊",
    title: "Data Science",
    description: "Learn data analysis and visualization."
  },
  {
    id: 6,
    icon: "🖌️",
    title: "Graphic Design",
    description: "Develop your creative design skills."
  }
];
const [searchTerm, setSearchTerm] = useState("");
useEffect(() => {
  const elements = document.querySelectorAll(
    ".hero-content, .section-heading, .skill-card, .step-card"
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
    }
  );

  elements.forEach((element) => {
    element.classList.add("reveal");
    observer.observe(element);
  });

  return () => observer.disconnect();
}, []);

const filteredSkills = skills.filter((skill) =>
  skill.title.toLowerCase().includes(searchTerm.toLowerCase())
);
  return (
    <>
      <Navbar />

      <section className="hero">

        <div className="hero-content">

          <h1>
            Share Your Skills.
            <br />
            <span>Learn Something New.</span>
          </h1>

          <p>
            Connect with people, exchange knowledge,
            and grow together. Teach what you know
            and learn what you love.
          </p>

          <div className="hero-buttons">
  <button onClick={() => navigate("/explore-skills")}>
    Start Learning
  </button>

  <button onClick={() => navigate("/explore-skills")}>
    Explore Skills
  </button>
</div>

        </div>

      </section>

      <section className="skills-section">

  <div className="section-heading">
    <h2>Explore Popular Skills</h2>
    <p>Discover skills you want to learn from our community.</p>
  </div>

<div className="search-box">
  <input
    type="text"
    placeholder="Search skills... (Java, React, Python)"
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
  />
</div>
  <div className="skills-container">

    {filteredSkills.map((skill) => (
      <SkillCard
        key={skill.id}
        icon={skill.icon}
        title={skill.title}
        description={skill.description}
      />
    ))}

  </div>
  {filteredSkills.length === 0 && (
  <p className="no-results">
    No skills found. Try another search!
  </p>
)}

</section>
        <section className="how-section">

  <div className="section-heading">
    <h2>How SkillBridge Works</h2>
    <p>Start your skill exchange journey in three simple steps.</p>
  </div>

  <div className="steps-container">

    <div className="step-card">
      <div className="step-number">01</div>
      <h3>Create Your Profile</h3>
      <p>
        Add the skills you can teach and the skills
        you want to learn.
      </p>
    </div>

    <div className="step-card">
      <div className="step-number">02</div>
      <h3>Find Your Partner</h3>
      <p>
        Discover people who have the skills
        you want to learn.
      </p>
    </div>

    <div className="step-card">
      <div className="step-number">03</div>
      <h3>Exchange Skills</h3>
      <p>
        Connect with others and learn
        something new together.
      </p>
    </div>

  </div>

</section>
    </>
  );
}

export default Home;
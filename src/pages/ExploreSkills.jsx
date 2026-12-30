import Navbar from "../components/Navbar";
import { useState } from "react";
import { Link } from "react-router-dom";


function ExploreSkills() {
    const [search, setSearch] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");

  const skills = [
  { name: "Java Development", category: "Programming" },
  { name: "React Development", category: "Frontend" },
  { name: "Python", category: "Programming" },
  { name: "UI/UX Design", category: "Design" },
  { name: "Web Development", category: "Frontend" },
  { name: "SQL", category: "Database" },
  { name: "Spring Boot", category: "Backend" }
];
 const filteredSkills = skills.filter((skill) => {
  const matchesSearch = skill.name
    .toLowerCase()
    .includes(search.toLowerCase());

  const matchesCategory =
    selectedCategory === "All" ||
    skill.category === selectedCategory;

  return matchesSearch && matchesCategory;
});
  return (
    <>
      <Navbar />

     <div className="explore-container reveal">
        <h1 className="reveal">Explore Skills</h1>
        <input
  type="text"
  placeholder="Search skills..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  className="search-input reveal"
/>

        <p>Discover skills and learn something new!</p>
        <div className="category-buttons reveal">
        
        

  {["All", "Programming", "Frontend", "Backend", "Database", "Design"].map((category) => (
    <button
  key={category}
  className={selectedCategory === category ? "active-category" : ""}
  onClick={() => setSelectedCategory(category)}
>
  {category}
</button>
  ))}

</div>

        <div className="skills-list">
            {filteredSkills.length === 0 && (
  <p className="no-skills">
    No skills found! Try another search.
  </p>
)}
           

         {filteredSkills.map((skill, index) => (
            <div className="skill-card reveal" key={index}>
              <h3>{skill.name}</h3>
             <Link to={`/skill/${encodeURIComponent(skill.name)}`}>
  View Details
</Link>
            </div>
          ))}

        </div>

      </div>
    </>
  );
}

export default ExploreSkills;
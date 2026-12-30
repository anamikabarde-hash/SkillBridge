import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

const API_URL = "https://skillbridge-production-0f3c45c1.up.railway.app";

function Dashboard() {
  const [teachingSkills, setTeachingSkills] = useState(() => {
    const user = JSON.parse(localStorage.getItem("loggedInUser"));
    return user?.teachSkills || [];
  });

  useEffect(() => {
    localStorage.setItem("teachingSkills", JSON.stringify(teachingSkills));
  }, [teachingSkills]);

  const handleAddTeachingSkill = async () => {
    const skill = prompt("Enter a skill you can teach:");

    if (skill && skill.trim()) {
      const user = JSON.parse(localStorage.getItem("loggedInUser"));

      if (!user || !user.id) {
        alert("Please login again!");
        return;
      }

      const updatedSkills = [...teachingSkills, skill.trim()];

      try {
        const response = await fetch(
          `${API_URL}/api/users/${user.id}/teaching-skills`,
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify(updatedSkills)
          }
        );

        const data = await response.json();

        if (!response.ok) {
          alert(data.message || "Unable to update skills!");
          return;
        }

        setTeachingSkills(data.teachSkills);
        localStorage.setItem("loggedInUser", JSON.stringify(data));

        alert("Teaching Skill Added Successfully! 🎉");
      } catch (error) {
        alert("Backend connection failed!");
        console.error(error);
      }
    }
  };

  const [learningSkills, setLearningSkills] = useState(() => {
    const user = JSON.parse(localStorage.getItem("loggedInUser"));
    return user?.learnSkills || [];
  });

  useEffect(() => {
    localStorage.setItem("learningSkills", JSON.stringify(learningSkills));
  }, [learningSkills]);

  const handleAddLearningSkill = async () => {
    const skill = prompt("Enter a skill you want to learn:");

    if (skill && skill.trim()) {
      const user = JSON.parse(localStorage.getItem("loggedInUser"));

      if (!user || !user.id) {
        alert("Please login again!");
        return;
      }

      const updatedSkills = [...learningSkills, skill.trim()];

      try {
        const response = await fetch(
          `${API_URL}/api/users/${user.id}/learning-skills`,
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify(updatedSkills)
          }
        );

        const data = await response.json();

        if (!response.ok) {
          alert(data.message || "Unable to update learning skills!");
          return;
        }

        setLearningSkills(data.learnSkills);
        localStorage.setItem("loggedInUser", JSON.stringify(data));

        alert("Learning Skill Added Successfully! 🎉");
      } catch (error) {
        alert("Backend connection failed!");
        console.error(error);
      }
    }
  };

  const [enrolledSkills, setEnrolledSkills] = useState(() => {
    return JSON.parse(localStorage.getItem("enrolledSkills")) || [];
  });

  useEffect(() => {
    localStorage.setItem("enrolledSkills", JSON.stringify(enrolledSkills));
  }, [enrolledSkills]);

  const [skillProgress, setSkillProgress] = useState(() => {
    return JSON.parse(localStorage.getItem("skillProgress")) || {};
  });

  useEffect(() => {
    localStorage.setItem("skillProgress", JSON.stringify(skillProgress));
  }, [skillProgress]);

  const handleUpdateProgress = (skill) => {
    const currentProgress = skillProgress[skill] || 0;

    if (currentProgress >= 100) {
      alert("You have completed this skill! 🎉");
      return;
    }

    const newProgress = Math.min(currentProgress + 10, 100);

    setSkillProgress({
      ...skillProgress,
      [skill]: newProgress
    });
  };

  return (
    <>
      <Navbar />

      <div className="dashboard-container">
        {/* Welcome Section */}

        <div className="dashboard-welcome reveal">
          <div>
            <h1>Welcome to SkillBridge! 👋</h1>
            <p>
              Learn new skills, share your knowledge and grow together.
            </p>
          </div>

          <Link to="/profile" className="profile-btn">
            My Profile
          </Link>
        </div>

        {/* Statistics Section */}

        <div className="dashboard-stats reveal">
          <div className="stat-card">
            <h2>{teachingSkills.length}</h2>
            <p>Skills Offered</p>
          </div>

          <div className="stat-card">
            <h2>{learningSkills.length}</h2>
            <p>Skills to Learn</p>
          </div>

          <div className="stat-card">
            <h2>0</h2>
            <p>Active Exchanges</p>
          </div>

          <div className="stat-card">
            <h2>
              {
                Object.values(skillProgress).filter(
                  (progress) => progress === 100
                ).length
              }
            </h2>
            <p>Completed Skills</p>
          </div>
        </div>

        {/* My Skills Section */}

        <div className="dashboard-section reveal">
          <h2>My Skills</h2>
          <p>Manage the skills you want to teach and learn.</p>

          <div className="dashboard-actions">
            <div className="action-card">
              <h3>🎓 Skills I Can Teach</h3>
              <p>Share your knowledge with other learners.</p>

              <button onClick={handleAddTeachingSkill}>
                Add Teaching Skills
              </button>

              <div className="skill-list">
                {teachingSkills.map((skill, index) => (
                  <p key={index}>
                    🎓 {skill}

                    <button
                      onClick={async () => {
                        const user = JSON.parse(
                          localStorage.getItem("loggedInUser")
                        );

                        const updatedSkills = teachingSkills.filter(
                          (_, i) => i !== index
                        );

                        try {
                          const response = await fetch(
                            `${API_URL}/api/users/${user.id}/teaching-skills`,
                            {
                              method: "PUT",
                              headers: {
                                "Content-Type": "application/json"
                              },
                              body: JSON.stringify(updatedSkills)
                            }
                          );

                          const data = await response.json();

                          if (!response.ok) {
                            alert(data.message || "Unable to delete skill!");
                            return;
                          }

                          setTeachingSkills(data.teachSkills);

                          localStorage.setItem(
                            "loggedInUser",
                            JSON.stringify(data)
                          );

                          alert("Teaching Skill Deleted Successfully!");
                        } catch (error) {
                          alert("Backend connection failed!");
                          console.error(error);
                        }
                      }}
                    >
                      ×
                    </button>
                  </p>
                ))}
              </div>
            </div>

            <div className="action-card">
              <h3>📚 Skills I Want to Learn</h3>
              <p>Discover new skills and improve yourself.</p>

              <button onClick={handleAddLearningSkill}>
                Add Learning Skills
              </button>

              <div className="skill-list">
                {learningSkills.map((skill, index) => (
                  <p key={index}>
                    📚 {skill}

                    <button
                      onClick={async () => {
                        const user = JSON.parse(
                          localStorage.getItem("loggedInUser")
                        );

                        const updatedSkills = learningSkills.filter(
                          (_, i) => i !== index
                        );

                        try {
                          const response = await fetch(
                            `${API_URL}/api/users/${user.id}/learning-skills`,
                            {
                              method: "PUT",
                              headers: {
                                "Content-Type": "application/json"
                              },
                              body: JSON.stringify(updatedSkills)
                            }
                          );

                          const data = await response.json();

                          if (!response.ok) {
                            alert(
                              data.message ||
                                "Unable to delete learning skill!"
                            );
                            return;
                          }

                          setLearningSkills(data.learnSkills);

                          localStorage.setItem(
                            "loggedInUser",
                            JSON.stringify(data)
                          );

                          alert("Learning Skill Deleted Successfully!");
                        } catch (error) {
                          alert("Backend connection failed!");
                          console.error(error);
                        }
                      }}
                    >
                      ×
                    </button>
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Enrolled Skills Section */}

        <div className="dashboard-section reveal">
          <h2>🚀 My Enrolled Skills</h2>
          <p>Skills you have started learning.</p>

          <div className="progress-container">
            {enrolledSkills.length === 0 ? (
              <p>You haven't enrolled in any skill yet.</p>
            ) : (
              enrolledSkills.map((skill, index) => (
                <div className="progress-card" key={index}>
                  <h3>📚 {skill}</h3>

                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{
                        width: `${skillProgress[skill] || 0}%`
                      }}
                    ></div>
                  </div>

                  <p>{skillProgress[skill] || 0}% Completed</p>

                  <button onClick={() => handleUpdateProgress(skill)}>
                    Update Progress +10%
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Completed Skills Section */}

        <div className="dashboard-section reveal">
          <h2>🏆 My Completed Skills</h2>
          <p>Congratulations on your learning achievements!</p>

          <div className="skill-list">
            {Object.entries(skillProgress).filter(
              ([skill, progress]) => progress === 100
            ).length === 0 ? (
              <p>No completed skills yet. Keep learning! 🚀</p>
            ) : (
              Object.entries(skillProgress)
                .filter(([skill, progress]) => progress === 100)
                .map(([skill], index) => (
                  <p key={index}>
                    🏆 {skill} - Completed!
                  </p>
                ))
            )}
          </div>
        </div>

        {/* Recommended Skills */}

        <div className="dashboard-section reveal">
          <h2>Explore Popular Skills</h2>
          <p>Find something new to learn today!</p>

          <div className="recommended-container">
            <div className="recommended-card">
              <h3>☕ Java Development</h3>
              <p>Learn Java, OOP and Spring Boot.</p>
            </div>

            <div className="recommended-card">
              <h3>⚛️ React Development</h3>
              <p>Learn modern frontend development.</p>
            </div>

            <div className="recommended-card">
              <h3>🐍 Python</h3>
              <p>Explore Python programming.</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Dashboard;
import { useState } from "react";
import Navbar from "../components/Navbar";
import { Link, useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    teachSkills: "",
    learnSkills: ""
  });

  const API_URL = "https://skillbridge-production-0f3c45c1.up.railway.app";

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.name.trim().length < 3) {
      alert("Name must contain at least 3 characters!");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      alert("Please enter a valid email!");
      return;
    }

    if (formData.password.length < 8) {
      alert("Password must contain at least 8 characters!");
      return;
    }

    if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
      alert("Password must contain uppercase, lowercase and number!");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    if (!/[!@#$%^&*(),.?":{}|<>]/.test(formData.password)) {
      alert("Password must contain at least one special character!");
      return;
    }

    try {
      // Step 1: Register user
      const response = await fetch(
        `${API_URL}/api/users/register`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            password: formData.password,

            teachSkills: formData.teachSkills
              .split(",")
              .map(skill => skill.trim())
              .filter(skill => skill !== ""),

            learnSkills: formData.learnSkills
              .split(",")
              .map(skill => skill.trim())
              .filter(skill => skill !== "")
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Registration failed!");
        return;
      }

      // Step 2: Automatically login after registration
      const loginResponse = await fetch(
        `${API_URL}/api/users/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email: formData.email,
            password: formData.password
          })
        }
      );

      const loginData = await loginResponse.json();

      if (!loginResponse.ok) {
        alert("Registration successful! Please login manually.");
        navigate("/login");
        return;
      }

      // Step 3: Save logged-in user
      const userData = loginData.user || loginData;

      localStorage.setItem(
        "loggedInUser",
        JSON.stringify(userData)
      );

      // Step 4: Redirect to Dashboard
      alert("Registration Successful! Welcome to SkillBridge.");

      navigate("/dashboard");

    } catch (error) {
      console.error("Registration Error:", error);
      alert("Unable to connect to server. Please try again!");
    }
  };

  return (
    <>
      <Navbar />

      <div className="register-container">
        <div className="register-box">

          <h1>Create Your Account</h1>

          <p>Join SkillBridge and start exchanging skills!</p>

          <form onSubmit={handleSubmit}>

            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>

              <div className="password-field">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Create password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />

                <span onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? "🙈" : "👁"}
                </span>
              </div>
            </div>

            <div className="form-group">
              <label>Confirm Password</label>

              <div className="password-field">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  placeholder="Confirm password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                />

                <span onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                  {showConfirmPassword ? "🙈" : "👁"}
                </span>
              </div>
            </div>

            <div className="form-group">
              <label>Skills You Can Teach</label>
              <input
                type="text"
                name="teachSkills"
                placeholder="e.g. Java, Python, HTML"
                value={formData.teachSkills}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Skills You Want To Learn</label>
              <input
                type="text"
                name="learnSkills"
                placeholder="e.g. React, Spring Boot"
                value={formData.learnSkills}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="register-btn">
              Create Account
            </button>

          </form>

          <p className="login-text">
            Already have an account? <Link to="/login">Login</Link>
          </p>

        </div>
      </div>
    </>
  );
}

export default Register;
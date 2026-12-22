import { Link, useNavigate, useLocation } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();
  const location = useLocation();

  const isLoggedIn = Boolean(
    localStorage.getItem("loggedInUser")
  );

  const handleLogout = () => {

    localStorage.removeItem("loggedInUser");

    alert("Logged out successfully!");

    navigate("/login");
  };

  return (
    <nav className="navbar">

      <Link to="/" className="logo">
        Skill<span>Bridge</span>
      </Link>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/explore-skills">Explore Skills</Link></li>
        <li>How It Works</li>
        <li>About</li>
      </ul>

      <div className="nav-buttons">

        {isLoggedIn ? (
          <button className="login-btn" onClick={handleLogout}>
            Logout
          </button>
        ) : (
          <>
            <Link to="/login" className="login-btn">
              Login
            </Link>

            <Link to="/register" className="signup-btn">
              Get Started
            </Link>
          </>
        )}

      </div>

    </nav>
  );
}

export default Navbar;
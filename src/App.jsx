import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import ExploreSkills from "./pages/ExploreSkills";
import SkillDetails from "./pages/SkillDetails";

import ProtectedRoute from "./components/ProtectedRoute";
import ScrollReveal from "./components/ScrollReveal";

function App() {
  return (
    <BrowserRouter>
      <ScrollReveal />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route path="/explore-skills" element={<ExploreSkills />} />
        <Route path="/skill/:skillName" element={<SkillDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
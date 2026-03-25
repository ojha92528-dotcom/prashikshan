import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import Header from "../components/Header";

const StudentDashboard = ({ darkMode, setDarkMode }) => {

  const [internships, setInternships] = useState([]);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  useEffect(() => {
    fetchInternships();
  }, []);

  const fetchInternships = async () => {
    try {
      const res = await API.get("/student/dashboard");
      setInternships(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load internships");
    }
  };

  const applyInternship = async (id) => {
    try {
      await API.post(`/student/apply/${id}`);
      setMessage("Applied successfully!");
    } catch (err) {
      alert("Failed to apply");
    }
  };

  return (
    <>
      <Header
  role="student"
  onLogout={logout}
  darkMode={darkMode}
  setDarkMode={setDarkMode}
/>

      <div className="dashboard-content">

  <div className="top-bar">
    <button
      className="profile-btn"
      onClick={() => navigate("/student/profile")}
    >
      My Profile
    </button>
  </div>

  <div className="internship-grid">
    {internships.map((i) => (
      <div key={i._id} className="internship-card">

        <h3 className="internship-title">{i.title}</h3>

        <p className="internship-desc">{i.description}</p>

        <div className="internship-info">
          <p><strong>Skills:</strong> {i.skillsRequired}</p>
          <p><strong>Duration:</strong> {i.duration}</p>
        </div>

        <button
          className="apply-btn"
          onClick={() => applyInternship(i._id)}
        >
          Apply Now
        </button>

      </div>
    ))}
  </div>
</div>

    </>
  );
};

export default StudentDashboard;

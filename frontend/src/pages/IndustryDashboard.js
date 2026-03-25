import React, { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";

const IndustryDashboard = ({ darkMode, setDarkMode }) => {
  const [internships, setInternships] = useState([]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [skillsRequired, setSkillsRequired] = useState("");
  const [duration, setDuration] = useState("");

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
      const res = await API.get("/industry/internships");
      setInternships(res.data);
    } catch {
      alert("Failed to load internships");
    }
  };

  const createInternship = async () => {
    if (!title || !description || !skillsRequired || !duration) {
      alert("Please fill all fields");
      return;
    }

    try {
      await API.post("/industry/internships", {
        title,
        description,
        skillsRequired,
        duration,
      });

      alert("Internship created successfully");

      setTitle("");
      setDescription("");
      setSkillsRequired("");
      setDuration("");

      fetchInternships();
    } catch {
      alert("Failed to create internship");
    }
  };

  return (
    <>
      <Header
        role="industry"
        onLogout={logout}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <div className="industry-wrapper">
        <div className="industry-grid">

          {/* CREATE INTERNSHIP */}
          <div className="create-card">
            <h2>Create Internship</h2>

            <input
              type="text"
              placeholder="Internship Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <input
              type="text"
              placeholder="Duration (e.g. 3 Months)"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
            />

            <input
              type="text"
              placeholder="Required Skills"
              value={skillsRequired}
              onChange={(e) => setSkillsRequired(e.target.value)}
            />

            <textarea
              placeholder="Internship Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            <button className="primary-btn" onClick={createInternship}>
              Create Internship
            </button>
          </div>

          {/* INTERNSHIPS LIST */}
          <div className="internship-section">
            <h2>Your Internships</h2>

            <div className="internship-grid">
              {internships.map((i) => (
                <div key={i._id} className="internship-card">
                  <h3>{i.title}</h3>
                  <p>{i.description}</p>

                  <p><strong>Skills:</strong> {i.skillsRequired}</p>
                  <p><strong>Duration:</strong> {i.duration}</p>

                  <button
                    className="view-btn"
                    onClick={() =>
                      navigate(`/industry/applicants/${i._id}`)
                    }
                  >
                    View Applicants
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </>
  );
};

export default IndustryDashboard;

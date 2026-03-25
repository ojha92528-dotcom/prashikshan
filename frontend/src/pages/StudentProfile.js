import React, { useState } from "react";
import API from "../services/api";
import Header from "../components/Header";
import { useNavigate } from "react-router-dom";


const StudentProfile = ({ darkMode, setDarkMode }) => {

  const [profile, setProfile] = useState({
    bio: "",
    skills: "",
    education: "",
    experience: "",
    resumeLink: "",
  });

  const saveProfile = async () => {
    try {
      await API.put("/student/profile", profile);
      alert("Profile updated successfully");
    } catch {
      alert("Failed to update profile");
    }
  };
  const navigate = useNavigate();

const logout = () => {
  localStorage.clear();
  navigate("/");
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
    <div className="profile-card">
      <h2 className="profile-title">My Profile</h2>

      <div className="profile-grid">
        <div className="profile-group">
          <div className="section-heading bio">Short Bio</div>
          <textarea
            placeholder="Tell something about yourself"
            onChange={(e) =>
              setProfile({ ...profile, bio: e.target.value })
            }
          />
        </div>

        <div className="profile-group">
          <div className="section-heading skills">Skills</div>
          <input
            placeholder="React, Node, MongoDB"
            onChange={(e) =>
              setProfile({ ...profile, skills: e.target.value })
            }
          />
        </div>

        <div className="profile-group">
          <div className="section-heading skills">Skills</div>
          <input
            placeholder="MCA - MET Institute"
            onChange={(e) =>
              setProfile({ ...profile, education: e.target.value })
            }
          />
        </div>

        <div className="profile-group">
          <div className="section-heading experience">Experience</div>
          <input
            placeholder="Fresher / Internship experience"
            onChange={(e) =>
              setProfile({ ...profile, experience: e.target.value })
            }
          />
        </div>

        <div className="profile-group full">
          <div className="section-heading resume">Resume Link</div>
          <input
            placeholder="Google Drive / GitHub Resume Link"
            onChange={(e) =>
              setProfile({ ...profile, resumeLink: e.target.value })
            }
          />
        </div>
      </div>

      <button className="save-btn" onClick={saveProfile}>
        Save Profile
      </button>
    </div>
  </div>
</>

  );
};

export default StudentProfile;

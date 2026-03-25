import React from "react";
import "./Header.css";

const Header = ({ role, onLogout, darkMode, setDarkMode }) => {
  return (
    <div className={`app-header ${darkMode ? "dark" : ""}`}>
      <div>
        <h1>PRASHIKSHAN</h1>
        <p>Internship Management System</p>
      </div>

      <div style={{ display: "flex", gap: "10px" }}>
        <button
          className="theme-btn"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>

        {role && (
          <button className="logout-btn" onClick={onLogout}>
            Logout
          </button>
        )}
      </div>
    </div>
  );
};

export default Header;

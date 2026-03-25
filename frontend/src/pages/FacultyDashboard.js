import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import Header from "../components/Header";

const FacultyDashboard = ({ darkMode, setDarkMode }) => {
  const [applications, setApplications] = useState([]);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const res = await API.get("/faculty/applications");
      setApplications(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load faculty applications");
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await API.put(`/faculty/applications/${id}`, { status });
      setMessage(`Application ${status} successfully`);
      fetchApplications();
    } catch (err) {
      alert("Failed to update status");
    }
  };

  return (
    <>
      <Header
  role="faculty"
  onLogout={logout}
  darkMode={darkMode}
  setDarkMode={setDarkMode}
/>

      <div className="dashboard-content">
        {message && <p style={{ color: "green" }}>{message}</p>}

        {applications.length === 0 ? (
          <p>No applications found</p>
        ) : (
          applications.map((app) => (
            <div key={app._id} className="card">
              <h3>{app.internshipId?.title}</h3>

              <p><b>Student:</b> {app.studentId?.name}</p>
              <p><b>Email:</b> {app.studentId?.email}</p>

              <span className={`status ${app.status}`}>
                {app.status}
              </span>

              {app.status === "applied" && (
                <div style={{ marginTop: "10px" }}>
                  <button
                    className="approve-btn"
                    onClick={() => updateStatus(app._id, "approved")}
                  >
                    Approve
                  </button>

                  <button
                    className="reject-btn"
                    onClick={() => updateStatus(app._id, "rejected")}
                  >
                    Reject
                  </button>

                  <button
  className="apply-btn"
  onClick={() => navigate(`/faculty/student/${app.studentId._id}`)}
>
  View Profile
</button>

                </div>
              )}
            </div>
          ))
        )}
      </div>
    </>
  );
};

export default FacultyDashboard;

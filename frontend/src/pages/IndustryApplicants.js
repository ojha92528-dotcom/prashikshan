import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";
import Header from "../components/Header";

const IndustryApplicants = ({ darkMode, setDarkMode }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [applications, setApplications] = useState([]);

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  useEffect(() => {
    fetchApplicants();
  }, []);

  const fetchApplicants = async () => {
    try {
      const res = await API.get(`/industry/applications/${id}`);
      setApplications(res.data);
    } catch {
      alert("Failed to load applicants");
    }
  };

  const updateStatus = async (appId, status) => {
    try {
      await API.put(`/industry/applications/${appId}`, { status });
      fetchApplicants();
    } catch {
      alert("Failed to update status");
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

      <div className="applicants-wrapper">
        <h2>Applicants</h2>

        {applications.length === 0 ? (
          <p>No applicants yet</p>
        ) : (
          <div className="applicants-grid">
            {applications.map((app) => (
              <div key={app._id} className="applicant-card">
                <h3>{app.studentId?.name}</h3>
                <p><strong>Email:</strong> {app.studentId?.email}</p>
                <p><strong>Status:</strong> {app.status}</p>

                <div className="button-group">
                  <button
                    className="approve-btn"
                    onClick={() =>
                      updateStatus(app._id, "approved")
                    }
                  >
                    Approve
                  </button>

                  <button
                    className="reject-btn"
                    onClick={() =>
                      updateStatus(app._id, "rejected")
                    }
                  >
                    Reject
                  </button>

                  <button
                    className="view-btn"
                    onClick={() =>
                      navigate(`/faculty/student/${app.studentId?._id}`)
                    }
                  >
                    View Profile
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default IndustryApplicants;

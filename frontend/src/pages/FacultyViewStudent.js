import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";
import Header from "../components/Header";

const FacultyViewStudent = () => {
  const { id } = useParams();
  const [student, setStudent] = useState(null);

  useEffect(() => {
    API.get(`/faculty/student/${id}`).then((res) =>
      setStudent(res.data)
    );
  }, [id]);

  if (!student) return <p>Loading...</p>;

  return (
    <>
      <Header role="faculty" />
      <div className="dashboard-content">
        <div className="card">
          <h3>{student.name}</h3>
          <p><b>Email:</b> {student.email}</p>
          <p><b>Bio:</b> {student.bio}</p>
          <p><b>Skills:</b> {student.skills}</p>
          <p><b>Education:</b> {student.education}</p>
          <p><b>Experience:</b> {student.experience}</p>
          <a href={student.resumeLink} target="_blank">
            View Resume
          </a>
        </div>
      </div>
    </>
  );
};

export default FacultyViewStudent;

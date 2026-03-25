import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";

import Login from "./pages/Login";
import Register from "./pages/Register";
import StudentDashboard from "./pages/StudentDashboard";
import StudentProfile from "./pages/StudentProfile";
import FacultyDashboard from "./pages/FacultyDashboard";
import FacultyViewStudent from "./pages/FacultyViewStudent";
import IndustryDashboard from "./pages/IndustryDashboard";
import IndustryApplicants from "./pages/IndustryApplicants";


function App() {
  // ✅ Hooks INSIDE component
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.body.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
          <Login darkMode={darkMode} setDarkMode={setDarkMode} />
          }
      />
        <Route path="/prashikshan" element={<Login />} />
        <Route
          path="/register"
          element={
          <Register darkMode={darkMode} setDarkMode={setDarkMode} />
      }
      />

        <Route
          path="/student"
          element={
            <StudentDashboard
              darkMode={darkMode}
              setDarkMode={setDarkMode}
            />
          }
        />

        <Route
          path="/student/profile"
          element={
            <StudentProfile
              darkMode={darkMode}
              setDarkMode={setDarkMode}
            />
          }
        />

        <Route
          path="/faculty"
          element={
            <FacultyDashboard
              darkMode={darkMode}
              setDarkMode={setDarkMode}
            />
          }
        />

        <Route
          path="/faculty/student/:id"
          element={
            <FacultyViewStudent
              darkMode={darkMode}
              setDarkMode={setDarkMode}
            />
          }
        />

        <Route
          path="/industry"
          element={
            <IndustryDashboard
              darkMode={darkMode}
              setDarkMode={setDarkMode}
            />
          }
        />

        <Route
          path="/industry/applicants/:id"
          element={
          <IndustryApplicants
          darkMode={darkMode}
          setDarkMode={setDarkMode}
    />
  }
/>

      </Routes>
    </BrowserRouter>
  );
}

export default App;

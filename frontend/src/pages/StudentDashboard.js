import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import ProfileCard from "../components/ProfileCard";
import ResumeUpload from "../components/ResumeUpload";
import LogoutButton from "../components/LogoutButton";
import "../css/StudentDashboard.css";

function StudentDashboard() {
  const navigate = useNavigate();

  const student = JSON.parse(localStorage.getItem("student"));

  if (!student) {
    return (
      <h2 style={{ textAlign: "center", marginTop: "50px" }}>
        Please Login First
      </h2>
    );
  }

  return (
    <div>
      <Navbar />

      <div className="dashboard">

        {/* Left Panel */}
        <div className="left-panel">
          <ProfileCard student={student} />
        </div>

        {/* Right Panel */}
        <div className="right-panel">

          <ResumeUpload />

          {/* Available Jobs */}
          <div className="company-card">
            <h2>📋 Available Jobs</h2>

            <p>
              Click below to view all the jobs posted by companies and apply.
            </p>

            <button
              onClick={() => navigate("/available-jobs")}
            >
              View Available Jobs
            </button>
          </div>

          {/* Applied Companies */}
          <div className="company-card">

           <h2>🏢 Applied Companies</h2>

          <button onClick={() => navigate("/applied-companies")}>
          View Applied Companies
         </button>

</div>

          <LogoutButton />

        </div>

      </div>
    </div>
  );
}

export default StudentDashboard;

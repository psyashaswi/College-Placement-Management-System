import { useNavigate } from "react-router-dom";
import "../css/CompanyDashboard.css";

function CompanyDashboard() {

  const navigate = useNavigate();

  const company = JSON.parse(localStorage.getItem("company"));

  if (!company) {
    return (
      <h2 style={{ textAlign: "center", marginTop: "50px" }}>
        Please Login First
      </h2>
    );
  }

  return (
    <div className="company-dashboard">

      <h1 className="dashboard-title">
        🏢 Company Dashboard
      </h1>

      <div className="dashboard-container">

        <div className="company-profile">

          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="Company"
            className="company-logo"
          />

          <h2>{company.company_name}</h2>

          <p><strong>HR Name:</strong> {company.hr_name}</p>
          <p><strong>Email:</strong> {company.email}</p>
          <p><strong>Phone:</strong> {company.phone}</p>
          <p><strong>Location:</strong> {company.location}</p>

        </div>

        <div className="company-actions">

          <button onClick={() => navigate("/post-job")}>
            📢 Post Job
          </button>

          <button onClick={() => navigate("/view-jobs")}>
            📋 View Posted Jobs
          </button>

          <button onClick={() => navigate("/view-applicants")}>
            👨‍🎓 View Applicants
          </button>

          <button
            className="logout-btn"
            onClick={() => {
              localStorage.removeItem("company");
              navigate("/");
            }}
          >
            🚪 Logout
          </button>

        </div>

      </div>

    </div>
  );
}

export default CompanyDashboard;


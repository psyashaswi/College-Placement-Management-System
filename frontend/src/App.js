import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import StudentLogin from "./pages/StudentLogin";
import StudentDashboard from "./pages/StudentDashboard";
import StudentRegistration from "./pages/StudentRegistration";
import EditProfile from "./pages/EditProfile";
import CompanyLogin from "./pages/CompanyLogin";
import CompanyDashboard from "./pages/CompanyDashboard";
import PostJob from "./pages/PostJob";
import ViewJobs from "./pages/ViewJobs";
import AvailableJobs from "./pages/AvailableJobs";
import ViewApplicants from "./pages/ViewApplicants";
import AppliedCompanies from "./pages/AppliedCompanies";
import EditJob from "./pages/EditJob";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import ViewStudents from "./pages/ViewStudents";
import ViewCompanies from "./pages/ViewCompanies";
import ViewJobsAdmin from "./pages/ViewJobsAdmin";

import "./App.css";

function Home() {
  return (
    <div className="container">
      <h1>College Placement Management System</h1>
      <h4>Welcome Students</h4>

      <Link to="/student-login">
        <button>🎓 Student Login</button>
      </Link>

      <Link to="/student-registration">
        <button>📝 Student Registration</button>
      </Link>

      <Link to="/company-login">
        <button>🏢 Company Login</button>
      </Link>
 
      <Link to="/admin-login">
         <button>🛡️ Admin Login</button>
      </Link>

    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/student-login" element={<StudentLogin />} />

        <Route path="/student-registration" element={<StudentRegistration />} />

        <Route path="/student-dashboard" element={<StudentDashboard />} />

        <Route path="/edit-profile" element={<EditProfile />} />

        <Route path="/company-login" element={<CompanyLogin />} />

        <Route path="/company-dashboard" element={<CompanyDashboard />} />

        <Route path="/post-job" element={<PostJob />} />

        <Route path="/view-jobs" element={<ViewJobs />} />

        <Route path="/available-jobs" element={<AvailableJobs />} />

        <Route path="/view-applicants" element={<ViewApplicants />} />

        <Route path="/applied-companies" element={<AppliedCompanies />} />

        <Route path="/edit-job/:jobId" element={<EditJob />} />

        <Route path="/admin-login" element={<AdminLogin />} />

        <Route path="/admin-dashboard" element={<AdminDashboard />} /> 

        <Route path="/admin/students" element={<ViewStudents />} />

        <Route path="/admin/companies" element={<ViewCompanies />} />

        <Route path="/admin/jobs" element={<ViewJobsAdmin />} />



      </Routes>
    </BrowserRouter>
  );
}

export default App;
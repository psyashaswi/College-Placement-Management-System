import { useState } from "react";
import axios from "axios";
import "../css/PostJob.css";

function PostJob() {

  const company = JSON.parse(localStorage.getItem("company"));

  const [jobRole, setJobRole] = useState("");
  const [packageName, setPackageName] = useState("");
  const [location, setLocation] = useState("");
  const [experience, setExperience] = useState("");
  const [eligibility, setEligibility] = useState("");
  const [lastDate, setLastDate] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/company/post-job/",
        {
          company_id: company.id,
          job_role: jobRole,
          package: packageName,
          location: location,
          experience: experience,   // ✅ IMPORTANT
          eligibility: eligibility,
          last_date: lastDate
        }
      );

      alert(response.data.message);

      // Clear form
      setJobRole("");
      setPackageName("");
      setLocation("");
      setExperience("");
      setEligibility("");
      setLastDate("");

    } catch (error) {
      alert("Failed to Post Job");
    }
  };

  return (
    <div className="post-job-container">

      <div className="post-job-card">

        <h2>📢 Post New Job</h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            placeholder="Job Role"
            value={jobRole}
            onChange={(e) => setJobRole(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Package"
            value={packageName}
            onChange={(e) => setPackageName(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            required
          />

          {/* ✅ EXPERIENCE FIELD ADDED */}
          <input
            type="text"
            placeholder="Experience (e.g. 0-1 years)"
            value={experience}
            onChange={(e) => setExperience(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Eligibility"
            value={eligibility}
            onChange={(e) => setEligibility(e.target.value)}
            required
          />

          <input
            type="date"
            value={lastDate}
            onChange={(e) => setLastDate(e.target.value)}
            required
          />

          <button type="submit">
            Post Job
          </button>

        </form>

      </div>

    </div>
  );
}

export default PostJob;
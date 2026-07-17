import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "../css/EditJob.css";

function EditJob() {

    const { jobId } = useParams();
    const navigate = useNavigate();

    const company = JSON.parse(localStorage.getItem("company"));

    const [job, setJob] = useState({
        job_role: "",
        package: "",
        location: "",
        experience: "",
        eligibility: "",
        last_date: ""
    });

    // Load job details
    useEffect(() => {
        fetchJob();
    }, []);

    const fetchJob = async () => {

        try {

            const response = await axios.get(
                `http://127.0.0.1:8000/company/jobs/${company.id}/`
            );

            const selectedJob = response.data.find(
                (j) => j.id === Number(jobId)
            );

            if (selectedJob) {
                setJob(selectedJob);
            }

        } catch (error) {
            alert("Failed to load job details");
        }

    };

    // Update Job
    const updateJob = async () => {

        try {

            const response = await axios.put(
                `http://127.0.0.1:8000/company/update-job/${jobId}/`,
                job
            );

            alert(response.data.message);

            navigate("/view-jobs");

        } catch (error) {

            alert("Failed to update job");

        }

    };

   return (
  <div className="edit-job-page">

    <div className="edit-job-card">

      <h2>Edit Job</h2>

      <div className="input-group">
        <label>Job Role</label>
        <input
          type="text"
          value={job.job_role}
          onChange={(e) =>
            setJob({ ...job, job_role: e.target.value })
          }
        />
      </div>

      <div className="input-group">
        <label>Package</label>
        <input
          type="text"
          value={job.package}
          onChange={(e) =>
            setJob({ ...job, package: e.target.value })
          }
        />
      </div>

      <div className="input-group">
        <label>Location</label>
        <input
          type="text"
          value={job.location}
          onChange={(e) =>
            setJob({ ...job, location: e.target.value })
          }
        />
      </div>

      <div className="input-group">
        <label>Experience</label>
        <input
          type="text"
          value={job.experience}
          onChange={(e) =>
            setJob({ ...job, experience: e.target.value })
          }
        />
      </div>

      <div className="input-group">
        <label>Eligibility</label>
        <input
          type="text"
          value={job.eligibility}
          onChange={(e) =>
            setJob({ ...job, eligibility: e.target.value })
          }
        />
      </div>

      <div className="input-group">
        <label>Last Date</label>
        <input
          type="date"
          value={job.last_date}
          onChange={(e) =>
            setJob({ ...job, last_date: e.target.value })
          }
        />
      </div>

      <button className="update-btn" onClick={updateJob}>
        Update Job
      </button>

    </div>

  </div>
);

}

export default EditJob;
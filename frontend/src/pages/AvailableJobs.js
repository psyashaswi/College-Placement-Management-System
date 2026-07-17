import { useEffect, useState } from "react";
import axios from "axios";
import "../css/AvailableJobs.css";

function AvailableJobs() {

    const [jobs, setJobs] = useState([]);

    const student = JSON.parse(localStorage.getItem("student"));

    useEffect(() => {
        fetchJobs();
    }, []);

    const fetchJobs = async () => {

        try {

            const response = await axios.get(
                "http://127.0.0.1:8000/company/jobs/"
            );

            setJobs(response.data);

        } catch (error) {
            alert("Failed to Load Jobs");
        }

    };

    // ---------------- APPLY JOB ----------------
    const applyJob = async (jobId) => {

        try {

            const response = await axios.post(
                "http://127.0.0.1:8000/company/apply-job/",
                {
                    student_id: student.id,
                    job_id: jobId
                }
            );

            alert(response.data.message);

        } catch (error) {

            if (error.response) {
                alert(error.response.data.message);
            } else {
                alert("Something went wrong");
            }

        }

    };

    return (

        <div className="available-jobs">

            <h1>📋 Available Jobs</h1>

            {
                jobs.length === 0 ?

                    <h3>No Jobs Available</h3>

                    :

                    jobs.map((job) => (

                        <div className="job-card" key={job.id}>

                            <h2>{job.company}</h2>

                            <p><b>Role :</b> {job.job_role}</p>

                            <p><b>Package :</b> {job.package}</p>

                            <p><b>Location :</b> {job.location}</p>

                            <p><b>Experience :</b> {job.experience}</p>

                            <p><b>Eligibility :</b> {job.eligibility}</p>

                            <p><b>Last Date :</b> {job.last_date}</p>

                            <button
                                className="apply-btn"
                                onClick={() => applyJob(job.id)}
                            >
                                Apply
                            </button>

                        </div>

                    ))
            }

        </div>

    );
}

export default AvailableJobs;


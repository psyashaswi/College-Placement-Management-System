import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../css/ViewJobs.css";

function ViewJobs() {

    const company = JSON.parse(localStorage.getItem("company"));
    const navigate = useNavigate();

    const [jobs, setJobs] = useState([]);

    useEffect(() => {
        fetchJobs();
    }, []);

    // Fetch Jobs
    const fetchJobs = async () => {

        try {

            const response = await axios.get(
                `http://127.0.0.1:8000/company/jobs/${company.id}/`
            );

            setJobs(response.data);

        } catch (error) {
            alert("Failed to load jobs");
        }

    };

    // Delete Job
    const deleteJob = async (jobId) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this job?"
        );

        if (!confirmDelete) return;

        try {

            const response = await axios.delete(
                `http://127.0.0.1:8000/company/delete-job/${jobId}/`
            );

            alert(response.data.message);

            fetchJobs();

        } catch (error) {

            alert("Failed to delete job");

        }

    };

    return (

        <div className="jobs-container">

            <h1>📋 Posted Jobs</h1>

            {
                jobs.length === 0 ?

                    <h3>No Jobs Posted Yet</h3>

                    :

                    jobs.map((job) => (

                        <div className="job-card" key={job.id}>

                            <h2>{job.job_role}</h2>

                            <p><b>Package :</b> {job.package}</p>

                            <p><b>Location :</b> {job.location}</p>

                            <p><b>Experience :</b> {job.experience}</p>

                            <p><b>Eligibility :</b> {job.eligibility}</p>

                            <p><b>Last Date :</b> {job.last_date}</p>

                            <div className="buttons">

                                <button
                                    className="edit-btn"
                                onClick={() => navigate(`/edit-job/${job.id}`)}
                                >
                                    ✏ Edit
                                </button>

                                <button
                                    className="delete-btn"
                                    onClick={() => deleteJob(job.id)}
                                >
                                    🗑 Delete
                                </button>

                            </div>

                        </div>

                    ))

            }

        </div>

    );

}

export default ViewJobs;
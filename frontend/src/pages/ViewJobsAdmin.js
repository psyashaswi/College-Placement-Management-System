import { useEffect, useState } from "react";
import axios from "axios";
import "../css/ViewJobsAdmin.css";

function ViewJobsAdmin() {

    const [jobs, setJobs] = useState([]);

    useEffect(() => {
        fetchJobs();
    }, []);

    const fetchJobs = async () => {

        try {

            const response = await axios.get(
                "http://127.0.0.1:8000/adminpanel/jobs/"
            );

            setJobs(response.data);

        } catch (error) {

            alert("Failed to load jobs");

        }

    };

    return (

        <div className="jobs-container">

            <h1>💼 All Posted Jobs</h1>

            {
                jobs.length === 0 ?

                    <h3>No Jobs Available</h3>

                    :

                    <table>

                        <thead>

                            <tr>
                                <th>ID</th>
                                <th>Company</th>
                                <th>Job Role</th>
                                <th>Package</th>
                                <th>Location</th>
                                <th>Experience</th>
                                <th>Eligibility</th>
                                <th>Last Date</th>
                            </tr>

                        </thead>

                        <tbody>

                            {
                                jobs.map((job) => (

                                    <tr key={job.id}>

                                        <td>{job.id}</td>
                                        <td>{job.company}</td>
                                        <td>{job.job_role}</td>
                                        <td>{job.package}</td>
                                        <td>{job.location}</td>
                                        <td>{job.experience}</td>
                                        <td>{job.eligibility}</td>
                                        <td>{job.last_date}</td>

                                    </tr>

                                ))
                            }

                        </tbody>

                    </table>

            }

        </div>

    );

}

export default ViewJobsAdmin;
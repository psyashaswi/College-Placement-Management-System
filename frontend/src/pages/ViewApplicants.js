import { useEffect, useState } from "react";
import axios from "axios";
import "../css/ViewApplicants.css";

function ViewApplicants() {

    const [applicants, setApplicants] = useState([]);

    const company = JSON.parse(localStorage.getItem("company"));

    useEffect(() => {
        fetchApplicants();
    }, []);

    // Fetch Applicants
    const fetchApplicants = async () => {
        try {

            const response = await axios.get(
                `http://127.0.0.1:8000/company/view-applicants/${company.id}/`
            );

            setApplicants(response.data);

        } catch (error) {
            alert("Failed to Load Applicants");
        }
    };

    // Update Status
    const updateStatus = async (applicationId, status) => {

        try {

            const response = await axios.post(
                "http://127.0.0.1:8000/company/update-status/",
                {
                    application_id: applicationId,
                    status: status
                }
            );

            alert(response.data.message);

            // Reload applicants after update
            fetchApplicants();

        } catch (error) {
            alert("Failed to update status");
            console.log(error);
        }
    };

    return (

        <div className="view-applicants">

            <h1>👨‍🎓 View Applicants</h1>

            {
                applicants.length === 0 ?

                    <h3>No Applicants Yet</h3>

                    :

                    applicants.map((applicant) => (

                        <div
                            className="applicant-card"
                            key={applicant.application_id}
                        >

                            <h2>{applicant.student_name}</h2>

                            <p><b>Email :</b> {applicant.email}</p>

                            <p><b>Mobile :</b> {applicant.mobile}</p>

                            <p><b>Course :</b> {applicant.course}</p>

                            <p><b>Applied For :</b> {applicant.job_role}</p>

                            <p><b>Experience :</b> {applicant.experience}</p>

                            <p><b>Package :</b> {applicant.package}</p>

                            <p><b>Location :</b> {applicant.location}</p>

                            <p><b>Status :</b> {applicant.status}</p>

                            <p>
                                <b>Resume :</b>{" "}
                                {
                                    applicant.resume ? (
                                        <a
                                            href={applicant.resume}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            📄 View Resume
                                        </a>
                                    ) : (
                                        "No Resume Uploaded"
                                    )
                                }
                            </p>

                            <button
                                onClick={() =>
                                    updateStatus(
                                        applicant.application_id,
                                        "Shortlisted"
                                    )
                                }
                            >
                                Shortlist
                            </button>

                            <button
                                onClick={() =>
                                    updateStatus(
                                        applicant.application_id,
                                        "Selected"
                                    )
                                }
                            >
                                Select
                            </button>

                            <button
                                onClick={() =>
                                    updateStatus(
                                        applicant.application_id,
                                        "Rejected"
                                    )
                                }
                            >
                                Reject
                            </button>

                        </div>

                    ))
            }

        </div>

    );
}

export default ViewApplicants;
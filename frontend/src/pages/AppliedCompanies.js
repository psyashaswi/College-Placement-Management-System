import { useEffect, useState } from "react";
import axios from "axios";
import "../css/AppliedCompanies.css";

function AppliedCompanies() {

    const [companies, setCompanies] = useState([]);

    const student = JSON.parse(localStorage.getItem("student"));

    useEffect(() => {
        fetchAppliedCompanies();
    }, []);

    const fetchAppliedCompanies = async () => {

        try {

            const response = await axios.get(
                `http://127.0.0.1:8000/company/applied-companies/${student.id}/`
            );

            setCompanies(response.data);

        } catch (error) {

            alert("Failed to Load Applied Companies");

        }

    };

    return (

        <div className="applied-companies">

            <h1>🏢 Applied Companies</h1>

            {
                companies.length === 0 ?

                    <h3>No Companies Applied Yet</h3>

                    :

                    companies.map((company, index) => (

                        <div className="company-card" key={index}>

                            <h2>{company.company}</h2>

                            <p><b>Role :</b> {company.job_role}</p>

                            <p><b>Package :</b> {company.package}</p>

                            <p><b>Location :</b> {company.location}</p>

                            <p><b>Status :</b> {company.status}</p>

                        </div>

                    ))
            }

        </div>

    );
}

export default AppliedCompanies;
import { useEffect, useState } from "react";
import axios from "axios";
import "../css/ViewCompanies.css";

function ViewCompanies() {

    const [companies, setCompanies] = useState([]);

    useEffect(() => {
        fetchCompanies();
    }, []);

    const fetchCompanies = async () => {

        try {

            const response = await axios.get(
                "http://127.0.0.1:8000/adminpanel/companies/"
            );

            setCompanies(response.data);

        } catch (error) {

            alert("Failed to load companies");

        }

    };

    return (

        <div className="companies-container">

            <h1>🏢 Registered Companies</h1>

            {
                companies.length === 0 ?

                    <h3>No Companies Found</h3>

                    :

                    <table>

                        <thead>

                            <tr>

                                <th>ID</th>
                                <th>Company Name</th>
                                <th>HR Name</th>
                                <th>Email</th>
                                <th>Phone</th>

                            </tr>

                        </thead>

                        <tbody>

                            {
                                companies.map((company) => (

                                    <tr key={company.id}>

                                        <td>{company.id}</td>
                                        <td>{company.company_name}</td>
                                        <td>{company.hr_name}</td>
                                        <td>{company.email}</td>
                                        <td>{company.phone}</td>

                                    </tr>

                                ))
                            }

                        </tbody>

                    </table>

            }

        </div>

    );

}

export default ViewCompanies;
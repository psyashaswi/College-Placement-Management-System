import { useEffect, useState } from "react";
import axios from "axios";
import "../css/ViewStudents.css";

function ViewStudents() {

    const [students, setStudents] = useState([]);

    useEffect(() => {
        fetchStudents();
    }, []);

    const fetchStudents = async () => {

        try {

            const response = await axios.get(
                "http://127.0.0.1:8000/adminpanel/students/"
            );

            setStudents(response.data);

        } catch (error) {

            alert("Failed to load students");

        }

    };

    return (

        <div className="students-container">

            <h1>👨‍🎓 Registered Students</h1>

            {
                students.length === 0 ?

                    <h3>No Students Found</h3>

                    :

                    <table>

                        <thead>

                            <tr>

                                <th>ID</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Course</th>
                                

                            </tr>

                        </thead>

                        <tbody>

                            {
                                students.map((student) => (

                                    <tr key={student.id}>

                                        <td>{student.id}</td>
                                        <td>{student.name}</td>
                                        <td>{student.email}</td>
                                        <td>{student.course}</td>
                                        

                                    </tr>

                                ))
                            }

                        </tbody>

                    </table>

            }

        </div>

    );

}

export default ViewStudents;
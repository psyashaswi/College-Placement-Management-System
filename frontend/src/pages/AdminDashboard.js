import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../css/AdminDashboard.css";

function AdminDashboard() {

    const navigate = useNavigate();

    const admin = JSON.parse(localStorage.getItem("admin"));

    const [stats, setStats] = useState({
        total_students: 0,
        total_companies: 0,
        total_jobs: 0,
        total_applications: 0
    });

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {

        try {

            const response = await axios.get(
                "http://127.0.0.1:8000/adminpanel/dashboard-stats/"
            );

            setStats(response.data);

        } catch (error) {
            console.log(error);
            alert("Failed to load dashboard statistics");
        }

    };

    if (!admin) {
        return <h2>Please Login First</h2>;
    }

    const logout = () => {
        localStorage.removeItem("admin");
        navigate("/");
    };

    return (

        <div className="admin-dashboard">

            <h1>🛡️ Admin Dashboard</h1>

            <h3>Welcome, {admin.username}</h3>

            <div className="stats-container">

                <div className="stat-card">
                    <h2>👨‍🎓 Students</h2>
                    <h1>{stats.total_students}</h1>
                </div>

                <div className="stat-card">
                    <h2>🏢 Companies</h2>
                    <h1>{stats.total_companies}</h1>
                </div>

                <div className="stat-card">
                    <h2>💼 Jobs</h2>
                    <h1>{stats.total_jobs}</h1>
                </div>

               

            </div>

            <div className="admin-buttons">

                <button onClick={() => navigate("/admin/students")}>
                    👨‍🎓 View Students
                </button>

                <button onClick={() => navigate("/admin/companies")}>
                    🏢 View Companies
                </button>

                <button onClick={() => navigate("/admin/jobs")}>
                    💼 View Jobs
                </button>

                

                <button
                    className="logout-btn"
                    onClick={logout}
                >
                    🚪 Logout
                </button>

            </div>

        </div>

    );

}

export default AdminDashboard;
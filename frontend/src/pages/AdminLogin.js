import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function AdminLogin() {

    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async () => {

        try {

            const response = await axios.post(
                "http://127.0.0.1:8000/adminpanel/login/",
                {
                    username,
                    password
                }
            );

            localStorage.setItem(
                "admin",
                JSON.stringify(response.data.admin)
            );

            alert(response.data.message);

            navigate("/admin-dashboard");

        } catch (error) {

            alert("Invalid Username or Password");

        }

    };

    return (

        <div className="login-container">

            <div className="login-card">

                <h1>🛡️ Admin Login</h1>

                <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />

                <br /><br />

                <input
                     
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                

                <br /><br />

                <button onClick={handleLogin}>
                    Login
                </button>

            </div>

        </div>

    );

}

export default AdminLogin;
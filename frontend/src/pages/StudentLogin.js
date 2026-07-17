import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

function StudentLogin() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/api/login/",
        {
          username: username,
          password: password,
        }
      );

      localStorage.setItem(
        "student",
        JSON.stringify(res.data.student)
      );

      alert(res.data.message);

      navigate("/student-dashboard");

    } catch (error) {
      alert("Invalid Username or Password");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>Student Login</h1>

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

        <button onClick={handleLogin}>Login</button>

        <br /><br />

        <Link to="/student-registration">
          New User? Register Here
        </Link>
      </div>
    </div>
  );
}

export default StudentLogin;
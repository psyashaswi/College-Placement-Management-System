import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function CompanyLogin() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleLogin = async (e) => {

    e.preventDefault();

    try {

      const res = await axios.post(
        "http://127.0.0.1:8000/company/login/",
        form
      );

      alert(res.data.message);

      localStorage.setItem(
        "company",
        JSON.stringify(res.data.company)
      );

      navigate("/company-dashboard");

    } catch (err) {

      alert("Invalid Email or Password");

    }
  };

  return (
    <div className="container">

      <h1>Company Login</h1>

      <form onSubmit={handleLogin}>

        <input
          type="email"
          name="email"
          placeholder="Company Email"
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          required
        />

        <br /><br />

        <button type="submit">
          Login
        </button>

      </form>

    </div>
  );
}

export default CompanyLogin;


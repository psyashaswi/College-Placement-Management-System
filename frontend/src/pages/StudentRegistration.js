import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function StudentRegistration() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: "",
    name: "",
    email: "",
    mobile: "",
    course: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (
      !form.username ||
      !form.password ||
      !form.name ||
      !form.email ||
      !form.mobile ||
      !form.course
    ) {
      setMessage("Please fill in all fields.");
      return;
    }

    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/api/register/",
        form
      );

      setMessage(res.data.message);

      // Clear form
      setForm({
        username: "",
        password: "",
        name: "",
        email: "",
        mobile: "",
        course: ""
      });

      // Redirect after 2 seconds
      setTimeout(() => {
        navigate("/student-login");
      }, 2000);

    } catch (error) {
      setMessage("Registration Failed");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Student Registration</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="text"
          name="mobile"
          placeholder="Mobile Number"
          value={form.mobile}
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="text"
          name="course"
          placeholder="Course"
          value={form.course}
          onChange={handleChange}
        />
        <br /><br />

        <button type="submit">Register</button>

      </form>

      <br />

      <h3>{message}</h3>
    </div>
  );
}

export default StudentRegistration;
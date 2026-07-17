import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function EditProfile() {

  const navigate = useNavigate();

  const student = JSON.parse(localStorage.getItem("student"));

  const [form, setForm] = useState({
    student_id: student.id,
    name: student.name,
    email: student.email,
    mobile: student.mobile,
    course: student.course,
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const updateProfile = async () => {
    try {
      const res = await axios.put(
        "http://127.0.0.1:8000/api/edit-profile/",
        form
      );

      localStorage.setItem(
        "student",
        JSON.stringify(res.data.student)
      );

      alert("Profile Updated Successfully");

      navigate("/student-dashboard");

    } catch (err) {
      alert("Update Failed");
    }
  };

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h2>Edit Profile</h2>

      <input
        type="text"
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="Name"
      />

      <br /><br />

      <input
        type="email"
        name="email"
        value={form.email}
        onChange={handleChange}
        placeholder="Email"
      />

      <br /><br />

      <input
        type="text"
        name="mobile"
        value={form.mobile}
        onChange={handleChange}
        placeholder="Mobile"
      />

      <br /><br />

      <input
        type="text"
        name="course"
        value={form.course}
        onChange={handleChange}
        placeholder="Course"
      />

      <br /><br />

      <button onClick={updateProfile}>
        Save Changes
      </button>

    </div>
  );
}

export default EditProfile;


import { useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

function ProfileCard({ student }) {

  const navigate = useNavigate();

  const [photo, setPhoto] = useState(null);

  const [photoUrl, setPhotoUrl] = useState(
    student.profile_photo
      ? "http://127.0.0.1:8000" + student.profile_photo
      : "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
  );

  const uploadPhoto = async () => {

    if (!photo) {
      alert("Please select a photo.");
      return;
    }

    const formData = new FormData();
    formData.append("student_id", student.id);
    formData.append("profile_photo", photo);

    try {

      const res = await axios.post(
        "http://127.0.0.1:8000/api/upload-profile-photo/",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert(res.data.message);

      const imageUrl = "http://127.0.0.1:8000" + res.data.photo;

      setPhotoUrl(imageUrl);

      const updatedStudent = {
        ...student,
        profile_photo: res.data.photo,
      };

      localStorage.setItem(
        "student",
        JSON.stringify(updatedStudent)
      );

    } catch (err) {

      alert("Photo upload failed");

    }
  };

  return (
    <div className="profile-card">

      <img
        src={photoUrl}
        alt="Profile"
        className="profile-image"
      />

      <br /><br />

      <input
        type="file"
        accept="image/*"
        onChange={(e) => setPhoto(e.target.files[0])}
      />

      <br /><br />

      <button onClick={uploadPhoto}>
        📷 Upload Photo
      </button>

      <hr />

      <h2>{student.name}</h2>

      <p><strong>Username:</strong> {student.username}</p>

      <p><strong>Email:</strong> {student.email}</p>

      <p><strong>Mobile:</strong> {student.mobile}</p>

      <p><strong>Course:</strong> {student.course}</p>

      <br />

      <button
        className="edit-btn"
        onClick={() => navigate("/edit-profile")}
      >
        ✏️ Edit Profile
      </button>

    </div>
  );
}

export default ProfileCard;


import { useState } from "react";
import axios from "axios";

function ResumeUpload() {
  const [resume, setResume] = useState(null);
  const [resumeUrl, setResumeUrl] = useState("");

  const student = JSON.parse(localStorage.getItem("student"));

  const uploadResume = async () => {
    if (!resume) {
      alert("Please select a resume.");
      return;
    }

    const formData = new FormData();
    formData.append("student_id", student.id);
    formData.append("resume", resume);

    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/api/upload-resume/",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert(res.data.message);

      // Save uploaded resume URL
      setResumeUrl("http://127.0.0.1:8000" + res.data.resume);

    } catch (error) {
      alert("Resume upload failed");
    }
  };

  return (
    <div className="resume-card">
      <h2>📄 Upload Resume</h2>

      <input
        type="file"
        onChange={(e) => setResume(e.target.files[0])}
      />

      <br /><br />

      <button onClick={uploadResume}>
        Upload Resume
      </button>

      <br /><br />

      {resumeUrl && (
        <a
          href={resumeUrl}
          target="_blank"
          rel="noreferrer"
        >
          <button>📄 View Resume</button>
        </a>
      )}

    </div>
  );
}

export default ResumeUpload;
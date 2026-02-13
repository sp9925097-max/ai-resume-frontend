import { useState } from "react";
import { uploadResume } from "../api/resumeApi";

function ResumeUpload() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const handleUpload = async () => {
    if (!file) {
      setError("Please select a resume");
      return;
    }

    try {
      setError("");
      const data = await uploadResume(file); // 👈 FIX
      setSkills(data);
      setScore(Math.floor(Math.random() * 40) + 60);
    } catch (err) {
      console.error(err);
      setError("Upload failed");
    }
  };

 return (
    <div className="container">
      <div className="card">
        <h2 className="title">AI Resume Analyzer</h2>

        <input
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <button onClick={handleUpload}>Upload Resume</button>

        {skills && (
          <div className="result">
            <h3>Extracted Skills</h3>
            <div className="skill-box">{skills}</div>

            <h3>Resume Score: {score}%</h3>
            <div className="progress-container">
              <div
                className="progress-bar"
                style={{ width: `${score}%` }}
              ></div>
            </div>
          </div>
        )}

        {error && <p className="error">{error}</p>}
      </div>
    </div>
  );
}

export default ResumeUpload;
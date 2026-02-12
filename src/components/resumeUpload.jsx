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
      setResult(data);
    } catch (err) {
      console.error(err);
      setError("Upload failed");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>AI RESUME ANALYZER</h2>

      <input
        type="file"
        accept=".pdf,.doc,.docx"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <br />
      <br />

      <button onClick={handleUpload}>Upload Resume</button>

      {result && (
        <div>
          <h3>Extracted Skills</h3>
          <p>{result}</p>
        </div>
      )}

      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}

export default ResumeUpload;

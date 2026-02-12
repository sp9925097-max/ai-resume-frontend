import axios from "axios";

const API_URL = "http://localhost:8080/api/resumes/upload";

export const uploadResume = async (file) => {
  console.log("Upload triggered");

  const formData = new FormData();
  formData.append("file", file);

  const response = await axios.post(API_URL, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data; // 👈 IMPORTANT
};

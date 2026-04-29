import { useState } from "react";
import { api } from "../services/api";
import { validateFile } from "../utils/fileValidation";

export default function FileUpload() {
  const [file, setFile] = useState(null);

  const upload = async (e) => {
    e.preventDefault();
    if (!validateFile(file)) return;

    const form = new FormData();
    form.append("file", file);

    await api.uploadFile(form);
    alert("Uploaded");
  };

  return (
    <form onSubmit={upload}>
      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <button>Upload</button>
    </form>
  );
}
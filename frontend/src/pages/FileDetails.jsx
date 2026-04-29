import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../services/api";

export default function FileDetails() {
  const { id } = useParams();
  const [file, setFile] = useState(null);

  useEffect(() => {
    api.getFile(id).then(r => r.json()).then(setFile);
  }, []);

  if (!file) return <p>Loading...</p>;

  return (
    <div>
      <h2>{file.name}</h2>
      <p>Size: {file.size}</p>
      <p>Uploaded: {file.createdAt}</p>

      <a href={file.url} download>Download</a>
    </div>
  );
}
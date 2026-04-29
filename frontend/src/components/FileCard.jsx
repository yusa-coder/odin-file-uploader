import { Link } from "react-router-dom";

export default function FileCard({ file }) {
  const formatSize = (bytes) => {
    if (!bytes) return "0 B";
    const sizes = ["B", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return (bytes / Math.pow(1024, i)).toFixed(2) + " " + sizes[i];
  };

  return (
    <div className="card">
      <h3>{file.name}</h3>

      <p>Size: {formatSize(file.size)}</p>
      <p>
        Uploaded: {new Date(file.createdAt).toLocaleString()}
      </p>

      <div className="card-actions">
        <Link to={`/file/${file.id}`}>View</Link>

        <a href={file.url} download>
          Download
        </a>
      </div>
    </div>
  );
}
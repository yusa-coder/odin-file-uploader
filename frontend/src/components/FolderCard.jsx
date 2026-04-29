import { Link } from "react-router-dom";

export default function FolderCard({ folder, onDelete }) {
  return (
    <div className="card">
      <h3>{folder.name}</h3>

      <div className="card-actions">
        <Link to={`/folder/${folder.id}`}>Open</Link>

        {onDelete && (
          <button onClick={() => onDelete(folder.id)}>
            Delete
          </button>
        )}
      </div>
    </div>
  );
}
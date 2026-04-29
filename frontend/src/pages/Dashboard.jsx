import { useEffect, useState } from "react";
import { api } from "../services/api";

export default function Dashboard() {
  const [folders, setFolders] = useState([]);
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const fetchFolders = async () => {
    try {
      const res = await api.getFolders();
      const data = await res.json();
      setFolders(data);
    } catch {
      setError("Failed to load folders");
    }
  };

  useEffect(() => {
    fetchFolders();
  }, []);

  const createFolder = async () => {
    if (!name) return;

    await fetch("http://localhost:8080/folders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
      credentials: "include",
    });

    setName("");
    fetchFolders();
  };

  const deleteFolder = async (id) => {
    await fetch(`http://localhost:8080/folders/${id}`, {
      method: "DELETE",
      credentials: "include",
    });

    fetchFolders();
  };

  const logout = async () => {
    await fetch("http://localhost:8080/auth/logout", {
      method: "POST",
      credentials: "include",
    });

    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <div className="dashboard">

      {/* HEADER */}
      <div className="dashboard-header">
        <h1>📁 My Drive</h1>
        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </div>

      {/* CREATE FOLDER */}
      <div className="create-box">
        <input
          placeholder="New folder name..."
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button onClick={createFolder}>Create</button>
      </div>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* FOLDERS */}
      {folders.length === 0 ? (
        <p className="empty">No folders yet 🚀</p>
      ) : (
        <div className="grid">
          {folders.map((f) => (
            <div key={f.id} className="card">
              <h3>📂 {f.name}</h3>

              <p>
                Created:{" "}
                {new Date(f.createdAt).toLocaleDateString()}
              </p>

              <div className="card-actions">
                <button className="open-btn">Open</button>
                <button
                  className="delete-btn"
                  onClick={() => deleteFolder(f.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
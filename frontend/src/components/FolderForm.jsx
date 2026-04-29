import { useState } from "react";
import { api } from "../services/api";

export default function FolderForm({ onCreate }) {
  const [name, setName] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    const res = await api.createFolder(name);
    const data = await res.json();
    onCreate(data);
    setName("");
  };

  return (
    <form onSubmit={submit}>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Folder name"
      />
      <button>Create</button>
    </form>
  );
}
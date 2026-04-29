import { useParams } from "react-router-dom";

export default function FolderView() {
  const { id } = useParams();

  return (
    <div>
      <h2>Folder {id}</h2>
      {/* files will go here */}
    </div>
  );
}
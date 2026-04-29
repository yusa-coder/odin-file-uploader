import { useParams } from "react-router-dom";

export default function ShareView() {
  const { uuid } = useParams();

  return (
    <div>
      <h2>Shared Folder</h2>
      <p>Share ID: {uuid}</p>
    </div>
  );
}
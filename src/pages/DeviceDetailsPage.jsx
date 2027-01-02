import { Link, useParams } from "react-router";

export default function DeviceDetailsPage() {
  const { id } = useParams();

  return (
    <>
      <h1>Uređaj {id}</h1>
      <Link to="/devices">Natrag na popis</Link>
    </>
  );
}
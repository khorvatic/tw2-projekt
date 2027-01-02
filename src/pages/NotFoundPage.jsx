import { Link } from "react-router";

export default function NotFoundPage() {
  return(
    <>
      <h1>Stranica nije pronađena</h1>
      <Link to="/devices">Natrag na popis</Link>
    </>
  );
}
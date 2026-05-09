import { Link } from "react-router";

export default function Home() {
  return (
    <div className="hero">
      <h1>Welcome to Recipe Gallery</h1>

      <p>Browse recipes using React Router.</p>

      <Link className="button" to="/gallery">
        Open Gallery
      </Link>
    </div>
  );
}
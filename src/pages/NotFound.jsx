import { Link } from "react-router-dom";
import RouteLine from "../components/RouteLine";

export default function NotFound() {
  return (
    <div className="container page" style={{ textAlign: "center" }}>
      <p className="page__eyebrow">404</p>
      <h1>End of the line</h1>
      <p>There's no stop here. Head back to the homepage.</p>
      <RouteLine />
      <Link to="/" className="btn btn-primary">
        Back to Home
      </Link>
    </div>
  );
}

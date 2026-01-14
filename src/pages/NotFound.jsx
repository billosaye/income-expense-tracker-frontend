import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="container py-5">
      <h1 className="h3">404 - Page Not Found</h1>
      <p className="text-muted">That route does not exist.</p>
      <Link className="btn btn-primary" to="/dashboard">
        Go to Dashboard
      </Link>
    </div>
  );
}

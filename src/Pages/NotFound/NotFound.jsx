import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div
      className="d-flex align-items-center justify-content-center bg-light text-center"
      style={{ minHeight: "90vh" }}
    >
      <div>
        <h1 className="display-1 fw-bold text-primary">404</h1>
        <h3 className="fw-semibold mb-3">Page Not Found</h3>
        <p className="text-muted mb-4">
          The page you are looking for doesn’t exist or has been moved.
        </p>
        <Link to="/" className="btn btn-primary btn-lg">
          Back to Login
        </Link>
      </div>
    </div>
  );
};

export default NotFound;

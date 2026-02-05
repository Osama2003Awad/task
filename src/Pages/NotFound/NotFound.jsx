import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="notfound-bg min-vh-100 d-flex align-items-center justify-content-center">
      <div className="text-center text-white">

        <h1 className="display-1 fw-bold mb-3">404</h1>
        <h3 className="fw-semibold mb-2">Page Not Found</h3>
        <p className="text-white-50 mb-4">
          The page you are looking for doesn’t exist or has been moved.
        </p>

        <Link to="/home" className="btn btn-light btn-lg px-4 zoom-btn">
          Go to Home
        </Link>

      </div>

      {/* Styles */}
      <style>{`
        .notfound-bg {
          background: rgba(47, 47, 51, 0.92);
        }

        .zoom-btn {
          transition: all 0.3s ease;
        }

        .zoom-btn:hover {
          background-color: #000;
          color: #fff;
          border-color: #000;
          box-shadow: 0 8px 20px rgba(0,0,0,0.4);
        }
      `}</style>
    </div>
  );
};

export default NotFound;

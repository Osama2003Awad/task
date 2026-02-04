import { Link } from "react-router-dom";

const Home = () => {
  return (
    <>
      {/* Hero Section */}
      <div className="bg-light py-5 border-bottom">
        <div className="container text-center">
          <h1 className="fw-bold display-5 mb-3">
            Let's Start 🚀
          </h1>
          <p className="text-muted fs-5 mb-4">
            A clean and professional React project structure using
            Vite, React Router, and Bootstrap.
          </p>

          <Link to="/login" className="btn btn-primary btn-lg px-4">
            Get Started
          </Link>
        </div>
      </div>

      {/* Features Section */}
      <div className="container py-5">
        <div className="row text-center mb-4">
          <div className="col">
            <h2 className="fw-bold">Why This Project?</h2>
            <p className="text-muted">
              Designed to demonstrate real-world front-end architecture.
            </p>
          </div>
        </div>

        <div className="row g-4">
          <div className="col-md-4">
            <div className="card h-100 shadow-sm border-0">
              <div className="card-body">
                <h5 className="card-title fw-semibold">
                  📁 Clean Folder Structure
                </h5>
                <p className="card-text text-muted">
                  Pages, components, routes, and services are clearly separated
                  to ensure maintainability and scalability.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-100 shadow-sm border-0">
              <div className="card-body">
                <h5 className="card-title fw-semibold">
                  ♻️ Reusable Components
                </h5>
                <p className="card-text text-muted">
                  Shared UI components like Navbar, Button, and Loader
                  reduce duplication and improve consistency.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-100 shadow-sm border-0">
              <div className="card-body">
                <h5 className="card-title fw-semibold">
                  🧭 Centralized Routing
                </h5>
                <p className="card-text text-muted">
                  All application routes are managed in one place,
                  making navigation easy to understand and extend.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-dark text-light py-4 mt-5">
        <div className="container text-center">
          <small className="text-muted">
            © 2026 React Structure Task – Built for learning & interviews
          </small>
        </div>
      </div>
    </>
  );
};

export default Home;

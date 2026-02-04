import { Link } from "react-router-dom";

const Login = () => {
  return (
    <div
      className="d-flex align-items-center justify-content-center bg-light"
      style={{ minHeight: "90vh" }}
    >
      <div className="card shadow border-0" style={{ maxWidth: "420px", width: "100%" }}>
        <div className="card-body p-4">

          <div className="text-center mb-4">
            <h3 className="fw-bold">Welcome Back</h3>
            <p className="text-muted mb-0">
              Please login to your account
            </p>
          </div>

          <form>
            <div className="mb-3">
              <label className="form-label fw-semibold">
                Email Address
              </label>
              <input
                type="email"
                className="form-control form-control-lg"
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">
                Password
              </label>
              <input
                type="password"
                className="form-control form-control-lg"
              />
            </div>

            <div className="d-flex justify-content-between align-items-center mb-4">
              <div className="form-check">
                <input className="form-check-input" type="checkbox" id="remember" />
                <label className="form-check-label text-muted" htmlFor="remember">
                  Remember me
                </label>
              </div>

              <a href="#" className="text-decoration-none small">
                Forgot password?
              </a>
            </div>

            <button type="submit" className="btn btn-primary btn-lg w-100">
              Login
            </button>
          </form>

          <div className="text-center mt-4">
            <span className="text-muted small">
              Don’t have an account?
            </span>{" "}
            <Link to="/signup" className="text-decoration-none small fw-semibold">
              Sign up
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Login;

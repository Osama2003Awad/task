import { Link, useNavigate } from "react-router-dom";

const Signup = () => {
  const navigate = useNavigate();

  return (
    <div className="signup-dark-bg min-vh-100 d-flex align-items-center justify-content-center">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-5">

            <div className="card border-0 shadow-lg rounded-4 overflow-hidden zoom-card">

              {/* Header */}
              <div className="signup-hero text-white text-center py-4">
                <h3 className="fw-bold mb-1">Create Account</h3>
                <p className="mb-0 small text-white-50">
                  Join us and start your journey
                </p>
              </div>

              {/* Body */}
              <div className="card-body p-4 bg-white">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    navigate("/home");
                  }}
                >
                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      Full Name
                    </label>
                    <input
                      type="text"
                      className="form-control form-control-lg"
                      placeholder="Enter your full name"
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      Email address
                    </label>
                    <input
                      type="email"
                      className="form-control form-control-lg"
                      placeholder="Enter your email"
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      Password
                    </label>
                    <input
                      type="password"
                      className="form-control form-control-lg"
                      placeholder="Create a password"
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label className="form-label fw-semibold">
                      Confirm Password
                    </label>
                    <input
                      type="password"
                      className="form-control form-control-lg"
                      placeholder="Confirm your password"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary btn-lg w-100 zoom-click"
                  >
                    Sign Up
                  </button>
                </form>
              </div>

              {/* Footer */}
              <div className="text-center py-3 bg-light border-top">
                <span className="text-muted me-1">
                  Already have an account?
                </span>
                <Link
                  to="/"
                  className="fw-semibold text-primary text-decoration-none"
                >
                  Login
                </Link>
              </div>

            </div>

          </div>
        </div>
      </div>

      {/* Styles */}
      <style>{`
        .signup-dark-bg {
          background: rgba(47, 47, 51, 0.92); /* نفس Home & Login */
        }

        .signup-hero {
          background: linear-gradient(
            135deg,
            #3a5fa8,
            #2f4f8f
          ); /* نفس الأزرق الهادي */
        }

        .zoom-card,
        .zoom-click {
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }

        .zoom-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 14px 30px rgba(0,0,0,0.35);
        }

        .zoom-card:active,
        .zoom-click:active {
          transform: scale(0.97);
        }

        .form-control:focus {
          box-shadow: 0 0 0 0.2rem rgba(58, 95, 168, 0.25);
        }
      `}</style>
    </div>
  );
};

export default Signup;

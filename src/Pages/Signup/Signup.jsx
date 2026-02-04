const Signup = () => {
  return (
    <div
      className="d-flex align-items-center justify-content-center bg-light"
      style={{ minHeight: "90vh" }}
    >
      <div className="card shadow border-0" style={{ maxWidth: "460px", width: "100%" }}>
        <div className="card-body p-4">

          <div className="text-center mb-4">
            <h3 className="fw-bold">Create Account</h3>
            <p className="text-muted mb-0">
              Sign up to get started
            </p>
          </div>

          <form>
            <div className="mb-3">
              <label className="form-label fw-semibold">
                Full Name
              </label>
              <input
                type="text"
                className="form-control form-control-lg"
              />
            </div>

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

            <div className="mb-4">
              <label className="form-label fw-semibold">
                Confirm Password
              </label>
              <input
                type="password"
                className="form-control form-control-lg"
              />
            </div>

            <button type="submit" className="btn btn-primary btn-lg w-100">
              Sign Up
            </button>
          </form>

        </div>
      </div>
    </div>
  );
};

export default Signup;

const Home = () => {
  return (
    <div className="home-dark-bg">
      {/* Hero Section */}
      <div className="hero-section text-white py-5">
        <div className="container text-center">
          <h1 className="fw-bold display-5 mb-3">
            Welcome to MyApp 🚀
          </h1>
          <p className="fs-5 mb-4 text-white-50">
            Colorful and interactive React application built with Bootstrap
          </p>

          {/* Animation */}
          <div className="d-flex justify-content-center mb-4">
            <div className="spinner-border text-light" role="status" />
          </div>

          <button className="btn btn-light btn-lg px-4 zoom-click">
            Explore Project
          </button>
        </div>
      </div>

      {/* Info Section */}
      <div className="container py-5">
        <div className="row g-4 text-center">

          <div className="col-md-4">
            <div className="p-4 rounded-4 info-box shadow-lg zoom-card">
              <div className="fs-1 mb-2">👩‍💻</div>
              <h3 className="fw-bold text-primary">React</h3>
              <p className="mb-0 text-muted">
                Modern component-based architecture
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="p-4 rounded-4 info-box shadow-lg zoom-card">
              <div className="fs-1 mb-2">🧱</div>
              <h3 className="fw-bold text-primary">Bootstrap</h3>
              <p className="mb-0 text-muted">
                Responsive UI with ready-made components
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="p-4 rounded-4 info-box shadow-lg zoom-card">
              <div className="fs-1 mb-2">🚀</div>
              <h3 className="fw-bold text-primary">Fast Setup</h3>
              <p className="mb-0 text-muted">
                Clean structure ready for scaling
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* Cards Section */}
      <div className="container pb-5">
        <div className="row g-4 text-center">

          <div className="col-md-4">
            <div className="card h-100 shadow-lg border-0 zoom-card">
              <div className="card-body">
                <div className="fs-1 text-primary mb-3">🎨</div>
                <h5 className="fw-semibold">Colorful Design</h5>
                <p className="text-muted">
                  Using Bootstrap utility colors for a vibrant UI.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-100 shadow-lg border-0 zoom-card">
              <div className="card-body">
                <div className="fs-1 text-primary mb-3">⚙️</div>
                <h5 className="fw-semibold">Interactive Elements</h5>
                <p className="text-muted">
                  Spinners, hover effects, and clean layouts.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-100 shadow-lg border-0 zoom-card">
              <div className="card-body">
                <div className="fs-1 text-primary mb-3">🚀</div>
                <h5 className="fw-semibold">Smooth Flow</h5>
                <p className="text-muted">
                  Simple navigation and user-friendly experience.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Footer */}
      <div className="footer-dark text-center py-4">
        <p className="mb-1 fw-semibold text-white">
          Built with React & Bootstrap
        </p>
        <small className="text-white-50">
          Front-End Practice Project
        </small>
      </div>

      {/* Styles */}
      <style>{`
  .home-dark-bg {
    background: rgba(47, 47, 51, 0.92); /* رمادي غامق بشفافية */
  }

  .hero-section {
    background: linear-gradient(
      135deg,
      #3a5fa8,
      #2f4f8f
    ); /* أزرق هادي أنيق */
  }

  .info-box {
    background-color: #ffffff;
    color: #000;
  }

  .footer-dark {
    background-color: rgba(31, 31, 34, 0.95);
  }

  .zoom-card,
  .zoom-click {
    cursor: pointer;
    transition: transform 0.25s ease, box-shadow 0.25s ease;
  }

  .zoom-card:hover {
    transform: translateY(-6px);
    box-shadow: 0 14px 30px rgba(0,0,0,0.35);
  }

  .zoom-card:active,
  .zoom-click:active {
    transform: scale(0.97);
  }
`}</style>

      
    </div>
  );
};

export default Home;

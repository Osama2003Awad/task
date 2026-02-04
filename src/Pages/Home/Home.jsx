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

          <div className="d-flex justify-content-center mb-4">
            <div className="spinner-border text-light" role="status" />
          </div>

          <button className="btn btn-light btn-lg px-4 zoom-click explore-btn">
            Explore Project
          </button>
        </div>
      </div>

      {/* Info Section */}
      <div className="container py-5">
        <div className="row g-4 text-center">

          {[
            { icon: "👩‍💻", title: "React", desc: "Modern component-based architecture" },
            { icon: "🧱", title: "Bootstrap", desc: "Responsive UI with ready-made components" },
            { icon: "🚀", title: "Fast Setup", desc: "Clean structure ready for scaling" },
          ].map((item, i) => (
            <div className="col-md-4" key={i}>
              <div className="p-4 rounded-4 info-box shadow-lg zoom-card hover-bg">
                <div className="fs-1 mb-2">{item.icon}</div>
                <h3 className="fw-bold">{item.title}</h3>
                <p className="mb-0">{item.desc}</p>
              </div>
            </div>
          ))}

        </div>
      </div>

      {/* Cards Section */}
      <div className="container pb-5">
        <div className="row g-4 text-center">

          {[
            { icon: "🎨", title: "Colorful Design", desc: "Using Bootstrap utility colors for a vibrant UI." },
            { icon: "⚙️", title: "Interactive Elements", desc: "Smooth hover and click interactions." },
            { icon: "🚀", title: "Smooth Flow", desc: "Simple navigation and user-friendly experience." },
          ].map((item, i) => (
            <div className="col-md-4" key={i}>
              <div className="card h-100 shadow-lg border-0 zoom-card hover-bg">
                <div className="card-body">
                  <div className="fs-1 mb-3">{item.icon}</div>
                  <h5 className="fw-semibold">{item.title}</h5>
                  <p>{item.desc}</p>
                </div>
              </div>
            </div>
          ))}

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
          background: rgba(47, 47, 51, 0.92);
        }

        .hero-section {
          background: linear-gradient(135deg, #3a5fa8, #2f4f8f);
        }

        .info-box {
          background-color: #ffffff;
          color: #000;
          transition: all 0.35s ease;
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

        /* 👇 Hover = نفس لون الباك جراوند */
        .hover-bg:hover {
          background: rgba(47, 47, 51, 0.92);
          color: #fff;
        }

        .hover-bg:hover h3,
        .hover-bg:hover h5,
        .hover-bg:hover p {
          color: #fff;
        }

        /* Explore Button */
        .explore-btn {
          transition: all 0.3s ease;
        }

        .explore-btn:hover {
          background-color: #000;
          color: #fff;
          border-color: #000;
          box-shadow: 0 8px 20px rgba(0,0,0,0.4);
        }
      `}</style>
    </div>
  );
};

export default Home;

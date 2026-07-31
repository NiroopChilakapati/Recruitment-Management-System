import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <h1>
                Recruitment
                <br />
                Management
                <br />
                System
              </h1>

              <p className="mt-4">
                Streamline hiring with one powerful platform. Manage companies,
                jobs, applications, interviews and offers efficiently.
              </p>

              <div className="hero-btn">
                <Link to="/register" className="btn btn-primary btn-lg me-3">
                  <i className="bi bi-person-plus-fill me-2"></i>
                  Get Started
                </Link>

                <Link to="/login" className="btn btn-outline-primary btn-lg">
                  <i className="bi bi-box-arrow-in-right me-2"></i>
                  Login
                </Link>
              </div>
            </div>

            <div className="col-lg-6 text-center">
              <i
                className="bi bi-people-fill"
                style={{
                  fontSize: "250px",
                  color: "#2563EB",
                }}
              ></i>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}

      <section className="py-5">
        <div className="container">
          <div className="stats">
            <div className="row text-center">
              <div className="col-md-3">
                <div className="stat-number">150+</div>
                <p>Companies</p>
              </div>

              <div className="col-md-3">
                <div className="stat-number">300+</div>
                <p>Jobs</p>
              </div>

              <div className="col-md-3">
                <div className="stat-number">1000+</div>
                <p>Candidates</p>
              </div>

              <div className="col-md-3">
                <div className="stat-number">98%</div>
                <p>Hiring Success</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}

      <section className="py-5">
        <div className="container">
          <h2 className="text-center fw-bold mb-5">Why Choose RMS?</h2>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="feature-card">
                <i className="bi bi-building feature-icon"></i>

                <h4>Company Management</h4>

                <p>
                  Organize companies and recruiters with an easy-to-use
                  interface.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="feature-card">
                <i className="bi bi-briefcase-fill feature-icon"></i>

                <h4>Job Management</h4>

                <p>Post jobs, manage vacancies and monitor hiring progress.</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="feature-card">
                <i className="bi bi-file-earmark-text-fill feature-icon"></i>

                <h4>Applications</h4>

                <p>
                  Track every application from submission to final selection.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="feature-card">
                <i className="bi bi-camera-video-fill feature-icon"></i>

                <h4>Interviews</h4>

                <p>Schedule interviews and keep every candidate informed.</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="feature-card">
                <i className="bi bi-gift-fill feature-icon"></i>

                <h4>Offer Management</h4>

                <p>
                  Create, send and track offers with a streamlined workflow.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="feature-card">
                <i className="bi bi-shield-lock-fill feature-icon"></i>

                <h4>Secure Authentication</h4>

                <p>
                  Role-based access with JWT authentication for enhanced
                  security.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}

      <section className="py-5">
        <div className="container text-center">
          <h2 className="fw-bold">Ready to streamline recruitment?</h2>

          <p className="text-muted mb-4">
            Join RMS and simplify your hiring process today.
          </p>

          <Link to="/register" className="btn btn-primary btn-lg">
            Get Started
          </Link>
        </div>
      </section>

      {/* Footer */}

      <footer className="footer text-center">
        <div className="container">
          <h5>Recruitment Management System</h5>

          <p className="mb-0">© 2026 RMS. All Rights Reserved.</p>
        </div>
      </footer>
    </>
  );
}

export default Home;

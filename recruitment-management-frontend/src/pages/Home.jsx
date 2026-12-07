import { Link } from "react-router-dom";

const features = [
  {
    icon: "bi-building",
    number: "01",
    title: "Company management",
    description:
      "Keep company details and recruiter information organized in one central workspace.",
  },
  {
    icon: "bi-briefcase",
    number: "02",
    title: "Job management",
    description:
      "Create job postings, manage open positions and keep role requirements up to date.",
  },
  {
    icon: "bi-file-earmark-text",
    number: "03",
    title: "Application tracking",
    description:
      "Track candidate applications and follow progress through each hiring stage.",
  },
  {
    icon: "bi-calendar2-check",
    number: "04",
    title: "Interview scheduling",
    description:
      "Coordinate interviews and keep the recruitment process moving forward.",
  },
  {
    icon: "bi-send",
    number: "05",
    title: "Offer management",
    description:
      "Organize candidate offers and manage the final steps of the hiring process.",
  },
  {
    icon: "bi-shield-check",
    number: "06",
    title: "Role-based access",
    description:
      "Keep access structured with role-based permissions and secure authentication.",
  },
];

function Home() {
  return (
    <main className="home-page">
      {/* Hero */}
      <section className="home-hero">
        <div className="container">
          <div className="row align-items-center home-hero-row">
            <div className="col-lg-6">
              <div className="home-hero-copy">
                <div className="home-eyebrow">
                  <span className="home-eyebrow-line" />
                  RECRUITMENT MANAGEMENT
                </div>

                <h1>
                  A clearer way
                  <br />
                  to <span>build your team.</span>
                </h1>

                <p className="home-hero-description">
                  Bring jobs, candidates, applications and interviews into one
                  organized workspace. Spend less time managing the process and
                  more time finding the right people.
                </p>

                <div className="home-actions">
                  <Link
                    to="/register"
                    className="home-button home-button-primary"
                  >
                    Get started
                    <i className="bi bi-arrow-up-right" />
                  </Link>

                  <Link
                    to="/login"
                    className="home-button home-button-secondary"
                  >
                    Sign in
                  </Link>
                </div>

                <div className="home-hero-note">
                  <i className="bi bi-shield-check" />
                  One connected workspace for your hiring process
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="home-product">
                <div className="home-product-topbar">
                  <div className="home-product-brand">
                    <span className="home-product-mark">
                      <i className="bi bi-briefcase-fill" />
                    </span>
                    <span>Workspace</span>
                  </div>
                  <span className="home-product-context">
                    RECRUITMENT OVERVIEW
                  </span>
                </div>

                <div className="home-product-heading">
                  <div>
                    <span className="home-product-kicker">YOUR WORKSPACE</span>
                    <h2>Hiring overview</h2>
                  </div>
                  <span className="home-product-period">All activity</span>
                </div>

                <div className="home-workflow">
                  <div className="home-workflow-item">
                    <span className="home-workflow-icon">
                      <i className="bi bi-briefcase" />
                    </span>
                    <span>
                      <strong>Jobs</strong>
                      <small>Manage positions</small>
                    </span>
                    <i className="bi bi-chevron-right" />
                  </div>

                  <div className="home-workflow-item">
                    <span className="home-workflow-icon">
                      <i className="bi bi-people" />
                    </span>
                    <span>
                      <strong>Candidates</strong>
                      <small>Review profiles</small>
                    </span>
                    <i className="bi bi-chevron-right" />
                  </div>

                  <div className="home-workflow-item">
                    <span className="home-workflow-icon">
                      <i className="bi bi-file-earmark-check" />
                    </span>
                    <span>
                      <strong>Applications</strong>
                      <small>Track progress</small>
                    </span>
                    <i className="bi bi-chevron-right" />
                  </div>

                  <div className="home-workflow-item">
                    <span className="home-workflow-icon">
                      <i className="bi bi-calendar2-event" />
                    </span>
                    <span>
                      <strong>Interviews</strong>
                      <small>Coordinate schedules</small>
                    </span>
                    <i className="bi bi-chevron-right" />
                  </div>

                  <div className="home-workflow-item">
                    <span className="home-workflow-icon">
                      <i className="bi bi-send" />
                    </span>
                    <span>
                      <strong>Offers</strong>
                      <small>Manage decisions</small>
                    </span>
                    <i className="bi bi-chevron-right" />
                  </div>
                </div>

                <div className="home-product-footer">
                  <span className="home-status-dot" />
                  <span>Everything connected in one place</span>
                  <i className="bi bi-arrow-up-right" />
                </div>
              </div>

              <div className="home-product-caption">
                <span>01</span>
                <span>THE RECRUITMENT WORKSPACE</span>
                <span className="home-caption-rule" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Platform overview */}
      <section className="home-overview">
        <div className="container">
          <div className="home-overview-inner">
            <div>
              <span className="home-section-label">ONE CONNECTED PROCESS</span>
              <h2>From opening a role to making an offer.</h2>
            </div>

            <p>
              Keep every part of recruitment connected. Manage the details,
              follow candidate progress and bring structure to your hiring
              workflow.
            </p>
          </div>

          <div className="home-process">
            <div className="home-process-step">
              <span>01</span>
              <strong>Publish a job</strong>
              <small>Define the role and requirements</small>
            </div>
            <div className="home-process-divider">
              <i className="bi bi-arrow-right" />
            </div>
            <div className="home-process-step">
              <span>02</span>
              <strong>Review candidates</strong>
              <small>Manage incoming applications</small>
            </div>
            <div className="home-process-divider">
              <i className="bi bi-arrow-right" />
            </div>
            <div className="home-process-step">
              <span>03</span>
              <strong>Schedule interviews</strong>
              <small>Coordinate the next steps</small>
            </div>
            <div className="home-process-divider">
              <i className="bi bi-arrow-right" />
            </div>
            <div className="home-process-step">
              <span>04</span>
              <strong>Make an offer</strong>
              <small>Move towards the final decision</small>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="home-features">
        <div className="container">
          <div className="home-section-heading">
            <div>
              <span className="home-section-label">PLATFORM CAPABILITIES</span>
              <h2>Everything your hiring workflow needs.</h2>
            </div>
            <p>
              Practical tools to organize recruitment activities and keep your
              team aligned throughout the process.
            </p>
          </div>

          <div className="row g-0 home-feature-grid">
            {features.map((feature) => (
              <div className="col-md-6 col-lg-4" key={feature.number}>
                <article className="home-feature">
                  <div className="home-feature-top">
                    <span className="home-feature-icon">
                      <i className={`bi ${feature.icon}`} />
                    </span>
                    <span className="home-feature-number">
                      {feature.number}
                    </span>
                  </div>

                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="home-final-cta">
        <div className="container">
          <div className="home-final-cta-inner">
            <div>
              <span className="home-section-label">GET STARTED WITH RMS</span>
              <h2>Make recruitment easier to manage.</h2>
              <p>
                Bring your hiring activities together in one organized
                workspace.
              </p>
            </div>

            <Link to="/register" className="home-button home-button-light">
              Create your account
              <i className="bi bi-arrow-up-right" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <div className="container">
          <div className="home-footer-main">
            <div className="home-footer-brand">
              <Link to="/" className="home-footer-logo">
                <i className="bi bi-briefcase-fill" />
                RMS
              </Link>
              <p>
                A centralized recruitment management platform for a more
                organized hiring process.
              </p>
            </div>

            <div className="home-footer-links">
              <span>PLATFORM</span>
              <Link to="/">Home</Link>
              <Link to="/login">Sign in</Link>
              <Link to="/register">Create account</Link>
            </div>

            <div className="home-footer-links">
              <span>YOUR WORKSPACE</span>
              <Link to="/login">Access your account</Link>
              <Link to="/register">Get started with RMS</Link>
            </div>
          </div>

          <div className="home-footer-bottom">
            <span>© 2026 Recruitment Management System.</span>
            <span>Recruitment, organized.</span>
          </div>
        </div>
      </footer>
    </main>
  );
}

export default Home;

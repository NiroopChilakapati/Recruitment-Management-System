import { NavLink, useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

function Navbar() {
  const navigate = useNavigate();
  const { isAuthenticated, role, logout } = useAuth();

  const dashboardPath =
    {
      ADMIN: "/admin",
      RECRUITER: "/recruiter",
      CANDIDATE: "/candidate",
    }[role] || "/";

  const handleLogout = () => {
    logout();
    navigate("/", { replace: true });
  };

  const handleHomeClick = (event) => {
    if (isAuthenticated) {
      event.preventDefault();
      navigate(dashboardPath, { replace: true });
    }
  };

  return (
    <nav className="navbar navbar-expand-lg sticky-top">
      <div className="container">
        <NavLink
          className="navbar-brand"
          to={isAuthenticated ? dashboardPath : "/"}
        >
          <i className="bi bi-briefcase-fill"></i>
          RMS
        </NavLink>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-lg-center">
            <li className="nav-item">
              <NavLink
                className="nav-link"
                to={isAuthenticated ? dashboardPath : "/"}
                end={!isAuthenticated}
                onClick={handleHomeClick}
              >
                <i className="bi bi-house-door me-1"></i>
                Home
              </NavLink>
            </li>

            {!isAuthenticated && (
              <>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/login">
                    <i className="bi bi-box-arrow-in-right me-1"></i>
                    Login
                  </NavLink>
                </li>

                <li className="nav-item ms-lg-2">
                  <NavLink className="btn btn-primary" to="/register">
                    <i className="bi bi-person-plus me-1"></i>
                    Register
                  </NavLink>
                </li>
              </>
            )}

            {isAuthenticated && (
              <li className="nav-item ms-lg-3 mt-2 mt-lg-0">
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={handleLogout}
                >
                  <i className="bi bi-box-arrow-right me-1"></i>
                  Logout
                </button>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

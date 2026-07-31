import { NavLink, useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

function Navbar() {
  const navigate = useNavigate();

  const { isAuthenticated, role, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <nav className="navbar navbar-expand-lg sticky-top">
      <div className="container">
        <NavLink className="navbar-brand" to="/">
          <i className="bi bi-briefcase-fill"></i>
          RMS
        </NavLink>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-lg-center">
            <li className="nav-item">
              <NavLink className="nav-link" to="/">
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

            {isAuthenticated && role === "ADMIN" && (
              <>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/admin">
                    Dashboard
                  </NavLink>
                </li>

                <li className="nav-item">
                  <NavLink className="nav-link" to="/admin/companies">
                    Companies
                  </NavLink>
                </li>

                <li className="nav-item">
                  <NavLink className="nav-link" to="/admin/jobs">
                    Jobs
                  </NavLink>
                </li>

                <li className="nav-item">
                  <NavLink className="nav-link" to="/admin/candidates">
                    Candidates
                  </NavLink>
                </li>

                <li className="nav-item">
                  <NavLink className="nav-link" to="/admin/applications">
                    Applications
                  </NavLink>
                </li>

                <li className="nav-item">
                  <NavLink className="nav-link" to="/admin/interviews">
                    Interviews
                  </NavLink>
                </li>
              </>
            )}

            {isAuthenticated && role === "RECRUITER" && (
              <li className="nav-item">
                <NavLink className="nav-link" to="/recruiter">
                  Dashboard
                </NavLink>
              </li>
            )}

            {isAuthenticated && role === "CANDIDATE" && (
              <li className="nav-item">
                <NavLink className="nav-link" to="/candidate">
                  Dashboard
                </NavLink>
              </li>
            )}

            {isAuthenticated && (
              <li className="nav-item ms-lg-3 mt-2 mt-lg-0">
                <button className="btn btn-danger" onClick={handleLogout}>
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

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import authService from "../../services/authService";
import useAuth from "../../hooks/useAuth";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await authService.login(formData);

      login(response.token, response.role);

      switch (response.role) {
        case "ADMIN":
          navigate("/admin", { replace: true });
          break;

        case "RECRUITER":
          navigate("/recruiter", { replace: true });
          break;

        default:
          navigate("/candidate", { replace: true });
      }
    } catch (error) {
      alert(error.response?.data?.message || "Login Failed");
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-5 col-md-7">
          <div className="card shadow-lg">
            <div className="card-body p-5">
              <div className="text-center mb-4">
                <i
                  className="bi bi-person-circle"
                  style={{
                    fontSize: "60px",
                    color: "var(--primary)",
                  }}
                  aria-hidden="true"
                />

                <h2 className="fw-bold mt-3 mb-2">Welcome Back</h2>

                <p className="text-muted mb-0">
                  Sign in to your recruitment workspace
                </p>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label" htmlFor="email">
                    Email Address
                  </label>

                  <div className="input-group">
                    <span className="input-group-text">
                      <i className="bi bi-envelope-fill" aria-hidden="true" />
                    </span>

                    <input
                      id="email"
                      type="email"
                      name="email"
                      className="form-control"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={handleChange}
                      autoComplete="email"
                      required
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <label className="form-label" htmlFor="password">
                    Password
                  </label>

                  <div className="input-group">
                    <span className="input-group-text">
                      <i className="bi bi-lock-fill" aria-hidden="true" />
                    </span>

                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      name="password"
                      className="form-control"
                      placeholder="Enter your password"
                      value={formData.password}
                      onChange={handleChange}
                      autoComplete="current-password"
                      required
                    />

                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                    >
                      <i
                        className={
                          showPassword ? "bi bi-eye-slash" : "bi bi-eye"
                        }
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>

                <button type="submit" className="btn btn-primary w-100">
                  <i
                    className="bi bi-box-arrow-in-right me-2"
                    aria-hidden="true"
                  />
                  Sign In
                </button>
              </form>

              <hr className="my-4" />

              <p className="text-center mb-0">
                Don't have an account?
                <a
                  href="/register"
                  className="ms-2 fw-semibold text-decoration-none"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate("/register");
                  }}
                >
                  Create account
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import authService from "../../services/authService";

function Register() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    phoneNumber: "",
    role: "CANDIDATE",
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
      await authService.register(formData);

      alert("Registration Successful");
      navigate("/login", { replace: true });
    } catch (error) {
      console.log(error.response?.data);
      alert("Registration Failed");
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-7 col-md-9">
          <div className="card shadow-lg">
            <div className="card-body p-5">
              <div className="text-center mb-4">
                <i
                  className="bi bi-person-plus-fill"
                  style={{
                    fontSize: "64px",
                    color: "var(--primary)",
                  }}
                  aria-hidden="true"
                />

                <h2 className="fw-bold mt-3">Create Your Account</h2>

                <p className="text-muted">Join Recruitment Management System</p>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label" htmlFor="firstName">
                      First Name
                    </label>

                    <div className="input-group">
                      <span className="input-group-text">
                        <i className="bi bi-person" aria-hidden="true" />
                      </span>

                      <input
                        id="firstName"
                        type="text"
                        name="firstName"
                        className="form-control"
                        placeholder="First Name"
                        value={formData.firstName}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="col-md-6 mb-3">
                    <label className="form-label" htmlFor="lastName">
                      Last Name
                    </label>

                    <div className="input-group">
                      <span className="input-group-text">
                        <i className="bi bi-person" aria-hidden="true" />
                      </span>

                      <input
                        id="lastName"
                        type="text"
                        name="lastName"
                        className="form-control"
                        placeholder="Last Name"
                        value={formData.lastName}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>
                </div>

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
                      required
                    />
                  </div>
                </div>

                <div className="mb-3">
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
                      placeholder="Create password"
                      value={formData.password}
                      onChange={handleChange}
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

                <div className="mb-4">
                  <label className="form-label" htmlFor="phoneNumber">
                    Phone Number
                  </label>

                  <div className="input-group">
                    <span className="input-group-text">
                      <i className="bi bi-telephone-fill" aria-hidden="true" />
                    </span>

                    <input
                      id="phoneNumber"
                      type="tel"
                      name="phoneNumber"
                      className="form-control"
                      placeholder="Enter phone number"
                      value={formData.phoneNumber}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <button type="submit" className="btn btn-primary w-100">
                  <i
                    className="bi bi-person-check-fill me-2"
                    aria-hidden="true"
                  />
                  Register
                </button>
              </form>

              <hr className="my-4" />

              <p className="text-center mb-0">
                Already have an account?
                <Link to="/login" className="ms-2 fw-semibold">
                  Login
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;

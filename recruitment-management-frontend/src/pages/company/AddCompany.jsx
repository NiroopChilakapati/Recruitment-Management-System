import { useState } from "react";
import { useNavigate } from "react-router-dom";
import companyService from "../../services/companyService";

function AddCompany() {
  const navigate = useNavigate();

  const initialCompanyState = {
    companyName: "",
    industry: "",
    website: "",
    email: "",
    phoneNumber: "",
    location: "",
    description: "",
    logoUrl: "",
  };

  const [company, setCompany] = useState(initialCompanyState);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setCompany((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setCompany(initialCompanyState);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);

    try {
      await companyService.createCompany(company);

      alert("Company created successfully.");

      navigate("/companies", { replace: true });
    } catch (error) {
      console.error("Error creating company:", error);

      const errorMessage =
        error.response?.data?.message || "Failed to create company.";

      alert(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-fluid add-company-page">
      <div className="add-company-heading">
        <div>
          <h1>Create Company</h1>
          <p>Add a company to your recruitment network.</p>
        </div>

        <button
          type="button"
          className="btn btn-outline-secondary back-button"
          onClick={() => navigate("/companies")}
        >
          <i className="bi bi-arrow-left me-2"></i>
          Back to Companies
        </button>
      </div>

      <div className="add-company-card">
        <div className="add-company-card-header">
          <div className="company-header-icon">
            <i className="bi bi-building"></i>
          </div>

          <div>
            <h2>Company Information</h2>
            <p>Enter the details of the organization you want to register.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="add-company-card-body">
            <div className="form-section">
              <div className="form-section-heading">
                <span className="section-icon">
                  <i className="bi bi-info-circle"></i>
                </span>

                <div>
                  <h3>Basic Details</h3>
                  <p>Provide the company's name and industry information.</p>
                </div>
              </div>

              <div className="row g-4">
                <div className="col-md-6">
                  <label className="form-label">
                    Company Name <span className="required-mark">*</span>
                  </label>

                  <input
                    type="text"
                    className="form-control"
                    name="companyName"
                    placeholder="e.g. Acme Technologies"
                    value={company.companyName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">
                    Industry <span className="required-mark">*</span>
                  </label>

                  <input
                    type="text"
                    className="form-control"
                    name="industry"
                    placeholder="e.g. Information Technology"
                    value={company.industry}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
            </div>

            <div className="form-section">
              <div className="form-section-heading">
                <span className="section-icon">
                  <i className="bi bi-telephone"></i>
                </span>

                <div>
                  <h3>Contact Information</h3>
                  <p>Add the company's contact and location details.</p>
                </div>
              </div>

              <div className="row g-4">
                <div className="col-md-6">
                  <label className="form-label">
                    Email <span className="required-mark">*</span>
                  </label>

                  <input
                    type="email"
                    className="form-control"
                    name="email"
                    placeholder="e.g. contact@company.com"
                    value={company.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Phone Number</label>

                  <input
                    type="tel"
                    className="form-control"
                    name="phoneNumber"
                    placeholder="Enter contact number"
                    value={company.phoneNumber}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Website</label>

                  <input
                    type="url"
                    className="form-control"
                    name="website"
                    placeholder="https://example.com"
                    value={company.website}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Location</label>

                  <input
                    type="text"
                    className="form-control"
                    name="location"
                    placeholder="e.g. Hyderabad, India"
                    value={company.location}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>

            <div className="form-section last-form-section">
              <div className="form-section-heading">
                <span className="section-icon">
                  <i className="bi bi-card-text"></i>
                </span>

                <div>
                  <h3>Additional Information</h3>
                  <p>Add a company logo and a short introduction.</p>
                </div>
              </div>

              <div className="row g-4">
                <div className="col-12">
                  <label className="form-label">Logo URL</label>

                  <input
                    type="url"
                    className="form-control"
                    name="logoUrl"
                    placeholder="https://example.com/logo.png"
                    value={company.logoUrl}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-12">
                  <label className="form-label">Company Description</label>

                  <textarea
                    rows="5"
                    className="form-control"
                    name="description"
                    placeholder="Write a brief introduction about the company..."
                    value={company.description}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="add-company-footer">
            <div className="footer-note">
              <i className="bi bi-shield-check me-2"></i>
              Make sure the company information is accurate.
            </div>

            <div className="d-flex flex-wrap gap-2">
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={resetForm}
                disabled={loading}
              >
                <i className="bi bi-arrow-counterclockwise me-2"></i>
                Reset
              </button>

              <button
                type="button"
                className="btn btn-light cancel-button"
                onClick={() => navigate("/companies")}
                disabled={loading}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="btn btn-primary save-company-button"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2"></span>
                    Saving...
                  </>
                ) : (
                  <>
                    <i className="bi bi-check-circle me-2"></i>
                    Save Company
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddCompany;

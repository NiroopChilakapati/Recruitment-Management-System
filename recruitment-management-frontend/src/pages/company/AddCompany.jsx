import { useState } from "react";
import { useNavigate } from "react-router-dom";
import companyService from "../../services/companyService";

function AddCompany() {
  const navigate = useNavigate();

  const [company, setCompany] = useState({
    companyName: "",
    industry: "",
    website: "",
    email: "",
    phoneNumber: "",
    location: "",
    description: "",
    logoUrl: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setCompany((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setCompany({
      companyName: "",
      industry: "",
      website: "",
      email: "",
      phoneNumber: "",
      location: "",
      description: "",
      logoUrl: "",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      await companyService.createCompany(company);

      alert("Company created successfully.");

      navigate("/admin/companies");
    } catch (error) {
      console.error(error);
      alert("Failed to create company.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-4">
      <div className="card shadow">
        <div className="card-header bg-primary text-white">
          <h3 className="mb-0">Add Company</h3>
        </div>

        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Company Name</label>

                <input
                  type="text"
                  className="form-control"
                  name="companyName"
                  value={company.companyName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Industry</label>

                <input
                  type="text"
                  className="form-control"
                  name="industry"
                  value={company.industry}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Email</label>

                <input
                  type="email"
                  className="form-control"
                  name="email"
                  value={company.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Phone Number</label>

                <input
                  type="text"
                  className="form-control"
                  name="phoneNumber"
                  value={company.phoneNumber}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-6 mb-3">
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

              <div className="col-md-6 mb-3">
                <label className="form-label">Location</label>

                <input
                  type="text"
                  className="form-control"
                  name="location"
                  value={company.location}
                  onChange={handleChange}
                />
              </div>

              <div className="col-12 mb-3">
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

              <div className="col-12 mb-4">
                <label className="form-label">Description</label>

                <textarea
                  rows="5"
                  className="form-control"
                  name="description"
                  value={company.description}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="d-flex gap-2">
              <button
                type="submit"
                className="btn btn-primary"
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

              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => navigate("/admin/companies")}
              >
                Cancel
              </button>

              <button
                type="button"
                className="btn btn-outline-danger"
                onClick={resetForm}
              >
                Reset
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddCompany;

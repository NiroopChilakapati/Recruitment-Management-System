import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import companyService from "../../services/companyService";

function EditCompany() {
  const { id } = useParams();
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

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const loadCompany = async () => {
      try {
        const data = await companyService.getCompanyById(id);

        setCompany({
          companyName: data.companyName || "",
          industry: data.industry || "",
          website: data.website || "",
          email: data.email || "",
          phoneNumber: data.phoneNumber || "",
          location: data.location || "",
          description: data.description || "",
          logoUrl: data.logoUrl || "",
        });
      } catch (error) {
        console.error(error);
        alert("Failed to load company.");
      } finally {
        setLoading(false);
      }
    };

    loadCompany();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setCompany((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (saving) return;

    setSaving(true);

    try {
      await companyService.updateCompany(id, company);
      alert("Company updated successfully.");
      navigate("/companies", { replace: true });
    } catch (error) {
      console.error(error);
      alert("Failed to update company.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary"></div>
        <h5 className="mt-3">Loading Company...</h5>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="card shadow">
        <div className="card-header bg-warning">
          <h3 className="mb-0">Edit Company</h3>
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
                className="btn btn-warning"
                disabled={saving}
              >
                {saving ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2"></span>
                    Updating...
                  </>
                ) : (
                  <>
                    <i className="bi bi-check-circle me-2"></i>
                    Update Company
                  </>
                )}
              </button>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => navigate("/companies")}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default EditCompany;

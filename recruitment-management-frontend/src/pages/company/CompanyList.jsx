import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import companyService from "../../services/companyService";
function CompanyList() {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadCompanies();
  }, []);

  const loadCompanies = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await companyService.getAllCompanies();

      setCompanies(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      setError("Failed to load companies.");
    } finally {
      setLoading(false);
    }
  };

  const deleteCompany = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this company?",
    );

    if (!confirmDelete) return;

    try {
      await companyService.deleteCompany(id);
      loadCompanies();
    } catch (err) {
      console.error(err);
      alert("Failed to delete company.");
    }
  };

  const filteredCompanies = useMemo(() => {
    return companies.filter((company) => {
      const keyword = search.toLowerCase();

      return (
        company.companyName?.toLowerCase().includes(keyword) ||
        company.industry?.toLowerCase().includes(keyword) ||
        company.location?.toLowerCase().includes(keyword) ||
        company.email?.toLowerCase().includes(keyword)
      );
    });
  }, [companies, search]);

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary"></div>

        <h5 className="mt-3">Loading Companies...</h5>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">Company Management</h2>

          <p className="text-muted mb-0">
            Total Companies : {companies.length}
          </p>
        </div>

        <div>
          <button
            className="btn btn-outline-secondary me-2"
            onClick={loadCompanies}
          >
            <i className="bi bi-arrow-clockwise me-2"></i>
            Refresh
          </button>

          <Link to="/companies/add" className="btn btn-primary">
            {" "}
            <i className="bi bi-plus-circle me-2"></i>
            Add Company
          </Link>
        </div>
      </div>

      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <div className="input-group">
            <span className="input-group-text">
              <i className="bi bi-search"></i>
            </span>

            <input
              type="text"
              className="form-control"
              placeholder="Search by company, industry, email or location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="card shadow-sm">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th>ID</th>
                <th>Company</th>
                <th>Industry</th>
                <th>Email</th>
                <th>Location</th>
                <th>Website</th>
                <th width="170">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredCompanies.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center py-5 text-muted">
                    No companies found.
                  </td>
                </tr>
              ) : (
                filteredCompanies.map((company) => (
                  <tr key={company.id}>
                    <td>{company.id}</td>

                    <td>
                      <strong>{company.companyName}</strong>
                    </td>

                    <td>{company.industry}</td>

                    <td>{company.email}</td>

                    <td>{company.location}</td>

                    <td>
                      {company.website ? (
                        <a
                          href={company.website}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Visit
                        </a>
                      ) : (
                        <span className="text-muted">—</span>
                      )}
                    </td>

                    <td>
                      <Link
                        to={`/companies/edit/${company.id}`}
                        className="btn btn-warning btn-sm me-2"
                      >
                        <i className="bi bi-pencil-square"></i>
                      </Link>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => deleteCompany(company.id)}
                      >
                        <i className="bi bi-trash"></i>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default CompanyList;

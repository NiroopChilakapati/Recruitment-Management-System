import { useEffect, useState } from "react";
import axios from "axios";
import ApplicationCard from "../../components/candidate/ApplicationCard";

function MyApplications() {
  const [applications, setApplications] = useState([]);
  const [filteredApplications, setFilteredApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchApplications();
  }, []);

  useEffect(() => {
    const filtered = applications.filter((application) =>
      application.jobTitle.toLowerCase().includes(search.toLowerCase()),
    );

    setFilteredApplications(filtered);
  }, [search, applications]);

  const fetchApplications = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(
        "http://localhost:8080/api/applications/me",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setApplications(response.data);
      setFilteredApplications(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary mb-3"></div>
        <h5 className="text-muted">Loading Applications...</h5>
      </div>
    );
  }

  return (
    <div className="container py-4">
      {/* Page Header */}

      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">
            <i className="bi bi-file-earmark-text me-2 text-primary"></i>
            My Applications
          </h2>

          <p className="text-muted mb-0">
            Track the status of all your job applications.
          </p>
        </div>

        <div className="text-end">
          <div className="badge bg-primary fs-6 px-3 py-2">
            Total Applications : {applications.length}
          </div>
        </div>
      </div>

      {/* Search */}

      <div className="card shadow-sm border-0 mb-4">
        <div className="card-body">
          <div className="row align-items-center">
            <div className="col-lg-5">
              <div className="input-group">
                <span className="input-group-text bg-white">
                  <i className="bi bi-search"></i>
                </span>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Search by Job Title..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Table */}

      {filteredApplications.length === 0 ? (
        <div className="card shadow-sm border-0">
          <div className="card-body text-center py-5">
            <i className="bi bi-inbox display-3 text-secondary"></i>

            <h4 className="mt-3">No Applications Found</h4>

            <p className="text-muted">You haven't applied for any jobs yet.</p>
          </div>
        </div>
      ) : (
        <div className="card shadow-sm border-0">
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-dark">
                  <tr>
                    <th className="ps-4">ID</th>

                    <th>Job Title</th>

                    <th>Candidate</th>

                    <th>Status</th>

                    <th>Applied On</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredApplications.map((application) => (
                    <ApplicationCard
                      key={application.applicationId}
                      application={application}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MyApplications;

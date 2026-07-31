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
        <div className="spinner-border text-primary"></div>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold">My Applications</h2>

          <p className="text-muted">
            Track the status of all your job applications.
          </p>
        </div>
      </div>

      <div className="row mb-3">
        <div className="col-md-4">
          <input
            type="text"
            className="form-control"
            placeholder="Search by Job Title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {filteredApplications.length === 0 ? (
        <div className="alert alert-info">No applications found.</div>
      ) : (
        <div className="table-responsive">
          <table className="table table-bordered table-hover align-middle">
            <thead className="table-dark">
              <tr>
                <th>ID</th>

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
      )}
    </div>
  );
}

export default MyApplications;

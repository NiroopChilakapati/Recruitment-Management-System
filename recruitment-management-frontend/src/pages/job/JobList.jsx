import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import jobService from "../../services/jobService";
function JobList() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadJobs();
  }, []);

  const loadJobs = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await jobService.getAllJobs();

      setJobs(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      setError("Failed to load jobs.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this job?",
    );

    if (!confirmDelete) return;

    try {
      await jobService.deleteJob(id);
      loadJobs();
    } catch (err) {
      console.error(err);
      alert("Failed to delete job.");
    }
  };

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const keyword = search.toLowerCase();

      return (
        job.jobTitle?.toLowerCase().includes(keyword) ||
        job.companyName?.toLowerCase().includes(keyword) ||
        job.location?.toLowerCase().includes(keyword) ||
        job.jobType?.toLowerCase().includes(keyword)
      );
    });
  }, [jobs, search]);

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary"></div>

        <h5 className="mt-3">Loading Jobs...</h5>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">Job Management</h2>

          <p className="text-muted mb-0">Total Jobs : {jobs.length}</p>
        </div>

        <div>
          <button className="btn btn-outline-secondary me-2" onClick={loadJobs}>
            <i className="bi bi-arrow-clockwise me-2"></i>
            Refresh
          </button>

          <Link to="/jobs/add" className="btn btn-primary">
            <i className="bi bi-plus-circle me-2"></i>
            Add Job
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
              placeholder="Search by title, company, location or type..."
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
                <th>Title</th>
                <th>Company</th>
                <th>Location</th>
                <th>Type</th>
                <th>Experience</th>
                <th>Salary</th>
                <th>Vacancies</th>
                <th>Deadline</th>
                <th>Status</th>
                <th width="170">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredJobs.length === 0 ? (
                <tr>
                  <td colSpan="11" className="text-center py-5 text-muted">
                    No jobs found.
                  </td>
                </tr>
              ) : (
                filteredJobs.map((job) => (
                  <tr key={job.jobId}>
                    <td>{job.jobId}</td>

                    <td>
                      <strong>{job.jobTitle}</strong>
                    </td>

                    <td>{job.companyName}</td>

                    <td>{job.location}</td>

                    <td>
                      <span className="badge bg-primary">{job.jobType}</span>
                    </td>

                    <td>{job.experienceRequired} Years</td>

                    <td>₹{Number(job.salary).toLocaleString()}</td>

                    <td>{job.vacancies}</td>

                    <td>{job.applicationDeadline}</td>

                    <td>
                      {job.active ? (
                        <span className="badge bg-success">Active</span>
                      ) : (
                        <span className="badge bg-danger">Inactive</span>
                      )}
                    </td>

                    <td>
                      <Link
                        to={`/jobs/edit/${job.jobId}`}
                        className="btn btn-warning btn-sm me-2"
                      >
                        <i className="bi bi-pencil-square"></i>
                      </Link>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(job.jobId)}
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

export default JobList;

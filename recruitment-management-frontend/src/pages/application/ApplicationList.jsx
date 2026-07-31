import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import applicationService from "../../services/applicationService";
import interviewService from "../../services/interviewService";
import offerService from "../../services/offerService";

function ApplicationList() {
  const navigate = useNavigate();

  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadApplications();
  }, []);

  const loadApplications = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await applicationService.getAllApplications();

      setApplications(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      setError("Failed to load applications.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this application?")) return;

    try {
      await applicationService.deleteApplication(id);
      loadApplications();
    } catch (err) {
      console.error(err);
      alert("Failed to delete application.");
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await applicationService.updateApplicationStatus(id, status);
      loadApplications();
    } catch (err) {
      console.error(err);
      alert("Failed to update application status.");
    }
  };

  const handleScheduleInterview = (applicationId) => {
    navigate("/interviews/add", {
      state: {
        applicationId,
      },
    });
  };

  const handleCreateOffer = async (applicationId) => {
    const offeredSalary = window.prompt("Enter Offered Salary");

    if (!offeredSalary) return;

    const joiningDate = window.prompt("Enter Joining Date (YYYY-MM-DD)");

    if (!joiningDate) return;

    try {
      await offerService.createOffer({
        applicationId,
        offeredSalary: Number(offeredSalary),
        joiningDate,
        offerLetterPath: "",
      });

      alert("Offer created successfully.");

      loadApplications();
    } catch (error) {
      console.error(error);

      if (error.response?.data) {
        alert(JSON.stringify(error.response.data));
      } else {
        alert("Failed to create offer.");
      }
    }
  };

  const filteredApplications = useMemo(() => {
    const keyword = search.toLowerCase();

    return applications.filter((application) => {
      return (
        application.candidateName?.toLowerCase().includes(keyword) ||
        application.jobTitle?.toLowerCase().includes(keyword) ||
        application.companyName?.toLowerCase().includes(keyword) ||
        application.applicationStatus?.toLowerCase().includes(keyword)
      );
    });
  }, [applications, search]);

  const getStatusBadge = (status) => {
    switch (status) {
      case "APPLIED":
        return "secondary";

      case "UNDER_REVIEW":
        return "info";

      case "SHORTLISTED":
        return "primary";

      case "INTERVIEW_SCHEDULED":
        return "warning";

      case "INTERVIEW_COMPLETED":
        return "dark";

      case "OFFERED":
        return "success";

      case "HIRED":
        return "success";

      case "REJECTED":
        return "danger";

      default:
        return "secondary";
    }
  };

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary"></div>

        <h5 className="mt-3">Loading Applications...</h5>
      </div>
    );
  }
  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">Application Management</h2>

          <p className="text-muted mb-0">
            Total Applications : {applications.length}
          </p>
        </div>

        <button className="btn btn-outline-primary" onClick={loadApplications}>
          <i className="bi bi-arrow-clockwise me-2"></i>
          Refresh
        </button>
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
              placeholder="Search Candidate, Company, Job or Status..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="card shadow">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th>ID</th>
                <th>Candidate</th>
                <th>Company</th>
                <th>Job</th>
                <th>Status</th>
                <th>Applied</th>
                <th width="330">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredApplications.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center py-5 text-muted">
                    No Applications Found.
                  </td>
                </tr>
              ) : (
                filteredApplications.map((application) => (
                  <tr key={application.applicationId}>
                    <td>{application.applicationId}</td>

                    <td>
                      <strong>{application.candidateName}</strong>
                    </td>

                    <td>{application.companyName}</td>

                    <td>{application.jobTitle}</td>

                    <td>
                      <span
                        className={`badge bg-${getStatusBadge(
                          application.applicationStatus,
                        )}`}
                      >
                        {application.applicationStatus.replaceAll("_", " ")}
                      </span>

                      <select
                        className="form-select form-select-sm mt-2"
                        value={application.applicationStatus}
                        onChange={(e) =>
                          handleStatusChange(
                            application.applicationId,
                            e.target.value,
                          )
                        }
                      >
                        <option value="APPLIED">APPLIED</option>

                        <option value="UNDER_REVIEW">UNDER REVIEW</option>

                        <option value="SHORTLISTED">SHORTLISTED</option>

                        <option value="INTERVIEW_SCHEDULED">
                          INTERVIEW SCHEDULED
                        </option>

                        <option value="INTERVIEW_COMPLETED">
                          INTERVIEW COMPLETED
                        </option>

                        <option value="OFFERED">OFFERED</option>

                        <option value="HIRED">HIRED</option>

                        <option value="REJECTED">REJECTED</option>
                      </select>
                    </td>

                    <td>
                      {application.appliedAt
                        ? new Date(application.appliedAt).toLocaleString()
                        : "-"}
                    </td>

                    <td>
                      <div className="d-flex flex-wrap gap-2">
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={() =>
                            handleScheduleInterview(application.applicationId)
                          }
                        >
                          <i className="bi bi-calendar-event me-1"></i>
                          Interview
                        </button>

                        <button
                          className="btn btn-success btn-sm"
                          onClick={() =>
                            handleCreateOffer(application.applicationId)
                          }
                        >
                          <i className="bi bi-file-earmark-check me-1"></i>
                          Offer
                        </button>

                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() =>
                            handleDelete(application.applicationId)
                          }
                        >
                          <i className="bi bi-trash"></i>
                        </button>
                      </div>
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

export default ApplicationList;

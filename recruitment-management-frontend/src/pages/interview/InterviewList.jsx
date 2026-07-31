import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import interviewService from "../../services/interviewService";

function InterviewList() {
  const navigate = useNavigate();

  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadInterviews();
  }, []);

  const loadInterviews = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await interviewService.getAllInterviews();

      setInterviews(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      setError("Failed to load interviews.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this interview?")) {
      return;
    }

    try {
      await interviewService.deleteInterview(id);
      loadInterviews();
    } catch (err) {
      console.error(err);
      alert("Failed to delete interview.");
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "SCHEDULED":
        return "primary";
      case "COMPLETED":
        return "success";
      case "CANCELLED":
        return "danger";
      default:
        return "secondary";
    }
  };

  const filteredInterviews = useMemo(() => {
    const keyword = search.toLowerCase();

    return interviews.filter(
      (interview) =>
        interview.candidateName?.toLowerCase().includes(keyword) ||
        interview.jobTitle?.toLowerCase().includes(keyword) ||
        interview.interviewerName?.toLowerCase().includes(keyword) ||
        interview.status?.toLowerCase().includes(keyword),
    );
  }, [interviews, search]);

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary"></div>

        <h5 className="mt-3">Loading Interviews...</h5>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">Interview Management</h2>

          <p className="text-muted mb-0">
            Total Interviews : {interviews.length}
          </p>
        </div>

        <div>
          <button
            className="btn btn-outline-secondary me-2"
            onClick={loadInterviews}
          >
            <i className="bi bi-arrow-clockwise me-2"></i>
            Refresh
          </button>

          <button
            className="btn btn-primary"
            onClick={() => navigate("/interviews/add")}
          >
            <i className="bi bi-plus-circle me-2"></i>
            Schedule Interview
          </button>
        </div>
      </div>

      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <div className="input-group">
            <span className="input-group-text">
              <i className="bi bi-search"></i>
            </span>

            <input
              className="form-control"
              placeholder="Search candidate, interviewer, job or status..."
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
                <th>Candidate</th>
                <th>Job</th>
                <th>Interviewer</th>
                <th>Date</th>
                <th>Status</th>
                <th width="170">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredInterviews.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center py-5 text-muted">
                    No interviews found.
                  </td>
                </tr>
              ) : (
                filteredInterviews.map((interview) => (
                  <tr key={interview.interviewId}>
                    <td>{interview.interviewId}</td>

                    <td>
                      <strong>{interview.candidateName}</strong>
                    </td>

                    <td>{interview.jobTitle}</td>

                    <td>{interview.interviewerName}</td>

                    <td>
                      {interview.interviewDate
                        ? new Date(interview.interviewDate).toLocaleString()
                        : "-"}
                    </td>

                    <td>
                      <span
                        className={`badge bg-${getStatusColor(
                          interview.status,
                        )}`}
                      >
                        {interview.status?.replaceAll("_", " ")}
                      </span>
                    </td>

                    <td>
                      <button
                        className="btn btn-warning btn-sm me-2"
                        onClick={() =>
                          navigate(`/interviews/edit/${interview.interviewId}`)
                        }
                      >
                        <i className="bi bi-pencil-square"></i>
                      </button>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(interview.interviewId)}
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

export default InterviewList;

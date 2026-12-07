import { useEffect, useState } from "react";
import axios from "axios";
import InterviewCard from "../../components/candidate/InterviewCard";

function MyInterviews() {
  const [interviews, setInterviews] = useState([]);
  const [filteredInterviews, setFilteredInterviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchInterviews();
  }, []);

  useEffect(() => {
    const searchTerm = search.trim().toLowerCase();

    const filtered = interviews.filter((interview) =>
      (interview.jobTitle || "").toLowerCase().includes(searchTerm),
    );

    setFilteredInterviews(filtered);
  }, [search, interviews]);

  const fetchInterviews = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(
        "http://localhost:8080/api/interviews/me",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const interviewData = Array.isArray(response.data) ? response.data : [];

      setInterviews(interviewData);
      setFilteredInterviews(interviewData);
    } catch (error) {
      console.error("Error fetching interviews:", error);
    } finally {
      setLoading(false);
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading interviews...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-4">
      {/* Page heading */}
      <div className="mb-4">
        <h2 className="fw-bold">My Interviews</h2>

        <p className="text-muted">
          View your scheduled and completed interviews.
        </p>
      </div>

      {/* Search bar - displayed only when interviews exist */}
      {interviews.length > 0 && (
        <div className="row mb-4">
          <div className="col-md-6 col-lg-5">
            <input
              type="text"
              className="form-control"
              placeholder="Search by Job Title..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      )}

      {/* Empty state - no interviews */}
      {interviews.length === 0 ? (
        <div className="alert alert-info">
          <i className="bi bi-calendar-x me-2"></i>
          No interviews scheduled yet.
        </div>
      ) : filteredInterviews.length === 0 ? (
        /* Empty state - search returned no results */
        <div className="alert alert-info">
          <i className="bi bi-search me-2"></i>
          No interviews match your search.
        </div>
      ) : (
        /* Interview table */
        <div className="table-responsive">
          <table className="table table-bordered table-hover align-middle">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Job</th>
                <th>Date &amp; Time</th>
                <th>Meeting</th>
                <th>Interviewer</th>
                <th>Status</th>
                <th>Feedback</th>
              </tr>
            </thead>

            <tbody>
              {filteredInterviews.map((interview) => (
                <InterviewCard
                  key={interview.interviewId}
                  interview={interview}
                />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default MyInterviews;

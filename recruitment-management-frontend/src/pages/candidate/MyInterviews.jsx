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
    const filtered = interviews.filter((interview) =>
      interview.jobTitle.toLowerCase().includes(search.toLowerCase()),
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

      setInterviews(response.data);
      setFilteredInterviews(response.data);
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
      <div className="mb-4">
        <h2 className="fw-bold">My Interviews</h2>

        <p className="text-muted">
          View your scheduled and completed interviews.
        </p>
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

      {filteredInterviews.length === 0 ? (
        <div className="alert alert-info">No interviews scheduled.</div>
      ) : (
        <div className="table-responsive">
          <table className="table table-bordered table-hover align-middle">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Job</th>
                <th>Date & Time</th>
                <th>Mode</th>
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

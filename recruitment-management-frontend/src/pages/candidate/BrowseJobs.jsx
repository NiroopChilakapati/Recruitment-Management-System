import { useEffect, useState } from "react";
import axios from "axios";
import JobCard from "../../components/candidate/JobCard";

function BrowseJobs() {
  const [jobs, setJobs] = useState([]);
  const [appliedJobs, setAppliedJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);

    await Promise.all([fetchJobs(), fetchAppliedJobs()]);

    setLoading(false);
  };

  const fetchJobs = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(
        "http://localhost:8080/api/jobs/active",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setJobs(response.data);
    } catch (error) {
      console.error(error);

      setMessage("Failed to load jobs.");
      setMessageType("danger");
    }
  };

  const fetchAppliedJobs = async () => {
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

      const jobIds = response.data.map((application) => application.jobId);

      setAppliedJobs(jobIds);
    } catch (error) {
      console.error(error);
    }
  };

  const handleApply = async (jobId) => {
    try {
      const token = localStorage.getItem("token");

      await axios.post(
        `http://localhost:8080/api/applications/me/apply/${jobId}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setAppliedJobs((prev) => [...prev, jobId]);

      setMessage("Application submitted successfully.");

      setMessageType("success");
    } catch (error) {
      console.error(error);

      setMessage(
        error.response?.data?.message || "Failed to apply for the job.",
      );

      setMessageType("danger");
    }

    setTimeout(() => {
      setMessage("");
      setMessageType("");
    }, 3000);
  };

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="mb-4">
        <h2 className="fw-bold">Browse Active Jobs</h2>

        <p className="text-muted">
          Explore available job opportunities and apply with one click.
        </p>
      </div>

      {message && (
        <div
          className={`alert alert-${messageType} alert-dismissible fade show`}
          role="alert"
        >
          {message}

          <button
            type="button"
            className="btn-close"
            onClick={() => {
              setMessage("");
              setMessageType("");
            }}
          ></button>
        </div>
      )}

      <div className="row">
        {jobs.length === 0 ? (
          <div className="col-12">
            <div className="alert alert-info">No active jobs available.</div>
          </div>
        ) : (
          jobs.map((job) => (
            <JobCard
              key={job.jobId}
              job={job}
              onApply={handleApply}
              applied={appliedJobs.includes(job.jobId)}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default BrowseJobs;

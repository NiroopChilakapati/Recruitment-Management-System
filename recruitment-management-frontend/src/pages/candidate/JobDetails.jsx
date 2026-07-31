import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

function JobDetails() {
  const { jobId } = useParams();

  const navigate = useNavigate();

  const [job, setJob] = useState(null);
  const [applied, setApplied] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchJob();
    checkApplied();
  }, []);

  const fetchJob = async () => {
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

      const selectedJob = response.data.find((j) => j.jobId === Number(jobId));

      setJob(selectedJob);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const checkApplied = async () => {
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

      const alreadyApplied = response.data.some(
        (application) => application.jobId === Number(jobId),
      );

      setApplied(alreadyApplied);
    } catch (error) {
      console.error(error);
    }
  };

  const handleApply = async () => {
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

      setApplied(true);

      alert("Application submitted successfully.");
    } catch (error) {
      console.error(error);

      alert(error.response?.data?.message || "Failed to apply.");
    }
  };

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary"></div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger">Job not found.</div>

        <button className="btn btn-secondary" onClick={() => navigate(-1)}>
          Back
        </button>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <button
        className="btn btn-outline-secondary mb-4"
        onClick={() => navigate(-1)}
      >
        <i className="bi bi-arrow-left me-2"></i>
        Back
      </button>

      <div className="card shadow">
        <div className="card-header bg-primary text-white">
          <h3 className="mb-0">{job.jobTitle}</h3>

          <small>{job.companyName}</small>
        </div>

        <div className="card-body">
          <div className="row">
            <div className="col-md-6 mb-3">
              <strong>Location</strong>

              <p>{job.location}</p>
            </div>

            <div className="col-md-6 mb-3">
              <strong>Job Type</strong>

              <p>{job.jobType}</p>
            </div>

            <div className="col-md-6 mb-3">
              <strong>Experience Required</strong>

              <p>{job.experienceRequired} Years</p>
            </div>

            <div className="col-md-6 mb-3">
              <strong>Salary</strong>

              <p>₹ {job.salary}</p>
            </div>

            <div className="col-md-6 mb-3">
              <strong>Vacancies</strong>

              <p>{job.vacancies}</p>
            </div>

            <div className="col-md-6 mb-3">
              <strong>Application Deadline</strong>

              <p>{job.applicationDeadline}</p>
            </div>
          </div>

          <hr />

          <h5>Job Description</h5>

          <p>{job.jobDescription}</p>

          <hr />

          <h5>Required Skills</h5>

          <p>{job.requiredSkills}</p>
        </div>

        <div className="card-footer text-end">
          <button
            className={`btn ${applied ? "btn-success" : "btn-primary"}`}
            disabled={applied}
            onClick={handleApply}
          >
            <i
              className={`bi ${applied ? "bi-check-circle" : "bi-send"} me-2`}
            ></i>

            {applied ? "Already Applied" : "Apply Now"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default JobDetails;

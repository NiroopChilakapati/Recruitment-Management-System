import { Link } from "react-router-dom";

function JobCard({ job, onApply, applied }) {
  return (
    <div className="col-md-6 col-lg-4 mb-4">
      <div className="card h-100 shadow-sm border-0">
        <div className="card-body">
          <h5 className="card-title fw-bold">{job.jobTitle}</h5>

          <p className="text-muted">
            <i className="bi bi-building me-2"></i>
            {job.companyName}
          </p>

          <p>
            <strong>Location:</strong> {job.location}
          </p>

          <p>
            <strong>Job Type:</strong> {job.jobType}
          </p>

          <p>
            <strong>Experience:</strong> {job.experienceRequired} Years
          </p>

          <p>
            <strong>Salary:</strong> ₹{job.salary}
          </p>
        </div>

        <div className="card-footer bg-white">
          <div className="d-flex gap-2">
            <Link
              to={`/jobs/${job.jobId}`}
              className="btn btn-outline-primary flex-fill"
            >
              <i className="bi bi-eye me-1"></i>
              View Details
            </Link>

            <button
              className={`btn ${applied ? "btn-success" : "btn-primary"} flex-fill`}
              disabled={applied}
              onClick={() => onApply(job.jobId)}
            >
              <i
                className={`bi ${applied ? "bi-check-circle" : "bi-send"} me-1`}
              ></i>

              {applied ? "Applied" : "Apply"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default JobCard;

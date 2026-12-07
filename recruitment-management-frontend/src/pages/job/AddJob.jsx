import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import jobService from "../../services/jobService";
import companyService from "../../services/companyService";

function AddJob() {
  const navigate = useNavigate();

  const [companies, setCompanies] = useState([]);
  const [loadingCompanies, setLoadingCompanies] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const initialJobState = {
    jobTitle: "",
    jobDescription: "",
    requiredSkills: "",
    experienceRequired: "",
    salary: "",
    location: "",
    jobType: "FULL_TIME",
    vacancies: 1,
    applicationDeadline: "",
    active: true,
    companyId: "",
  };

  const [job, setJob] = useState(initialJobState);

  useEffect(() => {
    const loadCompanies = async () => {
      try {
        const data = await companyService.getAllCompanies();
        setCompanies(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Error loading companies:", err);
        setError("Unable to load companies. Please try again.");
      } finally {
        setLoadingCompanies(false);
      }
    };

    loadCompanies();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setJob((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    setError("");
    setSuccess("");
  };

  const handleReset = () => {
    setJob(initialJobState);
    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!job.companyId) {
      setError("Please select a company.");
      return;
    }

    if (!job.experienceRequired.trim()) {
      setError("Please enter the required experience.");
      return;
    }

    if (Number(job.vacancies) < 1) {
      setError("Vacancies must be at least 1.");
      return;
    }

    const payload = {
      ...job,
      // Experience remains a STRING.
      // Examples: "0-2 years", "3-5 years", "Fresher"
      experienceRequired: job.experienceRequired.trim(),

      salary: job.salary === "" ? null : Number(job.salary),
      vacancies: Number(job.vacancies),
      companyId: Number(job.companyId),
    };

    setSaving(true);

    try {
      await jobService.createJob(payload);

      setSuccess("Job created successfully!");

      setTimeout(() => {
        navigate("/admin/jobs");
      }, 1000);
    } catch (err) {
      console.error("Job creation failed:", err);

      const message =
        err.response?.data?.message ||
        err.response?.data?.error ||
        "Failed to create job. Please check your details and try again.";

      setError(message);
    } finally {
      setSaving(false);
    }
  };

  if (loadingCompanies) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3 text-muted">Loading companies...</p>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="mb-1">Create Job Posting</h2>
          <p className="text-muted mb-0">
            Add a new opportunity to your recruitment pipeline.
          </p>
        </div>

        <button
          type="button"
          className="btn btn-outline-secondary"
          onClick={() => navigate("/admin/jobs")}
          disabled={saving}
        >
          <i className="bi bi-arrow-left me-2"></i>
          Back to Jobs
        </button>
      </div>

      <div className="card border-0 shadow-sm">
        <div className="card-header bg-white border-bottom py-3">
          <h5 className="mb-1">Job Information</h5>
          <small className="text-muted">
            Enter the details of the position you want to publish.
          </small>
        </div>

        <div className="card-body p-4">
          {error && (
            <div className="alert alert-danger" role="alert">
              <i className="bi bi-exclamation-circle me-2"></i>
              {error}
            </div>
          )}

          {success && (
            <div className="alert alert-success" role="alert">
              <i className="bi bi-check-circle me-2"></i>
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <h6 className="mb-3">Basic Details</h6>

            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label" htmlFor="jobTitle">
                  Job Title <span className="text-danger">*</span>
                </label>

                <input
                  id="jobTitle"
                  type="text"
                  className="form-control"
                  name="jobTitle"
                  placeholder="e.g. Java Developer"
                  value={job.jobTitle}
                  onChange={handleChange}
                  maxLength={150}
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label" htmlFor="companyId">
                  Company <span className="text-danger">*</span>
                </label>

                <select
                  id="companyId"
                  className="form-select"
                  name="companyId"
                  value={job.companyId}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Company</option>

                  {companies.map((company) => {
                    const companyId = company.id ?? company.companyId;

                    return (
                      <option key={companyId} value={companyId}>
                        {company.companyName}
                      </option>
                    );
                  })}
                </select>
              </div>

              <div className="col-12 mb-3">
                <label className="form-label" htmlFor="jobDescription">
                  Job Description <span className="text-danger">*</span>
                </label>

                <textarea
                  id="jobDescription"
                  rows="5"
                  className="form-control"
                  name="jobDescription"
                  placeholder="Describe the role, responsibilities and expectations..."
                  value={job.jobDescription}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-12 mb-4">
                <label className="form-label" htmlFor="requiredSkills">
                  Required Skills
                </label>

                <textarea
                  id="requiredSkills"
                  rows="3"
                  className="form-control"
                  name="requiredSkills"
                  placeholder="e.g. Java, Spring Boot, MySQL, REST APIs"
                  value={job.requiredSkills}
                  onChange={handleChange}
                />
              </div>
            </div>

            <hr className="my-4" />

            <h6 className="mb-3">Requirements and Compensation</h6>

            <div className="row">
              <div className="col-md-4 mb-3">
                <label className="form-label" htmlFor="experienceRequired">
                  Required Experience <span className="text-danger">*</span>
                </label>

                <input
                  id="experienceRequired"
                  type="text"
                  className="form-control"
                  name="experienceRequired"
                  placeholder="e.g. 0-2 years"
                  value={job.experienceRequired}
                  onChange={handleChange}
                  maxLength={50}
                  required
                />

                <small className="text-muted">
                  Examples: Fresher, 0-2 years, 3-5 years
                </small>
              </div>

              <div className="col-md-4 mb-3">
                <label className="form-label" htmlFor="salary">
                  Annual Salary
                </label>

                <input
                  id="salary"
                  type="number"
                  min="0"
                  step="0.01"
                  className="form-control"
                  name="salary"
                  placeholder="e.g. 450000"
                  value={job.salary}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-4 mb-3">
                <label className="form-label" htmlFor="vacancies">
                  Number of Vacancies <span className="text-danger">*</span>
                </label>

                <input
                  id="vacancies"
                  type="number"
                  min="1"
                  className="form-control"
                  name="vacancies"
                  value={job.vacancies}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-4 mb-3">
                <label className="form-label" htmlFor="jobType">
                  Job Type
                </label>

                <select
                  id="jobType"
                  className="form-select"
                  name="jobType"
                  value={job.jobType}
                  onChange={handleChange}
                >
                  <option value="FULL_TIME">Full Time</option>
                  <option value="PART_TIME">Part Time</option>
                  <option value="CONTRACT">Contract</option>
                  <option value="INTERNSHIP">Internship</option>
                  <option value="REMOTE">Remote</option>
                </select>
              </div>

              <div className="col-md-4 mb-3">
                <label className="form-label" htmlFor="location">
                  Location <span className="text-danger">*</span>
                </label>

                <input
                  id="location"
                  type="text"
                  className="form-control"
                  name="location"
                  placeholder="e.g. Hyderabad"
                  value={job.location}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-4 mb-3">
                <label className="form-label" htmlFor="applicationDeadline">
                  Application Deadline
                </label>

                <input
                  id="applicationDeadline"
                  type="date"
                  className="form-control"
                  name="applicationDeadline"
                  value={job.applicationDeadline}
                  onChange={handleChange}
                />
              </div>
            </div>

            <hr className="my-4" />

            <div className="form-check mb-4">
              <input
                id="active"
                type="checkbox"
                className="form-check-input"
                name="active"
                checked={job.active}
                onChange={handleChange}
              />

              <label className="form-check-label" htmlFor="active">
                Active Job Posting
              </label>

              <div className="form-text">
                Active postings can be displayed to candidates.
              </div>
            </div>

            <div className="d-flex flex-wrap gap-2">
              <button
                type="submit"
                className="btn btn-primary px-4"
                disabled={saving}
              >
                {saving ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2"></span>
                    Creating Job...
                  </>
                ) : (
                  <>
                    <i className="bi bi-check-circle me-2"></i>
                    Create Job
                  </>
                )}
              </button>

              <button
                type="button"
                className="btn btn-outline-secondary px-4"
                onClick={handleReset}
                disabled={saving}
              >
                <i className="bi bi-arrow-counterclockwise me-2"></i>
                Reset
              </button>

              <button
                type="button"
                className="btn btn-outline-danger px-4"
                onClick={() => navigate("/admin/jobs")}
                disabled={saving}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddJob;

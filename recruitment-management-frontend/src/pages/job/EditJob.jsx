import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import jobService from "../../services/jobService";
import companyService from "../../services/companyService";

function EditJob() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [job, setJob] = useState({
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
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);

      const [companiesData, jobData] = await Promise.all([
        companyService.getAllCompanies(),
        jobService.getJobById(id),
      ]);

      setCompanies(Array.isArray(companiesData) ? companiesData : []);

      setJob({
        jobTitle: jobData.jobTitle || "",
        jobDescription: jobData.jobDescription || "",
        requiredSkills: jobData.requiredSkills || "",
        experienceRequired: jobData.experienceRequired || "",
        salary: jobData.salary || "",
        location: jobData.location || "",
        jobType: jobData.jobType || "FULL_TIME",
        vacancies: jobData.vacancies || 1,
        applicationDeadline: jobData.applicationDeadline || "",
        active: jobData.active,
        companyId: jobData.companyId || "",
      });
    } catch (error) {
      console.error(error);
      alert("Failed to load job details.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setJob((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSaving(true);

    try {
      await jobService.updateJob(id, {
        ...job,
        experienceRequired: Number(job.experienceRequired),
        salary: Number(job.salary),
        vacancies: Number(job.vacancies),
        companyId: Number(job.companyId),
      });

      alert("Job updated successfully.");

      navigate("/admin/jobs");
    } catch (error) {
      console.error(error);
      alert("Failed to update job.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary"></div>

        <h5 className="mt-3">Loading Job...</h5>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="card shadow">
        <div className="card-header bg-warning">
          <h3 className="mb-0">Edit Job</h3>
        </div>

        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Job Title</label>

                <input
                  type="text"
                  className="form-control"
                  name="jobTitle"
                  value={job.jobTitle}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Company</label>

                <select
                  className="form-select"
                  name="companyId"
                  value={job.companyId}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Company</option>

                  {companies.map((company) => (
                    <option
                      key={company.id ?? company.companyId}
                      value={company.id ?? company.companyId}
                    >
                      {company.companyName}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-12 mb-3">
                <label className="form-label">Job Description</label>

                <textarea
                  rows="5"
                  className="form-control"
                  name="jobDescription"
                  value={job.jobDescription}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-12 mb-3">
                <label className="form-label">Required Skills</label>

                <textarea
                  rows="3"
                  className="form-control"
                  name="requiredSkills"
                  value={job.requiredSkills}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-4 mb-3">
                <label className="form-label">Experience (Years)</label>

                <input
                  type="number"
                  min="0"
                  className="form-control"
                  name="experienceRequired"
                  value={job.experienceRequired}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-4 mb-3">
                <label className="form-label">Salary</label>

                <input
                  type="number"
                  min="0"
                  className="form-control"
                  name="salary"
                  value={job.salary}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-4 mb-3">
                <label className="form-label">Vacancies</label>

                <input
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
                <label className="form-label">Job Type</label>

                <select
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
                <label className="form-label">Location</label>

                <input
                  type="text"
                  className="form-control"
                  name="location"
                  value={job.location}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-4 mb-3">
                <label className="form-label">Application Deadline</label>

                <input
                  type="date"
                  className="form-control"
                  name="applicationDeadline"
                  value={job.applicationDeadline}
                  onChange={handleChange}
                />
              </div>

              <div className="col-12 mb-4">
                <div className="form-check">
                  <input
                    type="checkbox"
                    className="form-check-input"
                    name="active"
                    checked={job.active}
                    onChange={handleChange}
                  />

                  <label className="form-check-label">Active Job Posting</label>
                </div>
              </div>
            </div>

            <div className="d-flex gap-2">
              <button
                type="submit"
                className="btn btn-warning"
                disabled={saving}
              >
                {saving ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2"></span>
                    Updating...
                  </>
                ) : (
                  <>
                    <i className="bi bi-check-circle me-2"></i>
                    Update Job
                  </>
                )}
              </button>

              <button
                type="button"
                className="btn btn-secondary"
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

export default EditJob;

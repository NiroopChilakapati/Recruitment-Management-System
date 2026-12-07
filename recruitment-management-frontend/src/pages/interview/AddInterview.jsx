import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import interviewService from "../../services/interviewService";
import applicationService from "../../services/applicationService";

function AddInterview() {
  const location = useLocation();
  const navigate = useNavigate();

  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    applicationId: "",
    interviewDate: "",
    interviewerName: "",
    meetingLink: "",
    remarks: "",
  });

  useEffect(() => {
    loadApplications();
  }, []);

  useEffect(() => {
    if (location.state?.applicationId) {
      setFormData((prev) => ({
        ...prev,
        applicationId: location.state.applicationId,
      }));
    }
  }, [location.state]);

  const loadApplications = async () => {
    try {
      setLoading(true);

      const data = await applicationService.getAllApplications();

      setApplications(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error loading applications:", error);
      alert("Failed to load applications.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleReset = () => {
    setFormData({
      applicationId: "",
      interviewDate: "",
      interviewerName: "",
      meetingLink: "",
      remarks: "",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSaving(true);

    try {
      await interviewService.createInterview(formData);

      alert("Interview scheduled successfully.");

      // Redirect to the existing admin/recruiter interview listing route
      navigate("/interviews", { replace: true });
    } catch (error) {
      console.error("Error scheduling interview:", error);

      const errorMessage =
        error.response?.data?.message || "Failed to schedule interview.";

      alert(errorMessage);
    } finally {
      setSaving(false);
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading applications...</span>
        </div>

        <h5 className="mt-3">Loading Applications...</h5>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="card shadow">
        <div className="card-header bg-primary text-white">
          <h3 className="mb-0">Schedule Interview</h3>
        </div>

        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="row">
              {/* Application selection */}
              <div className="col-md-6 mb-3">
                <label className="form-label">Application</label>

                <select
                  className="form-select"
                  name="applicationId"
                  value={formData.applicationId}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Application</option>

                  {applications.map((application) => (
                    <option
                      key={application.applicationId}
                      value={application.applicationId}
                    >
                      {application.candidateName} - {application.jobTitle}
                    </option>
                  ))}
                </select>
              </div>

              {/* Interview date */}
              <div className="col-md-6 mb-3">
                <label className="form-label">Interview Date</label>

                <input
                  type="datetime-local"
                  className="form-control"
                  name="interviewDate"
                  value={formData.interviewDate}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Interviewer name */}
              <div className="col-md-6 mb-3">
                <label className="form-label">Interviewer Name</label>

                <input
                  type="text"
                  className="form-control"
                  name="interviewerName"
                  value={formData.interviewerName}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Meeting link */}
              <div className="col-md-6 mb-3">
                <label className="form-label">Meeting Link</label>

                <input
                  type="url"
                  className="form-control"
                  name="meetingLink"
                  value={formData.meetingLink}
                  onChange={handleChange}
                />
              </div>

              {/* Remarks */}
              <div className="col-12 mb-4">
                <label className="form-label">Remarks</label>

                <textarea
                  rows="4"
                  className="form-control"
                  name="remarks"
                  value={formData.remarks}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Form actions */}
            <div className="d-flex gap-2">
              <button
                type="submit"
                className="btn btn-primary"
                disabled={saving}
              >
                {saving ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2"></span>
                    Scheduling...
                  </>
                ) : (
                  <>
                    <i className="bi bi-calendar-check me-2"></i>
                    Schedule Interview
                  </>
                )}
              </button>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleReset}
                disabled={saving}
              >
                Reset
              </button>

              <button
                type="button"
                className="btn btn-outline-danger"
                onClick={() => navigate("/interviews")}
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

export default AddInterview;

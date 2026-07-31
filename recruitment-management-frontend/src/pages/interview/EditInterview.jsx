import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import interviewService from "../../services/interviewService";
import applicationService from "../../services/applicationService";

function EditInterview() {
  const { id } = useParams();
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
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);

      const [applicationsData, interview] = await Promise.all([
        applicationService.getAllApplications(),
        interviewService.getInterviewById(id),
      ]);

      setApplications(Array.isArray(applicationsData) ? applicationsData : []);

      setFormData({
        applicationId: interview.applicationId || "",
        interviewDate: interview.interviewDate
          ? interview.interviewDate.slice(0, 16)
          : "",
        interviewerName: interview.interviewerName || "",
        meetingLink: interview.meetingLink || "",
        remarks: interview.remarks || "",
      });
    } catch (error) {
      console.error(error);
      alert("Failed to load interview.");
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

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSaving(true);

    try {
      await interviewService.updateInterview(id, formData);

      alert("Interview updated successfully.");

      navigate("/admin/interviews");
    } catch (error) {
      console.error(error);
      alert("Failed to update interview.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary"></div>

        <h5 className="mt-3">Loading Interview...</h5>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="card shadow">
        <div className="card-header bg-warning">
          <h3 className="mb-0">Edit Interview</h3>
        </div>

        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="row">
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
                    Update Interview
                  </>
                )}
              </button>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => navigate("/admin/interviews")}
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

export default EditInterview;

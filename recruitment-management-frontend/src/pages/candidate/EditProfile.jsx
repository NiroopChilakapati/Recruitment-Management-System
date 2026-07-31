import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import candidateService from "../../services/candidateService";

function EditProfile() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    dateOfBirth: "",
    gender: "",
    address: "",
    city: "",
    state: "",
    country: "",
    pincode: "",
    experience: "",
    currentCompany: "",
    currentDesignation: "",
    highestQualification: "",
    skills: "",
    resumePath: "",
    linkedinUrl: "",
    githubUrl: "",
    portfolioUrl: "",
  });

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const profile = await candidateService.getMyProfile();

      setFormData({
        dateOfBirth: profile.dateOfBirth || "",
        gender: profile.gender || "",
        address: profile.address || "",
        city: profile.city || "",
        state: profile.state || "",
        country: profile.country || "",
        pincode: profile.pincode || "",
        experience: profile.experience ?? "",
        currentCompany: profile.currentCompany || "",
        currentDesignation: profile.currentDesignation || "",
        highestQualification: profile.highestQualification || "",
        skills: profile.skills || "",
        resumePath: profile.resumePath || "",
        linkedinUrl: profile.linkedinUrl || "",
        githubUrl: profile.githubUrl || "",
        portfolioUrl: profile.portfolioUrl || "",
      });
    } catch (error) {
      console.error(error);
      alert("Failed to load profile.");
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

    try {
      await candidateService.updateMyProfile(formData);

      alert("Profile updated successfully.");

      navigate("/candidate/my-profile");
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Update failed.");
    }
  };

  return (
    <div className="container mt-4">
      <div className="card shadow">
        <div className="card-header">
          <h3>Edit Profile</h3>
        </div>

        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Date of Birth</label>
                <input
                  type="date"
                  name="dateOfBirth"
                  className="form-control"
                  value={formData.dateOfBirth}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Gender</label>
                <input
                  type="text"
                  name="gender"
                  className="form-control"
                  value={formData.gender}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-12 mb-3">
                <label className="form-label">Address</label>
                <input
                  type="text"
                  name="address"
                  className="form-control"
                  value={formData.address}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-4 mb-3">
                <label className="form-label">City</label>
                <input
                  type="text"
                  name="city"
                  className="form-control"
                  value={formData.city}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-4 mb-3">
                <label className="form-label">State</label>
                <input
                  type="text"
                  name="state"
                  className="form-control"
                  value={formData.state}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-4 mb-3">
                <label className="form-label">Country</label>
                <input
                  type="text"
                  name="country"
                  className="form-control"
                  value={formData.country}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-4 mb-3">
                <label className="form-label">Pincode</label>
                <input
                  type="text"
                  name="pincode"
                  className="form-control"
                  value={formData.pincode}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-4 mb-3">
                <label className="form-label">Experience</label>
                <input
                  type="number"
                  name="experience"
                  className="form-control"
                  value={formData.experience}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-4 mb-3">
                <label className="form-label">Highest Qualification</label>
                <input
                  type="text"
                  name="highestQualification"
                  className="form-control"
                  value={formData.highestQualification}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Current Company</label>
                <input
                  type="text"
                  name="currentCompany"
                  className="form-control"
                  value={formData.currentCompany}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Current Designation</label>
                <input
                  type="text"
                  name="currentDesignation"
                  className="form-control"
                  value={formData.currentDesignation}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-12 mb-3">
                <label className="form-label">Skills</label>
                <textarea
                  rows="3"
                  name="skills"
                  className="form-control"
                  value={formData.skills}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-12 mb-3">
                <label className="form-label">Resume URL</label>
                <input
                  type="text"
                  name="resumePath"
                  className="form-control"
                  value={formData.resumePath}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-12 mb-3">
                <label className="form-label">LinkedIn URL</label>
                <input
                  type="text"
                  name="linkedinUrl"
                  className="form-control"
                  value={formData.linkedinUrl}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-12 mb-3">
                <label className="form-label">GitHub URL</label>
                <input
                  type="text"
                  name="githubUrl"
                  className="form-control"
                  value={formData.githubUrl}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-12 mb-4">
                <label className="form-label">Portfolio URL</label>
                <input
                  type="text"
                  name="portfolioUrl"
                  className="form-control"
                  value={formData.portfolioUrl}
                  onChange={handleChange}
                />
              </div>
            </div>

            <button type="submit" className="btn btn-success me-2">
              Save Changes
            </button>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate("/candidate/my-profile")}
            >
              Cancel
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default EditProfile;

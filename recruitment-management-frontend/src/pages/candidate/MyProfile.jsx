import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import candidateService from "../../services/candidateService";

function MyProfile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const data = await candidateService.getMyProfile();
      setProfile(data);
    } catch (error) {
      console.error(error);
      alert("Failed to load profile.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container mt-5 text-center">
        <div className="spinner-border text-primary"></div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger">Unable to load profile.</div>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>
          <i className="bi bi-person-circle me-2"></i>
          My Profile
        </h2>

        <Link to="/candidate/edit-profile" className="btn btn-primary">
          <i className="bi bi-pencil-square me-2"></i>
          Edit Profile
        </Link>
      </div>

      <div className="card shadow">
        <div className="card-body">
          <h5 className="mb-3">Profile Completion</h5>

          <div className="progress mb-2" style={{ height: "25px" }}>
            <div
              className="progress-bar"
              role="progressbar"
              style={{
                width: `${profile.profileCompletion}%`,
              }}
            >
              {profile.profileCompletion}%
            </div>
          </div>

          <hr />

          <div className="row">
            <div className="col-md-6 mb-3">
              <strong>Full Name</strong>
              <p>{profile.fullName}</p>
            </div>

            <div className="col-md-6 mb-3">
              <strong>Email</strong>
              <p>{profile.email}</p>
            </div>

            <div className="col-md-6 mb-3">
              <strong>Date of Birth</strong>
              <p>{profile.dateOfBirth || "-"}</p>
            </div>

            <div className="col-md-6 mb-3">
              <strong>Gender</strong>
              <p>{profile.gender || "-"}</p>
            </div>

            <div className="col-md-6 mb-3">
              <strong>Address</strong>
              <p>{profile.address || "-"}</p>
            </div>

            <div className="col-md-6 mb-3">
              <strong>City</strong>
              <p>{profile.city || "-"}</p>
            </div>

            <div className="col-md-6 mb-3">
              <strong>State</strong>
              <p>{profile.state || "-"}</p>
            </div>

            <div className="col-md-6 mb-3">
              <strong>Country</strong>
              <p>{profile.country || "-"}</p>
            </div>

            <div className="col-md-6 mb-3">
              <strong>Pincode</strong>
              <p>{profile.pincode || "-"}</p>
            </div>

            <div className="col-md-6 mb-3">
              <strong>Experience</strong>
              <p>{profile.experience ?? "-"}</p>
            </div>

            <div className="col-md-6 mb-3">
              <strong>Current Company</strong>
              <p>{profile.currentCompany || "-"}</p>
            </div>

            <div className="col-md-6 mb-3">
              <strong>Current Designation</strong>
              <p>{profile.currentDesignation || "-"}</p>
            </div>

            <div className="col-md-6 mb-3">
              <strong>Highest Qualification</strong>
              <p>{profile.highestQualification || "-"}</p>
            </div>

            <div className="col-md-12 mb-3">
              <strong>Skills</strong>
              <p>{profile.skills || "-"}</p>
            </div>

            <div className="col-md-12 mb-3">
              <strong>Resume</strong>
              {profile.resumePath ? (
                <a href={profile.resumePath} target="_blank" rel="noreferrer">
                  View Resume
                </a>
              ) : (
                <p>-</p>
              )}
            </div>

            <div className="col-md-12 mb-3">
              <strong>LinkedIn</strong>
              {profile.linkedinUrl ? (
                <a href={profile.linkedinUrl} target="_blank" rel="noreferrer">
                  {profile.linkedinUrl}
                </a>
              ) : (
                <p>-</p>
              )}
            </div>

            <div className="col-md-12 mb-3">
              <strong>GitHub</strong>
              {profile.githubUrl ? (
                <a href={profile.githubUrl} target="_blank" rel="noreferrer">
                  {profile.githubUrl}
                </a>
              ) : (
                <p>-</p>
              )}
            </div>

            <div className="col-md-12">
              <strong>Portfolio</strong>
              {profile.portfolioUrl ? (
                <a href={profile.portfolioUrl} target="_blank" rel="noreferrer">
                  {profile.portfolioUrl}
                </a>
              ) : (
                <p>-</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MyProfile;

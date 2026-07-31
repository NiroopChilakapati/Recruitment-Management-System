import DashboardCard from "../../components/common/DashboardCard";

function RecruiterDashboard() {
  return (
    <div className="container dashboard-container">
      <div className="mb-5">
        <h2 className="page-title">Welcome, Recruiter 👋</h2>

        <p className="page-subtitle">
          Manage job postings, applications, interviews and offers from one
          place.
        </p>
      </div>

      {/* Summary Section */}

      <div className="row mb-5">
        <div className="col-md-3 mb-4">
          <div className="card text-center">
            <div className="card-body">
              <i className="bi bi-briefcase-fill display-5 text-primary"></i>
              <h3 className="mt-3">Jobs</h3>
              <small className="text-muted">Manage job postings</small>
            </div>
          </div>
        </div>

        <div className="col-md-3 mb-4">
          <div className="card text-center">
            <div className="card-body">
              <i className="bi bi-file-earmark-text-fill display-5 text-success"></i>
              <h3 className="mt-3">Applications</h3>
              <small className="text-muted">Review applications</small>
            </div>
          </div>
        </div>

        <div className="col-md-3 mb-4">
          <div className="card text-center">
            <div className="card-body">
              <i className="bi bi-camera-video-fill display-5 text-warning"></i>
              <h3 className="mt-3">Interviews</h3>
              <small className="text-muted">Schedule interviews</small>
            </div>
          </div>
        </div>

        <div className="col-md-3 mb-4">
          <div className="card text-center">
            <div className="card-body">
              <i className="bi bi-gift-fill display-5 text-danger"></i>
              <h3 className="mt-3">Offers</h3>
              <small className="text-muted">Send offers</small>
            </div>
          </div>
        </div>
      </div>

      <h3 className="fw-bold mb-4">Quick Actions</h3>

      <div className="row">
        <DashboardCard
          title="Jobs"
          description="Create, update and manage job postings."
          icon="bi-briefcase-fill"
          to="/recruiter/jobs"
        />

        <DashboardCard
          title="Applications"
          description="Review and manage candidate applications."
          icon="bi-file-earmark-text-fill"
          to="/recruiter/applications"
        />

        <DashboardCard
          title="Interviews"
          description="Schedule and manage interviews."
          icon="bi-camera-video-fill"
          to="/recruiter/interviews"
        />

        <DashboardCard
          title="Offers"
          description="Create and manage candidate offers."
          icon="bi-gift-fill"
          to="/recruiter/offers"
        />
      </div>
    </div>
  );
}

export default RecruiterDashboard;

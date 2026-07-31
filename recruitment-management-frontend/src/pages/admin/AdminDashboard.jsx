import DashboardCard from "../../components/common/DashboardCard";

function AdminDashboard() {
  return (
    <div className="container dashboard-container">
      <div className="mb-5">
        <h2 className="page-title">Welcome, Admin 👋</h2>

        <p className="page-subtitle">
          Manage your recruitment platform from one centralized dashboard.
        </p>
      </div>

      {/* Summary Cards */}

      <div className="row mb-5">
        <div className="col-md-3 mb-4">
          <div className="card text-center">
            <div className="card-body">
              <i className="bi bi-buildings display-5 text-primary"></i>
              <h3 className="mt-3">Companies</h3>
              <small className="text-muted">Manage organization records</small>
            </div>
          </div>
        </div>

        <div className="col-md-3 mb-4">
          <div className="card text-center">
            <div className="card-body">
              <i className="bi bi-briefcase-fill display-5 text-success"></i>
              <h3 className="mt-3">Jobs</h3>
              <small className="text-muted">Active job postings</small>
            </div>
          </div>
        </div>

        <div className="col-md-3 mb-4">
          <div className="card text-center">
            <div className="card-body">
              <i className="bi bi-people-fill display-5 text-warning"></i>
              <h3 className="mt-3">Candidates</h3>
              <small className="text-muted">Registered candidates</small>
            </div>
          </div>
        </div>

        <div className="col-md-3 mb-4">
          <div className="card text-center">
            <div className="card-body">
              <i className="bi bi-file-earmark-text-fill display-5 text-danger"></i>
              <h3 className="mt-3">Applications</h3>
              <small className="text-muted">Track applications</small>
            </div>
          </div>
        </div>
      </div>

      <h3 className="fw-bold mb-4">Quick Actions</h3>

      <div className="row">
        <DashboardCard
          title="Companies"
          description="Add, update and manage companies."
          icon="bi-buildings"
          to="/admin/companies"
        />

        <DashboardCard
          title="Jobs"
          description="Create and manage job postings."
          icon="bi-briefcase-fill"
          to="/admin/jobs"
        />

        <DashboardCard
          title="Candidates"
          description="Manage candidate profiles."
          icon="bi-people-fill"
          to="/admin/candidates"
        />

        <DashboardCard
          title="Applications"
          description="Track recruitment applications."
          icon="bi-file-earmark-text-fill"
          to="/admin/applications"
        />

        <DashboardCard
          title="Interviews"
          description="Schedule candidate interviews."
          icon="bi-camera-video-fill"
          to="/admin/interviews"
        />

        <DashboardCard
          title="Offers"
          description="Manage candidate offers."
          icon="bi-gift-fill"
          to="/admin/offers"
        />
      </div>
    </div>
  );
}

export default AdminDashboard;

import DashboardCard from "../../components/common/DashboardCard";

function CandidateDashboard() {
  return (
    <div className="container py-4">
      <div className="mb-4">
        <h2 className="fw-bold">Welcome 👋</h2>

        <p className="text-muted">
          Welcome! Manage your job search, applications, interviews, offers and
          profile from one place.
        </p>
      </div>

      <div className="row">
        <DashboardCard
          title="Browse Jobs"
          description="View all active job openings."
          icon="bi-briefcase-fill"
          to="/jobs/active"
        />

        <DashboardCard
          title="My Applications"
          description="Track your application status."
          icon="bi-file-earmark-text-fill"
          to="/my-applications"
        />

        <DashboardCard
          title="My Interviews"
          description="View upcoming interviews."
          icon="bi-camera-video-fill"
          to="/my-interviews"
        />

        <DashboardCard
          title="My Offers"
          description="Accept or reject job offers."
          icon="bi-gift-fill"
          to="/my-offers"
        />

        <DashboardCard
          title="My Profile"
          description="View and update your profile."
          icon="bi-person-circle"
          to="/candidate/my-profile"
        />
      </div>
    </div>
  );
}

export default CandidateDashboard;

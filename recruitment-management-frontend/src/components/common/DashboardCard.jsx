import { Link } from "react-router-dom";

function DashboardCard({ title, description, icon, to }) {
  return (
    <div className="col-md-6 col-lg-4 col-xl-3 mb-4">
      <Link to={to} className="text-decoration-none">
        <div className="dashboard-card h-100">
          <div className="dashboard-icon">
            <i className={`bi ${icon}`}></i>
          </div>

          <h4 className="dashboard-title">{title}</h4>

          <p className="dashboard-description">{description}</p>

          <div className="dashboard-action">
            Open
            <i className="bi bi-arrow-right ms-2"></i>
          </div>
        </div>
      </Link>
    </div>
  );
}

export default DashboardCard;

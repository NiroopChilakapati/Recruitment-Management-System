function ApplicationCard({ application }) {
  const getStatusBadge = (status) => {
    switch (status) {
      case "APPLIED":
        return "bg-primary";

      case "UNDER_REVIEW":
        return "bg-info text-dark";

      case "SHORTLISTED":
        return "bg-warning text-dark";

      case "INTERVIEW_SCHEDULED":
        return "bg-secondary";

      case "INTERVIEW_COMPLETED":
        return "bg-dark";

      case "OFFERED":
        return "bg-success";

      case "HIRED":
        return "bg-success";

      case "REJECTED":
        return "bg-danger";

      case "WITHDRAWN":
        return "bg-light text-dark border";

      default:
        return "bg-secondary";
    }
  };

  const formatStatus = (status) => {
    return status
      .replaceAll("_", " ")
      .toLowerCase()
      .replace(/\b\w/g, (char) => char.toUpperCase());
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <tr>
      <td className="ps-4 fw-semibold">#{application.applicationId}</td>

      <td className="fw-semibold">{application.jobTitle}</td>

      <td>{application.candidateName}</td>

      <td>
        <span
          className={`badge rounded-pill px-3 py-2 ${getStatusBadge(
            application.applicationStatus,
          )}`}
        >
          {formatStatus(application.applicationStatus)}
        </span>
      </td>

      <td className="text-muted">{formatDate(application.appliedAt)}</td>
    </tr>
  );
}

export default ApplicationCard;

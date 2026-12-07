function InterviewCard({ interview }) {
  const getStatusBadge = (status) => {
    switch (status) {
      case "SCHEDULED":
        return "bg-primary";
      case "COMPLETED":
        return "bg-success";
      case "CANCELLED":
        return "bg-danger";
      case "RESCHEDULED":
        return "bg-warning text-dark";
      default:
        return "bg-secondary";
    }
  };

  const formatStatus = (status) => {
    if (!status) return "-";

    return status
      .replaceAll("_", " ")
      .toLowerCase()
      .replace(/\b\w/g, (char) => char.toUpperCase());
  };

  const formatDate = (date) => {
    if (!date) return "-";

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
      <td className="ps-4 fw-semibold">#{interview.interviewId}</td>

      <td className="fw-semibold">{interview.jobTitle || "-"}</td>

      <td>{formatDate(interview.interviewDate)}</td>

      <td>
        {interview.meetingLink ? (
          <a
            href={interview.meetingLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-decoration-none"
          >
            <i className="bi bi-camera-video me-1"></i>
            Join Meeting
          </a>
        ) : (
          <span className="text-muted">Not provided</span>
        )}
      </td>

      <td>{interview.interviewerName || "-"}</td>

      <td>
        <span
          className={`badge rounded-pill px-3 py-2 ${getStatusBadge(
            interview.status,
          )}`}
        >
          {formatStatus(interview.status)}
        </span>
      </td>

      <td>{interview.remarks || "Not available"}</td>
    </tr>
  );
}

export default InterviewCard;

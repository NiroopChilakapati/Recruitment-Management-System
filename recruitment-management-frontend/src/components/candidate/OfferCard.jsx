function OfferCard({ offer, onAccept, onReject }) {
  const getStatusBadge = (status) => {
    switch (status) {
      case "PENDING":
        return "bg-warning text-dark";

      case "ACCEPTED":
        return "bg-success";

      case "REJECTED":
        return "bg-danger";

      default:
        return "bg-secondary";
    }
  };

  return (
    <tr>
      <td>{offer.offerId}</td>

      <td>{offer.jobTitle}</td>

      <td>₹ {Number(offer.offeredSalary).toLocaleString()}</td>

      <td>
        {offer.joiningDate
          ? new Date(offer.joiningDate).toLocaleDateString()
          : "-"}
      </td>

      <td>
        <span className={`badge ${getStatusBadge(offer.status)}`}>
          {offer.status}
        </span>
      </td>

      <td>
        {offer.status === "PENDING" ? (
          <div className="d-flex gap-2">
            <button
              className="btn btn-success btn-sm"
              onClick={() => onAccept(offer.offerId)}
            >
              <i className="bi bi-check-circle me-1"></i>
              Accept
            </button>

            <button
              className="btn btn-danger btn-sm"
              onClick={() => onReject(offer.offerId)}
            >
              <i className="bi bi-x-circle me-1"></i>
              Reject
            </button>
          </div>
        ) : (
          <span className="text-muted">-</span>
        )}
      </td>
    </tr>
  );
}

export default OfferCard;

import { useEffect, useMemo, useState } from "react";
import offerService from "../../services/offerService";

function OfferList() {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadOffers();
  }, []);

  const loadOffers = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await offerService.getAllOffers();
      setOffers(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      setError("Failed to load offers.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this offer?")) {
      return;
    }

    try {
      await offerService.deleteOffer(id);
      loadOffers();
    } catch (err) {
      console.error(err);
      alert("Failed to delete offer.");
    }
  };

  const getBadgeColor = (status) => {
    switch (status) {
      case "PENDING":
        return "warning";
      case "ACCEPTED":
        return "success";
      case "REJECTED":
        return "danger";
      default:
        return "secondary";
    }
  };

  const filteredOffers = useMemo(() => {
    const keyword = search.toLowerCase();

    return offers.filter(
      (offer) =>
        offer.offerId?.toString().includes(keyword) ||
        offer.applicationId?.toString().includes(keyword) ||
        offer.status?.toLowerCase().includes(keyword),
    );
  }, [offers, search]);

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary"></div>
        <h5 className="mt-3">Loading Offers...</h5>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">Offer Management</h2>
          <p className="text-muted mb-0">Total Offers : {offers.length}</p>
        </div>

        <button className="btn btn-outline-secondary" onClick={loadOffers}>
          <i className="bi bi-arrow-clockwise me-2"></i>
          Refresh
        </button>
      </div>

      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <div className="input-group">
            <span className="input-group-text">
              <i className="bi bi-search"></i>
            </span>

            <input
              className="form-control"
              placeholder="Search by Offer ID, Application ID or Status..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="card shadow-sm">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th>Offer ID</th>
                <th>Application</th>
                <th>Salary</th>
                <th>Joining Date</th>
                <th>Status</th>
                <th>Offer Letter</th>
                <th>Created</th>
                <th width="120">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredOffers.length === 0 ? (
                <tr>
                  <td colSpan="8" className="text-center py-5 text-muted">
                    No offers found.
                  </td>
                </tr>
              ) : (
                filteredOffers.map((offer) => (
                  <tr key={offer.offerId}>
                    <td>{offer.offerId}</td>

                    <td>{offer.applicationId}</td>

                    <td>{offer.offeredSalary}</td>

                    <td>
                      {offer.joiningDate
                        ? new Date(offer.joiningDate).toLocaleDateString()
                        : "-"}
                    </td>

                    <td>
                      <span
                        className={`badge bg-${getBadgeColor(offer.status)}`}
                      >
                        {offer.status}
                      </span>
                    </td>

                    <td>
                      {offer.offerLetterPath ? (
                        <a
                          href={offer.offerLetterPath}
                          target="_blank"
                          rel="noreferrer"
                          className="btn btn-sm btn-info"
                        >
                          <i className="bi bi-file-earmark-text"></i>
                        </a>
                      ) : (
                        "-"
                      )}
                    </td>

                    <td>
                      {offer.createdAt
                        ? new Date(offer.createdAt).toLocaleString()
                        : "-"}
                    </td>

                    <td>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(offer.offerId)}
                      >
                        <i className="bi bi-trash"></i>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default OfferList;

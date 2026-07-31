import { useEffect, useState } from "react";
import axios from "axios";
import OfferCard from "../../components/candidate/OfferCard";

function MyOffers() {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOffers();
  }, []);

  const fetchOffers = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get("http://localhost:8080/api/offers/me", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setOffers(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleAccept = async (offerId) => {
    try {
      const token = localStorage.getItem("token");

      await axios.put(
        `http://localhost:8080/api/offers/${offerId}/accept`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      fetchOffers();
    } catch (error) {
      console.error(error);
    }
  };

  const handleReject = async (offerId) => {
    try {
      const token = localStorage.getItem("token");

      await axios.put(
        `http://localhost:8080/api/offers/${offerId}/reject`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      fetchOffers();
    } catch (error) {
      console.error(error);
    }
  };

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary"></div>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="mb-4">
        <h2 className="fw-bold">My Offers</h2>

        <p className="text-muted">View and respond to your job offers.</p>
      </div>

      {offers.length === 0 ? (
        <div className="alert alert-info">No offers available.</div>
      ) : (
        <div className="table-responsive">
          <table className="table table-bordered table-hover align-middle">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Job</th>
                <th>Salary</th>
                <th>Offer Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {offers.map((offer) => (
                <OfferCard
                  key={offer.offerId}
                  offer={offer}
                  onAccept={handleAccept}
                  onReject={handleReject}
                />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default MyOffers;

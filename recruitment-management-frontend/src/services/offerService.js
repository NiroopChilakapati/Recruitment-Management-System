import axios from "../api/axios";

const getAllOffers = async () => {
  const response = await axios.get("/offers");
  return response.data;
};

const getOfferById = async (id) => {
  const response = await axios.get(`/offers/${id}`);
  return response.data;
};

const createOffer = async (offer) => {
  const response = await axios.post("/offers", offer);
  return response.data;
};

const updateOffer = async (id, offer) => {
  const response = await axios.put(`/offers/${id}`, offer);
  return response.data;
};

const deleteOffer = async (id) => {
  const response = await axios.delete(`/offers/${id}`);
  return response.data;
};

const getCurrentCandidateOffers = async () => {
  const response = await axios.get("/offers/me");
  return response.data;
};

const acceptOffer = async (id) => {
  const response = await axios.put(`/offers/${id}/accept`);
  return response.data;
};

const rejectOffer = async (id) => {
  const response = await axios.put(`/offers/${id}/reject`);
  return response.data;
};

export default {
  getAllOffers,
  getOfferById,
  createOffer,
  updateOffer,
  deleteOffer,
  getCurrentCandidateOffers,
  acceptOffer,
  rejectOffer,
};

import axios from "../api/axios";

const getAllCandidates = async () => {
  const response = await axios.get("/candidates");
  return response.data;
};

const getCandidateById = async (id) => {
  const response = await axios.get(`/candidates/${id}`);
  return response.data;
};

const createCandidate = async (candidate) => {
  const response = await axios.post("/candidates", candidate);
  return response.data;
};

const updateCandidate = async (id, candidate) => {
  const response = await axios.put(`/candidates/${id}`, candidate);
  return response.data;
};

const deleteCandidate = async (id) => {
  const response = await axios.delete(`/candidates/${id}`);
  return response.data;
};

const getCandidatesBySkill = async (skill) => {
  const response = await axios.get(`/candidates/skills/${skill}`);
  return response.data;
};
const getMyProfile = async () => {
  const response = await axios.get("/candidates/me");
  return response.data;
};

const updateMyProfile = async (data) => {
  const response = await axios.put("/candidates/me", data);
  return response.data;
};

export default {
  createCandidate,
  getAllCandidates,
  getCandidateById,
  updateCandidate,
  deleteCandidate,
  getCandidatesBySkill,

  getMyProfile,
  updateMyProfile,
};

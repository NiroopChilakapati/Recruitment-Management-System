import axios from "../api/axios";

// Candidate operations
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
  const response = await axios.get(
    `/candidates/skills/${encodeURIComponent(skill)}`,
  );
  return response.data;
};

// Candidate self-profile operations
const getMyProfile = async () => {
  const response = await axios.get("/candidates/me");
  return response.data;
};

const updateMyProfile = async (data) => {
  const response = await axios.put("/candidates/me", data);
  return response.data;
};

// Admin candidate management operations
const getAllCandidatesForAdmin = async () => {
  const response = await axios.get("/admin/candidates");
  return response.data;
};

const getCandidateForAdmin = async (candidateId) => {
  const response = await axios.get(`/admin/candidates/${candidateId}`);
  return response.data;
};

const blockCandidate = async (candidateId) => {
  const response = await axios.patch(`/admin/candidates/${candidateId}/block`);
  return response.data;
};

const unblockCandidate = async (candidateId) => {
  const response = await axios.patch(
    `/admin/candidates/${candidateId}/unblock`,
  );
  return response.data;
};

const deleteCandidateForAdmin = async (candidateId) => {
  const response = await axios.delete(`/admin/candidates/${candidateId}`);
  return response.data;
};

export default {
  // Candidate operations
  createCandidate,
  getAllCandidates,
  getCandidateById,
  updateCandidate,
  deleteCandidate,
  getCandidatesBySkill,

  // Self-profile operations
  getMyProfile,
  updateMyProfile,

  // Admin operations
  getAllCandidatesForAdmin,
  getCandidateForAdmin,
  blockCandidate,
  unblockCandidate,
  deleteCandidateForAdmin,
};

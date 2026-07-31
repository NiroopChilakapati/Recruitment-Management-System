import axios from "../api/axios";

const getAllUsers = async () => {
  const response = await axios.get("/users");
  return response.data;
};

const getUserById = async (id) => {
  const response = await axios.get(`/users/${id}`);
  return response.data;
};

const getUsersByRole = async (role) => {
  const response = await axios.get(`/users/role/${role}`);
  return response.data;
};

const getCandidateUsers = async () => {
  const response = await axios.get("/users/candidates");
  return response.data;
};

export default {
  getAllUsers,
  getUserById,
  getUsersByRole,
  getCandidateUsers,
};

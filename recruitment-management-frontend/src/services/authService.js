import axios from "../api/axios";

const login = async (credentials) => {
  const response = await axios.post("/auth/login", credentials);
  return response.data;
};

const register = async (data) => {
  const response = await axios.post("/auth/register", data);
  return response.data;
};

export default {
  login,
  register,
};

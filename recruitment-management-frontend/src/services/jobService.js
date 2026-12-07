import axios from "../api/axios";

const getAllJobs = async () => {
  const response = await axios.get("/jobs");
  return response.data;
};

const getJobById = async (id) => {
  const response = await axios.get(`/jobs/${id}`);
  return response.data;
};

const createJob = async (job) => {
  const response = await axios.post("/jobs", job);
  return response.data;
};

const updateJob = async (id, job) => {
  const response = await axios.put(`/jobs/${id}`, job);
  return response.data;
};

const deleteJob = async (id) => {
  const response = await axios.delete(`/jobs/${id}`);
  return response.data;
};

const getActiveJobs = async () => {
  const response = await axios.get("/jobs/active");
  return response.data;
};

const getJobsByLocation = async (location) => {
  const response = await axios.get(
    `/jobs/location/${encodeURIComponent(location)}`,
  );
  return response.data;
};

export default {
  getAllJobs,
  getJobById,
  createJob,
  updateJob,
  deleteJob,
  getActiveJobs,
  getJobsByLocation,
};

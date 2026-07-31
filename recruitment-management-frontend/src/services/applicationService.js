import axios from "../api/axios";

const getAllApplications = async () => {
  const response = await axios.get("/applications");
  return response.data;
};

const getApplicationById = async (id) => {
  const response = await axios.get(`/applications/${id}`);
  return response.data;
};

const createApplication = async (application) => {
  const response = await axios.post("/applications", application);
  return response.data;
};

const updateApplicationStatus = async (id, status) => {
  const response = await axios.put(`/applications/${id}/status`, null, {
    params: {
      status,
    },
  });

  return response.data;
};

const deleteApplication = async (id) => {
  const response = await axios.delete(`/applications/${id}`);
  return response.data;
};

const getApplicationsByCandidate = async (candidateId) => {
  const response = await axios.get(`/applications/candidate/${candidateId}`);

  return response.data;
};

const getApplicationsByJob = async (jobId) => {
  const response = await axios.get(`/applications/job/${jobId}`);

  return response.data;
};

export default {
  getAllApplications,
  getApplicationById,
  createApplication,
  updateApplicationStatus,
  deleteApplication,
  getApplicationsByCandidate,
  getApplicationsByJob,
};

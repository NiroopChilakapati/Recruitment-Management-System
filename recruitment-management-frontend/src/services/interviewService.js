import axios from "../api/axios";

const getAllInterviews = async () => {
  const response = await axios.get("/interviews");
  return response.data;
};

const getInterviewById = async (id) => {
  const response = await axios.get(`/interviews/${id}`);
  return response.data;
};

const createInterview = async (interview) => {
  const response = await axios.post("/interviews", interview);
  return response.data;
};

const updateInterview = async (id, interview) => {
  const response = await axios.put(`/interviews/${id}`, interview);
  return response.data;
};

const updateInterviewStatus = async (id, status) => {
  const response = await axios.patch(`/interviews/${id}/status`, null, {
    params: { status },
  });
  return response.data;
};

const deleteInterview = async (id) => {
  const response = await axios.delete(`/interviews/${id}`);
  return response.data;
};

const getInterviewsByApplication = async (applicationId) => {
  const response = await axios.get(`/interviews/application/${applicationId}`);
  return response.data;
};

const getInterviewsByStatus = async (status) => {
  const response = await axios.get("/interviews/status", {
    params: { status },
  });
  return response.data;
};

export default {
  getAllInterviews,
  getInterviewById,
  createInterview,
  updateInterview,
  updateInterviewStatus,
  deleteInterview,
  getInterviewsByApplication,
  getInterviewsByStatus,
};

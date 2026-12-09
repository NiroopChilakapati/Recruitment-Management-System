import axios from "../api/axios";

const getAllCompanies = async () => {
  const response = await axios.get("/companies");
  return response.data;
};

const getCompanyById = async (id) => {
  const response = await axios.get(`/companies/${id}`);
  return response.data;
};

const createCompany = async (company) => {
  const response = await axios.post("/companies", company);
  return response.data;
};

const updateCompany = async (id, company) => {
  const response = await axios.put(`/companies/${id}`, company);
  return response.data;
};

const deleteCompany = async (id) => {
  const response = await axios.delete(`/companies/${id}`);
  return response.data;
};

const companyService = {
  getAllCompanies,
  getCompanyById,
  createCompany,
  updateCompany,
  deleteCompany,
};

export default companyService;

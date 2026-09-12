import axios from "axios";

const API_URL = "http://localhost:8080/api";

// Helper function to get auth headers
const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  return {
    headers: {
      Authorization: token ? `Bearer ${token}` : "",
    },
  };
};

const savingRuleService = {
  getAll: () =>
    axios.get(`${API_URL}/saving-rules`, getAuthHeaders()),

  getById: (id) =>
    axios.get(`${API_URL}/saving-rules/${id}`, getAuthHeaders()),

  create: (data) =>
    axios.post(`${API_URL}/saving-rules`, data, getAuthHeaders()),

  update: (id, data) =>
    axios.put(`${API_URL}/saving-rules/${id}`, data, getAuthHeaders()),

  delete: (id) =>
    axios.delete(`${API_URL}/saving-rules/${id}`, getAuthHeaders())
};

export default savingRuleService;
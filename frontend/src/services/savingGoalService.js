import axios from "axios";

const API_URL = "http://localhost:8080/api/saving-goals";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
};

const savingGoalService = {
  getAll: async () => {
    const response = await axios.get(API_URL, { headers: getAuthHeaders() });
    return response.data;
  },

  getById: async (id) => {
    const response = await axios.get(`${API_URL}/${id}`, { headers: getAuthHeaders() });
    return response.data;
  },

  create: async (goalData) => {
    const response = await axios.post(API_URL, goalData, { headers: getAuthHeaders() });
    return response.data;
  },

  update: async (id, goalData) => {
    const response = await axios.put(`${API_URL}/${id}`, goalData, { headers: getAuthHeaders() });
    return response.data;
  },

  delete: async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`, { headers: getAuthHeaders() });
    return response.data;
  },
};

export default savingGoalService;
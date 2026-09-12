import axios from "axios";

const API_URL = "http://localhost:8080/api";

// Robust helper to find and attach authorization headers from any localStorage key variant
const getAuthHeaders = () => {
  const token = 
    localStorage.getItem("token") || 
    localStorage.getItem("jwt") || 
    localStorage.getItem("accessToken") || 
    localStorage.getItem("jwtToken") || 
    "";

  return {
    headers: {
      Authorization: token ? `Bearer ${token}` : "",
      "Content-Type": "application/json",
    },
  };
};

const bankAccountService = {
  getAll: async () => {
    const response = await axios.get(`${API_URL}/bank-accounts`, getAuthHeaders());
    return response.data;
  },

  getAllBankAccounts: async () => {
    const response = await axios.get(`${API_URL}/bank-accounts`, getAuthHeaders());
    return response.data;
  },

  getById: async (id) => {
    const response = await axios.get(`${API_URL}/bank-accounts/${id}`, getAuthHeaders());
    return response.data;
  },

  create: async (data) => {
    const response = await axios.post(`${API_URL}/bank-accounts`, data, getAuthHeaders());
    return response.data;
  },

  update: async (id, data) => {
    const response = await axios.put(`${API_URL}/bank-accounts/${id}`, data, getAuthHeaders());
    return response.data;
  },

  save: async (data) => {
    if (data && data.id) {
      const response = await axios.put(`${API_URL}/bank-accounts/${data.id}`, data, getAuthHeaders());
      return response.data;
    } else {
      const response = await axios.post(`${API_URL}/bank-accounts`, data, getAuthHeaders());
      return response.data;
    }
  },

  delete: async (id) => {
    const response = await axios.delete(`${API_URL}/bank-accounts/${id}`, getAuthHeaders());
    return response.data;
  },

  deleteBankAccount: async (id) => {
    const response = await axios.delete(`${API_URL}/bank-accounts/${id}`, getAuthHeaders());
    return response.data;
  }
};

export default bankAccountService;
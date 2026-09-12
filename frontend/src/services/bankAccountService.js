import axios from "axios";

const API_URL = "http://localhost:8080/api";

const bankAccountService = {
  getAll: async () => {
    const response = await axios.get(`${API_URL}/bank-accounts`);
    return response.data;
  },

  getAllBankAccounts: async () => {
    const response = await axios.get(`${API_URL}/bank-accounts`);
    return response.data;
  },

  getById: async (id) => {
    const response = await axios.get(`${API_URL}/bank-accounts/${id}`);
    return response.data;
  },

  create: async (data) => {
    const response = await axios.post(`${API_URL}/bank-accounts`, data);
    return response.data;
  },

  update: async (id, data) => {
    const response = await axios.put(`${API_URL}/bank-accounts/${id}`, data);
    return response.data;
  },

  save: async (data) => {
    if (data && data.id) {
      const response = await axios.put(`${API_URL}/bank-accounts/${data.id}`, data);
      return response.data;
    } else {
      const response = await axios.post(`${API_URL}/bank-accounts`, data);
      return response.data;
    }
  },

  delete: async (id) => {
    const response = await axios.delete(`${API_URL}/bank-accounts/${id}`);
    return response.data;
  },

  deleteBankAccount: async (id) => {
    const response = await axios.delete(`${API_URL}/bank-accounts/${id}`);
    return response.data;
  }
};

export default bankAccountService;
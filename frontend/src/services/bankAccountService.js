import axios from "axios";

const API_URL = "http://localhost:8080/api";

const bankAccountService = {
  getAll: () =>
    axios.get(`${API_URL}/bank-accounts`),

  getById: (id) =>
    axios.get(`${API_URL}/bank-accounts/${id}`),

  create: (data) =>
    axios.post(`${API_URL}/bank-accounts`, data),

  update: (id, data) =>
    axios.put(`${API_URL}/bank-accounts/${id}`, data),

  delete: (id) =>
    axios.delete(`${API_URL}/bank-accounts/${id}`)
};

export default bankAccountService;
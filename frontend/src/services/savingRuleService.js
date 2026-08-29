import axios from "axios";

const API_URL = "http://localhost:8080/api";

const savingRuleService = {
  getAll: () =>
    axios.get(`${API_URL}/saving-rules`),

  getById: (id) =>
    axios.get(`${API_URL}/saving-rules/${id}`),

  create: (data) =>
    axios.post(`${API_URL}/saving-rules`, data),

  update: (id, data) =>
    axios.put(`${API_URL}/saving-rules/${id}`, data),

  delete: (id) =>
    axios.delete(`${API_URL}/saving-rules/${id}`)
};

export default savingRuleService;
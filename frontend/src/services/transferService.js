import axios from "axios";

const API_URL = "http://localhost:8080/api";

const transferService = {
  getAll: () =>
    axios.get(`${API_URL}/transfers`),

  getById: (id) =>
    axios.get(`${API_URL}/transfers/${id}`),

  create: (data) =>
    axios.post(`${API_URL}/transfers`, data),

  update: (id, data) =>
    axios.put(`${API_URL}/transfers/${id}`, data),

  delete: (id) =>
    axios.delete(`${API_URL}/transfers/${id}`)
};

export default transferService;
import axios from "axios";

const API_URL = "http://localhost:8080/api";

const savingGoalService = {
  getAll: () =>
    axios.get(`${API_URL}/savinggoals`),

  getById: (id) =>
    axios.get(`${API_URL}/savinggoals/${id}`),

  create: (data) =>
    axios.post(`${API_URL}/savinggoals`, data),

  update: (id, data) =>
    axios.put(`${API_URL}/savinggoals/${id}`, data),

  delete: (id) =>
    axios.delete(`${API_URL}/savinggoals/${id}`)
};

export default savingGoalService;
import api from "./api";

const SavingGoalService = {
  getAll: () => api.get("/saving-goals"),
  getById: (id) => api.get(`/saving-goals/${id}`),
  create: (data) => api.post("/saving-goals", data),
  update: (id, data) => api.put(`/saving-goals/${id}`, data),
  delete: (id) => api.delete(`/saving-goals/${id}`),
};

export default SavingGoalService;
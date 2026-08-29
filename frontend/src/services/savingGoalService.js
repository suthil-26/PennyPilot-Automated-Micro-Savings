import api from "./api";

const savingGoalService = {
  getAll: () => api.get("/savingGoals"),
  create: (payload) => api.post("/savingGoals", payload),
  update: (id, payload) => api.put(`/savingGoals/${id}`, payload),
  delete: (id) => api.delete(`/savingGoals/${id}`),
};

export default savingGoalService;

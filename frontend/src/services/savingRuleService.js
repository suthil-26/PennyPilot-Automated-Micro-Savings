import api from "./api";

const SavingRuleService = {
  getAll: () => api.get("/saving-rules"),
  create: (data) => api.post("/saving-rules", data),
  update: (id, data) => api.put(`/saving-rules/${id}`, data),
  delete: (id) => api.delete(`/saving-rules/${id}`),
};

export default SavingRuleService;
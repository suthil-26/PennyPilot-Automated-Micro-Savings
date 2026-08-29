import api from "./api";

const savingRuleService = {
  getAll: () => api.get("/savingRules"),
  create: (payload) => api.post("/savingRules", payload),
  update: (id, payload) => api.put(`/savingRules/${id}`, payload),
  delete: (id) => api.delete(`/savingRules/${id}`),
};

export default savingRuleService;

import api from "./api";

const transferService = {
  getAll: () => api.get("/transfers"),
  create: (payload) => api.post("/transfers", payload),
  update: (id, payload) => api.put(`/transfers/${id}`, payload),
  delete: (id) => api.delete(`/transfers/${id}`),
};

export default transferService;

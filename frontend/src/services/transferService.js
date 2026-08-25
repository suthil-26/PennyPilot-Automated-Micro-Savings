import api from "./api";

const TransferService = {
  getAll: () => api.get("/transfers"),
  create: (data) => api.post("/transfers", data),
  update: (id, data) => api.put(`/transfers/${id}`, data),
  delete: (id) => api.delete(`/transfers/${id}`),
};

export default TransferService;
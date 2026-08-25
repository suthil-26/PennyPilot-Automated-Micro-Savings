import api from "./api";

const BankAccountService = {
  getAll: () => api.get("/bank-accounts"),
  create: (data) => api.post("/bank-accounts", data),
  update: (id, data) => api.put(`/bank-accounts/${id}`, data),
  delete: (id) => api.delete(`/bank-accounts/${id}`),
};

export default BankAccountService;
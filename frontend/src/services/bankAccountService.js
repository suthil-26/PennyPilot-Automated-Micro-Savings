import api from "./api";

const bankAccountService = {
  getAll: () => {
    return api.get("/bank-accounts");
  },

  getById: (id) => {
    return api.get(`/bank-accounts/${id}`);
  },

  create: (data) => {
    return api.post("/bank-accounts", data);
  },

  update: (id, data) => {
    return api.put(`/bank-accounts/${id}`, data);
  },

  remove: (id) => {
    return api.delete(`/bank-accounts/${id}`);
  }
};

export default bankAccountService;
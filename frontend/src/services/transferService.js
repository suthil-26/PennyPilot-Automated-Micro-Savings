import api from "./api";

const transferService = {
  getAll: () => {
    return api.get("/transfers");
  },

  getById: (id) => {
    return api.get(`/transfers/${id}`);
  },

  create: (data) => {
    return api.post("/transfers", data);
  },

  update: (id, data) => {
    return api.put(`/transfers/${id}`, data);
  },

  remove: (id) => {
    return api.delete(`/transfers/${id}`);
  }
};

export default transferService;
import api from "./api";

const savingGoalService = {
  getAll: () => {
    return api.get("/saving-goals");
  },

  getById: (id) => {
    return api.get(`/saving-goals/${id}`);
  },

  create: (data) => {
    return api.post("/saving-goals", data);
  },

  update: (id, data) => {
    return api.put(`/saving-goals/${id}`, data);
  },

  remove: (id) => {
    return api.delete(`/saving-goals/${id}`);
  }
};

export default savingGoalService;
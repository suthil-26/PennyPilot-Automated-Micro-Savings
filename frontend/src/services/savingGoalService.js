import api from "./api";

const savingGoalService = {

  getAll() {
    return api.get("/saving-goals");
  },

  getById(id) {
    return api.get(`/saving-goals/${id}`);
  },

  create(goal) {
    return api.post("/saving-goals", goal);
  },

  update(id, goal) {
    return api.put(`/saving-goals/${id}`, goal);
  },

  delete(id) {
    return api.delete(`/saving-goals/${id}`);
  }

};

export default savingGoalService;
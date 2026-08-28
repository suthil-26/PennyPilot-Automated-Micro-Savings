import api from "./api";

const savingGoalService = {
  
  getAll: () => {
    return api.get("/savingGoals");
  },

  
  create: (payload) => {
    // payload = { title, targetAmount, currentAmount }
    return api.post("/savingGoals", payload);
  },

   
  update: (id, payload) => {
    // payload = { title, targetAmount, currentAmount }
    return api.put(`/savingGoals/${id}`, payload);
  },

  delete: (id) => {
    return api.delete(`/savingGoals/${id}`);
  },
};

export default savingGoalService;

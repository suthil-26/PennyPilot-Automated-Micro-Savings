import api from "./api";

const savingRuleService = {
  getAll: (ruleType) => {
    if (ruleType) {
      return api.get("/saving-rules", {
        params: {
          ruleType: ruleType
        }
      });
    }

    return api.get("/saving-rules");
  },

  getById: (id) => {
    return api.get(`/saving-rules/${id}`);
  },

  create: (data) => {
    return api.post("/saving-rules", data);
  },

  update: (id, data) => {
    return api.put(`/saving-rules/${id}`, data);
  },

  remove: (id) => {
    return api.delete(`/saving-rules/${id}`);
  }
};

export default savingRuleService;
import axios from "axios";

const API_URL =
  "http://localhost:8080/api";

const savingGoalService = {
  getAll: () =>
    axios.get(
      `${API_URL}/saving-goals`
    ),

  getById: (id) =>
    axios.get(
      `${API_URL}/saving-goals/${id}`
    ),

  create: (data) =>
    axios.post(
      `${API_URL}/saving-goals`,
      data
    ),

  update: (id, data) =>
    axios.put(
      `${API_URL}/saving-goals/${id}`,
      data
    ),

  remove: (id) =>
    axios.delete(
      `${API_URL}/saving-goals/${id}`
    ),

  delete: (id) =>
    axios.delete(
      `${API_URL}/saving-goals/${id}`
    )
};

export default savingGoalService;
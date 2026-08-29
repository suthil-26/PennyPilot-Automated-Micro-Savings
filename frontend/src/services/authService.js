// src/services/authService.js
import api from "./api";

const AuthService = {
  login: async (data) => {
    const response = await api.post("/auth/login", data);
    localStorage.setItem("token", response.data.token);
    localStorage.setItem("role", response.data.role);
    return response.data;
  },

  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
  },
};

export default AuthService;

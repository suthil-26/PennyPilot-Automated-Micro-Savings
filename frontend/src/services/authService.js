import axios from "axios";

const API_URL = "http://localhost:8080/api";

const authService = {
  login: async (email, password) => {
    return axios.post(`${API_URL}/auth/login`, {
      email,
      password
    });
  },

  register: async (data) => {
    return axios.post(`${API_URL}/auth/register`, data);
  },

  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
  }
};

export const login = authService.login;
export const register = authService.register;
export const logout = authService.logout;

export default authService;
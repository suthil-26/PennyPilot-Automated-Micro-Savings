import axios from "axios";

const API = "http://localhost:8080";

const AuthService = {
  login: async (data) => {
    const response = await axios.post(`${API}/auth/login`, data);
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

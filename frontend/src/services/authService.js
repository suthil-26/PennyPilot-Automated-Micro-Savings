import api from "./api";

const authService = {
  login: async (email, password) => {
    const response = await api.post("/auth/login", {
      email,
      password
    });

    return response;
  },

  register: async (data) => {
    const response = await api.post("/auth/register", data);

    return response;
  },

  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
  }
};

export const login = authService.login;
export const logout = authService.logout;

export default authService;
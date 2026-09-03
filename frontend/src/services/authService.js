// src/services/AuthService.js
import api from "../axios";
import store from "../store";
import { login, logout } from "../store/slices/authSlice";

const AuthService = {
  login: async (credentials) => {
    const response = await api.post("/auth/login", credentials);

    if (response.data) {
      const { token, role, email } = response.data;

      // Save to localStorage (T22, T23)
      localStorage.setItem("token", token);
      localStorage.setItem("role", role);

      // Dispatch Redux login (T26)
      store.dispatch(login({ token, role, email }));
    }

    return response.data;
  },

  logout: () => {
    // Clear localStorage (T24)
    localStorage.removeItem("token");
    localStorage.removeItem("role");

    // Dispatch Redux logout (T25)
    store.dispatch(logout());
  },

  // Example domain-specific create (T14)
  createPrimary: async (data) => {
    return await api.post("/primary", data);
  },

  // Example domain-specific update (T15)
  updatePrimary: async (id, data) => {
    return await api.put(`/primary/${id}`, data);
  },
};

export default AuthService;

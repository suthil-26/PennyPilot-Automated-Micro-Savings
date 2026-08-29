import axios from "axios";

export const login = async (email, password) => {
  return axios.post("/api/auth/login", {
    email,
    password
  });
};

export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
};
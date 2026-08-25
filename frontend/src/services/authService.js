import api from "./api";

const AuthService = {
  login: (email, password) => {
    return api.post("/auth/login", { email, password });
  },
  register: (email, password, role) => {
    return api.post("/auth/register", { email, password, role });
  },
};

export default AuthService;
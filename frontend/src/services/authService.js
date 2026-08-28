import api from "./api";
import { loginSuccess, logout } from "../features/auth/authSlice";

const authService = {
  login: async (credentials, dispatch) => {
    const res = await api.post("/auth/login", credentials);
    const { token, role, ...userFields } = res.data;

    // Save to Redux + localStorage
    dispatch(loginSuccess({ token, role, ...userFields }));
    return res;
  },

  logout: (dispatch) => {
    dispatch(logout());
  },
};

export default authService;

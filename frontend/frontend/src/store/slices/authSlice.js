import { createSlice } from "@reduxjs/toolkit";
import AuthService from "../../services/authService";

const initialState = {
  user: null,
  token: localStorage.getItem("token") || null,
  role: localStorage.getItem("role") || null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      const { user, token, role } = action.payload;
      state.user = user;
      state.token = token;
      state.role = role;
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.role = null;
      AuthService.logout(); // clear localStorage too
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;
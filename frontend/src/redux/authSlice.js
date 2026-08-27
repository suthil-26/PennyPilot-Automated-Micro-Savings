import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,
  isAuthenticated: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action) => {
      state.user = action.payload.user;
      state.isAuthenticated = true;

      if (action.payload.token) {
        localStorage.setItem("token", action.payload.token);
      }

      if (action.payload.user && action.payload.user.role) {
        localStorage.setItem("role", action.payload.user.role);
      }
    },

    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;

      localStorage.removeItem("token");
      localStorage.removeItem("role");
    },
  },
});

export const { login, logout } = authSlice.actions;

export default authSlice.reducer;
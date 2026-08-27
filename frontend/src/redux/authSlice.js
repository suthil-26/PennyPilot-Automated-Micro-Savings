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
      const payload = action.payload || {};

      state.user = payload.user || payload;
      state.isAuthenticated = true;

      if (payload.token) {
        localStorage.setItem("token", payload.token);
      }

      const user = payload.user || payload;

      if (user && user.role) {
        localStorage.setItem("role", user.role);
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
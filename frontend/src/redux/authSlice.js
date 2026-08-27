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
      const { user, token } = action.payload;

      state.user = user;
      state.isAuthenticated = true;

      if (token) {
        localStorage.setItem("token", token);
      }

      if (user?.role) {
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
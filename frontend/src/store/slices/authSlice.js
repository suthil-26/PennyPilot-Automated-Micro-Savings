import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,
  token: null,
  role: null,
  isAuthenticated: false
};

const authSlice = createSlice({
  name: "auth",

  initialState,

  reducers: {
    loginSuccess: (state, action) => {
      const payload = action.payload || {};

      if (payload.user) {
        state.user = payload.user;
      } else {
        state.user = payload;
      }

      state.token =
        payload.token ||
        payload.jwt ||
        null;

      state.role =
        payload.role ||
        payload.user?.role ||
        null;

      state.isAuthenticated = true;
    },

    logout: () => {
      return {
        ...initialState
      };
    }
  }
});

export const {
  loginSuccess,
  logout
} = authSlice.actions;

export default authSlice.reducer;
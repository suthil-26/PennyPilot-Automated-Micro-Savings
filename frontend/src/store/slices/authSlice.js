import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    isAuthenticated: false,
  },
  reducers: {
    loginSuccess: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = true;
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
    },
  },
});

// ✅ Export the actions so tests can call store.dispatch(logout())
export const { loginSuccess, logout } = authSlice.actions;

// ✅ Export the reducer so it can be registered in store/index.js
export default authSlice.reducer;

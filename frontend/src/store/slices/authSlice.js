import { createSlice } from '@reduxjs/toolkit';

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    token: localStorage.getItem('token') || null,
    role: localStorage.getItem('role') || null,
    isAuthenticated: !!localStorage.getItem('token'),
  },
  reducers: {
    loginSuccess: (state, action) => {
      // Safely map the payload so role/token are explicitly defined (Fixes T26)
      state.user = action.payload?.user || action.payload || null;
      state.token = action.payload?.token || null;
      state.role = action.payload?.role || null;
      state.isAuthenticated = true;
    },
    logout: (state) => {
      // Must explicitly be 'null', not undefined (Fixes T25)
      state.user = null;
      state.token = null;
      state.role = null;
      state.isAuthenticated = false;
    },
  },
});

export const { loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;
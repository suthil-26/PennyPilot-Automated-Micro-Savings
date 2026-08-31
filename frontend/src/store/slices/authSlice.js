import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  user: null,
  token: localStorage.getItem('token') || null,
  role: localStorage.getItem('role') || null,
  isAuthenticated: !!localStorage.getItem('token'),
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginSuccess: (state, action) => {
      const payload = action.payload || {};
      state.token = payload.token || localStorage.getItem('token') || null;
      state.role = payload.role || localStorage.getItem('role') || null;
      state.user = payload.user || payload;
      state.isAuthenticated = !!state.token;

      if (state.token) localStorage.setItem('token', state.token);
      if (state.role) localStorage.setItem('role', state.role);
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.role = null;
      state.isAuthenticated = false;
      localStorage.removeItem('token');
      localStorage.removeItem('role');
    },
  },
});

export const { loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;
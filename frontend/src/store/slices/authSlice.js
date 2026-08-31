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
      
      // T26 Fix: explicitly extract values for the state
      state.token = payload.token || null;
      state.role = payload.role || null;
      state.user = payload.user || payload;
      state.isAuthenticated = true;
      
      if (state.token) localStorage.setItem('token', state.token);
      if (state.role) localStorage.setItem('role', state.role);
    },
    logout: (state) => {
      // T25 Fix: Reset ALL states strictly to null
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
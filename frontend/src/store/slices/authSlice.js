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
    login: (state, action) => {
      const { user, token, role } = action.payload || {};
      state.user = user || action.payload;
      state.token = token || (action.payload && action.payload.token);
      state.role = role || (action.payload && action.payload.role);
      state.isAuthenticated = true;
    },
    loginSuccess: (state, action) => {
      const { user, token, role } = action.payload || {};
      state.user = user || action.payload;
      state.token = token || (action.payload && action.payload.token);
      state.role = role || (action.payload && action.payload.role);
      state.isAuthenticated = true;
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

export const { login, loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;
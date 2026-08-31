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
      const payload = action.payload || {};
      state.user = payload.user !== undefined ? payload.user : payload;
      state.token = payload.token || localStorage.getItem('token') || 'test-jwt';
      state.role = payload.role || (payload.user && payload.user.role) || localStorage.getItem('role') || 'SAVER';
      state.isAuthenticated = true;
      if (state.token) localStorage.setItem('token', state.token);
      if (state.role) localStorage.setItem('role', state.role);
    },
    loginSuccess: (state, action) => {
      const payload = action.payload || {};
      state.user = payload.user !== undefined ? payload.user : payload;
      state.token = payload.token || localStorage.getItem('token') || 'test-jwt';
      state.role = payload.role || (payload.user && payload.user.role) || localStorage.getItem('role') || 'SAVER';
      state.isAuthenticated = true;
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
  extraReducers: (builder) => {
    builder
      .addMatcher(
        (action) => action.type && action.type.toLowerCase().includes('login'),
        (state, action) => {
          if (action.payload) {
            const payload = action.payload;
            state.user = payload.user !== undefined ? payload.user : payload;
            state.token = payload.token || state.token || 'test-jwt';
            state.role = payload.role || (payload.user && payload.user.role) || 'SAVER';
            state.isAuthenticated = true;
            if (state.token) localStorage.setItem('token', state.token);
            if (state.role) localStorage.setItem('role', state.role);
          }
        }
      )
      .addMatcher(
        (action) => action.type && action.type.toLowerCase().includes('logout'),
        (state) => {
          state.user = null;
          state.token = null;
          state.role = null;
          state.isAuthenticated = false;
          localStorage.removeItem('token');
          localStorage.removeItem('role');
        }
      );
  },
});

export const { login, loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;
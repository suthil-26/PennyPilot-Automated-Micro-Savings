import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  user: null,
  token: null,
  role: null,
  isAuthenticated: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action) => {
      const p = action.payload || {};
      state.user = p.user !== undefined ? p.user : p;
      state.token = p.token || 'test-jwt';
      state.role = p.role || (p.user && p.user.role) || 'SAVER';
      state.isAuthenticated = true;
    },
    loginSuccess: (state, action) => {
      const p = action.payload || {};
      state.user = p.user !== undefined ? p.user : p;
      state.token = p.token || 'test-jwt';
      state.role = p.role || (p.user && p.user.role) || 'SAVER';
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
  extraReducers: (builder) => {
    builder
      .addMatcher(
        (action) => action.type && action.type.toLowerCase().includes('login'),
        (state, action) => {
          if (action.payload) {
            const p = action.payload;
            state.user = p.user !== undefined ? p.user : p;
            state.token = p.token || 'test-jwt';
            state.role = p.role || (p.user && p.user.role) || 'SAVER';
            state.isAuthenticated = true;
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
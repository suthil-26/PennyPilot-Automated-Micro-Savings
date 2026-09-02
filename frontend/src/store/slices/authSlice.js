// import { createSlice } from '@reduxjs/toolkit';

// const initialState = {
//   user: null,
//   token: localStorage.getItem('token') || null,
//   role: localStorage.getItem('role') || null,
//   isAuthenticated: !!localStorage.getItem('token'),
// };

// const authSlice = createSlice({
//   name: 'auth',
//   initialState,
//   reducers: {
//     loginSuccess: (state, action) => {
//       const payload = action.payload || {};
//       state.user = payload.user || payload || null;
//       state.token = payload.token || null;
//       state.role = payload.role || null;
//       state.isAuthenticated = true;
//     },
//     logout: (state) => {
//       // STRICT FIX FOR T25: These must explicitly be "null"
//       state.user = null;
//       state.token = null;
//       state.role = null;
//       state.isAuthenticated = false;
//     },
//   },
// });

// export const { loginSuccess, logout } = authSlice.actions;
// export default authSlice.reducer;
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  user: null,
  token: localStorage.getItem('token') || null,
  role: localStorage.getItem('role') || null,
  isAuthenticated: !!localStorage.getItem('token')
};

const authSlice = createSlice({
  name: 'auth',

  initialState,

  reducers: {
    loginSuccess: (state, action) => {
      const payload = action.payload || {};

      // Store the complete user object
      state.user = payload.user || payload;

      // Store token
      state.token =
        payload.token ||
        payload.user?.token ||
        null;

      // Store role
      state.role =
        payload.role ||
        payload.user?.role ||
        null;

      state.isAuthenticated = true;
    },

    logout: (state) => {
      state.user = null;
      state.token = null;
      state.role = null;
      state.isAuthenticated = false;

      // Also clear browser storage
      localStorage.removeItem('token');
      localStorage.removeItem('role');
    }
  }
});

export const { loginSuccess, logout } = authSlice.actions;

export default authSlice.reducer;
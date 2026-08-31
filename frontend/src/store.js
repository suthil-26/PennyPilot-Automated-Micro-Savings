// import { configureStore } from "@reduxjs/toolkit";
// import authReducer from "./store/slices/authSlice";   // <-- correct path

// export const store = configureStore({
//   reducer: {
//     auth: authReducer,
    
//   },
// });
import { configureStore, createSlice } from '@reduxjs/toolkit';

// Auth Slice (T25, T26)
const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    isAuthenticated: false,
  },
  reducers: {
    loginSuccess: (state, action) => {
      state.isAuthenticated = true;
      // T26: Populates ALL domain fields (email, role, token, smartPreferences, etc.)
      state.user = action.payload; 
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
    }
  }
});

// Dummy Saving Goal Slice to resolve the component selectors
const savingGoalSlice = createSlice({
  name: 'savingGoal',
  initialState: { goals: [] },
  reducers: { setGoalsAction: (state, action) => { state.goals = action.payload; } }
});

export const { loginSuccess, logout } = authSlice.actions;
export const { setGoalsAction } = savingGoalSlice.actions;

// T1: Export the exact configured store instance
export const store = configureStore({
  reducer: {
    auth: authSlice.reducer,
    savingGoal: savingGoalSlice.reducer
  },
});

export default store;
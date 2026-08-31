// src/store/index.js
import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import savingGoalReducer from './savingGoalSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    savingGoal: savingGoalReducer,
  },
});

export default store;
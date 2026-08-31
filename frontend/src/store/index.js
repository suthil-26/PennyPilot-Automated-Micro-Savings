import { configureStore } from '@reduxjs/toolkit';
// Import your slice reducers here
import authReducer from './authSlice'; // example paths
import savingGoalReducer from './savingGoalSlice'; 

export const store = configureStore({
  reducer: {
    auth: authReducer,
    savingGoal: savingGoalReducer, // Maps to state.savingGoal
  },
});

export default store;
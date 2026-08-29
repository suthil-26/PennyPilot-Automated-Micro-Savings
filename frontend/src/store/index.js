import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import savingGoalReducer from "./slices/savingGoalSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    savingGoal: savingGoalReducer
  }
});
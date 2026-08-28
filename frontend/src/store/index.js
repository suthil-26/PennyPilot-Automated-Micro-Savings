import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import savingGoalReducer from "../features/savingGoal/savingGoalSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    savingGoal: savingGoalReducer,
  },
});

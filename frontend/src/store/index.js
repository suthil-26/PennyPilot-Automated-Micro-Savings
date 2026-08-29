import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import savingGoalReducer from "./slices/savingGoalSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    savingGoal: savingGoalReducer
  }
});

export default store;
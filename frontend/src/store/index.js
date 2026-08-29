// src/store/index.js
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";   

export const store = configureStore({
  reducer: {
    auth: authReducer,
    savingGoal: require("./slices/savingGoalSlice").default,   // ✅ add other slices
    savingRule: require("./slices/savingRuleSlice").default,
    bankAccount: require("./slices/bankAccountSlice").default,
    transfer: require("./slices/transferSlice").default,
  },
});

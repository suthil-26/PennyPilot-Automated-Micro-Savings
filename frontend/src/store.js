// src/store.js
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./store/slices/authSlice";
import userReducer from "./store/slices/userSlice";
import bankAccountReducer from "./store/slices/bankAccountSlice";
import savingGoalReducer from "./store/slices/savingGoalSlice";
import savingRuleReducer from "./store/slices/savingRuleSlice";
import transferReducer from "./store/slices/transferSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    user: userReducer,
    bankAccount: bankAccountReducer,
    savingGoal: savingGoalReducer,
    savingRule: savingRuleReducer,
    transfer: transferReducer,
  },
});

export default store;

// src/store.js
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import userReducer from "./slices/userSlice";
import bankAccountReducer from "./slices/bankAccountSlice";
import savingGoalReducer from "./slices/savingGoalSlice";
import savingRuleReducer from "./slices/savingRuleSlice";
import transferReducer from "./slices/transferSlice";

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

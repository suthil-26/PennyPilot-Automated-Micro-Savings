import { configureStore } from "@reduxjs/toolkit";

import authReducer from "./slices/authSlice";
import savingGoalReducer from "./slices/savingGoalSlice";
import savingRuleReducer from "./slices/savingRuleSlice";
import bankAccountReducer from "./slices/bankAccountSlice";
import transferReducer from "./slices/transferSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    savingGoal: savingGoalReducer,
    savingRule: savingRuleReducer,
    bankAccount: bankAccountReducer,
    transfer: transferReducer
  }
});

export default store;
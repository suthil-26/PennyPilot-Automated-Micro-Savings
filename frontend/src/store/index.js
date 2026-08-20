import { configureStore } from "@reduxjs/toolkit";

import authReducer from "./slices/authSlice";
import bankAccountReducer from "./slices/bankAccountSlice";
import savingGoalReducer from "./slices/savingGoalSlice";
import transferReducer from "./slices/transferSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    bankAccount: bankAccountReducer,
    savingGoal: savingGoalReducer,
    transfer: transferReducer
  }
});

export default store;
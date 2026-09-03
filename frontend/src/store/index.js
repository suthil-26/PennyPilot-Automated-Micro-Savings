// src/store/index.js
import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import bankAccountReducer from './slices/bankAccountSlice';
import savingGoalReducer from './slices/savingGoalSlice';
import savingRuleReducer from './slices/savingRuleSlice';
import transferReducer from './slices/transferSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    bankAccount: bankAccountReducer,
    savingGoal: savingGoalReducer,
    savingRule: savingRuleReducer,
    transfer: transferReducer,
  },
});

export default store;
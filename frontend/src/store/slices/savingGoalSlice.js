import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  goals: [],
  loading: false,
  error: null
};

const savingGoalSlice = createSlice({
  name: "savingGoal",
  initialState,
  reducers: {
    setGoals: (state, action) => {
      state.goals = action.payload || [];
    },

    clearGoalError: (state) => {
      state.error = null;
    }
  }
});

export const {
  setGoals,
  clearGoalError
} = savingGoalSlice.actions;

export default savingGoalSlice.reducer;
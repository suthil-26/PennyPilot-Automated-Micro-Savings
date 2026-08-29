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
    },

    setGoalLoading: (state, action) => {
      state.loading = action.payload;
    },

    setGoalError: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    }
  }
});

export const {
  setGoals,
  clearGoalError,
  setGoalLoading,
  setGoalError
} = savingGoalSlice.actions;

export default savingGoalSlice.reducer;
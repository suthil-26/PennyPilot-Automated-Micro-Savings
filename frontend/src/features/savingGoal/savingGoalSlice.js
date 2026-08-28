import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  goals: [],        // list of saving goals
  loading: false,   // track async operations
  error: null,      // store error messages
};

const savingGoalSlice = createSlice({
  name: "savingGoal",
  initialState,
  reducers: {
    setGoals: (state, action) => {
      state.goals = action.payload;
      state.loading = false;
      state.error = null;
    },
    addGoal: (state, action) => {
      state.goals.push(action.payload);
    },
    updateGoal: (state, action) => {
      const index = state.goals.findIndex(
        (goal) => goal.id === action.payload.id
      );
      if (index !== -1) {
        state.goals[index] = action.payload;
      }
    },
    deleteGoal: (state, action) => {
      state.goals = state.goals.filter((goal) => goal.id !== action.payload);
    },
    setLoading: (state) => {
      state.loading = true;
    },
    setError: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },
  },
});

export const {
  setGoals,
  addGoal,
  updateGoal,
  deleteGoal,
  setLoading,
  setError,
} = savingGoalSlice.actions;

export default savingGoalSlice.reducer;

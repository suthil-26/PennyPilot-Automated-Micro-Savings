import { createSlice } from "@reduxjs/toolkit";

const savingGoalSlice = createSlice({
  name: "savingGoal",
  initialState: { goals: [] },
  reducers: {
    addGoal: (state, action) => {
      state.goals.push(action.payload);
    },
    updateGoal: (state, action) => {
      const idx = state.goals.findIndex(g => g.id === action.payload.id);
      if (idx !== -1) state.goals[idx] = action.payload;
    },
  },
});

export const { addGoal, updateGoal } = savingGoalSlice.actions;
export default savingGoalSlice.reducer;

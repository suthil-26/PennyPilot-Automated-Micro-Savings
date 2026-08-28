import { createSlice } from '@reduxjs/toolkit';

const savingGoalSlice = createSlice({
  name: 'savingGoal',
  initialState: { goals: [] },
  reducers: {
    setGoals: (state, action) => {
      state.goals = action.payload;
    },
  },
});

export const { setGoals } = savingGoalSlice.actions;
export default savingGoalSlice.reducer;
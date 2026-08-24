import { createSlice } from "@reduxjs/toolkit";

const savingGoalSlice = createSlice({
  name: "savingGoal",

  initialState: {
    goals: []
  },

  reducers: {

    addGoal: (state, action) => {
      state.goals.push(action.payload);
    },

    setGoals: (state, action) => {
      state.goals = action.payload;
    }

  }
});


export const { addGoal, setGoals } = savingGoalSlice.actions;

export default savingGoalSlice.reducer;
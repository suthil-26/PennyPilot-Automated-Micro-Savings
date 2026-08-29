import { createSlice } from "@reduxjs/toolkit";

const savingRuleSlice = createSlice({
  name: "savingRule",
  initialState: { rules: [] },
  reducers: {
    addRule: (state, action) => {
      state.rules.push(action.payload);
    },
    updateRule: (state, action) => {
      const idx = state.rules.findIndex(r => r.id === action.payload.id);
      if (idx !== -1) state.rules[idx] = action.payload;
    },
  },
});

export const { addRule, updateRule } = savingRuleSlice.actions;
export default savingRuleSlice.reducer;

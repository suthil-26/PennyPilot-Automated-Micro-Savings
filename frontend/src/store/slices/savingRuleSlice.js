import { createSlice } from "@reduxjs/toolkit";

const savingRuleSlice = createSlice({

  name: "savingRule",

  initialState: {
    rules: []
  },

  reducers: {

    addRule: (state, action) => {
      state.rules.push(action.payload);
    },

    setRules: (state, action) => {
      state.rules = action.payload;
    }

  }

});


export const { addRule, setRules } = savingRuleSlice.actions;

export default savingRuleSlice.reducer;
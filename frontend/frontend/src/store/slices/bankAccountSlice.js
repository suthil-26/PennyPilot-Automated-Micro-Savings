import { createSlice } from "@reduxjs/toolkit";

const bankAccountSlice = createSlice({
  name: "bankAccount",

  initialState: {
    accounts: []
  },

  reducers: {

    addAccount: (state, action) => {
      state.accounts.push(action.payload);
    },

    setAccounts: (state, action) => {
      state.accounts = action.payload;
    }

  }
});


export const { addAccount, setAccounts } = bankAccountSlice.actions;

export default bankAccountSlice.reducer;
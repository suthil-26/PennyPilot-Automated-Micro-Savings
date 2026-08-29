import { createSlice } from "@reduxjs/toolkit";

const bankAccountSlice = createSlice({
  name: "bankAccount",
  initialState: { accounts: [] },
  reducers: {
    addAccount: (state, action) => {
      state.accounts.push(action.payload);
    },
    updateAccount: (state, action) => {
      const idx = state.accounts.findIndex(a => a.id === action.payload.id);
      if (idx !== -1) state.accounts[idx] = action.payload;
    },
  },
});

export const { addAccount, updateAccount } = bankAccountSlice.actions;
export default bankAccountSlice.reducer;

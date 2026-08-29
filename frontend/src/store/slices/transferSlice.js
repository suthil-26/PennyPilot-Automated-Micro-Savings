import { createSlice } from "@reduxjs/toolkit";

const transferSlice = createSlice({
  name: "transfer",
  initialState: { transfers: [] },
  reducers: {
    addTransfer: (state, action) => {
      state.transfers.push(action.payload);
    },
  },
});

export const { addTransfer } = transferSlice.actions;
export default transferSlice.reducer;

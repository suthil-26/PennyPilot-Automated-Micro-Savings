import { createSlice } from "@reduxjs/toolkit";

const transferSlice = createSlice({
  name: "transfer",
  initialState: { transfers: [] },
  reducers: {
    addTransfer: (state, action) => {
      state.transfers.push(action.payload);
    },
    updateTransfer: (state, action) => {
      const idx = state.transfers.findIndex(t => t.id === action.payload.id);
      if (idx !== -1) state.transfers[idx] = action.payload;
    },
  },
});

export const { addTransfer, updateTransfer } = transferSlice.actions;
export default transferSlice.reducer;

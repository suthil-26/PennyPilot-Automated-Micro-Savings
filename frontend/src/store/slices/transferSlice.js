import { createSlice } from "@reduxjs/toolkit";

const transferSlice = createSlice({

  name: "transfer",

  initialState: {
    transfers: []
  },

  reducers: {

    addTransfer: (state, action) => {
      state.transfers.push(action.payload);
    },

    setTransfers: (state, action) => {
      state.transfers = action.payload;
    }

  }

});


export const { addTransfer, setTransfers } = transferSlice.actions;

export default transferSlice.reducer;
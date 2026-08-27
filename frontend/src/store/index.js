// src/store/index.js
import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userSlice"; // adjust path if different

const store = configureStore({
  reducer: {
    user: userReducer,
  },
});

export default store;

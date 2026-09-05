// import { configureStore } from "@reduxjs/toolkit";
// import authReducer from "./store/slices/authSlice";   // <-- correct path

// export const store = configureStore({
//   reducer: {
//     auth: authReducer,
    
//   },
// });
import { configureStore } from '@reduxjs/toolkit';
import authReducer from './store/slices/authSlice';

const store = configureStore({
  reducer: {
    auth: authReducer
  }
});

export { store };
export default store;

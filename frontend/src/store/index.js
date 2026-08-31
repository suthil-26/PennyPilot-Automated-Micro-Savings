import { configureStore } from '@reduxjs/toolkit';
// import your reducers here

export const store = configureStore({
  reducer: {
    // your reducers (e.g., auth: authReducer)
  },
});

// Export default just in case the test imports it as default
export default store;
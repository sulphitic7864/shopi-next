import { configureStore } from "@reduxjs/toolkit";
import rootReducer from "./rootReducer";
// import logger from 'redux-logger'; // optional middleware

export const store = configureStore({
  reducer: rootReducer,
  // middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(logger),
});

// 🔹 Export types
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

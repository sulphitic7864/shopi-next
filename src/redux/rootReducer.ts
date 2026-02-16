'use client';

import { combineReducers } from '@reduxjs/toolkit';
import languageReducer from './features/languageSlice';
import authReducer from './features/authSlice';
import cartReducer from "./features/cartSlice";

const rootReducer = combineReducers({
  auth: authReducer,
  cart: cartReducer,
  language: languageReducer,
});

// ✅ RootState is automatically inferred from rootReducer
export type RootState = ReturnType<typeof rootReducer>;

export default rootReducer;

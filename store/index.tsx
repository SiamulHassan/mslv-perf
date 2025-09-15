import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./slices/CartSlice";
import { loadCartState, saveCartState } from "./localStorage";

// Load from localStorage if available
const preloadedCart = loadCartState();

export const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
  preloadedState: {
    cart: preloadedCart, // hydrate cart
  },
});

// Save to localStorage on every state change
store.subscribe(() => {
  saveCartState(store.getState().cart);
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./slices/CartSlice";
import { loadCartState, saveCartState } from "./localStorage";
import { commonApi } from "./services/commonApi";

// Load from localStorage if available
const preloadedCart = loadCartState();

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    [commonApi.reducerPath]: commonApi.reducer,
  },
  preloadedState: {
    cart: preloadedCart, // hydrate cart
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(commonApi.middleware),
});

// Save to localStorage on every state change
store.subscribe(() => {
  saveCartState(store.getState().cart);
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

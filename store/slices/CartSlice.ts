// features/cart/cartSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type CartItem = {
  id: string;
  name: string;
  size: string;
  color: string;
  quantity: number;
  price: number;
  img: any;
};

type CartState = {
  success: boolean;
  userType: "guest" | "user";
  subTotal: number;
  total: number;
  vat: number;
  discount: number;
  shipping: number;
  totalItems: number;
  items: CartItem[];
};

const initialState: CartState = {
  success: true,
  userType: "guest",
  subTotal: 0,
  total: 0,
  vat: 0,
  discount: 0,
  shipping: 0,
  totalItems: 0,
  items: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<CartItem>) => {
      const existingItem = state.items.find(
        (item) =>
          item.id === action.payload.id &&
          item.size === action.payload.size &&
          item.color === action.payload.color &&
          item.img === action.payload.img
      );

      if (existingItem) {
        existingItem.quantity += action.payload.quantity;
      } else {
        state.items.push(action.payload);
      }

      // update totals
      state.totalItems = state.items.reduce((sum, item) => sum + item.quantity, 0);
      state.subTotal = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
      state.total = state.subTotal + state.vat + state.shipping - state.discount;
    },
    removeFromCart: (state, action: PayloadAction<{ id: string }>) => {
      state.items = state.items.filter((item) => !(item.id === action.payload.id));

      // update totals
      state.totalItems = state.items.reduce((sum, item) => sum + item.quantity, 0);
      state.subTotal = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
      state.total = state.subTotal + state.vat + state.shipping - state.discount;
    },
    clearCart: (state) => {
      state.items = [];
      state.subTotal = 0;
      state.total = 0;
      state.totalItems = 0;
    },

    updateCartItemQuantity: (
      state,
      action: PayloadAction<{ id: string; quantity: number }>
    ) => {
      const item = state.items.find((i) => i.id === action.payload.id);
      if (item) {
        item.quantity = action.payload.quantity;

        // optional: remove if quantity becomes 0
        if (item.quantity <= 0) {
          state.items = state.items.filter((i) => i.id !== item.id);
        }
      }

      // update totals
      state.totalItems = state.items.reduce((sum, i) => sum + i.quantity, 0);
      state.subTotal = state.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
      state.total = state.subTotal + state.vat + state.shipping - state.discount;
    },
  },
});

export const { addToCart, clearCart, removeFromCart, updateCartItemQuantity } = cartSlice.actions;
export default cartSlice.reducer;

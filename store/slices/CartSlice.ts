// features/cart/cartSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type CartItem = {
  id: string;
  name: string;
  size: string[];
  color: string[];
  qty: number;
  price: number;
  img: any;
  categoryId: any;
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
        (item) => item.id === action.payload.id
      );

      if (existingItem) {
        // merge by id only → just increase qty
        existingItem.qty += action.payload.qty;
      } else {
        state.items.push(action.payload);
      }

      // update totals
      state.totalItems = state.items.reduce((sum, item) => sum + item.qty, 0);
      state.subTotal = state.items.reduce(
        (sum, item) => sum + item.price * item.qty,
        0
      );
      state.total =
        state.subTotal + state.vat + state.shipping - state.discount;
    },

    removeFromCart: (state, action: PayloadAction<{ id: string }>) => {
      state.items = state.items.filter(
        (item) => item.id !== action.payload.id
      );

      // update totals
      state.totalItems = state.items.reduce((sum, item) => sum + item.qty, 0);
      state.subTotal = state.items.reduce(
        (sum, item) => sum + item.price * item.qty,
        0
      );
      state.total =
        state.subTotal + state.vat + state.shipping - state.discount;
    },

    clearCart: (state) => {
      state.items = [];
      state.subTotal = 0;
      state.total = 0;
      state.totalItems = 0;
    },

    updateCartItemqty: (
      state,
      action: PayloadAction<{ id: string; qty: number }>
    ) => {
      const item = state.items.find((i) => i.id === action.payload.id);
      if (item) {
        item.qty = action.payload.qty;

        // remove if qty becomes 0
        if (item.qty <= 0) {
          state.items = state.items.filter((i) => i.id !== item.id);
        }
      }

      // update totals
      state.totalItems = state.items.reduce((sum, i) => sum + i.qty, 0);
      state.subTotal = state.items.reduce(
        (sum, i) => sum + i.price * i.qty,
        0
      );
      state.total =
        state.subTotal + state.vat + state.shipping - state.discount;
    },
  },
});

export const {
  addToCart,
  clearCart,
  removeFromCart,
  updateCartItemqty,
} = cartSlice.actions;
export default cartSlice.reducer;

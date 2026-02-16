import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { ProductType } from "@/data/types";

export interface CartItem extends ProductType {
  quantity: number;
}

interface CartState {
  items: CartItem[];
}

// ✅ Load from localStorage if available
const loadCart = (): CartItem[] => {
  if (typeof window !== "undefined") {
    try {
      const saved = localStorage.getItem("cart");
      return saved ? JSON.parse(saved) : [];
    } catch (err) {
      console.error("Failed to load cart from localStorage", err);
    }
  }
  return [];
};

const initialState: CartState = {
  items: loadCart(),
};

const saveCart = (items: CartItem[]) => {
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem("cart", JSON.stringify(items));
    } catch (err) {
      console.error("Failed to save cart to localStorage", err);
    }
  }
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<ProductType>) => {
      const existing = state.items.find(
        (item) => item.id === action.payload.id
      );
      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
      }
      saveCart(state.items); // ✅ persist
    },
    updateCart: (state, action: PayloadAction<ProductType[]>) => {
      const availableProducts = action.payload;

      state.items = state.items.filter((cartItem) =>
        availableProducts.some((product) => product.id === cartItem.id)
      );

      saveCart(state.items);
    },
    removeFromCart: (state, action: PayloadAction<string | number>) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
      saveCart(state.items);
    },
    increaseQuantity: (state, action: PayloadAction<string | number>) => {
      const item = state.items.find((i) => i.id === action.payload);
      if (item) item.quantity += 1;
      saveCart(state.items);
    },
    decreaseQuantity: (state, action: PayloadAction<string | number>) => {
      const item = state.items.find((i) => i.id === action.payload);
      if (item && item.quantity > 1) {
        item.quantity -= 1;
      } else {
        state.items = state.items.filter((i) => i.id !== action.payload);
      }
      saveCart(state.items);
    },
    clearCart: (state) => {
      state.items = [];
      saveCart(state.items);
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
  updateCart
} = cartSlice.actions;

export default cartSlice.reducer;

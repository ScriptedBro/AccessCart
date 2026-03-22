import React, { createContext, useContext, useReducer, useCallback } from "react";
import type { Product } from "@/data/products";

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
}

interface CartState {
  items: CartItem[];
  /** Message for the aria-live region so screen readers announce cart updates */
  liveMessage: string;
}

type CartAction =
  | { type: "ADD_ITEM"; payload: { product: Product; quantity?: number; size?: string; color?: string } }
  | { type: "REMOVE_ITEM"; payload: { productId: string } }
  | { type: "UPDATE_QUANTITY"; payload: { productId: string; quantity: number } }
  | { type: "CLEAR_CART" }
  | { type: "CLEAR_LIVE_MESSAGE" };

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD_ITEM": {
      const { product, quantity = 1, size, color } = action.payload;
      const existingIndex = state.items.findIndex(
        (i) => i.product.id === product.id && i.selectedSize === size && i.selectedColor === color
      );
      if (existingIndex >= 0) {
        const updated = [...state.items];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return {
          items: updated,
          liveMessage: `Updated ${product.name} quantity to ${updated[existingIndex].quantity}`,
        };
      }
      return {
        items: [...state.items, { product, quantity, selectedSize: size, selectedColor: color }],
        liveMessage: `${product.name} added to cart`,
      };
    }
    case "REMOVE_ITEM": {
      const item = state.items.find((i) => i.product.id === action.payload.productId);
      return {
        items: state.items.filter((i) => i.product.id !== action.payload.productId),
        liveMessage: item ? `${item.product.name} removed from cart` : "",
      };
    }
    case "UPDATE_QUANTITY": {
      if (action.payload.quantity <= 0) {
        const item = state.items.find((i) => i.product.id === action.payload.productId);
        return {
          items: state.items.filter((i) => i.product.id !== action.payload.productId),
          liveMessage: item ? `${item.product.name} removed from cart` : "",
        };
      }
      const updated = state.items.map((i) =>
        i.product.id === action.payload.productId ? { ...i, quantity: action.payload.quantity } : i
      );
      return { items: updated, liveMessage: `Quantity updated to ${action.payload.quantity}` };
    }
    case "CLEAR_CART":
      return { items: [], liveMessage: "Cart cleared" };
    case "CLEAR_LIVE_MESSAGE":
      return { ...state, liveMessage: "" };
    default:
      return state;
  }
}

interface CartContextValue {
  items: CartItem[];
  liveMessage: string;
  addItem: (product: Product, quantity?: number, size?: string, color?: string) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  clearLiveMessage: () => void;
  totalItems: number;
  totalPrice: number;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [], liveMessage: "" });

  const addItem = useCallback(
    (product: Product, quantity = 1, size?: string, color?: string) =>
      dispatch({ type: "ADD_ITEM", payload: { product, quantity, size, color } }),
    []
  );
  const removeItem = useCallback(
    (productId: string) => dispatch({ type: "REMOVE_ITEM", payload: { productId } }),
    []
  );
  const updateQuantity = useCallback(
    (productId: string, quantity: number) => dispatch({ type: "UPDATE_QUANTITY", payload: { productId, quantity } }),
    []
  );
  const clearCart = useCallback(() => dispatch({ type: "CLEAR_CART" }), []);
  const clearLiveMessage = useCallback(() => dispatch({ type: "CLEAR_LIVE_MESSAGE" }), []);

  const totalItems = state.items.reduce((sum, i) => sum + i.quantity, 0);
  const totalPrice = state.items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);

  return (
    <CartContext.Provider
      value={{ items: state.items, liveMessage: state.liveMessage, addItem, removeItem, updateQuantity, clearCart, clearLiveMessage, totalItems, totalPrice }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}

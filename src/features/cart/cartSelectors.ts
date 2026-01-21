import type { RootState } from "../../store";
import type { CartItem } from "../../types";

// Selectors
export const getCart = (state: RootState) => state.cart.cart;

export const getTotalCartQuantity = (state: RootState) =>
  state.cart.cart.reduce(
    (sum: number, item: CartItem) => sum + item.quantity,
    0,
  );

export const getTotalCartPrice = (state: RootState) =>
  state.cart.cart.reduce(
    (sum: number, item: CartItem) => sum + item.totalPrice,
    0,
  );

export const getCurrentQuantityById = (id: number) => (state: RootState) =>
  state.cart.cart.find((item: CartItem) => item.pizzaId === id)?.quantity ?? 0;

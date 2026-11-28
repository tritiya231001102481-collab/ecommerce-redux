import { configureStore } from "@reduxjs/toolkit";

import productsReducer from "../features/products/productsSlice";
import cartReducer from "../features/cart/cartSlice";
import authReducer from "../features/auth/authSlice";
import ordersReducer from "../features/orders/ordersSlice";

import loggerMiddleware from "./loggerMiddleware";

const loadCart = () => {
  try {
    const savedCart = localStorage.getItem("cart");

    return savedCart ? JSON.parse(savedCart) : undefined;
  } catch (error) {
    console.error("Could not load cart:", error);
    return undefined;
  }
};

const preloadedCart = loadCart();

export const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer,
    auth: authReducer,
    orders: ordersReducer,
  },

  preloadedState: preloadedCart
    ? {
        cart: preloadedCart,
      }
    : undefined,

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(loggerMiddleware),
});

store.subscribe(() => {
  try {
    localStorage.setItem(
      "cart",
      JSON.stringify(store.getState().cart)
    );
  } catch (error) {
    console.error("Could not save cart:", error);
  }
});
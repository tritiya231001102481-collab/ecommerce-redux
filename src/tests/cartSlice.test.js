import { describe, expect, it } from "vitest";

import cartReducer, {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from "../features/cart/cartSlice";

const product = {
  id: 1,
  title: "Test Product",
  price: 100,
  image: "test.jpg",
};

describe("Cart Reducer", () => {
  it("adds product to cart", () => {
    const state = cartReducer(
      undefined,
      addToCart(product)
    );

    expect(state.items).toHaveLength(1);
    expect(state.items[0].quantity).toBe(1);
  });

  it("increases quantity", () => {
    let state = cartReducer(
      undefined,
      addToCart(product)
    );

    state = cartReducer(
      state,
      increaseQuantity(1)
    );

    expect(state.items[0].quantity).toBe(2);
  });

  it("decreases quantity", () => {
    let state = cartReducer(
      undefined,
      addToCart(product)
    );

    state = cartReducer(
      state,
      increaseQuantity(1)
    );

    state = cartReducer(
      state,
      decreaseQuantity(1)
    );

    expect(state.items[0].quantity).toBe(1);
  });

  it("removes product", () => {
    let state = cartReducer(
      undefined,
      addToCart(product)
    );

    state = cartReducer(
      state,
      removeFromCart(1)
    );

    expect(state.items).toHaveLength(0);
  });
});
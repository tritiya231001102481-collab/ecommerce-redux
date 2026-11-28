import { createSelector } from "@reduxjs/toolkit";

const selectCartItems = (state) =>
  state.cart.items;

export const selectCartCount = createSelector(
  [selectCartItems],
  (items) =>
    items.reduce(
      (total, item) => total + item.quantity,
      0
    )
);

export const selectCartSubtotal = createSelector(
  [selectCartItems],
  (items) =>
    items.reduce(
      (total, item) =>
        total + item.price * item.quantity,
      0
    )
);

export const selectDiscount = createSelector(
  [selectCartSubtotal],
  (subtotal) => {
    if (subtotal >= 500) {
      return subtotal * 0.1;
    }

    return 0;
  }
);

export const selectTax = createSelector(
  [selectCartSubtotal, selectDiscount],
  (subtotal, discount) =>
    (subtotal - discount) * 0.18
);

export const selectFinalTotal = createSelector(
  [
    selectCartSubtotal,
    selectDiscount,
    selectTax,
  ],
  (subtotal, discount, tax) =>
    subtotal - discount + tax
);
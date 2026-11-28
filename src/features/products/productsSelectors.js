import { createSelector } from "@reduxjs/toolkit";
import { selectAllProducts } from "./productsSlice";

export const selectProductFilters = (state) => state.products;

export const selectFilteredProducts = createSelector(
  [selectAllProducts, selectProductFilters],

  (products, filters) => {
    let result = [...products];

    if (filters.category !== "all") {
      result = result.filter(
        (product) =>
          product.category === filters.category
      );
    }

    if (filters.search.trim()) {
      const search = filters.search.toLowerCase();

      result = result.filter((product) =>
        product.title.toLowerCase().includes(search)
      );
    }

    result = result.filter(
      (product) => product.price <= filters.maxPrice
    );

    if (filters.sort === "price-low") {
      result.sort((a, b) => a.price - b.price);
    }

    if (filters.sort === "price-high") {
      result.sort((a, b) => b.price - a.price);
    }

    if (filters.sort === "name") {
      result.sort((a, b) =>
        a.title.localeCompare(b.title)
      );
    }

    if (filters.sort === "rating") {
      result.sort(
        (a, b) =>
          b.rating.rate - a.rating.rate
      );
    }

    return result;
  }
);

export const selectCategories = createSelector(
  [selectAllProducts],
  (products) => [
    "all",
    ...new Set(products.map((product) => product.category)),
  ]
);
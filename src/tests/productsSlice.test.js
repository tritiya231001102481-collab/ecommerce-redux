import {
  describe,
  expect,
  it,
} from "vitest";

import reducer, {
  setSearch,
  setCategory,
} from "../features/products/productsSlice";

describe("Products Reducer", () => {
  it("updates search", () => {
    const state = reducer(
      undefined,
      setSearch("phone")
    );

    expect(state.search).toBe("phone");
  });

  it("updates category", () => {
    const state = reducer(
      undefined,
      setCategory("electronics")
    );

    expect(state.category).toBe(
      "electronics"
    );
  });
});
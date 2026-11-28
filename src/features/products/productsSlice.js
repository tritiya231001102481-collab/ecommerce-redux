import {
  createAsyncThunk,
  createEntityAdapter,
  createSlice,
} from "@reduxjs/toolkit";

const productsAdapter = createEntityAdapter({
  selectId: (product) => product.id,
});

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async (_, thunkAPI) => {
    try {
      const response = await fetch(
        "https://fakestoreapi.com/products"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch products");
      }

      return await response.json();
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

const initialState = productsAdapter.getInitialState({
  status: "idle",
  error: null,

  search: "",
  category: "all",
  sort: "default",
  maxPrice: 1000,
});

const productsSlice = createSlice({
  name: "products",

  initialState,

  reducers: {
    setSearch: (state, action) => {
      state.search = action.payload;
    },

    setCategory: (state, action) => {
      state.category = action.payload;
    },

    setSort: (state, action) => {
      state.sort = action.payload;
    },

    setMaxPrice: (state, action) => {
      state.maxPrice = Number(action.payload);
    },

    clearFilters: (state) => {
      state.search = "";
      state.category = "all";
      state.sort = "default";
      state.maxPrice = 1000;
    },
  },

  extraReducers: (builder) => {
    builder

      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })

      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = "succeeded";

        productsAdapter.setAll(state, action.payload);
      })

      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = "failed";

        state.error =
          action.payload || "Something went wrong";
      });
  },
});

export const {
  setSearch,
  setCategory,
  setSort,
  setMaxPrice,
  clearFilters,
} = productsSlice.actions;

export default productsSlice.reducer;

export const {
  selectAll: selectAllProducts,
  selectById: selectProductById,
  selectIds: selectProductIds,
} = productsAdapter.getSelectors(
  (state) => state.products
);
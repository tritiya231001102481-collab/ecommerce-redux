import {
  createAsyncThunk,
  createSlice,
} from "@reduxjs/toolkit";

export const placeOrder = createAsyncThunk(
  "orders/placeOrder",
  async ({ items, total }, thunkAPI) => {
    await new Promise((resolve) =>
      setTimeout(resolve, 1200)
    );

    if (!items || items.length === 0) {
      return thunkAPI.rejectWithValue(
        "Your cart is empty"
      );
    }

    return {
      id: `ORD-${Date.now()}`,
      items,
      total,
      date: new Date().toISOString(),
      status: "Confirmed",
    };
  }
);

const savedOrders = localStorage.getItem("orders");

const initialState = {
  orders: savedOrders
    ? JSON.parse(savedOrders)
    : [],

  status: "idle",
  error: null,

  lastOrder: null,
};

const ordersSlice = createSlice({
  name: "orders",

  initialState,

  reducers: {
    clearLastOrder: (state) => {
      state.lastOrder = null;
    },
  },

  extraReducers: (builder) => {
    builder

      .addCase(placeOrder.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })

      .addCase(placeOrder.fulfilled, (state, action) => {
        state.status = "succeeded";

        state.orders.unshift(action.payload);

        state.lastOrder = action.payload;

        localStorage.setItem(
          "orders",
          JSON.stringify(state.orders)
        );
      })

      .addCase(placeOrder.rejected, (state, action) => {
        state.status = "failed";

        state.error =
          action.payload || "Could not place order";
      });
  },
});

export const { clearLastOrder } =
  ordersSlice.actions;

export default ordersSlice.reducer;
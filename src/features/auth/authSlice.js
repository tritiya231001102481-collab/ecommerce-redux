import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async ({ email, password }, thunkAPI) => {
    await new Promise((resolve) =>
      setTimeout(resolve, 1000)
    );

    if (
      email === "admin@example.com" &&
      password === "123456"
    ) {
      return {
        id: 1,
        name: "Admin User",
        email,
      };
    }

    return thunkAPI.rejectWithValue(
      "Invalid email or password"
    );
  }
);

const savedUser = localStorage.getItem("user");

const initialState = {
  user: savedUser
    ? JSON.parse(savedUser)
    : null,

  status: "idle",
  error: null,
};

const authSlice = createSlice({
  name: "auth",

  initialState,

  reducers: {
    logout: (state) => {
      state.user = null;
      state.status = "idle";

      localStorage.removeItem("user");
    },
  },

  extraReducers: (builder) => {
    builder

      .addCase(loginUser.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })

      .addCase(loginUser.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.user = action.payload;

        localStorage.setItem(
          "user",
          JSON.stringify(action.payload)
        );
      })

      .addCase(loginUser.rejected, (state, action) => {
        state.status = "failed";

        state.error =
          action.payload || "Login failed";
      });
  },
});

export const { logout } = authSlice.actions;

export default authSlice.reducer;
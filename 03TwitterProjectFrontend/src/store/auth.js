import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../store/authSlice.js";
import usernameReducer from "../store/usernameSlice.js";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    username: usernameReducer,
  },
});

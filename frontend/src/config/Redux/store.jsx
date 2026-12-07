import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./Reducer/authReducer";
import postReducer from "./Reducer/PostReducer";

export const store = configureStore({
   reducer: {
      auth: authReducer,
      post:postReducer,
   }
});
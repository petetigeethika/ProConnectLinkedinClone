import { createAsyncThunk } from "@reduxjs/toolkit";
import clientServer from "@/clientServer";
export const loginUser = createAsyncThunk(
   "/user/login",
   async (user, thunkAPI) => {
      try {
         const response = await clientServer.post(`/login`, {
            email: user.email,
            password: user.password
         });
         console.log(response.data);
         if (response.data.token) {
            localStorage.setItem("token", response.data.token);
         } else {
            return thunkAPI.rejectWithValue({ message: "token not provided" });
         }
         return thunkAPI.fulfillWithValue(response.data.token);
      } catch (err) {
         return thunkAPI.rejectWithValue(err.response.data);
      }
   }
);
export const registerUser = createAsyncThunk(
   "/user/register",
   async (user, thunkAPI) => {
      try {
         const response = await clientServer.post(`/register`, {
            name: user.name,
            email: user.email,
            username: user.username,
            password: user.password
         });
         return thunkAPI.fulfillWithValue(response.data.message);
      } catch (err) {
         return thunkAPI.rejectWithValue(err.response.data);
      }
   }
);
export const getAboutUser = createAsyncThunk(
   "/getAboutUser", async (user, thunkAPI) => {
      try {
         const response = await clientServer.get("/get_user_and_profile", {
            params: {
               token: user.token
            }
         });
         return thunkAPI.fulfillWithValue(response.data);
      } catch (err) {
         return thunkAPI.rejectWithValue(err.response.data);
      }
   }
);
export const getAllUsers = createAsyncThunk(
   "/user/getAllUsers", async (_, thunkAPI) => {
      try {
         const response = await clientServer.get("/user/get_all_users");
         return thunkAPI.fulfillWithValue(response.data);
      } catch (err) {
         return thunkAPI.rejectWithValue(err.response.data);
      }
   }
);
export const sendConnectionRequest = createAsyncThunk(
   "/user/sendConnectionRequest", async (user, thunkAPI) => {
      try {
         const response = await clientServer.post("/user/send_connection_request", {
            token: user.token,
            connectionId: user.connectionId
         });
         thunkAPI.dispatch(getConnectionsRequest({ token: user.token }));
         return thunkAPI.fulfillWithValue(response.data);
      } catch (err) {
         return thunkAPI.rejectWithValue(err.response.data);
      }
   }
);
export const getConnectionsRequest = createAsyncThunk(
   "/users/getConnectionsRequest", async (user, thunkAPI) => {
      try {
         const response = await clientServer.get("/user/getConnectionRequests", {
            params: {
               token: user.token
            }
         });
         return thunkAPI.fulfillWithValue(response.data);
      } catch (err) {
         return thunkAPI.rejectWithValue(err.response.data);
      }
   }
);
export const getMyConnectionRequests = createAsyncThunk(
   "/user/myConnectionRequests", async (user, thunkAPI) => {
      try {
         const response = await clientServer.get("/user/user_connection_request", {
            params: {
               token: user.token
            }
         });
         return thunkAPI.fulfillWithValue(response.data);
      } catch (err) {
         return thunkAPI.rejectWithValue(err.response.data);
      }
   }
);
export const acceptConnectionRequest = createAsyncThunk(
   "/user/acceptConnection", async (user, thunkAPI) => {
      try {
         const response = await clientServer.post("/user/accept_connection_request", {
            token: user.token,
            requestId: user.requestId,
            approvalStatus: user.approval_status
         });
         thunkAPI.dispatch(getConnectionsRequest({ token: user.token }));
         thunkAPI.dispatch(getMyConnectionRequests({ token: user.token }));
         return thunkAPI.fulfillWithValue(response.data);
      } catch (err) {
         return thunkAPI.rejectWithValue(err.response.data);
      }
   }
);
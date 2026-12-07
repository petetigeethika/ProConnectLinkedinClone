import { createSlice } from "@reduxjs/toolkit";
import { loginUser, registerUser } from "../../action/authAction";
import { getAboutUser, getAllUsers,getConnectionsRequest,getMyConnectionRequests,acceptConnectionRequest } from "../../action/authAction";

const initialState= {
   user: undefined,
   isError: false,
   isSuccess: false,
   isLoading: false,
   loggedIn: false,
   message: "",
   profileFetched: false,
   connections: [],
   connectionRequest: [],
   isTokenThere: false,
   all_users: [],
   allProfilesFetched: false,
}
const authSlice = createSlice({
   name: "auth",
   initialState,
   reducers: {
      reset: () => initialState,
      handleLoginUser: (state) => {
         state.message = "hello";
      },
      emptyMessage: (state) => {
         state.message = "";
      },
      setTokenIsThere: (state) => {
         state.isTokenThere = true;
      },
      setTokenIsNotThere:(state)=>{
         state.isTokenThere = false;
      }
   },
   extraReducers: (builder) => {
      builder.addCase(loginUser.pending, (state) => {
         state.isLoading = true;
            state.message = "Knocking the door"
      })
         .addCase(loginUser.fulfilled, (state, action) => {
            state.isLoading = false;
            state.isError = false;
            state.isSuccess = true;
            state.loggedIn = true;
            state.message = "login successful";
         })
         .addCase(loginUser.rejected, (state, action) => {
            state.isLoading = false;
            state.isError = true;
            state.message = action.payload.message;
         })
         .addCase(registerUser.pending, (state) => {
            state.isLoading = true;
            state.message = "registering you.."
         })
         .addCase(registerUser.fulfilled, (state, action) => {
            state.isLoading = false;
            state.isError = false;
            state.isSuccess = true;
            state.loggedIn = false;
            state.message = "registration successful.Please login"
         })
         .addCase(registerUser.rejected, (state, action) => {
            state.isLoading = false;
            state.isError = true;
            state.message = action.payload.message
         })
         .addCase(getAboutUser.fulfilled, (state, action) => {
            state.isLoading = false;
            state.isError = false;
            state.profileFetched = true;
            state.user = action.payload.userProfile;
         })
         .addCase(getAllUsers.fulfilled, (state, action) => {
            state.isLoading = false;
            state.isError = false;
            state.allProfilesFetched = true;
            state.all_users = action.payload.profiles;
         })
         .addCase(getConnectionsRequest.fulfilled, (state, action) => {
            state.connections = action.payload.MyConnections;
         })
         .addCase(getConnectionsRequest.rejected, (state, action) => {
            state.connections = action.payload;
         })
         .addCase(getMyConnectionRequests.fulfilled, (state, action) => {
            state.connectionRequest = action.payload.connections;
         })
         .addCase(getMyConnectionRequests.rejected, (state, action) => {
            state.connectionRequest = action.payload;
         })
   }
});
export const { reset, handleLoginUser,emptyMessage,setTokenIsThere,setTokenIsNotThere } = authSlice.actions;
export default authSlice.reducer;
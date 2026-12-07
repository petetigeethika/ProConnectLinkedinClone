import clientServer from "@/clientServer";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { create } from "axios";

export const getAllPosts = createAsyncThunk(
   "post/getAllPosts", async (_, thunkAPI) => {
      try {
         const response = await clientServer.get("/allPosts");
         return thunkAPI.fulfillWithValue(response.data);
      } catch (err) {
         return thunkAPI.rejectWithValue(err.response.data);
      }
   }
);
export const createPost = createAsyncThunk(
   "/post/createPost", async (userData, thunkAPI) => {
      const { file, data } = userData;
      try {
         const formData = new FormData();
         formData.append('token', localStorage.getItem('token'));
         formData.append('data', data);
         formData.append('media', file);
         const response = await clientServer.post("/post", formData, {
            headers: {
               "Content-Type": "multipart/form-data"
            }
         });
         if (response.status == 200) {
            return thunkAPI.fulfillWithValue("post updated");
         } else {
            return thunkAPI.rejectWithValue("Post not updated");
         }
      } catch (err) {
         return thunkAPI.rejectWithValue(err.response.data);
      }
   }
);
export const deletePost = createAsyncThunk(
   "/deletePost", async (post_id, thunkAPI) => {
      try {
         const response = await clientServer.delete("/deletePost", {
            data: {
               token: localStorage.getItem("token"),
               post_id: post_id
            }
         }
         );
         return thunkAPI.fulfillWithValue(response.data);
      } catch (err) {
         return thunkAPI.rejectWithValue(err.response.data);
      }
   }
);
export const incrementPostLikes = createAsyncThunk(
   "/post/incrementLikes", async (postId, thunkAPI) => {
      try {
         const response = await clientServer.post("/increment_post_likes", {
            post_id: postId
         });
         return thunkAPI.fulfillWithValue(response.data);
      } catch (err) {
         return thunkAPI.rejectWithValue(err.response.data);
      }
   }
);
export const getAllComments = createAsyncThunk(
   "/post/allComments", async (postData, thunkAPI) => {
      try {
         const response = await clientServer.get("/get_comments", {
            params: {
               post_id: postData.post_id
            }
         });
         return thunkAPI.fulfillWithValue({
            comments: response.data.comments,
            post_id: postData.post_id
         });
      } catch (err) {
         return thunkAPI.rejectWithValue(err.response.data);
      }
   }
);
export const postComment = createAsyncThunk(
   "/postComment", async (comment, thunkAPI) => {
      try {
         const response = await clientServer.post("/comment", {
            token: localStorage.getItem("token"),
            post_id: comment.postId,
            commentBody: comment.commentBody
         });
         return thunkAPI.fulfillWithValue(response.data);
      } catch (err) {
         return thunkAPI.rejectWithValue(err.response.data);
      }
   }
);
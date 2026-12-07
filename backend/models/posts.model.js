const mongoose = require("mongoose");
const { post } = require("../routes/posts.route");
const User = require("../models/users.model");

const postSchema = mongoose.Schema({
   userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref:User
   },
   body: {
      type: String,
      required: true
   },
   likes: {
      type: Number,
      default: 0
   },
   createdAt: {
      type: Date,
      default: Date.now
   },
   updatedAt: {
      type: Date,
      default: Date.now
   },
   active: {
      type: Boolean,
      default: true
   },
   fileType: {
      type: String,
      default: ''
   },
   media: {
      type: String,
      default:""
   }
});
const Post = mongoose.model("Post", postSchema);
module.exports = Post;
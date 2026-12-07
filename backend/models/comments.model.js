const mongoose = require("mongoose");
const User = require("./users.model");
const Post = require("./posts.model");
const commentsSchema = mongoose.Schema({
   userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: User
   },
   postId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: Post
   },
   body: {
      type: String,
      required: true
   }
});
const Comment = mongoose.model("Comment", commentsSchema);
module.exports = Comment;
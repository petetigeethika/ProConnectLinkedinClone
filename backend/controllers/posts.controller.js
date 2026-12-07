const multer = require("multer");
const User = require("../models/users.model");
const Post = require("../models/posts.model");
const Comment = require("../models/comments.model");
const activeCheck = async (req, res) => {
   res.status(200).json({ "message": "RUNNING" });
}
const createNewPost = async (req, res) => {
   try {
      const { token, data } = req.body;
      const user = await User.findOne({ token });
      if (!user) {
         return res.status(404).json({ message: "user not found" });
      }
      const post = new Post({
         userId: user._id,
         body: data,
         media: req.file != undefined ? req.file.filename : "",
         fileType: req.file != undefined ? req.file.mimetype.split("/")[1] : ""
      });
      await post.save();
      return res.status(200).json({ message: "post created" });
   } catch (err) {
      return res.status(500).json({ message: err.message });
   }
}
const getAllPosts = async (req, res) => {
   try {
      const posts = await Post.find({}).populate('userId','name email username profilePicture');
      return res.json({ posts });
   } catch (err) {
      return res.status(500).json({ message: err.message });
   }
}
const deletePost = async (req, res) => {
   try {
      const { token, post_id } = req.body;
      const user = await User.findOne({ token });
      if (!user) {
         return res.status(404).json({ message: "user not found" });
      }
      const post = await Post.findOne({ _id: post_id })
         .populate('userId', 'name email profilePicture username');
      if (!post) {
         return res.status(404).json({ message: "post not found" });
      }
      if (post.userId._id.toString() !== user._id.toString()) {
         return res.status(404).json({ message: "Unauthorized user" });
      }
      await Post.deleteOne({ _id:post_id });
      return res.json({ message: "post deleted" });
   } catch (err) {
      return res.status(500).json({ message: err.message });
   }
}
const commentPost = async (req, res) => {
   try {
      const { token, post_id,commentBody } = req.body;
      const user = await User.findOne({ token });
      if (!user) {
         return res.status(404).json({ message: "user not found" });
      }
      const post = await Post.findOne({ _id: post_id });
      if (!post) {
         return res.status(404).json({ messae: "post not found" });
      }
      const comment = new Comment({
         userId: user._id,
         postId: post_id,
         body: commentBody
      });
      await comment.save();
      return res.status(200).json({ message: "comment added" });
   } catch (err) {
      return res.status(500).json({ message: err.message });
   }
}
const get_comments_by_post = async (req, res) => {
   try {
      const { post_id } = req.query;
      const post = await Post.findOne({ _id: post_id });
      if (!post) {
         return res.status(404).json({ message: "post not found" });
      }
      const comments = await Comment.find({ postId: post_id }).populate('userId','username profilePicture name');
      return res.json({ comments });
   } catch (err) {
      return res.status(500).json({ message: err.message });
   }
}
const delete_comment_of_user = async (req, res) => {
   try {
      const { token, comment_id } = req.body;
      const user = await User.findOne({ token });
      if (!user) {
         return res.status(404).json({ message: "user not found" });
      }
      const comment = await Comment.findOne({ _id: comment_id });
      if (!comment) {
         return res.status(404).json({ message: "comment not found" });
      }
      if (comment.userId._id.toString() !== user._id.toString()) {
         return res.status(400).json({ message: "unauthorized user" });
      }
      await Comment.deleteOne({ _id: comment_id });
      return res.json({ message: "comment deleted" });
   } catch (err) {
      return res.status(500).json({ message: err.message });
   }
}
const increment_likes = async (req, res) => {
   try {
      const { post_id } = req.body;
      const post = await Post.findOne({ _id: post_id });
      if (!post) {
         return res.status(404).json({ message: "post not found" });
      }
      post.likes = post.likes + 1;
      await post.save();
      return res.json({ message: "incremented likes" });
   } catch (err) {
      return res.status(500).json({ message: err.message });
   }
}

module.exports = {
   activeCheck, createNewPost, getAllPosts, deletePost, commentPost, get_comments_by_post,
   delete_comment_of_user, increment_likes
};
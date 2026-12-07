const mongoose = require("mongoose");
const User = require("./users.model");
const educationSchema = mongoose.Schema({
   school: {
      type: String,
      default: ''
   },
   degree: {
      type: String,
      default: ''
   },
   fieldOfStudy: {
      type: String,
      default: ''
   }
});
const workSchema = mongoose.Schema({
   company: {
      type: String,
      default: ''
   },
   position: {
      type: String,
      default: ''
   },
   years: {
      type: String,
      default: ''
   }
});
const profileSchema = mongoose.Schema({
   userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: User
   },
   bio: {
      type: String,
      default: ''
   },
   currentPost: {
      type: String,
      default: ''
   },
   pastWork: {
      type: [workSchema],
      default: []
   },
   education: {
      type: [educationSchema],
      default: []
   }
});
const Profile = mongoose.model("Profile", profileSchema);
module.exports = Profile;
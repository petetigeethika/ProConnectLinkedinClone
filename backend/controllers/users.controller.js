const User = require("../models/users.model");
const Profile = require("../models/profile.model");
const ConnectionRequest = require("../models/connections.model");
const bcrypt = require("bcrypt");
const crypto = require("crypto");
const { profile } = require("console");
const PDFDocument = require("pdfkit");
const fs = require("fs");

const convertUserDataToPDF = async(userData) => {
   const doc = new PDFDocument();
   const outputPath = crypto.randomBytes(32).toString("hex") + ".pdf";
   const stream = fs.createWriteStream("uploads/" + outputPath);
   doc.pipe(stream);
   doc.image(`uploads/${userData.userId.profilePicture}`, { align: "center", width: 100 });
   doc.fontSize(14).text(`Name: ${userData.userId.name}`);
   doc.fontSize(14).text(`Username: ${userData.userId.username}`);
   doc.fontSize(14).text(`Email: ${userData.userId.email}`);
   doc.fontSize(14).text(`Bio: ${userData.bio}`);
   doc.fontSize(14).text(`Current Position: ${userData.currentPost}`);
   doc.fontSize(14).text("Past Work: ");
   userData.pastWork.forEach((work, index) => {
      doc.fontSize(14).text(`company Name: ${work.company}`);
      doc.fontSize(14).text(`Position: ${work.position}`);
      doc.fontSize(14).text(`Years: ${work.years}`);
   });
   doc.end();
   return outputPath;
}

const register = async (req, res) => {
   try {
      const { name, email, password, username } = req.body;
      if (!name || !email || !password || !username) {
         res.status(400).send("All fields are required");
      }
      const user = await User.findOne({ email });
      if (user) {
         res.status(400).json({ message: "User already exists" });
      }
      const hashedPassword = await bcrypt.hash(password, 10);
      const newUser = new User({
         name: name,
         email: email,
         password: hashedPassword,
         username: username
      });
      await newUser.save();
      const profile = new Profile({ userId: newUser._id });
      await profile.save();
      res.json({ message: "User created" });

   } catch (err) {
      res.status(500).json({message:err.message});
   }
}

const login = async (req, res) => {
   try {
      const { email, password } = req.body;
      if (!email || !password) {
         res.status(400).send("All fields are required");
      }
      const user = await User.findOne({ email });
      if (!user) {
         res.status(404).send("User doesnot exists");
      }
      const isMatch = await bcrypt.compare(password, user.password);
      console.log(isMatch);
      if (!isMatch) {
         res.status(400).send("Invalid Credentials");
      }
      const token = crypto.randomBytes(32).toString("hex");
      await User.updateOne({ _id: user._id }, { token });
      return res.json({ token:token });

   } catch (err) {
      res.status(500).json({ message: err.message });
   }
}

const uploadProfilePicture = async (req, res) => {
   const { token } = req.body;
   try {
      const user = await User.findOne({ token });
      if (!user) {
         return res.status(404).send("User not found");
      }
      user.profilePicture = req.file.filename;
      await user.save();
      return res.json({ message: "Profile picture updated" });
   } catch (err) {
      return res.status(500).json({ message: err.message });
   }
}
const updateUserProfile = async (req, res) => {
   try {
      const { token, ...newUserData } = req.body;
      const user = await User.findOne({ token: token });
      if (!user) {
         return res.status(404).json({ message: "user not found" });
      }
      const { username, email } = newUserData;
      const existingUser = await User.findOne({ $or: [{ email }, { username }] });
      if (existingUser && String(existingUser._id) !== String(user._id)) {
         return res.status(400).json({ message: "user already exists" });
      }
      await User.updateOne({_id:user._id},{$set:newUserData});
      await user.save();
      return res.json({ message: "User updated" });
   } catch (err) {
      return res.status(500).json({ message: err.message });
   }
}
const getUserAndProfile = async (req, res) => {
   try {
      const { token } = req.query;
      const user = await User.findOne({ token });
      if (!user) {
         return res.status(404).json({ message: "user not found" });
      }
      const userProfile = await Profile.findOne({ userId: user._id })
         .populate('userId', 'name email username profilePicture');
      return res.json({ userProfile });
   } catch (err) {
      return res.status(500).json({ message: err.message });
   }
}

const updateProfileData = async (req, res) => {
   try {
      const { token,newProfileData } = req.body;
      console.log(newProfileData.pastWork);
      const user = await User.findOne({ token: token });
      console.log(user);
      if (!user) {
         return res.status(404).json({ message: "User not found" });
      }
      const updatedProfile = await Profile.findOneAndUpdate(
         { userId: user._id }, { $set: newProfileData }, { new: true, runValidators: true });
      if (!updatedProfile) {
         return res.status(404).json({ message: "profile not found" });
      }
      return res.json({ message: "profile updated" });

   } catch (err) {
      return res.status(500).json({ message: err.message });
   }
}
const getAllUserProfile = async (req, res) => {
   try {
      const profiles = await Profile.find().populate('userId', 'name email username profilePicture');
      return res.json({ profiles });
   } catch (err) {
      res.status(500).json({ message: err.message });
   }
}
const downloadProfile = async (req, res) => {
   const { id } = req.query;
   console.log(id);
   const userProfile = await Profile.findOne({ userId: id })
      .populate('userId', 'name email username profilePicture');
   let result = await convertUserDataToPDF(userProfile);
   return res.json({ result });
}
const sendConnectionRequest = async (req, res) => {
   try {
      const { token, connectionId } = req.body;
      const user = await User.findOne({ token });
      if (!user) {
         return res.status(404).json({ message: "user not found" });
      }
      const connectionUser = await User.findOne({ _id: connectionId });
      if (!connectionUser) {
         return res.status(404).json({ message: "connection user not found" });
      }
      const existingRequest = await ConnectionRequest.findOne({
         userId: user._id,
         connectionId: connectionId
      });
      if (existingRequest) {
         return res.status(400).json({ message: "Request already sent" });
      }
      const request = new ConnectionRequest({
         userId: user._id,
         connectionId: connectionId
      });
      await request.save();
      return res.json({ message: "Request sent" });
   } catch (err) {
      res.status(500).json({ message: err.message });
   }
}
const getMyConnectionRequests = async (req, res) => {
   try {
      const { token } = req.query;
      const user = await User.findOne({ token });
      if (!user) {
         return res.status(400).json({ message: "user not found" });
      }
      const MyConnections = await ConnectionRequest.find({ userId: user._id })
         .populate('connectionId', 'name email username profilePicture');
      return res.json({ MyConnections });

   } catch (err) {
      return res.status(500).json({ message: err.message });
   }
}
const whatAreMyConnections = async (req, res) => {
   try {
      const { token } = req.query;
      const user = await User.findOne({ token });
      if (!user) {
         return res.status(400).json({ message: "user not found" });
      }
      const connections = await ConnectionRequest.find({ connectionId: user._id })
         .populate('userId', 'name email username profilePicture');
      return res.json({ connections });
   } catch (err) {
      return res.status(500).json({ message: err.message });
   }
}
const acceptConnectionRequest = async (req, res) => {
   try {
      const { token, requestId, approvalStatus } = req.body;
      const user = await User.findOne({ token });
      if (!user) {
         return res.status(404).json({ message: "user not found" });
      }
      const connection = await ConnectionRequest.findOne({ _id: requestId });
      if (!connection) {
         return res.status(404).json({ message: "connection not found" });
      }
      if (approvalStatus == "accept") {
         connection.status_accepted= true;
      } else {
         connection.status_accepted= false;
      }
      await connection.save();
      return res.json({ connection });
   } catch (err) {
      res.status(500).json({ message: err.message });
   }
}
const getUserProfileAndUserFromUsername = async (req, res) => {
   try {
      const { username } = req.query;
      const user = await User.findOne({ username });
      if (!user) {
         return res.status(404).json({ message: "user not found" });
      }
      const userProfile = await Profile.findOne({ userId: user._id }).populate('userId','name profilePicture username email');
      return res.json({ userProfile });
   } catch (err) {
      return res.status(500).json({ message: err.message });
   }
}
   
module.exports = {
   register, login, uploadProfilePicture, updateUserProfile, getUserAndProfile, updateProfileData, getAllUserProfile,
   downloadProfile,sendConnectionRequest,getMyConnectionRequests,whatAreMyConnections,acceptConnectionRequest,getUserProfileAndUserFromUsername
 };
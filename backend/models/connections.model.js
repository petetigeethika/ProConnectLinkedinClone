const mongoose = require("mongoose");
const User = require("./users.model");
const connectionRequest = mongoose.Schema({
   userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: User
   },
   connectionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: User
   },
   status_accepted: {
      type: Boolean,
      default: null
   }
});
const ConnectionRequest = mongoose.model("ConnectionRequest", connectionRequest);
module.exports = ConnectionRequest;
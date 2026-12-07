require("dotenv").config();
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const cors = require("cors");
app.use(cors({
   origin: [
      "http://localhost:3000",
      "https://proconnectlinkedinclone-1-gg4o.onrender.com"
   ],
   credentials: true
}));
const postsRoute = require("./routes/posts.route");
const usersRoute = require("./routes/users.route");

app.use(express.json());
app.use(express.static("uploads"));
app.use(postsRoute);
app.use(usersRoute);

app.listen(9080, () => {
   mongoose.connect(process.env.MONGO_URL)
      .then(() => {
         console.log("server is running on the port 9080");
      })
      .catch((err) => {
         console.log("error connection failed",err);
      })
});
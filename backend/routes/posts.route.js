const Router = require("express")
const router = Router();
const multer = require("multer");
const { activeCheck, createNewPost, getAllPosts, deletePost, commentPost, get_comments_by_post,
   delete_comment_of_user,increment_likes
 } = require("../controllers/posts.controller");

router.route("/").get(activeCheck);

const storage = multer.diskStorage({
   destination: (req, file, cb) => {
      cb(null, "uploads/");
   },
   filename: (req, file, cb) => {
      cb(null, file.originalname);
   }
});
const upload = multer({ storage: storage });
router.route("/post").post(
   upload.single("media"), createNewPost);

router.route("/allPosts").get(getAllPosts);
router.route("/deletePost").delete(deletePost);
router.route("/comment").post(commentPost);
router.route("/get_comments").get(get_comments_by_post);
router.route("/delete_comment").delete(delete_comment_of_user);
router.route("/increment_post_likes").post(increment_likes);

module.exports = router;
// routes/postRoutes.js
const express = require("express");
const router = express.Router();
const {
  createPost,
  getPosts,
  getPost,
  likePost,
  deletePost,
  updatePost,
  getUnapprovedPosts,
  approvePost,
  rejectPost,
  getMyPosts // <-- 1. Import new function
} = require("../controllers/postController.js");

const auth = require("../middleware/authMiddleware.js");
const admin = require("../middleware/adminMiddleware.js");

// ✅ PUBLIC ROUTES
router.get("/", getPosts);

// ✅ ADMIN ROUTES (must come before /:id)
router.get("/admin/unapproved", auth, admin, getUnapprovedPosts);
router.put("/admin/:id/approve", auth, admin, approvePost);
router.put("/admin/:id/reject", auth, admin, rejectPost);

// ✅ USER ROUTES
router.get("/my-posts", auth, getMyPosts); // <-- 2. ADD NEW ROUTE
router.post("/", auth, createPost);
router.post("/:id/like", auth, likePost);
router.put("/:id", auth, updatePost);
router.delete("/:id", auth, deletePost);

// ✅ SPECIFIC POST (must come last)
router.get("/:id", getPost);

module.exports = router;
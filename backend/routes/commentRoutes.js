// routes/commentRoutes.js
const express = require("express");
const router = express.Router();
const {
  addComment,
  getComments,
  upvoteComment,
  downvoteComment,
  addReply,
  getReplies,
  getUnapprovedComments,
  approveComment,
  rejectComment,
  getMyComments, // Import is correct
} = require("../controllers/commentController");
const auth = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

// --- ROUTE ORDER FIX ---
// Specific routes MUST come before general routes with parameters like :postId or :id

// Admin routes (These are specific enough)
router.get("/admin/unapproved", auth, admin, getUnapprovedComments);
router.put("/admin/:id/approve", auth, admin, approveComment);
router.put("/admin/:id/reject", auth, admin, rejectComment);

// Authenticated User routes (Specific)
router.get("/my-comments", auth, getMyComments); // <-- MOVED THIS UP
router.get("/replies/:commentId", getReplies);   // <-- MOVED THIS UP

// General routes (These match anything after /api/comments/...)
router.get("/:postId", getComments);          // <-- This now comes AFTER /my-comments
router.post("/:postId", auth, addComment);
router.post("/reply/:commentId", auth, addReply);
router.post("/:id/upvote", auth, upvoteComment); // <-- Changed from :id to match controller
router.post("/:id/downvote", auth, downvoteComment); // <-- Changed from :id to match controller

module.exports = router;
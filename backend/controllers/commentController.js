// controllers/commentController.js
const Comment = require("../models/Comment");

// ADD COMMENT (Sets 'status')
const addComment = async (req, res, next) => { // Added next
  try {
    const isAdmin = req.user.role === "admin";
    const comment = await Comment.create({
      text: req.body.text,
      author: req.user.id,
      postId: req.params.postId,
      parentCommentId: null,
      status: isAdmin ? 'approved' : 'pending',
    });

    const populated = await comment.populate("author", "username");
    if (isAdmin) return res.status(201).json(populated);
    res.status(201).json({ msg: "Comment submitted for approval", comment: populated });
  } catch (err) {
    console.error("!!! ERROR in addComment:", err); // Added basic logging
    next(err); // Pass error to global handler
  }
};

// ADD REPLY (Sets 'status')
const addReply = async (req, res, next) => { // Added next
  try {
    const parent = await Comment.findById(req.params.commentId);
    if (!parent) {
      return res.status(404).json({ msg: "Parent comment not found" });
    }

    const isAdmin = req.user.role === "admin";
    const reply = await Comment.create({
      text: req.body.text,
      author: req.user.id,
      postId: parent.postId,
      parentCommentId: req.params.commentId,
      status: isAdmin ? 'approved' : 'pending',
    });

    const populated = await reply.populate("author", "username");
    if (isAdmin) return res.status(201).json(populated);
    res.status(201).json({ msg: "Reply submitted for approval", reply: populated });
  } catch (err) {
    console.error("!!! ERROR in addReply:", err); // Added basic logging
    next(err); // Pass error to global handler
  }
};

// GET COMMENTS (Finds 'approved' comments)
const getComments = async (req, res, next) => { // Added next
  try {
    const comments = await Comment.find({
      postId: req.params.postId,
      parentCommentId: null,
      status: 'approved',
    })
      .populate("author", "username")
      .sort({ createdAt: -1 });

    // Populate replies for each top-level comment
    const commentsWithReplies = await Promise.all(
      comments.map(async (comment) => {
        const replies = await Comment.find({
          parentCommentId: comment._id,
          status: 'approved',
        })
          .populate("author", "username")
          .sort({ createdAt: 1 }); // Replies usually shown oldest first
        return { ...comment.toObject(), replies }; // Combine comment with its replies
      })
    );

    res.json(commentsWithReplies);
  } catch (err) {
    console.error("!!! ERROR in getComments:", err); // Added basic logging
    next(err); // Pass error to global handler
  }
};

// GET REPLIES (Finds 'approved' replies)
const getReplies = async (req, res, next) => { // Added next
  try {
    const replies = await Comment.find({
      parentCommentId: req.params.commentId,
      status: 'approved',
    })
      .populate("author", "username")
      .sort({ createdAt: 1 });
    res.json(replies);
  } catch (err) {
    console.error("!!! ERROR in getReplies:", err); // Added basic logging
    next(err); // Pass error to global handler
  }
};

// UPVOTE COMMENT
const upvoteComment = async (req, res, next) => { // Added next
  try {
    const userId = req.user.id;
    const comment = await Comment.findById(req.params.id);
    if (!comment) {
      return res.status(404).json({ msg: "Comment not found" });
    }

    // Remove from downvotes if present
    comment.downvotes = comment.downvotes.filter((id) => id.toString() !== userId);
    // Toggle upvote
    if (comment.upvotes.includes(userId)) {
      comment.upvotes = comment.upvotes.filter((id) => id.toString() !== userId);
    } else {
      comment.upvotes.push(userId);
    }
    await comment.save();
    const populated = await comment.populate("author", "username"); // Re-populate after save
    res.json({ msg: "Upvote updated", comment: populated });
  } catch (err) {
    console.error("!!! ERROR in upvoteComment:", err); // Added basic logging
    next(err); // Pass error to global handler
  }
};

// DOWNVOTE COMMENT
const downvoteComment = async (req, res, next) => { // Added next
  try {
    const userId = req.user.id;
    const comment = await Comment.findById(req.params.id);
    if (!comment) {
      return res.status(404).json({ msg: "Comment not found" });
    }

    // Remove from upvotes if present
    comment.upvotes = comment.upvotes.filter((id) => id.toString() !== userId);
    // Toggle downvote
    if (comment.downvotes.includes(userId)) {
      comment.downvotes = comment.downvotes.filter((id) => id.toString() !== userId);
    } else {
      comment.downvotes.push(userId);
    }
    await comment.save();
    const populated = await comment.populate("author", "username"); // Re-populate after save
    res.json({ msg: "Downvote updated", comment: populated });
  } catch (err) {
    console.error("!!! ERROR in downvoteComment:", err); // Added basic logging
    next(err); // Pass error to global handler
  }
};

// GET UNAPPROVED COMMENTS (Admin)
const getUnapprovedComments = async (req, res, next) => { // Added next
  try {
    const comments = await Comment.find({ status: 'pending' })
      .populate("author", "username")
      .populate("postId", "title") // Populate post title for context
      .sort({ createdAt: 1 }); // Oldest first for approval queue
    res.json(comments);
  } catch (err) {
    console.error("!!! ERROR in getUnapprovedComments:", err); // Added basic logging
    next(err); // Pass error to global handler
  }
};

// APPROVE COMMENT (Admin)
const approveComment = async (req, res, next) => { // Added next
  try {
    const comment = await Comment.findByIdAndUpdate(
      req.params.id,
      { status: 'approved', remarks: '' }, // Clear remarks on approval
      { new: true }
    );
    if (!comment) {
      return res.status(404).json({ msg: "Comment not found" });
    }
    res.json({ msg: "Comment approved", comment });
  } catch (err) {
    console.error("!!! ERROR in approveComment:", err); // Added basic logging
    next(err); // Pass error to global handler
  }
};

// REJECT COMMENT (Admin)
const rejectComment = async (req, res, next) => { // Added next
  try {
    const { remarks } = req.body;
    if (!remarks) {
      return res.status(400).json({ msg: "Remarks are required for rejection." });
    }

    const comment = await Comment.findByIdAndUpdate(
      req.params.id,
      { status: 'rejected', remarks: remarks },
      { new: true }
    );
    if (!comment) {
      return res.status(404).json({ msg: "Comment not found" });
    }
    res.json({ msg: "Comment rejected", comment });
  } catch (err) {
    console.error("!!! ERROR in rejectComment:", err); // Added basic logging
    next(err); // Pass error to global handler
  }
};

// --- 'getMyComments' FUNCTION with Detailed Logging ---
const getMyComments = async (req, res, next) => { // Added next
  console.log("--- getMyComments controller function started ---"); // Log start
  try {
    // Check if user object and ID exist on the request
    if (!req.user || !req.user.id) {
      console.error("getMyComments Error: User ID not found on request object. Check authMiddleware.");
      return res.status(401).json({ error: "Authentication error: User ID missing." }); 
    }
    const userId = req.user.id;
    console.log(`Attempting to fetch comments for user ID: ${userId}`); // Log user ID
    
    // Perform the database query
    const comments = await Comment.find({ author: userId })
      .populate('postId', 'title') // Populate the post title
      .sort({ createdAt: -1 });
      
    console.log(`Successfully found ${comments.length} comments for user ${userId}.`); // Log success
    res.json(comments); // Send the response
  } catch (err) {
    console.error("!!! CRITICAL ERROR in getMyComments controller:", err); // Log the actual error object
    console.error("Error Name:", err.name); // Log error type
    console.error("Error Message:", err.message); // Log error message
    console.error("Error Stack:", err.stack); // Log stack trace
    
    // Pass the error to the global error handler using next()
    next(err); 
  }
};
// --- END OF getMyComments ---

module.exports = {
  addComment,
  addReply,
  getComments,
  getReplies,
  upvoteComment,
  downvoteComment,
  getUnapprovedComments,
  approveComment,
  rejectComment,
  getMyComments, 
};
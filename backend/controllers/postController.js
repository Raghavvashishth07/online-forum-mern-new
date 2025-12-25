// controllers/postController.js

const Post = require("../models/Posts");
const Comment = require("../models/Comment");
const fs = require("fs");
const path = require("path");

// GET ALL POSTS (Finds 'approved' posts)
const getPosts = async (req, res, next) => { // Added next
  try {
    const posts = await Post.find({ status: 'approved' })
      .populate("author", "username _id")
      .sort({ createdAt: -1 });
    res.status(200).json(posts);
  } catch (err) {
    console.error("!!! ERROR in getPosts:", err); // Added basic logging
    next(err); // Pass error to global handler
  }
};

// GET SINGLE POST (Finds 'approved' posts)
const getPost = async (req, res, next) => { // Added next
  try {
    const post = await Post.findOne({
      _id: req.params.id,
      status: 'approved',
    }).populate("author", "username _id email");

    if (!post) {
      // Send 404 directly if not found
      return res.status(404).json({ msg: "Post not found or not approved" });
    }
    res.json(post);
  } catch (err) {
    console.error("!!! ERROR in getPost:", err); // Added basic logging
    next(err); // Pass error to global handler
  }
};

// CREATE POST (Sets 'status')
const createPost = async (req, res, next) => { // Added next
  try {
    const { title, content, imageUrl } = req.body;
    const user = req.user;
    if (!user) {
      // Send 401 directly
      return res.status(401).json({ error: "Unauthorized. Please log in." });
    }
    const isUserAdmin = user.role === "admin";

    const post = await Post.create({
      title,
      content,
      imageUrl: imageUrl || null,
      author: user.id,
      status: isUserAdmin ? 'approved' : 'pending',
    });

    if (isUserAdmin) {
      res.status(201).json({ msg: "Post created and approved", post });
    } else {
      res.status(201).json({
        msg: "Post submitted successfully and pending admin approval.",
        post,
      });
    }
  } catch (err) {
    console.error("!!! ERROR in createPost:", err); // Added basic logging
    next(err); // Pass error to global handler
  }
};

// LIKE POST
const likePost = async (req, res, next) => { // Added next
  try {
    const postId = req.params.id;
    const userId = req.user.id;
    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({ msg: "Post not found" });
    }

    const hasLiked = post.likes.includes(userId);
    if (hasLiked) {
      post.likes = post.likes.filter((id) => id.toString() !== userId);
    } else {
      post.likes.push(userId);
    }
    await post.save();
    const updatedPost = await Post.findById(postId)
      .populate("author", "username");
    res.json(updatedPost);
  } catch (err) {
    console.error("!!! ERROR in likePost:", err); // Added basic logging
    next(err); // Pass error to global handler
  }
};

// DELETE POST
const deletePost = async (req, res, next) => { // Added next
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ msg: "Post not found" });
    }

    const isAuthor = post.author.toString() === req.user.id;
    const isAdmin = req.user.role === "admin";

    if (!isAuthor && !isAdmin) {
      return res.status(403).json({ msg: "User not authorized" });
    }
    // Delete local image if it exists and is not a Cloudinary URL
    if (post.imageUrl && !post.imageUrl.startsWith('http')) {
      const imagePath = path.join(__dirname, "..", post.imageUrl);
      fs.unlink(imagePath, (err) => {
        if (err) console.error("Failed to delete post image:", err);
      });
    }
    await Comment.deleteMany({ postId: post._id }); // Delete associated comments
    await Post.findByIdAndDelete(req.params.id); // Delete the post

    res.json({ msg: "Post removed" });
  } catch (err) {
    console.error("!!! ERROR in deletePost:", err); // Added basic logging
    next(err); // Pass error to global handler
  }
};

// UPDATE POST
const updatePost = async (req, res, next) => { // Added next
  try {
    const { title, content, imageUrl } = req.body;
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ msg: "Post not found" });
    }

    const isAuthor = post.author.toString() === req.user.id;
    const isAdmin = req.user.role === "admin";

    if (!isAuthor && !isAdmin) {
      return res.status(403).json({ msg: "User not authorized" });
    }
    const oldImageUrl = post.imageUrl;
    const newImageUrl = imageUrl;

    // Delete old local image if it changed and wasn't a Cloudinary URL
    if (oldImageUrl && oldImageUrl !== newImageUrl && !oldImageUrl.startsWith('http')) {
        const oldImagePath = path.join(__dirname, "..", oldImageUrl);
        fs.unlink(oldImagePath, (err) => {
          if (err) console.error("Failed to delete old image during update:", err);
        });
    }

    post.title = title;
    post.content = content;
    post.imageUrl = newImageUrl; // Set the new URL (could be null)
    // We don't change the status here, only content/image
    const updatedPost = await post.save();
    res.json(updatedPost);
  } catch (err) {
    console.error("!!! ERROR in updatePost:", err); // Added basic logging
    next(err); // Pass error to global handler
  }
};

// GET UNAPPROVED POSTS (Admin)
const getUnapprovedPosts = async (req, res, next) => { // Added next
  try {
    const posts = await Post.find({ status: 'pending' })
      .populate("author", "username email")
      .sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    console.error("!!! ERROR in getUnapprovedPosts:", err); // Added basic logging
    next(err); // Pass error to global handler
  }
};

// APPROVE POST (Admin)
const approvePost = async (req, res, next) => { // Added next
  try {
    const post = await Post.findByIdAndUpdate(
      req.params.id,
      { status: 'approved', remarks: '' }, // Clear remarks on approval
      { new: true }
    );
    if (!post) {
      return res.status(404).json({ msg: "Post not found" });
    }
    res.json({ msg: "Post approved successfully", post });
  } catch (err) {
    console.error("!!! ERROR in approvePost:", err); // Added basic logging
    next(err); // Pass error to global handler
  }
};

// REJECT POST (Admin)
const rejectPost = async (req, res, next) => { // Added next
  try {
    const { remarks } = req.body;
    if (!remarks) {
      return res.status(400).json({ msg: "Remarks are required for rejection." });
    }
    const post = await Post.findByIdAndUpdate(
      req.params.id,
      { status: 'rejected', remarks: remarks },
      { new: true }
    );
    if (!post) {
      return res.status(404).json({ msg: "Post not found" });
    }
    res.json({ msg: "Post rejected successfully", post });
  } catch (err) {
    console.error("!!! ERROR in rejectPost:", err); // Added basic logging
    next(err); // Pass error to global handler
  }
};

// --- 'getMyPosts' FUNCTION with Detailed Logging ---
const getMyPosts = async (req, res, next) => { // Added 'next'
  console.log("--- getMyPosts controller function started ---"); // Log start
  try {
    // Check if user object and ID exist on the request (added by authMiddleware)
    if (!req.user || !req.user.id) {
      console.error("getMyPosts Error: User ID not found on request object. Check authMiddleware.");
      // It's better to send an error response here than let it crash later
      return res.status(401).json({ error: "Authentication error: User ID missing." }); 
    }
    const userId = req.user.id;
    console.log(`Attempting to fetch posts for user ID: ${userId}`); // Log user ID
    
    // Perform the database query
    const posts = await Post.find({ author: userId })
      .sort({ createdAt: -1 });
      
    console.log(`Successfully found ${posts.length} posts for user ${userId}.`); // Log success
    res.json(posts); // Send the response
  } catch (err) {
    console.error("!!! CRITICAL ERROR in getMyPosts controller:", err); // Log the actual error object
    console.error("Error Name:", err.name); // Log error type
    console.error("Error Message:", err.message); // Log error message
    console.error("Error Stack:", err.stack); // Log stack trace
    
    // Pass the error to the global error handler using next()
    next(err); 
  }
};
// --- END OF getMyPosts ---

module.exports = {
  createPost,
  getPosts,
  getPost,
  likePost,
  deletePost,
  updatePost,
  getUnapprovedPosts,
  approvePost,
  rejectPost,
  getMyPosts, 
};
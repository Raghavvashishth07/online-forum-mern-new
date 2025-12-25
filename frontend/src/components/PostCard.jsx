// src/components/PostCard.jsx
import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { likePost, deletePost } from "../api/postApi";

// 1. ADD THIS BACK
const BACKEND_URL = "http://localhost:5000";

// --- (All Icon components) ---
const HeartIcon = ({ filled }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" 
    fill={filled ? "red" : "none"} 
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
  >
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
  </svg>
);
const ChatIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
  </svg>
);
const ShareIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"></path>
    <polyline points="16 6 12 2 8 6"></polyline><line x1="12" y1="2" x2="12" y2="15"></line>
  </svg>
);
const PencilIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path>
  </svg>
);
const TrashIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"></polyline>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
  </svg>
);
// --- End Icons ---

export default function PostCard({ post, onLike, onDelete, onImageClick }) { 
  
  // 2. THIS IS THE FIX
  // This new logic checks if the URL is a full Cloudinary link or an old local path
  let imageUrl = null;
  if (post.imageUrl) {
    if (post.imageUrl.startsWith('http')) {
      // It's a new Cloudinary link (e.g., https://res.cloudinary.com/...)
      imageUrl = post.imageUrl;
    } else {
      // It's an old local link (e.g., /uploads/image.jpg)
      imageUrl = `${BACKEND_URL}${post.imageUrl}`;
    }
  }
  
  const { user, token, isAdmin } = useContext(AuthContext); 
  const navigate = useNavigate();
  const [showShare, setShowShare] = useState(false);

  // ... (rest of the component, all handlers are unchanged) ...
  const isAuthor = user && post.author._id === user._id;
  const canModify = isAuthor || isAdmin;
  const hasValidToken = () => {
    return token && token !== "null" && token !== "undefined";
  };
  const isLiked = user && post.likes.includes(user._id);
  const handleLike = async () => {
    if (!hasValidToken()) {
      alert("Please log in to like a post.");
      return;
    }
    try {
      const res = await likePost(post._id, token);
      onLike(res.data);
    } catch (err) {
      console.error("Failed to like post", err);
    }
  };
  const handleCommentClick = () => {
    if (hasValidToken()) {
      navigate(`/posts/${post._id}`);
    } else {
      alert("Please log in to comment.");
    }
  };
  const handleShareClick = () => {
    if (hasValidToken()) {
      setShowShare(!showShare);
    } else {
      alert("Please log in to share.");
    }
  };
  const handleTitleClick = () => {
    if (hasValidToken()) {
      navigate(`/posts/${post._id}`);
    } else {
      alert("Please log in to view the post.");
    }
  };
  const handleDelete = async () => {
    if (!hasValidToken()) return alert("Please log in.");
    if (window.confirm("Are you sure you want to delete this post?")) {
      try {
        await deletePost(post._id, token);
        onDelete(post._id); 
      } catch (err) {
        console.error("Failed to delete post", err);
        alert("Failed to delete post.");
      }
    }
  };
  const postUrl = `${window.location.origin}/posts/${post._id}`;
  const handleCopyLink = () => {
    navigator.clipboard.writeText(postUrl);
    alert("Link copied to clipboard!");
    setShowShare(false);
  };
  const gmailShareLink = `mailto:?subject=${encodeURIComponent(post.title)}&body=${encodeURIComponent(`Check out this post: ${postUrl}`)}`;
  const cardStyle = { border: "1px solid #ddd", borderRadius: "8px", overflow: "hidden", display: "flex", flexDirection: "column", height: "100%", position: "relative" };
  const imageStyle = { 
    width: "100%", 
    height: "200px",
    objectFit: "cover", 
    cursor: "pointer"
  };
  const contentStyle = { padding: "12px", display: "flex", flexDirection: "column", flexGrow: 1, position: "relative" };
  const titleStyle = { marginTop: 0, marginBottom: "8px" };
  const titleButtonStyle = {
    background: 'none',
    border: 'none',
    padding: 0,
    font: 'inherit',
    color: 'inherit',
    cursor: 'pointer',
    textAlign: 'left',
  };
  const textStyle = { fontSize: "0.9em", color: "#666", flexGrow: 1 };
  const authorStyle = { fontSize: "0.8em", color: "#888", marginTop: "8px" };
  const actionBarStyle = { display: "flex", justifyContent: "space-around", alignItems: "center", padding: "8px 12px", borderTop: "1px solid #eee", backgroundColor: "#fcfcfc" };
  const actionButton = { background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: "6px", fontSize: "0.9em", color: "#555" };
  const shareMenu = { position: "absolute", bottom: "50px", right: "12px", background: "white", border: "1px solid #ccc", borderRadius: "8px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)", zIndex: 10, width: "180px" };
  const modifyContainerStyle = {
    position: "absolute",
    top: "12px",
    right: "12px",
    display: "flex",
    gap: "8px",
  };
  const modifyButton = {
    background: "#f0f0f0",
    border: "1px solid #ddd",
    borderRadius: "50%",
    width: "30px",
    height: "30px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    color: "#333",
  };
  const shareMenuItem = {
    display: "block",
    width: "100%",
    padding: "10px 15px",
    textAlign: "left",
    background: "none",
    border: "none",
    borderBottom: "1px solid #eee",
    cursor: "pointer",
  };
  // --- End of Handlers & Styles ---

  return (
    <div style={cardStyle}>
      {/* 3. This <img> tag will now work for BOTH old and new posts */}
      {imageUrl && (
        <img 
          src={imageUrl} 
          alt={post.title} 
          style={imageStyle} 
          onClick={() => onImageClick(imageUrl)}
        />
      )}

      <div style={contentStyle}>
      
        {canModify && (
          <div style={modifyContainerStyle}> 
            <Link to={`/edit/${post._id}`} style={modifyButton} title="Edit Post">
              <PencilIcon />
            </Link>
            <button onClick={handleDelete} style={modifyButton} title="Delete Post">
              <TrashIcon />
            </button>
          </div>
        )}
        
        <h3 style={titleStyle}>
          <button onClick={handleTitleClick} style={titleButtonStyle}>
            {post.title}
          </button>
        </h3>

        <p style={textStyle}>
          {post.content?.length > 100
            ? post.content.slice(0, 100) + "..."
            : post.content}
        </p>
        <small style={authorStyle}>By {post.author?.username || "Unknown"}</small>
      </div>

      <div style={actionBarStyle}>
        <button style={actionButton} onClick={handleLike}>
          <HeartIcon filled={isLiked} /> 
          <span>{post.likes.length} {post.likes.length === 1 ? "Like" : "Likes"}</span>
        </button>
        
        <button style={actionButton} onClick={handleCommentClick}>
          <ChatIcon /> 
          <span>Comment</span>
        </button>
        
        <button style={actionButton} onClick={handleShareClick}>
          <ShareIcon /> 
          <span>Share</span>
        </button>
      </div>
      
      {showShare && (
        <div style={shareMenu}>
          <button style={shareMenuItem} onClick={handleCopyLink}>
            Copy Link
          </button>
          <a 
            href={gmailShareLink} 
            target="_blank" 
            rel="noopener noreferrer" 
            style={{...shareMenuItem, textDecoration: 'none', color: 'inherit'}}
          >
            Share via Gmail
          </a>
        </div>
      )}
    </div>
  );
}



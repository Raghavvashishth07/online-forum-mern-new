// src/api/commentApi.js

import axios from 'axios';
const API_URL = 'http://localhost:5000/api/comments';

export const getCommentsByPost = (postId) => {
  return axios.get(`${API_URL}/${postId}`);
};

export const addComment = (postId, commentData, token) => {
  return axios.post(`${API_URL}/${postId}`, commentData, {
    headers: { Authorization: `Bearer ${token}` }
  });
};

// ... (upvote, downvote, getReplies, addReply are unchanged) ...
export const upvoteComment = (commentId, token) => {
  return axios.post(`${API_URL}/${commentId}/upvote`, {}, {
    headers: { Authorization: `Bearer ${token}` }
  });
};
export const downvoteComment = (commentId, token) => {
  return axios.post(`${API_URL}/${commentId}/downvote`, {}, {
    headers: { Authorization: `Bearer ${token}` }
  });
};
export const getReplies = (commentId) => {
  return axios.get(`${API_URL}/replies/${commentId}`);
};
export const addReply = (commentId, commentData, token) => {
  return axios.post(`${API_URL}/reply/${commentId}`, commentData, {
    headers: { Authorization: `Bearer ${token}` }
  });
};

// --- ADD NEW 'getMyComments' FUNCTION ---
export const getMyComments = (token) => {
  return axios.get(`${API_URL}/my-comments`, {
    headers: { Authorization: `Bearer ${token}` }
  });
};
// --- END OF NEW FUNCTION ---

// Admin functions
export const getUnapprovedComments = (token) => {
  return axios.get(`${API_URL}/admin/unapproved`, {
    headers: { Authorization: `Bearer ${token}` }
  });
};

export const approveComment = (commentId, token) => {
  return axios.put(`${API_URL}/admin/${commentId}/approve`, {}, {
    headers: { Authorization: `Bearer ${token}` }
  });
};

export const rejectComment = (commentId, remarks, token) => {
  return axios.put(`${API_URL}/admin/${commentId}/reject`, { remarks }, {
    headers: { 
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}` 
    }
  });
};
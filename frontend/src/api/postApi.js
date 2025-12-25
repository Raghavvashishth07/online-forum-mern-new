// src/api/postApi.js
import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL
});

export const uploadImage = (file, token) => {
  const formData = new FormData();
  formData.append('image', file);
  return api.post('/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
      'Authorization': `Bearer ${token}`,
    },
  });
};

// Public Routes
export const getAllPosts = () => api.get('/posts');
export const getPost = (id) => api.get(`/posts/${id}`);

// Auth Routes
export const createPost = (data, token) => {
  return api.post('/posts', data, {
    headers: { 
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}` 
    }
  });
};

export const likePost = (id, token) => {
  return api.post(`/posts/${id}/like`, {}, {
    headers: { Authorization: `Bearer ${token}` }
  });
};

export const deletePost = (id, token) => {
  return api.delete(`/posts/${id}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
};

export const updatePost = (id, data, token) => {
  return api.put(`/posts/${id}`, data, {
    headers: { 
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}` 
    }
  });
};

// --- ADD NEW 'getMyPosts' FUNCTION ---
export const getMyPosts = (token) => {
  return api.get('/posts/my-posts', {
    headers: { Authorization: `Bearer ${token}` }
  });
};
// --- END OF NEW FUNCTION ---

// Admin-Only Routes
export const getUnapprovedPosts = (token) => {
  return api.get(`/posts/admin/unapproved`, {
    headers: { Authorization: `Bearer ${token}` }
  });
};

export const approvePost = (id, token) => {
  return api.put(`/posts/admin/${id}/approve`, {}, {
    headers: { Authorization: `Bearer ${token}` }
  });
};

export const rejectPost = (id, remarks, token) => {
  return api.put(`/posts/admin/${id}/reject`, { remarks }, {
    headers: { 
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}` 
    }
  });
};
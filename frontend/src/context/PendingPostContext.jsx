// src/context/PendingPostContext.jsx
import React, { createContext, useState, useContext, useEffect } from 'react';
import { AuthContext } from './AuthContext';
import { getUnapprovedPosts } from '../api/postApi';
import { getUnapprovedComments } from '../api/commentApi'; // 1. Import comment API

// Create the context
export const PendingPostContext = createContext();

// Create the provider
export const PendingPostProvider = ({ children }) => {
  const [pendingCount, setPendingCount] = useState(0);
  const { token, isAdmin } = useContext(AuthContext);

  // --- 3. THIS FUNCTION IS UPDATED ---
  const fetchPendingCount = async () => {
    if (token && isAdmin) {
      try {
        // Fetch both sets of data in parallel
        const [postRes, commentRes] = await Promise.all([
          getUnapprovedPosts(token),
          getUnapprovedComments(token)
        ]);
        
        // Sum their lengths
        const postCount = postRes.data.length;
        const commentCount = commentRes.data.length;
        
        setPendingCount(postCount + commentCount);

      } catch (err) {
        console.error("Failed to fetch pending count:", err);
        setPendingCount(0);
      }
    } else {
      setPendingCount(0); // Not an admin or not logged in, count is 0
    }
  };
  // --- END OF UPDATE ---

  // Fetch the count when the user's admin status changes
  useEffect(() => {
    fetchPendingCount();
  }, [token, isAdmin]); 

  // Provide the count and the fetch function
  return (
    <PendingPostContext.Provider value={{ pendingCount, fetchPendingCount }}>
      {children}
    </PendingPostContext.Provider>
  );
};
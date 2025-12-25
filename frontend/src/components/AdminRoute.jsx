// src/components/AdminRoute.jsx

import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export default function AdminRoute({ children }) {
  const { isAdmin, loading } = useContext(AuthContext);

  if (loading) {
    // Wait until auth state is confirmed
    return <div>Loading...</div>;
  }

  if (!isAdmin) {
    // If not an admin, redirect them to the home page
    return <Navigate to="/" replace />;
  }

  // If user is an admin, show the component
  return children;
}
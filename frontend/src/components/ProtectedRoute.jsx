import React, { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function ProtectedRoute() {
  const { token, loading } = useContext(AuthContext);

  const hasValidToken = () => {
    return token && token !== "null" && token !== "undefined";
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen text-gray-600">
        <div className="animate-pulse">Loading...</div>
      </div>
    );
  }
  return hasValidToken() ? <Outlet /> : <Navigate to="/login" replace />;
}
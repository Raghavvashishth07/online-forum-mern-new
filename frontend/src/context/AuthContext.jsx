// src/context/AuthContext.jsx

import React, { createContext, useState, useEffect } from "react";
import { me } from "../api/authApi";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [loading, setLoading] = useState(true);
  
  // --- ADD isAdmin STATE ---
  // This is derived from 'user', so it's not complex state
  const isAdmin = user?.role === 'admin';

  useEffect(() => {
    const init = async () => {
      const storedToken = localStorage.getItem("token");
      if (storedToken) {
        try {
          const res = await me(); 
          setUser(res.data.user || null);
          setToken(storedToken);
        } catch (err) {
          console.error("Auth check failed", err);
          setToken(null);
          setUser(null);
          localStorage.removeItem("token");
        }
      }
      setLoading(false);
    };
    init();
  }, []); 

  const login = (t, userData) => {
    setToken(t);
    localStorage.setItem("token", t);
    setUser(userData);
  };

  const logout = () => {
    setToken(null);
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    // --- EXPOSE isAdmin TO THE APP ---
    <AuthContext.Provider value={{ user, token, login, logout, loading, isAdmin }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
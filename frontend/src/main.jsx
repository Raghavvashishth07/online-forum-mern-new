// src/main.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { PendingPostProvider } from "./context/PendingPostContext"; // 1. Import
import App from "./App";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <PendingPostProvider> {/* 2. Wrap your App */}
          <App />
        </PendingPostProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
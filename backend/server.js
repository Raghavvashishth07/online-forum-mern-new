// server.js
const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const path = require("path"); // path is needed for deletePost

dotenv.config();

const app = express();

// Core middlewares
app.use(cors());                 
app.use(express.json());         

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// Welcome message
app.get("/", (req, res) => {
  res.status(200).send("Welcome to the forum API!");
});

// Mounting the routes
app.use("/api/auth", require("./routes/authRoutes.js"));
app.use("/api/posts", require("./routes/postRoutes.js"));
app.use("/api/comments", require("./routes/commentRoutes.js"));
app.use("/api/upload", require("./routes/uploadRoutes.js"));

// 404 handler - This catches requests that don't match any above routes
app.use((req, res, next) => { 
  // Send a specific 404 response
  res.status(404).json({ error: `Route not found: ${req.method} ${req.originalUrl}` }); 
});

// --- UPDATED Global Error Handler ---
// This catches errors passed via next(err) from controllers
app.use((err, req, res, next) => {
  console.error("--- GLOBAL ERROR HANDLER CAUGHT AN ERROR ---");
  console.error("Route:", req.method, req.originalUrl); // Log the route where error occurred
  console.error("Error Status Code:", err.status || 500); // Log status code (default 500)
  console.error("Error Name:", err.name); // Log error type (e.g., CastError, ValidationError)
  console.error("Error Message:", err.message); // Log the specific message
  console.error("--- Error Stack Trace ---");
  console.error(err.stack); // Log the full stack trace for debugging
  console.error("-----------------------------------------");
  
  // Send the error response to the client
  res.status(err.status || 500).json({ 
      error: err.message || "Internal Server Error" 
  });
});
// --- END OF UPDATE ---

// Connecting to DB and starting the server
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
  console.error(" MONGO_URI missing in .env");
  process.exit(1);
}

mongoose
  .connect(MONGO_URI, { dbName: process.env.DB_NAME || undefined })
  .then(() => {
    console.log(" MongoDB connected successfully!!!!!");
    app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error(" MongoDB connection error:", err.message);
    process.exit(1);
  });
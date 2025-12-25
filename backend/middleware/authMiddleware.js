// middleware/authMiddleware.js

const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {
  const authHeader = req.header("Authorization");
  if (!authHeader) {
    return res.status(401).json({ msg: "No token, access denied" });
  }
  if (!authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ msg: "Token format is invalid" });
  }
  try {
    const token = authHeader.split(" ")[1];
    // This decodes the token and gets the { id, role } payload
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    // Attach the user's info (id AND role) to the request object
    req.user = decoded; 
    next();
  } catch (err) {
    res.status(400).json({ msg: "Invalid token" });
  }
};

module.exports = auth;
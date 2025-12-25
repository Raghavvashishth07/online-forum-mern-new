// controllers/authController.js

const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Register
const register = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ msg: "User already exists" });

    // --- ADMIN LOGIC ---
    // Check if this is the first user ever registering
    const userCount = await User.countDocuments();
    const role = userCount === 0 ? 'admin' : 'user'; // First user is admin
    // -------------------

    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user with the determined role
    const user = await User.create({ 
      username, 
      email, 
      password: hashedPassword,
      role: role // Assign the role
    });

    // --- THIS IS THE FIX ---
    // Create a token that includes BOTH id AND role
    const token = jwt.sign(
      { id: user._id, role: user.role }, // Payload
      process.env.JWT_SECRET, 
      { expiresIn: "1d" }
    );
    // -----------------
    
    // Return user (which now includes the role)
    res.status(201).json({ msg: "User registered", token, user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Login
const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: "Invalid password" });

    // --- THIS IS THE FIX ---
    // Create a token that includes BOTH id AND role
    const token = jwt.sign(
      { id: user._id, role: user.role }, // Payload
      process.env.JWT_SECRET, 
      { expiresIn: "1d" }
    );
    // -----------------

    res.json({ msg: "Login successful", token, user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 'me' function
const me = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    if (!user) return res.status(404).json({ msg: "User not found" });
    res.json({ user });
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
};

module.exports = { register, login, me };
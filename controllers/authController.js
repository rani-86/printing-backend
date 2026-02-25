// controllers/authController.js
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const signJwt = (payload) =>
  jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "7d" });

/**
 * POST /api/auth/user/signup
 * Body: { name, email, password, phone? }
 */
exports.userSignup = async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: "Missing fields" });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return res
        .status(400)
        .json({ success: false, message: "User already exists" });
    }

    const hash = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email: email.toLowerCase(),
      phone,
      password: hash,
      role: "user",
    });

    const token = signJwt({ id: user._id, role: user.role });

    return res.status(201).json({
      success: true,
      message: "Signup successful",
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    console.error("Signup error:", err);
    return res.status(500).json({ success: false, message: "Signup failed" });
  }
};

/**
 * POST /api/auth/user/login
 * Body: { email, password }
 */
exports.userLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email: (email || "").toLowerCase() });
    if (!user) {
      return res.status(400).json({ success: false, message: "Invalid credentials" });
    }

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) {
      return res.status(400).json({ success: false, message: "Invalid credentials" });
    }

    const token = signJwt({ id: user._id, role: user.role });
    return res.json({
      success: true,
      message: "Login successful",
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    console.error("Login error:", err);
    return res.status(500).json({ success: false, message: "Login failed" });
  }
};

/**
 * POST /api/auth/admin/login
 * Body: { username/email, password }
 * Notes:
 *  - If you log admins in by email, just use `email` in the body.
 *  - Requires user.role === 'admin'
 */
exports.adminLogin = async (req, res) => {
  try {
    const { email, username, password } = req.body;

    const query = email
      ? { email: email.toLowerCase() }
      : username
      ? { username }
      : null;

    if (!query) {
      return res
        .status(400)
        .json({ success: false, message: "Email/Username required" });
    }

    const admin = await User.findOne(query);
    if (!admin || admin.role !== "admin") {
      return res.status(403).json({ success: false, message: "Not authorized" });
    }

    const ok = await bcrypt.compare(password, admin.password);
    if (!ok) {
      return res.status(400).json({ success: false, message: "Invalid credentials" });
    }

    const token = signJwt({ id: admin._id, role: admin.role });
    return res.json({
      success: true,
      message: "Admin login successful",
      token,
      user: { id: admin._id, name: admin.name, email: admin.email, role: admin.role },
    });
  } catch (err) {
    console.error("Admin login error:", err);
    return res.status(500).json({ success: false, message: "Login failed" });
  }
};

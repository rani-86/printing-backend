// routes/authRoutes.js
const express = require("express");
const {
  userSignup,
  userLogin,
  adminLogin,
} = require("../controllers/authController");

const router = express.Router();

// User auth
router.post("/user/signup", userSignup);
router.post("/user/login", userLogin);

// Admin auth
router.post("/admin/login", adminLogin);

module.exports = router;

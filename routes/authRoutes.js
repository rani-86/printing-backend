const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const { loginLimiter } = require("../middlewares/rateLimiter");

// Auth routes
router.post("/register", authController.register);
router.post("/login", loginLimiter, authController.login); // 👈 limiter applied here

module.exports = router;

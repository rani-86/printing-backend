// routes/orderRoutes.js
const express = require("express");
const {
  createOrder,
  getAllOrders,
  getOrderById,
} = require("../controllers/orderController");

const upload = require("../config/cloudinary");
const { createOrderRules } = require("../validators/orderValidator");
const validate = require("../middlewares/validate");
const auth = require("../middlewares/auth");

const router = express.Router();

// ✅ Create order (with file upload + validation)
router.post(
  "/",
  upload.single("file"),
  createOrderRules,
  validate,
  createOrder
);

// ✅ Get all orders (only admin)
router.get("/", auth("admin"), getAllOrders);

// ✅ Get order by ID (public – no login required)
router.get("/:id", getOrderById);

module.exports = router;

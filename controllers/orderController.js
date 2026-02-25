// controllers/orderController.js
const Order = require("../models/Order");
const transporter = require("../config/mailer");

// CREATE NEW ORDER
exports.createOrder = async (req, res) => {
  try {
    const { name, email, phone, serviceType, description } = req.body;
    const fileUrl = req.file ? req.file.path : null;

    // 1. Save to DB
    const newOrder = new Order({
      name,
      email,
      phone,
      serviceType,
      description,
      fileUrl,
    });

    await newOrder.save();
    try {
      await transporter.sendMail(mailOptions);
    } catch (err) {
      console.error("Email failed:", err);
    }

    res.status(201).json({
      message: "Order created successfully",
      order: newOrder,
    });

    // 2. Send confirmation email
    const mailOptions = {
      from: `"InkNest Printing" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "✅ Your Printing Order Has Been Received!",
      html: `
        <h2>Hello ${name},</h2>
        <p>Thank you for placing your order with <b>InkNest</b>.</p>
        <p><b>Order Details:</b></p>
        <ul>
          <li>Service: ${serviceType}</li>
          <li>Description: ${description}</li>
          <li>Phone: ${phone}</li>
        </ul>
        <p>We’ll review your request and contact you shortly.</p>
        <br/>
        <p>— The InkNest Team</p>
      `,
    };

    await transporter.sendMail(mailOptions);

    // 3. Send response to frontend
    res.status(201).json({
      message: "Order created successfully and email sent!",
      order: newOrder,
    });
  } catch (error) {
    console.error("Error creating order:", error);
    res.status(500).json({ message: "Failed to create order" });
  }
};

// GET ALL ORDERS (Admin only)
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 }); // latest first
    res.json(orders);
  } catch (error) {
    console.error("Error fetching orders:", error);
    res.status(500).json({ message: "Failed to fetch orders" });
  }
};

// GET ORDER BY ID
exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }
    res.json(order);
  } catch (error) {
    console.error("Error fetching order:", error);
    res.status(500).json({ message: "Failed to fetch order" });
  }
};

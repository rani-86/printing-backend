const Order = require("../models/Order");
const emailService = require("./emailService");

exports.createOrder = async (data, file) => {
  const { name, email, phone, serviceType, description } = data;
  const filePath = file ? file.path : "";

  const newOrder = await Order.create({ name, email, phone, serviceType, description, filePath });
  await emailService.sendConfirmationEmail(email, name);

  return newOrder;
};

exports.getAllOrders = async () => {
  return Order.find().sort({ createdAt: -1 }).lean();
};

exports.getOrderById = async (id) => {
  return Order.findById(id).lean();
};

const bcrypt = require("bcryptjs");
const User = require("../models/User");
const { generateToken } = require("../utils/jwt");

exports.register = async ({ name, email, password, role }) => {
  const existing = await User.findOne({ email });
  if (existing) throw new Error("Email already in use");

  const hashed = await bcrypt.hash(password, 12);
  const newRole = role && ["admin", "user"].includes(role) ? role : "user";

  const user = await User.create({ name, email, password: hashed, role: newRole });
  const token = generateToken(user);

  return { token, user: { name: user.name, role: user.role } };
};

exports.login = async ({ email, password }) => {
  const user = await User.findOne({ email });
  if (!user || !(await bcrypt.compare(password, user.password))) {
    throw new Error("Invalid credentials");
  }

  const token = generateToken(user);
  return { token, user: { name: user.name, role: user.role } };
};

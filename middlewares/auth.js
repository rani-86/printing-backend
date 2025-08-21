// middlewares/auth.js
const jwt = require("jsonwebtoken");

module.exports = (role) => {
  return (req, res, next) => {
    try {
      const token = req.headers.authorization?.split(" ")[1];
      if (!token) {
        return res.status(401).json({ error: "No token provided" });
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded;

      // If role is required, check it
      if (role && decoded.role !== role) {
        return res.status(403).json({ error: "Forbidden" });
      }

      next();
    } catch (err) {
      
      return res.status(401).json({ error: "Unauthorized" });
    }
  };
};

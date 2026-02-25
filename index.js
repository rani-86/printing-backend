// index.js


require("dotenv").config();
const express = require("express");
const morgan = require("morgan");
const cors = require("cors");
const helmet = require("helmet");
const { xss } = require("express-xss-sanitizer");
const mongoSanitize = require("@exortek/express-mongo-sanitize");

const connectDB = require("./config/db");
const errorHandler = require("./middlewares/errorHandler");
const { globalLimiter } = require("./middlewares/rateLimiter"); // ✅ correct import

const app = express();
connectDB();
app.set("trust proxy", 1);

// -----------------------------------
// CORS Setup
// -----------------------------------
const allowedOrigins = process.env.CLIENT_URL
  ? process.env.CLIENT_URL.split(",").map(url => url.trim())
  : [];

app.use(cors({
  origin: (origin, cb) => {
    if (!origin || allowedOrigins.includes(origin)) {
      return cb(null, true);
    }
    return cb(new Error("CORS not allowed"));
  },
  credentials: true,
}));

// -----------------------------------
// Global Middlewares
// -----------------------------------
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(mongoSanitize());
app.use(helmet());
app.use(xss());
app.use(globalLimiter); // ✅ use correct limiter

// -----------------------------------
// Routes
// -----------------------------------
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/orders", require("./routes/orderRoutes"));

// -----------------------------------
// Fallback + Error Handler
// -----------------------------------
app.use((_req, res) => res.status(404).json({ error: "Route not found" }));
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));

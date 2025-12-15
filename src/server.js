const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

// Middleware
app.use(cors({
  origin: "*", // later restrict to frontend URL
}));
app.use(express.json());

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/sweets", require("./routes/sweetRoutes"));
app.use("/api/cart", require("./routes/cartRoutes"));

// Connect to DB (serverless safe)
connectDB();

module.exports = app; // ✅ REQUIRED FOR VERCEL

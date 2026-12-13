// Nishant Karki
// Configures Express, security middleware, request parsing, routes, and error handling.
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const taskRoutes = require("./routes/taskRoutes");
const { notFoundHandler, errorHandler } = require("./middleware/errorHandler");

const app = express();

// Disable the Express signature header and add common HTTP security headers.
app.disable("x-powered-by");
app.use(helmet());

// Allow requests from the configured frontend origin(s).
app.use(cors({
  origin: process.env.CLIENT_ORIGIN
    ? process.env.CLIENT_ORIGIN.split(",").map((origin) => origin.trim())
    : "*"
}));

// Parse JSON and form data with small size limits to reduce abuse.
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: false, limit: "10kb" }));

// Limit repeated API requests from a client during a 15-minute window.
app.use("/api", rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 300,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { success: false, message: "Too many requests. Please try again later." }
}));

// Simple endpoint used to confirm that the server is responding.
app.get("/health", (req, res) => {
  res.status(200).json({ success: true, message: "To-Do API is running." });
});

// Register the task endpoints, then handle unknown routes and application errors.
app.use("/api/tasks", taskRoutes);
app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;

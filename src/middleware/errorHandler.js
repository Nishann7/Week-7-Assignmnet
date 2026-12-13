// Nishant Karki
// Returns a consistent 404 response for routes that do not exist.
function notFoundHandler(req, res, next) {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`
  });
}

// Handles validation, invalid IDs, database errors, and unexpected server errors.
function errorHandler(err, req, res, next) {
  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal server error.";

  if (err.name === "ValidationError") {
    statusCode = 400;
    message = Object.values(err.errors).map((item) => item.message).join(" ");
  } else if (err.name === "CastError") {
    statusCode = 400;
    message = "Invalid task identifier or field value.";
  } else if (err.code === 11000) {
    statusCode = 409;
    message = "A record with this value already exists.";
  }

  // Hide stack traces and internal database details from API clients.
  if (statusCode >= 500) {
    console.error(err);
    message = "An unexpected server error occurred. Please try again later.";
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === "development" && statusCode < 500
      ? { details: err.details }
      : {})
  });
}

module.exports = { notFoundHandler, errorHandler };

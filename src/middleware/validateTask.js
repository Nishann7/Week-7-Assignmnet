// Nishant Karki
// Checks task request fields before data is sent to MongoDB.
const allowedFields = new Set(["title", "description", "isCompleted", "dueDate"]);

function validateTaskBody({ partial = false } = {}) {
  return (req, res, next) => {
    const body = req.body;

    // Reject missing, array, or non-object JSON bodies.
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return res.status(400).json({
        success: false,
        message: "Request body must be a JSON object."
      });
    }

    // Only allow fields defined by the Task model.
    const unknownFields = Object.keys(body).filter((key) => !allowedFields.has(key));
    if (unknownFields.length) {
      return res.status(400).json({
        success: false,
        message: `Unsupported field(s): ${unknownFields.join(", ")}`
      });
    }

    // A new task must include a non-empty title.
    if (!partial && (typeof body.title !== "string" || !body.title.trim())) {
      return res.status(400).json({
        success: false,
        message: "Task title is required and must be a non-empty string."
      });
    }

    // Validate title type and maximum length for create and update requests.
    if (Object.prototype.hasOwnProperty.call(body, "title")) {
      if (typeof body.title !== "string" || !body.title.trim()) {
        return res.status(400).json({ success: false, message: "Title must be a non-empty string." });
      }
      if (body.title.trim().length > 100) {
        return res.status(400).json({ success: false, message: "Title cannot exceed 100 characters." });
      }
    }

    // Validate optional fields so clients receive clear 400 responses.
    if ("description" in body && typeof body.description !== "string") {
      return res.status(400).json({ success: false, message: "Description must be a string." });
    }
    if ("isCompleted" in body && typeof body.isCompleted !== "boolean") {
      return res.status(400).json({ success: false, message: "isCompleted must be a boolean." });
    }
    if ("dueDate" in body && body.dueDate !== null &&
        (typeof body.dueDate !== "string" || Number.isNaN(Date.parse(body.dueDate)))) {
      return res.status(400).json({ success: false, message: "dueDate must be a valid date string or null." });
    }

    // A PATCH request must contain at least one field to change.
    if (partial && Object.keys(body).length === 0) {
      return res.status(400).json({ success: false, message: "Provide at least one field to update." });
    }

    next();
  };
}

// Checks the MongoDB ObjectId format before querying the database.
function validateObjectId(req, res, next) {
  const mongoose = require("mongoose");
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ success: false, message: "Invalid task identifier." });
  }
  next();
}

module.exports = { validateTaskBody, validateObjectId };

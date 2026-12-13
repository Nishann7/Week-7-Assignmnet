// Nishant Karki
// Contains the application logic for creating, reading, updating, and deleting tasks.
const Task = require("../models/Task");
const asyncHandler = require("../middleware/asyncHandler");

// POST /api/tasks - save a new task and return 201 Created.
const createTask = asyncHandler(async (req, res) => {
  const task = await Task.create(req.body);
  res.status(201).json({ success: true, data: task });
});

// GET /api/tasks - return all tasks, optionally filtered by completion status.
const getTasks = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.completed !== undefined) {
    if (!["true", "false"].includes(req.query.completed)) {
      return res.status(400).json({
        success: false,
        message: "The completed query parameter must be true or false."
      });
    }
    filter.isCompleted = req.query.completed === "true";
  }

  const tasks = await Task.find(filter).sort({ createdAt: -1 });
  res.status(200).json({ success: true, count: tasks.length, data: tasks });
});

// GET /api/tasks/:id - find one task or return 404 when it is absent.
const getTaskById = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) {
    return res.status(404).json({ success: false, message: "Task not found." });
  }
  res.status(200).json({ success: true, data: task });
});

// PUT /api/tasks/:id - replace the task with the submitted complete object.
const replaceTask = asyncHandler(async (req, res) => {
  const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
    new: true, runValidators: true, overwrite: true
  });
  if (!task) {
    return res.status(404).json({ success: false, message: "Task not found." });
  }
  res.status(200).json({ success: true, data: task });
});

// PATCH /api/tasks/:id - update only the fields included in the request.
const updateTask = asyncHandler(async (req, res) => {
  const task = await Task.findByIdAndUpdate(req.params.id, { $set: req.body }, {
    new: true, runValidators: true
  });
  if (!task) {
    return res.status(404).json({ success: false, message: "Task not found." });
  }
  res.status(200).json({ success: true, data: task });
});

// DELETE /api/tasks/:id - remove a task and confirm the deletion.
const deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findByIdAndDelete(req.params.id);
  if (!task) {
    return res.status(404).json({ success: false, message: "Task not found." });
  }
  res.status(200).json({ success: true, message: "Task deleted successfully.", data: task });
});

module.exports = { createTask, getTasks, getTaskById, replaceTask, updateTask, deleteTask };

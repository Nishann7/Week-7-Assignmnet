// Nishant Karki
// Maps RESTful task URLs and HTTP methods to their controller functions.
const express = require("express");
const {
  createTask, getTasks, getTaskById, replaceTask, updateTask, deleteTask
} = require("../controllers/taskController");
const { validateTaskBody, validateObjectId } = require("../middleware/validateTask");

const router = express.Router();

// Collection routes: create a task or retrieve the task list.
router.route("/")
  .post(validateTaskBody(), createTask)
  .get(getTasks);

// Resource routes: validate the ID before reading, changing, or deleting one task.
router.route("/:id")
  .all(validateObjectId)
  .get(getTaskById)
  .put(validateTaskBody(), replaceTask)
  .patch(validateTaskBody({ partial: true }), updateTask)
  .delete(deleteTask);

module.exports = router;

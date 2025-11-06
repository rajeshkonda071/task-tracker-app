import express from "express";


import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from "../controllers/taskController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

/**
 * @route   GET /api/tasks
 * @desc    Get all tasks for the logged-in user
 * @access  Private
 */
router.get("/", getTasks);

/**
 * @route   POST /api/tasks
 * @desc    Create a new task for the logged-in user
 * @access  Private
 */
router.post("/", createTask);

/**
 * @route   PUT /api/tasks/:id
 * @desc    Update a task by ID
 * @access  Private
 */
router.put("/:id", updateTask);

/**
 * @route   DELETE /api/tasks/:id
 * @desc    Delete a task by ID
 * @access  Private
 */
router.delete("/:id", deleteTask);

export default router;

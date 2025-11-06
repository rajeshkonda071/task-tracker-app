import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// Get all tasks
export const getTasks = () => API.get("/tasks");

// Add new task
export const addTask = (task) => API.post("/tasks", task);

// Update task
export const updateTask = (id, updatedTask) => API.put(`/tasks/${id}`, updatedTask);

// Delete task
export const deleteTask = (id) => API.delete(`/tasks/${id}`);

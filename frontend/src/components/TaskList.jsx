import React, { useState, useEffect } from "react";
import API from "../utils/api";
import TaskItem from "./TaskItem";

const TaskList = () => {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await API.get("/tasks");
      setTasks(res.data);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    }
  };

  const addTask = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/tasks", { title, description });
      setTasks([...tasks, res.data]);
      setTitle("");
      setDescription("");
    } catch (error) {
      console.error("Error adding task:", error);
    }
  };

  return (
    <div className="task-list">
      <h2>My Tasks</h2>

      {/* ✅ FORM SECTION */}
      <form onSubmit={addTask}>
        <input
          type="text"
          placeholder="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button type="submit">Add Task</button> {/* ✅ must be type="submit" */}
      </form>

      {/* ✅ TASKS LIST */}
      <div>
        {tasks.length === 0 ? (
          <p>No tasks yet!</p>
        ) : (
          tasks.map((task) => (
            <TaskItem
              key={task._id}
              task={task}
              onDelete={(id) => setTasks(tasks.filter((t) => t._id !== id))}
              onToggle={(id) =>
                setTasks(
                  tasks.map((t) =>
                    t._id === id ? { ...t, completed: !t.completed } : t
                  )
                )
              }
            />
          ))
        )}
      </div>
    </div>
  );
};

export default TaskList;

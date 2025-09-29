import express from "express";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors());

let tasks = []; // In-memory storage

// Get all tasks
app.get("/api/tasks", (req, res) => {
  res.json(tasks);
});

// Add a task
app.post("/api/tasks", (req, res) => {
  const { title } = req.body;
  const task = { id: Date.now(), title, completed: false };
  tasks.push(task);
  res.status(201).json(task);
});

// Toggle task completed
app.put("/api/tasks/:id", (req, res) => {
  const { id } = req.params;
  tasks = tasks.map(task =>
    task.id === Number(id) ? { ...task, completed: !task.completed } : task
  );
  const updatedTask = tasks.find(task => task.id === Number(id));
  res.json(updatedTask);
});

// Delete a task
app.delete("/api/tasks/:id", (req, res) => {
  const { id } = req.params;
  tasks = tasks.filter(task => task.id !== Number(id));
  res.json({ message: "Task deleted" });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));

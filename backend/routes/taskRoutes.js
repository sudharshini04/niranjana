const router = require("express").Router();
const Task = require("../models/Task");
const { auth, isManager } = require("../middleware/auth");

// Create Task (Manager only)
router.post("/", auth, isManager, async (req, res) => {
  const { title, description, startDate, deadline, assignedTo } = req.body;

  // 🔴 IMPORTANT RULE
  if (new Date(deadline) < new Date(startDate)) {
    return res.status(400).send("Deadline cannot be before start date");
  }

  const task = new Task({
    title,
    description,
    startDate,
    deadline,
    assignedTo,
    createdBy: req.user.id
  });

  await task.save();
  res.json(task);
});

// Manager: View all tasks
router.get("/", auth, isManager, async (req, res) => {
  const tasks = await Task.find().populate("assignedTo", "name email");
  res.json(tasks);
});

// Member: View assigned tasks
router.get("/my", auth, async (req, res) => {
  const tasks = await Task.find({ assignedTo: req.user.id });
  res.json(tasks);
});

module.exports = router;
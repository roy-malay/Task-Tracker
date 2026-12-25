const router = require("express").Router();
const Task = require("../models/Task");
const auth = require("../middleware/auth");

router.use(auth); // every route below needs login

// accept only these fields, so nobody can change the task's owner
const pick = (body = {}) => {
  const data = {};
  for (const key of ["title", "description", "priority", "status", "dueDate"]) {
    if (body[key] !== undefined) data[key] = body[key];
  }
  return data;
};

router.get("/", async (req, res) => {
  const { search, status, priority } = req.query;
  const filter = { user: req.userId };

  if (typeof search === "string" && search) {
    const safe = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); // treat symbols as plain text
    filter.title = { $regex: safe, $options: "i" }; // i = ignore capital letters
  }
  if (typeof status === "string" && status) filter.status = status;
  if (typeof priority === "string" && priority) filter.priority = priority;

  res.json(await Task.find(filter).sort({ createdAt: -1 }));
});

router.post("/", async (req, res) => {
  const task = await Task.create({ ...pick(req.body), user: req.userId });
  res.status(201).json(task);
});

router.put("/:id", async (req, res) => {
  const task = await Task.findOne({ _id: req.params.id, user: req.userId });
  if (!task) return res.status(404).json({ message: "Task not found" });
  task.set(pick(req.body));
  await task.save();
  res.json(task);
});

router.delete("/:id", async (req, res) => {
  const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.userId });
  if (!task) return res.status(404).json({ message: "Task not found" });
  res.json({ message: "Task deleted" });
});

module.exports = router;
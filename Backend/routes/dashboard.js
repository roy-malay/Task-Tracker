const router = require("express").Router();
const Task = require("../models/Task");
const auth = require("../middleware/auth");

router.get("/stats", auth, async (req, res) => {
  const count = (extra = {}) => Task.countDocuments({ user: req.userId, ...extra });

  const [total, pending, inProgress, completed, low, medium, high] = await Promise.all([
    count(),
    count({ status: "Pending" }),
    count({ status: "In Progress" }),
    count({ status: "Completed" }),
    count({ priority: "Low" }),
    count({ priority: "Medium" }),
    count({ priority: "High" }),
  ]);

  res.json({ total, pending, inProgress, completed, low, medium, high });
});

module.exports = router;
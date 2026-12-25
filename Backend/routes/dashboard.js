const router = require("express").Router();
const Task = require("../models/Task");
const auth = require("../middleware/auth");

router.get("/stats", auth, async (req, res) => {
  const count = (status) =>
    Task.countDocuments({ user: req.userId, ...(status && { status }) });

  const [total, pending, inProgress, completed] = await Promise.all([
    count(), count("Pending"), count("In Progress"), count("Completed"),
  ]);

  res.json({ total, pending, inProgress, completed });
});

module.exports = router;
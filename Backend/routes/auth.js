const router = require("express").Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const auth = require("../middleware/auth");

const createToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "1d" });
const publicUser = (u) => ({ id: u._id, name: u.name, email: u.email });
const isText = (v) => typeof v === "string" && v.trim() !== "";

router.post("/register", async (req, res) => {
  const { name, email, password } = req.body || {};
  if (![name, email, password].every(isText))
    return res.status(400).json({ message: "All fields are required" });
  if (!/^\S+@\S+\.\S+$/.test(email.trim()))
    return res.status(400).json({ message: "Enter a valid email" });
  if (!/^(?=.*\d)(?=.*[^A-Za-z0-9\s]).{6,}$/.test(password))
    return res.status(400).json({ message: "Password must be at least 6 characters" });

  if (await User.findOne({ email: email.trim().toLowerCase() }))
    return res.status(409).json({ message: "Email already registered" });

  const hash = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, password: hash });
  res.status(201).json({ token: createToken(user._id), user: publicUser(user) });
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body || {};
  if (![email, password].every(isText))
    return res.status(400).json({ message: "Email and password are required" });

  const user = await User.findOne({ email: email.trim().toLowerCase() });
  if (!user || !(await bcrypt.compare(password, user.password)))
    return res.status(401).json({ message: "Invalid email or password" });

  res.json({ token: createToken(user._id), user: publicUser(user) });
});

router.get("/me", auth, async (req, res) => {
  const user = await User.findById(req.userId);
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(publicUser(user));
});

module.exports = router;
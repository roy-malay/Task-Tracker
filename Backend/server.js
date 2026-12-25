require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());

app.get("/", (req, res) => res.json({ message: "API is running" }));
app.use("/api/auth", require("./routes/auth"));

// catches unexpected errors from any route
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ message: "Something went wrong" });
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(process.env.PORT || 5000, () => console.log("Server started"));
  })
  .catch((err) => {
    console.error("DB connection failed:", err.message);
    process.exit(1);
  });
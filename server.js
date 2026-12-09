require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const subjectRoutes = require("./routes/subjects");
const taskRoutes = require("./routes/tasks");
const errorHandler = require("./middleware/errorHandler");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => res.json({ success: true, message: "Student Study Track API is running" }));
app.use("/api/subjects", subjectRoutes);
app.use("/api/tasks", taskRoutes);
app.use((req, res) => res.status(404).json({ success: false, message: "Route not found" }));
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/student_study_track";

async function start() {
  try {
    await mongoose.connect(MONGO_URI, { serverSelectionTimeoutMS: 10000 });
    console.log("MongoDB connected");
    app.listen(PORT, "0.0.0.0", () => console.log(`API running on port ${PORT}`));
  } catch (err) {
    console.error("Unable to connect to MongoDB:", err.message);
    process.exit(1);
  }
}

start();

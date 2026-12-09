const express = require("express");
const mongoose = require("mongoose");
const Task = require("../models/Task");
const Subject = require("../models/Subject");
const router = express.Router();

router.get("/", async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.status === "completed") filter.completed = true;
    if (req.query.status === "pending") filter.completed = false;
    const tasks = await Task.find(filter).populate("subject", "name color").sort({ dueDate: 1, createdAt: -1 });
    res.json({ success: true, data: tasks });
  } catch (err) { next(err); }
});

router.post("/", async (req, res, next) => {
  try {
    const { title, subject, dueDate, durationMinutes, notes } = req.body;
    if (!title || !title.trim()) return res.status(400).json({ success: false, message: "Task title is required" });
    if (!mongoose.isValidObjectId(subject) || !(await Subject.exists({ _id: subject }))) {
      return res.status(400).json({ success: false, message: "Choose a valid subject" });
    }
    const task = await Task.create({ title, subject, dueDate: dueDate || null, durationMinutes, notes });
    const populated = await task.populate("subject", "name color");
    res.status(201).json({ success: true, data: populated });
  } catch (err) { next(err); }
});

router.put("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ success: false, message: "Invalid task id" });
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true }).populate("subject", "name color");
    if (!task) return res.status(404).json({ success: false, message: "Task not found" });
    res.json({ success: true, data: task });
  } catch (err) { next(err); }
});

router.patch("/:id/toggle", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ success: false, message: "Invalid task id" });
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ success: false, message: "Task not found" });
    task.completed = !task.completed;
    await task.save();
    await task.populate("subject", "name color");
    res.json({ success: true, data: task });
  } catch (err) { next(err); }
});

router.delete("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ success: false, message: "Invalid task id" });
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ success: false, message: "Task not found" });
    res.json({ success: true, message: "Task deleted" });
  } catch (err) { next(err); }
});

module.exports = router;

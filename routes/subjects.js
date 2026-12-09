const express = require("express");
const mongoose = require("mongoose");
const Subject = require("../models/Subject");
const Task = require("../models/Task");
const router = express.Router();

router.get("/", async (req, res, next) => {
  try {
    const subjects = await Subject.find().sort({ name: 1 });
    res.json({ success: true, data: subjects });
  } catch (err) { next(err); }
});

router.post("/", async (req, res, next) => {
  try {
    const { name, color, goalHours } = req.body;
    if (!name || !name.trim()) return res.status(400).json({ success: false, message: "Subject name is required" });
    const subject = await Subject.create({ name, color, goalHours });
    res.status(201).json({ success: true, data: subject });
  } catch (err) { next(err); }
});

router.put("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ success: false, message: "Invalid subject id" });
    const subject = await Subject.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!subject) return res.status(404).json({ success: false, message: "Subject not found" });
    res.json({ success: true, data: subject });
  } catch (err) { next(err); }
});

router.delete("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ success: false, message: "Invalid subject id" });
    const subject = await Subject.findByIdAndDelete(req.params.id);
    if (!subject) return res.status(404).json({ success: false, message: "Subject not found" });
    await Task.deleteMany({ subject: subject._id });
    res.json({ success: true, message: "Subject and its tasks deleted" });
  } catch (err) { next(err); }
});

module.exports = router;

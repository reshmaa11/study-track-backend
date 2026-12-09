const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 120 },
    subject: { type: mongoose.Schema.Types.ObjectId, ref: "Subject", required: true },
    dueDate: { type: Date, default: null },
    durationMinutes: { type: Number, default: 30, min: 0, max: 1440 },
    notes: { type: String, trim: true, maxlength: 500, default: "" },
    completed: { type: Boolean, default: false }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Task", taskSchema);

const mongoose = require("mongoose");

const subjectSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    color: { type: String, default: "#6478f5" },
    goalHours: { type: Number, default: 5, min: 0, max: 1000 }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Subject", subjectSchema);

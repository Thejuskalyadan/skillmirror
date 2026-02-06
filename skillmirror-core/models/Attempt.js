// models/Attempt.js

const mongoose = require("mongoose");

const attemptSchema = new mongoose.Schema({
  taskId: {
    type: String,
    required: true,
  },
  userCode: {
    type: String,
    required: true,
  },
  verdict: {
    type: String,
    enum: ["PASS", "PARTIAL", "FAIL"],
    required: true,
  },
  level: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Attempt", attemptSchema);

const mongoose = require("mongoose");

// _id is a string like "darta-W4-2083/84", so one document = one counter
const counterSchema = new mongoose.Schema({
  _id: { type: String },
  type: { type: String, enum: ["darta", "chalani"], required: true },
  wardNo: { type: Number, required: true },
  fiscalYear: { type: String, required: true },
  seq: { type: Number, default: 0 },
});

module.exports = mongoose.model("Counter", counterSchema);
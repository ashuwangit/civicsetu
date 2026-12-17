const mongoose = require("mongoose");

const alertSchema = new mongoose.Schema(
  {
    wardNo: { type: Number, required: true },
    category: { type: String, default: "notice" },
    title: { type: String, required: true, trim: true },
    message: { type: String, required: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Alert", alertSchema);
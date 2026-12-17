const mongoose = require("mongoose");

const serviceSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true },
  nameNe: { type: String, required: true },
  nameEn: { type: String, required: true },
  requiredDocs: [
    {
      _id: false,
      key: String,
      label: String,
      required: { type: Boolean, default: true },
    },
  ],
  daoGuidance: { type: String, default: "" },
  isActive: { type: Boolean, default: true },
});

module.exports = mongoose.model("Service", serviceSchema);
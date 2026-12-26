const mongoose = require("mongoose");

const serviceSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true },
  nameNe: { type: String, required: true },
  nameEn: { type: String, required: true },
  requiredDocs: [
    {
      _id: false,
      key: String,
      labelNe: String,
      labelEn: String,
      required: { type: Boolean, default: true },
    },
  ],
  daoGuidanceNe: { type: String, default: "" },
  daoGuidanceEn: { type: String, default: "" },
  isActive: { type: Boolean, default: true },
});

module.exports = mongoose.model("Service", serviceSchema);
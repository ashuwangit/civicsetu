const mongoose = require("mongoose");

const requestSchema = new mongoose.Schema(
  {
    token: { type: String, required: true, unique: true },
    wardNo: { type: Number, required: true },
    serviceId: { type: mongoose.Schema.Types.ObjectId, ref: "Service", required: true },
    applicantName: { type: String, required: true, trim: true },
    phoneLast4: { type: String, required: true, match: /^\d{4}$/ },
    docsChecked: [{ _id: false, key: String, confirmed: Boolean }],
    nibedanText: { type: String, default: "" },
    status: {
      type: String,
      enum: ["submitted", "darta_registered", "approved", "chalani_issued"],
      default: "submitted",
    },
    dartaNo: Number,
    dartaDate: Date,
    chalaniNo: Number,
    chalaniDate: Date,
    handledBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    statusHistory: [
      {
        _id: false,
        status: String,
        at: { type: Date, default: Date.now },
        by: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
      },
    ],
  },
  { timestamps: true }
);

requestSchema.index({ wardNo: 1, status: 1 });

module.exports = mongoose.model("Request", requestSchema);
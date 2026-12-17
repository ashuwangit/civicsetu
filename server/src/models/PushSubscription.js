const mongoose = require("mongoose");

const pushSubscriptionSchema = new mongoose.Schema(
  {
    wardNo: { type: Number, required: true },
    endpoint: { type: String, required: true, unique: true },
    keys: { p256dh: String, auth: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("PushSubscription", pushSubscriptionSchema);
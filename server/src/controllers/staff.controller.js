const mongoose = require("mongoose");
const Request = require("../models/Request");
const { nextNumber } = require("../services/counter");

// all applications of the staff member's ward, newest first
exports.listRequests = async (req, res, next) => {
  try {
    const requests = await Request.find({ wardNo: req.user.wardNo })
      .select("token applicantName status dartaNo chalaniNo createdAt serviceId nibedanText")
      .populate("serviceId", "nameNe nameEn")
      .sort({ createdAt: -1 })
      .limit(100);
    res.json(requests);
  } catch (err) {
    next(err);
  }
};

// one function used for both Darta and Chalani
const register = (type, fromStatus, toStatus) => async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Wrong id" });
    }

    // 1. Change the status, only if it is still in the old status
    const request = await Request.findOneAndUpdate(
      { _id: req.params.id, wardNo: req.user.wardNo, status: fromStatus },
      {
        status: toStatus,
        [`${type}Date`]: new Date(),
        handledBy: req.user.id,
        $push: { statusHistory: { status: toStatus, by: req.user.id } },
      },
      { returnDocument: "after" }
    );
    if (!request) return res.status(409).json({ message: "Already done or not found" });

    // 2. Give it the next number
    request[`${type}No`] = await nextNumber(type, req.user.wardNo);
    await request.save();

    res.json({ status: request.status, number: request[`${type}No`] });
  } catch (err) {
    next(err);
  }
};

exports.registerDarta = register("darta", "submitted", "darta_registered");
exports.issueChalani = register("chalani", "approved", "chalani_issued");

// Admin records that the Ward Chair has signed the paper
exports.approveRequest = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Wrong id" });
    }
    const request = await Request.findOneAndUpdate(
      { _id: req.params.id, wardNo: req.user.wardNo, status: "darta_registered" },
      {
        status: "approved",
        handledBy: req.user.id,
        $push: { statusHistory: { status: "approved", by: req.user.id } },
      },
      { returnDocument: "after" }
    );
    if (!request) return res.status(409).json({ message: "Already done or not found" });
    res.json({ status: request.status });
  } catch (err) {
    next(err);
  }
};

const Service = require("../models/Service");

// GET /api/services  (all active services)
exports.getServices = async (req, res, next) => {
  try {
    const services = await Service.find({ isActive: true });
    res.json(services);
  } catch (err) {
    next(err);
  }
};

// GET /api/services/:code  (one service)
exports.getServiceByCode = async (req, res, next) => {
  try {
    const service = await Service.findOne({ code: req.params.code, isActive: true });
    if (!service) return res.status(404).json({ message: "Service not found" });
    res.json(service);
  } catch (err) {
    next(err);
  }
};
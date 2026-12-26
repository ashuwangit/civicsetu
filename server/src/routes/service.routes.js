const express = require("express");
const { getServices, getServiceByCode } = require("../controllers/service.controller");

const router = express.Router();

router.get("/", getServices);
router.get("/:code", getServiceByCode);

module.exports = router;

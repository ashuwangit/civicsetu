const express = require("express");
const rateLimit = require("express-rate-limit");
const { createRequest } = require("../controllers/request.controller");

const router = express.Router();

// stops someone sending too many requests
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 20 });

router.post("/", limiter, createRequest);

module.exports = router;
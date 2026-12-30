const express = require("express");
const { rateLimit } = require("express-rate-limit");
const { createRequest, trackRequest } = require("../controllers/request.controller");

const router = express.Router();

// stops someone sending too many requests
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 20 });
// stricter for tracking, to stop token guessing
const trackLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 10 });

router.post("/", limiter, createRequest);
router.post("/track", trackLimiter, trackRequest);

module.exports = router;
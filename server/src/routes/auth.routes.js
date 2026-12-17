const router = require("express").Router();
const { rateLimit } = require("express-rate-limit");
const { register, login, logout, me } = require("../controllers/auth.controller");
const { requireAuth, requireRole } = require("../middleware/auth");

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  message: { message: "Too many attempts, try again later" },
});

router.post("/login", loginLimiter, login);
router.post("/logout", logout);
router.get("/me", requireAuth, me);
router.post("/register", requireAuth, requireRole("admin"), register);

module.exports = router;
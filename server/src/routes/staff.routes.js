const router = require("express").Router();
const { listRequests, registerDarta, issueChalani } = require("../controllers/staff.controller");
const { requireAuth, requireRole } = require("../middleware/auth");

// every route below needs a signed-in clerk or admin
router.use(requireAuth, requireRole("clerk", "admin"));

router.get("/requests", listRequests);
router.post("/requests/:id/darta", registerDarta);
router.post("/requests/:id/chalani", issueChalani);

module.exports = router;

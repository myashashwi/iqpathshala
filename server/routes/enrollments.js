const router     = require("express").Router();
const { body }   = require("express-validator");
const Enrollment = require("../models/Enrollment");
const { protect } = require("../middleware/auth");
const validate   = require("../middleware/validate");

const PLAN_CONFIG = {
  starter:{ sessions:1,  monthly:999,  annual:699  },
  scholar:{ sessions:4,  monthly:3499, annual:2449 },
  elite:  { sessions:8,  monthly:6499, annual:4549 },
};

// POST /api/enrollments
router.post("/", protect, [
  body("plan").isIn(["starter","scholar","elite"]).withMessage("Invalid plan"),
  body("billing").optional().isIn(["monthly","annual"]),
], validate, async (req, res) => {
  try {
    const { plan, billing = "monthly", subjects } = req.body;
    const cfg = PLAN_CONFIG[plan];
    const amount = billing === "annual" ? cfg.annual : cfg.monthly;
    const endDate = new Date();
    endDate.setMonth(endDate.getMonth() + (billing === "annual" ? 12 : 1));

    const enrollment = await Enrollment.create({
      student: req.user._id,
      plan, billing, subjects,
      sessionsTotal: cfg.sessions,
      sessionsRemaining: cfg.sessions,
      amount, endDate,
    });
    res.status(201).json({ success: true, enrollment });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/enrollments/me
router.get("/me", protect, async (req, res) => {
  try {
    const enrollment = await Enrollment.findOne({ student: req.user._id, status: "active" })
      .sort({ createdAt: -1 });
    res.json({ success: true, enrollment });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;

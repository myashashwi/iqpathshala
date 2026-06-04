const router  = require("express").Router();
const { body } = require("express-validator");
const Session = require("../models/Session");
const User    = require("../models/User");
const { protect, authorize } = require("../middleware/auth");
const validate = require("../middleware/validate");

// POST /api/sessions  — student books a session
router.post("/", protect, authorize("student","parent"), [
  body("tutor").notEmpty().withMessage("Tutor ID required"),
  body("subject").notEmpty().withMessage("Subject required"),
  body("scheduledAt").isISO8601().withMessage("Valid date required"),
], validate, async (req, res) => {
  try {
    const { tutor, subject, studentClass, scheduledAt, duration, mode, notes, isDemo } = req.body;
    const tutorDoc = await User.findOne({ _id: tutor, role: "tutor", isApproved: true });
    if (!tutorDoc) return res.status(404).json({ success: false, message: "Tutor not found" });
    const session = await Session.create({
      student: req.user._id, tutor,
      subject, studentClass,
      scheduledAt: new Date(scheduledAt),
      duration: duration || 60,
      mode: mode || "online",
      notes, isDemo: !!isDemo,
      type: isDemo ? "demo" : "regular",
      amount: isDemo ? 0 : tutorDoc.hourlyRate,
    });
    await session.populate("tutor","name avatar email phone");
    res.status(201).json({ success: true, session });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/sessions/me
router.get("/me", protect, async (req, res) => {
  try {
    const filter = req.user.role === "tutor"
      ? { tutor: req.user._id }
      : { student: req.user._id };
    const sessions = await Session.find(filter)
      .populate("student","name phone email avatar")
      .populate("tutor","name phone email avatar hourlyRate")
      .sort({ scheduledAt: -1 });
    res.json({ success: true, sessions });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PUT /api/sessions/:id
router.put("/:id", protect, async (req, res) => {
  try {
    const session = await Session.findById(req.params.id);
    if (!session) return res.status(404).json({ success: false, message: "Session not found" });
    const isStudent = String(session.student) === String(req.user._id);
    const isTutor   = String(session.tutor)   === String(req.user._id);
    if (!isStudent && !isTutor && req.user.role !== "admin") {
      return res.status(403).json({ success: false, message: "Not authorised" });
    }
    const allowed = ["status","meetLink","notes","studentNotes","rating","review","isPaid"];
    allowed.forEach(k => { if (req.body[k] !== undefined) session[k] = req.body[k]; });
    await session.save();
    res.json({ success: true, session });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;

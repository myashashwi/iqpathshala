/**
 * /api/dashboard/tutor — Tutor-specific dashboard data
 * This extends the existing dashboard.js file logic
 */
const router     = require("express").Router();
const Session    = require("../models/Session");
const User       = require("../models/User");
const Enrollment = require("../models/Enrollment");
const { protect, authorize } = require("../middleware/auth");

// GET /api/tutor-dashboard/stats
router.get("/stats", protect, authorize("tutor"), async (req, res) => {
  try {
    const tid = req.user._id;
    const [allSessions, upcomingSessions, completedSessions] = await Promise.all([
      Session.find({ tutor: tid })
        .populate("student", "name avatar phone email studentClass board")
        .sort({ scheduledAt: -1 }),
      Session.find({ tutor: tid, status: "confirmed", scheduledAt: { $gte: new Date() } })
        .populate("student", "name avatar phone email")
        .sort({ scheduledAt: 1 }).limit(10),
      Session.find({ tutor: tid, status: "completed" })
        .populate("student", "name avatar")
        .sort({ scheduledAt: -1 }).limit(20),
    ]);

    // Revenue
    const totalRevenue = completedSessions
      .filter(s => s.isPaid)
      .reduce((acc, s) => acc + (s.amount || 0), 0);

    // Avg rating
    const ratedSessions = allSessions.filter(s => s.rating);
    const avgRating = ratedSessions.length
      ? (ratedSessions.reduce((a, s) => a + s.rating, 0) / ratedSessions.length).toFixed(1)
      : 0;

    // Demo sessions pending confirmation
    const pendingDemos = allSessions.filter(s => s.isDemo && s.status === "pending");

    // This month's sessions
    const monthStart = new Date();
    monthStart.setDate(1);
    monthStart.setHours(0, 0, 0, 0);
    const thisMonthSessions = allSessions.filter(s => new Date(s.scheduledAt) >= monthStart);
    const thisMonthRevenue  = thisMonthSessions
      .filter(s => s.status === "completed" && s.isPaid)
      .reduce((a, s) => a + (s.amount || 0), 0);

    // Unique students
    const uniqueStudents = [...new Set(allSessions.map(s => String(s.student?._id || s.student)))].length;

    // Reviews (sessions with rating + review text)
    const reviews = allSessions
      .filter(s => s.rating && s.review)
      .slice(0, 10)
      .map(s => ({ student: s.student, rating: s.rating, review: s.review, date: s.updatedAt }));

    res.json({
      success: true,
      stats: {
        totalSessions:    allSessions.length,
        completedCount:   completedSessions.length,
        pendingDemoCount: pendingDemos.length,
        uniqueStudents,
        totalRevenue,
        thisMonthRevenue,
        avgRating: Number(avgRating),
        totalReviews: ratedSessions.length,
      },
      upcomingSessions,
      recentCompleted: completedSessions.slice(0, 10),
      pendingDemos,
      reviews,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PUT /api/tutor-dashboard/availability
router.put("/availability", protect, authorize("tutor"), async (req, res) => {
  try {
    const { availability, teachingMode } = req.body;
    const updates = {};
    if (availability !== undefined) updates.availability = availability;
    if (teachingMode)               updates.teachingMode  = teachingMode;
    const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true }).select("-password");
    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PUT /api/tutor-dashboard/profile
router.put("/profile", protect, authorize("tutor"), async (req, res) => {
  try {
    const allowed = ["name","bio","qualification","experience","hourlyRate",
      "tutorSubjects","teachingMode","phone","avatar"];
    const updates = {};
    allowed.forEach(k => { if (req.body[k] !== undefined) updates[k] = req.body[k]; });
    const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true, runValidators: true }).select("-password");
    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/tutor-dashboard/sessions/:id/accept
router.post("/sessions/:id/accept", protect, authorize("tutor"), async (req, res) => {
  try {
    const session = await Session.findOne({ _id: req.params.id, tutor: req.user._id });
    if (!session) return res.status(404).json({ success: false, message: "Session not found" });
    session.status = "confirmed";
    if (req.body.meetLink) session.meetLink = req.body.meetLink;
    await session.save();
    await session.populate("student", "name email phone");
    res.json({ success: true, session });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/tutor-dashboard/sessions/:id/complete
router.post("/sessions/:id/complete", protect, authorize("tutor"), async (req, res) => {
  try {
    const session = await Session.findOne({ _id: req.params.id, tutor: req.user._id });
    if (!session) return res.status(404).json({ success: false, message: "Session not found" });
    session.status = "completed";
    if (req.body.notes) session.notes = req.body.notes;
    await session.save();
    res.json({ success: true, session });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;

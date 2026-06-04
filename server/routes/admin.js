/**
 * /api/admin — Admin-only endpoints
 * Requires: protect + authorize("admin")
 */
const router   = require("express").Router();
const User     = require("../models/User");
const Session  = require("../models/Session");
const Enrollment = require("../models/Enrollment");
const Contact  = require("../models/Contact");
const QuizResult = require("../models/QuizResult");
const TutorApplication = require("../models/TutorApplication");
const BookDemo = require("../models/BookDemo");
const { protect, authorize } = require("../middleware/auth");

// All admin routes require auth + admin role
router.use(protect, authorize("admin"));

/* ── DASHBOARD STATS ───────────────────────────────────────── */
router.get("/stats", async (req, res) => {
  try {
    const [
      totalUsers, totalStudents, totalTutors, totalParents,
      pendingTutors, totalSessions, completedSessions,
      totalEnrollments, activeEnrollments,
      totalContacts, pendingDemos, totalApplications,
      recentUsers, recentSessions,
    ] = await Promise.all([
      User.countDocuments({ role: { $ne: "admin" } }),
      User.countDocuments({ role: "student" }),
      User.countDocuments({ role: "tutor", isApproved: true }),
      User.countDocuments({ role: "parent" }),
      User.countDocuments({ role: "tutor", isApproved: false }),
      Session.countDocuments(),
      Session.countDocuments({ status: "completed" }),
      Enrollment.countDocuments(),
      Enrollment.countDocuments({ status: "active" }),
      Contact.countDocuments(),
      BookDemo.countDocuments({ status: "pending" }),
      TutorApplication.countDocuments({ status: "pending" }),
      User.find({ role: { $ne: "admin" } }).sort({ createdAt: -1 }).limit(5).select("name email role createdAt"),
      Session.find().sort({ createdAt: -1 }).limit(5)
        .populate("student", "name").populate("tutor", "name"),
    ]);

    // Revenue estimate (completed paid sessions)
    const revenueData = await Session.aggregate([
      { $match: { status: "completed", isPaid: true } },
      { $group: { _id: null, total: { $sum: "$amount" } } },
    ]);
    const totalRevenue = revenueData[0]?.total || 0;

    // Monthly signups (last 6 months)
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
    const monthlySignups = await User.aggregate([
      { $match: { createdAt: { $gte: sixMonthsAgo }, role: { $ne: "admin" } } },
      { $group: { _id: { $dateToString: { format: "%Y-%m", date: "$createdAt" } }, count: { $sum: 1 } } },
      { $sort: { _id: 1 } },
    ]);

    res.json({
      success: true,
      stats: {
        totalUsers, totalStudents, totalTutors, totalParents,
        pendingTutors, totalSessions, completedSessions,
        totalEnrollments, activeEnrollments, totalContacts,
        pendingDemos, totalApplications, totalRevenue,
      },
      recentUsers, recentSessions, monthlySignups,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/* ── USERS ─────────────────────────────────────────────────── */
router.get("/users", async (req, res) => {
  try {
    const { role, q, page = 1, limit = 20, isApproved } = req.query;
    const filter = {};
    if (role) filter.role = role;
    if (isApproved !== undefined) filter.isApproved = isApproved === "true";
    if (q) filter.$or = [
      { name: new RegExp(q, "i") },
      { email: new RegExp(q, "i") },
      { phone: new RegExp(q, "i") },
    ];
    const skip  = (page - 1) * limit;
    const total = await User.countDocuments(filter);
    const users = await User.find(filter)
      .select("-password")
      .sort({ createdAt: -1 })
      .skip(skip).limit(Number(limit));
    res.json({ success: true, total, page: Number(page), pages: Math.ceil(total / limit), users });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get("/users/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");
    if (!user) return res.status(404).json({ success: false, message: "User not found" });
    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.put("/users/:id", async (req, res) => {
  try {
    const allowed = ["name","email","phone","role","isActive","isApproved","isVerified",
      "studentClass","board","qualification","experience","hourlyRate",
      "tutorSubjects","teachingMode","bio","streak","points","badges"];
    const updates = {};
    allowed.forEach(k => { if (req.body[k] !== undefined) updates[k] = req.body[k]; });
    const user = await User.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true }).select("-password");
    if (!user) return res.status(404).json({ success: false, message: "User not found" });
    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.delete("/users/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });
    if (user.role === "admin") return res.status(403).json({ success: false, message: "Cannot delete admin" });
    await user.deleteOne();
    res.json({ success: true, message: "User deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/* ── TUTOR APPROVAL ─────────────────────────────────────────── */
router.get("/pending-tutors", async (req, res) => {
  try {
    const tutors = await User.find({ role: "tutor", isApproved: false })
      .select("-password").sort({ createdAt: -1 });
    res.json({ success: true, tutors });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.put("/approve-tutor/:id", async (req, res) => {
  try {
    const { approve } = req.body; // true | false
    const tutor = await User.findOneAndUpdate(
      { _id: req.params.id, role: "tutor" },
      { isApproved: !!approve },
      { new: true }
    ).select("-password");
    if (!tutor) return res.status(404).json({ success: false, message: "Tutor not found" });
    res.json({ success: true, tutor, message: approve ? "Tutor approved" : "Tutor rejected" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/* ── SESSIONS ───────────────────────────────────────────────── */
router.get("/sessions", async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const filter = status ? { status } : {};
    const skip   = (page - 1) * limit;
    const total  = await Session.countDocuments(filter);
    const sessions = await Session.find(filter)
      .populate("student", "name email phone")
      .populate("tutor",   "name email phone")
      .sort({ scheduledAt: -1 }).skip(skip).limit(Number(limit));
    res.json({ success: true, total, sessions });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/* ── ENROLLMENTS ────────────────────────────────────────────── */
router.get("/enrollments", async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const filter = status ? { status } : {};
    const skip   = (page - 1) * limit;
    const total  = await Enrollment.countDocuments(filter);
    const enrollments = await Enrollment.find(filter)
      .populate("student", "name email phone")
      .sort({ createdAt: -1 }).skip(skip).limit(Number(limit));
    res.json({ success: true, total, enrollments });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/* ── CONTACTS / DEMO REQUESTS ────────────────────────────────── */
router.get("/contacts", async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const skip  = (page - 1) * limit;
    const total = await Contact.countDocuments();
    const contacts = await Contact.find().sort({ createdAt: -1 }).skip(skip).limit(Number(limit));
    res.json({ success: true, total, contacts });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get("/demos", async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const filter = status ? { status } : {};
    const skip   = (page - 1) * limit;
    const total  = await BookDemo.countDocuments(filter);
    const demos  = await BookDemo.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit));
    res.json({ success: true, total, demos });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.put("/demos/:id", async (req, res) => {
  try {
    const demo = await BookDemo.findByIdAndUpdate(
      req.params.id, { status: req.body.status }, { new: true }
    );
    res.json({ success: true, demo });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/* ── TUTOR APPLICATIONS ─────────────────────────────────────── */
router.get("/applications", async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const skip  = (page - 1) * limit;
    const total = await TutorApplication.countDocuments();
    const apps  = await TutorApplication.find().sort({ createdAt: -1 }).skip(skip).limit(Number(limit));
    res.json({ success: true, total, applications: apps });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.put("/applications/:id", async (req, res) => {
  try {
    const app = await TutorApplication.findByIdAndUpdate(
      req.params.id, { status: req.body.status, adminNote: req.body.adminNote }, { new: true }
    );
    res.json({ success: true, application: app });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;

const router = require("express").Router();
const jwt    = require("jsonwebtoken");
const { body } = require("express-validator");
const User   = require("../models/User");
const { protect } = require("../middleware/auth");
const validate    = require("../middleware/validate");
const { authLimiter } = require("../middleware/rateLimit");

const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE || "7d" });

// POST /api/auth/register
router.post("/register", authLimiter, [
  body("name").trim().notEmpty().withMessage("Name is required"),
  body("email").isEmail().withMessage("Valid email required"),
  body("phone").trim().notEmpty().withMessage("Phone required"),
  body("password").isLength({ min: 6 }).withMessage("Password min 6 chars"),
  body("role").optional().isIn(["student","parent","tutor"]),
], validate, async (req, res) => {
  try {
    const { name, email, phone, password, role, studentClass, board } = req.body;
    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ success: false, message: "Email already registered" });
    const user = await User.create({ name, email, phone, password, role, studentClass, board });
    const token = signToken(user._id);
    res.status(201).json({ success: true, token, user: { ...user.toObject(), password: undefined } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/auth/login
router.post("/login", authLimiter, [
  body("email").isEmail().withMessage("Valid email required"),
  body("password").notEmpty().withMessage("Password required"),
], validate, async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select("+password");
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }
    if (!user.isActive) return res.status(403).json({ success: false, message: "Account suspended" });
    const token = signToken(user._id);
    res.json({ success: true, token, user: { ...user.toObject(), password: undefined } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/auth/me
router.get("/me", protect, async (req, res) => {
  res.json({ success: true, user: req.user });
});

// PUT /api/auth/profile
router.put("/profile", protect, async (req, res) => {
  try {
    const allowed = ["name","phone","studentClass","board","subjects","bio","qualification","experience","hourlyRate","tutorSubjects","teachingMode","avatar"];
    const updates = {};
    allowed.forEach(k => { if (req.body[k] !== undefined) updates[k] = req.body[k]; });
    const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true, runValidators: true });
    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PUT /api/auth/change-password
router.put("/change-password", protect, [
  body("currentPassword").notEmpty(),
  body("newPassword").isLength({ min: 6 }),
], validate, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("+password");
    if (!(await user.matchPassword(req.body.currentPassword))) {
      return res.status(400).json({ success: false, message: "Current password incorrect" });
    }
    user.password = req.body.newPassword;
    await user.save();
    res.json({ success: true, message: "Password updated" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;

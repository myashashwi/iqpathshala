const router  = require("express").Router();
const User    = require("../models/User");
const Session = require("../models/Session");
const { protect } = require("../middleware/auth");

// GET /api/tutors  — public list of approved tutors
router.get("/", async (req, res) => {
  try {
    const { subject, mode, minRate, maxRate, q, page = 1, limit = 12 } = req.query;
    const filter = { role: "tutor", isApproved: true, isActive: true };
    if (subject) filter.tutorSubjects = { $in: [new RegExp(subject,"i")] };
    if (mode)    filter.teachingMode   = mode;
    if (minRate || maxRate) {
      filter.hourlyRate = {};
      if (minRate) filter.hourlyRate.$gte = Number(minRate);
      if (maxRate) filter.hourlyRate.$lte = Number(maxRate);
    }
    if (q) filter.$or = [{ name: new RegExp(q,"i") }, { bio: new RegExp(q,"i") }];

    const skip  = (page - 1) * limit;
    const total = await User.countDocuments(filter);
    const tutors = await User.find(filter)
      .select("name avatar bio qualification experience hourlyRate tutorSubjects teachingMode rating totalReviews")
      .sort({ rating: -1, totalReviews: -1 })
      .skip(skip).limit(Number(limit));

    res.json({ success: true, total, page: Number(page), pages: Math.ceil(total/limit), tutors });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/tutors/:id
router.get("/:id", async (req, res) => {
  try {
    const tutor = await User.findOne({ _id: req.params.id, role: "tutor", isApproved: true })
      .select("-password");
    if (!tutor) return res.status(404).json({ success: false, message: "Tutor not found" });
    const reviewCount = await Session.countDocuments({ tutor: tutor._id, rating: { $exists: true } });
    res.json({ success: true, tutor, reviewCount });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;

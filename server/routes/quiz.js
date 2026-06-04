const router     = require("express").Router();
const { body }   = require("express-validator");
const QuizResult = require("../models/QuizResult");
const User       = require("../models/User");
const { protect } = require("../middleware/auth");
const validate   = require("../middleware/validate");

// POST /api/quiz/submit
router.post("/submit", protect, [
  body("quizName").notEmpty().withMessage("Quiz name required"),
  body("score").isNumeric().withMessage("Score required"),
  body("total").isNumeric().withMessage("Total required"),
], validate, async (req, res) => {
  try {
    const { quizName, subject, studentClass, score, total, timeTaken, answers } = req.body;
    const percentage = Math.round((score / total) * 100);
    const result = await QuizResult.create({
      user: req.user._id, quizName, subject, studentClass,
      score, total, percentage, timeTaken, answers,
    });
    // Award points
    const pts = percentage >= 90 ? 50 : percentage >= 70 ? 30 : 10;
    await User.findByIdAndUpdate(req.user._id, { $inc: { points: pts } });
    res.status(201).json({ success: true, result, pointsEarned: pts });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/quiz/history
router.get("/history", protect, async (req, res) => {
  try {
    const results = await QuizResult.find({ user: req.user._id }).sort({ createdAt: -1 }).limit(20);
    res.json({ success: true, results });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/quiz/leaderboard
router.get("/leaderboard", async (req, res) => {
  try {
    const leaders = await User.find({ role: "student" })
      .select("name avatar points streak studentClass")
      .sort({ points: -1 }).limit(10);
    res.json({ success: true, leaders });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;

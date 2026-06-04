const router     = require("express").Router();
const Session    = require("../models/Session");
const QuizResult = require("../models/QuizResult");
const Enrollment = require("../models/Enrollment");
const User       = require("../models/User");
const { protect, authorize } = require("../middleware/auth");

// GET /api/dashboard/student
router.get("/student", protect, authorize("student"), async (req, res) => {
  try {
    const uid = req.user._id;
    const [sessions, quizzes, enrollment, leaderboard] = await Promise.all([
      Session.find({ student: uid }).populate("tutor","name avatar").sort({ scheduledAt: -1 }),
      QuizResult.find({ user: uid }).sort({ createdAt: -1 }).limit(10),
      Enrollment.findOne({ student: uid, status: "active" }),
      User.find({ role:"student" }).select("name points streak").sort({ points:-1 }).limit(10),
    ]);

    const upcoming  = sessions.filter(s => s.status === "confirmed" && new Date(s.scheduledAt) > new Date());
    const completed = sessions.filter(s => s.status === "completed");
    const avgScore  = quizzes.length
      ? Math.round(quizzes.reduce((a,q) => a + q.percentage, 0) / quizzes.length) : 0;
    const subjectProgress = {};
    quizzes.forEach(q => {
      if (q.subject) {
        if (!subjectProgress[q.subject]) subjectProgress[q.subject] = { total:0, count:0 };
        subjectProgress[q.subject].total += q.percentage;
        subjectProgress[q.subject].count += 1;
      }
    });
    Object.keys(subjectProgress).forEach(k => {
      subjectProgress[k] = Math.round(subjectProgress[k].total / subjectProgress[k].count);
    });
    const rank = leaderboard.findIndex(u => String(u._id) === String(uid)) + 1;

    res.json({
      success: true,
      stats: {
        streak: req.user.streak,
        points: req.user.points,
        badges: req.user.badges,
        totalSessions: completed.length,
        avgScore,
        rank: rank || null,
      },
      upcoming, recentQuizzes: quizzes,
      subjectProgress, enrollment, leaderboard,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/dashboard/parent
router.get("/parent", protect, authorize("parent"), async (req, res) => {
  try {
    const children = await User.find({ _id: { $in: req.user.children } });
    const childData = await Promise.all(children.map(async (child) => {
      const [sessions, quizzes, enrollment] = await Promise.all([
        Session.find({ student: child._id }).populate("tutor","name").sort({ scheduledAt:-1 }).limit(10),
        QuizResult.find({ user: child._id }).sort({ createdAt:-1 }).limit(10),
        Enrollment.findOne({ student: child._id, status:"active" }),
      ]);
      const avgScore = quizzes.length
        ? Math.round(quizzes.reduce((a,q) => a + q.percentage,0) / quizzes.length) : 0;
      return { child, sessions, quizzes, enrollment, avgScore };
    }));
    res.json({ success: true, childData });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;

const router       = require("express").Router();
const Notification = require("../models/Notification");
const { protect }  = require("../middleware/auth");

// GET /api/notifications — paginated, newest first
router.get("/", protect, async (req, res) => {
  try {
    const { page = 1, limit = 20, unreadOnly } = req.query;
    const filter = { user: req.user._id };
    if (unreadOnly === "true") filter.isRead = false;
    const skip  = (page - 1) * limit;
    const total = await Notification.countDocuments(filter);
    const unreadCount = await Notification.countDocuments({ user: req.user._id, isRead: false });
    const notifications = await Notification.find(filter)
      .sort({ createdAt: -1 }).skip(skip).limit(Number(limit));
    res.json({ success: true, total, unreadCount, notifications });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PUT /api/notifications/mark-read — mark one or all as read
router.put("/mark-read", protect, async (req, res) => {
  try {
    const { ids } = req.body; // array of IDs, or omit for all
    const filter = { user: req.user._id };
    if (ids?.length) filter._id = { $in: ids };
    await Notification.updateMany(filter, { isRead: true });
    res.json({ success: true, message: "Marked as read" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// DELETE /api/notifications/:id
router.delete("/:id", protect, async (req, res) => {
  try {
    await Notification.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    res.json({ success: true, message: "Notification deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Helper exported for other routes to create notifications
const createNotification = async ({ userId, type, title, message, link, data }) => {
  try {
    await Notification.create({ user: userId, type, title, message, link, data });
  } catch (e) {
    console.error("Notification error:", e.message);
  }
};

module.exports = router;
module.exports.createNotification = createNotification;

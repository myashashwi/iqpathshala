const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema({
  user:    { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  type:    {
    type: String,
    enum: ["session_confirmed","session_cancelled","payment_success","new_demo",
           "tutor_approved","badge_earned","streak_milestone","system"],
    required: true,
  },
  title:   { type: String, required: true },
  message: { type: String, required: true },
  link:    { type: String },         // e.g. "/dashboard" or "/sessions/123"
  isRead:  { type: Boolean, default: false },
  data:    { type: mongoose.Schema.Types.Mixed }, // extra payload
}, { timestamps: true });

notificationSchema.index({ user: 1, createdAt: -1 });
notificationSchema.index({ user: 1, isRead: 1 });

module.exports = mongoose.model("Notification", notificationSchema);

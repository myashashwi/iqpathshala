const mongoose = require("mongoose");

const sessionSchema = new mongoose.Schema({
  student:  { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  tutor:    { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  subject:  { type: String, required: true },
  studentClass: String,
  scheduledAt:  { type: Date, required: true },
  duration:     { type: Number, default: 60 },
  status:       { type: String, enum: ["pending","confirmed","ongoing","completed","cancelled"], default: "pending" },
  type:         { type: String, enum: ["demo","regular","crash"], default: "regular" },
  mode:         { type: String, enum: ["online","offline"], default: "online" },
  meetLink:     String,
  notes:        String,
  studentNotes: String,
  rating:       { type: Number, min: 1, max: 5 },
  review:       String,
  amount:       { type: Number, default: 0 },
  isPaid:       { type: Boolean, default: false },
  isDemo:       { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model("Session", sessionSchema);

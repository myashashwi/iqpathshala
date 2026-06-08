const mongoose = require("mongoose");
const bookDemoSchema = new mongoose.Schema({
  // Student demo booking
  studentName:  { type: String },
  phone:        { type: String, required: true },
  email:        { type: String, required: true },
  studentClass: String,
  subject:      String,
  tutorId:      { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  tutorName:    String,
  scheduledAt:  Date,
  slot:         String,
  mode:         { type: String, default: "online" },
  goals:        String,
  // Institute demo booking (from institute.html)
  instituteName:  String,
  ownerName:      String,
  city:           String,
  studentCount:   String,
  subjects:       String,
  requirement:    String,
  source:         { type: String, default: "website" },
  // Status
  status: {
    type: String,
    enum: ["pending","confirmed","completed","cancelled"],
    default: "pending",
  },
  meetLink: String,
  adminNote: String,
}, { timestamps: true });

module.exports = mongoose.model("BookDemo", bookDemoSchema);

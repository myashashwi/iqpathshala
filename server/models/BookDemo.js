const mongoose = require("mongoose");
const bookDemoSchema = new mongoose.Schema({
  studentName: { type: String, required: true },
  phone:       { type: String, required: true },
  email:       { type: String, required: true },
  studentClass:String,
  subject:     String,
  tutorId:     { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  tutorName:   String,
  scheduledAt: Date,
  slot:        String,
  mode:        { type: String, default: "online" },
  goals:       String,
  status:      { type: String, enum: ["pending","confirmed","completed","cancelled"], default: "pending" },
  meetLink:    String,
}, { timestamps: true });
module.exports = mongoose.model("BookDemo", bookDemoSchema);

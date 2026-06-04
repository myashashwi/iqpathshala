const mongoose = require("mongoose");
const schema = new mongoose.Schema({
  name:         { type: String, required: true },
  email:        { type: String, required: true },
  phone:        { type: String, required: true },
  subject:      { type: String, required: true },
  teachingMode: String,
  experience:   String,
  qualification:String,
  hourlyRate:   String,
  bio:          String,
  status:       { type: String, enum: ["pending","reviewing","approved","rejected"], default: "pending" },
}, { timestamps: true });
module.exports = mongoose.model("TutorApplication", schema);

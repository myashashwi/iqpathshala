const mongoose = require("mongoose");
const schema = new mongoose.Schema({
  title:       { type: String, required: true },
  type:        { type: String, required: true }, // pdf | notes | pyq | formula-sheet | ai-generated
  subject:     { type: String, required: true },
  classLevel:  { type: String, default: "" },     // e.g. "Class 10", "JEE", "NEET", "UPSC"
  chapter:     { type: String, default: "" },
  examTag:     { type: String, default: "" },      // e.g. "JEE", "NEET", "UPSC", "Olympiad", "Board"
  level:       String,
  description: String,
  fileLink:    { type: String, required: true },
  fileType:    { type: String, default: "pdf" },    // pdf | image | doc
  fileSizeKB:  Number,
  author:      { type: String, required: true },
  email:       { type: String, required: true },
  uploadedBy:  { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  status:      { type: String, enum: ["pending","published","rejected"], default: "pending" },
  isAIGenerated: { type: Boolean, default: false },
  downloads:   { type: Number, default: 0 },
  views:       { type: Number, default: 0 },
}, { timestamps: true });

schema.index({ subject: 1, classLevel: 1, status: 1 });
schema.index({ examTag: 1, status: 1 });
schema.index({ title: "text", description: "text", chapter: "text" });

module.exports = mongoose.model("Resource", schema);

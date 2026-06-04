const mongoose = require("mongoose");
const schema = new mongoose.Schema({
  jobTitle:    { type: String, required: true },
  organisation:{ type: String, required: true },
  jobType:     { type: String, required: true },
  subject:     { type: String, required: true },
  salary:      String,
  location:    String,
  description: String,
  contactEmail:{ type: String, required: true },
  status:      { type: String, enum: ["pending","active","closed"], default: "pending" },
}, { timestamps: true });
module.exports = mongoose.model("JobPosting", schema);

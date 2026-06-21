const mongoose = require("mongoose");
const schema = new mongoose.Schema({
  title:    { type: String, required: true },
  type:     { type: String, required: true },
  subject:  { type: String, required: true },
  level:    String,
  description: String,
  fileLink: { type: String, required: true },
  author:   { type: String, required: true },
  email:    { type: String, required: true },
  status:   { type: String, enum: ["pending","published","rejected"], default: "pending" },
}, { timestamps: true });
module.exports = mongoose.model("Resource", schema);

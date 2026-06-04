const mongoose = require("mongoose");
const schema = new mongoose.Schema({
  name:     { type: String, required: true },
  email:    { type: String, required: true, unique: true },
  phone:    { type: String, required: true },
  subjects: { type: String, required: true },
  level:    String,
  city:     String,
  bio:      String,
  status:   { type: String, enum: ["pending","active","rejected"], default: "pending" },
}, { timestamps: true });
module.exports = mongoose.model("CommunityMember", schema);

const mongoose = require("mongoose");
const schema = new mongoose.Schema({
  title:       { type: String, required: true },
  type:        String,
  mode:        String,
  eventDate:   String,
  speaker:     { type: String, required: true },
  seats:       Number,
  description: String,
  email:       { type: String, required: true },
  status:      { type: String, enum: ["pending","approved","rejected"], default: "pending" },
}, { timestamps: true });
module.exports = mongoose.model("CommunityEvent", schema);

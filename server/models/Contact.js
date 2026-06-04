const mongoose = require("mongoose");
const contactSchema = new mongoose.Schema({
  name:    { type: String, required: true },
  email:   { type: String, required: true },
  phone:   { type: String, required: true },
  subject: String,
  cls:     String,
  message: String,
  status:  { type: String, enum: ["new","read","responded"], default: "new" },
}, { timestamps: true });
module.exports = mongoose.model("Contact", contactSchema);

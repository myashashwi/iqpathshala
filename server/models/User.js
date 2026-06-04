const mongoose = require("mongoose");
const bcrypt   = require("bcryptjs");

const userSchema = new mongoose.Schema({
  name:      { type: String, required: [true,"Name required"], trim: true },
  email:     { type: String, required: [true,"Email required"], unique: true, lowercase: true },
  phone:     { type: String, required: [true,"Phone required"] },
  password:  { type: String, required: [true,"Password required"], minlength: 6, select: false },
  role:      { type: String, enum: ["student","parent","tutor","admin"], default: "student" },
  avatar:    { type: String, default: "" },
  isVerified:{ type: Boolean, default: false },
  isActive:  { type: Boolean, default: true },
  // Student
  studentClass:{ type: String },
  board:       { type: String },
  subjects:    [String],
  // Parent
  children: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  // Tutor
  qualification:{ type: String },
  experience:   { type: Number },
  hourlyRate:   { type: Number, default: 500 },
  tutorSubjects:[String],
  teachingMode: { type: String, enum: ["online","offline","both"], default: "online" },
  isApproved:   { type: Boolean, default: false },
  rating:       { type: Number, default: 0 },
  totalReviews: { type: Number, default: 0 },
  bio:          { type: String },
  // Gamification
  streak:  { type: Number, default: 0 },
  points:  { type: Number, default: 0 },
  badges:  [String],
  lastActive: Date,
}, { timestamps: true });

userSchema.pre("save", async function(next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});
userSchema.methods.matchPassword = async function(entered) {
  return bcrypt.compare(entered, this.password);
};
module.exports = mongoose.model("User", userSchema);

const mongoose = require("mongoose");
const schema = new mongoose.Schema({
  user:       { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  quizName:   { type: String, required: true },
  subject:    String,
  studentClass:String,
  score:      { type: Number, required: true },
  total:      { type: Number, required: true },
  percentage: Number,
  timeTaken:  Number,
  answers:    [{ questionId: String, selected: Number, correct: Boolean }],
}, { timestamps: true });
module.exports = mongoose.model("QuizResult", schema);

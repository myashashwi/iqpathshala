const mongoose = require("mongoose");

const PLANS = {
  starter:{ sessions: 1,  price_monthly: 999,  price_annual: 699  },
  scholar:{ sessions: 4,  price_monthly: 3499, price_annual: 2449 },
  elite:  { sessions: 8,  price_monthly: 6499, price_annual: 4549 },
};

const enrollmentSchema = new mongoose.Schema({
  student:  { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  plan:     { type: String, enum: ["starter","scholar","elite"], required: true },
  billing:  { type: String, enum: ["monthly","annual"], default: "monthly" },
  subjects: [String],
  startDate:{ type: Date, default: Date.now },
  endDate:  Date,
  status:   { type: String, enum: ["active","expired","cancelled"], default: "active" },
  sessionsTotal:     Number,
  sessionsUsed:      { type: Number, default: 0 },
  sessionsRemaining: Number,
  amount:   Number,
  razorpayOrderId:   String,
  razorpayPaymentId: String,
  isPaid:   { type: Boolean, default: false },
}, { timestamps: true });

enrollmentSchema.statics.PLANS = PLANS;
module.exports = mongoose.model("Enrollment", enrollmentSchema);

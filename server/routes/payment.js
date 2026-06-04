const router     = require("express").Router();
const Razorpay   = require("razorpay");
const crypto     = require("crypto"); // used for hmac signature verification
const Enrollment = require("../models/Enrollment");
const { protect } = require("../middleware/auth");

const razorpay = new Razorpay({
  key_id:     process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// POST /api/payment/order  — create Razorpay order
router.post("/order", protect, async (req, res) => {
  try {
    const { amount, currency = "INR", enrollmentId } = req.body;
    if (!amount || amount < 1) return res.status(400).json({ success: false, message: "Invalid amount" });
    const order = await razorpay.orders.create({
      amount: amount * 100, // convert to paise
      currency,
      receipt: `iqp_${Date.now()}`,
      notes: { userId: String(req.user._id), enrollmentId },
    });
    res.json({ success: true, order, key: process.env.RAZORPAY_KEY_ID });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/payment/verify  — verify Razorpay HMAC signature
router.post("/verify", protect, async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, enrollmentId } = req.body;

    // HMAC-SHA256 signature verification
    const body = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSig = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(body)
      .digest("hex");

    if (expectedSig !== razorpay_signature) {
      return res.status(400).json({ success: false, message: "Payment verification failed — invalid signature" });
    }

    if (enrollmentId) {
      await Enrollment.findByIdAndUpdate(enrollmentId, {
        isPaid: true,
        razorpayOrderId:   razorpay_order_id,
        razorpayPaymentId: razorpay_payment_id,
        status: "active",
      });
    }

    res.json({ success: true, message: "Payment verified successfully" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;

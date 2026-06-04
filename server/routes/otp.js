/**
 * /api/auth/otp — OTP-based phone verification & password reset
 * Uses in-memory OTP store (replace with Redis for production clusters)
 */
const router = require("express").Router();
const { body } = require("express-validator");
const User   = require("../models/User");
const { sendEmail } = require("../utils/email");
const validate = require("../middleware/validate");
const { authLimiter } = require("../middleware/rateLimit");

// Simple in-memory OTP store: { phone/email: { otp, expires, attempts } }
// For multi-instance production: replace with Redis (ioredis)
const otpStore = new Map();

const generateOTP = () => Math.floor(100000 + Math.random() * 900000).toString();

/* ── SEND OTP ─────────────────────────────────────────────── */
router.post("/send-otp", authLimiter, [
  body("identifier").notEmpty().withMessage("Email or phone required"),
  body("purpose").isIn(["verify","reset","login"]).withMessage("Invalid purpose"),
], validate, async (req, res) => {
  try {
    const { identifier, purpose } = req.body;
    const isEmail = identifier.includes("@");

    // Check user exists for reset
    if (purpose === "reset") {
      const user = await User.findOne(
        isEmail ? { email: identifier } : { phone: identifier }
      );
      if (!user) return res.status(404).json({ success: false, message: "Account not found" });
    }

    const otp     = generateOTP();
    const expires = Date.now() + 10 * 60 * 1000; // 10 minutes

    otpStore.set(identifier, { otp, expires, purpose, attempts: 0 });

    if (isEmail) {
      await sendEmail({
        to: identifier,
        subject: purpose === "reset"
          ? "Reset your IQ Pathshala password 🔒"
          : "Verify your IQ Pathshala account 🎉",
        html: `
          <div style="font-family:Arial,sans-serif;max-width:480px;margin:0 auto;background:#0a1628;color:#f5f0e8;border-radius:12px;overflow:hidden;">
            <div style="background:linear-gradient(135deg,#c9a84c,#e8c96a);padding:18px 24px;">
              <span style="font-size:18px;font-weight:900;color:#0a1628;font-family:Georgia,serif;">IQ Pathshala</span>
            </div>
            <div style="padding:28px 24px;text-align:center;">
              <h2 style="color:#c9a84c;font-family:Georgia,serif;margin-bottom:8px;">
                ${purpose === "reset" ? "Password Reset" : "Verify Your Account"}
              </h2>
              <p style="color:#8a9bb5;margin-bottom:20px;">Your one-time code is:</p>
              <div style="background:#162038;border:2px solid #c9a84c;border-radius:12px;padding:20px;display:inline-block;min-width:160px;">
                <span style="font-family:Georgia,serif;font-size:36px;font-weight:900;color:#c9a84c;letter-spacing:8px;">${otp}</span>
              </div>
              <p style="color:#8a9bb5;margin-top:20px;font-size:13px;">
                This code expires in <strong style="color:#f5f0e8;">10 minutes</strong>. Do not share it with anyone.
              </p>
            </div>
            <div style="padding:14px 24px;background:#0d1f3c;font-size:12px;color:#8a9bb5;text-align:center;">
              © 2026 IQ Pathshala · hello@iqpathshala.in
            </div>
          </div>
        `,
      });
    } else {
      // SMS placeholder — integrate Twilio / MSG91 / Fast2SMS here
      console.log(`[OTP] SMS to ${identifier}: ${otp}`);
      // Example MSG91: await sendSMS(identifier, otp);
    }

    res.json({
      success: true,
      message: isEmail
        ? `OTP sent to ${identifier.replace(/(.{3}).*(@.*)/, "$1***$2")}`
        : `OTP sent to +91 ${identifier.slice(-4).padStart(10, "*")}`,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/* ── VERIFY OTP ─────────────────────────────────────────────── */
router.post("/verify-otp", authLimiter, [
  body("identifier").notEmpty(),
  body("otp").isLength({ min: 6, max: 6 }).withMessage("6-digit OTP required"),
  body("purpose").isIn(["verify","reset","login"]),
], validate, async (req, res) => {
  try {
    const { identifier, otp, purpose } = req.body;
    const record = otpStore.get(identifier);

    if (!record) return res.status(400).json({ success: false, message: "OTP expired or not requested" });
    if (Date.now() > record.expires) {
      otpStore.delete(identifier);
      return res.status(400).json({ success: false, message: "OTP has expired. Please request a new one." });
    }
    if (record.purpose !== purpose) {
      return res.status(400).json({ success: false, message: "Invalid OTP purpose" });
    }

    record.attempts += 1;
    if (record.attempts > 5) {
      otpStore.delete(identifier);
      return res.status(429).json({ success: false, message: "Too many attempts. Request a new OTP." });
    }

    if (record.otp !== otp) {
      return res.status(400).json({ success: false, message: `Invalid OTP. ${5 - record.attempts} attempts left.` });
    }

    // OTP valid — clear it
    otpStore.delete(identifier);

    // Mark user as verified if purpose is "verify"
    if (purpose === "verify") {
      const isEmail = identifier.includes("@");
      await User.findOneAndUpdate(
        isEmail ? { email: identifier } : { phone: identifier },
        { isVerified: true }
      );
    }

    // Return a short-lived reset token if purpose is "reset"
    let resetToken = null;
    if (purpose === "reset") {
      resetToken = Buffer.from(`${identifier}:${Date.now() + 15 * 60 * 1000}`).toString("base64");
      // Store for password reset step
      otpStore.set(`RESET_${resetToken}`, { identifier, expires: Date.now() + 15 * 60 * 1000 });
    }

    res.json({ success: true, message: "OTP verified successfully", resetToken });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/* ── RESET PASSWORD (after OTP verify) ──────────────────────── */
router.post("/reset-password", authLimiter, [
  body("resetToken").notEmpty().withMessage("Reset token required"),
  body("newPassword").isLength({ min: 6 }).withMessage("Password min 6 characters"),
], validate, async (req, res) => {
  try {
    const { resetToken, newPassword } = req.body;
    const record = otpStore.get(`RESET_${resetToken}`);
    if (!record || Date.now() > record.expires) {
      return res.status(400).json({ success: false, message: "Reset token expired. Please restart the process." });
    }

    const { identifier } = record;
    const isEmail = identifier.includes("@");
    const user = await User.findOne(isEmail ? { email: identifier } : { phone: identifier });
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    user.password = newPassword;
    await user.save();
    otpStore.delete(`RESET_${resetToken}`);

    res.json({ success: true, message: "Password reset successfully. Please log in." });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/* ── GOOGLE OAUTH STUB ──────────────────────────────────────── */
// To enable real Google OAuth:
// npm install passport passport-google-oauth20
// Then replace this stub with passport strategy
router.post("/google", authLimiter, [
  body("googleToken").notEmpty().withMessage("Google token required"),
], validate, async (req, res) => {
  try {
    // TODO: Verify googleToken with Google APIs
    // const { OAuth2Client } = require('google-auth-library');
    // const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
    // const ticket = await client.verifyIdToken({ idToken: req.body.googleToken, audience: process.env.GOOGLE_CLIENT_ID });
    // const payload = ticket.getPayload();
    // const { email, name, picture } = payload;

    // STUB: Return placeholder until Google Cloud Console project is set up
    return res.status(501).json({
      success: false,
      message: "Google OAuth not yet configured. Set GOOGLE_CLIENT_ID in .env and uncomment the google-auth-library code.",
      setupSteps: [
        "1. Go to https://console.cloud.google.com",
        "2. Create OAuth 2.0 credentials (Web Application type)",
        "3. Add GOOGLE_CLIENT_ID to your .env",
        "4. Run: npm install google-auth-library",
        "5. Uncomment the Google verification code in routes/otp.js",
      ],
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;

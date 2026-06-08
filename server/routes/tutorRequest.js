const express = require("express");
const router  = express.Router();

// Global pending requests store (shared with presence system)
if (!global.iqp_pending_requests) global.iqp_pending_requests = new Map();

// GET /api/tutor-request?tutorId=X
// Polled every 5s by tutor-dashboard to check for new student requests
router.get("/", (req, res) => {
  const { tutorId } = req.query;
  if (!tutorId) return res.json({ success: true, request: null });
  const pending = global.iqp_pending_requests.get(tutorId);
  if (pending) {
    global.iqp_pending_requests.delete(tutorId); // consume once
    return res.json({ success: true, request: pending });
  }
  res.json({ success: true, request: null });
});

// GET /api/tutor-request/nearby — nearby tutors list (static for now)
router.get("/nearby", (req, res) => {
  res.json({ tutors: [
    { id:1, name:"Ms. Priya Sharma", distance:"2.3 km", rate:900,  rating:4.9, subject:"Mathematics", available:true },
    { id:2, name:"Mr. Rahul Gupta",  distance:"3.1 km", rate:700,  rating:4.8, subject:"Science",     available:true },
    { id:3, name:"Ms. Anjali Singh", distance:"4.2 km", rate:1100, rating:5.0, subject:"English",     available:true },
    { id:4, name:"Ms. Sunita Reddy", distance:"5.8 km", rate:850,  rating:4.7, subject:"Maths",       available:true },
  ]});
});

// POST /api/tutor-request — student requests a tutor
router.post("/", async (req, res) => {
  try {
    const { address, board, cls, subject, name, phone, budget, urgency } = req.body;
    if (!address || !board || !cls || !subject || !name || !phone)
      return res.status(400).json({ success: false, message: "Please fill all required fields" });

    const { sendTutorRequestNotif } = require("../utils/email");
    await sendTutorRequestNotif({
      tutorEmail: process.env.ADMIN_EMAIL || "admin@iqpathshala.in",
      tutorName:  "IQ Pathshala Team",
      studentName: name,
      subject:    `${subject} · ${cls} · ${board}`,
      address,
      distance:   "~2–5 km",
    });

    const bookingRef = "IQ-HT-2026-" + Math.random().toString(36).substr(2,5).toUpperCase();
    res.status(201).json({
      success: true,
      bookingRef,
      message: "Tutors near you are being notified! Expect a call within 24 hours.",
    });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
});

module.exports = router;

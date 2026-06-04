const express = require("express");
const router  = express.Router();
const { sendTutorRequestNotif } = require("../utils/email");

// POST /api/tutor-request
router.post("/", async (req, res) => {
  try {
    const { address, board, cls, subject, name, phone, budget, urgency } = req.body;
    if (!address || !board || !cls || !subject || !name || !phone)
      return res.status(400).json({ message: "Please fill all required fields" });
    await sendTutorRequestNotif({
      tutorEmail: process.env.ADMIN_EMAIL || "admin@iqpathshala.com",
      tutorName: "IQ Pathshala Team", studentName: name,
      subject: `${subject} · ${cls} · ${board}`, address, distance: "~2–5 km"
    });
    const bookingRef = "IQ-HT-2026-" + Math.random().toString(36).substr(2,5).toUpperCase();
    res.status(201).json({ success: true, bookingRef, message: "Tutors near you are being notified!" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// GET /api/tutor-request/nearby
router.get("/nearby", (req, res) => {
  res.json({ tutors: [
    { id:1, name:"Ms. Priya Sharma", distance:"2.3 km", rate:900, rating:4.9, subject:"Mathematics", available:true },
    { id:2, name:"Mr. Rahul Gupta",  distance:"3.1 km", rate:700, rating:4.8, subject:"Science",     available:true },
    { id:3, name:"Ms. Anjali Singh", distance:"4.2 km", rate:1100,rating:5.0, subject:"IB/IGCSE",    available:true },
    { id:4, name:"Ms. Sunita Reddy", distance:"5.8 km", rate:850, rating:4.7, subject:"English",     available:true },
  ]});
});

module.exports = router;

// GET /api/tutor-request?tutorId=X
// Called by tutor-dashboard polling every 5s to check for new student requests
// Uses the presence store via a simple in-memory pending requests queue
const pendingRequests = new Map(); // tutorId → request data

// Allow presence/request route in server/index.js to push into this queue
if (!global.iqp_pending_requests) global.iqp_pending_requests = new Map();

router.get("/", (req, res) => {
  const { tutorId } = req.query;
  if (!tutorId) return res.json({ success: true, request: null });
  const pending = global.iqp_pending_requests?.get(tutorId);
  if (pending) {
    global.iqp_pending_requests.delete(tutorId); // consume once
    return res.json({ success: true, request: pending });
  }
  res.json({ success: true, request: null });
});

const router  = require("express").Router();
const { body } = require("express-validator");
const Contact = require("../models/Contact");
const BookDemo = require("../models/BookDemo");
const TutorApplication = require("../models/TutorApplication");
const validate = require("../middleware/validate");
const { apiLimiter } = require("../middleware/rateLimit");

const baseValidation = [
  body("name").trim().notEmpty().withMessage("Name required"),
  body("email").isEmail().withMessage("Valid email required"),
  body("phone").trim().notEmpty().withMessage("Phone required"),
];

// POST /api/contact
router.post("/", apiLimiter, baseValidation, validate, async (req, res) => {
  try {
    const { name, email, phone, subject, cls, message } = req.body;
    await Contact.create({ name, email, phone, subject, cls, message });
    res.status(201).json({ success: true, message: "Thank you! We'll be in touch within 24 hours." });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/contact/book-demo
// Handles both student demo bookings and institute demo bookings
router.post("/book-demo", apiLimiter, [
  body("phone").trim().notEmpty().withMessage("Phone required"),
  body("email").isEmail().withMessage("Valid email required"),
], validate, async (req, res) => {
  try {
    // Normalise field names — institute page sends ownerName, student page sends studentName
    const data = { ...req.body };
    if (!data.studentName && data.ownerName) data.studentName = data.ownerName;
    if (!data.studentName) data.studentName = data.name || "Not provided";
    const demo = await BookDemo.create(data);
    const isInstitute = !!req.body.instituteName;
    res.status(201).json({
      success: true,
      message: isInstitute
        ? "Demo booked! Our team will WhatsApp you within 2 hours."
        : "Demo booked! You will receive a WhatsApp confirmation shortly.",
      demo,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/contact/tutor-apply
router.post("/tutor-apply", apiLimiter, [
  body("name").trim().notEmpty().withMessage("Name required"),
  body("email").isEmail().withMessage("Valid email required"),
  body("phone").trim().notEmpty().withMessage("Phone required"),
  body("subject").trim().notEmpty().withMessage("Subject required"),
], validate, async (req, res) => {
  try {
    await TutorApplication.create(req.body);
    res.status(201).json({ success: true, message: "Application received! We will review and contact you within 48 hours." });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;

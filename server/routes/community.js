const router  = require("express").Router();
const { body } = require("express-validator");
const validate = require("../middleware/validate");
const { apiLimiter } = require("../middleware/rateLimit");

const CommunityMember = require("../models/CommunityMember");
const ForumPost       = require("../models/ForumPost");
const Resource        = require("../models/Resource");
const JobPosting      = require("../models/JobPosting");
const CommunityEvent  = require("../models/CommunityEvent");
const BlogSubmission  = require("../models/BlogSubmission");

// ── POST /api/community/join ─────────────────────────────────────────
router.post("/join", apiLimiter, [
  body("name").trim().notEmpty().withMessage("Name required"),
  body("email").isEmail().withMessage("Valid email required"),
  body("phone").trim().notEmpty().withMessage("Phone required"),
  body("subjects").trim().notEmpty().withMessage("Subject(s) required"),
], validate, async (req, res) => {
  try {
    const { name, email, phone, subjects, level, city, bio } = req.body;
    const existing = await CommunityMember.findOne({ email });
    if (existing) return res.status(409).json({ success: false, message: "This email is already registered in the community." });
    await CommunityMember.create({ name, email, phone, subjects, level, city, bio });
    res.status(201).json({ success: true, message: "Welcome! Your profile is under review. We'll WhatsApp you within 24 hours." });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── POST /api/community/forum ────────────────────────────────────────
router.post("/forum", apiLimiter, [
  body("title").trim().notEmpty().withMessage("Title required"),
  body("category").trim().notEmpty().withMessage("Category required"),
  body("content").trim().notEmpty().withMessage("Content required"),
  body("author").trim().notEmpty().withMessage("Name required"),
  body("email").isEmail().withMessage("Valid email required"),
], validate, async (req, res) => {
  try {
    const { title, category, content, author, email } = req.body;
    await ForumPost.create({ title, category, content, author, email });
    res.status(201).json({ success: true, message: "Post submitted! It will appear after a quick review." });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── POST /api/community/resource ─────────────────────────────────────
router.post("/resource", apiLimiter, [
  body("title").trim().notEmpty().withMessage("Title required"),
  body("type").trim().notEmpty().withMessage("Type required"),
  body("subject").trim().notEmpty().withMessage("Subject required"),
  body("fileLink").trim().notEmpty().withMessage("File or link required"),
  body("author").trim().notEmpty().withMessage("Name required"),
  body("email").isEmail().withMessage("Valid email required"),
], validate, async (req, res) => {
  try {
    const { title, type, subject, level, description, fileLink, author, email } = req.body;
    await Resource.create({ title, type, subject, level, description, fileLink, author, email });
    res.status(201).json({ success: true, message: "Resource uploaded! It will be published after review." });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── POST /api/community/job ───────────────────────────────────────────
router.post("/job", apiLimiter, [
  body("jobTitle").trim().notEmpty().withMessage("Job title required"),
  body("organisation").trim().notEmpty().withMessage("Organisation required"),
  body("jobType").trim().notEmpty().withMessage("Job type required"),
  body("subject").trim().notEmpty().withMessage("Subject required"),
  body("contactEmail").isEmail().withMessage("Valid contact email required"),
], validate, async (req, res) => {
  try {
    const { jobTitle, organisation, jobType, subject, salary, location, description, contactEmail } = req.body;
    await JobPosting.create({ jobTitle, organisation, jobType, subject, salary, location, description, contactEmail });
    res.status(201).json({ success: true, message: "Job posted! It will go live after a quick review." });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── POST /api/community/event ────────────────────────────────────────
router.post("/event", apiLimiter, [
  body("title").trim().notEmpty().withMessage("Event title required"),
  body("speaker").trim().notEmpty().withMessage("Speaker name required"),
  body("email").isEmail().withMessage("Valid email required"),
], validate, async (req, res) => {
  try {
    const { title, type, mode, eventDate, speaker, seats, description, email } = req.body;
    await CommunityEvent.create({ title, type, mode, eventDate, speaker, seats, description, email });
    res.status(201).json({ success: true, message: "Event submitted! Our team will review and publish within 48 hours." });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── POST /api/community/blog ─────────────────────────────────────────
router.post("/blog", apiLimiter, [
  body("title").trim().notEmpty().withMessage("Title required"),
  body("content").trim().isLength({ min: 100 }).withMessage("Article must be at least 100 characters"),
  body("author").trim().notEmpty().withMessage("Author name required"),
  body("email").isEmail().withMessage("Valid email required"),
], validate, async (req, res) => {
  try {
    const { title, category, summary, content, author, email } = req.body;
    await BlogSubmission.create({ title, category, summary, content, author, email });
    res.status(201).json({ success: true, message: "Article submitted for review! We'll publish it within 3–5 days." });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;

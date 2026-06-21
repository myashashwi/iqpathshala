/**
 * /api/resources — Study Material Resource Library
 *
 * Public:
 *   GET  /api/resources              — browse/search/filter published resources
 *   GET  /api/resources/:id          — get single resource (+increment views)
 *   GET  /api/resources/:id/download — track download, redirect to file
 *   POST /api/resources/generate     — AI-generate original study content on demand
 *
 * Authenticated (tutor/student/admin):
 *   POST /api/resources/upload       — upload a file (PDF/image/doc) as a resource
 *
 * Admin only:
 *   GET   /api/resources/admin/pending   — list pending resources for review
 *   PATCH /api/resources/admin/:id       — approve/reject a resource
 *   DELETE /api/resources/admin/:id      — delete a resource
 */
const express  = require("express");
const router   = express.Router();
const multer   = require("multer");
const Resource = require("../models/Resource");
const cloudinary = require("../config/cloudinary");
const { protect, authorize } = require("../middleware/auth");
const { apiLimiter } = require("../middleware/rateLimit");

const MODEL = "claude-sonnet-4-6";

// ── Multer: in-memory storage, 15MB limit, PDF/image/doc only ───────
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 15 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = [
      "application/pdf",
      "image/png", "image/jpeg", "image/jpg", "image/webp",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];
    if (allowed.includes(file.mimetype)) cb(null, true);
    else cb(new Error("Only PDF, Word documents, and images are allowed"));
  },
});

// ── GET /api/resources — browse / search / filter ────────────────────
router.get("/", async (req, res) => {
  try {
    const {
      subject, classLevel, examTag, type, q,
      page = 1, limit = 24, sort = "-createdAt",
    } = req.query;

    const filter = { status: "published" };
    if (subject)    filter.subject    = subject;
    if (classLevel) filter.classLevel = classLevel;
    if (examTag)    filter.examTag    = examTag;
    if (type)       filter.type       = type;
    if (q)          filter.$text      = { $search: q };

    const skip = (Math.max(1, parseInt(page)) - 1) * parseInt(limit);

    const [resources, total] = await Promise.all([
      Resource.find(filter).sort(sort).skip(skip).limit(parseInt(limit))
        .select("-email -uploadedBy"),
      Resource.countDocuments(filter),
    ]);

    res.json({
      success: true,
      resources,
      pagination: { page: parseInt(page), limit: parseInt(limit), total, pages: Math.ceil(total / limit) },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── GET /api/resources/facets — distinct filter values for UI dropdowns ──
router.get("/facets", async (req, res) => {
  try {
    const [subjects, classLevels, examTags, types] = await Promise.all([
      Resource.distinct("subject", { status: "published" }),
      Resource.distinct("classLevel", { status: "published" }),
      Resource.distinct("examTag", { status: "published" }),
      Resource.distinct("type", { status: "published" }),
    ]);
    res.json({ success: true, subjects, classLevels, examTags, types });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── GET /api/resources/:id — single resource + view count ───────────
router.get("/:id", async (req, res) => {
  try {
    const resource = await Resource.findOneAndUpdate(
      { _id: req.params.id, status: "published" },
      { $inc: { views: 1 } },
      { new: true }
    ).select("-email -uploadedBy");
    if (!resource) return res.status(404).json({ success: false, message: "Resource not found" });
    res.json({ success: true, resource });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── GET /api/resources/:id/download — track + redirect ──────────────
router.get("/:id/download", async (req, res) => {
  try {
    const resource = await Resource.findOneAndUpdate(
      { _id: req.params.id, status: "published" },
      { $inc: { downloads: 1 } },
      { new: true }
    );
    if (!resource) return res.status(404).json({ success: false, message: "Resource not found" });
    res.redirect(resource.fileLink);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── POST /api/resources/upload — authenticated file upload ──────────
router.post("/upload", protect, upload.single("file"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ success: false, message: "No file provided" });

    const { title, subject, classLevel, chapter, examTag, type, description } = req.body;
    if (!title || !subject) {
      return res.status(400).json({ success: false, message: "Title and subject are required" });
    }

    // Upload buffer to Cloudinary
    const b64 = req.file.buffer.toString("base64");
    const dataUri = `data:${req.file.mimetype};base64,${b64}`;
    const uploadResult = await cloudinary.uploader.upload(dataUri, {
      folder: "iqpathshala/resources",
      resource_type: "auto",
      public_id: `${Date.now()}-${title.replace(/[^a-zA-Z0-9]/g, "-").slice(0, 60)}`,
    });

    const resource = await Resource.create({
      title,
      type: type || "pdf",
      subject,
      classLevel: classLevel || "",
      chapter: chapter || "",
      examTag: examTag || "",
      description: description || "",
      fileLink: uploadResult.secure_url,
      fileType: req.file.mimetype.includes("pdf") ? "pdf" : req.file.mimetype.includes("image") ? "image" : "doc",
      fileSizeKB: Math.round(req.file.size / 1024),
      author: req.user.name,
      email: req.user.email,
      uploadedBy: req.user._id,
      // Tutors and admins get auto-published; students go to moderation queue
      status: ["tutor", "admin"].includes(req.user.role) ? "published" : "pending",
    });

    res.status(201).json({ success: true, resource, message: resource.status === "published" ? "Uploaded and published!" : "Uploaded — pending review by our team." });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── POST /api/resources/generate — AI-generate original content ─────
// Public, rate-limited. Generates fresh notes/questions/explanations
// on demand instead of scraping/rehosting third-party material.
router.post("/generate", apiLimiter, async (req, res) => {
  const key = process.env.ANTHROPIC_API_KEY || "";
  if (!key) return res.status(503).json({ success: false, message: "AI service temporarily unavailable" });

  const { subject, classLevel, chapter, contentType } = req.body;
  if (!subject || !chapter) {
    return res.status(400).json({ success: false, message: "Subject and chapter are required" });
  }

  const typePrompts = {
    notes:       `Write concise, exam-focused study notes on "${chapter}" for ${classLevel || "school"} ${subject}. Use clear headings and bullet points. Keep it well-organised and original.`,
    questions:   `Generate 8 original practice questions (with answers) on "${chapter}" for ${classLevel || "school"} ${subject}, ranging from easy to hard. Number them clearly.`,
    explanation: `Explain the topic "${chapter}" from ${classLevel || "school"} ${subject} in simple, student-friendly language with a worked example.`,
    summary:     `Write a one-page revision summary of "${chapter}" for ${classLevel || "school"} ${subject}, highlighting the most exam-important points.`,
  };
  const prompt = typePrompts[contentType] || typePrompts.notes;

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01" },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: 1400,
        system: "You are an expert Indian school/exam tutor at IQ Pathshala. Write clear, original, well-structured study content. Never copy from textbooks verbatim — explain in your own words.",
        messages: [{ role: "user", content: prompt }],
      }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data?.error?.message || `API error ${response.status}`);
    const text = data.content?.[0]?.text || "";

    // Save as an AI-generated resource so it's reusable/cached and shows in the library
    const resource = await Resource.create({
      title: `${chapter} — ${contentType === "questions" ? "Practice Questions" : contentType === "summary" ? "Revision Summary" : "Notes"}`,
      type: "ai-generated",
      subject,
      classLevel: classLevel || "",
      chapter,
      description: text.slice(0, 200),
      fileLink: "#ai-generated",
      author: "IQ Pathshala AI",
      email: "ai@iqpathshala.com",
      status: "published",
      isAIGenerated: true,
    });

    res.json({ success: true, text, resourceId: resource._id });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── ADMIN: moderation queue ───────────────────────────────────────────
router.get("/admin/pending", protect, authorize("admin"), async (req, res) => {
  try {
    const pending = await Resource.find({ status: "pending" }).sort("-createdAt");
    res.json({ success: true, resources: pending });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.patch("/admin/:id", protect, authorize("admin"), async (req, res) => {
  try {
    const { status } = req.body; // "published" | "rejected"
    if (!["published", "rejected"].includes(status)) {
      return res.status(400).json({ success: false, message: "Invalid status" });
    }
    const resource = await Resource.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!resource) return res.status(404).json({ success: false, message: "Resource not found" });
    res.json({ success: true, resource });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.delete("/admin/:id", protect, authorize("admin"), async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id);
    if (!resource) return res.status(404).json({ success: false, message: "Resource not found" });

    // Delete from Cloudinary if it's an uploaded file (not AI-generated or external link)
    if (resource.fileLink.includes("cloudinary.com")) {
      const publicIdMatch = resource.fileLink.match(/resources\/([^./]+)/);
      if (publicIdMatch) {
        await cloudinary.uploader.destroy(`iqpathshala/resources/${publicIdMatch[1]}`, { resource_type: "auto" }).catch(() => {});
      }
    }
    await resource.deleteOne();
    res.json({ success: true, message: "Resource deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;

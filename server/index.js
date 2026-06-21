require("dotenv").config();
const express   = require("express");
const cors      = require("cors");
const helmet    = require("helmet");
const morgan    = require("morgan");
const connectDB = require("./config/db");
const { apiLimiter } = require("./middleware/rateLimit");

connectDB();

const app = express();

// ── Security ──────────────────────────────────────────────────────────
app.use(helmet({ contentSecurityPolicy: false }));

// ── CORS ──────────────────────────────────────────────────────────────
// On Vercel, the frontend and API share the same origin so '*' is safe.
// For extra security you can list explicit origins.
const allowedOrigins = [
  process.env.CLIENT_URL || "http://localhost:3000",
  "https://iqpathshala.in",
  "https://www.iqpathshala.in",
  "http://localhost:5000",
];
app.use(cors({
  origin: (origin, cb) => {
    if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
    cb(new Error("Not allowed by CORS"));
  },
  credentials: true,
}));

// ── Body parsers ──────────────────────────────────────────────────────
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// ── Logging (dev only) ───────────────────────────────────────────────
if (process.env.NODE_ENV !== "production") app.use(morgan("dev"));

// ── Rate limit ────────────────────────────────────────────────────────
app.use("/api", apiLimiter);

// ── API Routes ────────────────────────────────────────────────────────
app.use("/api/auth",           require("./routes/auth"));
app.use("/api/auth",           require("./routes/otp"));
app.use("/api/tutors",         require("./routes/tutors"));
app.use("/api/sessions",       require("./routes/sessions"));
app.use("/api/enrollments",    require("./routes/enrollments"));
app.use("/api/contact",        require("./routes/contact"));
app.use("/api/quiz",           require("./routes/quiz"));
app.use("/api/payment",        require("./routes/payment"));
app.use("/api/dashboard",      require("./routes/dashboard"));
app.use("/api/tutor-dashboard",require("./routes/tutorDashboard"));
app.use("/api/tutor-request",  require("./routes/tutorRequest"));
app.use("/api/notifications",  require("./routes/notifications"));
app.use("/api/ai",             require("./routes/ai"));
app.use("/api/community",      require("./routes/community"));
app.use("/api/admin",          require("./routes/admin"));
app.use("/api/whatsapp",       require("./routes/whatsapp"));
app.use("/api/resources",      require("./routes/resources"));

// ── Real-time tutor presence — REST polling (Vercel-compatible) ───────
// Replaces Socket.IO which cannot run on Vercel serverless functions.
// Tutors POST /api/presence/ping every 20 s; entries expire after 45 s.
// Students GET /api/presence to see online count & request a tutor.
const presenceStore = new Map(); // tutorId → { name, subjects, city, lastSeen }

app.post("/api/presence/ping", (req, res) => {
  const { tutorId, name, subjects, city } = req.body;
  if (!tutorId) return res.status(400).json({ success: false });
  presenceStore.set(tutorId, { name, subjects, city, lastSeen: Date.now() });
  res.json({ success: true, online: presenceStore.size });
});

app.delete("/api/presence/ping", (req, res) => {
  const { tutorId } = req.body;
  if (tutorId) presenceStore.delete(tutorId);
  res.json({ success: true });
});

app.get("/api/presence", (req, res) => {
  // Expire stale entries (no ping in 45 s)
  const cutoff = Date.now() - 45_000;
  for (const [id, t] of presenceStore) {
    if (t.lastSeen < cutoff) presenceStore.delete(id);
  }
  const tutors = [...presenceStore.entries()].map(([id, t]) => ({ id, ...t }));
  res.json({ success: true, count: tutors.length, tutors });
});

app.post("/api/presence/request", async (req, res) => {
  // Student submits a tutor request; saved to DB and returned
  const { studentName, phone, subject, city, message } = req.body;
  try {
    const TutorRequest = require("./models/Session");
    // Reuse existing Contact model to store the request
    const Contact = require("./models/Contact");
    await Contact.create({
      name: studentName, phone,
      subject, cls: city,
      message: message || `Tutor request for ${subject}`,
      email: req.body.email || "noreply@iqpathshala.in",
    });
    // Find best matching online tutor
    const cutoff = Date.now() - 45_000;
    for (const [id, t] of presenceStore) {
      if (t.lastSeen < cutoff) presenceStore.delete(id);
    }
    const tutors = [...presenceStore.values()];
    const matched = tutors.find(t =>
      (!subject || t.subjects?.toLowerCase().includes(subject.toLowerCase())) &&
      (!city    || t.city?.toLowerCase() === city?.toLowerCase())
    ) || tutors[0];

    if (matched) {
      res.json({ success: true, matched: true, tutor: matched.name,
        message: `${matched.name} is online and has been notified. Expect a WhatsApp call in a few minutes.` });
    } else {
      res.json({ success: true, matched: false,
        message: "No tutors online right now. We've saved your request and will WhatsApp you within 30 minutes." });
    }
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── Health check ──────────────────────────────────────────────────────
app.get("/api/health", (req, res) =>
  res.json({
    success: true,
    message: "IQ Pathshala API running",
    env:  process.env.NODE_ENV,
    time: new Date().toISOString(),
  })
);

// ── 404 for unmatched /api/* ──────────────────────────────────────────
app.use("/api/*", (req, res) =>
  res.status(404).json({ success: false, message: "API route not found" })
);

// ── Global error handler ──────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error("❌", err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: process.env.NODE_ENV === "production" ? "Internal server error" : err.message,
  });
});

// ── Start server (local dev only — Vercel uses module.exports) ────────
if (process.env.NODE_ENV !== "production") {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`\n✅  IQ Pathshala Server`);
    console.log(`   → http://localhost:${PORT}`);
    console.log(`   → Mode: ${process.env.NODE_ENV || "development"}`);
    console.log(`   → Presence: REST polling (Vercel-safe)`);
    console.log(`   → Health: http://localhost:${PORT}/api/health\n`);
  });
}

// Vercel needs the express app exported as default
module.exports = app;

/**
 * IQ Pathshala v3 — AI Agent Routes
 * POST /api/ai/chat    — streaming SSE chat (Anthropic Claude)
 * POST /api/ai/quiz    — generate MCQ quiz JSON
 * POST /api/ai/tool    — teacher tool streaming SSE
 * GET  /api/ai/health  — key status
 */
const express = require("express");
const router  = express.Router();
const https   = require("https");
const { protect }   = require("../middleware/auth");
const optionalAuth = require("../middleware/optionalAuth");

const MODEL = "claude-sonnet-4-20250514";

// ── helpers ────────────────────────────────────────────────────────
function getKey(req) {
  return req.headers["x-ai-key"] || process.env.ANTHROPIC_API_KEY || "";
}

function buildSystem({ mode, cls, subject, stepMode, hindiMode, custom }) {
  if (custom) return custom;
  const isCompetitive = cls === "jee" || cls === "neet";
  const subj = (!subject || subject === "All") ? "all subjects" : subject;

  let sys = `You are IQ Pathshala AI Tutor — an expert, patient, and encouraging educational assistant for Indian students${isCompetitive ? ` preparing for ${cls.toUpperCase()}` : ` in Class ${cls}`} (${subj}).

Rules:
• Follow NCERT/CBSE curriculum strictly
• Use LaTeX for ALL mathematical expressions: inline $...$ and display $$...$$
• Use relatable Indian examples (cricket, festivals, street food, Bollywood)
• Mark important points ⭐ and exam tips 💡
• Be encouraging — celebrate correct thinking
• For photo/image questions: state what you read, then solve completely
• End every response: "Do you understand? Want me to explain any step differently? 😊"`;

  if (mode === "teacher") sys += "\n\nTeacher mode: provide professional classroom-ready content with answer keys and marking schemes.";
  if (stepMode)  sys += "\n\nALWAYS use numbered steps. End with ✅ **Final Answer: [answer]**";
  if (hindiMode) sys += "\n\nAll explanations MUST be in Hindi (Devanagari). Technical terms may stay in English.";
  if (isCompetitive) sys += "\n\nInclude: previous year question patterns, difficulty level, time estimate, and shortcuts.";
  return sys;
}

// ── SSE helper ─────────────────────────────────────────────────────
function anthropicStream(apiKey, body, res, onChunk) {
  const buf = JSON.stringify(body);
  const opts = {
    hostname: "api.anthropic.com",
    path: "/v1/messages",
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
      "Content-Length": Buffer.byteLength(buf),
    },
  };

  const req = https.request(opts, (apiRes) => {
    if (apiRes.statusCode !== 200) {
      let err = "";
      apiRes.on("data", d => { err += d; });
      apiRes.on("end", () => {
        try {
          const msg = JSON.parse(err)?.error?.message || `API error ${apiRes.statusCode}`;
          res.write(`event: error\ndata: ${JSON.stringify({ message: msg })}\n\n`);
        } catch {
          res.write(`event: error\ndata: ${JSON.stringify({ message: `API error ${apiRes.statusCode}` })}\n\n`);
        }
        res.end();
      });
      return;
    }

    let buffer = "";
    apiRes.on("data", chunk => {
      buffer += chunk.toString();
      const lines = buffer.split("\n");
      buffer = lines.pop();
      for (const line of lines) {
        if (!line.startsWith("data: ")) continue;
        const data = line.slice(6).trim();
        if (data === "[DONE]") continue;
        try {
          const ev = JSON.parse(data);
          if (ev.type === "content_block_delta" && ev.delta?.type === "text_delta") {
            onChunk(ev.delta.text);
          } else if (ev.type === "message_stop") {
            res.write("event: done\ndata: {}\n\n");
          }
        } catch {}
      }
    });
    apiRes.on("end", () => { res.write("event: done\ndata: {}\n\n"); res.end(); });
  });

  req.on("error", (err) => {
    res.write(`event: error\ndata: ${JSON.stringify({ message: err.message })}\n\n`);
    res.end();
  });

  req.write(buf);
  req.end();
  return req;
}

function sseHeaders(res) {
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");
  res.setHeader("X-Accel-Buffering", "no");
  res.flushHeaders();
}

// ── GET /api/ai/health ─────────────────────────────────────────────
router.get("/health", (req, res) => {
  res.json({ success: true, hasServerKey: !!process.env.ANTHROPIC_API_KEY, model: MODEL });
});

// ── POST /api/ai/chat ──────────────────────────────────────────────
router.post("/chat", protect, (req, res) => {
  const key = getKey(req);
  if (!key) return res.status(400).json({ success: false, message: "No Anthropic API key. Add ANTHROPIC_API_KEY to server .env or pass x-ai-key header." });

  const { messages, mode, cls, subject, stepMode, hindiMode, sysPrompt, temperature, maxTokens } = req.body;
  if (!messages?.length) return res.status(400).json({ success: false, message: "messages required" });

  sseHeaders(res);
  req.on("close", () => { apiReq?.destroy(); });

  const system = buildSystem({ mode, cls, subject, stepMode, hindiMode, custom: sysPrompt });
  const body = {
    model: MODEL,
    max_tokens: maxTokens || 4096,
    temperature: temperature ?? 0.7,
    system,
    messages,
    stream: true,
  };

  const apiReq = anthropicStream(key, body, res, (text) => {
    res.write(`data: ${JSON.stringify({ text })}\n\n`);
  });
});

// ── POST /api/ai/quiz ──────────────────────────────────────────────
router.post("/quiz", optionalAuth, async (req, res) => {
  const key = getKey(req);
  if (!key) return res.status(400).json({ success: false, message: "No API key" });

  const { cls = "10", subject = "Mathematics", topic, difficulty = "Medium", count = 10, language = "English" } = req.body;

  const prompt = `Generate exactly ${count} MCQ questions for Class ${cls} ${subject}, Topic: "${topic || subject}", Difficulty: ${difficulty}, Language: ${language}.

Return ONLY a valid JSON array — no markdown, no backticks, no explanation:
[{"q":"Question text?","opts":["Option A","Option B","Option C","Option D"],"ans":0,"exp":"Brief explanation."}]

Rules: ans is 0-indexed. Follow NCERT/CBSE. Use LaTeX ($...$) for any math. Make explanations educational and encouraging.`;

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01" },
      body: JSON.stringify({
        model: MODEL, max_tokens: 4000, temperature: 0.4,
        system: "Generate MCQ quiz questions for Indian students. Return ONLY valid JSON array, nothing else.",
        messages: [{ role: "user", content: prompt }],
      }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data?.error?.message || `API error ${response.status}`);
    const raw = data.content?.[0]?.text || "";
    const questions = JSON.parse(raw.replace(/```json|```/g, "").trim());
    if (!Array.isArray(questions) || !questions.length) throw new Error("Invalid quiz data");
    res.json({ success: true, questions });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── POST /api/ai/tool ──────────────────────────────────────────────
router.post("/tool", optionalAuth, (req, res) => {
  const key = getKey(req);
  if (!key) return res.status(400).json({ success: false, message: "No API key" });

  const { toolId, values: v = {} } = req.body;

  const TOOLS = {
    "question-paper":  `Create a complete ${v.board||"CBSE"} Class ${v.cls} ${v.subject} question paper. Duration: ${v.time}, Total Marks: ${v.marks}, Topics: ${v.topics}. Include official header, instructions, Section A (MCQ 1 mark each), Section B (short answer 2-3 marks), Section C (long answer 5 marks). Use LaTeX for all math. Format as a print-ready exam paper.`,
    "lesson-plan":     `Create a detailed lesson plan for Class ${v.cls} ${v.subject}, Topic: "${v.topic}", Duration: ${v.duration}. Include: Learning Objectives, Prerequisites, Materials Needed, Introduction (hook), Main Teaching with time allocation, Student Activities, Board Work Plan, Assessment Questions (5), Homework assignment, Differentiation for weak/advanced students.`,
    "notes":           `Create ${v.type||"Detailed Notes"} for Class ${v.cls} ${v.subject}, Chapter: "${v.chapter}". Include: Key Definitions table, All Formulas (LaTeX), Main Concepts with examples, Common Mistakes, Memory Tricks/Mnemonics, Exam Important Points, Previous Year question types, 10 one-liner revision points.`,
    "assignment":      `Create a ${v.count||10}-question assignment for Class ${v.cls} ${v.subject}, Topic: "${v.topic}". Mix: 30% easy, 50% medium, 20% hard. Provide complete Answer Key at end with step-by-step solutions. Use LaTeX for all math expressions.`,
    "mcq-bank":        `Create a question bank of ${v.count||30} MCQs for Class ${v.cls} ${v.subject}, Topic: "${v.topic}". Format: Q.[n] [question] (A)... (B)... (C)... (D)... Ans: [letter] — [explanation]. Tag difficulty level. Include previous-year style questions.`,
    "concept-summary": `Create comprehensive concept summary for Class ${v.cls} ${v.subject}, Chapter: "${v.chapter}". Include: Overview (3-4 lines), All Key Terms & Definitions, All Formulas table (LaTeX + units), Concept Connections, Important Diagrams (described), Real-world Applications, Top 10 Exam Points, Common Errors students make.`,
    "rubric":          `Create a detailed grading rubric for Class ${v.cls} ${v.task}, Total Marks: ${v.marks}. Table: Criteria | Excellent (100%) | Good (75%) | Satisfactory (50%) | Needs Improvement (25%) | Marks. Include feedback templates (positive/constructive/motivational) and common misconceptions to watch for.`,
    "parent-report":   `Write a professional parent progress report for student ${v.name}, Class ${v.cls}, Performance: ${v.performance}. Notes: "${v.notes}". Include: formal letterhead format, academic performance summary, strengths (3 points), areas for improvement (2-3 points), specific recommendations for parents (3 points), encouraging closing note. Warm but professional tone.`,
  };

  const prompt = TOOLS[toolId];
  if (!prompt) return res.status(400).json({ success: false, message: "Unknown tool: " + toolId });

  sseHeaders(res);

  anthropicStream(key, {
    model: MODEL, max_tokens: 4096, temperature: 0.65, stream: true,
    system: "You are an expert Indian educator following NCERT/CBSE standards. Generate high-quality classroom-ready content. Use LaTeX for all mathematical expressions.",
    messages: [{ role: "user", content: prompt }],
  }, res, (text) => {
    res.write(`data: ${JSON.stringify({ text })}\n\n`);
  });
});

// ── POST /api/ai/public-solve ──────────────────────────────────────
// Public, rate-limited, non-streaming endpoint for anonymous study
// material pages (e.g. ncert-maths-solutions.html) that have no login.
const { apiLimiter } = require("../middleware/rateLimit");
router.post("/public-solve", apiLimiter, async (req, res) => {
  const key = process.env.ANTHROPIC_API_KEY || "";
  if (!key) return res.status(503).json({ success: false, message: "AI service temporarily unavailable" });

  const { message, sysPrompt, maxTokens } = req.body;
  if (!message || typeof message !== "string" || message.length > 2000) {
    return res.status(400).json({ success: false, message: "Invalid message" });
  }

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01" },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: Math.min(maxTokens || 800, 1200),
        system: sysPrompt || "You are a helpful NCERT tutor for Indian students. Keep answers concise.",
        messages: [{ role: "user", content: message }],
      }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data?.error?.message || `API error ${response.status}`);
    res.json({ success: true, text: data.content?.[0]?.text || "" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;

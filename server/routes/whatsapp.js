/**
 * IQ Pathshala — WhatsApp Webhook Route
 *
 * Handles:
 *   POST /api/whatsapp/lead      — log website WA button clicks
 *   POST /api/whatsapp/webhook   — receive incoming WA messages (Meta Cloud API)
 *   GET  /api/whatsapp/webhook   — verify webhook with Meta
 *
 * Meta WhatsApp Business API auto-reply:
 *   When a user messages your WA Business number, Meta sends a webhook here.
 *   We immediately reply with a thank-you message + menu options.
 *
 * Setup:
 *   1. Create a Meta App at developers.facebook.com
 *   2. Enable WhatsApp Business API
 *   3. Add WHATSAPP_TOKEN, WHATSAPP_PHONE_ID, WHATSAPP_VERIFY_TOKEN to .env
 *   4. Point webhook URL to: https://iqpathshala.vercel.app/api/whatsapp/webhook
 */

const express = require('express');
const router  = express.Router();

const WA_TOKEN       = process.env.WHATSAPP_TOKEN       || '';
const WA_PHONE_ID    = process.env.WHATSAPP_PHONE_ID    || '';
const VERIFY_TOKEN   = process.env.WHATSAPP_VERIFY_TOKEN || 'iqpathshala_verify_2026';

// Auto-reply message templates
const WELCOME_REPLY = `🙏 *Thank you for contacting IQ Pathshala!*

We've received your message and our team will respond within *5 minutes*.

In the meantime, here's what you can do:

1️⃣ *Book a FREE demo class* — iqpathshala.vercel.app/book-tutor.html
2️⃣ *Browse tutors* — iqpathshala.vercel.app/tutors.html
3️⃣ *Free study material* — iqpathshala.vercel.app/study-material.html

Reply with:
• *DEMO* — to book a free class
• *TUTOR* — to find a tutor near you
• *TEACH* — to apply as a tutor
• *FEES* — to know our pricing

— *Team IQ Pathshala* 🎓`;

const MENU_REPLIES = {
  'demo'  : `🎁 *Book Your FREE Demo Class*\n\nClick here to book instantly:\n👉 iqpathshala.vercel.app/book-tutor.html\n\nOr share:\n• Your name\n• Class/Grade\n• Subject\n• City\n\nWe'll match you with the perfect tutor in 5 minutes! ✅`,
  'tutor' : `👨‍🏫 *Find a Tutor Near You*\n\nWe have 150+ verified tutors across India, UAE, UK, Australia & more.\n\n👉 iqpathshala.vercel.app/tutors.html\n\nFor *home tuition* (in-person):\n👉 iqpathshala.vercel.app/tutor-request.html\n\nShare your city and subject and we'll find your match! 📍`,
  'teach' : `✏️ *Teach With IQ Pathshala*\n\nEarn ₹800–₹3,500/hr teaching students across India & internationally.\n\n✅ Flexible hours\n✅ Weekly payouts\n✅ Free classroom tools\n\nApply here (takes 5 min):\n👉 iqpathshala.vercel.app/tutor-apply.html`,
  'fees'  : `💰 *IQ Pathshala Pricing*\n\nWe charge per session — no annual packages, no lock-in.\n\n• Kids (Class 1–5): ₹299–₹500/hr\n• Class 6–10: ₹500–₹1,200/hr\n• Class 11–12: ₹800–₹2,000/hr\n• JEE/NEET: ₹1,200–₹2,500/hr\n• IB/IGCSE: ₹1,500–₹3,000/hr\n• UPSC: ₹1,500–₹3,500/hr\n\n*First demo class is FREE!* 🎁`,
};

// ── Webhook verification (Meta requires GET to verify) ───────────────
router.get('/webhook', (req, res) => {
  const mode      = req.query['hub.mode'];
  const token     = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];
  if (mode === 'subscribe' && token === VERIFY_TOKEN) {
    console.log('[WA] Webhook verified ✅');
    res.status(200).send(challenge);
  } else {
    res.sendStatus(403);
  }
});

// ── Receive incoming WhatsApp messages ───────────────────────────────
router.post('/webhook', async (req, res) => {
  res.sendStatus(200); // respond fast — Meta requires <5s

  try {
    const body = req.body;
    if (body.object !== 'whatsapp_business_account') return;

    const entry   = body.entry?.[0];
    const changes = entry?.changes?.[0];
    const value   = changes?.value;
    const messages = value?.messages;

    if (!messages || !messages.length) return;

    const msg  = messages[0];
    const from = msg.from; // sender's WA number
    const type = msg.type;

    let userText = '';
    if (type === 'text') {
      userText = (msg.text?.body || '').trim().toLowerCase();
    }

    console.log(`[WA] Message from ${from}: "${userText}"`);

    // Determine reply
    let replyText = WELCOME_REPLY;
    for (const keyword of Object.keys(MENU_REPLIES)) {
      if (userText.includes(keyword)) {
        replyText = MENU_REPLIES[keyword];
        break;
      }
    }

    // Send reply via Meta Cloud API
    if (WA_TOKEN && WA_PHONE_ID) {
      await sendWAMessage(from, replyText);
    } else {
      console.warn('[WA] WHATSAPP_TOKEN or WHATSAPP_PHONE_ID not set — skipping reply');
    }

  } catch (err) {
    console.error('[WA] Webhook error:', err.message);
  }
});

// ── Log website WA button clicks ─────────────────────────────────────
router.post('/lead', async (req, res) => {
  try {
    const { message, page, timestamp } = req.body;
    console.log(`[WA Lead] Page: ${page} | Msg: ${message?.slice(0, 60)} | Time: ${timestamp}`);
    // Optionally save to DB here:
    // await Lead.create({ source: 'whatsapp_widget', page, message, timestamp });
    res.json({ success: true });
  } catch (err) {
    res.json({ success: false });
  }
});

// ── Helper: send WA message via Meta Cloud API ───────────────────────
async function sendWAMessage(to, text) {
  const url = `https://graph.facebook.com/v19.0/${WA_PHONE_ID}/messages`;
  const payload = {
    messaging_product: 'whatsapp',
    to,
    type: 'text',
    text: { body: text, preview_url: false }
  };
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type' : 'application/json',
      'Authorization': 'Bearer ' + WA_TOKEN
    },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  if (!res.ok) {
    console.error('[WA] Send failed:', JSON.stringify(data));
  } else {
    console.log('[WA] Reply sent to', to, '✅');
  }
  return data;
}

module.exports = router;

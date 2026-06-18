/**
 * IQ Pathshala — WhatsApp Smart Widget
 * Handles:
 *   1. Smart pre-filled messages per page context
 *   2. Custom chat widget (before opening WA)
 *   3. Auto-reply simulation via webhook ping
 *
 * Usage: include this file, then call IQPWhatsApp.init()
 * The floating WA button is injected automatically.
 */

(function () {
  'use strict';

  const WA_NUMBER = '919569363985';
  const IQP_NAME  = 'IQ Pathshala';

  // ── Page-context smart messages ──────────────────────────────────────
  const PAGE_MESSAGES = {
    'index.html'                 : 'Hi IQ Pathshala! 👋 I visited your website and I\'d like to know more about your tutoring services.',
    'book-tutor.html'            : 'Hi IQ Pathshala! 📅 I want to book a tutor. Can you help me find the right one?',
    'tutor-request.html'         : 'Hi IQ Pathshala! 🚕 I need a home tutor near me. Please help me find one.',
    'tutors.html'                : 'Hi IQ Pathshala! 👨‍🏫 I was browsing your tutors and would like to know more.',
    'learn.html'                 : 'Hi IQ Pathshala! 🎓 I want to start learning. Can you guide me?',
    'study-material.html'        : 'Hi IQ Pathshala! 📚 I found your free study material. Can I get more resources?',
    'upsc-study-material.html'   : 'Hi IQ Pathshala! 🏛️ I\'m preparing for UPSC and need a tutor. Can you help?',
    'jee-neet-material.html'     : 'Hi IQ Pathshala! 🔬 I\'m preparing for JEE/NEET and need guidance. Can you help me?',
    'international-curricula.html': 'Hi IQ Pathshala! 🌍 I need help with international curriculum tutoring (IB/IGCSE/A-Levels).',
    'teach.html'                 : 'Hi IQ Pathshala! 👨‍🏫 I\'m a teacher and want to know more about teaching on your platform.',
    'tutor-apply.html'           : 'Hi IQ Pathshala! ✏️ I want to apply as a tutor. Can you guide me through the process?',
    'teacher-community.html'     : 'Hi IQ Pathshala! 👥 I\'d like to join the teacher community. Can you help?',
    'institute.html'             : 'Hi IQ Pathshala! 🏫 I run a coaching institute and want to list it on your platform.',
    'kids-activities.html'       : 'Hi IQ Pathshala! 🎮 I\'d like to enrol my child in your Kids Zone activities.',
    'login.html'                 : 'Hi IQ Pathshala! 🔐 I need help logging into my account.',
    'signup.html'                : 'Hi IQ Pathshala! ✍️ I\'d like to create an account. Can you help me sign up?',
    'dashboard.html'             : 'Hi IQ Pathshala! 📊 I need help with my student dashboard.',
    'parent-dashboard.html'      : 'Hi IQ Pathshala! 👨‍👩‍👧 I\'m a parent and need help tracking my child\'s progress.',
    'payment.html'               : 'Hi IQ Pathshala! 💳 I have a question about payment for my tuition package.',
    'ai-tutor.html'              : 'Hi IQ Pathshala! 🤖 I tried your AI tutor and would like to also connect with a live tutor.',
    'quiz.html'                  : 'Hi IQ Pathshala! 🧠 I completed a quiz and want to know my weak areas for better preparation.',
    'lesson.html'                : 'Hi IQ Pathshala! ▶️ I was watching a lesson and have a doubt. Can a tutor help?',
    'choose.html'                : 'Hi IQ Pathshala! ✨ I\'m not sure which learning path to choose. Can you guide me?',
    'default'                    : 'Hi IQ Pathshala! 👋 Thanks for contacting IQ Pathshala. How can I help you today?'
  };

  function getPageMessage() {
    const page = window.location.pathname.split('/').pop() || 'index.html';
    return PAGE_MESSAGES[page] || PAGE_MESSAGES['default'];
  }

  function buildWaUrl(msg) {
    return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(msg);
  }

  // ── Widget HTML ──────────────────────────────────────────────────────
  function injectWidget() {
    if (document.getElementById('iqp-wa-widget')) return;

    const widget = document.createElement('div');
    widget.id = 'iqp-wa-widget';
    widget.innerHTML = `
      <!-- Chat popup -->
      <div id="iqp-wa-popup" style="
        display:none;position:fixed;bottom:90px;left:20px;z-index:99998;
        width:300px;background:#fff;border-radius:16px;
        box-shadow:0 16px 60px rgba(0,0,0,0.25);overflow:hidden;
        font-family:'DM Sans',sans-serif;animation:iqp-wa-in .3s ease;
      ">
        <!-- Header -->
        <div style="background:#075e54;padding:16px;display:flex;align-items:center;gap:10px;">
          <div style="width:42px;height:42px;border-radius:50%;background:linear-gradient(135deg,#c9a84c,#e8c96a);display:flex;align-items:center;justify-content:center;font-family:'Playfair Display',serif;font-size:1rem;font-weight:900;color:#0a1628;flex-shrink:0;">IQ</div>
          <div>
            <div style="font-size:.9rem;font-weight:700;color:#fff;">IQ Pathshala</div>
            <div style="font-size:.72rem;color:rgba(255,255,255,0.75);display:flex;align-items:center;gap:4px;">
              <span style="width:7px;height:7px;border-radius:50%;background:#4ecb71;display:inline-block;"></span>
              Typically replies in 5 minutes
            </div>
          </div>
          <button onclick="IQPWhatsApp.close()" style="margin-left:auto;background:none;border:none;color:rgba(255,255,255,0.7);cursor:pointer;font-size:1.1rem;padding:2px;">✕</button>
        </div>
        <!-- Chat bubble -->
        <div style="background:#e5ddd5;padding:16px 14px;min-height:120px;">
          <div style="background:#fff;border-radius:0 10px 10px 10px;padding:10px 13px;font-size:.84rem;color:#111;line-height:1.5;box-shadow:0 1px 3px rgba(0,0,0,0.1);max-width:85%;position:relative;">
            <div style="font-size:.7rem;font-weight:700;color:#075e54;margin-bottom:4px;">IQ Pathshala 🏫</div>
            <span id="iqp-wa-bubble-text">Hi there! 👋 Welcome to IQ Pathshala. How can we help you today?</span>
            <div style="font-size:.62rem;color:#999;margin-top:5px;text-align:right;">Just now ✓✓</div>
          </div>
          <!-- Auto-reply note -->
          <div style="margin-top:10px;font-size:.7rem;color:#666;text-align:center;font-style:italic;">
            🤖 Auto-reply: "Thanks for contacting IQ Pathshala! Our team will respond within 5 minutes."
          </div>
        </div>
        <!-- Quick replies -->
        <div style="background:#f0f0f0;padding:10px 12px;display:flex;flex-wrap:wrap;gap:6px;">
          <button onclick="IQPWhatsApp.send('I need a tutor for my child 📚')" style="background:#fff;border:1px solid #ddd;border-radius:20px;padding:5px 12px;font-size:.72rem;cursor:pointer;color:#333;font-family:inherit;">📚 Need a tutor</button>
          <button onclick="IQPWhatsApp.send('I want a free demo class 🎁')" style="background:#fff;border:1px solid #ddd;border-radius:20px;padding:5px 12px;font-size:.72rem;cursor:pointer;color:#333;font-family:inherit;">🎁 Free demo</button>
          <button onclick="IQPWhatsApp.send('I want to teach on IQ Pathshala 👨‍🏫')" style="background:#fff;border:1px solid #ddd;border-radius:20px;padding:5px 12px;font-size:.72rem;cursor:pointer;color:#333;font-family:inherit;">👨‍🏫 Teach with us</button>
          <button onclick="IQPWhatsApp.send('I have a question about fees 💰')" style="background:#fff;border:1px solid #ddd;border-radius:20px;padding:5px 12px;font-size:.72rem;cursor:pointer;color:#333;font-family:inherit;">💰 Fees & pricing</button>
        </div>
        <!-- Open WA button -->
        <div style="padding:12px 14px;background:#fff;">
          <button onclick="IQPWhatsApp.openWA()" style="
            width:100%;background:#25d366;color:#fff;border:none;
            border-radius:50px;padding:11px;font-size:.88rem;font-weight:700;
            cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;
            font-family:inherit;
          ">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            Open WhatsApp Chat
          </button>
        </div>
      </div>

      <!-- Floating WA button -->
      <button id="iqp-wa-btn" onclick="IQPWhatsApp.toggle()" style="
        position:fixed;bottom:24px;left:20px;z-index:99999;
        width:56px;height:56px;border-radius:50%;border:none;
        background:#25d366;color:#fff;cursor:pointer;
        display:flex;align-items:center;justify-content:center;
        box-shadow:0 6px 24px rgba(37,211,102,0.5);
        transition:transform .2s,box-shadow .2s;
        animation:iqp-wa-pulse 2.5s infinite;
      ">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
        <!-- Notification dot -->
        <span style="position:absolute;top:0;right:0;width:14px;height:14px;background:#e05c5c;border-radius:50%;border:2px solid #fff;font-size:.55rem;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;">1</span>
      </button>

      <style>
        @keyframes iqp-wa-pulse {
          0%,100% { box-shadow: 0 6px 24px rgba(37,211,102,0.5); }
          50%      { box-shadow: 0 6px 36px rgba(37,211,102,0.8), 0 0 0 8px rgba(37,211,102,0.15); }
        }
        @keyframes iqp-wa-in {
          from { opacity:0; transform:translateY(12px) scale(0.97); }
          to   { opacity:1; transform:translateY(0) scale(1); }
        }
        #iqp-wa-btn:hover { transform:scale(1.08); }
      </style>
    `;

    document.body.appendChild(widget);

    // Set context-aware bubble message
    const page = window.location.pathname.split('/').pop() || 'index.html';
    const bubbleMessages = {
      'book-tutor.html'         : 'Looking for a tutor? 📚 Tell us your subject and class — we\'ll match you in 5 minutes!',
      'tutor-request.html'      : 'Need a home tutor? 🚕 Share your location and we\'ll send the best tutor to you!',
      'upsc-study-material.html': 'Preparing for UPSC? 🏛️ Our IAS mentors can help you crack it. Get a free strategy call!',
      'jee-neet-material.html'  : 'Targeting JEE/NEET? 🔬 Our IIT/AIIMS tutors can give you a free doubt session!',
      'teach.html'              : 'Want to teach online? 👨‍🏫 Join 150+ tutors earning ₹800–₹3,500/hr on IQ Pathshala!',
      'tutor-apply.html'        : 'Ready to teach? ✏️ Our team will guide you through the quick 5-minute application!',
      'default'                 : 'Hi there! 👋 Welcome to IQ Pathshala. How can we help you today?'
    };
    const bubble = document.getElementById('iqp-wa-bubble-text');
    if (bubble) bubble.textContent = bubbleMessages[page] || bubbleMessages['default'];

    // Auto open after 45s if not already seen
    setTimeout(function () {
      if (!sessionStorage.getItem('iqp_wa_seen')) {
        IQPWhatsApp.open();
      }
    }, 45000);
  }

  // ── Public API ───────────────────────────────────────────────────────
  window.IQPWhatsApp = {
    open: function () {
      const popup = document.getElementById('iqp-wa-popup');
      if (popup) {
        popup.style.display = 'block';
        popup.style.animation = 'iqp-wa-in .3s ease';
        sessionStorage.setItem('iqp_wa_seen', '1');
        // Remove notification dot
        const dot = document.querySelector('#iqp-wa-btn span');
        if (dot) dot.style.display = 'none';
      }
    },
    close: function () {
      const popup = document.getElementById('iqp-wa-popup');
      if (popup) popup.style.display = 'none';
    },
    toggle: function () {
      const popup = document.getElementById('iqp-wa-popup');
      if (!popup) return;
      popup.style.display === 'none' ? this.open() : this.close();
    },
    send: function (customMsg) {
      const msg = customMsg || getPageMessage();
      // Ping webhook (fire and forget — records the lead server-side)
      fetch('/api/whatsapp/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: msg,
          page: window.location.pathname,
          timestamp: new Date().toISOString()
        })
      }).catch(function () {}); // silently fail if server unavailable
      window.open(buildWaUrl(msg), '_blank');
      this.close();
    },
    openWA: function () {
      this.send(getPageMessage());
    },
    init: function () {
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', injectWidget);
      } else {
        injectWidget();
      }
    }
  };

  // Auto-init
  IQPWhatsApp.init();

})();

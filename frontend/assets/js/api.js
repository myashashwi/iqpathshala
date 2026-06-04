/**
 * IQ Pathshala — Shared Frontend API Utility
 * Include this in every HTML page before page-specific scripts:
 *   <script src="/assets/js/api.js"></script>
 *
 * Provides:
 *   IQP.api(method, path, body)  — authenticated fetch
 *   IQP.auth.login(email, pass, role)
 *   IQP.auth.register(data)
 *   IQP.auth.logout()
 *   IQP.auth.getUser()
 *   IQP.auth.isLoggedIn()
 *   IQP.auth.requireAuth(allowedRoles?)
 *   IQP.notify.success/error/info(msg)
 *   IQP.otp.send(identifier, purpose)
 *   IQP.otp.verify(identifier, otp, purpose)
 *   IQP.payment.createOrder(amount, enrollmentId)
 *   IQP.payment.openRazorpay(options)
 */
window.IQP = (function () {
  "use strict";

  // ── Config ────────────────────────────────────────────────────────────
  const BASE = "/api";
  const TOKEN_KEY = "iqp_token";
  const USER_KEY  = "iqp_user";

  // ── Core fetch wrapper ────────────────────────────────────────────────
  async function api(method, path, body) {
    const headers = { "Content-Type": "application/json" };
    const token   = localStorage.getItem(TOKEN_KEY);
    if (token) headers["Authorization"] = "Bearer " + token;

    const opts = { method: method.toUpperCase(), headers };
    if (body && method.toUpperCase() !== "GET") opts.body = JSON.stringify(body);

    const res  = await fetch(BASE + path, opts);
    const data = await res.json().catch(() => ({ success: false, message: "Server error" }));

    if (res.status === 401) {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
      window.location.href = "/login.html";
      return null;
    }
    return { ok: res.ok, status: res.status, ...data };
  }

  // ── Auth helpers ─────────────────────────────────────────────────────
  const auth = {
    getUser()    { try { return JSON.parse(localStorage.getItem(USER_KEY)) || null; } catch { return null; } },
    getToken()   { return localStorage.getItem(TOKEN_KEY); },
    isLoggedIn() { return !!this.getToken(); },

    async login(email, password, role) {
      const data = await api("POST", "/auth/login", { email, password });
      if (data?.success) {
        localStorage.setItem(TOKEN_KEY, data.token);
        localStorage.setItem(USER_KEY,  JSON.stringify(data.user));
        // Redirect based on role
        const dest = data.user.role === "tutor"
          ? "tutor-dashboard.html"
          : data.user.role === "parent"
          ? "parent-dashboard.html"
          : "dashboard.html";
        window.location.href = dest;
      }
      return data;
    },

    async register(formData) {
      const data = await api("POST", "/auth/register", formData);
      if (data?.success) {
        localStorage.setItem(TOKEN_KEY, data.token);
        localStorage.setItem(USER_KEY,  JSON.stringify(data.user));
      }
      return data;
    },

    logout() {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
      window.location.href = "login.html";
    },

    /** Redirect to login if not authenticated; optionally check role */
    requireAuth(allowedRoles) {
      if (!this.isLoggedIn()) {
        const returnTo = encodeURIComponent(window.location.pathname + window.location.search);
        window.location.href = "login.html?return=" + returnTo;
        return null;
      }
      const user = this.getUser();
      if (allowedRoles && !allowedRoles.includes(user?.role)) {
        window.location.href = "dashboard.html";
        return null;
      }
      return user;
    },

    /** Fill in user name / avatar in page header if elements exist */
    injectUser() {
      const user = this.getUser();
      if (!user) return;
      document.querySelectorAll("[data-user-name]").forEach(el => { el.textContent = user.name || ""; });
      document.querySelectorAll("[data-user-email]").forEach(el => { el.textContent = user.email || ""; });
      document.querySelectorAll("[data-user-role]").forEach(el => { el.textContent = user.role || ""; });
      document.querySelectorAll("[data-user-class]").forEach(el => { el.textContent = user.studentClass || ""; });
      document.querySelectorAll("[data-logout-btn]").forEach(btn => {
        btn.addEventListener("click", () => IQP.auth.logout());
      });
    },
  };

  // ── Toast notifications ───────────────────────────────────────────────
  function createToastContainer() {
    if (document.getElementById("iqp-toasts")) return;
    const c = document.createElement("div");
    c.id = "iqp-toasts";
    c.style.cssText = "position:fixed;bottom:24px;right:24px;z-index:99999;display:flex;flex-direction:column;gap:10px;pointer-events:none;";
    document.body.appendChild(c);
  }

  function showToast(msg, type = "success", duration = 4000) {
    createToastContainer();
    const colors = { success: "#4ecb71", error: "#e05c5c", info: "#4a9eff", warning: "#fb923c" };
    const icons  = { success: "✅", error: "❌", info: "ℹ️", warning: "⚠️" };
    const t = document.createElement("div");
    t.style.cssText = `
      background:#162038;border:1px solid ${colors[type]}33;
      border-left:3px solid ${colors[type]};border-radius:10px;
      padding:12px 16px;color:#f5f0e8;font-family:'Plus Jakarta Sans',sans-serif;
      font-size:14px;min-width:260px;max-width:360px;display:flex;align-items:center;gap:10px;
      box-shadow:0 8px 24px rgba(0,0,0,.4);pointer-events:all;
      animation:iqp-slide-in .3s ease;
    `;
    t.innerHTML = `<span style="font-size:16px;">${icons[type]}</span><span>${msg}</span>`;
    const style = document.createElement("style");
    if (!document.getElementById("iqp-toast-style")) {
      style.id = "iqp-toast-style";
      style.textContent = `@keyframes iqp-slide-in{from{transform:translateX(110%);opacity:0}to{transform:translateX(0);opacity:1}}@keyframes iqp-fade-out{to{opacity:0;transform:translateX(110%)}}`;
      document.head.appendChild(style);
    }
    document.getElementById("iqp-toasts").appendChild(t);
    setTimeout(() => {
      t.style.animation = "iqp-fade-out .3s ease forwards";
      setTimeout(() => t.remove(), 300);
    }, duration);
  }

  const notify = {
    success: (msg, d) => showToast(msg, "success", d),
    error:   (msg, d) => showToast(msg, "error", d),
    info:    (msg, d) => showToast(msg, "info", d),
    warning: (msg, d) => showToast(msg, "warning", d),
  };

  // ── OTP helpers ───────────────────────────────────────────────────────
  const otp = {
    async send(identifier, purpose) {
      return api("POST", "/auth/send-otp", { identifier, purpose });
    },
    async verify(identifier, otpCode, purpose) {
      return api("POST", "/auth/verify-otp", { identifier, otp: otpCode, purpose });
    },
    async resetPassword(resetToken, newPassword) {
      return api("POST", "/auth/reset-password", { resetToken, newPassword });
    },
  };

  // ── Payment helpers ───────────────────────────────────────────────────
  const payment = {
    async createOrder(amount, enrollmentId) {
      return api("POST", "/payment/order", { amount, enrollmentId });
    },

    async verify(data) {
      return api("POST", "/payment/verify", data);
    },

    /** Open Razorpay checkout — call after createOrder */
    openRazorpay({ orderId, amount, key, name, description, email, phone, onSuccess, onError }) {
      if (typeof Razorpay === "undefined") {
        notify.error("Payment SDK not loaded. Please refresh.");
        return;
      }
      const options = {
        key,
        amount:      amount * 100,
        currency:    "INR",
        name:        "IQ Pathshala",
        description: description || "Tuition Package",
        order_id:    orderId,
        prefill:     { name: auth.getUser()?.name || "", email, contact: phone },
        theme:       { color: "#c9a84c" },
        modal:       { ondismiss: () => notify.info("Payment cancelled.") },
        handler: async (response) => {
          const verify = await payment.verify({ ...response, enrollmentId: options._enrollmentId });
          if (verify?.success) {
            notify.success("Payment successful! 🎉");
            if (onSuccess) onSuccess(verify);
          } else {
            notify.error("Payment verification failed. Contact support.");
            if (onError) onError(verify);
          }
        },
      };
      options._enrollmentId = arguments[0].enrollmentId;
      const rzp = new Razorpay(options);
      rzp.on("payment.failed", (resp) => {
        notify.error("Payment failed: " + (resp.error?.description || "Unknown error"));
        if (onError) onError(resp);
      });
      rzp.open();
    },
  };

  // ── Form helpers ──────────────────────────────────────────────────────
  const form = {
    /** Disable a button and show loading state */
    setLoading(btn, loading, text = "Loading...") {
      if (!btn) return;
      btn.disabled = loading;
      btn._origText = btn._origText || btn.textContent;
      btn.textContent = loading ? text : btn._origText;
    },

    /** Parse FormData to plain object */
    toObj(formEl) {
      return Object.fromEntries(new FormData(formEl).entries());
    },

    /** Show error under a field */
    showError(inputEl, msg) {
      let err = inputEl?.parentElement?.querySelector(".iqp-field-err");
      if (!err) {
        err = document.createElement("span");
        err.className = "iqp-field-err";
        err.style.cssText = "display:block;color:#e05c5c;font-size:12px;margin-top:4px;";
        inputEl?.parentElement?.appendChild(err);
      }
      err.textContent = msg;
    },

    clearErrors(formEl) {
      formEl?.querySelectorAll(".iqp-field-err").forEach(e => e.remove());
    },
  };

  // ── Dashboard data helpers ────────────────────────────────────────────
  const dashboard = {
    async getStudentData()  { return api("GET", "/dashboard/student"); },
    async getParentData()   { return api("GET", "/dashboard/parent"); },
    async getTutorData()    { return api("GET", "/tutor-dashboard/stats"); },
    async getAdminStats()   { return api("GET", "/admin/stats"); },
    async getSessions()     { return api("GET", "/sessions/me"); },
    async getEnrollment()   { return api("GET", "/enrollments/me"); },
    async getQuizHistory()  { return api("GET", "/quiz/history"); },
    async getLeaderboard()  { return api("GET", "/quiz/leaderboard"); },
    async getNotifications(unreadOnly) {
      return api("GET", "/notifications" + (unreadOnly ? "?unreadOnly=true" : ""));
    },
    async markNotificationsRead(ids) {
      return api("PUT", "/notifications/mark-read", { ids });
    },
  };

  // ── Init: inject user info on page load ──────────────────────────────
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => auth.injectUser());
  } else {
    auth.injectUser();
  }

  return { api, auth, notify, otp, payment, form, dashboard };
})();

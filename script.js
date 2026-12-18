/* =========================================================
   Academia Luminar — JavaScript puro (sem React, sem axios, sem fetch)
   Dados: mock (data.js) guardados no localStorage.
   Estrutura: STORE (dados) · ROUTER (#/rotas) · VIEWS (páginas) · EVENTOS
   ========================================================= */

const DB_KEY = "luminar_html_db_v1";
const SESSION_KEY = "luminar_html_session_v1";
const MAX_FILE_BYTES = 1.5 * 1024 * 1024;

/* ---------- utilitários ---------- */
const $app = document.getElementById("app");
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const esc = (v) =>
  String(v == null ? "" : v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const same = (a, b) => String(a) === String(b);
const clone = (o) => JSON.parse(JSON.stringify(o));
const currentMonth = () => new Date().toISOString().slice(0, 7);
const slot = (r) => r.days.map((d) => t("day." + d).slice(0, 3)).join(", ") + " · " + r.time;

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}
function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    /* quota cheia: ignorar */
  }
}

/* ---------- STORE (equivalente ao store.jsx, só modo mock) ---------- */
let db = loadJSON(DB_KEY, null) || clone(seed);
let sessionId = loadJSON(SESSION_KEY, null);
const resetCodes = {}; // só em memória (demo)

const persist = () => saveJSON(DB_KEY, db);
const currentUser = () => db.users.find((u) => same(u.id, sessionId)) || null;
const find = (list, id) => (db[list] || []).find((x) => same(x.id, id));

const actions = {
  login(email, password) {
    const u = db.users.find((x) => x.email.toLowerCase() === email.toLowerCase() && x.password === password);
    if (!u) return "invalid";
    if (u.active === false) return "inactive";
    sessionId = u.id;
    saveJSON(SESSION_KEY, sessionId);
    return "ok";
  },
  logout() {
    sessionId = null;
    saveJSON(SESSION_KEY, null);
  },
  register(form, role = "parent") {
    if (db.users.some((u) => u.email.toLowerCase() === form.email.toLowerCase())) return false;
    db.users.push({ ...form, id: uid(), role });
    persist();
    return true;
  },
  requestPasswordReset(email) {
    const n = email.trim().toLowerCase();
    if (!db.users.find((u) => u.email.toLowerCase() === n)) throw new Error("forgot.notFound");
    const code = String(Math.floor(100000 + Math.random() * 900000));
    resetCodes[n] = { code, expiresAt: Date.now() + 15 * 60 * 1000 };
    return code;
  },
  confirmPasswordReset(email, code, newPassword) {
    const n = email.trim().toLowerCase();
    const e = resetCodes[n];
    if (!e || Date.now() > e.expiresAt || e.code !== code.trim()) throw new Error("forgot.invalidCode");
    db.users = db.users.map((u) => (u.email.toLowerCase() === n ? { ...u, password: newPassword } : u));
    delete resetCodes[n];
    persist();
  },
  addChild(form) {
    db.children.push({ ...form, id: uid(), parentId: currentUser().id });
    persist();
  },
  updateChild(id, form) {
    db.children = db.children.map((c) => (same(c.id, id) ? { ...c, ...form } : c));
    persist();
  },
  deleteChild(id) {
    db.children = db.children.filter((c) => !same(c.id, id));
    db.requests = db.requests.filter((r) => !same(r.childId, id));
    persist();
  },
  createRequest(form) {
    db.requests.push({ ...form, id: uid(), parentId: currentUser().id, status: "pending", tutorId: null, createdAt: new Date().toISOString() });
    persist();
  },
  updateRequest(id, form) {
    db.requests = db.requests.map((r) => (same(r.id, id) ? { ...r, ...form } : r));
    persist();
  },
  deleteRequest(id) {
    db.requests = db.requests.filter((r) => !same(r.id, id));
    persist();
  },
  approveRequest(req, tutorId) {
    const plan = PLANS.find((p) => p.id === req.planId);
    const base = { requestId: req.id, parentId: req.parentId, status: "due", ref: "" };
    db.requests = db.requests.map((x) => (same(x.id, req.id) ? { ...x, status: "approved", tutorId } : x));
    db.payments.push({ ...base, id: uid(), type: "enrollment", amount: plan.enrollment });
    db.payments.push({ ...base, id: uid(), type: "monthly", amount: plan.monthly, month: currentMonth() });
    persist();
  },
  toggleTutor(id) {
    db.users = db.users.map((u) => (same(u.id, id) ? { ...u, active: u.active === false } : u));
    persist();
  },
  submitPayment(payload, editingId) {
    const now = new Date().toISOString();
    if (editingId) {
      db.payments = db.payments.map((x) => (same(x.id, editingId) ? { ...x, ...payload, status: "submitted", rejectionReason: "", submittedAt: now } : x));
    } else {
      db.payments.unshift({ id: uid(), ...payload, parentId: currentUser().id, status: "submitted", submittedAt: now });
    }
    persist();
  },
  approvePayment(p) {
    db.payments = db.payments.map((x) => (same(x.id, p.id) ? { ...x, status: "paid", rejectionReason: "", reviewedAt: new Date().toISOString() } : x));
    if (p.type === "enrollment" && p.requestId) {
      db.requests = db.requests.map((r) => (same(r.id, p.requestId) ? { ...r, status: "active" } : r));
    }
    persist();
  },
  rejectPayment(p, reason) {
    db.payments = db.payments.map((x) => (same(x.id, p.id) ? { ...x, status: "rejected", rejectionReason: reason, reviewedAt: new Date().toISOString() } : x));
    persist();
  },
  deletePayment(id) {
    db.payments = db.payments.filter((x) => !same(x.id, id));
    persist();
  },
  addSession(form) {
    db.sessions.unshift({ ...form, id: uid(), tutorId: currentUser().id });
    persist();
  },
  deleteSession(id) {
    db.sessions = db.sessions.filter((s) => !same(s.id, id));
    persist();
  },
  cancelLesson(payload) {
    db.cancellations = [
      { ...payload, id: uid(), tutorId: currentUser().id, createdAt: new Date().toISOString() },
      ...(db.cancellations || []).filter((c) => !(same(c.requestId, payload.requestId) && c.date === payload.date)),
    ];
    persist();
  },
  restoreLesson(requestId, dateStr) {
    db.cancellations = (db.cancellations || []).filter((c) => !(same(c.requestId, requestId) && c.date === dateStr));
    persist();
  },
};

/* ---------- estado de UI (rascunhos dos formulários) ---------- */
const S = {};
function resetState() {
  S.login = { email: "", password: "", err: "" };
  S.reg = { name: "", email: "", phone: "", password: "", msg: null };
  S.forgot = { step: 1, email: "", code: "", newPassword: "", confirmPassword: "", devCode: "", status: null };
  S.child = { name: "", age: "", year: "", editingId: null, err: "" };
  S.enroll = null; // criado quando necessário
  S.pay = { form: null, editingId: null, msg: null, filterStatus: "all", filterMonth: "", preview: null, rejecting: null, reason: "", initFor: null };
  S.tutor = { name: "", email: "", phone: "", password: "", plans: [], msg: null };
  S.ses = { requestId: "", date: new Date().toISOString().slice(0, 10), note: "" };
  S.cal = { weekStart: getMonday(new Date()), modal: null, copied: false };
}

/* ---------- datas (calendário) ---------- */
function getMonday(base) {
  const d = new Date(base);
  d.setHours(0, 0, 0, 0);
  const day = d.getDay();
  d.setDate(d.getDate() + (day === 0 ? -6 : 1 - day));
  return d;
}
const addDays = (base, n) => {
  const d = new Date(base);
  d.setDate(d.getDate() + n);
  return d;
};
const isoDate = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const endTime = (timeStr) => {
  const [hh, mm] = (timeStr || "14:00").split(":").map(Number);
  const total = hh * 60 + mm + 90;
  return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
};
const waHref = (phone, msg) => {
  const digits = (phone || "").replace(/\D/g, "");
  const n = digits.length === 9 && digits.startsWith("9") ? `244${digits}` : digits;
  return `${n ? `https://wa.me/${n}` : "https://wa.me/"}?text=${encodeURIComponent(msg)}`;
};

/* ---------- componentes pequenos ---------- */
const Logo = (light) => `
  <span class="logo${light ? " light" : ""}">
    <svg viewBox="0 0 64 46" width="40" aria-hidden="true">
      <path d="M32 16C24 10 12 10 4 14v26c8-4 20-4 28 2 8-6 20-6 28-2V14C52 10 40 10 32 16z" fill="#C9971C"/>
      <path d="M32 16v26" stroke="#fff" stroke-width="2"/>
      <path d="M32 0l2.4 6 6.4.4-5 4 1.6 6.2L32 13l-5.4 3.6 1.6-6.2-5-4 6.4-.4z" fill="#C9971C"/>
    </svg>
    <span><b>Academia</b><b class="gold">Luminar</b></span>
  </span>`;

const Badge = (s, p = "st") => `<span class="badge ${esc(s)}">${esc(t(`${p}.${s}`))}</span>`;
const Empty = () => `<p class="muted">${esc(t("empty"))}</p>`;
const WhatsApp = (big) =>
  `<a class="wa${big ? " big" : ""}" href="https://wa.me/${WHATSAPP}" target="_blank" rel="noreferrer"><small>${esc(t("wa"))}</small><strong>${WHATSAPP_LABEL}</strong></a>`;
const TikTok = (big) => `
  <a class="tt${big ? " big" : ""}" href="${TIKTOK}" target="_blank" rel="noopener noreferrer">
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.7a8.18 8.18 0 0 0 4.78 1.53V6.78a4.85 4.85 0 0 1-1.01-.09z"/></svg>
    <span><small>${esc(t("tiktok"))}</small><strong>@academia.luminar</strong></span>
  </a>`;
const LangSwitch = () =>
  `<div class="lang" role="group" aria-label="Language">${["pt", "en"]
    .map((l) => `<button type="button" data-act="lang" data-v="${l}" class="${getLang() === l ? "on" : ""}">${l.toUpperCase()}</button>`)
    .join("")}</div>`;
const opt = (value, label, selected) => `<option value="${esc(value)}"${selected ? " selected" : ""}>${esc(label)}</option>`;
// campo ligado ao rascunho S (ver evento "input")
const bind = (path) => `data-d="${path}"`;
const getPath = (path) => path.split(".").reduce((o, k) => (o == null ? o : o[k]), S);
const setPath = (path, value) => {
  const keys = path.split(".");
  const last = keys.pop();
  keys.reduce((o, k) => o[k], S)[last] = value;
};

const WHY_ICONS = {
  1: '<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
  2: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
  3: '<circle cx="12" cy="8" r="4"/><path d="M5 20a7 7 0 0 1 14 0"/>',
  4: '<path d="M3 17l6-6 4 4 8-8"/><path d="M17 7h4v4"/>',
  5: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/>',
  6: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
};

/* =========================================================
   VIEWS — páginas públicas
   ========================================================= */
function viewHome() {
  return `
  <section class="hero">
    <div>
      <p class="eyebrow">${esc(t("brand.tag"))}</p>
      <h1>${esc(t("hero.title"))}</h1>
      <p class="lead">${esc(t("hero.sub"))}</p>
      <div class="actions"><a class="btn gold" href="#/register">${esc(t("hero.cta"))}</a>${WhatsApp()}</div>
    </div>
    <ul class="facts">${[1, 2, 3].map((n) => `<li>${esc(t("how." + n))}</li>`).join("")}</ul>
  </section>

  <section class="block">
    <h2>${esc(t("plans.title"))}</h2>
    <div class="plans">${PLANS.map(
      (p) => `
      <article class="plan ${p.color}">
        <h3>${esc(t("plan." + p.id))}</h3>
        <p>${esc(t(`plan.${p.id}.d`))}</p>
        ${p.subjects.length ? `<p class="chips">${p.subjects.map((s) => `<span>${esc(t("subj." + s))}</span>`).join("")}</p>` : ""}
        <dl>
          <div><dt>${esc(t("monthly"))}</dt><dd>${kz(p.monthly)}</dd></div>
          <div><dt>${esc(t("enrollment"))}</dt><dd>${kz(p.enrollment)}</dd></div>
        </dl>
      </article>`
    ).join("")}</div>
  </section>

  <section class="block alt">
    <h2>${esc(t("why.title"))}</h2>
    <div class="why">${[1, 2, 3, 4, 5, 6]
      .map(
        (n) => `
      <article class="why-card">
        <div class="why-head">
          <span class="why-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${WHY_ICONS[n]}</svg></span>
          <span class="why-num">0${n}</span>
        </div>
        <h3>${esc(t("why." + n))}</h3>
        <p>${esc(t(`why.${n}.d`))}</p>
      </article>`
      )
      .join("")}</div>
  </section>

  <section class="band">
    <h2>${esc(t("cta.band"))}</h2>
    <div class="band-actions">${WhatsApp(true)}${TikTok(true)}</div>
  </section>`;
}

function viewLogin() {
  const f = S.login;
  return `
  <section class="auth">
    <h1>${esc(t("login.title"))}</h1>
    ${f.err ? `<p class="err">${esc(t(f.err))}</p>` : ""}
    <form data-form="login">
      <label>${esc(t("email"))}<input type="email" ${bind("login.email")} value="${esc(f.email)}" required></label>
      <label>${esc(t("password"))}<input type="password" ${bind("login.password")} value="${esc(f.password)}" required minlength="6"></label>
      <div class="row-tight mb-sm">
        <button class="btn navy">${esc(t("nav.login"))}</button>
        <a class="auth-link" href="#/forgot-password">${esc(t("login.forgot"))}</a>
      </div>
    </form>
    <p class="hint">${esc(t("login.demo"))}</p>
  </section>`;
}

function viewRegister() {
  const f = S.reg;
  return `
  <section class="auth">
    <h1>${esc(t("reg.title"))}</h1>
    ${f.msg ? `<p class="${f.msg === "reg.ok" ? "ok" : "err"}">${esc(t(f.msg))}</p>` : ""}
    <form data-form="register">
      <label>${esc(t("name"))}<input ${bind("reg.name")} value="${esc(f.name)}" required></label>
      <label>${esc(t("email"))}<input type="email" ${bind("reg.email")} value="${esc(f.email)}" required></label>
      <label>${esc(t("phone"))}<input type="tel" ${bind("reg.phone")} value="${esc(f.phone)}" required></label>
      <label>${esc(t("password"))}<input type="password" ${bind("reg.password")} value="${esc(f.password)}" required minlength="6"></label>
      <button class="btn navy">${esc(t("nav.register"))}</button>
    </form>
  </section>`;
}

function viewForgot() {
  const f = S.forgot;
  return `
  <section class="auth">
    <h1>${esc(t("forgot.title"))}</h1>
    <p class="muted">${esc(t("forgot.sub"))}</p>
    ${f.status ? `<p class="${f.status.type}">${esc(t(f.status.key))}</p>` : ""}
    ${
      f.step === 1
        ? `<form data-form="forgot-send">
            <label>${esc(t("email"))}<input type="email" ${bind("forgot.email")} value="${esc(f.email)}" required></label>
            <div class="row-tight">
              <button class="btn navy">${esc(t("forgot.sendCode"))}</button>
              <a class="auth-link" href="#/login">${esc(t("forgot.backLogin"))}</a>
            </div>
          </form>`
        : `<form data-form="forgot-reset">
            ${f.devCode ? `<div class="code-box"><small>${esc(t("forgot.demoCode"))}:</small> <strong>${esc(f.devCode)}</strong></div>` : ""}
            <label>${esc(t("forgot.code"))}<input ${bind("forgot.code")} value="${esc(f.code)}" required></label>
            <label>${esc(t("forgot.newPass"))}<input type="password" ${bind("forgot.newPassword")} value="${esc(f.newPassword)}" required minlength="6"></label>
            <label>${esc(t("forgot.confirmPass"))}<input type="password" ${bind("forgot.confirmPassword")} value="${esc(f.confirmPassword)}" required minlength="6"></label>
            <div class="row-tight">
              <button class="btn navy">${esc(t("forgot.submit"))}</button>
              <a class="auth-link" href="#/login">${esc(t("forgot.backLogin"))}</a>
            </div>
          </form>`
    }
  </section>`;
}

/* =========================================================
   VIEWS — área privada
   ========================================================= */
function viewOverview(user) {
  const mine = db.requests.filter((r) => (user.role === "tutor" ? same(r.tutorId, user.id) : user.role === "parent" ? same(r.parentId, user.id) : true));
  const myPayments = user.role === "parent" ? db.payments.filter((p) => same(p.parentId, user.id)) : [];
  const due = myPayments.filter((p) => p.status === "due" || p.status === "rejected").reduce((s, p) => s + Number(p.amount || 0), 0);
  const toReview = db.payments.filter((p) => p.status === "submitted");
  const pending = db.requests.filter((r) => r.status === "pending");
  const activeTutor = mine.filter((r) => r.status === "active");

  const stats = {
    parent: [["stat.children", db.children.filter((c) => same(c.parentId, user.id)).length], ["stat.requests", mine.length], ["stat.due", kz(due)]],
    tutor: [["stat.tutors", activeTutor.length], ["stat.sessions", db.sessions.filter((s) => same(s.tutorId, user.id)).length]],
    admin: [["stat.pending", pending.length], ["stat.payReview", toReview.length], ["stat.active", mine.filter((r) => r.status === "active").length], ["stat.requests", mine.length]],
  }[user.role];

  const childOf = (p) => find("children", p.childId || find("requests", p.requestId)?.childId)?.name || "—";
  const cancelledMine = user.role === "parent" ? (db.cancellations || []).filter((c) => same(c.parentId, user.id)).slice(0, 5) : [];
  let h = `<h1>${esc(t("hello"))}, ${esc(user.name)}</h1>
    <div class="stats">${stats.map(([k, v]) => `<div class="stat"><strong>${esc(v)}</strong><span>${esc(t(k))}</span></div>`).join("")}</div>`;

  if (user.role === "admin") {
    h += `<section class="card mt-lg">
      <div class="modal-head"><h3>${esc(t("dash.adminPendingTitle"))}</h3><a class="btn navy sm" href="#/app/requests">${esc(t("dash.goRequests"))}</a></div>
      ${
        pending.length === 0
          ? Empty()
          : `<table><thead><tr><th>${esc(t("tbl.child"))}</th><th>${esc(t("tbl.parent"))}</th><th>${esc(t("tbl.plan"))}</th><th>${esc(t("tbl.schedule"))}</th></tr></thead><tbody>
          ${pending
            .slice(0, 5)
            .map(
              (r) => `<tr><td><b>${esc(find("children", r.childId)?.name || "—")}</b></td><td>${esc(find("users", r.parentId)?.name || "—")}</td><td>${esc(t("plan." + r.planId))}</td><td>${esc(slot(r))}</td></tr>`
            )
            .join("")}</tbody></table>`
      }</section>
      <section class="card mt-lg">
      <div class="modal-head"><h3>${esc(t("dash.adminPayTitle"))}</h3><a class="btn navy sm" href="#/app/payments">${esc(t("dash.goPayments"))}</a></div>
      ${
        toReview.length === 0
          ? Empty()
          : `<table><thead><tr><th>${esc(t("tbl.child"))}</th><th>${esc(t("tbl.parent"))}</th><th>${esc(t("tbl.type"))}</th><th>${esc(t("tbl.amount"))}</th><th>${esc(t("tbl.status"))}</th></tr></thead><tbody>
          ${toReview
            .slice(0, 5)
            .map(
              (p) => `<tr><td><b>${esc(childOf(p))}</b></td><td>${esc(find("users", p.parentId)?.name || "—")}</td><td>${esc(t("pay.type." + p.type))}${p.month ? ` (${esc(p.month)})` : ""}</td><td>${kz(p.paidAmount ?? p.amount)}</td><td>${Badge(p.status, "pay")}</td></tr>`
            )
            .join("")}</tbody></table>`
      }</section>`;
  }

  if (user.role === "tutor") {
    h += `<section class="card mt-lg">
      <div class="modal-head"><h3>${esc(t("dash.tutorStudentsTitle"))}</h3><a class="btn navy sm" href="#/app/calendar">${esc(t("dash.goCalendar"))}</a></div>
      ${
        activeTutor.length === 0
          ? Empty()
          : `<table><thead><tr><th>${esc(t("tbl.child"))}</th><th>${esc(t("tbl.plan"))}</th><th>${esc(t("tbl.schedule"))}</th><th>${esc(t("tbl.address"))}</th></tr></thead><tbody>
          ${activeTutor
            .slice(0, 5)
            .map((r) => `<tr><td><b>${esc(find("children", r.childId)?.name || "—")}</b></td><td>${esc(t("plan." + r.planId))}</td><td>${esc(slot(r))}</td><td>${esc(r.address)}</td></tr>`)
            .join("")}</tbody></table>`
      }</section>`;
  }

  if (user.role === "parent") {
    h += `<section class="card mt-lg">
      <div class="modal-head"><h3>${esc(t("dash.paymentsTitle"))}</h3><a class="btn navy sm" href="#/app/payments">${esc(t("dash.goPayments"))}</a></div>
      ${
        myPayments.length === 0
          ? Empty()
          : `<table><thead><tr><th>${esc(t("tbl.child"))}</th><th>${esc(t("tbl.type"))}</th><th>${esc(t("tbl.amount"))}</th><th>${esc(t("tbl.status"))}</th><th></th></tr></thead><tbody>
          ${[...myPayments]
            .reverse()
            .slice(0, 5)
            .map(
              (p) => `<tr><td><b>${esc(childOf(p))}</b></td><td>${esc(t("pay.type." + p.type))}${p.month ? ` (${esc(p.month)})` : ""}</td><td>${kz(p.paidAmount ?? p.amount)}</td><td>${Badge(p.status, "pay")}</td>
              <td>${p.status === "due" || p.status === "rejected" ? `<a class="btn gold sm" href="#/app/payments?pay=${esc(p.id)}">${esc(t("dash.payNow"))}</a>` : ""}</td></tr>`
            )
            .join("")}</tbody></table>`
      }</section>`;
  }

  if (cancelledMine.length) {
    h += `<section class="card mt-lg"><h3>${esc(t("cal.parentAlert"))}</h3><ul class="notice-list">
      ${cancelledMine
        .map(
          (c) => `<li><b>${esc(find("children", c.childId)?.name)}</b> · ${esc(c.date)} (${esc(c.time)}) — <span class="err">${esc(t("cal.cancelled"))}</span>${c.reason ? `<span class="muted"> · ${esc(c.reason)}</span>` : ""}</li>`
        )
        .join("")}</ul></section>`;
  }
  return h;
}

/* ---------- Filhos (CRUD) ---------- */
function viewChildren(user) {
  const f = S.child;
  const mine = db.children.filter((c) => same(c.parentId, user.id));
  return `
  <h1>${esc(t("m.children"))}</h1>
  ${f.err ? `<p class="err">${esc(t(f.err))}</p>` : ""}
  <form class="row" data-form="child">
    <input placeholder="${esc(t("name"))}" ${bind("child.name")} value="${esc(f.name)}" required>
    <input type="number" min="3" max="19" placeholder="${esc(t("child.age"))}" ${bind("child.age")} value="${esc(f.age)}" required>
    <input placeholder="${esc(t("child.year"))}" ${bind("child.year")} value="${esc(f.year)}" required>
    <button class="btn navy">${esc(f.editingId ? t("act.save") : t("child.add"))}</button>
    ${f.editingId ? `<button type="button" class="btn outline sm" data-act="child-cancel">${esc(t("act.cancel"))}</button>` : ""}
  </form>
  ${
    mine.length === 0
      ? Empty()
      : `<table><tbody>${mine
          .map(
            (c) => `<tr><td><b>${esc(c.name)}</b></td><td>${esc(c.age)}</td><td>${esc(t("child.year"))}: ${esc(c.year)}</td>
            <td><div class="row-tight">
              <button type="button" class="btn outline sm" data-act="child-edit" data-id="${esc(c.id)}">${esc(t("act.edit"))}</button>
              <button type="button" class="btn red sm" data-act="child-delete" data-id="${esc(c.id)}">${esc(t("act.delete"))}</button>
            </div></td></tr>`
          )
          .join("")}</tbody></table>`
  }`;
}

/* ---------- Inscrição (CRUD de pedidos) ---------- */
function enrollDefault(user) {
  const kids = db.children.filter((c) => same(c.parentId, user.id));
  return { childId: kids[0]?.id || "", planId: "primary", subjects: [], days: [], time: TIMES[0], address: "", editingId: null, err: "" };
}
function viewEnroll(user) {
  if (!S.enroll) S.enroll = enrollDefault(user);
  const f = S.enroll;
  const kids = db.children.filter((c) => same(c.parentId, user.id));
  const activeChildId = f.childId || kids[0]?.id || "";
  const plan = PLANS.find((p) => p.id === f.planId);
  const mine = db.requests.filter((r) => same(r.parentId, user.id));
  const dis = f.editingId ? " disabled" : "";
  let h = `<h1>${esc(t("enroll.title"))}</h1>`;
  if (kids.length === 0) h += `<p class="err">${esc(t("enroll.noChild"))}</p>`;
  else {
    h += `<form class="stack" data-form="enroll">
      ${f.err ? `<p class="err">${esc(t(f.err))}</p>` : ""}
      <label>${esc(t("enroll.child"))}<select data-d="enroll.childId"${dis}>${kids.map((c) => opt(c.id, c.name, same(c.id, activeChildId))).join("")}</select></label>
      <label>${esc(t("enroll.plan"))}<select data-d="enroll.planId" data-re="1" data-reset-subjects="1"${dis}>${PLANS.map((p) => opt(p.id, `${t("plan." + p.id)} — ${kz(p.monthly)}`, p.id === f.planId)).join("")}</select></label>
      ${
        plan.minSubjects > 0
          ? `<fieldset><legend>${esc(t("enroll.subjects"))}</legend>${plan.subjects
              .map((s) => `<label class="chk"><input type="checkbox" data-d="enroll.subjects" data-arr="${s}"${f.subjects.includes(s) ? " checked" : ""}>${esc(t("subj." + s))}</label>`)
              .join("")}</fieldset>`
          : ""
      }
      <fieldset><legend>${esc(t("enroll.days"))}</legend>${DAYS.map(
        (d) => `<label class="chk"><input type="checkbox" data-d="enroll.days" data-arr="${d}"${f.days.includes(d) ? " checked" : ""}>${esc(t("day." + d))}</label>`
      ).join("")}</fieldset>
      <label>${esc(t("enroll.time"))}<select data-d="enroll.time">${TIMES.map((x) => opt(x, x, x === f.time)).join("")}</select></label>
      <label>${esc(t("enroll.address"))}<input data-d="enroll.address" value="${esc(f.address)}" required></label>
      <div class="row-tight">
        <button class="btn navy">${esc(f.editingId ? t("act.save") : t("enroll.send"))}</button>
        ${f.editingId ? `<button type="button" class="btn outline" data-act="enroll-cancel">${esc(t("act.cancel"))}</button>` : ""}
      </div>
    </form>`;
  }
  if (mine.length) {
    h += `<table><thead><tr><th>${esc(t("tbl.child"))}</th><th>${esc(t("tbl.plan"))}</th><th>${esc(t("tbl.schedule"))}</th><th>${esc(t("tbl.tutor"))}</th><th>${esc(t("tbl.status"))}</th><th></th></tr></thead><tbody>
    ${mine
      .map(
        (r) => `<tr><td>${esc(find("children", r.childId)?.name)}</td><td>${esc(t("plan." + r.planId))}</td><td>${esc(slot(r))}</td><td>${esc(find("users", r.tutorId)?.name || "—")}</td><td>${Badge(r.status)}</td>
        <td>${
          r.status === "pending"
            ? `<div class="row-tight"><button type="button" class="btn outline sm" data-act="enroll-edit" data-id="${esc(r.id)}">${esc(t("act.edit"))}</button>
               <button type="button" class="btn red sm" data-act="enroll-delete" data-id="${esc(r.id)}">${esc(t("act.delete"))}</button></div>`
            : ""
        }</td></tr>`
      )
      .join("")}</tbody></table>`;
  }
  return h;
}

/* ---------- Pagamentos ---------- */
function payTargets(user) {
  const myRequests = db.requests.filter((r) => same(r.parentId, user.id));
  const myChildren = db.children.filter((c) => same(c.parentId, user.id));
  return myRequests.length
    ? myRequests.map((r) => ({ value: `req:${r.id}`, requestId: r.id, childId: r.childId, planId: r.planId, label: `${find("children", r.childId)?.name || "—"} — ${t("plan." + r.planId)}` }))
    : myChildren.map((c) => ({ value: `child:${c.id}`, requestId: "", childId: c.id, planId: "primary", label: c.name }));
}
const expectedFor = (requestId, type) => {
  const plan = PLANS.find((pl) => pl.id === find("requests", requestId)?.planId);
  return plan ? (type === "enrollment" ? plan.enrollment : plan.monthly) : 0;
};
function payFormFrom(p) {
  return {
    target: p.requestId ? `req:${p.requestId}` : `child:${p.childId || ""}`,
    requestId: p.requestId || "",
    childId: p.childId || find("requests", p.requestId)?.childId || "",
    type: p.type,
    paidAmount: p.paidAmount ?? p.amount,
    month: p.month || currentMonth(),
    ref: p.ref || "",
    proof: p.proof || null,
  };
}
function payFormDefault(user) {
  const first = payTargets(user)[0];
  const plan = PLANS.find((pl) => pl.id === first?.planId);
  return { target: first?.value || "", requestId: first?.requestId || "", childId: first?.childId || "", type: "monthly", paidAmount: plan?.monthly || 40000, month: currentMonth(), ref: "", proof: null };
}
function visiblePayments(user) {
  const P = S.pay;
  return db.payments
    .filter((p) => user.role === "admin" || same(p.parentId, user.id))
    .filter((p) => (P.filterStatus === "all" || p.status === P.filterStatus) && (!P.filterMonth || p.month === P.filterMonth));
}
const sumBy = (list, statuses) => list.filter((p) => statuses.includes(p.status)).reduce((s, p) => s + Number(p.paidAmount ?? p.amount ?? 0), 0);

function payRow(p, user) {
  const req = find("requests", p.requestId);
  const childName = find("children", p.childId || req?.childId)?.name || "—";
  const parentName = find("users", p.parentId)?.name || "—";
  const differs = p.paidAmount != null && p.paidAmount !== p.amount;
  let actionsCell = "";
  if (user.role === "parent" && (p.status === "due" || p.status === "rejected")) {
    actionsCell = `<button type="button" class="btn navy sm" data-act="pay-start" data-id="${esc(p.id)}">${esc(p.status === "rejected" ? t("pay.resend") : t("pay.send"))}</button>`;
  }
  if (user.role === "admin" && p.status !== "paid") {
    actionsCell = `<div class="stack-xs"><div class="row-tight">
      <button type="button" class="btn green sm" data-act="pay-approve" data-id="${esc(p.id)}">${esc(t("pay.confirm"))}</button>
      ${p.status !== "rejected" ? `<button type="button" class="btn red sm" data-act="pay-reject-toggle" data-id="${esc(p.id)}">${esc(t("pay.reject"))}</button>` : ""}
      <button type="button" class="btn outline sm" data-act="pay-delete" data-id="${esc(p.id)}">${esc(t("act.delete"))}</button></div>
      ${
        same(S.pay.rejecting, p.id)
          ? `<form class="reject-box" data-form="pay-reject" data-id="${esc(p.id)}"><input placeholder="${esc(t("pay.rejectReason"))}" data-d="pay.reason" value="${esc(S.pay.reason)}" required><button class="btn red sm">${esc(t("pay.reject"))}</button></form>`
          : ""
      }</div>`;
  }
  return `<tr>
    <td><b>${esc(childName)}</b>${req ? `<br><small class="muted">${esc(t("plan." + req.planId))}</small>` : ""}</td>
    ${user.role === "admin" ? `<td>${esc(parentName)}</td>` : ""}
    <td>${esc(t("pay.type." + p.type))}${p.month ? `<br><small class="muted">${esc(p.month)}</small>` : ""}</td>
    <td><b>${kz(p.paidAmount ?? p.amount)}</b>${differs ? `<br><small class="muted">${esc(t("pay.expected"))}: ${kz(p.amount)}</small>` : ""}</td>
    <td>${Badge(p.status, "pay")}${p.ref ? `<br><small class="muted">#${esc(p.ref)}</small>` : ""}${p.status === "rejected" && p.rejectionReason ? `<br><small class="err">${esc(p.rejectionReason)}</small>` : ""}</td>
    <td>${p.proof ? `<button type="button" class="btn outline sm" data-act="pay-proof" data-id="${esc(p.id)}">${esc(t("pay.viewProof"))}</button>` : `<small class="muted">${esc(t("pay.noProof"))}</small>`}</td>
    <td>${actionsCell}</td></tr>`;
}

function proofModal() {
  const pv = S.pay.preview;
  if (!pv) return "";
  const p = find("payments", pv);
  if (!p || !p.proof) return "";
  const req = find("requests", p.requestId);
  const studentName = find("children", p.childId || req?.childId)?.name || "—";
  const parentName = find("users", p.parentId)?.name || "";
  const isPdf = p.proof.type === "application/pdf" || (p.proof.name || "").toLowerCase().endsWith(".pdf");
  return `<div class="modal-backdrop" role="dialog" aria-modal="true" data-act="modal-backdrop" data-modal="proof">
    <div class="modal modal-lg">
      <div class="modal-head"><h3>${esc(t("pay.proof"))} — ${esc(studentName)}</h3><button type="button" class="btn sm outline" data-act="proof-close">${esc(t("cal.close"))}</button></div>
      <p class="muted">${parentName ? `<b>${esc(t("tbl.parent"))}:</b> ${esc(parentName)} · ` : ""}<b>${esc(t("tbl.month"))}:</b> ${esc(p.month || "—")} · <b>${esc(t("pay.declared"))}:</b> ${kz(p.paidAmount ?? p.amount)}${
    p.paidAmount != null && p.paidAmount !== p.amount ? ` (${esc(t("pay.expected"))}: ${kz(p.amount)})` : ""
  }</p>
      <div class="proof-box">${
        isPdf
          ? `<iframe class="proof-frame" src="${esc(p.proof.dataUrl)}" title="${esc(p.proof.name || "PDF")}"></iframe>`
          : `<img class="proof-img" src="${esc(p.proof.dataUrl)}" alt="${esc(p.proof.name || "Comprovativo")}">`
      }</div>
      <div class="actions"><a class="btn navy sm" href="${esc(p.proof.dataUrl)}" download="${esc(p.proof.name || "comprovativo")}">${esc(t("pay.downloadProof"))} (${esc(p.proof.name)})</a></div>
    </div></div>`;
}

function viewPayments(user, query) {
  const P = S.pay;
  // ligação directa  #/app/payments?pay=<id>
  if (user.role === "parent" && query.pay && P.initFor !== query.pay) {
    P.initFor = query.pay;
    const p = db.payments.find((x) => same(x.id, query.pay) && same(x.parentId, user.id));
    if (p) {
      P.editingId = p.id;
      P.form = payFormFrom(p);
    }
  }
  const targets = payTargets(user);
  if (user.role === "parent" && !P.form && targets.length) P.form = payFormDefault(user);
  const list = visiblePayments(user);
  const form = P.form;
  let h = `<h1>${esc(t("m.payments"))}</h1>`;

  if (user.role === "parent") {
    if (targets.length === 0) {
      h += `<section class="card stack"><p class="err">${esc(t("pay.noChildYet"))}</p><a class="btn navy sm" href="#/app/children">${esc(t("m.children"))}</a></section>`;
    } else {
      h += `<section class="card stack">
        <div class="modal-head"><h3>${esc(P.editingId ? t("pay.payingFor") : t("pay.newTitle"))}</h3>${P.editingId ? `<button type="button" class="btn outline sm" data-act="pay-cancel">${esc(t("pay.cancelEdit"))}</button>` : ""}</div>
        ${P.msg ? `<p class="${P.msg.type}">${esc(t(P.msg.key))}</p>` : ""}
        <form data-form="pay">
          <label>${esc(t("pay.enrollment"))}<select data-d="pay.form.target" data-act-change="pay-target"${P.editingId ? " disabled" : ""} required>${targets.map((o) => opt(o.value, o.label, o.value === form.target)).join("")}</select></label>
          <div class="row">
            <label style="flex:1">${esc(t("tbl.type"))}<select data-d="pay.form.type" data-act-change="pay-type"${P.editingId ? " disabled" : ""}>${opt("monthly", t("pay.type.monthly"), form.type === "monthly")}${opt("enrollment", t("pay.type.enrollment"), form.type === "enrollment")}</select></label>
            <label style="flex:1">${esc(t("pay.month"))}<input type="month" data-d="pay.form.month" value="${esc(form.month)}" required></label>
          </div>
          <div class="row">
            <label style="flex:1">${esc(t("pay.amountPaid"))}<input type="number" min="1" step="1" data-d="pay.form.paidAmount" value="${esc(form.paidAmount)}" required></label>
            <label style="flex:1">${esc(t("pay.ref"))}<input data-d="pay.form.ref" value="${esc(form.ref)}" placeholder="TRF-..."></label>
          </div>
          <label>${esc(t("pay.proof"))}<input type="file" id="proofFile" accept="image/jpeg,image/png,image/webp,application/pdf,.pdf">
            <small class="hint">${esc(t("pay.proofHint"))}</small>
            ${form.proof ? `<div class="file-chip"><span>${esc(form.proof.name)}${form.proof.size ? ` (${Math.round(form.proof.size / 1024)} KB)` : ""}</span></div>` : ""}
          </label>
          <button class="btn navy">${esc(t("pay.send"))}</button>
        </form></section>`;
    }
  }

  if (user.role === "admin") {
    h += `<div class="stats mb-md">
      <div class="stat"><strong>${kz(sumBy(list, ["paid"]))}</strong><span>${esc(t("pay.summaryPaid"))}</span></div>
      <div class="stat"><strong>${kz(sumBy(list, ["submitted"]))}</strong><span>${esc(t("pay.summaryReview"))}</span></div>
      <div class="stat"><strong>${kz(sumBy(list, ["due", "rejected"]))}</strong><span>${esc(t("pay.summaryDue"))}</span></div></div>
      <div class="row card filter-bar">
        <select data-d="pay.filterStatus" data-re="1" aria-label="${esc(t("pay.filterStatus"))}">
          ${opt("all", `${t("pay.filterStatus")}: ${t("pay.all")}`, P.filterStatus === "all")}
          ${["submitted", "paid", "due", "rejected"].map((s) => opt(s, t("pay." + s), P.filterStatus === s)).join("")}
        </select>
        <input type="month" data-d="pay.filterMonth" data-re="1" value="${esc(P.filterMonth)}" aria-label="${esc(t("pay.filterMonth"))}">
        ${P.filterMonth ? `<button type="button" class="btn outline sm" data-act="pay-clear-month">${esc(t("pay.all"))}</button>` : ""}
        <button type="button" class="btn green sm" data-act="export-excel"${list.length === 0 ? " disabled" : ""}>${esc(t("pay.exportExcel"))}</button>
        <button type="button" class="btn navy sm" data-act="export-pdf"${list.length === 0 ? " disabled" : ""}>${esc(t("pay.exportPdf"))}</button>
      </div>`;
  }

  if (list.length === 0) h += Empty();
  else {
    h += `<table><thead><tr><th>${esc(t("tbl.child"))}</th>${user.role === "admin" ? `<th>${esc(t("tbl.parent"))}</th>` : ""}<th>${esc(t("tbl.type"))}</th><th>${esc(t("tbl.amount"))}</th><th>${esc(t("tbl.status"))}</th><th>${esc(t("tbl.proof"))}</th><th></th></tr></thead>
      <tbody>${[...list].reverse().map((p) => payRow(p, user)).join("")}</tbody></table>`;
  }
  return h + proofModal();
}

/* exportação (Excel e PDF) — usa as bibliotecas locais em /libs */
function reportRows(user) {
  return visiblePayments(user).map((p) => {
    const req = find("requests", p.requestId);
    return {
      child: find("children", p.childId || req?.childId)?.name || "—",
      parent: find("users", p.parentId)?.name || "—",
      plan: req ? t("plan." + req.planId) : "—",
      type: t("pay.type." + p.type),
      month: p.month || "—",
      expected: p.amount,
      declared: p.paidAmount ?? p.amount,
      ref: p.ref || "—",
      status: t("pay." + p.status),
      proof: p.proof ? p.proof.name : t("pay.noProof"),
    };
  });
}
function exportExcel(user) {
  if (!window.XLSX) return alert("Biblioteca XLSX não carregada (libs/xlsx.full.min.js).");
  const rows = reportRows(user).map((r) => ({
    [t("tbl.child")]: r.child,
    [t("tbl.parent")]: r.parent,
    [t("tbl.plan")]: r.plan,
    [t("tbl.type")]: r.type,
    [t("tbl.month")]: r.month,
    [`${t("pay.expected")} (Kz)`]: r.expected,
    [`${t("pay.declared")} (Kz)`]: r.declared,
    [t("pay.ref")]: r.ref,
    [t("tbl.status")]: r.status,
    [t("tbl.proof")]: r.proof,
  }));
  const ws = XLSX.utils.json_to_sheet(rows);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Pagamentos");
  XLSX.writeFile(wb, `academia-luminar-pagamentos-${S.pay.filterMonth || "todos"}.xlsx`);
}
function exportPdf(user) {
  if (!window.jspdf) return alert("Biblioteca jsPDF não carregada (libs/jspdf.umd.min.js).");
  const { jsPDF } = window.jspdf;
  const list = visiblePayments(user);
  const doc = new jsPDF({ orientation: "landscape" });
  doc.setFillColor(11, 31, 75);
  doc.rect(0, 0, doc.internal.pageSize.getWidth(), 24, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(16);
  doc.text("Academia Luminar", 14, 11);
  doc.setFontSize(10);
  doc.text(`${t("m.payments")} — ${new Date().toLocaleDateString(getLang() === "pt" ? "pt-PT" : "en-US")}`, 14, 18);
  doc.setTextColor(28, 37, 64);
  doc.text(`${t("pay.summaryPaid")}: ${kz(sumBy(list, ["paid"]))}   |   ${t("pay.summaryReview")}: ${kz(sumBy(list, ["submitted"]))}   |   ${t("pay.summaryDue")}: ${kz(sumBy(list, ["due", "rejected"]))}`, 14, 32);
  const rows = reportRows(user);
  const opts = {
    startY: 38,
    head: [[t("tbl.child"), t("tbl.parent"), t("tbl.plan"), t("tbl.type"), t("tbl.month"), t("pay.expected"), t("pay.declared"), t("tbl.status")]],
    body: rows.map((r) => [r.child, r.parent, r.plan, r.type, r.month, kz(r.expected), kz(r.declared), r.status]),
    headStyles: { fillColor: [11, 31, 75] },
    styles: { fontSize: 9 },
  };
  if (typeof doc.autoTable === "function") doc.autoTable(opts);
  else if (typeof window.autoTable === "function") window.autoTable(doc, opts);
  doc.save(`academia-luminar-pagamentos-${S.pay.filterMonth || "todos"}.pdf`);
}

/* ---------- Pedidos (admin) ---------- */
function viewRequests() {
  return `<h1>${esc(t("m.requests"))}</h1>${
    db.requests.length === 0
      ? `<p class="muted">${esc(t("empty"))}</p>`
      : `<table><thead><tr><th>${esc(t("tbl.child"))}</th><th>${esc(t("tbl.plan"))}</th><th>${esc(t("tbl.schedule"))}</th><th>${esc(t("tbl.status"))}</th></tr></thead><tbody>
    ${[...db.requests]
      .reverse()
      .map((r) => {
        const tutors = db.users.filter((u) => u.role === "tutor" && u.active !== false && (u.plans || []).includes(r.planId));
        return `<tr>
        <td><b>${esc(find("children", r.childId)?.name)}</b><br><small class="muted">${esc(find("users", r.parentId)?.name)}</small></td>
        <td>${esc(t("plan." + r.planId))}<br><small class="muted">${esc((r.subjects || []).map((s) => t("subj." + s)).join(", "))}</small></td>
        <td>${esc(slot(r))}<br><small class="muted">${esc(r.address)}</small></td>
        <td>${
          r.status === "pending"
            ? `<span class="row"><select id="tutor-${esc(r.id)}" data-act-change="pick-tutor" data-id="${esc(r.id)}"><option value="">${esc(t("pickTutor"))}</option>${tutors.map((u) => opt(u.id, u.name, false)).join("")}</select>
               <button class="btn green sm" id="approve-${esc(r.id)}" data-act="req-approve" data-id="${esc(r.id)}" disabled>${esc(t("approve"))}</button></span>`
            : `${Badge(r.status)} <small>${esc(find("users", r.tutorId)?.name || "")}</small>`
        }</td></tr>`;
      })
      .join("")}</tbody></table>`
  }`;
}

/* ---------- Professores (admin) ---------- */
function viewTutors() {
  const f = S.tutor;
  const tutors = db.users.filter((u) => u.role === "tutor");
  return `<h1>${esc(t("m.tutors"))}</h1>
  <form class="stack" data-form="tutor">
    ${f.msg ? `<p class="${f.msg === "tutor.created" ? "ok" : "err"}">${esc(t(f.msg))}</p>` : ""}
    <label>${esc(t("name"))}<input data-d="tutor.name" value="${esc(f.name)}" required></label>
    <label>${esc(t("email"))}<input type="email" data-d="tutor.email" value="${esc(f.email)}" required></label>
    <label>${esc(t("phone"))}<input type="tel" data-d="tutor.phone" value="${esc(f.phone)}" required></label>
    <label>${esc(t("tutor.temp"))}<input data-d="tutor.password" value="${esc(f.password)}" required minlength="6"></label>
    <fieldset><legend>${esc(t("tutor.plans"))}</legend>${PLANS.map(
      (p) => `<label class="chk"><input type="checkbox" data-d="tutor.plans" data-arr="${p.id}"${f.plans.includes(p.id) ? " checked" : ""}>${esc(t("plan." + p.id))}</label>`
    ).join("")}</fieldset>
    <button class="btn navy">${esc(t("tutor.add"))}</button>
  </form>
  <table><thead><tr><th>${esc(t("name"))}</th><th>${esc(t("tbl.contact"))}</th><th>${esc(t("tbl.plans"))}</th><th>${esc(t("tbl.status"))}</th><th></th></tr></thead><tbody>
  ${tutors
    .map(
      (u) => `<tr><td><b>${esc(u.name)}</b></td><td>${esc(u.email)}<br><small class="muted">${esc(u.phone)}</small></td>
      <td>${esc((u.plans || []).map((p) => t("plan." + p)).join(", "))}</td><td>${Badge(u.active === false ? "inactive" : "active")}</td>
      <td><button class="btn navy sm" data-act="tutor-toggle" data-id="${esc(u.id)}">${esc(u.active === false ? t("tutor.activate") : t("tutor.deactivate"))}</button></td></tr>`
    )
    .join("")}</tbody></table>`;
}

/* ---------- Alunos / Aulas (professor) ---------- */
const myStudents = (user) => db.requests.filter((r) => same(r.tutorId, user.id) && r.status === "active");

function viewStudents(user) {
  const list = myStudents(user);
  return `<h1>${esc(t("m.students"))}</h1>${
    list.length === 0
      ? Empty()
      : `<table><thead><tr><th>${esc(t("tbl.child"))}</th><th>${esc(t("tbl.plan"))}</th><th>${esc(t("tbl.schedule"))}</th><th>${esc(t("tbl.address"))}</th></tr></thead><tbody>
    ${list.map((r) => `<tr><td>${esc(find("children", r.childId)?.name)}</td><td>${esc(t("plan." + r.planId))}</td><td>${esc(slot(r))}</td><td>${esc(r.address)}</td></tr>`).join("")}</tbody></table>`
  }`;
}

function viewSessions(user) {
  const f = S.ses;
  const students = myStudents(user);
  const mine = db.sessions.filter((s) => same(s.tutorId, user.id));
  const name = (reqId) => find("children", find("requests", reqId)?.childId)?.name;
  return `<h1>${esc(t("m.sessions"))}</h1>
  <form class="stack" data-form="session">
    <label>${esc(t("ses.student"))}<select data-d="ses.requestId" required><option value=""></option>${students.map((r) => opt(r.id, name(r.id), same(r.id, f.requestId))).join("")}</select></label>
    <label>${esc(t("tbl.date"))}<input type="date" data-d="ses.date" value="${esc(f.date)}" required></label>
    <label>${esc(t("ses.note"))}<textarea data-d="ses.note" required>${esc(f.note)}</textarea></label>
    <button class="btn navy">${esc(t("ses.add"))}</button>
  </form>
  ${
    mine.length
      ? `<table><thead><tr><th>${esc(t("tbl.date"))}</th><th>${esc(t("ses.student"))}</th><th>${esc(t("tbl.note"))}</th><th></th></tr></thead><tbody>
    ${mine.map((s) => `<tr><td>${esc(s.date)}</td><td>${esc(name(s.requestId))}</td><td>${esc(s.note)}</td><td><button type="button" class="btn red sm" data-act="session-delete" data-id="${esc(s.id)}">${esc(t("act.delete"))}</button></td></tr>`).join("")}</tbody></table>`
      : ""
  }`;
}

/* ---------- Calendário semanal (professor) ---------- */
function waMessage(m, user) {
  const [y, mo, d] = m.dateStr.split("-");
  const niceDate = `${d}/${mo}/${y}`;
  const range = `${m.req.time} – ${endTime(m.req.time)}`;
  if (getLang() === "pt") {
    return `Olá ${m.parent?.name || ""}, informamos pela Academia Luminar que a aula de ${m.childName} marcada para ${niceDate} às ${range} (${m.req.address}) foi cancelada pelo professor ${user.name}. Motivo: ${m.reason}. Entraremos em contacto para reagendar.`;
  }
  return `Hello ${m.parent?.name || ""}, Academia Luminar informs you that ${m.childName}'s lesson scheduled for ${niceDate} at ${range} (${m.req.address}) has been cancelled by tutor ${user.name}. Reason: ${m.reason}. We will reach out to reschedule.`;
}

function viewCalendar(user) {
  const C = S.cal;
  const students = myStudents(user);
  const locale = getLang() === "pt" ? "pt-PT" : "en-US";
  const fmtShort = (d) => d.toLocaleDateString(locale, { day: "2-digit", month: "short" });
  const weekEnd = addDays(C.weekStart, 6);
  const todayStr = isoDate(new Date());
  const cancellations = db.cancellations || [];

  const days = WEEK_DAYS.map((dayKey, idx) => {
    const dayDate = addDays(C.weekStart, idx);
    const dateStr = isoDate(dayDate);
    const lessons = students.filter((r) => r.days.includes(dayKey)).sort((a, b) => a.time.localeCompare(b.time));
    const cards = lessons
      .map((r) => {
        const child = find("children", r.childId);
        const parent = find("users", r.parentId);
        const c = cancellations.find((x) => same(x.requestId, r.id) && x.date === dateStr);
        return `<article class="cal-card${c ? " cancelled" : ""}">
          <div class="cal-time"><strong>${esc(r.time)} – ${esc(endTime(r.time))}</strong>${c ? `<span class="badge rejected">${esc(t("cal.cancelled"))}</span>` : ""}</div>
          <div class="cal-student">${esc(child?.name || "—")}</div>
          <small class="muted">${esc(t("plan." + r.planId))}${r.subjects?.length ? ` (${esc(r.subjects.map((s) => t("subj." + s)).join(", "))})` : ""}</small>
          <div class="cal-loc"><small><b>${esc(t("cal.location"))}:</b> ${esc(r.address)}</small></div>
          <div class="cal-parent"><small class="muted">${esc(parent?.name || "")}${parent?.phone ? ` · ${esc(parent.phone)}` : ""}</small></div>
          ${
            c
              ? `<div class="stack-xs mt-sm"><small class="err">${esc(c.reason)}</small><div class="row-tight">
                  <button type="button" class="btn green sm" data-act="cal-notify" data-id="${esc(r.id)}" data-date="${dateStr}">${esc(t("cal.notifyWa"))}</button>
                  <button type="button" class="btn outline sm" data-act="cal-restore" data-id="${esc(r.id)}" data-date="${dateStr}">${esc(t("cal.restore"))}</button></div></div>`
              : `<div class="mt-sm"><button type="button" class="btn red sm" data-act="cal-cancel" data-id="${esc(r.id)}" data-date="${dateStr}">${esc(t("cal.cancel"))}</button></div>`
          }
        </article>`;
      })
      .join("");
    return `<div class="cal-day${dateStr === todayStr ? " today" : ""}">
      <div class="cal-day-head"><b>${esc(t("day." + dayKey))}</b><span>${esc(fmtShort(dayDate))}</span></div>
      <div class="cal-day-body">${lessons.length === 0 ? `<p class="muted cal-empty">${esc(t("cal.noLessons"))}</p>` : cards}</div></div>`;
  }).join("");

  return `<h1>${esc(t("m.calendar"))}</h1>
  <div class="cal-bar card">
    <div class="row-tight">
      <button type="button" class="btn outline sm" data-act="cal-prev">← ${esc(t("cal.prev"))}</button>
      <button type="button" class="btn navy sm" data-act="cal-today">${esc(t("cal.today"))}</button>
      <button type="button" class="btn outline sm" data-act="cal-next">${esc(t("cal.next"))} →</button>
    </div>
    <strong class="cal-range">${esc(fmtShort(C.weekStart))} – ${esc(fmtShort(weekEnd))} ${weekEnd.getFullYear()}</strong>
  </div>
  <div class="cal-grid">${days}</div>
  ${calModal(user)}`;
}

function calModal(user) {
  const m = S.cal.modal;
  if (!m) return "";
  let body;
  if (!m.done) {
    body = `<form data-form="cal-cancel">
      <div class="chips mb-sm">${["cal.preset1", "cal.preset2", "cal.preset3", "cal.preset4"].map((k) => `<button type="button" class="chip-btn" data-act="cal-preset" data-k="${k}">${esc(t(k))}</button>`).join("")}</div>
      <label>${esc(t("cal.reason"))}<textarea id="cal-reason" data-d="cal.modal.reason" required>${esc(m.reason)}</textarea></label>
      <div class="row-tight"><button class="btn red">${esc(t("cal.confirmCancel"))}</button><button type="button" class="btn outline" data-act="cal-close">${esc(t("pay.cancelEdit"))}</button></div>
    </form>`;
  } else {
    const msg = waMessage(m, user);
    body = `<div><p class="ok">${esc(t("cal.cancelled"))}: ${esc(m.reason)}</p>
      <textarea readonly>${esc(msg)}</textarea>
      <div class="actions"><a class="btn green" href="${esc(waHref(m.parent?.phone, msg))}" target="_blank" rel="noopener noreferrer">${esc(t("cal.notifyWa"))}</a>
      <button type="button" class="btn navy" data-act="cal-copy">${esc(S.cal.copied ? t("cal.copied") : t("cal.copyMsg"))}</button></div></div>`;
  }
  return `<div class="modal-backdrop" role="dialog" aria-modal="true" data-act="modal-backdrop" data-modal="cal">
    <div class="modal">
      <div class="modal-head"><h3>${esc(t("cal.cancelTitle"))}</h3><button type="button" class="btn sm outline" data-act="cal-close">${esc(t("cal.close"))}</button></div>
      <p class="muted"><b>${esc(m.childName)}</b> · ${esc(m.dateStr)} (${esc(m.req.time)} – ${esc(endTime(m.req.time))})<br>
      <b>${esc(t("cal.location"))}:</b> ${esc(m.req.address)}<br>
      <b>${esc(t("tbl.parent"))}:</b> ${esc(m.parent?.name)} (${esc(m.parent?.phone || "—")})</p>
      ${body}
    </div></div>`;
}

/* =========================================================
   LAYOUTS + ROUTER
   ========================================================= */
const menus = {
  parent: [["/app", "m.dashboard"], ["/app/children", "m.children"], ["/app/enroll", "m.enroll"], ["/app/payments", "m.payments"]],
  tutor: [["/app", "m.dashboard"], ["/app/calendar", "m.calendar"], ["/app/students", "m.students"], ["/app/sessions", "m.sessions"]],
  admin: [["/app", "m.dashboard"], ["/app/requests", "m.requests"], ["/app/tutors", "m.tutors"], ["/app/payments", "m.payments"]],
};
// rota privada -> [funções, perfis permitidos]
const appRoutes = {
  "/app": [viewOverview, ["parent", "tutor", "admin"]],
  "/app/children": [viewChildren, ["parent"]],
  "/app/enroll": [viewEnroll, ["parent"]],
  "/app/payments": [viewPayments, ["parent", "admin"]],
  "/app/requests": [viewRequests, ["admin"]],
  "/app/tutors": [viewTutors, ["admin"]],
  "/app/calendar": [viewCalendar, ["tutor"]],
  "/app/students": [viewStudents, ["tutor"]],
  "/app/sessions": [viewSessions, ["tutor"]],
};
const publicRoutes = { "/": viewHome, "/login": viewLogin, "/register": viewRegister, "/forgot-password": viewForgot };

function parseHash() {
  const raw = location.hash.replace(/^#/, "") || "/";
  const [path, qs = ""] = raw.split("?");
  const query = {};
  qs.split("&").filter(Boolean).forEach((kv) => {
    const [k, v = ""] = kv.split("=");
    query[decodeURIComponent(k)] = decodeURIComponent(v);
  });
  return { path: path.replace(/\/+$/, "") || "/", query };
}
const go = (path) => {
  location.hash = "#" + path;
};

function publicLayout(inner, path, user) {
  const a = (p) => (path === p ? ' class="active"' : "");
  return `<header class="top">
      <a href="#/">${Logo()}</a>
      <nav>
        <a href="#/"${a("/")}>${esc(t("nav.home"))}</a>
        ${user ? `<a href="#/app">${esc(t("m.dashboard"))}</a>` : `<a href="#/login"${a("/login")}>${esc(t("nav.login"))}</a><a href="#/register" class="pill">${esc(t("nav.register"))}</a>`}
        ${LangSwitch()}
      </nav>
    </header>
    ${inner}
    <footer class="foot">${Logo(true)}<p>${esc(t("brand.tag"))} · © 2026 Academia Luminar · ${WHATSAPP_LABEL}</p></footer>`;
}

function appLayout(inner, path, user) {
  return `<div class="shell">
    <aside class="side">
      ${Logo(true)}
      <nav>${menus[user.role].map(([to, key]) => `<a href="#${to}"${path === to ? ' class="active"' : ""}>${esc(t(key))}</a>`).join("")}</nav>
      <div class="side-foot"><small>${esc(user.name)}</small>${LangSwitch()}<button class="link" type="button" data-act="logout">${esc(t("logout"))}</button></div>
    </aside>
    <main class="content">${inner}</main></div>`;
}

let lastPath = null;
function render() {
  const { path, query } = parseHash();
  const user = currentUser();
  if (path !== lastPath) {
    // ao mudar de página, limpar mensagens antigas
    if (lastPath !== null) {
      S.login.err = "";
      S.reg.msg = null;
      S.pay.msg = null;
      S.pay.preview = null;
      S.pay.rejecting = null;
      S.tutor.msg = null;
      S.cal.modal = null;
      if (!(path === "/app/payments" && query.pay)) S.pay.initFor = null;
    }
    lastPath = path;
    window.scrollTo(0, 0);
  }

  if (path in publicRoutes) {
    if (user && path !== "/") return go("/app");
    $app.innerHTML = publicLayout(publicRoutes[path](), path, user);
    document.title = "Academia Luminar";
    return;
  }
  if (path in appRoutes) {
    if (!user) return go("/login");
    const [view, roles] = appRoutes[path];
    if (!roles.includes(user.role)) return go("/app");
    $app.innerHTML = appLayout(view(user, query), path, user);
    document.title = "Academia Luminar";
    return;
  }
  go("/");
}

/* =========================================================
   EVENTOS (delegação) — cliques, formulários, campos
   ========================================================= */
document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-act]");
  if (!el) return;
  const act = el.dataset.act;
  const id = el.dataset.id;
  const user = currentUser();

  // clicar fora da caixa fecha o modal
  if (act === "modal-backdrop") {
    if (e.target !== el) return;
    if (el.dataset.modal === "proof") S.pay.preview = null;
    else S.cal.modal = null;
    return render();
  }

  switch (act) {
    case "lang":
      setLang(el.dataset.v);
      break;
    case "logout":
      actions.logout();
      resetState();
      return go("/");

    /* filhos */
    case "child-edit": {
      const c = find("children", id);
      S.child = { name: c.name, age: c.age, year: c.year, editingId: c.id, err: "" };
      break;
    }
    case "child-cancel":
      S.child = { name: "", age: "", year: "", editingId: null, err: "" };
      break;
    case "child-delete":
      actions.deleteChild(id);
      break;

    /* inscrição */
    case "enroll-edit": {
      const r = find("requests", id);
      S.enroll = { childId: r.childId, planId: r.planId, subjects: [...(r.subjects || [])], days: [...(r.days || [])], time: r.time, address: r.address, editingId: r.id, err: "" };
      break;
    }
    case "enroll-cancel":
      S.enroll = enrollDefault(user);
      break;
    case "enroll-delete":
      actions.deleteRequest(id);
      break;

    /* pagamentos */
    case "pay-start": {
      const p = find("payments", id);
      S.pay.editingId = p.id;
      S.pay.msg = null;
      S.pay.form = payFormFrom(p);
      render();
      return window.scrollTo({ top: 0, behavior: "smooth" });
    }
    case "pay-cancel":
      S.pay.editingId = null;
      S.pay.msg = null;
      S.pay.form = null;
      if (parseHash().query.pay) history.replaceState(null, "", "#/app/payments");
      break;
    case "pay-approve":
      actions.approvePayment(find("payments", id));
      break;
    case "pay-reject-toggle":
      S.pay.rejecting = same(S.pay.rejecting, id) ? null : id;
      S.pay.reason = "";
      break;
    case "pay-delete":
      actions.deletePayment(id);
      break;
    case "pay-proof":
      S.pay.preview = id;
      break;
    case "proof-close":
      S.pay.preview = null;
      break;
    case "pay-clear-month":
      S.pay.filterMonth = "";
      break;
    case "export-excel":
      return exportExcel(user);
    case "export-pdf":
      return exportPdf(user);

    /* pedidos / professores / aulas */
    case "req-approve": {
      const tutorId = document.getElementById("tutor-" + id).value;
      if (!tutorId) return;
      actions.approveRequest(find("requests", id), tutorId);
      break;
    }
    case "tutor-toggle":
      actions.toggleTutor(id);
      break;
    case "session-delete":
      actions.deleteSession(id);
      break;

    /* calendário */
    case "cal-prev":
      S.cal.weekStart = addDays(S.cal.weekStart, -7);
      break;
    case "cal-next":
      S.cal.weekStart = addDays(S.cal.weekStart, 7);
      break;
    case "cal-today":
      S.cal.weekStart = getMonday(new Date());
      break;
    case "cal-cancel":
    case "cal-notify": {
      const req = find("requests", id);
      const date = el.dataset.date;
      const existing = (db.cancellations || []).find((c) => same(c.requestId, id) && c.date === date);
      S.cal.copied = false;
      S.cal.modal = {
        req,
        dateStr: date,
        childName: find("children", req.childId)?.name || "—",
        parent: find("users", req.parentId),
        reason: act === "cal-notify" && existing ? existing.reason : t("cal.preset1"),
        done: act === "cal-notify",
      };
      break;
    }
    case "cal-restore":
      actions.restoreLesson(id, el.dataset.date);
      break;
    case "cal-preset":
      S.cal.modal.reason = t(el.dataset.k);
      break;
    case "cal-close":
      S.cal.modal = null;
      break;
    case "cal-copy": {
      const msg = waMessage(S.cal.modal, user);
      const done = () => {
        S.cal.copied = true;
        render();
      };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(msg).then(done, () => {});
      return;
    }
    default:
      return;
  }
  render();
});

// campos ligados ao rascunho S (data-d="caminho") e selects com efeitos extra
function onField(e) {
  const el = e.target;
  if (el.id === "proofFile") return;
  const path = el.dataset && el.dataset.d;
  if (!path) {
    if (e.type === "change" && el.dataset && el.dataset.actChange === "pick-tutor") {
      const btn = document.getElementById("approve-" + el.dataset.id);
      if (btn) btn.disabled = !el.value;
    }
    return;
  }
  if (el.type === "checkbox" && el.dataset.arr) {
    const arr = getPath(path);
    const v = el.dataset.arr;
    setPath(path, el.checked ? [...arr.filter((x) => x !== v), v] : arr.filter((x) => x !== v));
  } else {
    setPath(path, el.value);
  }
  if (e.type !== "change") return;
  const user = currentUser();
  if (path === "enroll.planId") S.enroll.subjects = [];
  if (el.dataset.actChange === "pay-target") {
    const o = payTargets(user).find((x) => x.value === el.value);
    const F = S.pay.form;
    F.requestId = o?.requestId || "";
    F.childId = o?.childId || "";
    const exp = o?.requestId ? expectedFor(o.requestId, F.type) : 0;
    if (exp) F.paidAmount = exp;
    return render();
  }
  if (el.dataset.actChange === "pay-type") {
    const F = S.pay.form;
    const exp = F.requestId ? expectedFor(F.requestId, F.type) : 0;
    if (exp) F.paidAmount = exp;
    return render();
  }
  if (el.dataset.actChange === "pick-tutor") {
    const btn = document.getElementById("approve-" + el.dataset.id);
    if (btn) btn.disabled = !el.value;
    return;
  }
  if (el.dataset.re) render();
}
document.addEventListener("input", onField);
document.addEventListener("change", (e) => {
  if (e.target.dataset && e.target.dataset.actChange === "pick-tutor") return onField(e);
  if (e.target.id === "proofFile") return handleFile(e.target);
  onField(e);
});

function handleFile(input) {
  const file = input.files && input.files[0];
  if (!file) return;
  const ok = file.type.startsWith("image/") || file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
  if (!ok || file.size > MAX_FILE_BYTES) {
    S.pay.msg = { type: "err", key: "pay.errFile" };
    input.value = "";
    return render();
  }
  const reader = new FileReader();
  reader.onload = () => {
    S.pay.msg = null;
    S.pay.form.proof = { name: file.name, type: file.type || "application/pdf", size: file.size, dataUrl: reader.result };
    render();
  };
  reader.readAsDataURL(file);
}

document.addEventListener("submit", (e) => {
  const form = e.target.closest("form[data-form]");
  if (!form) return;
  e.preventDefault();
  const name = form.dataset.form;
  const user = currentUser();

  switch (name) {
    case "login": {
      const f = S.login;
      const res = actions.login(f.email.trim(), f.password);
      if (res === "ok") {
        S.login = { email: "", password: "", err: "" };
        resetState();
        return go("/app");
      }
      f.err = res === "inactive" ? "login.inactive" : "login.err";
      break;
    }
    case "register": {
      const f = S.reg;
      const ok = actions.register({ name: f.name.trim(), email: f.email.trim(), phone: f.phone, password: f.password });
      f.msg = ok ? "reg.ok" : "reg.exists";
      if (ok) {
        S.reg = { name: "", email: "", phone: "", password: "", msg: "reg.ok" };
        setTimeout(() => go("/login"), 1200);
      }
      break;
    }
    case "forgot-send": {
      const f = S.forgot;
      try {
        f.devCode = actions.requestPasswordReset(f.email);
        f.step = 2;
        f.status = { type: "ok", key: "forgot.codeSent" };
      } catch (err) {
        f.status = { type: "err", key: err.message };
      }
      break;
    }
    case "forgot-reset": {
      const f = S.forgot;
      if (f.newPassword !== f.confirmPassword) {
        f.status = { type: "err", key: "forgot.mismatch" };
        break;
      }
      try {
        actions.confirmPasswordReset(f.email, f.code, f.newPassword);
        f.status = { type: "ok", key: "forgot.success" };
        setTimeout(() => {
          S.forgot = { step: 1, email: "", code: "", newPassword: "", confirmPassword: "", devCode: "", status: null };
          go("/login");
        }, 1200);
      } catch (err) {
        f.status = { type: "err", key: err.message };
      }
      break;
    }
    case "child": {
      const f = S.child;
      const data = { name: f.name.trim(), age: Number(f.age), year: String(f.year).trim() };
      if (f.editingId) actions.updateChild(f.editingId, data);
      else actions.addChild(data);
      S.child = { name: "", age: "", year: "", editingId: null, err: "" };
      break;
    }
    case "enroll": {
      const f = S.enroll;
      const plan = PLANS.find((p) => p.id === f.planId);
      const kids = db.children.filter((c) => same(c.parentId, user.id));
      const childId = f.childId || kids[0]?.id || "";
      const mine = db.requests.filter((r) => same(r.parentId, user.id));
      if (plan.minSubjects && f.subjects.length < plan.minSubjects) { f.err = "err.subjects"; break; }
      if (f.days.length !== 3) { f.err = "err.days"; break; }
      if (!f.editingId && mine.some((r) => same(r.childId, childId) && r.planId === f.planId)) { f.err = "err.dup"; break; }
      const subjects = plan.minSubjects ? f.subjects : [];
      if (f.editingId) actions.updateRequest(f.editingId, { subjects, days: f.days, time: f.time, address: f.address.trim() });
      else actions.createRequest({ childId, planId: f.planId, subjects, days: f.days, time: f.time, address: f.address.trim() });
      S.enroll = enrollDefault(user);
      break;
    }
    case "pay": {
      const P = S.pay;
      const F = P.form;
      const paidAmount = Number(F.paidAmount);
      if (!paidAmount || paidAmount <= 0) { P.msg = { type: "err", key: "pay.errAmount" }; break; }
      if (!F.proof) { P.msg = { type: "err", key: "pay.errProof" }; break; }
      const expected = F.requestId ? expectedFor(F.requestId, F.type) : paidAmount;
      actions.submitPayment(
        {
          requestId: F.requestId || null,
          childId: F.childId || find("requests", F.requestId)?.childId || null,
          type: F.type,
          amount: expected || paidAmount,
          paidAmount,
          month: F.month,
          ref: F.ref.trim(),
          proof: F.proof,
        },
        P.editingId
      );
      P.editingId = null;
      P.form = { ...F, ref: "", proof: null };
      P.msg = { type: "ok", key: "pay.submittedOk" };
      if (parseHash().query.pay) history.replaceState(null, "", "#/app/payments");
      break;
    }
    case "pay-reject": {
      const p = find("payments", form.dataset.id);
      actions.rejectPayment(p, S.pay.reason.trim() || t("pay.rejectHint"));
      S.pay.rejecting = null;
      S.pay.reason = "";
      break;
    }
    case "tutor": {
      const f = S.tutor;
      const nm = f.name.trim();
      if (!nm) { f.msg = "err.blank"; break; }
      if (f.plans.length === 0) { f.msg = "err.plans"; break; }
      const ok = actions.register({ name: nm, email: f.email.trim(), phone: f.phone, password: f.password, plans: f.plans, active: true }, "tutor");
      if (ok) S.tutor = { name: "", email: "", phone: "", password: "", plans: [], msg: "tutor.created" };
      else f.msg = "reg.exists";
      break;
    }
    case "session": {
      const f = S.ses;
      actions.addSession({ requestId: f.requestId, date: f.date, note: f.note.trim() });
      S.ses.note = "";
      break;
    }
    case "cal-cancel": {
      const m = S.cal.modal;
      const reason = (m.reason || "").trim() || t("cal.preset1");
      actions.cancelLesson({ requestId: m.req.id, parentId: m.req.parentId, childId: m.req.childId, date: m.dateStr, time: m.req.time, address: m.req.address, reason });
      m.reason = reason;
      m.done = true;
      break;
    }
    default:
      return;
  }
  render();
});

window.addEventListener("hashchange", render);
resetState();
render();

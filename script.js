/* Academia Luminar — Vanilla HTML/CSS/JS */
(() => {
  const WHATSAPP = "244926396818";
  const WHATSAPP_LABEL = "926 39 68 18";
  const DAYS = ["mon", "tue", "wed", "thu", "fri", "sat"];
  const WEEK_DAYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
  const TIMES = ["14:00", "15:30", "17:00"];
  const MAX_FILE_BYTES = 1.5 * 1024 * 1024;

  const PLANS = [
    { id: "primary", monthly: 40000, enrollment: 5000, subjects: [], minSubjects: 0, color: "green" },
    { id: "secondary", monthly: 50000, enrollment: 5000, subjects: ["math", "physics", "chemistry", "portuguese", "english"], minSubjects: 3, color: "navy" },
    { id: "english", monthly: 45000, enrollment: 5000, subjects: [], minSubjects: 0, color: "gold" },
  ];

  const currentMonth = () => new Date().toISOString().slice(0, 7);
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

  const seed = () => ({
    users: [
      { id: "u1", role: "admin", name: "Luminar Admin", email: "admin@luminar.ao", password: "admin123", phone: "" },
      { id: "u2", role: "tutor", name: "Ana Costa", email: "tutor@luminar.ao", password: "tutor123", phone: "924111222", plans: ["primary", "secondary", "english"], active: true },
      { id: "u3", role: "parent", name: "Maria Silva", email: "parent@luminar.ao", password: "parent123", phone: "923000000" },
    ],
    children: [{ id: "c1", parentId: "u3", name: "Pedro Silva", age: 9, year: "4" }],
    requests: [
      {
        id: "r1",
        childId: "c1",
        parentId: "u3",
        planId: "primary",
        subjects: [],
        days: ["mon", "wed", "fri"],
        time: "14:00",
        address: "Talatona, Rua 4, Casa 12",
        status: "active",
        tutorId: "u2",
        createdAt: "2026-12-01T09:00:00.000Z",
      },
    ],
    payments: [
      {
        id: "p1",
        requestId: "r1",
        parentId: "u3",
        type: "enrollment",
        amount: 5000,
        paidAmount: 5000,
        month: currentMonth(),
        status: "paid",
        ref: "TRF-2026-001",
        submittedAt: "2026-12-01T10:00:00.000Z",
      },
      {
        id: "p2",
        requestId: "r1",
        parentId: "u3",
        type: "monthly",
        amount: 40000,
        month: currentMonth(),
        status: "due",
        ref: "",
      },
    ],
    sessions: [],
    cancellations: [],
  });

  const D = {
    "brand.tag": ["Ao domicílio em Luanda", "Home tutoring in Luanda"],
    "nav.home": ["Início", "Home"], "nav.login": ["Entrar", "Login"], "nav.register": ["Criar conta", "Sign up"],
    "hero.title": ["Reforço escolar ao domicílio", "School tutoring at home"],
    "hero.sub": ["Aprender hoje, construir um futuro brilhante!", "Learn today, build a bright future!"],
    "hero.cta": ["Inscrever o meu filho", "Enroll my child"],
    "wa": ["Fale connosco pelo WhatsApp", "Chat with us on WhatsApp"],
    "plans.title": ["Os nossos planos", "Our plans"],
    "plan.primary": ["Ensino Primário", "Primary School"], "plan.secondary": ["Ensino Secundário", "Secondary School"], "plan.english": ["Aulas de Inglês", "English Classes"],
    "plan.primary.d": ["Todas as disciplinas, com apoio completo ao desenvolvimento do seu filho.", "All subjects, with full support for your child's development."],
    "plan.secondary.d": ["A partir de 3 disciplinas, para o 1º e 2º ciclos. Foco, método e resultados.", "From 3 subjects, for lower and upper secondary. Focus, method, results."],
    "plan.english.d": ["Conversação, leitura, gramática e pronúncia para crianças e adolescentes.", "Conversation, reading, grammar and pronunciation for kids and teens."],
    "monthly": ["Mensalidade", "Monthly fee"], "enrollment": ["Inscrição", "Enrollment fee"],
    "why.title": ["Porquê a Academia Luminar?", "Why Academia Luminar?"],
    "why.1": ["Professores qualificados", "Qualified teachers"], "why.2": ["Métodos eficazes", "Effective methods"],
    "why.3": ["Acompanhamento individualizado", "Individual follow-up"], "why.4": ["Melhor desempenho e resultados", "Better performance and results"],
    "why.5": ["Ambiente seguro, acolhedor e confiável", "Safe, welcoming, trusted environment"],
    "how.1": ["Aulas ao domicílio em Luanda", "Lessons at home in Luanda"], "how.2": ["3 vezes por semana", "3 times a week"], "how.3": ["1h30 por aula", "1h30 per lesson"],
    "cta.band": ["Invista hoje no futuro do seu filho!", "Invest in your child's future today!"],
    "subj.math": ["Matemática", "Mathematics"], "subj.physics": ["Física", "Physics"], "subj.chemistry": ["Química", "Chemistry"],
    "subj.portuguese": ["Português", "Portuguese"], "subj.english": ["Inglês", "English"],
    "day.mon": ["Segunda", "Monday"], "day.tue": ["Terça", "Tuesday"], "day.wed": ["Quarta", "Wednesday"],
    "day.thu": ["Quinta", "Thursday"], "day.fri": ["Sexta", "Friday"], "day.sat": ["Sábado", "Saturday"], "day.sun": ["Domingo", "Sunday"],
    "email": ["Email", "Email"], "password": ["Palavra-passe", "Password"], "name": ["Nome completo", "Full name"], "phone": ["Telefone", "Phone"],
    "login.title": ["Entrar na sua conta", "Log in to your account"], "login.err": ["Email ou palavra-passe incorretos.", "Incorrect email or password."],
    "login.demo": ["Contas de teste: parent@luminar.ao / parent123 · tutor@luminar.ao / tutor123 · admin@luminar.ao / admin123", "Test accounts: parent@luminar.ao / parent123 · tutor@luminar.ao / tutor123 · admin@luminar.ao / admin123"],
    "reg.title": ["Conta de encarregado de educação", "Parent / guardian account"],
    "reg.exists": ["Este email já está registado.", "This email is already registered."],
    "reg.ok": ["Conta criada! A redirecionar...", "Account created! Redirecting..."],
    "m.dashboard": ["Painel", "Dashboard"], "m.children": ["Os meus filhos", "My children"], "m.enroll": ["Inscrever / Pedidos", "Enroll / Requests"],
    "m.payments": ["Pagamentos", "Payments"], "m.requests": ["Pedidos", "Requests"], "m.students": ["Os meus alunos", "My students"],
    "m.calendar": ["Calendário semanal", "Weekly calendar"], "m.sessions": ["Registo de aulas", "Session log"], "logout": ["Sair", "Log out"],
    "hello": ["Olá", "Hello"],
    "stat.children": ["Filhos", "Children"], "stat.requests": ["Pedidos", "Requests"], "stat.active": ["Ativos", "Active"],
    "stat.due": ["Por pagar", "Amount due"], "stat.pending": ["Por aprovar", "To approve"], "stat.tutors": ["Alunos", "Students"],
    "stat.sessions": ["Aulas dadas", "Lessons given"], "stat.payReview": ["Pagamentos por validar", "Payments to review"],
    "child.add": ["Adicionar filho", "Add child"], "child.age": ["Idade", "Age"], "child.year": ["Ano escolar", "School year"],
    "enroll.title": ["Novo pedido de inscrição", "New enrollment request"], "enroll.child": ["Filho", "Child"], "enroll.plan": ["Plano", "Plan"],
    "enroll.subjects": ["Disciplinas (mínimo 3)", "Subjects (at least 3)"], "enroll.days": ["Escolha 3 dias por semana", "Choose 3 days a week"],
    "enroll.time": ["Hora de início (aula de 1h30)", "Start time (1h30 lesson)"], "enroll.address": ["Morada em Luanda", "Address in Luanda"],
    "enroll.send": ["Enviar pedido", "Send request"], "enroll.noChild": ["Adicione primeiro um filho.", "Add a child first."],
    "err.subjects": ["Escolha pelo menos 3 disciplinas.", "Choose at least 3 subjects."], "err.days": ["Escolha exatamente 3 dias.", "Choose exactly 3 days."],
    "err.dup": ["Este filho já tem um pedido ativo para este plano.", "This child already has an open request for this plan."],
    "st.pending": ["Pendente", "Pending"], "st.approved": ["Aprovado", "Approved"], "st.active": ["Ativo", "Active"], "st.inactive": ["Inativo", "Inactive"],
    "pay.due": ["Por pagar", "Due"], "pay.submitted": ["Em verificação", "Under review"], "pay.paid": ["Pago", "Paid"], "pay.rejected": ["Rejeitado", "Rejected"],
    "pay.ref": ["Referência da transferência (opcional)", "Transfer reference (optional)"], "pay.send": ["Enviar comprovativo", "Submit receipt"],
    "pay.resend": ["Reenviar", "Resubmit"], "pay.confirm": ["Aprovar", "Approve"], "pay.reject": ["Rejeitar", "Reject"],
    "pay.rejectReason": ["Motivo da rejeição", "Rejection reason"], "pay.rejectHint": ["Ex: Valor divergente ou comprovativo ilegível", "E.g. Wrong amount or unreadable receipt"],
    "pay.newTitle": ["Registar pagamento / enviar comprovativo", "Submit payment / upload receipt"],
    "pay.enrollment": ["Inscrição / Aluno", "Enrollment / Student"], "pay.amountPaid": ["Valor pago (Kz)", "Amount paid (Kz)"],
    "pay.month": ["Mês de pagamento", "Payment month"], "pay.proof": ["Comprovativo (Foto ou PDF)", "Receipt (Photo or PDF)"],
    "pay.proofHint": ["JPG, PNG ou PDF até 1,5 MB", "JPG, PNG or PDF up to 1.5 MB"],
    "pay.errFile": ["Carregue uma foto (JPG/PNG) ou PDF até 1,5 MB.", "Upload an image (JPG/PNG) or PDF up to 1.5 MB."],
    "pay.errProof": ["Anexe o comprovativo em foto ou PDF.", "Please attach the payment receipt (image or PDF)."],
    "pay.errAmount": ["Indique um valor válido.", "Enter a valid amount."],
    "pay.viewProof": ["Ver comprovativo", "View receipt"], "pay.downloadProof": ["Descarregar comprovativo", "Download receipt"],
    "pay.declared": ["Declarado", "Declared"], "pay.expected": ["Esperado", "Expected"], "pay.noProof": ["Sem anexo", "No file"],
    "pay.filterStatus": ["Estado", "Status"], "pay.filterMonth": ["Mês", "Month"], "pay.all": ["Todos", "All"],
    "pay.exportExcel": ["Baixar Excel (.xlsx)", "Export Excel (.xlsx)"], "pay.exportPdf": ["Baixar PDF", "Export PDF"],
    "pay.summaryPaid": ["Total aprovado", "Approved total"], "pay.summaryReview": ["Em verificação", "Under review"], "pay.summaryDue": ["Em aberto", "Outstanding"],
    "pay.payingFor": ["A pagar fatura selecionada", "Paying selected invoice"], "pay.cancelEdit": ["Cancelar", "Cancel"],
    "pay.submittedOk": ["Comprovativo enviado para verificação do administrador.", "Receipt submitted for admin verification."],
    "pay.noChildYet": ["Adicione primeiro um filho em 'Os meus filhos' para registar pagamentos.", "Add a child first under 'My children' to submit payments."],
    "dash.paymentsTitle": ["Estado dos pagamentos", "Payment status"],
    "dash.goPayments": ["Enviar comprovativo / Ver todos", "Submit receipt / View all"],
    "dash.payNow": ["Pagar agora", "Pay now"],
    "pay.type.enrollment": ["Inscrição", "Enrollment"], "pay.type.monthly": ["Mensalidade", "Monthly fee"],
    "tbl.child": ["Filho", "Child"], "tbl.plan": ["Plano", "Plan"], "tbl.status": ["Estado", "Status"], "tbl.tutor": ["Professor", "Tutor"],
    "tbl.schedule": ["Horário", "Schedule"], "tbl.amount": ["Valor", "Amount"], "tbl.type": ["Tipo", "Type"], "tbl.parent": ["Encarregado", "Parent"],
    "tbl.address": ["Morada", "Address"], "tbl.date": ["Data", "Date"], "tbl.note": ["Nota", "Note"], "tbl.subjects": ["Disciplinas", "Subjects"],
    "tbl.month": ["Mês", "Month"], "tbl.proof": ["Comprovativo", "Receipt"], "tbl.contact": ["Contacto", "Contact"], "tbl.plans": ["Planos", "Plans"],
    "approve": ["Aprovar", "Approve"], "pickTutor": ["Escolher professor", "Pick a tutor"],
    "empty": ["Ainda não há nada aqui.", "Nothing here yet."],
    "m.tutors": ["Professores", "Tutors"], "tutor.add": ["Criar conta de professor", "Create tutor account"],
    "tutor.temp": ["Palavra-passe provisória", "Temporary password"], "tutor.plans": ["Planos que leciona", "Plans they teach"],
    "tutor.created": ["Conta criada! Envie o email e a palavra-passe ao professor.", "Account created! Send the email and password to the tutor."],
    "tutor.activate": ["Ativar", "Activate"], "tutor.deactivate": ["Desativar", "Deactivate"],
    "login.inactive": ["Esta conta está desativada. Contacte a Academia Luminar.", "This account is deactivated. Contact Academia Luminar."],
    "err.blank": ["O nome não pode estar vazio.", "The name cannot be blank."], "err.plans": ["Escolha pelo menos um plano.", "Choose at least one plan."],
    "ses.add": ["Registar aula dada", "Log a lesson"], "ses.note": ["Resumo / desempenho do aluno", "Summary / student progress"], "ses.student": ["Aluno", "Student"],
    "cal.prev": ["Semana anterior", "Previous week"], "cal.today": ["Semana atual", "This week"], "cal.next": ["Próxima semana", "Next week"],
    "cal.noLessons": ["Sem aulas", "No lessons"], "cal.cancel": ["Cancelar aula", "Cancel lesson"], "cal.cancelled": ["Cancelada", "Cancelled"],
    "cal.restore": ["Restaurar aula", "Restore lesson"], "cal.cancelTitle": ["Cancelar aula agendada", "Cancel scheduled lesson"],
    "cal.reason": ["Motivo do cancelamento", "Cancellation reason"], "cal.confirmCancel": ["Confirmar cancelamento", "Confirm cancellation"],
    "cal.notifyWa": ["Avisar encarregado no WhatsApp", "Notify parent on WhatsApp"], "cal.copyMsg": ["Copiar mensagem", "Copy message"],
    "cal.copied": ["Mensagem copiada!", "Message copied!"], "cal.close": ["Fechar", "Close"],
    "cal.location": ["Local", "Location"], "cal.parentAlert": ["Avisos de aulas canceladas", "Cancelled lesson notices"],
    "cal.preset1": ["Imprevisto pessoal", "Personal unforeseen event"], "cal.preset2": ["Motivo de saúde", "Health reasons"],
    "cal.preset3": ["Remarcação combinada", "Rescheduled with parent"], "cal.preset4": ["Feriado / indisponibilidade", "Holiday / unavailable"],
  };

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors
    }
  }

  let db = loadJson("luminar_db_v2", seed());
  let sessionId = loadJson("luminar_session_v2", null);
  let lang = loadJson("luminar_lang", "pt");

  const ui = {
    authMsg: null,
    enrollErr: "",
    enrollPlan: "primary",
    tutorMsg: null,
    payEditingId: null,
    payProof: null,
    payMsg: null,
    payFilterStatus: "all",
    payFilterMonth: "",
    payRejectingId: null,
    proofPreview: null,
    weekStart: getMonday(new Date()),
    calModal: null,
    copied: false,
  };

  const t = (k) => (D[k] ? D[k][lang === "pt" ? 0 : 1] : k);
  const kz = (n) => Number(n || 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") + " Kz";
  const esc = (v) =>
    String(v ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const currentUser = () => db.users.find((u) => u.id === sessionId) || null;
  const find = (list, id) => (db[list] || []).find((x) => x.id === id);
  const saveDb = () => saveJson("luminar_db_v2", db);
  const setLang = (l) => { lang = l; saveJson("luminar_lang", l); render(); };
  const go = (hash) => { location.hash = hash; };

  function parseHash() {
    const raw = (location.hash || "#/").slice(1);
    const [pathPart, queryPart] = raw.split("?");
    const path = pathPart.startsWith("/") ? pathPart : "/" + pathPart;
    const params = new URLSearchParams(queryPart || "");
    return { path, params };
  }

  function getMonday(base) {
    const d = new Date(base);
    d.setHours(0, 0, 0, 0);
    const day = d.getDay();
    d.setDate(d.getDate() + (day === 0 ? -6 : 1 - day));
    return d;
  }

  function addDays(base, n) {
    const d = new Date(base);
    d.setDate(d.getDate() + n);
    return d;
  }

  function isoDate(d) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function endTime(timeStr) {
    const [hh, mm] = (timeStr || "14:00").split(":").map(Number);
    const total = hh * 60 + mm + 90;
    return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
  }

  function waHref(phone, msg) {
    const digits = (phone || "").replace(/\D/g, "");
    const normalized = digits.length === 9 && digits.startsWith("9") ? `244${digits}` : digits;
    const base = normalized ? `https://wa.me/${normalized}` : "https://wa.me/";
    return `${base}?text=${encodeURIComponent(msg)}`;
  }

  function logoHtml(light = false) {
    return `
      <span class="logo${light ? " light" : ""}">
        <svg viewBox="0 0 64 46" width="40" aria-hidden="true">
          <path d="M32 16C24 10 12 10 4 14v26c8-4 20-4 28 2 8-6 20-6 28-2V14C52 10 40 10 32 16z" fill="#C9971C"/>
          <path d="M32 16v26" stroke="#fff" stroke-width="2"/>
          <path d="M32 0l2.4 6 6.4.4-5 4 1.6 6.2L32 13l-5.4 3.6 1.6-6.2-5-4 6.4-.4z" fill="#C9971C"/>
        </svg>
        <span><b>Academia</b><b class="gold">Luminar</b></span>
      </span>`;
  }

  function langSwitchHtml() {
    return `
      <div class="lang" role="group" aria-label="Language">
        ${["pt", "en"].map((l) => `<button type="button" data-lang="${l}" class="${lang === l ? "on" : ""}">${l.toUpperCase()}</button>`).join("")}
      </div>`;
  }

  function whatsappBtnHtml(big = false) {
    return `
      <a class="wa${big ? " big" : ""}" href="https://wa.me/${WHATSAPP}" target="_blank" rel="noopener noreferrer">
        <small>${esc(t("wa"))}</small><strong>${WHATSAPP_LABEL}</strong>
      </a>`;
  }

  function badgeHtml(status, prefix = "st") {
    return `<span class="badge ${esc(status)}">${esc(t(`${prefix}.${status}`))}</span>`;
  }

  function publicLayout(path, bodyHtml) {
    const user = currentUser();
    return `
      <header class="top">
        <a href="#/">${logoHtml()}</a>
        <nav>
          <a href="#/" class="${path === "/" ? "active" : ""}">${esc(t("nav.home"))}</a>
          ${user ? `<a href="#/app">${esc(t("m.dashboard"))}</a>` : `
            <a href="#/login" class="${path === "/login" ? "active" : ""}">${esc(t("nav.login"))}</a>
            <a href="#/register" class="pill">${esc(t("nav.register"))}</a>
          `}
          ${langSwitchHtml()}
        </nav>
      </header>
      ${bodyHtml}
      <footer class="foot">${logoHtml(true)}<p>${esc(t("brand.tag"))} · © 2026 Academia Luminar · ${WHATSAPP_LABEL}</p></footer>`;
  }

  function appLayout(path, bodyHtml) {
    const user = currentUser();
    const menus = {
      parent: [["/app", "m.dashboard"], ["/app/children", "m.children"], ["/app/enroll", "m.enroll"], ["/app/payments", "m.payments"]],
      tutor: [["/app", "m.dashboard"], ["/app/calendar", "m.calendar"], ["/app/students", "m.students"], ["/app/sessions", "m.sessions"]],
      admin: [["/app", "m.dashboard"], ["/app/requests", "m.requests"], ["/app/tutors", "m.tutors"], ["/app/payments", "m.payments"]],
    };
    return `
      <div class="shell">
        <aside class="side">
          ${logoHtml(true)}
          <nav>
            ${menus[user.role].map(([to, key]) => `<a href="#${to}" class="${path === to ? "active" : ""}">${esc(t(key))}</a>`).join("")}
          </nav>
          <div class="side-foot">
            <small>${esc(user.name)}</small>
            ${langSwitchHtml()}
            <button type="button" class="link" id="btn-logout">${esc(t("logout"))}</button>
          </div>
        </aside>
        <main class="content">${bodyHtml}</main>
      </div>`;
  }

  function renderHome() {
    return `
      <section class="hero">
        <div>
          <p class="eyebrow">${esc(t("brand.tag"))}</p>
          <h1>${esc(t("hero.title"))}</h1>
          <p class="lead">${esc(t("hero.sub"))}</p>
          <div class="actions">
            <a class="btn gold" href="#/register">${esc(t("hero.cta"))}</a>
            ${whatsappBtnHtml(false)}
          </div>
        </div>
        <ul class="facts">${[1, 2, 3].map((n) => `<li>${esc(t("how." + n))}</li>`).join("")}</ul>
      </section>
      <section class="block">
        <h2>${esc(t("plans.title"))}</h2>
        <div class="plans">
          ${PLANS.map((p) => `
            <article class="plan ${p.color}">
              <h3>${esc(t("plan." + p.id))}</h3>
              <p>${esc(t(`plan.${p.id}.d`))}</p>
              ${p.subjects.length ? `<p class="chips">${p.subjects.map((s) => `<span>${esc(t("subj." + s))}</span>`).join("")}</p>` : ""}
              <dl>
                <div><dt>${esc(t("monthly"))}</dt><dd>${esc(kz(p.monthly))}</dd></div>
                <div><dt>${esc(t("enrollment"))}</dt><dd>${esc(kz(p.enrollment))}</dd></div>
              </dl>
            </article>`).join("")}
        </div>
      </section>
      <section class="block alt">
        <h2>${esc(t("why.title"))}</h2>
        <ul class="why">${[1, 2, 3, 4, 5].map((n) => `<li>${esc(t("why." + n))}</li>`).join("")}</ul>
      </section>
      <section class="band">
        <h2>${esc(t("cta.band"))}</h2>
        ${whatsappBtnHtml(true)}
      </section>`;
  }

  function renderLogin() {
    return `
      <section class="auth">
        <h1>${esc(t("login.title"))}</h1>
        ${ui.authMsg ? `<p class="err">${esc(t(ui.authMsg))}</p>` : ""}
        <form id="login-form">
          <label>${esc(t("email"))}<input name="email" type="email" required /></label>
          <label>${esc(t("password"))}<input name="password" type="password" required minlength="6" /></label>
          <button class="btn navy">${esc(t("nav.login"))}</button>
        </form>
        <p class="hint">${esc(t("login.demo"))}</p>
      </section>`;
  }

  function renderRegister() {
    return `
      <section class="auth">
        <h1>${esc(t("reg.title"))}</h1>
        ${ui.authMsg ? `<p class="${ui.authMsg === "reg.ok" ? "ok" : "err"}">${esc(t(ui.authMsg))}</p>` : ""}
        <form id="register-form">
          <label>${esc(t("name"))}<input name="name" required /></label>
          <label>${esc(t("email"))}<input name="email" type="email" required /></label>
          <label>${esc(t("phone"))}<input name="phone" type="tel" required /></label>
          <label>${esc(t("password"))}<input name="password" type="password" required minlength="6" /></label>
          <button class="btn navy">${esc(t("nav.register"))}</button>
        </form>
      </section>`;
  }

  function renderOverview(user) {
    const mine = db.requests.filter((r) => (user.role === "tutor" ? r.tutorId === user.id : user.role === "parent" ? r.parentId === user.id : true));
    const myPayments = user.role === "parent" ? db.payments.filter((p) => p.parentId === user.id) : [];
    const due = myPayments.filter((p) => p.status === "due" || p.status === "rejected").reduce((s, p) => s + Number(p.amount || 0), 0);
    const toReview = db.payments.filter((p) => p.status === "submitted").length;
    const stats = {
      parent: [["stat.children", db.children.filter((c) => c.parentId === user.id).length], ["stat.requests", mine.length], ["stat.due", kz(due)]],
      tutor: [["stat.tutors", mine.filter((r) => r.status === "active").length], ["stat.sessions", db.sessions.filter((s) => s.tutorId === user.id).length]],
      admin: [["stat.pending", mine.filter((r) => r.status === "pending").length], ["stat.payReview", toReview], ["stat.active", mine.filter((r) => r.status === "active").length], ["stat.requests", mine.length]],
    }[user.role];

    const cancelledMine = user.role === "parent" ? (db.cancellations || []).filter((c) => c.parentId === user.id).slice(0, 5) : [];

    return `
      <h1>${esc(t("hello"))}, ${esc(user.name)}</h1>
      <div class="stats">
        ${stats.map(([k, v]) => `<div class="stat"><strong>${esc(v)}</strong><span>${esc(t(k))}</span></div>`).join("")}
      </div>
      ${user.role === "parent" ? `
        <section class="card mt-lg">
          <div class="modal-head">
            <h3>${esc(t("dash.paymentsTitle"))}</h3>
            <a class="btn navy sm" href="#/app/payments">${esc(t("dash.goPayments"))}</a>
          </div>
          ${myPayments.length === 0 ? `<p class="muted">${esc(t("empty"))}</p>` : `
            <table>
              <thead><tr><th>${esc(t("tbl.child"))}</th><th>${esc(t("tbl.type"))}</th><th>${esc(t("tbl.amount"))}</th><th>${esc(t("tbl.status"))}</th><th /></tr></thead>
              <tbody>
                ${[...myPayments].reverse().slice(0, 5).map((p) => {
                  const req = find("requests", p.requestId);
                  const childName = find("children", p.childId || req?.childId)?.name || "—";
                  return `
                    <tr>
                      <td><b>${esc(childName)}</b></td>
                      <td>${esc(t("pay.type." + p.type))}${p.month ? ` (${esc(p.month)})` : ""}</td>
                      <td>${esc(kz(p.paidAmount ?? p.amount))}</td>
                      <td>${badgeHtml(p.status, "pay")}</td>
                      <td>${(p.status === "due" || p.status === "rejected") ? `<a class="btn gold sm" href="#/app/payments?pay=${esc(p.id)}">${esc(t("dash.payNow"))}</a>` : ""}</td>
                    </tr>`;
                }).join("")}
              </tbody>
            </table>`}
        </section>` : ""}
      ${cancelledMine.length > 0 ? `
        <section class="card mt-lg">
          <h3>${esc(t("cal.parentAlert"))}</h3>
          <ul class="notice-list">
            ${cancelledMine.map((c) => `
              <li>
                <b>${esc(find("children", c.childId)?.name)}</b> · ${esc(c.date)} (${esc(c.time)}) — <span class="err">${esc(t("cal.cancelled"))}</span>
                ${c.reason ? `<span class="muted"> · ${esc(c.reason)}</span>` : ""}
              </li>`).join("")}
          </ul>
        </section>` : ""}`;
  }

  function renderChildren(user) {
    const mine = db.children.filter((c) => c.parentId === user.id);
    return `
      <h1>${esc(t("m.children"))}</h1>
      <form id="child-form" class="row">
        <input name="name" placeholder="${esc(t("name"))}" required />
        <input name="age" type="number" min="3" max="19" placeholder="${esc(t("child.age"))}" required />
        <input name="year" placeholder="${esc(t("child.year"))}" required />
        <button class="btn navy">${esc(t("child.add"))}</button>
      </form>
      ${mine.length === 0 ? `<p class="muted">${esc(t("empty"))}</p>` : `
        <table><tbody>
          ${mine.map((c) => `<tr><td><b>${esc(c.name)}</b></td><td>${esc(c.age)}</td><td>${esc(t("child.year"))}: ${esc(c.year)}</td></tr>`).join("")}
        </tbody></table>`}`;
  }

  function renderEnroll(user) {
    const kids = db.children.filter((c) => c.parentId === user.id);
    const plan = PLANS.find((p) => p.id === ui.enrollPlan) || PLANS[0];
    const mine = db.requests.filter((r) => r.parentId === user.id);
    return `
      <h1>${esc(t("enroll.title"))}</h1>
      ${kids.length === 0 ? `<p class="err">${esc(t("enroll.noChild"))}</p>` : `
        <form id="enroll-form" class="stack">
          ${ui.enrollErr ? `<p class="err">${esc(t(ui.enrollErr))}</p>` : ""}
          <label>${esc(t("enroll.child"))}<select name="childId">${kids.map((c) => `<option value="${esc(c.id)}">${esc(c.name)}</option>`).join("")}</select></label>
          <label>${esc(t("enroll.plan"))}<select name="planId" id="enroll-plan">${PLANS.map((p) => `<option value="${p.id}" ${p.id === ui.enrollPlan ? "selected" : ""}>${esc(t("plan." + p.id))} — ${esc(kz(p.monthly))}</option>`).join("")}</select></label>
          ${plan.minSubjects > 0 ? `
            <fieldset><legend>${esc(t("enroll.subjects"))}</legend>
              ${plan.subjects.map((s) => `<label class="chk"><input type="checkbox" name="subjects" value="${s}" />${esc(t("subj." + s))}</label>`).join("")}
            </fieldset>` : ""}
          <fieldset><legend>${esc(t("enroll.days"))}</legend>
            ${DAYS.map((d) => `<label class="chk"><input type="checkbox" name="days" value="${d}" />${esc(t("day." + d))}</label>`).join("")}
          </fieldset>
          <label>${esc(t("enroll.time"))}<select name="time">${TIMES.map((x) => `<option value="${x}">${x}</option>`).join("")}</select></label>
          <label>${esc(t("enroll.address"))}<input name="address" required /></label>
          <button class="btn navy">${esc(t("enroll.send"))}</button>
        </form>`}
      ${mine.length > 0 ? `
        <table>
          <thead><tr><th>${esc(t("tbl.child"))}</th><th>${esc(t("tbl.plan"))}</th><th>${esc(t("tbl.schedule"))}</th><th>${esc(t("tbl.tutor"))}</th><th>${esc(t("tbl.status"))}</th></tr></thead>
          <tbody>
            ${mine.map((r) => `
              <tr>
                <td>${esc(find("children", r.childId)?.name)}</td>
                <td>${esc(t("plan." + r.planId))}</td>
                <td>${r.days.map((d) => esc(t("day." + d).slice(0, 3))).join(", ")} · ${esc(r.time)}</td>
                <td>${esc(find("users", r.tutorId)?.name || "—")}</td>
                <td>${badgeHtml(r.status)}</td>
              </tr>`).join("")}
          </tbody>
        </table>` : ""}`;
  }

  function renderPayments(user, params) {
    const payParam = params.get("pay");
    if (payParam && user.role === "parent" && ui.payEditingId !== payParam) {
      const targetP = db.payments.find((x) => x.id === payParam && x.parentId === user.id);
      if (targetP) {
        ui.payEditingId = targetP.id;
        ui.payProof = targetP.proof || null;
        ui.payMsg = null;
      }
    }

    const myRequests = db.requests.filter((r) => r.parentId === user.id);
    const myChildren = db.children.filter((c) => c.parentId === user.id);
    const targetOptions = myRequests.length > 0
      ? myRequests.map((r) => ({
          value: `req:${r.id}`,
          requestId: r.id,
          childId: r.childId,
          planId: r.planId,
          label: `${find("children", r.childId)?.name || "—"} — ${t("plan." + r.planId)}`,
        }))
      : myChildren.map((c) => ({
          value: `child:${c.id}`,
          requestId: "",
          childId: c.id,
          planId: "primary",
          label: c.name,
        }));

    const editingPay = ui.payEditingId ? db.payments.find((x) => x.id === ui.payEditingId) : null;
    const defaultPlan = PLANS.find((pl) => pl.id === (targetOptions[0]?.planId || "primary"));
    const defaultTarget = editingPay
      ? (editingPay.requestId ? `req:${editingPay.requestId}` : `child:${editingPay.childId || ""}`)
      : (targetOptions[0]?.value || "");
    const defaultType = editingPay ? editingPay.type : "monthly";
    const defaultAmount = editingPay ? (editingPay.paidAmount ?? editingPay.amount) : (defaultPlan?.monthly || 40000);
    const defaultMonth = editingPay?.month || currentMonth();
    const defaultRef = editingPay?.ref || "";

    const allMine = db.payments.filter((p) => user.role === "admin" || p.parentId === user.id);
    const list = allMine.filter((p) => {
      if (ui.payFilterStatus !== "all" && p.status !== ui.payFilterStatus) return false;
      if (ui.payFilterMonth && p.month !== ui.payFilterMonth) return false;
      return true;
    });
    const sumBy = (statuses) => list.filter((p) => statuses.includes(p.status)).reduce((s, p) => s + Number(p.paidAmount ?? p.amount ?? 0), 0);

    return `
      <h1>${esc(t("m.payments"))}</h1>
      ${user.role === "parent" ? (
        targetOptions.length === 0 ? `
          <section class="card stack">
            <p class="err">${esc(t("pay.noChildYet"))}</p>
            <a class="btn navy sm" href="#/app/children">${esc(t("m.children"))}</a>
          </section>` : `
          <section class="card stack">
            <div class="modal-head">
              <h3>${esc(editingPay ? t("pay.payingFor") : t("pay.newTitle"))}</h3>
              ${editingPay ? `<button type="button" class="btn outline sm" id="btn-cancel-pay">${esc(t("pay.cancelEdit"))}</button>` : ""}
            </div>
            ${ui.payMsg ? `<p class="${ui.payMsg.type}">${esc(t(ui.payMsg.key))}</p>` : ""}
            <form id="payment-form">
              <label>${esc(t("pay.enrollment"))}
                <select name="target" id="pay-target" ${editingPay ? "disabled" : ""} required>
                  ${targetOptions.map((o) => `<option value="${esc(o.value)}" ${o.value === defaultTarget ? "selected" : ""}>${esc(o.label)}</option>`).join("")}
                </select>
              </label>
              <div class="row">
                <label style="flex:1">${esc(t("tbl.type"))}
                  <select name="type" id="pay-type" ${editingPay ? "disabled" : ""}>
                    <option value="monthly" ${defaultType === "monthly" ? "selected" : ""}>${esc(t("pay.type.monthly"))}</option>
                    <option value="enrollment" ${defaultType === "enrollment" ? "selected" : ""}>${esc(t("pay.type.enrollment"))}</option>
                  </select>
                </label>
                <label style="flex:1">${esc(t("pay.month"))}
                  <input type="month" name="month" value="${esc(defaultMonth)}" required />
                </label>
              </div>
              <div class="row">
                <label style="flex:1">${esc(t("pay.amountPaid"))}
                  <input type="number" name="paidAmount" id="pay-amount" min="1" step="100" value="${esc(defaultAmount)}" required />
                </label>
                <label style="flex:1">${esc(t("pay.ref"))}
                  <input name="ref" value="${esc(defaultRef)}" placeholder="TRF-..." />
                </label>
              </div>
              <label>${esc(t("pay.proof"))}
                <input type="file" id="pay-file" accept="image/jpeg,image/png,image/webp,application/pdf,.pdf" />
                <small class="hint">${esc(t("pay.proofHint"))}</small>
                <div id="pay-file-chip">${ui.payProof ? `<div class="file-chip">${esc(ui.payProof.name)} (${Math.round(ui.payProof.size / 1024)} KB)</div>` : ""}</div>
              </label>
              <button class="btn navy">${esc(t("pay.send"))}</button>
            </form>
          </section>`
      ) : ""}

      ${user.role === "admin" ? `
        <div class="stats mb-md">
          <div class="stat"><strong>${esc(kz(sumBy(["paid"])))}</strong><span>${esc(t("pay.summaryPaid"))}</span></div>
          <div class="stat"><strong>${esc(kz(sumBy(["submitted"])))}</strong><span>${esc(t("pay.summaryReview"))}</span></div>
          <div class="stat"><strong>${esc(kz(sumBy(["due", "rejected"])))}</strong><span>${esc(t("pay.summaryDue"))}</span></div>
        </div>
        <div class="row card filter-bar">
          <select id="pay-filter-status">
            <option value="all" ${ui.payFilterStatus === "all" ? "selected" : ""}>${esc(t("pay.filterStatus"))}: ${esc(t("pay.all"))}</option>
            ${["submitted", "paid", "due", "rejected"].map((s) => `<option value="${s}" ${ui.payFilterStatus === s ? "selected" : ""}>${esc(t("pay." + s))}</option>`).join("")}
          </select>
          <input type="month" id="pay-filter-month" value="${esc(ui.payFilterMonth)}" />
          ${ui.payFilterMonth ? `<button type="button" class="btn outline sm" id="btn-clear-month">${esc(t("pay.all"))}</button>` : ""}
          <button type="button" class="btn green sm" id="btn-export-xlsx" ${list.length === 0 ? "disabled" : ""}>${esc(t("pay.exportExcel"))}</button>
          <button type="button" class="btn navy sm" id="btn-export-pdf" ${list.length === 0 ? "disabled" : ""}>${esc(t("pay.exportPdf"))}</button>
        </div>` : ""}

      ${list.length === 0 ? `<p class="muted">${esc(t("empty"))}</p>` : `
        <table>
          <thead>
            <tr>
              <th>${esc(t("tbl.child"))}</th>
              ${user.role === "admin" ? `<th>${esc(t("tbl.parent"))}</th>` : ""}
              <th>${esc(t("tbl.type"))}</th><th>${esc(t("tbl.amount"))}</th><th>${esc(t("tbl.status"))}</th><th>${esc(t("tbl.proof"))}</th><th />
            </tr>
          </thead>
          <tbody>
            ${[...list].reverse().map((p) => {
              const req = find("requests", p.requestId);
              const childName = find("children", p.childId || req?.childId)?.name || "—";
              const parentName = find("users", p.parentId)?.name || "—";
              return `
                <tr>
                  <td><b>${esc(childName)}</b>${req ? `<br><small class="muted">${esc(t("plan." + req.planId))}</small>` : ""}</td>
                  ${user.role === "admin" ? `<td>${esc(parentName)}</td>` : ""}
                  <td>${esc(t("pay.type." + p.type))}${p.month ? `<br><small class="muted">${esc(p.month)}</small>` : ""}</td>
                  <td><b>${esc(kz(p.paidAmount ?? p.amount))}</b>${p.paidAmount != null && p.paidAmount !== p.amount ? `<br><small class="muted">${esc(t("pay.expected"))}: ${esc(kz(p.amount))}</small>` : ""}</td>
                  <td>
                    ${badgeHtml(p.status, "pay")}
                    ${p.ref ? `<br><small class="muted">#${esc(p.ref)}</small>` : ""}
                    ${p.status === "rejected" && p.rejectionReason ? `<br><small class="err">${esc(p.rejectionReason)}</small>` : ""}
                  </td>
                  <td>${p.proof ? `<button type="button" class="btn outline sm" data-view-proof="${esc(p.id)}">${esc(t("pay.viewProof"))}</button>` : `<small class="muted">${esc(t("pay.noProof"))}</small>`}</td>
                  <td>
                    ${user.role === "parent" && (p.status === "due" || p.status === "rejected") ? `<button type="button" class="btn navy sm" data-start-pay="${esc(p.id)}">${esc(p.status === "rejected" ? t("pay.resend") : t("pay.send"))}</button>` : ""}
                    ${user.role === "admin" && p.status !== "paid" ? `
                      <div class="stack-xs">
                        <div class="row-tight">
                          <button type="button" class="btn green sm" data-approve-pay="${esc(p.id)}">${esc(t("pay.confirm"))}</button>
                          ${p.status !== "rejected" ? `<button type="button" class="btn red sm" data-toggle-reject="${esc(p.id)}">${esc(t("pay.reject"))}</button>` : ""}
                        </div>
                        ${ui.payRejectingId === p.id ? `
                          <form class="reject-box" data-reject-form="${esc(p.id)}">
                            <input name="reason" placeholder="${esc(t("pay.rejectReason"))}" required />
                            <button class="btn red sm">${esc(t("pay.reject"))}</button>
                          </form>` : ""}
                      </div>` : ""}
                  </td>
                </tr>`;
            }).join("")}
          </tbody>
        </table>`}
      ${renderProofModal()}`;
  }

  function renderProofModal() {
    const p = ui.proofPreview ? db.payments.find((x) => x.id === ui.proofPreview) : null;
    if (!p?.proof) return "";
    const req = find("requests", p.requestId);
    const childName = find("children", p.childId || req?.childId)?.name || "—";
    const parentName = find("users", p.parentId)?.name || "—";
    const isPdf = p.proof.type === "application/pdf" || p.proof.name?.toLowerCase().endsWith(".pdf");
    return `
      <div class="modal-backdrop" id="proof-backdrop">
        <div class="modal modal-lg">
          <div class="modal-head">
            <h3>${esc(t("pay.proof"))} — ${esc(childName)}</h3>
            <button type="button" class="btn sm outline" id="btn-close-proof">${esc(t("cal.close"))}</button>
          </div>
          <p class="muted"><b>${esc(t("tbl.parent"))}:</b> ${esc(parentName)} · <b>${esc(t("tbl.month"))}:</b> ${esc(p.month || "—")} · <b>${esc(t("pay.declared"))}:</b> ${esc(kz(p.paidAmount ?? p.amount))}</p>
          <div class="proof-box">
            ${isPdf ? `<iframe class="proof-frame" src="${esc(p.proof.dataUrl)}" title="PDF"></iframe>` : `<img class="proof-img" src="${esc(p.proof.dataUrl)}" alt="${esc(p.proof.name)}" />`}
          </div>
          <div class="actions">
            <a class="btn navy sm" href="${esc(p.proof.dataUrl)}" download="${esc(p.proof.name || "comprovativo")}">${esc(t("pay.downloadProof"))} (${esc(p.proof.name)})</a>
          </div>
        </div>
      </div>`;
  }

  function renderRequests() {
    const slot = (r) => r.days.map((d) => t("day." + d).slice(0, 3)).join(", ") + " · " + r.time;
    return `
      <h1>${esc(t("m.requests"))}</h1>
      ${db.requests.length === 0 ? `<p class="muted">${esc(t("empty"))}</p>` : `
        <table>
          <thead><tr><th>${esc(t("tbl.child"))}</th><th>${esc(t("tbl.plan"))}</th><th>${esc(t("tbl.schedule"))}</th><th>${esc(t("tbl.status"))}</th></tr></thead>
          <tbody>
            ${[...db.requests].reverse().map((r) => {
              const tutors = db.users.filter((u) => u.role === "tutor" && u.active !== false && u.plans?.includes(r.planId));
              return `
                <tr>
                  <td><b>${esc(find("children", r.childId)?.name)}</b><br><small class="muted">${esc(find("users", r.parentId)?.name)}</small></td>
                  <td>${esc(t("plan." + r.planId))}<br><small class="muted">${r.subjects.map((s) => esc(t("subj." + s))).join(", ")}</small></td>
                  <td>${esc(slot(r))}<br><small class="muted">${esc(r.address)}</small></td>
                  <td>
                    ${r.status === "pending" ? `
                      <form class="row" data-approve-req="${esc(r.id)}">
                        <select name="tutorId" required>
                          <option value="">${esc(t("pickTutor"))}</option>
                          ${tutors.map((u) => `<option value="${esc(u.id)}">${esc(u.name)}</option>`).join("")}
                        </select>
                        <button class="btn green sm">${esc(t("approve"))}</button>
                      </form>` : `${badgeHtml(r.status)} <small>${esc(find("users", r.tutorId)?.name)}</small>`}
                  </td>
                </tr>`;
            }).join("")}
          </tbody>
        </table>`}`;
  }

  function renderTutors() {
    const tutors = db.users.filter((u) => u.role === "tutor");
    return `
      <h1>${esc(t("m.tutors"))}</h1>
      <form id="tutor-form" class="stack">
        ${ui.tutorMsg ? `<p class="${ui.tutorMsg === "tutor.created" ? "ok" : "err"}">${esc(t(ui.tutorMsg))}</p>` : ""}
        <label>${esc(t("name"))}<input name="name" required /></label>
        <label>${esc(t("email"))}<input name="email" type="email" required /></label>
        <label>${esc(t("phone"))}<input name="phone" type="tel" required /></label>
        <label>${esc(t("tutor.temp"))}<input name="password" required minlength="6" /></label>
        <fieldset><legend>${esc(t("tutor.plans"))}</legend>
          ${PLANS.map((p) => `<label class="chk"><input type="checkbox" name="plans" value="${p.id}" />${esc(t("plan." + p.id))}</label>`).join("")}
        </fieldset>
        <button class="btn navy">${esc(t("tutor.add"))}</button>
      </form>
      <table>
        <thead><tr><th>${esc(t("name"))}</th><th>${esc(t("tbl.contact"))}</th><th>${esc(t("tbl.plans"))}</th><th>${esc(t("tbl.status"))}</th><th /></tr></thead>
        <tbody>
          ${tutors.map((u) => `
            <tr>
              <td><b>${esc(u.name)}</b></td>
              <td>${esc(u.email)}<br><small class="muted">${esc(u.phone)}</small></td>
              <td>${(u.plans || []).map((p) => esc(t("plan." + p))).join(", ")}</td>
              <td>${badgeHtml(u.active === false ? "inactive" : "active")}</td>
              <td><button type="button" class="btn navy sm" data-toggle-tutor="${esc(u.id)}">${esc(u.active === false ? t("tutor.activate") : t("tutor.deactivate"))}</button></td>
            </tr>`).join("")}
        </tbody>
      </table>`;
  }

  function renderStudents(user) {
    const list = db.requests.filter((r) => r.tutorId === user.id && r.status === "active");
    const slot = (r) => r.days.map((d) => t("day." + d).slice(0, 3)).join(", ") + " · " + r.time;
    return `
      <h1>${esc(t("m.students"))}</h1>
      ${list.length === 0 ? `<p class="muted">${esc(t("empty"))}</p>` : `
        <table>
          <thead><tr><th>${esc(t("tbl.child"))}</th><th>${esc(t("tbl.plan"))}</th><th>${esc(t("tbl.schedule"))}</th><th>${esc(t("tbl.address"))}</th></tr></thead>
          <tbody>${list.map((r) => `<tr><td>${esc(find("children", r.childId)?.name)}</td><td>${esc(t("plan." + r.planId))}</td><td>${esc(slot(r))}</td><td>${esc(r.address)}</td></tr>`).join("")}</tbody>
        </table>`}`;
  }

  function renderSessions(user) {
    const students = db.requests.filter((r) => r.tutorId === user.id && r.status === "active");
    const mine = db.sessions.filter((s) => s.tutorId === user.id);
    const childName = (reqId) => find("children", find("requests", reqId)?.childId)?.name || "—";
    return `
      <h1>${esc(t("m.sessions"))}</h1>
      <form id="session-form" class="stack">
        <label>${esc(t("ses.student"))}
          <select name="requestId" required><option value=""></option>${students.map((r) => `<option value="${esc(r.id)}">${esc(childName(r.id))}</option>`).join("")}</select>
        </label>
        <label>${esc(t("tbl.date"))}<input type="date" name="date" value="${isoDate(new Date())}" required /></label>
        <label>${esc(t("ses.note"))}<textarea name="note" required></textarea></label>
        <button class="btn navy">${esc(t("ses.add"))}</button>
      </form>
      ${mine.length > 0 ? `
        <table>
          <thead><tr><th>${esc(t("tbl.date"))}</th><th>${esc(t("ses.student"))}</th><th>${esc(t("tbl.note"))}</th></tr></thead>
          <tbody>${mine.map((s) => `<tr><td>${esc(s.date)}</td><td>${esc(childName(s.requestId))}</td><td>${esc(s.note)}</td></tr>`).join("")}</tbody>
        </table>` : ""}`;
  }

  function renderCalendar(user) {
    const students = db.requests.filter((r) => r.tutorId === user.id && r.status === "active");
    const cancellations = db.cancellations || [];
    const todayStr = isoDate(new Date());
    const locale = lang === "pt" ? "pt-PT" : "en-US";
    const fmtShort = (d) => d.toLocaleDateString(locale, { day: "2-digit", month: "short" });
    const weekEnd = addDays(ui.weekStart, 6);

    return `
      <h1>${esc(t("m.calendar"))}</h1>
      <div class="cal-bar card">
        <div class="row-tight">
          <button type="button" class="btn outline sm" id="cal-prev">← ${esc(t("cal.prev"))}</button>
          <button type="button" class="btn navy sm" id="cal-today">${esc(t("cal.today"))}</button>
          <button type="button" class="btn outline sm" id="cal-next">${esc(t("cal.next"))} →</button>
        </div>
        <strong class="cal-range">${esc(fmtShort(ui.weekStart))} – ${esc(fmtShort(weekEnd))} ${weekEnd.getFullYear()}</strong>
      </div>
      <div class="cal-grid">
        ${WEEK_DAYS.map((dayKey, idx) => {
          const dayDate = addDays(ui.weekStart, idx);
          const dateStr = isoDate(dayDate);
          const lessons = students.filter((r) => r.days.includes(dayKey)).sort((a, b) => a.time.localeCompare(b.time));
          return `
            <div class="cal-day${dateStr === todayStr ? " today" : ""}">
              <div class="cal-day-head"><b>${esc(t("day." + dayKey))}</b><span>${esc(fmtShort(dayDate))}</span></div>
              <div class="cal-day-body">
                ${lessons.length === 0 ? `<p class="muted cal-empty">${esc(t("cal.noLessons"))}</p>` : lessons.map((r) => {
                  const child = find("children", r.childId);
                  const parent = find("users", r.parentId);
                  const cancelled = cancellations.find((c) => c.requestId === r.id && c.date === dateStr);
                  return `
                    <article class="cal-card${cancelled ? " cancelled" : ""}">
                      <div class="cal-time">
                        <strong>${esc(r.time)} – ${esc(endTime(r.time))}</strong>
                        ${cancelled ? badgeHtml("rejected", "pay").replace(esc(t("pay.rejected")), esc(t("cal.cancelled"))) : ""}
                      </div>
                      <div class="cal-student">${esc(child?.name || "—")}</div>
                      <small class="muted">${esc(t("plan." + r.planId))}${r.subjects?.length ? ` (${r.subjects.map((s) => esc(t("subj." + s))).join(", ")})` : ""}</small>
                      <div class="cal-loc"><small><b>${esc(t("cal.location"))}:</b> ${esc(r.address)}</small></div>
                      <div class="cal-parent"><small class="muted">${esc(parent?.name || "")}${parent?.phone ? ` · ${esc(parent.phone)}` : ""}</small></div>
                      ${cancelled ? `
                        <div class="stack-xs mt-sm">
                          <small class="err">${esc(cancelled.reason)}</small>
                          <div class="row-tight">
                            <button type="button" class="btn green sm" data-cal-notify="${esc(r.id)}|${esc(dateStr)}">${esc(t("cal.notifyWa"))}</button>
                            <button type="button" class="btn outline sm" data-cal-restore="${esc(r.id)}|${esc(dateStr)}">${esc(t("cal.restore"))}</button>
                          </div>
                        </div>` : `
                        <div class="mt-sm">
                          <button type="button" class="btn red sm" data-cal-cancel="${esc(r.id)}|${esc(dateStr)}">${esc(t("cal.cancel"))}</button>
                        </div>`}
                    </article>`;
                }).join("")}
              </div>
            </div>`;
        }).join("")}
      </div>
      ${renderCalModal(user)}`;
  }

  function buildWaMessage(user, modal) {
    const [y, m, d] = modal.dateStr.split("-");
    const niceDate = `${d}/${m}/${y}`;
    const range = `${modal.req.time} – ${endTime(modal.req.time)}`;
    if (lang === "pt") {
      return `Olá ${modal.parent?.name || ""}, informamos pela Academia Luminar que a aula de ${modal.childName} marcada para ${niceDate} às ${range} (${modal.req.address}) foi cancelada pelo professor ${user.name}. Motivo: ${modal.reason}. Entraremos em contacto para reagendar.`;
    }
    return `Hello ${modal.parent?.name || ""}, Academia Luminar informs you that ${modal.childName}'s lesson scheduled for ${niceDate} at ${range} (${modal.req.address}) has been cancelled by tutor ${user.name}. Reason: ${modal.reason}. We will reach out to reschedule.`;
  }

  function renderCalModal(user) {
    const m = ui.calModal;
    if (!m) return "";
    const msg = m.done ? buildWaMessage(user, m) : "";
    return `
      <div class="modal-backdrop" id="cal-backdrop">
        <div class="modal">
          <div class="modal-head">
            <h3>${esc(t("cal.cancelTitle"))}</h3>
            <button type="button" class="btn sm outline" id="btn-close-cal">${esc(t("cal.close"))}</button>
          </div>
          <p class="muted">
            <b>${esc(m.childName)}</b> · ${esc(m.dateStr)} (${esc(m.req.time)} – ${esc(endTime(m.req.time))})<br>
            <b>${esc(t("cal.location"))}:</b> ${esc(m.req.address)}<br>
            <b>${esc(t("tbl.parent"))}:</b> ${esc(m.parent?.name)} (${esc(m.parent?.phone || "—")})
          </p>
          ${!m.done ? `
            <form id="cal-cancel-form">
              <div class="chips mb-sm">
                ${["cal.preset1", "cal.preset2", "cal.preset3", "cal.preset4"].map((k) => `<button type="button" class="chip-btn" data-preset="${esc(t(k))}">${esc(t(k))}</button>`).join("")}
              </div>
              <label>${esc(t("cal.reason"))}<textarea id="cal-reason" required>${esc(m.reason)}</textarea></label>
              <div class="row-tight">
                <button class="btn red">${esc(t("cal.confirmCancel"))}</button>
                <button type="button" class="btn outline" id="btn-cancel-cal">${esc(t("pay.cancelEdit"))}</button>
              </div>
            </form>` : `
            <div>
              <p class="ok">${esc(t("cal.cancelled"))}: ${esc(m.reason)}</p>
              <textarea readonly>${esc(msg)}</textarea>
              <div class="actions">
                <a class="btn green" href="${esc(waHref(m.parent?.phone, msg))}" target="_blank" rel="noopener noreferrer">${esc(t("cal.notifyWa"))}</a>
                <button type="button" class="btn navy" id="btn-copy-wa">${esc(ui.copied ? t("cal.copied") : t("cal.copyMsg"))}</button>
              </div>
            </div>`}
        </div>
      </div>`;
  }

  function render() {
    const { path, params } = parseHash();
    const user = currentUser();
    const root = document.getElementById("root");

    if (path.startsWith("/app") && !user) return go("#/login");

    let html = "";
    if (path === "/") html = publicLayout(path, renderHome());
    else if (path === "/login") html = publicLayout(path, renderLogin());
    else if (path === "/register") html = publicLayout(path, renderRegister());
    else if (path === "/app") html = appLayout(path, renderOverview(user));
    else if (path === "/app/children" && user?.role === "parent") html = appLayout(path, renderChildren(user));
    else if (path === "/app/enroll" && user?.role === "parent") html = appLayout(path, renderEnroll(user));
    else if (path === "/app/payments" && ["parent", "admin"].includes(user?.role)) html = appLayout(path, renderPayments(user, params));
    else if (path === "/app/requests" && user?.role === "admin") html = appLayout(path, renderRequests());
    else if (path === "/app/tutors" && user?.role === "admin") html = appLayout(path, renderTutors());
    else if (path === "/app/calendar" && user?.role === "tutor") html = appLayout(path, renderCalendar(user));
    else if (path === "/app/students" && user?.role === "tutor") html = appLayout(path, renderStudents(user));
    else if (path === "/app/sessions" && user?.role === "tutor") html = appLayout(path, renderSessions(user));
    else return go(user ? "#/app" : "#/");

    root.innerHTML = html;
    bindEvents(user);
  }

  function bindEvents(user) {
    document.querySelectorAll("[data-lang]").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));
    document.getElementById("btn-logout")?.addEventListener("click", () => {
      sessionId = null;
      saveJson("luminar_session_v2", null);
      go("#/");
    });

    document.getElementById("login-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const f = new FormData(e.target);
      const email = String(f.get("email") || "").trim().toLowerCase();
      const password = String(f.get("password") || "");
      const u = db.users.find((x) => x.email.toLowerCase() === email && x.password === password);
      if (!u) { ui.authMsg = "login.err"; return render(); }
      if (u.active === false) { ui.authMsg = "login.inactive"; return render(); }
      ui.authMsg = null;
      sessionId = u.id;
      saveJson("luminar_session_v2", u.id);
      go("#/app");
    });

    document.getElementById("register-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const f = new FormData(e.target);
      const email = String(f.get("email") || "").trim();
      if (db.users.some((u) => u.email.toLowerCase() === email.toLowerCase())) { ui.authMsg = "reg.exists"; return render(); }
      db.users.push({ id: uid(), role: "parent", name: String(f.get("name") || "").trim(), email, phone: String(f.get("phone") || "").trim(), password: String(f.get("password") || "") });
      saveDb();
      ui.authMsg = "reg.ok";
      render();
      setTimeout(() => { ui.authMsg = null; go("#/login"); }, 1200);
    });

    document.getElementById("child-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const f = new FormData(e.target);
      db.children.push({ id: uid(), parentId: user.id, name: String(f.get("name") || "").trim(), age: String(f.get("age") || ""), year: String(f.get("year") || "") });
      saveDb();
      render();
    });

    document.getElementById("enroll-plan")?.addEventListener("change", (e) => { ui.enrollPlan = e.target.value; render(); });
    document.getElementById("enroll-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const f = new FormData(e.target);
      const planId = String(f.get("planId"));
      const plan = PLANS.find((p) => p.id === planId);
      const childId = String(f.get("childId"));
      const subjects = f.getAll("subjects").map(String);
      const days = f.getAll("days").map(String);
      if (plan.minSubjects && subjects.length < plan.minSubjects) { ui.enrollErr = "err.subjects"; return render(); }
      if (days.length !== 3) { ui.enrollErr = "err.days"; return render(); }
      if (db.requests.some((r) => r.parentId === user.id && r.childId === childId && r.planId === planId)) { ui.enrollErr = "err.dup"; return render(); }
      ui.enrollErr = "";
      db.requests.push({ id: uid(), childId, parentId: user.id, planId, subjects: plan.minSubjects ? subjects : [], days, time: String(f.get("time")), address: String(f.get("address") || "").trim(), status: "pending", tutorId: null, createdAt: new Date().toISOString() });
      saveDb();
      render();
    });

    // Payments
    const updateExpectedAmount = () => {
      const targetVal = document.getElementById("pay-target")?.value || "";
      const typeVal = document.getElementById("pay-type")?.value || "monthly";
      if (targetVal.startsWith("req:")) {
        const req = find("requests", targetVal.slice(4));
        const plan = PLANS.find((p) => p.id === req?.planId);
        if (plan) document.getElementById("pay-amount").value = typeVal === "enrollment" ? plan.enrollment : plan.monthly;
      }
    };
    document.getElementById("pay-target")?.addEventListener("change", updateExpectedAmount);
    document.getElementById("pay-type")?.addEventListener("change", updateExpectedAmount);
    document.getElementById("btn-cancel-pay")?.addEventListener("click", () => { ui.payEditingId = null; ui.payProof = null; ui.payMsg = null; render(); });

    document.getElementById("pay-file")?.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const ok = file.type.startsWith("image/") || file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
      if (!ok || file.size > MAX_FILE_BYTES) { ui.payMsg = { type: "err", key: "pay.errFile" }; e.target.value = ""; return render(); }
      const reader = new FileReader();
      reader.onload = () => {
        ui.payMsg = null;
        ui.payProof = { name: file.name, type: file.type || "application/pdf", size: file.size, dataUrl: reader.result };
        const chip = document.getElementById("pay-file-chip");
        if (chip) chip.innerHTML = `<div class="file-chip">${esc(ui.payProof.name)} (${Math.round(ui.payProof.size / 1024)} KB)</div>`;
      };
      reader.readAsDataURL(file);
    });

    document.getElementById("payment-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const f = new FormData(e.target);
      const paidAmount = Number(f.get("paidAmount"));
      if (!paidAmount || paidAmount <= 0) { ui.payMsg = { type: "err", key: "pay.errAmount" }; return render(); }
      if (!ui.payProof) { ui.payMsg = { type: "err", key: "pay.errProof" }; return render(); }

      const targetVal = String(f.get("target") || document.getElementById("pay-target")?.value || "");
      const requestId = targetVal.startsWith("req:") ? targetVal.slice(4) : null;
      const childId = targetVal.startsWith("child:") ? targetVal.slice(6) : find("requests", requestId)?.childId || null;
      const type = String(f.get("type") || document.getElementById("pay-type")?.value || "monthly");
      const req = find("requests", requestId);
      const plan = PLANS.find((p) => p.id === req?.planId);
      const expected = plan ? (type === "enrollment" ? plan.enrollment : plan.monthly) : paidAmount;
      const now = new Date().toISOString();

      if (ui.payEditingId) {
        db.payments = db.payments.map((x) => x.id === ui.payEditingId ? { ...x, paidAmount, month: String(f.get("month")), ref: String(f.get("ref") || "").trim(), proof: ui.payProof, status: "submitted", rejectionReason: "", submittedAt: now } : x);
      } else {
        db.payments.unshift({ id: uid(), requestId, childId, parentId: user.id, type, amount: expected, paidAmount, month: String(f.get("month")), status: "submitted", ref: String(f.get("ref") || "").trim(), proof: ui.payProof, submittedAt: now });
      }
      saveDb();
      ui.payEditingId = null;
      ui.payProof = null;
      ui.payMsg = { type: "ok", key: "pay.submittedOk" };
      render();
    });

    document.querySelectorAll("[data-start-pay]").forEach((b) => b.addEventListener("click", () => {
      const p = db.payments.find((x) => x.id === b.dataset.startPay);
      if (!p) return;
      ui.payEditingId = p.id;
      ui.payProof = p.proof || null;
      ui.payMsg = null;
      window.scrollTo({ top: 0, behavior: "smooth" });
      render();
    }));

    document.querySelectorAll("[data-view-proof]").forEach((b) => b.addEventListener("click", () => { ui.proofPreview = b.dataset.viewProof; render(); }));
    document.getElementById("btn-close-proof")?.addEventListener("click", () => { ui.proofPreview = null; render(); });
    document.getElementById("proof-backdrop")?.addEventListener("click", (e) => { if (e.target.id === "proof-backdrop") { ui.proofPreview = null; render(); } });

    document.querySelectorAll("[data-approve-pay]").forEach((b) => b.addEventListener("click", () => {
      const id = b.dataset.approvePay;
      const p = db.payments.find((x) => x.id === id);
      db.payments = db.payments.map((x) => x.id === id ? { ...x, status: "paid", rejectionReason: "", reviewedAt: new Date().toISOString() } : x);
      if (p?.type === "enrollment" && p.requestId) db.requests = db.requests.map((r) => r.id === p.requestId ? { ...r, status: "active" } : r);
      saveDb();
      render();
    }));

    document.querySelectorAll("[data-toggle-reject]").forEach((b) => b.addEventListener("click", () => {
      ui.payRejectingId = ui.payRejectingId === b.dataset.toggleReject ? null : b.dataset.toggleReject;
      render();
    }));

    document.querySelectorAll("[data-reject-form]").forEach((form) => form.addEventListener("submit", (e) => {
      e.preventDefault();
      const id = form.dataset.rejectForm;
      const reason = String(new FormData(form).get("reason") || "").trim() || t("pay.rejectHint");
      db.payments = db.payments.map((x) => x.id === id ? { ...x, status: "rejected", rejectionReason: reason, reviewedAt: new Date().toISOString() } : x);
      ui.payRejectingId = null;
      saveDb();
      render();
    }));

    document.getElementById("pay-filter-status")?.addEventListener("change", (e) => { ui.payFilterStatus = e.target.value; render(); });
    document.getElementById("pay-filter-month")?.addEventListener("change", (e) => { ui.payFilterMonth = e.target.value; render(); });
    document.getElementById("btn-clear-month")?.addEventListener("click", () => { ui.payFilterMonth = ""; render(); });

    const getFilteredPayments = () => db.payments.filter((p) => {
      if (ui.payFilterStatus !== "all" && p.status !== ui.payFilterStatus) return false;
      if (ui.payFilterMonth && p.month !== ui.payFilterMonth) return false;
      return true;
    });

    document.getElementById("btn-export-xlsx")?.addEventListener("click", () => {
      if (!window.XLSX) return;
      const rows = getFilteredPayments().map((p) => {
        const req = find("requests", p.requestId);
        return {
          [t("tbl.child")]: find("children", p.childId || req?.childId)?.name || "—",
          [t("tbl.parent")]: find("users", p.parentId)?.name || "—",
          [t("tbl.plan")]: req ? t("plan." + req.planId) : "—",
          [t("tbl.type")]: t("pay.type." + p.type),
          [t("tbl.month")]: p.month || "—",
          [`${t("pay.expected")} (Kz)`]: p.amount,
          [`${t("pay.declared")} (Kz)`]: p.paidAmount ?? p.amount,
          [t("pay.ref")]: p.ref || "—",
          [t("tbl.status")]: t("pay." + p.status),
          [t("tbl.proof")]: p.proof ? p.proof.name : t("pay.noProof"),
        };
      });
      const ws = window.XLSX.utils.json_to_sheet(rows);
      const wb = window.XLSX.utils.book_new();
      window.XLSX.utils.book_append_sheet(wb, ws, "Pagamentos");
      window.XLSX.writeFile(wb, `academia-luminar-pagamentos-${ui.payFilterMonth || "todos"}.xlsx`);
    });

    document.getElementById("btn-export-pdf")?.addEventListener("click", () => {
      if (!window.jspdf) return;
      const list = getFilteredPayments();
      const doc = new window.jspdf.jsPDF({ orientation: "landscape" });
      doc.setFillColor(11, 31, 75);
      doc.rect(0, 0, doc.internal.pageSize.getWidth(), 24, "F");
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(16);
      doc.text("Academia Luminar", 14, 11);
      doc.setFontSize(10);
      doc.text(`${t("m.payments")} — ${new Date().toLocaleDateString(lang === "pt" ? "pt-PT" : "en-US")}`, 14, 18);
      doc.autoTable({
        startY: 32,
        head: [[t("tbl.child"), t("tbl.parent"), t("tbl.plan"), t("tbl.type"), t("tbl.month"), t("pay.expected"), t("pay.declared"), t("tbl.status")]],
        body: list.map((p) => {
          const req = find("requests", p.requestId);
          return [find("children", p.childId || req?.childId)?.name || "—", find("users", p.parentId)?.name || "—", req ? t("plan." + req.planId) : "—", t("pay.type." + p.type), p.month || "—", kz(p.amount), kz(p.paidAmount ?? p.amount), t("pay." + p.status)];
        }),
        headStyles: { fillColor: [11, 31, 75] },
        styles: { fontSize: 9 },
      });
      doc.save(`academia-luminar-pagamentos-${ui.payFilterMonth || "todos"}.pdf`);
    });

    // Admin Requests & Tutors
    document.querySelectorAll("[data-approve-req]").forEach((form) => form.addEventListener("submit", (e) => {
      e.preventDefault();
      const id = form.dataset.approveReq;
      const tutorId = String(new FormData(form).get("tutorId"));
      const r = find("requests", id);
      const plan = PLANS.find((p) => p.id === r?.planId);
      if (!r || !plan || !tutorId) return;
      db.requests = db.requests.map((x) => x.id === id ? { ...x, status: "approved", tutorId } : x);
      db.payments.push(
        { id: uid(), requestId: r.id, parentId: r.parentId, type: "enrollment", amount: plan.enrollment, status: "due", ref: "" },
        { id: uid(), requestId: r.id, parentId: r.parentId, type: "monthly", amount: plan.monthly, month: currentMonth(), status: "due", ref: "" }
      );
      saveDb();
      render();
    }));

    document.getElementById("tutor-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const f = new FormData(e.target);
      const name = String(f.get("name") || "").trim();
      const email = String(f.get("email") || "").trim();
      const plans = f.getAll("plans").map(String);
      if (!name) { ui.tutorMsg = "err.blank"; return render(); }
      if (plans.length === 0) { ui.tutorMsg = "err.plans"; return render(); }
      if (db.users.some((u) => u.email.toLowerCase() === email.toLowerCase())) { ui.tutorMsg = "reg.exists"; return render(); }
      db.users.push({ id: uid(), role: "tutor", name, email, phone: String(f.get("phone") || "").trim(), password: String(f.get("password") || ""), plans, active: true });
      saveDb();
      ui.tutorMsg = "tutor.created";
      render();
    });

    document.querySelectorAll("[data-toggle-tutor]").forEach((b) => b.addEventListener("click", () => {
      const id = b.dataset.toggleTutor;
      db.users = db.users.map((u) => u.id === id ? { ...u, active: u.active === false } : u);
      saveDb();
      render();
    }));

    // Tutor Sessions & Calendar
    document.getElementById("session-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const f = new FormData(e.target);
      db.sessions.unshift({ id: uid(), tutorId: user.id, requestId: String(f.get("requestId")), date: String(f.get("date")), note: String(f.get("note") || "").trim() });
      saveDb();
      render();
    });

    document.getElementById("cal-prev")?.addEventListener("click", () => { ui.weekStart = addDays(ui.weekStart, -7); render(); });
    document.getElementById("cal-today")?.addEventListener("click", () => { ui.weekStart = getMonday(new Date()); render(); });
    document.getElementById("cal-next")?.addEventListener("click", () => { ui.weekStart = addDays(ui.weekStart, 7); render(); });

    document.querySelectorAll("[data-cal-cancel]").forEach((b) => b.addEventListener("click", () => {
      const [reqId, dateStr] = b.dataset.calCancel.split("|");
      const req = find("requests", reqId);
      ui.copied = false;
      ui.calModal = { req, dateStr, childName: find("children", req?.childId)?.name || "—", parent: find("users", req?.parentId), reason: t("cal.preset1"), done: false };
      render();
    }));

    document.querySelectorAll("[data-cal-notify]").forEach((b) => b.addEventListener("click", () => {
      const [reqId, dateStr] = b.dataset.calNotify.split("|");
      const req = find("requests", reqId);
      const cancel = (db.cancellations || []).find((c) => c.requestId === reqId && c.date === dateStr);
      ui.copied = false;
      ui.calModal = { req, dateStr, childName: find("children", req?.childId)?.name || "—", parent: find("users", req?.parentId), reason: cancel?.reason || "", done: true };
      render();
    }));

    document.querySelectorAll("[data-cal-restore]").forEach((b) => b.addEventListener("click", () => {
      const [reqId, dateStr] = b.dataset.calRestore.split("|");
      db.cancellations = (db.cancellations || []).filter((c) => !(c.requestId === reqId && c.date === dateStr));
      saveDb();
      render();
    }));

    document.getElementById("btn-close-cal")?.addEventListener("click", () => { ui.calModal = null; render(); });
    document.getElementById("btn-cancel-cal")?.addEventListener("click", () => { ui.calModal = null; render(); });
    document.getElementById("cal-backdrop")?.addEventListener("click", (e) => { if (e.target.id === "cal-backdrop") { ui.calModal = null; render(); } });
    document.querySelectorAll("[data-preset]").forEach((b) => b.addEventListener("click", () => {
      const ta = document.getElementById("cal-reason");
      if (ta) ta.value = b.dataset.preset;
    }));

    document.getElementById("cal-cancel-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!ui.calModal) return;
      const reason = (document.getElementById("cal-reason")?.value || "").trim() || t("cal.preset1");
      db.cancellations = [
        { id: uid(), requestId: ui.calModal.req.id, tutorId: user.id, parentId: ui.calModal.req.parentId, childId: ui.calModal.req.childId, date: ui.calModal.dateStr, time: ui.calModal.req.time, address: ui.calModal.req.address, reason, createdAt: new Date().toISOString() },
        ...(db.cancellations || []).filter((c) => !(c.requestId === ui.calModal.req.id && c.date === ui.calModal.dateStr)),
      ];
      saveDb();
      ui.calModal.reason = reason;
      ui.calModal.done = true;
      render();
    });

    document.getElementById("btn-copy-wa")?.addEventListener("click", async () => {
      if (!ui.calModal) return;
      try {
        await navigator.clipboard.writeText(buildWaMessage(user, ui.calModal));
        ui.copied = true;
        render();
      } catch {
        ui.copied = false;
      }
    });
  }

  window.addEventListener("hashchange", render);
  window.addEventListener("DOMContentLoaded", render);
})();
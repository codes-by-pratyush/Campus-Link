const appState = {
  currentView: "requests",
  earningsOpen: false,
  searchQuery: "",
  coins: 1250,
};

const viewMeta = {
  requests: {
    eyebrow: "Requests",
    title: "Incoming lesson requests",
    subtitle: "Review new student requests, accept the right sessions, and keep your teaching queue organized.",
  },
  schedule: {
    eyebrow: "Pending Schedule",
    title: "Upcoming sessions",
    subtitle: "Manage accepted lessons, check the next student sessions, and launch the class when it is time.",
  },
  history: {
    eyebrow: "History",
    title: "History of taught lessons",
    subtitle: "Look back at completed sessions, topics covered, and coins earned across recent teaching activity.",
  },
  tasks: {
    eyebrow: "Tasks",
    title: "Tutor tasks",
    subtitle: "Stay on top of profile completion, subject verification, and pending tutor-side actions.",
  },
  settings: {
    eyebrow: "Settings",
    title: "Tutor settings",
    subtitle: "Update profile information, preferences, and workflow settings for your teaching workspace.",
  },
  help: {
    eyebrow: "Help",
    title: "Help and support",
    subtitle: "Find quick answers, support details, and guidance on handling sessions and requests.",
  },
  logout: {
    eyebrow: "Logout",
    title: "Leave tutor dashboard",
    subtitle: "Wrap up the current workspace and return to the homepage when you are done.",
  },
};

const tutorData = {
  requests: [
    {
      id: "req-1",
      student: "Aarav Mehta",
      subject: "Data Structures",
      topic: "Binary tree traversal",
      time: "Today, 6:30 PM",
    },
    {
      id: "req-2",
      student: "Sana Joseph",
      subject: "Calculus II",
      topic: "Infinite series convergence",
      time: "Today, 8:00 PM",
    },
    {
      id: "req-3",
      student: "Neha Kapoor",
      subject: "Organic Chemistry",
      topic: "Reaction mechanism revision",
      time: "Tomorrow, 5:15 PM",
    },
  ],
  schedule: [
    {
      id: "sch-1",
      student: "Rohit Nair",
      subject: "Discrete Math",
      topic: "Induction proofs",
      time: "Tomorrow, 7:00 PM",
    },
    {
      id: "sch-2",
      student: "Mitali Das",
      subject: "Computer Networks",
      topic: "Transport layer basics",
      time: "Fri, 4:30 PM",
    },
  ],
  history: [
    {
      student: "Isha Verma",
      subject: "Calculus II",
      date: "April 5, 2026",
      topic: "Limits and continuity",
      coins: "+120",
    },
    {
      student: "Dev Patel",
      subject: "Data Structures",
      date: "April 4, 2026",
      topic: "Binary search trees",
      coins: "+180",
    },
    {
      student: "Ananya Gupta",
      subject: "Organic Chemistry",
      date: "April 2, 2026",
      topic: "Named reactions",
      coins: "+150",
    },
  ],
  tasks: [
    { title: "Complete profile", detail: "Add a short bio and preferred teaching style.", status: "Pending" },
    { title: "Verify subjects", detail: "Upload proof for Data Structures and Calculus tutoring.", status: "Needs action" },
    { title: "Update weekly availability", detail: "Set your available slots for next week.", status: "Pending" },
  ],
  settings: [
    { title: "Session reminders", description: "Receive reminders before upcoming accepted lessons.", enabled: true },
    { title: "Auto-accept matching requests", description: "Allow instant booking for repeat students.", enabled: false },
    { title: "Earnings summary email", description: "Get a weekly digest of sessions and coins earned.", enabled: true },
    { title: "Teaching mode visibility", description: "Display your online availability to students.", enabled: true },
  ],
  help: [
    {
      title: "How do I accept a request?",
      detail: "Open Requests and click Accept. The lesson moves to Pending Schedule automatically.",
    },
    {
      title: "How do payouts work?",
      detail: "Coins are added after a lesson is completed and reflected in your earnings panel.",
    },
    {
      title: "Need support?",
      detail: "Contact tutor-support@campuslink.io or call +91 98765 43210.",
    },
  ],
  earnings: [
    { label: "Data Structures lesson with Dev Patel", amount: "+180 Coins", time: "April 4, 2026" },
    { label: "Organic Chemistry lesson with Ananya Gupta", amount: "+150 Coins", time: "April 2, 2026" },
    { label: "Weekly tutor bonus", amount: "+70 Coins", time: "April 1, 2026" },
  ],
};

const navItems = document.querySelectorAll(".nav-item");
const dynamicContent = document.querySelector("#dynamicContent");
const searchInput = document.querySelector("#searchInput");
const earningsPanel = document.querySelector("#earningsPanel");
const earningsButton = document.querySelector("#earningsButton");
const earningsClose = document.querySelector("#earningsClose");
const pageOverlay = document.querySelector("#pageOverlay");
const mobileToggle = document.querySelector("#mobileToggle");
const viewEyebrow = document.querySelector("#viewEyebrow");
const viewTitle = document.querySelector("#viewTitle");
const viewSubtitle = document.querySelector("#viewSubtitle");
const walletTransactions = document.querySelector("#walletTransactions");
const walletBalanceValue = document.querySelector("#walletBalanceValue");
const coinBalanceLabel = document.querySelector("#coinBalanceLabel");

window.CampusLinkAuth.requireRole("tutor", "login.html");

let renderToken = 0;

function updateHeaderCopy() {
  const meta = viewMeta[appState.currentView];
  viewEyebrow.textContent = meta.eyebrow;
  viewTitle.textContent = meta.title;
  viewSubtitle.textContent = meta.subtitle;
}

function updateActiveNav() {
  navItems.forEach((item) => {
    item.classList.toggle("is-active", item.dataset.view === appState.currentView);
  });
}

function updateEarningsUI() {
  const balanceText = `${appState.coins} Coins`;
  walletBalanceValue.textContent = balanceText;
  coinBalanceLabel.textContent = balanceText;
  earningsButton.setAttribute("aria-expanded", String(appState.earningsOpen));
  earningsPanel.setAttribute("aria-hidden", String(!appState.earningsOpen));
  document.body.classList.toggle("wallet-open", appState.earningsOpen);

  walletTransactions.innerHTML = tutorData.earnings
    .map(
      (item) => `
        <article class="wallet-row">
          <strong>${item.label}</strong>
          <span>${item.time}</span>
          <span>${item.amount}</span>
        </article>
      `
    )
    .join("");
}

function filterItems(items, fields) {
  if (!appState.searchQuery) {
    return items;
  }

  const query = appState.searchQuery.toLowerCase();
  return items.filter((item) =>
    fields.some((field) => String(item[field] || "").toLowerCase().includes(query))
  );
}

function renderStatsRow() {
  const totalSessions = tutorData.schedule.length + tutorData.history.length;
  const totalRequests = tutorData.requests.length;
  const rating = "4.9 / 5";

  return `
    <section class="stats-grid">
      <article class="stat-card">
        <span class="stat-label">Total Sessions</span>
        <strong>${totalSessions}</strong>
        <span>Accepted and completed lessons in your current dashboard data.</span>
      </article>
      <article class="stat-card">
        <span class="stat-label">Coins Earned</span>
        <strong>${appState.coins}</strong>
        <span>Total visible teaching earnings across lessons and bonuses.</span>
      </article>
      <article class="stat-card">
        <span class="stat-label">Pending Requests</span>
        <strong>${totalRequests}</strong>
        <span>Student requests waiting for your response.</span>
      </article>
      <article class="stat-card">
        <span class="stat-label">Rating</span>
        <strong>${rating}</strong>
        <span>Average student feedback across recent completed lessons.</span>
      </article>
    </section>
  `;
}

function renderRequestsView() {
  const requests = filterItems(tutorData.requests, ["student", "subject", "topic", "time"]);

  return `
    ${renderStatsRow()}
    <section class="section-block">
      <div class="section-title-row">
        <div>
          <h2>New requests</h2>
          <p>Accept requests that fit your availability or reject them to clear the queue.</p>
        </div>
      </div>
      <div class="message-list">
        ${
          requests.length
            ? requests
                .map(
                  (request) => `
                    <article class="list-card">
                      <div class="schedule-row">
                        <div class="schedule-main">
                          <strong>${request.student}</strong>
                          <span>${request.subject}</span>
                          <p>${request.topic}</p>
                        </div>
                        <div class="subject-actions">
                          <span class="time-pill">${request.time}</span>
                          <button class="action-button" type="button" data-accept-request="${request.id}">Accept</button>
                          <button class="secondary-action" type="button" data-reject-request="${request.id}">Reject</button>
                        </div>
                      </div>
                    </article>
                  `
                )
                .join("")
            : `
              <article class="empty-state">
                <p>No pending requests. Your request queue is clear right now.</p>
              </article>
            `
        }
      </div>
    </section>
  `;
}

function renderScheduleView() {
  const schedule = filterItems(tutorData.schedule, ["student", "subject", "topic", "time"]);

  return `
    ${renderStatsRow()}
    <section class="section-block">
      <div class="section-title-row">
        <div>
          <h2>Pending schedule</h2>
          <p>Upcoming accepted lessons waiting to be started.</p>
        </div>
      </div>
      <div class="schedule-list">
        ${
          schedule.length
            ? schedule
                .map(
                  (session) => `
                    <article class="list-card">
                      <div class="schedule-row">
                        <div class="schedule-main">
                          <strong>${session.student}</strong>
                          <span>${session.subject}</span>
                          <p>${session.topic}</p>
                        </div>
                        <div class="subject-actions">
                          <span class="time-pill">${session.time}</span>
                          <button class="action-button" type="button">Start Session</button>
                        </div>
                      </div>
                    </article>
                  `
                )
                .join("")
            : `
              <article class="empty-state">
                <p>No accepted sessions yet. Accept requests to build your teaching schedule.</p>
              </article>
            `
        }
      </div>
    </section>
  `;
}

function renderHistoryView() {
  const history = filterItems(tutorData.history, ["student", "subject", "topic", "date", "coins"]);

  return `
    <section class="section-block">
      <div class="section-title-row">
        <div>
          <h2>Completed lessons</h2>
          <p>Past lessons, topics taught, and coins earned from completed tutoring sessions.</p>
        </div>
      </div>
      <div class="message-list">
        ${history
          .map(
            (lesson) => `
              <article class="list-card">
                <div class="message-row">
                  <div class="message-main">
                    <strong>${lesson.student}</strong>
                    <span>${lesson.subject}</span>
                    <p>${lesson.topic} | ${lesson.date}</p>
                  </div>
                  <span class="progress-pill">${lesson.coins}</span>
                </div>
              </article>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderTasksView() {
  return `
    <section class="section-block">
      <div class="section-title-row">
        <div>
          <h2>Pending tutor tasks</h2>
          <p>Keep your profile and subject approvals up to date.</p>
        </div>
      </div>
      <div class="tools-grid">
        ${tutorData.tasks
          .map(
            (task) => `
              <article class="tool-card">
                <span class="small-label">Task</span>
                <h3>${task.title}</h3>
                <p>${task.detail}</p>
                <div class="tool-actions">
                  <span class="status-pill">${task.status}</span>
                  <button class="tool-button" type="button">Open</button>
                </div>
              </article>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderSettingsView() {
  return `
    <section class="section-block">
      <div class="section-title-row">
        <div>
          <h2>Settings</h2>
          <p>Manage your tutor profile, preferences, and visibility.</p>
        </div>
      </div>
      <div class="settings-grid">
        ${tutorData.settings
          .map(
            (setting) => `
              <article class="setting-card">
                <div class="setting-row">
                  <div class="setting-copy">
                    <strong>${setting.title}</strong>
                    <span>${setting.description}</span>
                    <p>Tutor preference</p>
                  </div>
                  <span class="toggle ${setting.enabled ? "is-on" : ""}"></span>
                </div>
              </article>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderHelpView() {
  return `
    <section class="section-block">
      <div class="section-title-row">
        <div>
          <h2>Help</h2>
          <p>Quick answers and support details for tutor-side questions.</p>
        </div>
      </div>
      <div class="message-list">
        ${tutorData.help
          .map(
            (item) => `
              <article class="list-card">
                <div class="message-main">
                  <strong>${item.title}</strong>
                  <span>${item.detail}</span>
                </div>
              </article>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderLogoutView() {
  return `
    <section class="logout-card">
      <div>
        <h2>Ready to sign out?</h2>
        <p>Your tutor requests, schedule, and earnings view are all saved. You can return to the homepage whenever you are done.</p>
      </div>
      <div class="subject-actions">
        <button class="secondary-action" type="button" data-view-reset="requests">Stay here</button>
        <button class="action-button" type="button" data-logout="true">Logout</button>
      </div>
    </section>
  `;
}

function renderLoadingState() {
  return `
    <div class="loading-state">
      <div class="loading-bar"></div>
      <div class="loading-grid">
        <div class="loading-card"></div>
        <div class="loading-card"></div>
        <div class="loading-card"></div>
      </div>
    </div>
  `;
}

function renderCurrentView() {
  switch (appState.currentView) {
    case "requests":
      return renderRequestsView();
    case "schedule":
      return renderScheduleView();
    case "history":
      return renderHistoryView();
    case "tasks":
      return renderTasksView();
    case "settings":
      return renderSettingsView();
    case "help":
      return renderHelpView();
    case "logout":
      return renderLogoutView();
    default:
      return renderRequestsView();
  }
}

function closeSidebar() {
  document.body.classList.remove("sidebar-open");
}

function switchView(nextView, withLoading = true) {
  appState.currentView = nextView;
  updateActiveNav();
  updateHeaderCopy();
  closeSidebar();

  const token = ++renderToken;

  if (withLoading) {
    dynamicContent.classList.add("is-loading");
    dynamicContent.innerHTML = renderLoadingState();
  }

  window.setTimeout(() => {
    if (token !== renderToken) {
      return;
    }

    dynamicContent.innerHTML = renderCurrentView();
    dynamicContent.classList.remove("is-loading");
  }, withLoading ? 180 : 0);
}

function toggleEarnings(isOpen) {
  appState.earningsOpen = isOpen;
  updateEarningsUI();
}

function handleSearch() {
  appState.searchQuery = searchInput.value.trim();
  switchView(appState.currentView, false);
}

function acceptRequest(requestId) {
  const requestIndex = tutorData.requests.findIndex((request) => request.id === requestId);
  if (requestIndex === -1) {
    return;
  }

  const request = tutorData.requests.splice(requestIndex, 1)[0];
  tutorData.schedule.unshift({
    id: `sch-${Date.now()}`,
    student: request.student,
    subject: request.subject,
    topic: request.topic,
    time: request.time,
  });

  switchView("schedule", false);
}

function rejectRequest(requestId) {
  tutorData.requests = tutorData.requests.filter((request) => request.id !== requestId);
  switchView("requests", false);
}

navItems.forEach((item) => {
  item.addEventListener("click", () => switchView(item.dataset.view));
});

earningsButton.addEventListener("click", () => toggleEarnings(true));
earningsClose.addEventListener("click", () => toggleEarnings(false));

mobileToggle.addEventListener("click", () => {
  document.body.classList.toggle("sidebar-open");
});

pageOverlay.addEventListener("click", () => {
  closeSidebar();
  toggleEarnings(false);
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeSidebar();
    toggleEarnings(false);
  }
});

searchInput.addEventListener("input", handleSearch);

dynamicContent.addEventListener("click", (event) => {
  const acceptButton = event.target.closest("[data-accept-request]");
  if (acceptButton) {
    acceptRequest(acceptButton.dataset.acceptRequest);
    return;
  }

  const rejectButton = event.target.closest("[data-reject-request]");
  if (rejectButton) {
    rejectRequest(rejectButton.dataset.rejectRequest);
    return;
  }

  const resetButton = event.target.closest("[data-view-reset]");
  if (resetButton) {
    switchView(resetButton.dataset.viewReset, false);
    return;
  }

  const logoutButton = event.target.closest("[data-logout]");
  if (logoutButton) {
    window.CampusLinkAuth.logout();
    window.location.href = "login.html?role=tutor";
  }
});

updateActiveNav();
updateHeaderCopy();
updateEarningsUI();
switchView("requests", false);

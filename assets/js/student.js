const appState = {
  currentView: "boards",
  selectedSubjectId: null,
  expandedTopics: new Set(["calc-limits"]),
  walletOpen: false,
  searchQuery: "",
  balance: 320,
  tutorFilters: {
    subject: "All Subjects",
    college: "All Colleges",
    rating: "All Ratings",
    combo: "All",
  },
};

const viewMeta = {
  boards: {
    eyebrow: "Boards",
    title: "Learning boards",
    subtitle: "Track progress, upcoming sessions, and active tutor support across all your subjects.",
  },
  schedule: {
    eyebrow: "Plan Schedule",
    title: "Upcoming learning plan",
    subtitle: "Review your next sessions, time blocks, and the tutors guiding each slot.",
  },
  messages: {
    eyebrow: "Messages",
    title: "Tutor conversations",
    subtitle: "Stay on top of replies, follow-ups, and revision notes without leaving the dashboard.",
  },
  tutors: {
    eyebrow: "Previous Tutors",
    title: "Tutor selection and history",
    subtitle: "Filter tutors by subject, college, rating, and combo type, then book a weekly slot instantly.",
  },
  tools: {
    eyebrow: "Tools",
    title: "Study tools",
    subtitle: "Access quick revision, note packs, and saved resources that help you move faster.",
  },
  roadmap: {
    eyebrow: "Roadmap",
    title: "Progress roadmap",
    subtitle: "See completed topics, remaining milestones, and what to focus on next.",
  },
  settings: {
    eyebrow: "Settings",
    title: "Account settings",
    subtitle: "Manage profile preferences, reminders, and dashboard behavior for your study flow.",
  },
  faq: {
    eyebrow: "Help / FAQ",
    title: "Help and frequently asked questions",
    subtitle: "Find quick answers about booking, coins, tutors, and how to use the dashboard efficiently.",
  },
  logout: {
    eyebrow: "Logout",
    title: "Leave dashboard",
    subtitle: "Review your status before signing out of your learning workspace.",
  },
};

const dashboardData = {
  subjects: [
    {
      id: "calculus",
      code: "MA",
      name: "Calculus II",
      description: "Limits, applications, and problem sets for weekly engineering math tutorials.",
      progress: 74,
      lastTutor: "Riya Sharma",
      nextSession: "Today, 6:30 PM",
      streak: "5-day revision streak",
      notes: "Focus on convergence tests before Friday's quiz.",
      topics: [
        {
          id: "calc-limits",
          code: "T1",
          title: "Limits and continuity",
          progress: "Completed 8/10",
          tutor: "Riya Sharma",
          subtopics: [
            { name: "Left-hand and right-hand limits", status: "Revisit with tutor" },
            { name: "Continuity proofs", status: "Notes saved" },
            { name: "Exam-level problem drill", status: "Scheduled tomorrow" },
          ],
        },
        {
          id: "calc-series",
          code: "T2",
          title: "Infinite series",
          progress: "Completed 4/9",
          tutor: "Ayan Verma",
          subtopics: [
            { name: "Geometric and harmonic series", status: "In progress" },
            { name: "Ratio and root tests", status: "Pending" },
            { name: "Power series intuition", status: "Saved for revision" },
          ],
        },
      ],
    },
    {
      id: "dsa",
      code: "CS",
      name: "Data Structures",
      description: "Trees, graphs, and coding interview style problem solving with weekly peer review.",
      progress: 61,
      lastTutor: "Kunal Singh",
      nextSession: "Wed, 8:00 PM",
      streak: "3 active tasks",
      notes: "Practice recursive traversal before the next mock test.",
      topics: [
        {
          id: "dsa-trees",
          code: "T1",
          title: "Binary trees",
          progress: "Completed 6/8",
          tutor: "Kunal Singh",
          subtopics: [
            { name: "Traversal patterns", status: "Completed" },
            { name: "Height and diameter", status: "Needs review" },
            { name: "Tree reconstruction", status: "Tutor task shared" },
          ],
        },
        {
          id: "dsa-graphs",
          code: "T2",
          title: "Graphs",
          progress: "Completed 3/7",
          tutor: "Mitali Das",
          subtopics: [
            { name: "BFS and DFS", status: "In progress" },
            { name: "Shortest path basics", status: "Pending" },
            { name: "Graph representation tradeoffs", status: "Saved topic" },
          ],
        },
      ],
    },
    {
      id: "chemistry",
      code: "CH",
      name: "Organic Chemistry",
      description: "Reaction flow, mechanisms, and concise memorization patterns for upcoming internals.",
      progress: 48,
      lastTutor: "Sana Joseph",
      nextSession: "Thu, 5:15 PM",
      streak: "2 mechanism sheets pending",
      notes: "Prioritize named reactions and exception cases.",
      topics: [
        {
          id: "chem-mech",
          code: "T1",
          title: "Reaction mechanisms",
          progress: "Completed 5/11",
          tutor: "Sana Joseph",
          subtopics: [
            { name: "Electrophilic substitution", status: "Pending" },
            { name: "Nucleophilic addition", status: "In progress" },
            { name: "Resonance-based predictions", status: "Needs examples" },
          ],
        },
        {
          id: "chem-named",
          code: "T2",
          title: "Named reactions",
          progress: "Completed 2/6",
          tutor: "Neha Kapoor",
          subtopics: [
            { name: "Aldol condensation", status: "Completed" },
            { name: "Cannizzaro reaction", status: "Pending" },
            { name: "Reaction memory sheet", status: "Saved in Notes" },
          ],
        },
      ],
    },
    {
      id: "economics",
      code: "EC",
      name: "Microeconomics",
      description: "Demand curves, elasticity, and case-based learning for semester assessments.",
      progress: 83,
      lastTutor: "Karthik Rao",
      nextSession: "Fri, 7:00 PM",
      streak: "Ahead of schedule",
      notes: "Use one more session for market equilibrium case practice.",
      topics: [
        {
          id: "eco-demand",
          code: "T1",
          title: "Demand analysis",
          progress: "Completed 9/10",
          tutor: "Karthik Rao",
          subtopics: [
            { name: "Elasticity cases", status: "Completed" },
            { name: "Consumer choice", status: "Completed" },
            { name: "Test simulation", status: "Scheduled" },
          ],
        },
      ],
    },
  ],
  schedule: [
    { subject: "Calculus II", time: "Today, 6:30 PM", tutor: "Riya Sharma", mode: "Live board review" },
    { subject: "Data Structures", time: "Wed, 8:00 PM", tutor: "Kunal Singh", mode: "Problem solving sprint" },
    { subject: "Organic Chemistry", time: "Thu, 5:15 PM", tutor: "Sana Joseph", mode: "Mechanism walkthrough" },
    { subject: "Mock revision block", time: "Sat, 11:00 AM", tutor: "Campus Link AI Tools", mode: "Quick revision and recap" },
  ],
  messages: [
    { name: "Riya Sharma", message: "Uploaded the continuity worksheet. Solve Q3 and Q4 before tonight.", time: "8m ago" },
    { name: "Kunal Singh", message: "Let's focus on recursion patterns first, then move to tree diameter.", time: "42m ago" },
    { name: "Sana Joseph", message: "I added a summary note for reaction intermediates in your board.", time: "Yesterday" },
    { name: "Mitali Das", message: "Can you send the graph problem you got stuck on?", time: "Yesterday" },
  ],
  tutors: [
    {
      id: "tutor-riya",
      name: "Riya Sharma",
      subject: "Calculus II",
      rating: 4.9,
      note: "Strong at step-by-step derivations and exam prep.",
      college: "IIT Delhi",
      combo: "Single Subject",
      bookings: 126,
      weeklyPrice: 40,
    },
    {
      id: "tutor-kunal",
      name: "Kunal Singh",
      subject: "Data Structures",
      rating: 4.8,
      note: "Best for coding walkthroughs and debugging logic.",
      college: "NSUT",
      combo: "Combo Pack",
      bookings: 143,
      weeklyPrice: 55,
    },
    {
      id: "tutor-sana",
      name: "Sana Joseph",
      subject: "Organic Chemistry",
      rating: 4.9,
      note: "Explains reaction flow using concise memory tricks.",
      college: "St. Xavier's College",
      combo: "Combo Pack",
      bookings: 118,
      weeklyPrice: 50,
    },
    {
      id: "tutor-mitali",
      name: "Mitali Das",
      subject: "Graphs",
      rating: 4.7,
      note: "Helpful for graph basics, traversal intuition, and question selection.",
      college: "VIT Vellore",
      combo: "Single Subject",
      bookings: 94,
      weeklyPrice: 42,
    },
    {
      id: "tutor-karthik",
      name: "Karthik Rao",
      subject: "Microeconomics",
      rating: 4.8,
      note: "Breaks down case-based economics answers into simple exam-ready structures.",
      college: "Christ University",
      combo: "Single Subject",
      bookings: 101,
      weeklyPrice: 44,
    },
    {
      id: "tutor-neha",
      name: "Neha Kapoor",
      subject: "Named Reactions",
      rating: 4.6,
      note: "Useful for rapid revision sheets and memorization-friendly reaction maps.",
      college: "Delhi University",
      combo: "Combo Pack",
      bookings: 88,
      weeklyPrice: 38,
    },
    {
      id: "tutor-aarav",
      name: "Aarav Mehta",
      subject: "Algorithms",
      rating: 4.9,
      note: "Excellent for greedy methods, dynamic programming, and contest-style strategy.",
      college: "IIT Bombay",
      combo: "Combo Pack",
      bookings: 156,
      weeklyPrice: 58,
    },
    {
      id: "tutor-priya",
      name: "Priya Nair",
      subject: "DBMS",
      rating: 4.8,
      note: "Makes normalization, SQL practice, and transaction concepts easy to follow.",
      college: "NIT Trichy",
      combo: "Single Subject",
      bookings: 131,
      weeklyPrice: 46,
    },
    {
      id: "tutor-rahul",
      name: "Rahul Verma",
      subject: "Operating Systems",
      rating: 4.8,
      note: "Strong at process scheduling, synchronization, and memory management sessions.",
      college: "BITS Pilani",
      combo: "Combo Pack",
      bookings: 127,
      weeklyPrice: 48,
    },
    {
      id: "tutor-ishita",
      name: "Ishita Gupta",
      subject: "Computer Networks",
      rating: 4.7,
      note: "Great for protocol layers, subnetting, and short revision-based doubt clearing.",
      college: "DTU",
      combo: "Single Subject",
      bookings: 112,
      weeklyPrice: 43,
    },
    {
      id: "tutor-vivek",
      name: "Vivek Soni",
      subject: "Web Development",
      rating: 4.9,
      note: "Helps students build frontend and backend confidence through project-led teaching.",
      college: "IIIT Hyderabad",
      combo: "Combo Pack",
      bookings: 149,
      weeklyPrice: 57,
    },
    {
      id: "tutor-ananya",
      name: "Ananya Bose",
      subject: "Machine Learning",
      rating: 4.8,
      note: "Breaks down model intuition, evaluation metrics, and assignment workflows cleanly.",
      college: "IISc Bengaluru",
      combo: "Combo Pack",
      bookings: 119,
      weeklyPrice: 60,
    },
    {
      id: "tutor-rohan",
      name: "Rohan Kulkarni",
      subject: "Aptitude",
      rating: 4.7,
      note: "Useful for placement prep, timed practice, and shortcut-based problem solving.",
      college: "PES University",
      combo: "Single Subject",
      bookings: 108,
      weeklyPrice: 36,
    },
    {
      id: "tutor-meera",
      name: "Meera Thomas",
      subject: "System Design",
      rating: 4.8,
      note: "Supports structured thinking for interview cases, scalability, and architecture basics.",
      college: "Manipal Institute of Technology",
      combo: "Combo Pack",
      bookings: 116,
      weeklyPrice: 62,
    },
    {
      id: "tutor-harsh",
      name: "Harsh Choudhary",
      subject: "Basic Electronics",
      rating: 4.6,
      note: "Good for BJT, op-amp fundamentals, and exam-focused circuit explanation.",
      college: "NIT Warangal",
      combo: "Single Subject",
      bookings: 96,
      weeklyPrice: 39,
    },
    {
      id: "tutor-shruti",
      name: "Shruti Reddy",
      subject: "Core Engineering Subjects",
      rating: 4.7,
      note: "Covers foundational engineering topics with structured weekly revision support.",
      college: "Jadavpur University",
      combo: "Combo Pack",
      bookings: 104,
      weeklyPrice: 45,
    },
  ],
  tools: [
    { name: "Notes", description: "Open compressed session notes and tutor summaries from saved boards.", action: "Open notes" },
    { name: "Quick Revision", description: "Run 15-minute topic refreshers with checkpoints and mini prompts.", action: "Start revision" },
    { name: "Saved Topics", description: "Resume subtopics you bookmarked during tutoring and self-study.", action: "View saved" },
  ],
  roadmap: [
    { title: "Finish limits revision", detail: "Solve continuity worksheet and attend live review.", status: "complete" },
    { title: "Complete tree practice set", detail: "Cover recursive traversals and diameter problems.", status: "current" },
    { title: "Review organic mechanisms", detail: "Revise exception cases and named reactions.", status: "pending" },
    { title: "Mock test consolidation", detail: "Use quick revision tools before next internal.", status: "pending" },
  ],
  settings: [
    { title: "Session reminders", description: "Get reminders 20 minutes before every tutoring session.", enabled: true },
    { title: "Progress emails", description: "Receive a weekly summary of completed topics and pending boards.", enabled: true },
    { title: "Focus mode", description: "Reduce dashboard notifications while you're in revision sessions.", enabled: false },
    { title: "Auto-save notes", description: "Save in-session notes automatically after every tutor update.", enabled: true },
  ],
  transactions: [
    { date: "Apr 18, 2026", amount: 40, type: "Debit", description: "Peer session booking with Riya Sharma" },
    { date: "Apr 17, 2026", amount: 25, type: "Credit", description: "Weekly bonus for revision streak" },
    { date: "Apr 16, 2026", amount: 15, type: "Debit", description: "Quick revision pack purchase" },
  ],
  packages: [
    { coins: 100, price: "Rs 99" },
    { coins: 250, price: "Rs 219" },
    { coins: 500, price: "Rs 399" },
  ],
  faq: [
    {
      question: "How does weekly booking work?",
      answer: "Weekly booking reserves a recurring tutor slot for one week so you can stay consistent with the same tutor and subject flow.",
    },
    {
      question: "How are tutors ranked in Top Tutors?",
      answer: "Top Tutors are shown using a blend of rating quality and recent booking activity so you can spot trusted tutors faster.",
    },
    {
      question: "Can I filter tutors by college and combo format?",
      answer: "Yes. Use the tutor filters to narrow by subject, college, rating threshold, and whether you want a single-subject tutor or a combo pack.",
    },
    {
      question: "What do wallet transactions show?",
      answer: "Your wallet records credits and debits with date, amount, and description so you can track bookings and coin purchases clearly.",
    },
  ],
};

const sidebar = document.querySelector("#sidebar");
const navItems = document.querySelectorAll(".nav-item");
const dynamicContent = document.querySelector("#dynamicContent");
const searchInput = document.querySelector("#searchInput");
const walletPanel = document.querySelector("#walletPanel");
const walletButton = document.querySelector("#walletButton");
const walletClose = document.querySelector("#walletClose");
const pageOverlay = document.querySelector("#pageOverlay");
const mobileToggle = document.querySelector("#mobileToggle");
const viewEyebrow = document.querySelector("#viewEyebrow");
const viewTitle = document.querySelector("#viewTitle");
const viewSubtitle = document.querySelector("#viewSubtitle");
const walletTransactions = document.querySelector("#walletTransactions");
const walletPackages = document.querySelector("#walletPackages");
const walletBalanceValue = document.querySelector("#walletBalanceValue");
const coinBalanceLabel = document.querySelector("#coinBalanceLabel");

window.CampusLinkAuth.requireRole("student", "login.html");

let renderToken = 0;

function findSubject(subjectId) {
  return dashboardData.subjects.find((subject) => subject.id === subjectId);
}

function findTutor(tutorId) {
  return dashboardData.tutors.find((tutor) => tutor.id === tutorId);
}

function getTopTutors(limit = 10) {
  return [...dashboardData.tutors]
    .sort((left, right) => {
      if (right.rating !== left.rating) {
        return right.rating - left.rating;
      }

      return right.bookings - left.bookings;
    })
    .slice(0, limit);
}

function getTutorFilterOptions() {
  return {
    subjects: ["All Subjects", ...new Set(dashboardData.tutors.map((tutor) => tutor.subject))],
    colleges: ["All Colleges", ...new Set(dashboardData.tutors.map((tutor) => tutor.college))],
  };
}

function getFilteredTutors() {
  const { subject, college, rating, combo } = appState.tutorFilters;

  return dashboardData.tutors.filter((tutor) => {
    const matchesSearch = !appState.searchQuery
      || [tutor.name, tutor.subject, tutor.note, tutor.college, tutor.combo]
        .join(" ")
        .toLowerCase()
        .includes(appState.searchQuery.toLowerCase());

    const matchesSubject = subject === "All Subjects" || tutor.subject === subject;
    const matchesCollege = college === "All Colleges" || tutor.college === college;
    const matchesCombo = combo === "All" || tutor.combo === combo;
    const matchesRating =
      rating === "All Ratings"
      || (rating === "4.5+" && tutor.rating >= 4.5)
      || (rating === "4.8+" && tutor.rating >= 4.8);

    return matchesSearch && matchesSubject && matchesCollege && matchesCombo && matchesRating;
  });
}

function formatTransactionAmount(transaction) {
  const prefix = transaction.type === "Credit" ? "+" : "-";
  return `${prefix}${transaction.amount} Coins`;
}

function getTodayLabel() {
  return new Date().toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function updateHeaderCopy() {
  const selectedSubject = appState.selectedSubjectId ? findSubject(appState.selectedSubjectId) : null;
  const meta = selectedSubject
    ? {
        eyebrow: "Subject Detail",
        title: selectedSubject.name,
        subtitle: `${selectedSubject.description} Open topics, check subtopics, and continue with tutor guidance.`,
      }
    : viewMeta[appState.currentView];

  viewEyebrow.textContent = meta.eyebrow;
  viewTitle.textContent = meta.title;
  viewSubtitle.textContent = meta.subtitle;
}

function updateActiveNav() {
  navItems.forEach((item) => {
    item.classList.toggle("is-active", item.dataset.view === appState.currentView);
  });
}

function updateWalletUI() {
  const balanceText = `${appState.balance} Coins`;
  walletBalanceValue.textContent = balanceText;
  coinBalanceLabel.textContent = balanceText;
  walletButton.setAttribute("aria-expanded", String(appState.walletOpen));
  walletPanel.setAttribute("aria-hidden", String(!appState.walletOpen));
  document.body.classList.toggle("wallet-open", appState.walletOpen);

  walletTransactions.innerHTML = dashboardData.transactions
    .map(
      (transaction) => `
        <article class="wallet-row">
          <div class="wallet-row-main">
            <strong>${transaction.description}</strong>
            <span>${transaction.date}</span>
          </div>
          <span class="wallet-type ${transaction.type === "Credit" ? "is-credit" : "is-debit"}">${transaction.type}</span>
          <strong class="wallet-amount ${transaction.type === "Credit" ? "is-credit" : "is-debit"}">${formatTransactionAmount(transaction)}</strong>
        </article>
      `
    )
    .join("");

  walletPackages.innerHTML = dashboardData.packages
    .map(
      (pack) => `
        <article class="purchase-card">
          <span class="small-label">Coin pack</span>
          <strong>${pack.coins} coins</strong>
          <p>Best for booking sessions, revision packs, and tutor follow-ups.</p>
          <div class="purchase-meta">
            <span class="purchase-price">${pack.price}</span>
            <button class="purchase-button" type="button" data-buy-coins="${pack.coins}">Buy coins</button>
          </div>
        </article>
      `
    )
    .join("");
}

function renderTopTutorsSection() {
  return `
    <section class="section-block">
      <div class="section-title-row">
        <div>
          <h2>Top Tutors</h2>
          <p>Top-rated and most-booked tutors available for instant weekly booking.</p>
        </div>
      </div>
      <div class="top-tutors-grid">
        ${getTopTutors()
          .map(
            (tutor) => `
              <article class="tutor-card top-tutor-card">
                <div class="tutor-card-header">
                  <div>
                    <strong>${tutor.name}</strong>
                    <span>${tutor.subject}</span>
                  </div>
                  <span class="progress-pill">${tutor.rating.toFixed(1)}/5</span>
                </div>
                <p>${tutor.note}</p>
                <div class="tutor-info-list">
                  <span><strong>College:</strong> ${tutor.college}</span>
                  <span><strong>Booked:</strong> ${tutor.bookings} times</span>
                  <span><strong>Booking:</strong> Weekly</span>
                </div>
                <div class="tutor-meta">
                  <span class="tutor-chip">${tutor.combo}</span>
                  <button class="action-button tutor-book-button" type="button" data-book-tutor="${tutor.id}">Book Now</button>
                </div>
              </article>
            `
          )
          .join("")}
      </div>
    </section>
  `;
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
  const totalSubjects = dashboardData.subjects.length;
  const activeSessions = dashboardData.schedule.length;
  const averageProgress = Math.round(
    dashboardData.subjects.reduce((sum, subject) => sum + subject.progress, 0) / totalSubjects
  );

  return `
    <section class="stats-grid">
      <article class="stat-card">
        <span class="stat-label">Active boards</span>
        <strong>${totalSubjects}</strong>
        <span>Subjects currently tracked with tutor support.</span>
      </article>
      <article class="stat-card">
        <span class="stat-label">Average progress</span>
        <strong>${averageProgress}%</strong>
        <span>Combined board completion across your study plan.</span>
      </article>
      <article class="stat-card">
        <span class="stat-label">Upcoming sessions</span>
        <strong>${activeSessions}</strong>
        <span>Planned tutoring sessions and revision blocks.</span>
      </article>
      <article class="stat-card">
        <span class="stat-label">Coins left</span>
        <strong>${appState.balance}</strong>
        <span>Enough for ${Math.floor(appState.balance / 40)} peer sessions.</span>
      </article>
    </section>
  `;
}

function renderBoardsView() {
  const subjects = filterItems(dashboardData.subjects, ["name", "description", "lastTutor", "notes"]);

  return `
    ${renderTopTutorsSection()}
    ${renderStatsRow()}
    <section class="section-block">
      <div class="section-title-row">
        <div>
          <h2>Subject boards</h2>
          <p>Open any board to drill into topics, subtopics, and tutor context.</p>
        </div>
        <button class="secondary-action" type="button">Create study plan</button>
      </div>
      <div class="boards-grid">
        ${
          subjects.length
            ? subjects
                .map(
                  (subject) => `
                    <article class="board-card">
                      <button type="button" data-subject-open="${subject.id}">
                        <div class="board-card-header">
                          <span class="board-code">${subject.code}</span>
                          <span class="progress-pill">${subject.progress}% done</span>
                        </div>
                        <h3>${subject.name}</h3>
                        <p>${subject.description}</p>
                        <div class="progress-track" aria-hidden="true">
                          <div class="progress-bar" style="width: ${subject.progress}%"></div>
                        </div>
                        <div class="board-meta">
                          <div class="meta-item">
                            <span class="meta-label">Last tutor</span>
                            <strong>${subject.lastTutor}</strong>
                          </div>
                          <div class="meta-item">
                            <span class="meta-label">Next session</span>
                            <strong>${subject.nextSession}</strong>
                          </div>
                        </div>
                      </button>
                    </article>
                  `
                )
                .join("")
            : `
              <article class="empty-state">
                <p>No boards matched your search. Try another subject, tutor, or topic keyword.</p>
              </article>
            `
        }
      </div>
    </section>
  `;
}

function renderSubjectView(subject) {
  return `
    <section class="subject-view">
      <div class="subject-header">
        <div>
          <button class="inline-back" type="button" data-back-to-boards="true">Back to boards</button>
          <h2>${subject.name}</h2>
          <p>${subject.description}</p>
        </div>
        <div class="subject-actions">
          <button class="action-button" type="button">Book tutor session</button>
          <button class="secondary-action" type="button">Open notes</button>
        </div>
      </div>

      <article class="subject-overview">
        <p>${subject.notes}</p>
        <div class="detail-meta">
          <div class="detail-stat">
            <span class="small-label">Last tutor</span>
            <strong>${subject.lastTutor}</strong>
          </div>
          <div class="detail-stat">
            <span class="small-label">Next session</span>
            <strong>${subject.nextSession}</strong>
          </div>
          <div class="detail-stat">
            <span class="small-label">Current status</span>
            <strong>${subject.streak}</strong>
          </div>
        </div>
      </article>

      <section class="section-block">
        <div class="section-title-row">
          <div>
            <h2>Topics and subtopics</h2>
            <p>Expand each topic to reveal the learning flow and tutor-backed next steps.</p>
          </div>
        </div>
        <div class="topics-stack">
          ${subject.topics
            .map((topic) => {
              const isOpen = appState.expandedTopics.has(topic.id);
              return `
                <article class="topic-card ${isOpen ? "is-open" : ""}">
                  <button class="topic-toggle" type="button" data-topic-toggle="${topic.id}">
                    <div class="topic-summary">
                      <span class="topic-code">${topic.code}</span>
                      <div class="topic-meta">
                        <strong>${topic.title}</strong>
                        <span>${topic.progress} with ${topic.tutor}</span>
                      </div>
                    </div>
                    <span class="topic-chevron">v</span>
                  </button>
                  <div class="topic-panel">
                    <div class="subtopic-list">
                      ${topic.subtopics
                        .map(
                          (subtopic) => `
                            <div class="subtopic-item">
                              <strong>${subtopic.name}</strong>
                              <span>${subtopic.status}</span>
                            </div>
                          `
                        )
                        .join("")}
                    </div>
                  </div>
                </article>
              `;
            })
            .join("")}
        </div>
      </section>
    </section>
  `;
}

function renderScheduleView() {
  return `
    ${renderStatsRow()}
    <section class="section-block">
      <div class="section-title-row">
        <div>
          <h2>Upcoming sessions</h2>
          <p>Your planned tutoring calendar for the next few days.</p>
        </div>
        <button class="secondary-action" type="button">Export schedule</button>
      </div>
      <div class="schedule-list">
        ${dashboardData.schedule
          .map(
            (item) => `
              <article class="list-card">
                <div class="schedule-row">
                  <div class="schedule-main">
                    <strong>${item.subject}</strong>
                    <span>${item.tutor}</span>
                    <p>${item.mode}</p>
                  </div>
                  <span class="time-pill">${item.time}</span>
                </div>
              </article>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderMessagesView() {
  const messages = filterItems(dashboardData.messages, ["name", "message", "time"]);

  return `
    <section class="section-block">
      <div class="section-title-row">
        <div>
          <h2>Recent conversations</h2>
          <p>Messages refresh as tutors share homework pointers and session notes.</p>
        </div>
        <button class="secondary-action" type="button">New message</button>
      </div>
      <div class="message-list">
        ${messages
          .map(
            (message) => `
              <article class="list-card">
                <div class="message-row">
                  <div class="message-main">
                    <strong>${message.name}</strong>
                    <span>${message.message}</span>
                    <p>Campus Link chat</p>
                  </div>
                  <span class="status-pill">${message.time}</span>
                </div>
              </article>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderTutorsView() {
  const tutors = getFilteredTutors();
  const filterOptions = getTutorFilterOptions();

  return `
    <section class="section-block">
      <div class="section-title-row">
        <div>
          <h2>Tutor filters</h2>
          <p>Combine filters to find tutors by subject, college, rating, and combo format.</p>
        </div>
      </div>
      <div class="filter-panel">
        <label class="filter-field">
          <span>Subject</span>
          <select data-tutor-filter="subject">
            ${filterOptions.subjects
              .map(
                (subject) => `
                  <option value="${subject}" ${appState.tutorFilters.subject === subject ? "selected" : ""}>${subject}</option>
                `
              )
              .join("")}
          </select>
        </label>
        <label class="filter-field">
          <span>Colleges</span>
          <select data-tutor-filter="college">
            ${filterOptions.colleges
              .map(
                (college) => `
                  <option value="${college}" ${appState.tutorFilters.college === college ? "selected" : ""}>${college}</option>
                `
              )
              .join("")}
          </select>
        </label>
        <label class="filter-field">
          <span>Ratings</span>
          <select data-tutor-filter="rating">
            ${["All Ratings", "4.5+", "4.8+"]
              .map(
                (rating) => `
                  <option value="${rating}" ${appState.tutorFilters.rating === rating ? "selected" : ""}>${rating}</option>
                `
              )
              .join("")}
          </select>
        </label>
        <div class="filter-field combo-filter-group">
          <span>Combo</span>
          <div class="combo-chip-row">
            ${["All", "Single Subject", "Combo Pack"]
              .map(
                (combo) => `
                  <button
                    class="tutor-chip filter-chip ${appState.tutorFilters.combo === combo ? "is-active" : ""}"
                    type="button"
                    data-combo-filter="${combo}"
                  >
                    ${combo}
                  </button>
                `
              )
              .join("")}
          </div>
        </div>
      </div>
      <div class="results-summary">
        <strong>${tutors.length}</strong>
        <span>tutor matches based on your selected filters.</span>
      </div>
      <div class="tutor-grid">
        ${
          tutors.length
            ? tutors
                .map(
                  (tutor) => `
                    <article class="tutor-card">
                      <div class="tutor-card-header">
                        <div>
                          <strong>${tutor.name}</strong>
                          <span>${tutor.subject}</span>
                        </div>
                        <span class="progress-pill">${tutor.rating.toFixed(1)}/5</span>
                      </div>
                      <span>${tutor.note}</span>
                      <div class="tutor-info-list">
                        <span><strong>College:</strong> ${tutor.college}</span>
                        <span><strong>Combo:</strong> ${tutor.combo}</span>
                        <span><strong>Booking:</strong> Weekly</span>
                      </div>
                      <div class="tutor-meta">
                        <span class="tutor-chip">${tutor.bookings} bookings</span>
                        <button class="action-button tutor-book-button" type="button" data-book-tutor="${tutor.id}">Book Now</button>
                      </div>
                    </article>
                  `
                )
                .join("")
            : `
              <article class="empty-state">
                <p>No tutors matched these filters. Try a wider subject, college, or rating range.</p>
              </article>
            `
        }
      </div>
    </section>
  `;
}

function renderToolsView() {
  return `
    <section class="section-block">
      <div class="section-title-row">
        <div>
          <h2>Study tools</h2>
          <p>Fast-access utilities for keeping your workflow organized and practical.</p>
        </div>
      </div>
      <div class="tools-grid">
        ${dashboardData.tools
          .map(
            (tool) => `
              <article class="tool-card">
                <span class="small-label">Utility</span>
                <h3>${tool.name}</h3>
                <p>${tool.description}</p>
                <div class="tool-actions">
                  <button class="tool-button" type="button">${tool.action}</button>
                  <button class="tool-button" type="button">Pin</button>
                </div>
              </article>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderRoadmapView() {
  return `
    <section class="roadmap-card">
      <div class="section-title-row">
        <div>
          <h2>Learning roadmap</h2>
          <p>See where you are, what is done, and the next milestone in your study plan.</p>
        </div>
        <button class="secondary-action" type="button">Adjust roadmap</button>
      </div>
      <div class="roadmap-list">
        ${dashboardData.roadmap
          .map(
            (item, index) => `
              <article class="roadmap-item ${item.status === "complete" ? "is-complete" : ""}">
                <span class="roadmap-bullet">${index + 1}</span>
                <div class="roadmap-copy">
                  <strong>${item.title}</strong>
                  <span>${item.detail}</span>
                  <p>Status: ${item.status}</p>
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
          <h2>Preferences</h2>
          <p>Keep the dashboard aligned with your study rhythm and reminder preferences.</p>
        </div>
      </div>
      <div class="settings-grid">
        ${dashboardData.settings
          .map(
            (setting) => `
              <article class="setting-card">
                <div class="setting-row">
                  <div class="setting-copy">
                    <strong>${setting.title}</strong>
                    <span>${setting.description}</span>
                    <p>Preference setting</p>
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

function renderFaqView() {
  return `
    <section class="section-block">
      <div class="section-title-row">
        <div>
          <h2>Help / FAQ</h2>
          <p>Quick answers for bookings, wallet activity, filtering, and tutor discovery.</p>
        </div>
      </div>
      <div class="faq-grid">
        ${dashboardData.faq
          .map(
            (item) => `
              <article class="faq-card">
                <strong>${item.question}</strong>
                <p>${item.answer}</p>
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
        <h2>Ready to leave for now?</h2>
        <p>Your boards, tutor notes, and saved topics are all synced. You can sign out after your next revision block or keep the dashboard open.</p>
      </div>
      <div class="subject-actions">
        <button class="secondary-action" type="button" data-view-reset="boards">Stay here</button>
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
  if (appState.currentView === "boards" && appState.selectedSubjectId) {
    const subject = findSubject(appState.selectedSubjectId);
    return subject ? renderSubjectView(subject) : renderBoardsView();
  }

  switch (appState.currentView) {
    case "boards":
      return renderBoardsView();
    case "schedule":
      return renderScheduleView();
    case "messages":
      return renderMessagesView();
    case "tutors":
      return renderTutorsView();
    case "tools":
      return renderToolsView();
    case "roadmap":
      return renderRoadmapView();
    case "settings":
      return renderSettingsView();
    case "faq":
      return renderFaqView();
    case "logout":
      return renderLogoutView();
    default:
      return renderBoardsView();
  }
}

function closeSidebar() {
  document.body.classList.remove("sidebar-open");
}

function switchView(nextView, options = {}) {
  const { subjectId = null, withLoading = true } = options;
  appState.currentView = nextView;
  appState.selectedSubjectId = subjectId;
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
  }, withLoading ? 220 : 0);
}

function toggleWallet(isOpen) {
  appState.walletOpen = isOpen;
  updateWalletUI();
}

function handleSearch() {
  appState.searchQuery = searchInput.value.trim();
  switchView(appState.currentView, {
    subjectId: appState.selectedSubjectId,
    withLoading: false,
  });
}

function bookTutorWeekly(tutorId) {
  const tutor = findTutor(tutorId);
  if (!tutor) {
    return;
  }

  if (appState.balance < tutor.weeklyPrice) {
    alert(`You need ${tutor.weeklyPrice - appState.balance} more coins to book ${tutor.name}'s weekly session.`);
    return;
  }

  appState.balance -= tutor.weeklyPrice;
  tutor.bookings += 1;

  dashboardData.transactions.unshift({
    date: getTodayLabel(),
    amount: tutor.weeklyPrice,
    type: "Debit",
    description: `Weekly booking with ${tutor.name}`,
  });

  dashboardData.schedule.unshift({
    subject: tutor.subject,
    time: "Weekly session booked",
    tutor: tutor.name,
    mode: "Weekly tutoring plan",
  });

  updateWalletUI();
  toggleWallet(true);
  switchView(appState.currentView, {
    subjectId: appState.selectedSubjectId,
    withLoading: false,
  });
}

navItems.forEach((item) => {
  item.addEventListener("click", () => {
    switchView(item.dataset.view);
  });
});

walletButton.addEventListener("click", () => toggleWallet(true));
walletClose.addEventListener("click", () => toggleWallet(false));

mobileToggle.addEventListener("click", () => {
  document.body.classList.toggle("sidebar-open");
});

pageOverlay.addEventListener("click", () => {
  closeSidebar();
  toggleWallet(false);
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeSidebar();
    toggleWallet(false);
  }
});

searchInput.addEventListener("input", handleSearch);

dynamicContent.addEventListener("click", (event) => {
  const comboFilterButton = event.target.closest("[data-combo-filter]");
  if (comboFilterButton) {
    appState.tutorFilters.combo = comboFilterButton.dataset.comboFilter;
    switchView("tutors", { withLoading: false });
    return;
  }

  const bookTutorButton = event.target.closest("[data-book-tutor]");
  if (bookTutorButton) {
    bookTutorWeekly(bookTutorButton.dataset.bookTutor);
    return;
  }

  const subjectButton = event.target.closest("[data-subject-open]");
  if (subjectButton) {
    switchView("boards", { subjectId: subjectButton.dataset.subjectOpen });
    return;
  }

  const topicButton = event.target.closest("[data-topic-toggle]");
  if (topicButton) {
    const topicId = topicButton.dataset.topicToggle;
    if (appState.expandedTopics.has(topicId)) {
      appState.expandedTopics.delete(topicId);
    } else {
      appState.expandedTopics.add(topicId);
    }

    switchView("boards", { subjectId: appState.selectedSubjectId, withLoading: false });
    return;
  }

  const backButton = event.target.closest("[data-back-to-boards]");
  if (backButton) {
    switchView("boards");
    return;
  }

  const resetButton = event.target.closest("[data-view-reset]");
  if (resetButton) {
    switchView(resetButton.dataset.viewReset);
    return;
  }

  const logoutButton = event.target.closest("[data-logout]");
  if (logoutButton) {
    window.CampusLinkAuth.logout();
    window.location.href = "login.html?role=student";
  }
});

dynamicContent.addEventListener("change", (event) => {
  const filterSelect = event.target.closest("[data-tutor-filter]");
  if (!filterSelect) {
    return;
  }

  appState.tutorFilters[filterSelect.dataset.tutorFilter] = filterSelect.value;
  switchView("tutors", { withLoading: false });
});

walletPanel.addEventListener("click", (event) => {
  const buyButton = event.target.closest("[data-buy-coins]");
  if (!buyButton) {
    return;
  }

  const coins = Number(buyButton.dataset.buyCoins || 0);
  appState.balance += coins;
  dashboardData.transactions.unshift({
    date: getTodayLabel(),
    amount: coins,
    type: "Credit",
    description: `Purchased ${coins} coins`,
  });
  updateWalletUI();
  switchView(appState.currentView, {
    subjectId: appState.selectedSubjectId,
    withLoading: false,
  });
});

updateActiveNav();
updateWalletUI();
updateHeaderCopy();
switchView("boards", { withLoading: false });

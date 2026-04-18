const body = document.body;
const root = document.documentElement;
const siteHeader = document.querySelector(".site-header");

const menuToggle = document.querySelector(".menu-toggle");
const menuClose = document.querySelector("#menuClose");
const sideMenu = document.querySelector("#sideMenu");
const menuBackdrop = document.querySelector("#menuBackdrop");
const menuLinks = document.querySelectorAll(".side-menu-links a");
const navLinks = document.querySelectorAll(".nav-link");

const revealItems = document.querySelectorAll(".reveal");
const tiltCards = document.querySelectorAll(".tilt-card");
const countItems = document.querySelectorAll(".count");
const heroSection = document.querySelector("#hero");
const parallaxLayers = document.querySelectorAll("[data-parallax-speed]");

const categoryOptions = document.querySelector("#categoryOptions");
const subtopicOptions = document.querySelector("#subtopicOptions");
const subtopicStep = document.querySelector("#subtopicStep");
const tutorSearch = document.querySelector("#tutorSearch");
const modeFilter = document.querySelector("#modeFilter");
const tutorGrid = document.querySelector("#tutorGrid");
const finderSummary = document.querySelector("#finderSummary");
const loginPrompt = document.querySelector("#loginPrompt");

const tutorCatalog = {
  "Basic Electronics": ["BJT", "Clipper & Clamper", "Full Wave Rectifier", "Op-Amp"],
  DSA: ["Linked List", "Trees", "Graphs"],
  "Basic Electrical": ["Circuit Laws", "AC Fundamentals", "Transformers"],
  Maths: ["Probability", "Normal Distribution", "Z-test / T-test"],
};

const tutors = [
  {
    id: 1,
    name: "Aarav Sharma",
    category: "DSA",
    subtopics: ["Linked List", "Trees"],
    mode: "1:1",
    rating: 4.9,
    experience: "3rd Year CSE",
    availability: "Available today",
    description: "Helps students simplify pointer-heavy problems and tree traversal patterns.",
  },
  {
    id: 2,
    name: "Sana Joseph",
    category: "Maths",
    subtopics: ["Probability", "Normal Distribution"],
    mode: "Group",
    rating: 4.8,
    experience: "2nd Year Statistics",
    availability: "Next slot in 30 min",
    description: "Breaks down probability and distribution problems with intuitive examples.",
  },
  {
    id: 3,
    name: "Kunal Singh",
    category: "Basic Electronics",
    subtopics: ["BJT", "Op-Amp"],
    mode: "Exam Prep",
    rating: 4.9,
    experience: "Final Year ECE",
    availability: "Weekend revision batch",
    description: "Known for fast concept clarity in amplifier logic and transistor basics.",
  },
  {
    id: 4,
    name: "Ritika Menon",
    category: "Basic Electrical",
    subtopics: ["Circuit Laws", "Transformers"],
    mode: "1:1",
    rating: 4.7,
    experience: "3rd Year EE",
    availability: "Available tomorrow",
    description: "Explains circuit building blocks with practical problem-first teaching.",
  },
  {
    id: 5,
    name: "Dev Patel",
    category: "DSA",
    subtopics: ["Graphs", "Trees"],
    mode: "Group",
    rating: 4.8,
    experience: "Final Year CSE",
    availability: "Open this evening",
    description: "Focuses on graph intuition, pattern recognition, and interview confidence.",
  },
  {
    id: 6,
    name: "Nitya Rao",
    category: "Maths",
    subtopics: ["Z-test / T-test", "Normal Distribution"],
    mode: "Exam Prep",
    rating: 4.9,
    experience: "4th Year Data Science",
    availability: "Exam sprint this week",
    description: "Turns statistical tests into easy decision frameworks for exams and assignments.",
  },
  {
    id: 7,
    name: "Aditya Verma",
    category: "Basic Electronics",
    subtopics: ["Clipper & Clamper", "Full Wave Rectifier"],
    mode: "1:1",
    rating: 4.6,
    experience: "2nd Year ECE",
    availability: "Available this afternoon",
    description: "Great for circuit waveforms, rectifier logic, and last-minute revision help.",
  },
  {
    id: 8,
    name: "Megha Iyer",
    category: "Basic Electrical",
    subtopics: ["AC Fundamentals", "Circuit Laws"],
    mode: "Group",
    rating: 4.7,
    experience: "3rd Year EE",
    availability: "Night study room",
    description: "Helps students bridge theory and numerical problems in electrical basics.",
  },
];

let selectedCategory = "";
let selectedSubtopic = "All Topics";

function setMenuState(isOpen) {
  if (!menuToggle || !sideMenu) {
    return;
  }

  body.classList.toggle("menu-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  sideMenu.setAttribute("aria-hidden", String(!isOpen));
}

if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    setMenuState(!body.classList.contains("menu-open"));
  });
}

if (menuClose) {
  menuClose.addEventListener("click", () => setMenuState(false));
}

if (menuBackdrop) {
  menuBackdrop.addEventListener("click", () => setMenuState(false));
}

menuLinks.forEach((link) => {
  link.addEventListener("click", () => setMenuState(false));
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setMenuState(false);
  }
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.18,
    rootMargin: "0px 0px -8% 0px",
  }
);

revealItems.forEach((item) => revealObserver.observe(item));

function updateParallax() {
  const viewportCenter = window.innerHeight / 2;

  parallaxLayers.forEach((layer) => {
    const scene = layer.closest(".scene-section");
    if (!scene) {
      return;
    }

    const speed = Number(layer.dataset.parallaxSpeed || 0);
    const rect = scene.getBoundingClientRect();
    const sceneCenter = rect.top + rect.height / 2;
    const distanceFromCenter = viewportCenter - sceneCenter;
    const offset = distanceFromCenter * speed;
    layer.style.setProperty("--parallax-y", `${offset.toFixed(2)}px`);
  });

  if (heroSection) {
    const heroHeight = heroSection.offsetHeight || window.innerHeight;
    const progress = Math.min(window.scrollY / heroHeight, 1);
    root.style.setProperty("--hero-fade", `${Math.max(0.45, 1 - progress * 0.55)}`);
  }
}

function updateHeaderState() {
  if (!siteHeader) {
    return;
  }

  siteHeader.classList.toggle("is-scrolled", window.scrollY > 24);
}

function updateActiveNav(targetHref) {
  navLinks.forEach((link) => {
    const isCurrent = link.getAttribute("href") === targetHref;
    link.classList.toggle("is-current", isCurrent);
  });
}

const sectionsToTrack = [
  { element: document.querySelector("#hero"), href: "#top" },
  { element: document.querySelector("#explore"), href: "#explore" },
  { element: document.querySelector("#find-tutor"), href: "#find-tutor" },
  { element: document.querySelector("#contact"), href: "#contact" },
].filter((entry) => entry.element);

if (sectionsToTrack.length) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      const visibleEntry = entries
        .filter((entry) => entry.isIntersecting)
        .sort((left, right) => right.intersectionRatio - left.intersectionRatio)[0];

      if (visibleEntry?.target) {
        const matchingSection = sectionsToTrack.find((section) => section.element === visibleEntry.target);
        if (matchingSection) {
          updateActiveNav(matchingSection.href);
        }
      }
    },
    {
      rootMargin: "-35% 0px -45% 0px",
      threshold: [0.2, 0.4, 0.65],
    }
  );

  sectionsToTrack.forEach((section) => sectionObserver.observe(section.element));
}

updateActiveNav("#top");

updateParallax();
updateHeaderState();

window.addEventListener(
  "scroll",
  () => {
    updateParallax();
    updateHeaderState();
  },
  { passive: true }
);

window.addEventListener("resize", () => {
  updateParallax();
  updateHeaderState();
});

tiltCards.forEach((card) => {
  card.addEventListener("pointermove", (event) => {
    if (window.innerWidth < 900) {
      return;
    }

    const rect = card.getBoundingClientRect();
    const offsetX = event.clientX - rect.left;
    const offsetY = event.clientY - rect.top;
    const rotateY = ((offsetX / rect.width) - 0.5) * 8;
    const rotateX = (0.5 - (offsetY / rect.height)) * 8;
    card.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
  });

  card.addEventListener("pointerleave", () => {
    card.style.transform = "perspective(1200px) rotateX(0deg) rotateY(0deg) translateY(0px)";
  });
});

function renderCategoryOptions() {
  if (!categoryOptions) {
    return;
  }

  categoryOptions.innerHTML = "";

  Object.keys(tutorCatalog).forEach((category) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `filter-chip${selectedCategory === category ? " is-active" : ""}`;
    button.textContent = category;
    button.setAttribute("aria-pressed", String(selectedCategory === category));
    button.addEventListener("click", () => {
      selectedCategory = category;
      selectedSubtopic = "All Topics";
      renderCategoryOptions();
      renderSubtopicOptions();
      renderTutors();
    });
    categoryOptions.append(button);
  });
}

function renderSubtopicOptions() {
  if (!subtopicOptions || !subtopicStep) {
    return;
  }

  subtopicOptions.innerHTML = "";
  const hasCategory = Boolean(selectedCategory);
  subtopicStep.classList.toggle("is-disabled", !hasCategory);

  if (!hasCategory) {
    const note = document.createElement("p");
    note.className = "meta-line";
    note.textContent = "Pick a category first to unlock subtopics.";
    subtopicOptions.append(note);
    return;
  }

  ["All Topics", ...tutorCatalog[selectedCategory]].forEach((subtopic) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `filter-chip${selectedSubtopic === subtopic ? " is-active" : ""}`;
    button.textContent = subtopic;
    button.setAttribute("aria-pressed", String(selectedSubtopic === subtopic));
    button.addEventListener("click", () => {
      selectedSubtopic = subtopic;
      renderSubtopicOptions();
      renderTutors();
    });
    subtopicOptions.append(button);
  });
}

function getFilteredTutors() {
  const searchValue = tutorSearch?.value.trim().toLowerCase() || "";
  const selectedMode = modeFilter?.value || "All";

  return tutors.filter((tutor) => {
    if (selectedCategory && tutor.category !== selectedCategory) {
      return false;
    }

    if (selectedSubtopic !== "All Topics" && !tutor.subtopics.includes(selectedSubtopic)) {
      return false;
    }

    if (selectedMode !== "All" && tutor.mode !== selectedMode) {
      return false;
    }

    if (!searchValue) {
      return true;
    }

    return [tutor.name, tutor.category, ...tutor.subtopics]
      .join(" ")
      .toLowerCase()
      .includes(searchValue);
  });
}

function showLoginPrompt(message) {
  if (!loginPrompt) {
    return;
  }

  const promptMessage = loginPrompt.querySelector("p");
  if (promptMessage) {
    promptMessage.textContent = message;
  }

  loginPrompt.classList.add("is-visible");
  loginPrompt.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function createTutorCard(tutor) {
  const card = document.createElement("article");
  card.className = "tutor-card glass-panel";

  const tagMarkup = tutor.subtopics.map((topic) => `<span class="tag-pill">${topic}</span>`).join("");

  card.innerHTML = `
    <div class="tutor-card-header">
      <div>
        <span class="verified-badge">Verified Tutor</span>
        <h3 class="tutor-name">${tutor.name}</h3>
      </div>
      <span class="availability-pill">${tutor.availability}</span>
    </div>
    <div class="tutor-meta">
      <span class="meta-line">${tutor.category} • ${tutor.experience}</span>
      <span class="meta-line">${tutor.mode} session</span>
    </div>
    <p>${tutor.description}</p>
    <div class="tutor-tags">${tagMarkup}</div>
    <div class="tutor-footer">
      <div class="tutor-rating"><span>★</span>${tutor.rating.toFixed(1)}</div>
      <button class="ghost-button tutor-action" type="button">Request Session</button>
    </div>
  `;

  const action = card.querySelector(".tutor-action");
  action?.addEventListener("click", () => {
    showLoginPrompt(`Login to request ${tutor.name} for ${selectedSubtopic !== "All Topics" ? selectedSubtopic : tutor.category}. We will save your selected tutor and preferred topic.`);
  });

  return card;
}

function renderTutors() {
  if (!tutorGrid || !finderSummary) {
    return;
  }

  const matches = getFilteredTutors();
  const categoryText = selectedCategory || "all categories";
  const subtopicText = selectedSubtopic !== "All Topics" ? selectedSubtopic : "all subtopics";
  const modeText = modeFilter?.value && modeFilter.value !== "All" ? modeFilter.value : "all session modes";

  if (!selectedCategory) {
    finderSummary.textContent = "Select a category to explore available subtopics and tutor matches.";
  } else {
    finderSummary.textContent = `Showing ${matches.length} tutor${matches.length === 1 ? "" : "s"} for ${categoryText} • ${subtopicText} • ${modeText}.`;
  }

  tutorGrid.innerHTML = "";

  if (!selectedCategory) {
    tutorGrid.innerHTML = `
      <div class="empty-state">
        Choose a category above to unlock the tutor recommendations.
      </div>
    `;
    return;
  }

  if (!matches.length) {
    tutorGrid.innerHTML = `
      <div class="empty-state">
        No tutors match your current filters. Try another subtopic, search term, or session mode.
      </div>
    `;
    return;
  }

  matches.forEach((tutor) => {
    tutorGrid.append(createTutorCard(tutor));
  });
}

if (tutorSearch) {
  tutorSearch.addEventListener("input", renderTutors);
}

if (modeFilter) {
  modeFilter.addEventListener("change", renderTutors);
}

renderCategoryOptions();
renderSubtopicOptions();
renderTutors();

let countersStarted = false;

function animateCount(element) {
  const target = Number(element.dataset.target || 0);
  const duration = 1400;
  const startTime = performance.now();

  function frame(currentTime) {
    const progress = Math.min((currentTime - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = Math.floor(target * eased);
    element.textContent = `${value}+`;

    if (progress < 1) {
      requestAnimationFrame(frame);
    } else {
      element.textContent = `${target}+`;
    }
  }

  requestAnimationFrame(frame);
}

const impactSection = document.querySelector("#impact");

if (impactSection) {
  const impactObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !countersStarted) {
          countersStarted = true;
          countItems.forEach(animateCount);
        }
      });
    },
    { threshold: 0.35 }
  );

  impactObserver.observe(impactSection);
}

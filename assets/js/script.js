const body = document.body;
const root = document.documentElement;
const siteHeader = document.querySelector(".site-header");

const menuToggle = document.querySelector(".menu-toggle");
const menuClose = document.querySelector("#menuClose");
const sideMenu = document.querySelector("#sideMenu");
const menuBackdrop = document.querySelector("#menuBackdrop");
const menuLinks = document.querySelectorAll(".side-menu-links a");

const loginPrompt = document.querySelector("#loginPrompt");
const findTutorButton = document.querySelector("#findTutorButton");
const subjectInput = document.querySelector("#subjectInput");
const topicInput = document.querySelector("#topicInput");

const revealItems = document.querySelectorAll(".reveal");
const tiltCards = document.querySelectorAll(".tilt-card");
const countItems = document.querySelectorAll(".count");
const heroSection = document.querySelector("#hero");
const parallaxLayers = document.querySelectorAll("[data-parallax-speed]");

function setMenuState(isOpen) {
  body.classList.toggle("menu-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  sideMenu.setAttribute("aria-hidden", String(!isOpen));
}

menuToggle.addEventListener("click", () => {
  setMenuState(!body.classList.contains("menu-open"));
});

menuClose.addEventListener("click", () => setMenuState(false));
menuBackdrop.addEventListener("click", () => setMenuState(false));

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
    root.style.setProperty("--hero-fade", `${Math.max(0.35, 1 - progress * 0.55)}`);
  }
}

function updateHeaderState() {
  if (!siteHeader) {
    return;
  }

  siteHeader.classList.toggle("is-scrolled", window.scrollY > 24);
}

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
    const rect = card.getBoundingClientRect();
    const offsetX = event.clientX - rect.left;
    const offsetY = event.clientY - rect.top;
    const rotateY = ((offsetX / rect.width) - 0.5) * 10;
    const rotateX = (0.5 - (offsetY / rect.height)) * 10;
    card.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
  });

  card.addEventListener("pointerleave", () => {
    card.style.transform = "perspective(1200px) rotateX(0deg) rotateY(0deg) translateY(0px)";
  });
});

if (findTutorButton && loginPrompt) {
  findTutorButton.addEventListener("click", () => {
    const subject = subjectInput.value.trim();
    const topic = topicInput.value.trim();
    const promptMessage = loginPrompt.querySelector("p");

    if (subject || topic) {
      promptMessage.textContent = `Please login to continue${subject ? ` with ${subject}` : ""}${topic ? ` for ${topic}` : ""}. We will show the best student tutors for your search.`;
    } else {
      promptMessage.textContent = "We'll save your search and show the best student tutors for your topic.";
    }

    loginPrompt.classList.add("is-visible");
    loginPrompt.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
}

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

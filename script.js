const header = document.querySelector(".site-header");
const year = document.querySelector("#year");
const cursorLight = document.querySelector(".cursor-light");
const timeline = document.querySelector(".timeline");
const revealItems = document.querySelectorAll(
  ".section-kicker, h2, .portrait-frame, .quick-facts div, .signature-strip article, .timeline-item, .capability-card, .project-card, .skill-board div, .education-grid article"
);
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const setHeaderState = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 24);
};

const setTimelineProgress = () => {
  if (!timeline) {
    return;
  }

  const rect = timeline.getBoundingClientRect();
  const windowHeight = window.innerHeight || document.documentElement.clientHeight;
  const progress = (windowHeight * 0.72 - rect.top) / Math.max(rect.height, 1);
  timeline.style.setProperty("--timeline-progress", Math.min(Math.max(progress, 0), 1));
};

const setPointerGlow = (event) => {
  if (!cursorLight || prefersReducedMotion.matches) {
    return;
  }

  document.body.classList.add("is-pointer-active");
  document.documentElement.style.setProperty("--cursor-x", `${event.clientX}px`);
  document.documentElement.style.setProperty("--cursor-y", `${event.clientY}px`);
};

year.textContent = new Date().getFullYear();
setHeaderState();
setTimelineProgress();
window.addEventListener("scroll", setHeaderState, { passive: true });
window.addEventListener("scroll", setTimelineProgress, { passive: true });
window.addEventListener("resize", setTimelineProgress);
window.addEventListener("pointermove", setPointerGlow, { passive: true });

revealItems.forEach((item, index) => {
  item.classList.add("reveal");
  item.style.setProperty("--reveal-delay", `${Math.min(index % 5, 4) * 70}ms`);
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealItems.forEach((item) => observer.observe(item));

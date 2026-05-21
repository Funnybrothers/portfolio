const revealSelectors = [
  ".home-img",
  ".home-content",
  ".section-title",
  ".service-grid article",
  ".work-card",
  ".video-card",
  ".contact-panel",
];

const revealItems = document.querySelectorAll(revealSelectors.join(","));

revealItems.forEach((item, index) => {
  item.classList.add("reveal");
  item.style.setProperty("--reveal-delay", `${Math.min(index % 6, 5) * 70}ms`);
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      entry.target.classList.toggle("is-visible", entry.isIntersecting);
    });
  },
  {
    threshold: 0.16,
    rootMargin: "0px 0px -8% 0px",
  }
);

revealItems.forEach((item) => revealObserver.observe(item));

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll("nav a");

const updateActiveNav = () => {
  const scrollPosition = window.scrollY + 140;
  let currentSection = sections[0]?.id;

  sections.forEach((section) => {
    if (scrollPosition >= section.offsetTop) {
      currentSection = section.id;
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${currentSection}`);
  });
};

let navTicking = false;

window.addEventListener("scroll", () => {
  if (navTicking) return;

  navTicking = true;
  window.requestAnimationFrame(() => {
    updateActiveNav();
    navTicking = false;
  });
});

updateActiveNav();

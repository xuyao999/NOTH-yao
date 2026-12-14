
// =========================
// NOTHING — JAVASCRIPT
// =========================

// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// PARALLAX EFFECT

const parallaxElements = document.querySelectorAll("[data-speed]");

const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

if (!reduceMotion && parallaxElements.length > 0) {
  let ticking = false;

  function updateParallax() {
    const scrollPosition = window.scrollY;

    parallaxElements.forEach((element) => {
      const speed = Number(element.dataset.speed) || 0;
      const movement = scrollPosition * speed;

      element.style.transform = `translate3d(0, ${movement}px, 0)`;
    });

    ticking = false;
  }

  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(updateParallax);
      ticking = true;
    }
  }, { passive: true });

  updateParallax();
}

// CURRENT YEAR

const yearElement = document.getElementById("currentYear");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

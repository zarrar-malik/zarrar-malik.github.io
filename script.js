document.addEventListener("DOMContentLoaded", () => {
  setupMobileMenu();
  setupRevealAnimations();
});

/* ----------------------------- */
/* Mobile Menu */
/* ----------------------------- */

function setupMobileMenu() {
  const menuButton = document.getElementById("menuButton");
  const navLinks = document.getElementById("navLinks");

  if (!menuButton || !navLinks) return;

  function openMenu() {
    navLinks.classList.add("open");
    menuButton.textContent = "Close";
    menuButton.setAttribute("aria-expanded", "true");
  }

  function closeMenu() {
    navLinks.classList.remove("open");
    menuButton.textContent = "Menu";
    menuButton.setAttribute("aria-expanded", "false");
  }

  function toggleMenu() {
    const isOpen = navLinks.classList.contains("open");
    if (isOpen) closeMenu();
    else openMenu();
  }

  menuButton.addEventListener("click", (event) => {
    event.stopPropagation();
    toggleMenu();
  });

  // Close after clicking a nav item
  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => closeMenu());
  });

  // Close when clicking outside
  document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Node)) return;

    const clickedOnMenuButton = menuButton.contains(target);
    const clickedInsideNav = navLinks.contains(target);

    if (!clickedInsideNav && !clickedOnMenuButton) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

/* ----------------------------- */
/* Reveal on Scroll */
/* ----------------------------- */

function setupRevealAnimations() {
  const revealElements = document.querySelectorAll(".reveal");
  if (!revealElements.length) return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // If reduced motion is enabled, CSS already sets .reveal to visible;
  // we still explicitly add the class for consistency.
  if (prefersReducedMotion) {
    revealElements.forEach((element) => element.classList.add("visible"));
    return;
  }

  if (!("IntersectionObserver" in window)) {
    revealElements.forEach((element) => element.classList.add("visible"));
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px",
    }
  );

  revealElements.forEach((element) => revealObserver.observe(element));
}
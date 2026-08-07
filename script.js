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

  const desktopMediaQuery = window.matchMedia("(min-width: 701px)");

  function isMenuOpen() {
    return navLinks.classList.contains("open");
  }

  function openMenu() {
    navLinks.classList.add("open");
    menuButton.textContent = "Close";
    menuButton.setAttribute("aria-expanded", "true");
    menuButton.setAttribute("aria-label", "Close navigation");
  }

  function closeMenu({ returnFocus = false } = {}) {
    if (!isMenuOpen()) return;

    navLinks.classList.remove("open");
    menuButton.textContent = "Menu";
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");

    if (returnFocus) {
      menuButton.focus();
    }
  }

  function toggleMenu() {
    if (isMenuOpen()) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  menuButton.addEventListener("click", (event) => {
    event.stopPropagation();
    toggleMenu();
  });

  /* Close the menu after selecting a navigation link. */
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      closeMenu();
    });
  });

  /* Close the menu when clicking outside it. */
  document.addEventListener("click", (event) => {
    if (!isMenuOpen()) return;

    const target = event.target;

    if (!(target instanceof Node)) return;

    const clickedMenuButton = menuButton.contains(target);
    const clickedInsideNavigation = navLinks.contains(target);

    if (!clickedMenuButton && !clickedInsideNavigation) {
      closeMenu();
    }
  });

  /* Close the menu with Escape and return focus to the button. */
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isMenuOpen()) {
      closeMenu({ returnFocus: true });
    }
  });

  /* Clear the mobile-menu state when moving to desktop width. */
  function handleViewportChange(event) {
    if (event.matches) {
      closeMenu();
    }
  }

  desktopMediaQuery.addEventListener("change", handleViewportChange);

  /* Ensure the initial accessibility state matches the closed menu. */
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open navigation");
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

  /*
   * Immediately reveal content when reduced motion is enabled.
   * The CSS also handles this, but adding the class keeps the
   * document state consistent.
   */
  if (prefersReducedMotion) {
    revealElements.forEach((element) => {
      element.classList.add("visible");
    });

    return;
  }

  /*
   * Reveal everything when IntersectionObserver is unavailable.
   * This prevents content from remaining hidden in older browsers.
   */
  if (!("IntersectionObserver" in window)) {
    revealElements.forEach((element) => {
      element.classList.add("visible");
    });

    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px",
    }
  );

  revealElements.forEach((element) => {
    revealObserver.observe(element);
  });
}

/**
 * Enhances in-page anchor navigation and tracks active section links.
 */
document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const navLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
  const sectionMap = new Map();

  for (const link of navLinks) {
    const id = link.getAttribute("href")?.slice(1);
    const target = id ? document.getElementById(id) : null;
    if (target) {
      sectionMap.set(target, link);
    }
  }

  // Move keyboard focus to the target section after navigating via in-page links.
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const href = anchor.getAttribute("href");
      if (!href || href === "#") {
        return;
      }

      const target = document.getElementById(href.slice(1));
      if (!target) {
        return;
      }

      event.preventDefault();
      target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });

      if (!target.hasAttribute("tabindex")) {
        target.setAttribute("tabindex", "-1");
      }
      target.focus({ preventScroll: true });
      history.replaceState(null, "", href);
    });
  });

  if (sectionMap.size > 0 && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const link = sectionMap.get(entry.target);
          if (!link) {
            continue;
          }
          if (entry.isIntersecting) {
            navLinks.forEach((item) => item.classList.remove("is-active"));
            link.classList.add("is-active");
          }
        }
      },
      { rootMargin: "-35% 0px -50% 0px" }
    );

    sectionMap.forEach((_link, section) => observer.observe(section));
  }
});

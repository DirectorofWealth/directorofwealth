const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function prefersReducedMotion() {
  return (
    typeof window.matchMedia === "function" &&
    window.matchMedia(REDUCED_MOTION).matches
  );
}

/**
 * Jump without animation. The global stylesheet enables smooth scrolling, so
 * temporarily override it on the root element while the scroll is applied.
 */
function jumpTo(target) {
  const root = document.documentElement;
  const previous = root.style.scrollBehavior;
  root.style.scrollBehavior = "auto";
  target.scrollIntoView({ block: "start" });
  root.style.scrollBehavior = previous;
}

/**
 * Scroll a section into view, accounting for its `scroll-margin-top`.
 *
 * Some embedded browsers and headless environments silently ignore smooth
 * scrolling, so verify that the page actually moved and fall back to an
 * instant jump when it did not.
 */
export function scrollToSection(id, { smooth = true } = {}) {
  if (typeof document === "undefined") return;

  const target = document.getElementById(id);
  if (!target) return;

  if (!smooth || prefersReducedMotion()) {
    jumpTo(target);
    return;
  }

  target.scrollIntoView({ behavior: "smooth", block: "start" });

  const startY = window.scrollY;
  window.setTimeout(() => {
    if (Math.abs(window.scrollY - startY) < 4) jumpTo(target);
  }, 450);
}

// Lenis accounts for scroll-margin itself; native scrolling needs it explicitly.
export function fixedHeaderHeight() {
  return [...document.querySelectorAll("[data-site-header]")].reduce((height, header) => {
    const position = getComputedStyle(header).position;
    if (position !== "fixed" && position !== "sticky") return height;
    return Math.max(height, header.getBoundingClientRect().height);
  }, 0);
}

export function hashTarget(hash) {
  if (!hash || hash === "#") return null;
  try { return document.getElementById(decodeURIComponent(hash.slice(1))); }
  catch { return null; }
}

export function scrollToSection(target, lenis, { hash, immediate = false, focus = true } = {}) {
  const headerHeight = fixedHeaderHeight();
  const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const complete = () => {
    if (!focus) return;
    const temporaryTabIndex = !target.hasAttribute("tabindex") && target.tabIndex < 0;
    if (temporaryTabIndex) {
      target.setAttribute("tabindex", "-1");
      target.addEventListener("blur", () => target.removeAttribute("tabindex"), { once: true });
    }
    target.focus({ preventScroll: true });
  };

  if (hash && window.location.hash !== hash) window.history.replaceState(null, "", hash);

  if (lenis && !reduced) {
    lenis.resize();
    lenis.scrollTo(target, { offset: -headerHeight, immediate, onComplete: complete });
  } else {
    const top = target.getBoundingClientRect().top + window.scrollY - headerHeight - margin;
    window.scrollTo({ top: Math.max(0, top), behavior: "auto" });
    complete();
  }
}

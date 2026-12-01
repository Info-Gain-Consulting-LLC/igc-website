"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ReactLenis, useLenis } from "lenis/react";
import { hashTarget, scrollToSection } from "../lib/sectionScroll";

const options = {
  autoRaf: true,
  anchors: false, // One explicit handler owns click, hash and focus behavior.
  duration: 0.85,
  smoothWheel: true,
  syncTouch: false,
  allowNestedScroll: true,
  autoToggle: true,
  stopInertiaOnNavigate: true,
};

function ScrollCoordinator({ ready, reduced }) {
  const lenis = useLenis();
  const pathname = usePathname();

  useEffect(() => {
    function onClick(event) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (!link || link.hasAttribute("data-section-jump") || link.hasAttribute("download") || (link.target && link.target !== "_self")) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || url.search !== window.location.search) return;
      const target = hashTarget(url.hash);
      if (!target) return;
      event.preventDefault();
      scrollToSection(target, lenis, { hash: url.hash, immediate: link.classList.contains("home-skip") });
    }
    // Capture before Next's Link handler to avoid competing native hash scrolls.
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [lenis]);

  useEffect(() => {
    if (!ready || (!reduced && !lenis)) return;
    let cancelled = false;
    let frame = 0;
    function alignHash() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (cancelled) return;
        lenis?.resize();
        const target = hashTarget(window.location.hash);
        if (target) scrollToSection(target, lenis, { immediate: true, focus: false });
      });
    }
    // Native initial hash positioning is retained. Reconcile once fonts settle,
    // with the same scroll-margin and header offset, never a second entrance.
    document.fonts.ready.then(() => { if (!cancelled) alignHash(); });
    window.addEventListener("hashchange", alignHash);
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", alignHash);
    };
  }, [lenis, pathname, ready, reduced]);

  return null;
}

export default function SmoothScrollProvider({ children }) {
  const [enabled, setEnabled] = useState(null);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(!preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  return <>
    {enabled && <ReactLenis root options={options} />}
    <ScrollCoordinator ready={enabled !== null} reduced={enabled === false} />
    {children}
  </>;
}

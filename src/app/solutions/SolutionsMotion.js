"use client";

import { useEffect } from "react";

// Motion enhances the visible server render; no hidden or delayed content states.
export default function SolutionsMotion() {
  useEffect(() => {
    const root = document.querySelector(".solutions-page");
    if (!root) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let dispose = () => {};

    function configure() {
      dispose();
      if (preference.matches) return;

      const header = root.querySelector(".solutions-hero-copy");
      const preview = root.querySelector(".solutions-preview");
      const image = preview?.querySelector("img");
      const animations = [];
      const easing = "cubic-bezier(0.16, 1, 0.3, 1)";
      let active = false;
      let revealed = false;
      let frame = 0;

      if (header?.animate) animations.push(header.animate([
        { opacity: 0.94, transform: "translate3d(0, 2px, 0)" },
        { opacity: 1, transform: "translate3d(0, 0, 0)" },
      ], { duration: 500, easing }));

      function reveal() {
        if (!active || revealed || !image?.complete || !image.naturalWidth || !preview?.animate) return;
        revealed = true;
        animations.push(preview.animate([
          { opacity: 0.94, transform: "translate3d(0, 3px, 0)" },
          { opacity: 1, transform: "translate3d(0, 0, 0)" },
        ], { duration: 800, easing }));
      }

      function update() {
        frame = 0;
        if (!preview || !image) return;
        const rect = preview.getBoundingClientRect();
        const height = window.innerHeight;
        const progress = (height / 2 - rect.top - rect.height / 2) / ((height + rect.height) / 2);
        const distance = window.innerWidth < 768 ? 2 : 3;
        const offset = Math.max(-1, Math.min(1, progress)) * distance;
        image.style.setProperty("--solutions-preview-drift", `${offset.toFixed(2)}px`);
      }
      function schedule() {
        if (active && !frame) frame = requestAnimationFrame(update);
      }

      const observer = preview && "IntersectionObserver" in window
        ? new IntersectionObserver(([entry]) => {
          active = entry.isIntersecting;
          if (active) { reveal(); schedule(); }
          else if (frame) { cancelAnimationFrame(frame); frame = 0; }
        }, { threshold: 0.1 })
        : null;
      if (observer) observer.observe(preview);
      else { active = true; reveal(); schedule(); }
      image?.addEventListener("load", reveal);
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule);

      dispose = () => {
        observer?.disconnect();
        image?.removeEventListener("load", reveal);
        window.removeEventListener("scroll", schedule);
        window.removeEventListener("resize", schedule);
        cancelAnimationFrame(frame);
        animations.forEach((animation) => animation.cancel());
        image?.style.removeProperty("--solutions-preview-drift");
      };
    }

    configure();
    preference.addEventListener("change", configure);
    return () => {
      preference.removeEventListener("change", configure);
      dispose();
    };
  }, []);

  return null;
}

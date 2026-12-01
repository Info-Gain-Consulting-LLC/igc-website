"use client";

import { useEffect } from "react";

// Progressive enhancement: server-rendered content is always fully visible.
export default function HomeMotion() {
  useEffect(() => {
    const root = document.querySelector("#main-content");
    if (!root) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let disposeMotion = () => {};

    function configure() {
      disposeMotion();
      if (preference.matches) return;

      const animations = [];
      const photo = root.querySelector(".hero-photo img");
      const copy = root.querySelector(".hero-description");
      const section = root.querySelector(".home-work");
      const previews = [...root.querySelectorAll(".work-image img, .work-project > img")];
      let frame = 0;
      let active = false;

      const revealPhoto = () => {
        if (!photo?.animate) return;
        animations.push(photo.animate([
          { opacity: 0.88, transform: "scale(1.012)", transformOrigin: "center 63%" },
          { opacity: 1, transform: "scale(1)", transformOrigin: "center 63%" },
        ], { duration: 1800, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }));
      };
      if (photo?.complete && photo.naturalWidth) revealPhoto();
      else photo?.addEventListener("load", revealPhoto, { once: true });

      if (copy?.animate) {
        animations.push(copy.animate([
          { opacity: 0.9, transform: "translate3d(0, 3px, 0)" },
          { opacity: 1, transform: "translate3d(0, 0, 0)" },
        ], { duration: 600, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }));
      }

      function update() {
        frame = 0;
        const height = window.innerHeight;
        const distance = window.innerWidth < 768 ? 3 : 6;
        // Read layout first, then write only a transform-driving custom property.
        const positions = previews.map((image) => {
          const card = image.closest(".work-feature, .work-project");
          const rect = card.getBoundingClientRect();
          const progress = (height / 2 - rect.top - rect.height / 2) / ((height + rect.height) / 2);
          return Math.max(-1, Math.min(1, progress)) * distance;
        });
        previews.forEach((image, index) => {
          image.style.setProperty("--project-drift", `${positions[index].toFixed(2)}px`);
        });
      }
      function schedule() {
        if (active && !frame) frame = requestAnimationFrame(update);
      }
      const observer = section && "IntersectionObserver" in window
        ? new IntersectionObserver(([entry]) => {
          active = entry.isIntersecting;
          if (active) schedule();
          else if (frame) { cancelAnimationFrame(frame); frame = 0; }
        }, { rootMargin: "80px 0px" })
        : null;
      if (observer) observer.observe(section);
      else { active = true; schedule(); }

      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule);
      disposeMotion = () => {
        photo?.removeEventListener("load", revealPhoto);
        observer?.disconnect();
        window.removeEventListener("scroll", schedule);
        window.removeEventListener("resize", schedule);
        cancelAnimationFrame(frame);
        animations.forEach((animation) => animation.cancel());
        previews.forEach((image) => image.style.removeProperty("--project-drift"));
      };
    }

    configure();
    preference.addEventListener("change", configure);
    return () => {
      preference.removeEventListener("change", configure);
      disposeMotion();
    };
  }, []);

  return null;
}

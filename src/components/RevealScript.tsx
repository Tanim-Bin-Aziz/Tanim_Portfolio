"use client";

import { useEffect } from "react";

export default function RevealScript() {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>("[data-reveal]");
    if (!elements.length) return;

    // The stagger is for page load only; sections scrolled to later reveal at once.
    let initial = true;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            const delay = el.dataset.revealDelay;
            if (initial && delay) el.style.transitionDelay = `${delay}ms`;
            el.classList.add("reveal-visible");
            observer.unobserve(el);
          }
        });
        initial = false;
      },
      { threshold: 0.05, rootMargin: "0px 0px -20px 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return null;
}

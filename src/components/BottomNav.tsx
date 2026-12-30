"use client";

import { useEffect, useState, type MouseEvent } from "react";
import {
  IconDownload,
  IconHome,
  IconFolder,
} from "@/components/icons";

// SmoothScroll (Lenis) animates to the anchor; this only stops the native instant jump.
const preventJump = (e: MouseEvent) => e.preventDefault();

export default function BottomNav() {
  const [active, setActive] = useState<"home" | "projects">("home");

  useEffect(() => {
    const projects = document.getElementById("projects");
    if (!projects) return;

    // The huge top margin keeps Projects active below it; only scrolling back above it returns to Home.
    const observer = new IntersectionObserver(
      (entries) => setActive(entries[entries.length - 1].isIntersecting ? "projects" : "home"),
      { rootMargin: "99999px 0px -55% 0px" }
    );
    observer.observe(projects);

    return () => observer.disconnect();
  }, []);

  return (
    <nav className="nav-pill" aria-label="Section navigation">
      <a
        href="#home"
        className={`nav-btn${active === "home" ? " active" : ""}`}
        aria-label="Home"
        onClick={preventJump}
      >
        <span className="nav-btn-bg" aria-hidden />
        <IconHome />
      </a>

      <a
        href="#projects"
        className={`nav-btn${active === "projects" ? " active" : ""}`}
        aria-label="Projects"
        onClick={preventJump}
      >
        <span className="nav-btn-bg" aria-hidden />
        <IconFolder />
      </a>

      <a
        href="/resume/Tanim Bin Aziz.pdf"
        className="nav-btn"
        aria-label="Download Resume"
        target="_blank"
        rel="noopener noreferrer"
      >
        <span className="nav-btn-bg" aria-hidden />
        <IconDownload />
      </a>
    </nav>
  );
}

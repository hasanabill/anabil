"use client";

import { useState } from "react";
import { FiArrowUpRight, FiMenu, FiMoon, FiSun, FiX } from "react-icons/fi";

const links = [
  ["Work", "#projects"],
  ["About", "#about"],
  ["Experience", "#experience"],
  ["Skills", "#skills"],
];

function toggleTheme() {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  try {
    localStorage.setItem("theme", root.dataset.theme);
  } catch {
    // The current page can still switch themes if storage is disabled.
  }
}

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header
      className="masthead wrap"
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <a className="brand" href="#top" onClick={() => setOpen(false)}>
        <svg width="38" height="34" viewBox="0 0 40 34" fill="currentColor" aria-hidden>
          <path d="M0 32 15 2h10L10 32zM21 19l5.5-11L39 32H28z" />
          <circle cx="18.9" cy="28" r="4.2" fill="var(--accent)" />
        </svg>
        Anabil
      </a>
      <button
        className="icon-button menu-toggle"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-controls="navigation"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? <FiX /> : <FiMenu />}
      </button>
      <nav id="navigation" aria-label="Main" className={open ? "is-open" : ""}>
        {links.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
        ))}
      </nav>
      <div className="header-actions">
        <button className="icon-button theme" aria-label="Toggle color theme" onClick={toggleTheme}>
          <FiMoon /><FiSun />
        </button>
        <a href="#contact" className="pill outline-pill" onClick={() => setOpen(false)}>
          Let’s talk <FiArrowUpRight />
        </a>
      </div>
    </header>
  );
}

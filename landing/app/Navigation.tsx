"use client";
import { useEffect, useRef, useState } from "react";
export default function Navigation() {
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    function dismiss(event: PointerEvent) {
      if (event.target instanceof Node && !bar.current?.contains(event.target))
        setOpen(false);
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);
  return (
    <nav
      ref={bar}
      aria-label="Main"
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onClick={(event) => {
        if (event.target instanceof Element && event.target.closest("a"))
          setOpen(false);
      }}
    >
      <a className="brand" href="#top">
        <svg>
          <use href="#lens" />
        </svg>
        SkillLens
      </a>
      <button
        type="button"
        ref={toggle}
        className="menu-toggle"
        aria-label="Navigation menu"
        aria-expanded={open}
        aria-controls="section-links"
        onClick={() => setOpen(!open)}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d={open ? "M4 4l12 12M16 4L4 16" : "M2 6h16M2 14h16"} />
        </svg>
      </button>
      <div id="section-links" className="links">
        <a href="#features">Features</a>
        <a href="#guide">How it works</a>
        <a href="#tools">Integrations</a>
        <a href="#faq">FAQ</a>
      </div>
      <a className="btn light" href="#install">
        Get extension{" "}
        <svg>
          <use href="#arrow" />
        </svg>
      </a>
    </nav>
  );
}

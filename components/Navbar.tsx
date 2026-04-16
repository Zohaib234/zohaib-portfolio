"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

const links = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "How I Work", href: "#how-i-work" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: "0 2rem",
        height: "64px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        transition: "all 0.3s ease",
        background: scrolled
          ? "rgba(10,10,15,0.92)"
          : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid var(--border)" : "none",
      }}
    >
      <a
        href="#"
        className="font-display"
        style={{
          fontSize: "1.2rem",
          fontWeight: 800,
          letterSpacing: "-0.02em",
          color: "var(--text)",
          textDecoration: "none",
        }}
      >
        ZA<span style={{ color: "var(--accent)" }}>.</span>
      </a>

      {/* Desktop */}
      <div style={{ display: "flex", gap: "2rem", alignItems: "center" }} className="hidden-mobile">
        {links.map((l) => (
          <a
            key={l.label}
            href={l.href}
            className="font-mono"
            style={{
              fontSize: "13px",
              color: "var(--text-3)",
              textDecoration: "none",
              transition: "color 0.2s",
              letterSpacing: "0.05em",
            }}
            onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "var(--accent-2)")}
            onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "var(--text-3)")}
          >
            {l.label}
          </a>
        ))}
        <a
          href="mailto:zhbah234@gmail.com"
          style={{
            background: "var(--accent)",
            color: "white",
            padding: "8px 20px",
            borderRadius: "6px",
            fontSize: "13px",
            fontWeight: 700,
            textDecoration: "none",
            fontFamily: "'Plus Jakarta Sans', sans-serif",
          }}
        >
          Hire Me
        </a>
      </div>

      {/* Mobile hamburger */}
      <button
        onClick={() => setOpen(!open)}
        className="show-mobile"
        style={{
          background: "none",
          border: "none",
          color: "var(--text)",
          cursor: "pointer",
          fontSize: "1.5rem",
          display: "none",
        }}
      >
        {open ? "✕" : "☰"}
      </button>

      {/* Mobile menu */}
      {open && (
        <div
          style={{
            position: "absolute",
            top: "64px",
            left: 0,
            right: 0,
            background: "var(--bg-2)",
            borderBottom: "1px solid var(--border)",
            padding: "1rem 2rem",
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
          }}
        >
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              style={{
                color: "var(--text-2)",
                textDecoration: "none",
                fontSize: "1rem",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
              }}
            >
              {l.label}
            </a>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
      `}</style>
    </nav>
  );
}

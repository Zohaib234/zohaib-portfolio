"use client";

const socials = [
  { label: "GitHub", handle: "@Zohaib234", href: "https://github.com/Zohaib234", icon: "⌥" },
  { label: "LinkedIn", handle: "zohaib-ahmed-491409232", href: "https://linkedin.com/in/zohaib-ahmed-491409232", icon: "in" },
  { label: "Email", handle: "zhbah234@gmail.com", href: "mailto:zhbah234@gmail.com", icon: "@" },
];

export default function Contact() {
  return (
    <section
      id="contact"
      style={{
        padding: "6rem 2rem 4rem",
        maxWidth: 800,
        margin: "0 auto",
        textAlign: "center",
      }}
    >
      <div className="font-mono" style={{
        color: "var(--accent)", fontSize: "12px", letterSpacing: "0.15em", marginBottom: "1rem",
      }}>
        05. WHAT'S NEXT
      </div>

      <h2 className="font-display" style={{
        fontSize: "clamp(2rem, 5vw, 3.5rem)",
        fontWeight: 800,
        letterSpacing: "-0.03em",
        marginBottom: "1rem",
      }}>
        Let's <span className="gradient-text">Work Together</span>
      </h2>

      <p style={{
        color: "var(--text-3)",
        fontSize: "1.1rem",
        lineHeight: 1.7,
        maxWidth: 520,
        margin: "0 auto 3rem",
      }}>
        Open to backend, full-stack, or AI integration roles. If you have something interesting to build, I'd love to hear about it.
      </p>

      <a
        href="mailto:zhbah234@gmail.com"
        style={{
          display: "inline-block",
          background: "linear-gradient(135deg, var(--accent), var(--cyan))",
          color: "white",
          padding: "16px 40px",
          borderRadius: "10px",
          fontWeight: 800,
          fontSize: "1.1rem",
          textDecoration: "none",
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          letterSpacing: "-0.02em",
          marginBottom: "3rem",
          boxShadow: "0 10px 40px var(--accent-glow)",
          transition: "all 0.2s",
        }}
      >
        Say Hello →
      </a>

      <div style={{
        display: "flex",
        justifyContent: "center",
        gap: "1.5rem",
        flexWrap: "wrap",
      }}>
        {socials.map((s) => (
          <a
            key={s.label}
            href={s.href}
            target={s.label !== "Email" ? "_blank" : undefined}
            rel="noopener noreferrer"
            className="card-hover"
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: "10px",
              padding: "1rem 1.5rem",
              textDecoration: "none",
              display: "flex",
              alignItems: "center",
              gap: "12px",
              minWidth: "200px",
            }}
          >
            <div style={{
              width: 40, height: 40, borderRadius: "8px",
              background: "rgba(124,109,250,0.15)",
              border: "1px solid var(--border)",
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "var(--accent)",
              fontFamily: "'DM Mono', monospace",
              fontWeight: 700,
            }}>
              {s.icon}
            </div>
            <div style={{ textAlign: "left" }}>
              <div className="font-mono" style={{ fontSize: "11px", color: "var(--text-3)", letterSpacing: "0.1em" }}>
                {s.label.toUpperCase()}
              </div>
              <div style={{ color: "var(--accent-2)", fontSize: "13px", fontWeight: 600 }}>
                {s.handle}
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

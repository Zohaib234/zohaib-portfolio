"use client";

const steps = [
  {
    number: "01",
    title: "Discovery Call",
    subtitle: "Understanding your vision",
    description:
      "We start with a focused 30–45 min meeting to understand your project goals, technical requirements, timeline, and budget. No fluff, just clarity.",
    icon: "💬",
    color: "#7c6dfa",
    tags: ["Google Meet / Zoom", "Requirement Gathering", "Q&A"],
  },
  {
    number: "02",
    title: "Proposal & Agreement",
    subtitle: "Professional documentation",
    description:
      "You receive a detailed proposal document outlining scope, deliverables, timeline, and a milestone-based payment structure. A formal agreement is signed before any work begins.",
    icon: "📋",
    color: "#06b6d4",
    tags: ["Scope Document", "Professional Agreement", "Clear Pricing"],
  },
  {
    number: "03",
    title: "Milestone Development",
    subtitle: "Structured, transparent delivery",
    description:
      "Work is broken into clear milestones. Each milestone ends with a demo, your feedback, and a delivery checkpoint — so you're never in the dark about progress.",
    icon: "🏗️",
    color: "#10b981",
    tags: ["Milestone-Based", "Regular Updates", "Demo After Each Phase"],
  },
  {
    number: "04",
    title: "Testing & Handoff",
    subtitle: "Production-ready delivery",
    description:
      "Final milestone includes thorough testing, deployment, documentation, and a walkthrough session. All source code, credentials, and assets handed over cleanly.",
    icon: "🚀",
    color: "#f59e0b",
    tags: ["QA & Testing", "Deployment", "Full Handoff + Docs"],
  },
];

export default function HowIWork() {
  return (
    <section
      id="how-i-work"
      style={{ padding: "6rem 2rem", maxWidth: 1100, margin: "0 auto" }}
    >
      <div style={{ marginBottom: "1rem" }}>
        <div className="font-mono" style={{
          color: "var(--accent)", fontSize: "12px", letterSpacing: "0.15em", marginBottom: "0.75rem",
        }}>
          05. MY PROCESS
        </div>
        <h2 className="font-display" style={{
          fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: "1rem",
        }}>
          How I <span className="gradient-text">Work</span>
        </h2>
        <p style={{
          color: "var(--text-3)", fontSize: "1rem", lineHeight: 1.7,
          maxWidth: 560, marginBottom: "3.5rem",
        }}>
          Whether it's a freelance project or a contract engagement, I follow a structured process that keeps things professional, transparent, and stress-free for both sides.
        </p>
      </div>

      {/* Steps */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
        gap: "1.5rem",
        marginBottom: "4rem",
      }}>
        {steps.map((step, i) => (
          <div
            key={step.number}
            className="card-hover"
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: "16px",
              padding: "1.75rem",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Top color bar */}
            <div style={{
              position: "absolute", top: 0, left: 0, right: 0, height: "3px",
              background: `linear-gradient(90deg, ${step.color}, transparent)`,
            }} />

            {/* Number */}
            <div className="font-mono" style={{
              fontSize: "11px", color: step.color, letterSpacing: "0.15em",
              marginBottom: "1rem", fontWeight: 500,
            }}>
              STEP {step.number}
            </div>

            <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>{step.icon}</div>

            <h3 className="font-display" style={{
              fontSize: "1.15rem", fontWeight: 800, marginBottom: "4px",
            }}>
              {step.title}
            </h3>
            <p style={{
              color: step.color, fontSize: "12px", fontWeight: 600,
              marginBottom: "0.75rem", fontFamily: "'DM Mono', monospace",
            }}>
              {step.subtitle}
            </p>
            <p style={{
              color: "var(--text-3)", fontSize: "0.875rem", lineHeight: 1.65,
              marginBottom: "1.2rem",
            }}>
              {step.description}
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
              {step.tags.map((tag) => (
                <span key={tag} style={{
                  background: `${step.color}15`,
                  border: `1px solid ${step.color}30`,
                  color: step.color,
                  padding: "3px 10px",
                  borderRadius: "20px",
                  fontSize: "11px",
                  fontFamily: "'DM Mono', monospace",
                }}>
                  {tag}
                </span>
              ))}
            </div>

            {/* Connector arrow (not on last) */}
            {i < steps.length - 1 && (
              <div style={{
                position: "absolute",
                right: "-1px",
                top: "50%",
                transform: "translateY(-50%)",
                color: "var(--border)",
                fontSize: "1.2rem",
                display: "none",
              }} className="step-arrow">→</div>
            )}
          </div>
        ))}
      </div>

      {/* CTA banner */}
      <div style={{
        background: "linear-gradient(135deg, rgba(124,109,250,0.1) 0%, rgba(6,182,212,0.08) 100%)",
        border: "1px solid var(--border)",
        borderRadius: "16px",
        padding: "2.5rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: "1.5rem",
      }}>
        <div>
          <h3 className="font-display" style={{ fontSize: "1.4rem", fontWeight: 800, marginBottom: "6px" }}>
            Ready to kick off a project?
          </h3>
          <p style={{ color: "var(--text-3)", fontSize: "0.95rem" }}>
            Let's schedule a discovery call and see if we're a good fit.
          </p>
        </div>
        <a
          href="mailto:zhbah234@gmail.com?subject=Project%20Discovery%20Call"
          style={{
            background: "var(--accent)",
            color: "white",
            padding: "13px 28px",
            borderRadius: "8px",
            fontWeight: 700,
            textDecoration: "none",
            fontSize: "15px",
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            whiteSpace: "nowrap",
          }}
        >
          Book a Discovery Call →
        </a>
      </div>
    </section>
  );
}

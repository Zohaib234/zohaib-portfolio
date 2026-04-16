"use client";

const jobs = [
  {
    company: "ITShifts Technologies",
    role: "Node.js Developer",
    period: "Feb 2026 – Present",
    current: true,
    points: [
      "Built production backend systems using Node.js with modern architectures",
      "Implemented Stripe payment processing with subscription & transaction flows",
      "Built intelligent job assignment systems (ride-hailing-style dispatch)",
      "Integrated Google Maps APIs for real-time location tracking & geolocation",
      "Implemented push notifications via Firebase Cloud Messaging (FCM)",
      "Designed and optimized REST APIs with strong security practices",
    ],
    tech: ["Node.js", "Stripe", "Google Maps API", "Firebase FCM", "REST"],
  },
  {
    company: "AZ Solutions",
    role: "Backend Developer",
    period: "Aug 2024 – Nov 2025",
    current: false,
    points: [
      "Designed and developed scalable backend systems for multiple production projects",
      "Built robust REST APIs with strong focus on performance and data integrity",
      "Managed databases with emphasis on security and reliability",
    ],
    tech: ["Node.js", "REST APIs", "PostgreSQL", "MongoDB"],
  },
  {
    company: "DocuQuik",
    role: "Backend Engineer (Contract)",
    period: "May 2024 – Dec 2024",
    current: false,
    points: [
      "Built clean-architecture backend for an AI-powered documentation platform",
      "Implemented RAG pipelines + vector databases for semantic AI search",
      "Integrated OpenMeter and Paddle for usage metering and billing",
    ],
    tech: ["FastAPI", "RAG", "Vector DB", "OpenMeter", "Paddle", "OpenAI"],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      style={{
        padding: "6rem 2rem",
        maxWidth: 900,
        margin: "0 auto",
      }}
    >
      <div style={{ marginBottom: "3.5rem" }}>
        <div className="font-mono" style={{
          color: "var(--accent)", fontSize: "12px", letterSpacing: "0.15em", marginBottom: "0.75rem",
        }}>
          03. WHERE I'VE WORKED
        </div>
        <h2 className="font-display" style={{
          fontSize: "clamp(2rem, 4vw, 3rem)",
          fontWeight: 800,
          letterSpacing: "-0.03em",
        }}>
          Work <span className="gradient-text">Experience</span>
        </h2>
      </div>

      <div style={{ position: "relative" }}>
        {/* Timeline line */}
        <div style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: "2px",
          background: "linear-gradient(to bottom, var(--accent), var(--cyan), transparent)",
          marginLeft: "10px",
        }} />

        <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem", paddingLeft: "3.5rem" }}>
          {jobs.map((job) => (
            <div key={job.company} style={{ position: "relative" }}>
              {/* Dot */}
              <div style={{
                position: "absolute",
                left: "-3.5rem",
                top: "6px",
                width: "22px",
                height: "22px",
                borderRadius: "50%",
                background: job.current ? "var(--accent)" : "var(--surface)",
                border: "2px solid var(--accent)",
                boxShadow: job.current ? "0 0 16px var(--accent-glow)" : "none",
              }} />

              <div
                className="card-hover"
                style={{
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  borderRadius: "12px",
                  padding: "1.75rem",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "0.5rem", marginBottom: "0.5rem" }}>
                  <div>
                    <h3 className="font-display" style={{ fontSize: "1.25rem", fontWeight: 700 }}>{job.role}</h3>
                    <div style={{ color: "var(--accent-2)", fontWeight: 600, marginTop: "2px" }}>{job.company}</div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    {job.current && (
                      <span style={{
                        background: "rgba(16,185,129,0.15)",
                        border: "1px solid rgba(16,185,129,0.3)",
                        color: "var(--green)",
                        padding: "3px 10px",
                        borderRadius: "20px",
                        fontSize: "11px",
                        fontFamily: "'DM Mono', monospace",
                      }}>
                        CURRENT
                      </span>
                    )}
                    <span className="font-mono" style={{ color: "var(--text-3)", fontSize: "12px" }}>{job.period}</span>
                  </div>
                </div>

                <ul style={{ margin: "1rem 0", paddingLeft: "1.2rem", color: "var(--text-2)", lineHeight: 1.8, fontSize: "0.95rem" }}>
                  {job.points.map((p) => (
                    <li key={p} style={{ marginBottom: "4px" }}>{p}</li>
                  ))}
                </ul>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginTop: "1rem" }}>
                  {job.tech.map((t) => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

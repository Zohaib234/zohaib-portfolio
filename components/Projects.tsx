"use client";

const projects = [
  {
    name: "Inforato",
    tagline: "AI-powered e-commerce with virtual try-on",
    description:
      "Full-stack AI e-commerce platform with virtual try-on functionality and intelligent product recommendations. Live on web and mobile stores.",
    tech: ["NestJS", "React", "Flutter", "KlingAI", "FastAPI", "AWS"],
    links: {
      web: "https://inforato.com/",
      playstore: "https://play.google.com/store/apps/details?id=com.imatpro.app",
      youtube: "https://www.youtube.com/watch?v=INFORATO_VIDEO_ID",
    },
    status: "LIVE",
    color: "#7c6dfa",
    emoji: "🛍️",
  },
  {
    name: "Ascenders Online",
    tagline: "University entrance test prep app",
    description:
      "Mobile + web platform for students to prepare for university entrance tests. Features structured quizzes, performance tracking, and admin panel.",
    tech: ["Flutter", "Express.js", "PostgreSQL", "AWS", "React", "FastAPI"],
    links: {
      web: "https://ascendersonline.com/",
      playstore: "https://play.google.com/store/apps/details?id=com.ascenders.online",
      youtube: "https://www.youtube.com/watch?v=ASCENDERS_VIDEO_ID",
    },
    status: "LIVE",
    color: "#06b6d4",
    emoji: "🎓",
  },
  {
    name: "Home Services App",
    tagline: "On-demand home service dispatch platform",
    description:
      "Ride-hailing-style platform for home service professionals. Built intelligent dispatch, real-time tracking, Firebase push notifications, and Stripe payments.",
    tech: ["Node.js", "Stripe", "Firebase FCM", "Google Maps", "REST"],
    links: {
      playstore: "https://play.google.com/store/apps/details?id=com.incode.homeservices_app",
      youtube: "https://www.youtube.com/watch?v=HOMESERVICES_VIDEO_ID",
    },
    status: "LIVE",
    color: "#10b981",
    emoji: "🏠",
  },
  {
    name: "TableToChat",
    tagline: "Query your spreadsheets with plain English",
    description:
      "SaaS platform where users upload Excel/CSV files and query tabular data using natural language. LLM-powered responses with Elasticsearch backend.",
    tech: ["Express.js", "React", "Elasticsearch", "LLMs", "MongoDB", "GCS"],
    links: {
      youtube: "https://www.youtube.com/watch?v=TABLETOCHAT_VIDEO_ID",
    },
    status: "IN DEV",
    color: "#f59e0b",
    emoji: "📊",
  },
  {
    name: "DocuQuik",
    tagline: "Chat with your technical documentation",
    description:
      "AI-powered documentation platform. Implemented RAG pipelines and vector databases for semantic search, plus OpenMeter + Paddle billing.",
    tech: ["FastAPI", "RAG", "Vector DB", "OpenAI", "OpenMeter", "Paddle"],
    links: {
      youtube: "https://www.youtube.com/watch?v=DOCUQUIK_VIDEO_ID",
    },
    status: "CONTRACT",
    color: "#a78bfa",
    emoji: "📄",
  },
];

export default function Projects() {
  const statusColor: Record<string, string> = {
    LIVE: "#10b981",
    "IN DEV": "#f59e0b",
    CONTRACT: "#a78bfa",
  };

  return (
    <section
      id="projects"
      style={{ padding: "6rem 2rem", maxWidth: 1100, margin: "0 auto" }}
    >
      <div style={{ marginBottom: "3.5rem" }}>
        <div className="font-mono" style={{
          color: "var(--accent)", fontSize: "12px", letterSpacing: "0.15em", marginBottom: "0.75rem",
        }}>
          04. THINGS I'VE SHIPPED
        </div>
        <h2 className="font-display" style={{
          fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, letterSpacing: "-0.02em",
        }}>
          Featured <span className="gradient-text">Projects</span>
        </h2>
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
        gap: "1.5rem",
      }}>
        {projects.map((project) => (
          <div
            key={project.name}
            className="card-hover"
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: "16px",
              padding: "1.75rem",
              display: "flex",
              flexDirection: "column",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div style={{
              position: "absolute", top: 0, left: 0, right: 0, height: "3px",
              background: `linear-gradient(90deg, ${project.color}, transparent)`,
            }} />

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1rem" }}>
              <div style={{ fontSize: "2rem" }}>{project.emoji}</div>
              <span style={{
                background: `${statusColor[project.status]}20`,
                border: `1px solid ${statusColor[project.status]}40`,
                color: statusColor[project.status],
                padding: "3px 10px", borderRadius: "20px",
                fontSize: "11px", fontFamily: "'DM Mono', monospace",
              }}>
                {project.status}
              </span>
            </div>

            <h3 className="font-display" style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: "4px" }}>{project.name}</h3>
            <p style={{ color: project.color, fontSize: "13px", fontWeight: 600, marginBottom: "0.8rem" }}>{project.tagline}</p>
            <p style={{ color: "var(--text-3)", fontSize: "0.9rem", lineHeight: 1.65, marginBottom: "1.2rem", flex: 1 }}>{project.description}</p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "5px", marginBottom: "1.25rem" }}>
              {project.tech.map((t) => (
                <span key={t} className="tag">{t}</span>
              ))}
            </div>

            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              {project.links.web && (
                <a href={project.links.web} target="_blank" rel="noopener noreferrer"
                  style={{
                    background: "var(--accent)", color: "white",
                    padding: "7px 14px", borderRadius: "6px",
                    fontSize: "13px", fontWeight: 700, textDecoration: "none",
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                  }}>
                  🌐 Live Site
                </a>
              )}
              {project.links.playstore && (
                <a href={project.links.playstore} target="_blank" rel="noopener noreferrer"
                  style={{
                    background: "rgba(16,185,129,0.15)", color: "var(--green)",
                    border: "1px solid rgba(16,185,129,0.3)",
                    padding: "7px 14px", borderRadius: "6px",
                    fontSize: "13px", fontWeight: 700, textDecoration: "none",
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                  }}>
                  ▶ Play Store
                </a>
              )}
              {project.links.youtube && (
                <a href={project.links.youtube} target="_blank" rel="noopener noreferrer"
                  style={{
                    background: "rgba(255,0,0,0.1)", color: "#ff4444",
                    border: "1px solid rgba(255,0,0,0.2)",
                    padding: "7px 14px", borderRadius: "6px",
                    fontSize: "13px", fontWeight: 700, textDecoration: "none",
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                  }}>
                  🎬 Demo Video
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

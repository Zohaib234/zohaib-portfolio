"use client";

const skillGroups = [
  {
    title: "Languages",
    icon: "⌨️",
    skills: ["TypeScript", "JavaScript", "Java", "Dart"],
  },
  {
    title: "Frameworks",
    icon: "🏗️",
    skills: ["NestJS", "Express.js", "FastAPI", "React.js", "Flutter"],
  },
  {
    title: "Databases",
    icon: "🗄️",
    skills: ["PostgreSQL", "MongoDB", "DynamoDB", "Cassandra"],
  },
  {
    title: "AI / ML",
    icon: "🤖",
    skills: ["OpenAI API", "RAG Pipelines", "Vector DBs", "OpenCV", "LLMs"],
  },
  {
    title: "Cloud & DevOps",
    icon: "☁️",
    skills: ["AWS EC2/S3/Lambda/RDS", "Docker", "CI/CD"],
  },
  {
    title: "Security & APIs",
    icon: "🔐",
    skills: ["JWT", "Passport.js", "REST", "Bcrypt", "Helmet"],
  },
  {
    title: "Billing",
    icon: "💳",
    skills: ["Stripe", "Paddle", "OpenMeter"],
  },
  {
    title: "Tools",
    icon: "🛠️",
    skills: ["Git", "GitHub", "Swagger", "Postman", "Firebase"],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      style={{
        padding: "6rem 2rem",
        maxWidth: 1100,
        margin: "0 auto",
      }}
    >
      <div style={{ marginBottom: "3.5rem" }}>
        <div className="font-mono" style={{
          color: "var(--accent)", fontSize: "12px", letterSpacing: "0.15em",
          marginBottom: "0.75rem",
        }}>
          02. WHAT I WORK WITH
        </div>
        <h2 className="font-display" style={{
          fontSize: "clamp(2rem, 4vw, 3rem)",
          fontWeight: 800,
          letterSpacing: "-0.03em",
        }}>
          Skills & <span className="gradient-text">Technologies</span>
        </h2>
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
        gap: "1.2rem",
      }}>
        {skillGroups.map((group) => (
          <div
            key={group.title}
            className="card-hover"
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: "12px",
              padding: "1.5rem",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "1rem" }}>
              <span style={{ fontSize: "1.3rem" }}>{group.icon}</span>
              <span className="font-mono" style={{ color: "var(--accent-2)", fontSize: "12px", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                {group.title}
              </span>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
              {group.skills.map((s) => (
                <span key={s} className="tag">{s}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

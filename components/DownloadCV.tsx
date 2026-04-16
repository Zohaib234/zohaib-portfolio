"use client";

const highlights = [
  { label: "Experience", value: "2+ Years" },
  { label: "Projects Shipped", value: "5+" },
  { label: "Apps in Stores", value: "3 Live" },
  { label: "Stack", value: "Full-Stack" },
];

export default function DownloadCV() {
  return (
    <section
      id="resume"
      style={{
        padding: "5rem 2rem",
        maxWidth: 900,
        margin: "0 auto",
      }}
    >
      <div
        style={{
          background: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: "20px",
          padding: "3rem",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Background glow */}
        <div style={{
          position: "absolute", top: "-60px", right: "-60px",
          width: 280, height: 280,
          background: "radial-gradient(circle, rgba(124,109,250,0.12) 0%, transparent 70%)",
          borderRadius: "50%", pointerEvents: "none",
        }} />

        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr auto",
          gap: "2rem",
          alignItems: "center",
          flexWrap: "wrap",
        }}>
          <div>
            <div className="font-mono" style={{
              color: "var(--accent)", fontSize: "12px", letterSpacing: "0.15em", marginBottom: "0.75rem",
            }}>
              MY RESUME
            </div>

            <h2 className="font-display" style={{
              fontSize: "clamp(1.6rem, 3vw, 2.4rem)",
              fontWeight: 800,
              letterSpacing: "-0.02em",
              marginBottom: "0.75rem",
            }}>
              Download My <span className="gradient-text">CV</span>
            </h2>

            <p style={{
              color: "var(--text-3)",
              fontSize: "0.95rem",
              lineHeight: 1.7,
              maxWidth: 480,
              marginBottom: "2rem",
            }}>
              My full CV covers my experience, projects, skills, and education in detail. Updated and ready to share.
            </p>

            {/* Stats row */}
            <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap", marginBottom: "2rem" }}>
              {highlights.map((h) => (
                <div key={h.label}>
                  <div className="font-display" style={{
                    fontSize: "1.4rem", fontWeight: 800, color: "var(--accent)",
                  }}>
                    {h.value}
                  </div>
                  <div className="font-mono" style={{
                    fontSize: "11px", color: "var(--text-3)", letterSpacing: "0.08em",
                  }}>
                    {h.label.toUpperCase()}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <a
                href="/Zohaib_Ahmed_CV.pdf"
                download="Zohaib_Ahmed_CV.pdf"
                style={{
                  background: "var(--accent)",
                  color: "white",
                  padding: "13px 28px",
                  borderRadius: "8px",
                  fontWeight: 700,
                  textDecoration: "none",
                  fontSize: "15px",
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  boxShadow: "0 8px 30px var(--accent-glow)",
                }}
              >
                ⬇ Download CV (PDF)
              </a>
              <a
                href="mailto:zhbah234@gmail.com"
                style={{
                  background: "transparent",
                  color: "var(--text-2)",
                  padding: "13px 28px",
                  borderRadius: "8px",
                  fontWeight: 600,
                  textDecoration: "none",
                  fontSize: "15px",
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  border: "1px solid var(--border)",
                }}
              >
                Contact Me Instead
              </a>
            </div>

            {/* <p className="font-mono" style={{
              fontSize: "11px", color: "var(--text-3)", marginTop: "1rem",
            }}>
              💡 To enable PDF download: place your CV as{" "}
              <code style={{ color: "var(--accent-2)" }}>public/Zohaib_Ahmed_CV.pdf</code>
            </p> */}
          </div>

          {/* Visual card */}
          <div className="cv-visual" style={{ textAlign: "center" }}>
            <div style={{
              width: 140,
              height: 180,
              background: "linear-gradient(135deg, var(--bg-3) 0%, var(--surface-2) 100%)",
              border: "1px solid var(--border)",
              borderRadius: "12px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "12px",
              boxShadow: "0 20px 60px rgba(0,0,0,0.4), 6px 6px 0 var(--accent)",
            }}>
              <div style={{ fontSize: "2.5rem" }}>📄</div>
              <div className="font-mono" style={{ fontSize: "10px", color: "var(--text-3)", letterSpacing: "0.1em" }}>
                CV_2025.PDF
              </div>
              <div style={{
                background: "var(--accent)",
                color: "white",
                padding: "4px 12px",
                borderRadius: "4px",
                fontSize: "11px",
                fontWeight: 700,
                fontFamily: "'Plus Jakarta Sans', sans-serif",
              }}>
                UPDATED
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .cv-visual { display: none; }
        }
      `}</style>
    </section>
  );
}

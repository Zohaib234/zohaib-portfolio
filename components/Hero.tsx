"use client";
import { useEffect, useRef } from "react";

const roles = ["Backend Engineer", "API Architect", "AI Integration Dev", "Full-Stack Builder"];

export default function Hero() {
  const roleRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let i = 0;
    let charIndex = 0;
    let deleting = false;

    const type = () => {
      const current = roles[i % roles.length];
      if (!roleRef.current) return;

      if (!deleting) {
        roleRef.current.textContent = current.slice(0, charIndex + 1);
        charIndex++;
        if (charIndex === current.length) {
          deleting = true;
          setTimeout(type, 1800);
          return;
        }
      } else {
        roleRef.current.textContent = current.slice(0, charIndex - 1);
        charIndex--;
        if (charIndex === 0) {
          deleting = false;
          i++;
        }
      }
      setTimeout(type, deleting ? 40 : 80);
    };
    type();
  }, []);

  return (
    <section
      id="about"
      className="grid-bg"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "6rem 2rem 4rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Orbs */}
      <div style={{
        position: "absolute", top: "20%", left: "10%", width: 400, height: 400,
        background: "radial-gradient(circle, rgba(124,109,250,0.15) 0%, transparent 70%)",
        borderRadius: "50%", filter: "blur(40px)", pointerEvents: "none",
        animation: "float 8s ease-in-out infinite",
      }} />
      <div style={{
        position: "absolute", bottom: "20%", right: "5%", width: 300, height: 300,
        background: "radial-gradient(circle, rgba(6,182,212,0.12) 0%, transparent 70%)",
        borderRadius: "50%", filter: "blur(40px)", pointerEvents: "none",
        animation: "float 6s ease-in-out infinite reverse",
      }} />

      <div style={{
        maxWidth: 900,
        width: "100%",
        display: "grid",
        gridTemplateColumns: "1fr auto",
        gap: "3rem",
        alignItems: "center",
      }}>
        <div>
          <div className="font-mono" style={{
            color: "var(--accent)", fontSize: "13px", letterSpacing: "0.15em",
            marginBottom: "1.2rem", display: "flex", alignItems: "center", gap: "10px",
          }}>
            <span style={{
              width: 8, height: 8, borderRadius: "50%", background: "var(--green)",
              display: "inline-block", animation: "pulse-glow 2s ease-in-out infinite",
            }} />
            AVAILABLE FOR OPPORTUNITIES
          </div>

          <h1 className="font-display" style={{
            fontSize: "clamp(2.8rem, 7vw, 5.5rem)",
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
            marginBottom: "1rem",
          }}>
            Zohaib<br />
            <span className="gradient-text">Ahmed</span>
          </h1>

          <div className="font-display" style={{
            fontSize: "clamp(1.1rem, 2.5vw, 1.6rem)",
            color: "var(--text-2)",
            marginBottom: "1.5rem",
            height: "2.2rem",
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}>
            <span ref={roleRef} style={{ color: "var(--accent-2)" }} />
            <span style={{ color: "var(--accent)", animation: "pulse-glow 1s ease-in-out infinite" }}>|</span>
          </div>

          <p style={{
            fontSize: "1.05rem",
            color: "var(--text-3)",
            lineHeight: 1.7,
            maxWidth: 520,
            marginBottom: "2rem",
            fontFamily: "'Plus Jakarta Sans', sans-serif",
          }}>
            Backend-focused engineer building production-grade systems — from AI-powered SaaS platforms to real-time apps deployed across web and mobile. 2+ years, real products, live in stores.
          </p>

          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <a
              href="#projects"
              style={{
                background: "var(--accent)",
                color: "white",
                padding: "13px 28px",
                borderRadius: "8px",
                fontWeight: 700,
                textDecoration: "none",
                fontSize: "15px",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                transition: "all 0.2s",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              View Projects →
            </a>
            {/* <a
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
                transition: "all 0.2s",
              }}
            >
              Get in Touch
            </a> */}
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
          </div>

          <div style={{ display: "flex", gap: "2rem", marginTop: "3rem" }}>
            {[["2+", "Years Exp."], ["3", "Live Apps"], ["5+", "Products Built"]].map(([num, label]) => (
              <div key={label}>
                <div className="font-display" style={{ fontSize: "2rem", fontWeight: 800, color: "var(--accent)" }}>{num}</div>
                <div className="font-mono" style={{ fontSize: "11px", color: "var(--text-3)", letterSpacing: "0.08em" }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Profile photo */}
        <div style={{ textAlign: "center" }} className="hero-photo">
          <div style={{
            width: 200,
            height: 200,
            borderRadius: "50%",
            background: "linear-gradient(135deg, var(--accent) 0%, var(--cyan) 100%)",
            padding: "3px",
            boxShadow: "0 0 60px var(--accent-glow)",
            animation: "float 6s ease-in-out infinite",
          }}>
            <div style={{
              width: "100%",
              height: "100%",
              borderRadius: "50%",
              background: "var(--bg)",
              overflow: "hidden",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}>
              <img
                src="/profile.jpg"
                alt="Zohaib Ahmed"
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }}
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                  const parent = (e.target as HTMLImageElement).parentElement;
                  if (parent) parent.innerHTML = '<div style="font-size:4rem">👨‍💻</div>';
                }}
              />
            </div>
          </div>
          <div className="font-mono" style={{
            marginTop: "1rem", fontSize: "11px", color: "var(--text-3)", letterSpacing: "0.1em",
          }}>
            ISLAMABAD, PK
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hero-photo { display: none; }
        }
      `}</style>
    </section>
  );
}

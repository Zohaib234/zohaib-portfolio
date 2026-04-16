export default function Footer() {
  return (
    <footer style={{
      borderTop: "1px solid var(--border)",
      padding: "2rem",
      textAlign: "center",
    }}>
      <div className="font-mono" style={{ color: "var(--text-3)", fontSize: "12px", letterSpacing: "0.05em" }}>
        Designed & Built by{" "}
        <span style={{ color: "var(--accent)" }}>Zohaib Ahmed</span>
        {" "}·{" "}
        <a href="https://zohaibkhoso.dev" style={{ color: "var(--text-3)", textDecoration: "none" }}>
          zohaibkhoso.dev
        </a>
      </div>
    </footer>
  );
}

import { ImageResponse } from "next/og";

export const alt = "Zohaib Ahmed, Backend Developer: Node.js backends with Stripe payments and AI features";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#0b1d3a",
          color: "#e8eef8",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", fontSize: 30 }}>
          <span style={{ fontWeight: 600 }}>Zohaib Ahmed</span>
          <span style={{ color: "#9db0cc" }}>Backend Developer</span>
        </div>
        <div style={{ fontSize: 72, fontWeight: 600, letterSpacing: -2, lineHeight: 1.05, maxWidth: 1060 }}>
          I build Node.js backends with Stripe payments and AI features.
        </div>
        <div style={{ display: "flex", alignItems: "center", fontSize: 26, color: "#9db0cc" }}>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: "#4ade80", marginRight: 14 }} />
          Available for part-time remote work, 10–15 hours/week
        </div>
      </div>
    ),
    size,
  );
}

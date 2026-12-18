import Image from "next/image";
import profile from "@/public/profile.jpg";
import { liveProjectCount } from "./Projects";

const facts = [
  { value: "2+ years", label: "building backends" },
  { value: `${liveProjectCount} live`, label: "products in production" },
  { value: "10,000+", label: "users on MBO" },
  { value: "10–15 h", label: "a week, remote" },
];

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="blueprint on-navy relative overflow-hidden">
      <div className="container grid items-center gap-14 pb-16 pt-14 md:pt-20 lg:grid-cols-[1.1fr_1fr] lg:gap-10 lg:pb-24">
        <div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
            <Image
              src={profile}
              alt="Zohaib Ahmed"
              width={48}
              height={48}
              preload
              className="size-12 rounded-full object-cover object-top ring-2 ring-amber"
            />
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-sm">
              <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-live-on-navy" />
              <span>
                Available for part-time remote work,{" "}
                <span className="whitespace-nowrap">10–15 hours/week</span>
              </span>
            </p>
          </div>

          <h1
            id="hero-title"
            className="display mt-8 max-w-[18ch] text-[clamp(2.3rem,4.6vw,3.9rem)] leading-[1.02] text-balance"
          >
            I build Node.js backends with Stripe payments and AI features.
          </h1>

          <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-on-navy-muted">
            Backend developer with 2+ years of experience, working with Node.js, NestJS, FastAPI,
            MongoDB, PostgreSQL and AWS.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#contact" className="btn btn-amber">Discuss your project</a>
            <a href="#work" className="btn btn-ghost-navy">View my work</a>
          </div>
        </div>

        <ArchitectureDiagram />
      </div>

      <div className="border-t border-white/10 bg-navy/60">
        <dl className="container grid grid-cols-2 md:grid-cols-4">
          {facts.map((f, i) => (
            <div
              key={f.label}
              className={[
                "py-6 md:py-7",
                i % 2 ? "border-l border-white/10 pl-6" : "",
                i > 1 ? "border-t border-white/10 md:border-t-0" : "",
                i > 0 ? "md:border-l md:pl-8" : "",
              ].join(" ")}
            >
              <dt className="sr-only">{f.label}</dt>
              <dd>
                <span className="display block text-2xl md:text-3xl">{f.value}</span>
                <span className="mt-1 block text-sm text-on-navy-muted">{f.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* Clients call one API, which talks to payments, data and AI: the headline, drawn. */
const clients = [
  { x: 8, label: "Mobile app" },
  { x: 156, label: "Web app" },
  { x: 304, label: "Admin panel" },
];
const services = [
  { x: 8, label: "Stripe", sub: "payments" },
  { x: 156, label: "PostgreSQL", sub: "MongoDB" },
  { x: 304, label: "OpenAI", sub: "RAG" },
];
const routes = [
  ["POST", "/checkout"],
  ["POST", "/webhooks/stripe"],
  ["GET", "/orders?status=paid"],
  ["POST", "/documents/:id/ask"],
];
const wires = [
  "M72 62 C72 108 150 104 150 146",
  "M220 62 L220 146",
  "M368 62 C368 108 290 104 290 146",
  "M150 300 C150 340 72 336 72 372",
  "M220 300 L220 372",
  "M290 300 C290 340 368 336 368 372",
];

function ArchitectureDiagram() {
  return (
    <svg
      viewBox="0 0 440 432"
      role="img"
      aria-labelledby="diagram-title"
      className="mx-auto w-full max-w-[30rem] overflow-visible"
    >
      <title id="diagram-title">
        Diagram: a mobile app, web app and admin panel call one Node.js API, which connects to
        Stripe, PostgreSQL or MongoDB, and OpenAI.
      </title>

      {wires.map((d, i) => (
        <g key={d}>
          <path id={`wire-${i}`} d={d} fill="none" stroke="rgb(255 255 255 / 0.3)" strokeWidth="1.25" strokeDasharray="4 4" />
          <circle className="packet" r="3.5" fill="var(--color-amber)">
            <animateMotion dur="2.6s" begin={`-${(i % 3) * 0.7 + (i > 2 ? 1.3 : 0)}s`} repeatCount="indefinite">
              <mpath href={`#wire-${i}`} />
            </animateMotion>
          </circle>
        </g>
      ))}

      {clients.map((c) => (
        <g key={c.label}>
          <rect x={c.x} y="18" width="128" height="44" rx="10" fill="var(--color-navy-2)" stroke="rgb(255 255 255 / 0.28)" />
          <text x={c.x + 64} y="45" textAnchor="middle" fontSize="14" fill="var(--color-on-navy)">{c.label}</text>
        </g>
      ))}

      <rect x="52" y="146" width="336" height="154" rx="14" fill="var(--color-navy-2)" stroke="var(--color-amber)" strokeWidth="1.5" />
      <text x="72" y="178" fontSize="16" fontWeight="800" fill="var(--color-on-navy)" style={{ fontStretch: "118%" }}>
        Your API
      </text>
      <text x="368" y="178" textAnchor="end" fontSize="12" fill="var(--color-on-navy-muted)" className="font-mono">
        Node.js / NestJS
      </text>
      <line x1="72" x2="368" y1="192" y2="192" stroke="rgb(255 255 255 / 0.12)" />
      {routes.map(([method, path], i) => (
        <text key={path} x="72" y={216 + i * 22} fontSize="12.5" className="font-mono">
          <tspan fill="var(--color-amber)">{method}</tspan>
          <tspan x="118" fill="var(--color-on-navy)">{path}</tspan>
        </text>
      ))}

      {services.map((s) => (
        <g key={s.label}>
          <rect x={s.x} y="372" width="128" height="56" rx="10" fill="var(--color-navy-2)" stroke="rgb(255 255 255 / 0.28)" />
          <text x={s.x + 64} y="396" textAnchor="middle" fontSize="14" fontWeight="600" fill="var(--color-on-navy)">{s.label}</text>
          <text x={s.x + 64} y="415" textAnchor="middle" fontSize="12" fill="var(--color-on-navy-muted)" className="font-mono">{s.sub}</text>
        </g>
      ))}
    </svg>
  );
}

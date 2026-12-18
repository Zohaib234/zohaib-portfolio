import Image from "next/image";
import profile from "@/public/profile.jpg";
import { liveProjectCount } from "./Projects";

const facts = [
  { term: "Experience", detail: "2+ years in backend roles" },
  { term: "In production", detail: `${liveProjectCount} live products` },
  { term: "Largest app", detail: "MBO, 10,000+ users" },
  { term: "Based in", detail: "Islamabad, working remotely" },
];

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="pb-16 pt-14 md:pb-24 md:pt-24">
      <div className="flex items-center gap-4">
        <Image
          src={profile}
          alt="Zohaib Ahmed"
          width={56}
          height={56}
          preload
          className="size-14 rounded-full object-cover object-top"
        />
        <div>
          <p className="font-semibold">Zohaib Ahmed</p>
          <p className="text-muted">Backend Developer</p>
        </div>
      </div>

      <p className="mt-10 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm">
        <span aria-hidden="true" className="size-2 rounded-full bg-live" />
        <span>Available for part-time remote work, <span className="whitespace-nowrap">10–15 hours/week</span></span>
      </p>

      <h1
        id="hero-title"
        className="mt-6 max-w-[20ch] text-[clamp(2.375rem,6.4vw,4.75rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-balance"
      >
        I build Node.js backends with Stripe payments and AI features.
      </h1>

      <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-muted">
        Backend developer with 2+ years of experience, working with Node.js, NestJS, FastAPI,
        MongoDB, PostgreSQL and AWS.
      </p>

      <div className="mt-9 flex flex-wrap gap-3">
        <a href="#contact" className="btn btn-primary">Discuss your project</a>
        <a href="#work" className="btn btn-secondary">View my work</a>
      </div>

      <dl className="mt-16 grid grid-cols-2 gap-x-8 gap-y-6 md:grid-cols-4">
        {facts.map((f) => (
          <div key={f.term}>
            <dt className="text-sm text-muted">{f.term}</dt>
            <dd className="mt-1 font-medium">{f.detail}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

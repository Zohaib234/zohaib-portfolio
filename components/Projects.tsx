import { ArrowUpRight } from "lucide-react";
import SectionHeader from "./SectionHeader";

type Link = { label: string; href: string };
type Project = {
  name: string;
  subtitle: string;
  context?: string;
  status: "Live" | "In development" | "Contract";
  problem: string;
  built: string[];
  stack: string[];
  links: Link[];
  // Paste a full video URL (YouTube, Google Drive, Loom) to show a "Demo video" link.
  demo: string;
};

// MBO is shown as the featured project, with its modules as tiles.
const mbo = {
  name: "MBO",
  subtitle: "Muslim Business Organisation",
  context: "Work at ISS",
  problem:
    "A community app on iOS and Android. Its Flutter app and React admin panel share one Node.js backend that needed payments, a Quran module and messaging between users.",
  modules: [
    { title: "Stripe payments", text: "Worked on the payment system that handles payments in the app." },
    { title: "Quran module", text: "Backend features with multi-language and Tafseer support." },
    { title: "Direct messaging", text: "Chat between users of the app." },
    { title: "Incident reporting", text: "OTP-verified evidence access, ZIP export and PDF case summaries." },
  ],
  stack: ["Node.js", "Express", "MongoDB", "Stripe"],
  links: [
    { label: "App Store", href: "https://apps.apple.com/pk/app/mbo/id6751973179" },
    { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.mboapp.mbo.android&hl=en" },
    { label: "Website", href: "https://muslimbusinessorganisation.co.uk" },
  ],
  demo: "",
};

export const projects: Project[] = [
  {
    name: "Inforato",
    subtitle: "AI e-commerce platform",
    status: "Live",
    problem:
      "An online store for web and Android that needed AI virtual try-on and product recommendations alongside its catalog, accounts and orders.",
    built: [
      "The NestJS backend from scratch: catalog, authentication and order flow",
      "AWS infrastructure, with product images stored and served through S3",
      "Backend support for AI virtual try-on and product recommendations",
    ],
    stack: ["NestJS", "MongoDB", "FastAPI", "KlingAI", "AWS", "React", "Flutter"],
    links: [
      { label: "Website", href: "https://inforato.com/" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.imatpro.app" },
    ],
    demo: "",
  },
  {
    name: "Ascenders Online",
    subtitle: "Entrance exam preparation",
    status: "Live",
    problem:
      "Students preparing for university entrance tests needed practice quizzes and timed mock tests, with many of them taking tests at the same time.",
    built: [
      "Quizzes, timed mock tests and a performance dashboard",
      "A React admin panel for managing content",
      "PostgreSQL on AWS RDS, set up and indexed for many simultaneous test takers",
    ],
    stack: ["Express.js", "FastAPI", "PostgreSQL", "AWS", "React", "Flutter"],
    links: [
      { label: "Website", href: "https://ascendersonline.com/" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.ascenders.online" },
    ],
    demo: "",
  },
  {
    name: "Home services",
    subtitle: "On-demand bookings and dispatch",
    context: "Work at ITShifts",
    status: "Live",
    problem:
      "Customers book home services and a nearby worker has to be assigned, tracked and paid in real time.",
    built: [
      "Real-time job dispatch that assigns nearby workers by location",
      "Stripe subscriptions, payment intents, webhooks, refunds and failed-charge handling",
      "Live tracking and routing with Google Maps Directions, Geocoding and Distance Matrix",
      "Push notifications on Android and iOS with Firebase Cloud Messaging",
    ],
    stack: ["Node.js", "Stripe", "Google Maps APIs", "Firebase", "Swagger"],
    links: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.incode.homeservices_app" },
    ],
    demo: "",
  },
  {
    name: "TableToChat",
    subtitle: "Ask questions of spreadsheet data",
    status: "In development",
    problem:
      "Getting answers out of Excel and CSV files usually means writing formulas or queries. Users should be able to ask in plain English.",
    built: [
      "The full pipeline: file upload, schema detection and indexing",
      "LLM translation of plain-English questions into Elasticsearch queries",
      "A multi-tenant data model with per-user file isolation and usage limits",
    ],
    stack: ["Express.js", "Elasticsearch", "MongoDB", "LLMs", "Google Cloud Storage", "React"],
    links: [],
    demo: "",
  },
  {
    name: "DocuQuik",
    subtitle: "Chat with technical documents",
    status: "Contract",
    problem:
      "Users upload long technical documents and want answers to their questions in plain English, without reading everything.",
    built: [
      "The FastAPI backend for the platform",
      "A RAG pipeline: ingestion, chunking, embeddings, vector storage and answers through the OpenAI API",
      "OpenMeter usage tracking, Paddle subscription billing and async task queues",
    ],
    stack: ["FastAPI", "OpenAI API", "Vector database", "OpenMeter", "Paddle"],
    links: [],
    demo: "",
  },
];

// MBO is live too, hence the + 1.
export const liveProjectCount = projects.filter((p) => p.status === "Live").length + 1;

const withDemo = (links: Link[], demo: string) => (demo ? [...links, { label: "Demo video", href: demo }] : links);

// Grid spans: three cards across, then two wider ones on large screens.
const spans = ["lg:col-span-2", "lg:col-span-2", "lg:col-span-2", "lg:col-span-3", "md:col-span-2 lg:col-span-3"];

export default function Projects() {
  return (
    <section id="work" aria-labelledby="work-title" className="section border-t border-line bg-surface">
      <div className="container">
        <SectionHeader
          id="work-title"
          title="Selected work"
          intro="What each product needed, and the part of the backend I built for it."
        />

        <Featured />

        <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {projects.map((p, i) => (
            <article key={p.name} className={`flex flex-col rounded-2xl border border-line bg-paper p-6 transition-colors hover:border-muted/50 md:p-7 ${spans[i]}`}>
              <header className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="display text-2xl">{p.name}</h3>
                  <p className="mt-1 text-muted">{p.subtitle}</p>
                </div>
                <Status status={p.status} />
              </header>
              {p.context && <p className="mt-3 w-fit rounded-full bg-navy px-2.5 py-0.5 text-sm font-semibold text-amber">{p.context}</p>}

              <h4 className="mt-6 text-sm font-semibold">Problem</h4>
              <p className="mt-1.5 leading-relaxed text-muted">{p.problem}</p>

              <h4 className="mt-5 text-sm font-semibold">What I built</h4>
              <ul className="square-list mt-2 space-y-1.5 leading-relaxed">
                {p.built.map((b) => <li key={b}>{b}</li>)}
              </ul>

              <ul aria-label="Stack" className="mt-6 flex flex-wrap gap-1.5">
                {p.stack.map((t) => <li key={t} className="chip bg-surface">{t}</li>)}
              </ul>

              <div className="mt-auto">
                {withDemo(p.links, p.demo).length > 0 && (
                  <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-5">
                    {withDemo(p.links, p.demo).map((l) => <ExternalLink key={l.href} link={l} project={p.name} />)}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Featured() {
  return (
    <article className="blueprint on-navy overflow-hidden rounded-3xl">
      <div className="grid gap-10 p-6 sm:p-8 md:p-12 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
        <div className="flex flex-col">
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-2.5 py-0.5 text-live-on-navy">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-live-on-navy" />
              Live
            </span>
            <span className="rounded-full bg-amber px-2.5 py-0.5 font-semibold text-navy">{mbo.context}</span>
          </div>
          <h3 className="display mt-6 text-[clamp(3rem,7vw,5rem)] leading-none">{mbo.name}</h3>
          <p className="mt-2 text-lg text-on-navy-muted">{mbo.subtitle}</p>

          <p className="mt-8 flex items-baseline gap-3">
            <span className="display text-4xl text-amber md:text-5xl">10,000+</span>
            <span className="text-on-navy-muted">users on iOS and Android</span>
          </p>

          <ul aria-label="Stack" className="mt-6 flex flex-wrap gap-1.5">
            {mbo.stack.map((t) => (
              <li key={t} className="rounded-md border border-white/15 px-2 font-mono text-xs leading-6 text-on-navy">{t}</li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 lg:mt-auto lg:pt-8">
            {withDemo(mbo.links, mbo.demo).map((l) => <ExternalLink key={l.href} link={l} project={mbo.name} />)}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold">Problem</h4>
          <p className="mt-1.5 max-w-[60ch] leading-relaxed text-on-navy-muted">{mbo.problem}</p>

          <h4 className="mt-8 text-sm font-semibold">What I built</h4>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {mbo.modules.map((m) => (
              <li key={m.title} className="rounded-xl border border-white/12 bg-navy-2 p-5">
                <p className="font-semibold">{m.title}</p>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-on-navy-muted">{m.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

function Status({ status }: { status: Project["status"] }) {
  const live = status === "Live";
  return (
    <span className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-sm ${live ? "border-live/30 text-live" : "border-line text-muted"}`}>
      {live && <span aria-hidden="true" className="size-1.5 rounded-full bg-live" />}
      {status}
    </span>
  );
}

function ExternalLink({ link, project }: { link: Link; project: string }) {
  return (
    <a href={link.href} target="_blank" rel="noopener noreferrer" className="link">
      {link.label}
      <ArrowUpRight size={16} aria-hidden="true" />
      <span className="sr-only"> for {project} (opens in a new tab)</span>
    </a>
  );
}

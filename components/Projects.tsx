import { ArrowUpRight } from "lucide-react";

type Project = {
  name: string;
  subtitle: string;
  context?: string;
  status: "Live" | "In development" | "Contract";
  problem: string;
  built: string[];
  stack: string[];
  links: { label: string; href: string }[];
  // Paste a full video URL (YouTube, Google Drive, Loom) to show a "Demo video" link.
  demo: string;
};

export const projects: Project[] = [
  {
    name: "MBO",
    subtitle: "Muslim Business Organisation",
    context: "Work at ISS",
    status: "Live",
    problem:
      "A community app with 10,000+ users on iOS and Android. Its Flutter app and React admin panel share one Node.js backend that needed payments, a Quran module and messaging between users.",
    built: [
      "Worked on the Stripe payment system that handles payments in the app",
      "Backend for the Quran module, including multi-language and Tafseer support",
      "Direct messaging (chat) between users",
      "Incident reporting with OTP-verified evidence access, ZIP export and PDF case summaries",
    ],
    stack: ["Node.js", "Express", "MongoDB", "Stripe"],
    links: [
      { label: "Website", href: "https://muslimbusinessorganisation.co.uk" },
      { label: "App Store", href: "https://apps.apple.com/pk/app/mbo/id6751973179" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.mboapp.mbo.android&hl=en" },
    ],
    demo: "",
  },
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
    name: "Home services platform",
    subtitle: "On-demand bookings and dispatch",
    context: "Work at ITShifts",
    status: "Live",
    problem:
      "Customers book home services and a nearby worker has to be assigned, tracked and paid in real time.",
    built: [
      "Real-time job dispatch that assigns nearby workers by location",
      "Stripe subscriptions, payment intents, webhooks, refunds and failed-charge handling",
      "Live worker tracking and routing with Google Maps Directions, Geocoding and Distance Matrix",
      "Push notifications on Android and iOS with Firebase Cloud Messaging",
      "REST APIs documented in Swagger and secured with JWT, rate limiting and input sanitization",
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
      "OpenMeter usage tracking, Paddle subscription billing and async task queues for heavy processing",
    ],
    stack: ["FastAPI", "OpenAI API", "Vector database", "OpenMeter", "Paddle"],
    links: [],
    demo: "",
  },
];

export const liveProjectCount = projects.filter((p) => p.status === "Live").length;

export default function Projects() {
  return (
    <section id="work" aria-labelledby="work-title" className="section">
      <div className="row">
        <h2 id="work-title" className="text-2xl font-semibold tracking-tight">Selected work</h2>
        <p className="max-w-[60ch] text-muted">
          What each product needed, and the part of the backend I built for it.
        </p>
      </div>

      <div className="mt-12 md:mt-16">
        {projects.map((p) => {
          const links = p.demo ? [...p.links, { label: "Demo video", href: p.demo }] : p.links;
          return (
            <article key={p.name} className="row border-t border-line py-10 first:border-t-0 first:pt-0 md:py-12">
              <header>
                <h3 className="text-xl font-semibold tracking-tight">{p.name}</h3>
                <p className="mt-1 text-muted">{p.subtitle}</p>
                <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
                  <span className={`inline-flex items-center gap-1.5 ${p.status === "Live" ? "text-live" : "text-muted"}`}>
                    {p.status === "Live" && <span aria-hidden="true" className="size-1.5 rounded-full bg-live" />}
                    {p.status}
                  </span>
                  {p.context && (
                    <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-accent">{p.context}</span>
                  )}
                </div>
              </header>

              <div>
                <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-[7.5rem_minmax(0,1fr)]">
                  <dt className="text-sm font-medium text-muted sm:pt-0.5">Problem</dt>
                  <dd className="max-w-[62ch] leading-relaxed">{p.problem}</dd>

                  <dt className="text-sm font-medium text-muted sm:pt-0.5">What I built</dt>
                  <dd>
                    <ul className="max-w-[62ch] list-disc space-y-1.5 pl-5 leading-relaxed marker:text-line">
                      {p.built.map((b) => <li key={b}>{b}</li>)}
                    </ul>
                  </dd>

                  <dt className="text-sm font-medium text-muted sm:pt-0.5">Stack</dt>
                  <dd className="font-mono text-[0.875rem] leading-relaxed text-muted">{p.stack.join(", ")}</dd>

                  {links.length > 0 && (
                    <>
                      <dt className="text-sm font-medium text-muted sm:pt-0.5">Links</dt>
                      <dd className="flex flex-wrap gap-x-5 gap-y-2">
                        {links.map((l) => (
                          <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="link">
                            {l.label}
                            <ArrowUpRight size={16} aria-hidden="true" />
                            <span className="sr-only"> for {p.name} (opens in a new tab)</span>
                          </a>
                        ))}
                      </dd>
                    </>
                  )}
                </dl>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

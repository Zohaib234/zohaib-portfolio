import SectionHeader from "./SectionHeader";

const jobs = [
  {
    role: "Backend Developer",
    company: "Innovative Software Solution (ISS)",
    place: "Remote",
    period: "May 2026 – Present",
    current: true,
    points: [
      "Work on the Node.js, Express and MongoDB backend of MBO, a community app with 10,000+ users, serving a Flutter app and a React admin panel",
      "Stripe payments, the Quran module (multi-language and Tafseer support) and direct messaging between users",
      "Incident reporting with OTP-verified evidence access, ZIP export and PDF case summaries",
    ],
  },
  {
    role: "Node.js Developer",
    company: "ITShifts Technologies",
    place: "Islamabad, Pakistan",
    period: "Feb 2026 – May 2026",
    points: [
      "Built the backend for a live on-demand home services platform with real-time job dispatch by location",
      "Stripe subscriptions, payment intents, webhooks, refunds and failed-charge handling",
      "Google Maps APIs for live worker tracking and routing, and Firebase push notifications on Android and iOS",
    ],
  },
  {
    role: "Backend Developer",
    company: "AZ Solutions",
    place: "Hyderabad, Pakistan",
    period: "Aug 2024 – Nov 2025",
    points: [
      "Delivered backend systems for 3+ production projects with PostgreSQL and MongoDB",
      "Improved slow endpoints through query refactoring, indexing and caching",
      "Agreed API contracts with web and mobile teams and wrote API and schema documentation",
    ],
  },
  {
    role: "Backend Engineer (Contract)",
    company: "DocuQuik",
    place: "Remote",
    period: "May 2024 – Dec 2024",
    points: [
      "Built the FastAPI backend and RAG pipeline for an AI document Q&A platform",
      "Integrated OpenMeter usage tracking and Paddle subscription billing",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="section border-t border-line">
      <div className="container">
        <SectionHeader
          id="experience-title"
          title="Experience"
          intro="Backend roles since 2024, on-site in Pakistan and with remote teams."
        />

        <ol className="relative">
          {jobs.map((job) => (
            <li key={job.company} className="relative grid gap-3 pb-12 pl-10 last:pb-0 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-10 md:pl-0">
              {/* Timeline rail and node */}
              <span aria-hidden="true" className="absolute bottom-0 left-[7px] top-2 w-px bg-line md:left-[15rem]" />
              <span
                aria-hidden="true"
                className={`absolute left-0 top-1.5 size-[15px] rounded-full border-2 md:left-[calc(15rem-7px)] ${job.current ? "border-amber bg-amber ring-4 ring-amber/25" : "border-navy bg-paper"}`}
              />

              <div className="font-mono text-sm text-muted md:pt-0.5">
                <p>{job.period}</p>
                {job.current && <p className="mt-1.5 font-sans font-semibold text-live">Current role</p>}
              </div>
              <div className="md:pl-14">
                <h3 className="display text-xl md:text-2xl">{job.role}</h3>
                <p className="mt-1 font-semibold">
                  {job.company}<span className="font-normal text-muted">, {job.place}</span>
                </p>
                <ul className="square-list mt-4 max-w-[68ch] space-y-1.5 leading-relaxed">
                  {job.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

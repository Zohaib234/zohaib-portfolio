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
    <section id="experience" aria-labelledby="experience-title" className="section">
      <h2 id="experience-title" className="text-2xl font-semibold tracking-tight">Experience</h2>

      <ol className="mt-10 md:mt-12">
        {jobs.map((job) => (
          <li key={job.company} className="row border-t border-line py-8 first:border-t-0 first:pt-0">
            <div className="text-sm text-muted tabular-nums">
              <p>{job.period}</p>
              {job.current && <p className="mt-1 font-medium text-live">Current role</p>}
            </div>
            <div>
              <h3 className="text-lg font-semibold tracking-tight">{job.role}</h3>
              <p className="mt-0.5 text-muted">
                {job.company}, {job.place}
              </p>
              <ul className="mt-4 max-w-[64ch] list-disc space-y-1.5 pl-5 leading-relaxed marker:text-line">
                {job.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

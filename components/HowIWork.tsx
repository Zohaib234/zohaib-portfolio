const steps = [
  {
    title: "Discovery call",
    text: "A focused 30–45 minute call on Google Meet or Zoom to understand your goals, technical requirements, timeline and budget.",
  },
  {
    title: "Proposal and agreement",
    text: "A written proposal with scope, deliverables, timeline and milestone-based payments. We sign an agreement before any work begins.",
  },
  {
    title: "Milestone development",
    text: "Work is split into clear milestones. Each one ends with a demo, your feedback and a delivery checkpoint, so you always know where things stand.",
  },
  {
    title: "Testing and handoff",
    text: "Testing, deployment, documentation and a walkthrough session. Source code, credentials and assets are handed over cleanly.",
  },
];

export default function HowIWork() {
  return (
    <section id="process" aria-labelledby="process-title" className="section">
      <div className="row">
        <h2 id="process-title" className="text-2xl font-semibold tracking-tight">How I work</h2>
        <ol className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
          {steps.map((s, i) => (
            <li key={s.title} className="flex gap-4">
              <span aria-hidden="true" className="font-mono text-sm leading-7 text-accent tabular-nums">
                {i + 1}
              </span>
              <div>
                <h3 className="font-semibold leading-7">{s.title}</h3>
                <p className="mt-1.5 max-w-[46ch] leading-relaxed text-muted">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

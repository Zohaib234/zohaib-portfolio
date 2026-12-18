import SectionHeader from "./SectionHeader";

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
    <section id="process" aria-labelledby="process-title" className="section border-t border-line">
      <div className="container">
        <SectionHeader
          id="process-title"
          title="How I work"
          intro="A structured process that keeps a part-time engagement clear and predictable for both sides."
        />
        <ol className="grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {steps.map((s, i) => (
            <li key={s.title} className="relative">
              {/* Connector to the next step */}
              {i < steps.length - 1 && (
                <span aria-hidden="true" className="absolute left-14 right-0 top-5 hidden border-t border-dashed border-muted/40 lg:block" />
              )}
              <span aria-hidden="true" className="display relative grid size-10 place-items-center rounded-full bg-navy text-amber">
                {i + 1}
              </span>
              <h3 className="display mt-5 text-xl">{s.title}</h3>
              <p className="mt-2 max-w-[42ch] leading-relaxed text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

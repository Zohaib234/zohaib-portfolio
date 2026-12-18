import SectionHeader from "./SectionHeader";

const services = [
  {
    title: "Backend APIs",
    endpoint: ["GET", "/v1/orders?status=paid"],
    summary: "REST APIs in Node.js and NestJS, with the database design behind them and documentation your team can build against.",
    items: ["Node.js, NestJS, Express", "PostgreSQL and MongoDB", "Swagger/OpenAPI documentation", "Auth with JWT and role-based access"],
  },
  {
    title: "Payments",
    endpoint: ["POST", "/webhooks/stripe"],
    summary: "Stripe billing set up end to end: subscriptions, webhooks and refunds, including failed charges.",
    items: ["Subscriptions and payment intents", "Webhook handling", "Refunds and failed-charge handling"],
  },
  {
    title: "AI features",
    endpoint: ["POST", "/documents/:id/ask"],
    summary: "Let your users ask questions of their own documents and data, built into the product you already have.",
    items: ["Chat with documents (RAG)", "OpenAI API integration", "Vector databases"],
  },
];

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="section">
      <div className="container">
        <SectionHeader
          id="services-title"
          title="What I can build for you"
          intro="Part-time and remote, 10–15 hours a week. I can join your existing team and codebase."
        />
        <ul className="grid gap-5 lg:grid-cols-3">
          {services.map((s) => (
            <li key={s.title} className="flex flex-col overflow-hidden rounded-2xl border border-line bg-surface">
              <p aria-hidden="true" className="blueprint flex items-center gap-3 px-6 py-4 font-mono text-[0.8125rem]">
                <span className="rounded bg-amber px-1.5 py-0.5 font-semibold text-navy">{s.endpoint[0]}</span>
                <span className="truncate">{s.endpoint[1]}</span>
              </p>
              <div className="flex flex-1 flex-col p-6 md:p-7">
                <h3 className="display text-2xl">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{s.summary}</p>
                <ul className="square-list mt-6 space-y-2 border-t border-line pt-6 text-[0.9375rem]">
                  {s.items.map((i) => <li key={i}>{i}</li>)}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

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
      <div className="row">
        <div>
          <h2 id="services-title" className="text-2xl font-semibold tracking-tight">Services</h2>
          <p className="mt-3 text-muted">Part-time, remote, 10–15 hours a week.</p>
        </div>
        <ul className="grid gap-10 lg:grid-cols-3 lg:gap-8">
          {services.map((s) => (
            <li key={s.title}>
              <p aria-hidden="true" className="font-mono text-[0.8125rem] text-muted">
                <span className="font-medium text-accent">{s.endpoint[0]}</span> {s.endpoint[1]}
              </p>
              <h3 className="mt-3 text-lg font-semibold tracking-tight">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{s.summary}</p>
              <ul className="mt-4 space-y-1.5 border-l border-line pl-4 text-[0.9375rem]">
                {s.items.map((i) => <li key={i}>{i}</li>)}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const groups = [
  { title: "Backend", skills: "Node.js, Express.js, NestJS, FastAPI, REST APIs, microservices, Swagger/OpenAPI" },
  { title: "Databases", skills: "MongoDB, PostgreSQL, Elasticsearch, DynamoDB, Cassandra" },
  { title: "Payments", skills: "Stripe (subscriptions, payment intents, webhooks, refunds), Paddle, OpenMeter" },
  { title: "AI", skills: "OpenAI API, RAG pipelines, vector databases, LLM integration, OpenCV" },
  { title: "Cloud and DevOps", skills: "AWS (EC2, S3, Lambda, RDS), Docker, CI/CD, Firebase, Git" },
  { title: "Security", skills: "JWT, OAuth2, Passport.js, RBAC, Bcrypt, Helmet" },
  { title: "Languages", skills: "TypeScript, JavaScript, Python, Dart, Java" },
  { title: "Frontend and mobile", skills: "React.js, Flutter" },
];

export default function Skills() {
  return (
    <section id="stack" aria-labelledby="stack-title" className="section">
      <div className="row">
        <h2 id="stack-title" className="text-2xl font-semibold tracking-tight">Stack</h2>
        <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-[11rem_minmax(0,1fr)]">
          {groups.map((g) => (
            <div key={g.title} className="contents">
              <dt className="text-sm font-medium text-muted sm:pt-0.5">{g.title}</dt>
              <dd className="mb-2 leading-relaxed sm:mb-0">{g.skills}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

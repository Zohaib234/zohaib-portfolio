import SectionHeader from "./SectionHeader";

const groups = [
  { title: "Backend", skills: ["Node.js", "Express.js", "NestJS", "FastAPI", "REST APIs", "Microservices", "Swagger/OpenAPI"] },
  { title: "Databases", skills: ["MongoDB", "PostgreSQL", "Elasticsearch", "DynamoDB", "Cassandra"] },
  { title: "Payments", skills: ["Stripe", "Paddle", "OpenMeter"] },
  { title: "AI", skills: ["OpenAI API", "RAG pipelines", "Vector databases", "LLM integration", "OpenCV"] },
  { title: "Cloud and DevOps", skills: ["AWS (EC2, S3, Lambda, RDS)", "Docker", "CI/CD", "Firebase", "Git"] },
  { title: "Security", skills: ["JWT", "OAuth2", "Passport.js", "RBAC", "Bcrypt", "Helmet"] },
  { title: "Languages", skills: ["TypeScript", "JavaScript", "Python", "Dart", "Java"] },
  { title: "Frontend and mobile", skills: ["React.js", "Flutter"] },
];

export default function Skills() {
  return (
    <section id="stack" aria-labelledby="stack-title" className="section border-t border-line bg-surface">
      <div className="container">
        <SectionHeader
          id="stack-title"
          title="Stack"
          intro="The tools I use day to day, grouped by the part of the system they belong to."
        />
        <dl className="grid overflow-hidden rounded-2xl border border-line sm:grid-cols-2 lg:grid-cols-4">
          {groups.map((g) => (
            <div key={g.title} className="-mb-px -mr-px border-b border-r border-line p-6">
              <dt className="text-sm font-semibold">{g.title}</dt>
              <dd className="mt-3">
                <ul className="flex flex-wrap gap-1.5">
                  {g.skills.map((s) => <li key={s} className="chip">{s}</li>)}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

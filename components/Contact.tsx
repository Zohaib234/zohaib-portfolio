import { ArrowUpRight, Mail } from "lucide-react";
import { CV_PATH, EMAIL, GITHUB, LINKEDIN } from "@/app/site";

const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent("Project enquiry")}`;

const channels = [
  { label: "Email", value: EMAIL, href: mailto, external: false },
  { label: "LinkedIn", value: "zohaib-ahmed-491409232", href: LINKEDIN, external: true },
  { label: "GitHub", value: "Zohaib234", href: GITHUB, external: true },
];

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section border-t border-line">
      <div className="container">
        <div className="blueprint on-navy grid gap-12 rounded-3xl p-7 sm:p-10 md:p-14 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div>
            <h2 id="contact-title" className="display max-w-[14ch] text-[clamp(2.25rem,5vw,4rem)] leading-[0.98] text-balance">
              Tell me what you’re building.
            </h2>
            <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-on-navy-muted">
              I take on part-time remote contracts of 10–15 hours a week with startups and small
              businesses. Send a short note about your product and where the backend needs help.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={mailto} className="btn btn-amber">
                <Mail size={18} aria-hidden="true" />
                Email me about your project
              </a>
              <a href={CV_PATH} target="_blank" rel="noopener" className="btn btn-ghost-navy">
                View CV (PDF)<span className="sr-only">, opens in a new tab</span>
              </a>
            </div>
          </div>

          <dl className="divide-y divide-white/10 border-y border-white/10">
            {channels.map((c) => (
              <div key={c.label} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4">
                <dt className="text-sm text-on-navy-muted">{c.label}</dt>
                <dd>
                  <a
                    href={c.href}
                    {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="link break-all"
                  >
                    {c.value}
                    {c.external && <ArrowUpRight size={16} aria-hidden="true" className="shrink-0" />}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

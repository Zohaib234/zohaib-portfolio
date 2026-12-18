import { ArrowUpRight, Mail } from "lucide-react";
import { CV_PATH, EMAIL, GITHUB, LINKEDIN } from "@/app/site";

const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent("Project enquiry")}`;

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section">
      <div className="row">
        <h2 id="contact-title" className="text-2xl font-semibold tracking-tight">Contact</h2>
        <div>
          <p className="max-w-[24ch] text-[clamp(1.75rem,3.6vw,2.5rem)] font-semibold leading-tight tracking-[-0.025em] text-balance">
            Tell me what you’re building.
          </p>
          <p className="mt-4 max-w-[56ch] text-lg leading-relaxed text-muted">
            I take on part-time remote contracts of 10–15 hours a week with startups and small
            businesses. Send a short note about your product and where the backend needs help.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={mailto} className="btn btn-primary">
              <Mail size={18} aria-hidden="true" />
              Email me about your project
            </a>
            <a href={CV_PATH} target="_blank" rel="noopener" className="btn btn-secondary">
              View CV (PDF)<span className="sr-only">, opens in a new tab</span>
            </a>
          </div>

          <dl className="mt-12 grid gap-x-8 gap-y-3 border-t border-line pt-8 sm:grid-cols-[7.5rem_minmax(0,1fr)]">
            <dt className="text-sm text-muted sm:pt-0.5">Email</dt>
            <dd><a href={mailto} className="link">{EMAIL}</a></dd>
            <dt className="text-sm text-muted sm:pt-0.5">LinkedIn</dt>
            <dd>
              <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="link">
                zohaib-ahmed-491409232 <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </dd>
            <dt className="text-sm text-muted sm:pt-0.5">GitHub</dt>
            <dd>
              <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="link">
                Zohaib234 <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </dd>
          </dl>
        </div>
      </div>
    </section>
  );
}

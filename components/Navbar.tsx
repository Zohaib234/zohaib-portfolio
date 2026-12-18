import { CV_PATH } from "@/app/site";

const links = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Process", href: "#process" },
];

export default function Navbar() {
  return (
    <header className="on-navy sticky top-0 z-40 border-b border-white/10 bg-navy/95 text-on-navy backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between gap-4">
        <a href="#main" className="flex items-center gap-2.5 font-semibold">
          <span aria-hidden="true" className="display grid size-8 place-items-center rounded-md bg-amber text-[0.8rem] text-navy">
            ZA
          </span>
          Zohaib Ahmed
        </a>
        <nav aria-label="Main" className="flex items-center gap-6 text-[0.9375rem]">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hidden text-on-navy-muted hover:text-on-navy lg:inline">
              {l.label}
            </a>
          ))}
          <a href={CV_PATH} target="_blank" rel="noopener" className="text-on-navy-muted hover:text-on-navy">
            CV<span className="sr-only"> (PDF, opens in a new tab)</span>
          </a>
          <a href="#contact" className="btn btn-amber !px-4 !py-2 text-sm">
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}

import { CV_PATH } from "@/app/site";

const links = [
  { label: "Services", href: "#services", wide: true },
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience", wide: true },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[70rem] items-center justify-between gap-4 px-6 md:px-10">
        <a href="#main" className="font-semibold tracking-tight">
          Zohaib Ahmed
        </a>
        <nav aria-label="Main" className="flex items-center gap-5 text-[0.9375rem] sm:gap-7">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`text-muted hover:text-ink ${l.wide ? "hidden sm:inline" : ""}`}
            >
              {l.label}
            </a>
          ))}
          <a href={CV_PATH} target="_blank" rel="noopener" className="font-medium text-accent">
            CV<span className="sr-only"> (PDF, opens in a new tab)</span>
          </a>
        </nav>
      </div>
    </header>
  );
}

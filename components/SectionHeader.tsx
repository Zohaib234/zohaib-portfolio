export default function SectionHeader({ id, title, intro }: { id: string; title: string; intro: string }) {
  return (
    <div className="mb-12 grid gap-4 md:mb-16 md:grid-cols-[1fr_minmax(0,26rem)] md:items-end md:gap-10">
      <h2 id={id} className="display text-[clamp(2rem,4.4vw,3.25rem)] leading-none">{title}</h2>
      <p className="text-lg leading-relaxed text-muted">{intro}</p>
    </div>
  );
}

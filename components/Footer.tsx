export default function Footer() {
  return (
    <footer className="container flex flex-wrap justify-between gap-2 pb-10 text-sm text-muted">
      <span>© {new Date().getFullYear()} Zohaib Ahmed, Backend Developer</span>
      <span>Islamabad, Pakistan. Working remotely.</span>
    </footer>
  );
}

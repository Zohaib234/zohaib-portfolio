import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import HowIWork from "@/components/HowIWork";
import DownloadCV from "@/components/DownloadCV";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <div style={{ background: "var(--bg-2)" }}>
          <Skills />
        </div>
        <Experience />
        <div style={{ background: "var(--bg-2)" }}>
          <Projects />
        </div>
        <HowIWork />
        <div style={{ background: "var(--bg-2)" }}>
          <DownloadCV />
        </div>
        <Contact />
      </main>
      <Footer />
    </>
  );
}

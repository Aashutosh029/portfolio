import Contact from "@/components/Contact";
import Education from "@/components/Education";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#121212]">
      <Navbar />
      <main id="main-content">
        <Hero />
        <div id="story" className="scroll-mt-16">
          <Projects />
        </div>
        <Skills />
        <Education />
      </main>
      <Contact />
    </div>
  );
}

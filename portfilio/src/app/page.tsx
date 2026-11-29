import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ServicesLedger } from "@/components/ServicesLedger";
import { Projects } from "@/components/Projects";
import { DevelopmentProcess } from "@/components/DevelopmentProcess";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        <ServicesLedger />
        <Projects />
        <DevelopmentProcess />
        <About />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

import Navbar from "@/components/Navbar";
import Particle from "@/components/Particle";
import Home from "@/components/Home";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Resume from "@/components/Resume";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import CardGlow from "@/components/CardGlow";
import PortfolioBot from "@/components/PortfolioBot";

export default function Page() {
  return (
    <>
      <div id="preloader" aria-hidden="true" />
      <div className="App">
        <Particle />
        <Navbar />
        <main>
          <Home />
          <About />
          <Experience />
          <Projects />
          <Resume />
          <Contact />
        </main>
        <Footer />
      </div>
      <ScrollReveal />
      <CardGlow />
      <PortfolioBot />
    </>
  );
}

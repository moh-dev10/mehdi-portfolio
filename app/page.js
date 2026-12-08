import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import CaseStudy from "./components/CaseStudy";
import About from "./components/About";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Connect from "./components/Connect";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <CaseStudy />
        <About />
        <Skills />
        <Education />
        <Connect />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
import Navbar from "./components/layout/Navbar";
import ScrollProgress from "./components/layout/ScrollProgress";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Experience from "./components/sections/Experience";
import Projects from "./components/sections/Projects";
import Contact from "./components/sections/Contact";
import Footer from "./components/layout/Footer";
import BackToTop from "./components/BackToTop";
import Certificates from "./components/Certificates";

function App() {
  return (
    <div className="relative">
      <ScrollProgress />
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
         <Projects />
        <Certificates />
        <Experience />
        <Contact />
        <Footer />
        <BackToTop />
      </main>
    </div>
  );
}

export default App;
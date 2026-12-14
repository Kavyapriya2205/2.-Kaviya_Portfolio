import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { Reveal } from './components/EditorialDecor';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Experience from './sections/Experience';
import Education from './sections/Education';
import Certifications from './sections/Certifications';
import Contact from './sections/Contact';

export default function App() {
  return (
    <div className="neon-shell">
      <Navbar />

      <main className="neon-main">
        <Hero />

        <About />

        <Projects />

        <Skills />

        <Experience />

        <Reveal delay={60}>
          <section className="neon-section">
            <div className="neon-container">
              <div className="credentials-grid">
                <Education />
                <Certifications />
              </div>
            </div>
          </section>
        </Reveal>

        <Contact />
      </main>

      <Footer />
    </div>
  );
}

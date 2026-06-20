import { useState } from 'react';
import Loader from './components/Loader';
import Cursor from './components/Cursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero/Hero';
import About from './components/About';
import Skills from './components/Skills/Skills';
import Projects from './components/Projects/Projects';
import Education from './components/Education';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import { useLenis } from './hooks/useLenis';

export default function App() {
  const [loading, setLoading] = useState(true);

  // Initialize Lenis smooth scroll
  useLenis();

  return (
    <>
      <Loader onComplete={() => setLoading(false)} />

      {!loading && (
        <div className="relative text-white font-body bg-dark-900 overflow-hidden noise-overlay">
          <Cursor />
          <Navbar />
          
          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Education />
            <Achievements />
            <Contact />
          </main>
        </div>
      )}
    </>
  );
}

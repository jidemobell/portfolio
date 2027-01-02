import React from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Research from './components/Research';
import Contact from './components/Contact';
import './App.css';

function App() {
  return (
    <div className="App">
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Research />
      <Contact />
      <footer className="site-footer">
        <div className="container site-footer-content">
          <span className="site-footer-copy">Selected work and ongoing explorations</span>
          <nav className="site-footer-links" aria-label="Elsewhere">
            <a
              className="site-footer-link"
              href="https://labs.jidemobell.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Learning Lab
            </a>
            <a
              className="site-footer-link"
              href="https://mastery.jidemobell.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              AI Mastery
            </a>
            <a
              className="site-footer-link"
              href="https://experimenter.jidemobell.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Experimenter
            </a>
          </nav>
        </div>
      </footer>
    </div>
  );
}

export default App;

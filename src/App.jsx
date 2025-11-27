import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Landing from './pages/Landing';
import Demo from './pages/Demo';
import Pricing from './pages/Pricing';
import Connect from './pages/Connect';
import IntroAnimation from './components/IntroAnimation';

function App() {
  const [loading, setLoading] = useState(true);

  // Smooth scroll function for footer
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="app">
      {loading && <IntroAnimation onComplete={() => setLoading(false)} />}
      {!loading && (
        <>
          <Navbar />
          <Landing />
          <Demo />
          <Pricing />
          <Connect />
          {/* Footer */}
          <footer className="footer section" style={{ borderTop: '1px solid #e2e8f0', padding: '4rem 0', textAlign: 'center', background: 'white' }}>
            <div className="container">
              <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem', fontWeight: '800' }}>Hack<span className="gradient-text">Eval</span></h2>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginBottom: '2rem', color: 'var(--text-secondary)', flexWrap: 'wrap' }}>
                <a href="#home" className="nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}>Home</a>
                <a href="#demo" className="nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('demo'); }}>Demo</a>
                <a href="#pricing" className="nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('pricing'); }}>Pricing</a>
                <a href="#connect" className="nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('connect'); }}>Contact</a>
              </div>
              <p className="text-secondary">© 2024 HackEval. Powered by codora.ai. All rights reserved.</p>
            </div>
          </footer>
        </>
      )}
    </div>
  );
}

export default App;

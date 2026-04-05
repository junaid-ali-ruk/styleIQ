import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';

// SVGs inline for performance and dependency-free architecture
const TerminalIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="4 17 10 11 4 5"></polyline>
    <line x1="12" y1="19" x2="20" y2="19"></line>
  </svg>
);

const CopyIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
  </svg>
);

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>
);

const Hero = () => {
  const [copied, setCopied] = useState(false);
  const CLI_COMMAND = "npx @styleiq/cli init";

  const handleCopy = () => {
    navigator.clipboard.writeText(CLI_COMMAND);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="hero-section">
      {/* Background Decorators */}
      <div className="glow-background" />
      <div className="grid-pattern" />
      
      {/* Pure CSS WebGL-inspired ambient visuals */}
      <div className="hero-visual">
        <div className="abstract-shape" />
        <div className="abstract-shape shape-2" />
      </div>

      <div className="hero-content">
        <a 
          href="https://github.com/motion-core/motion-core" 
          target="_blank" 
          rel="noreferrer" 
          className="badge"
        >
          <span className="badge-dot" />
          Inspired by Motion Core Architecture
        </a>
        
        <h1 className="hero-title">
          Modern UI Components <br />
          <span className="text-gradient">Engineered for Performance</span>
        </h1>
        
        <p className="hero-subtitle">
          A curated collection of expressive, production-ready motion components designed for the experimental web. No bloated dependencies, just pure copy-paste architecture.
        </p>
        
        <div className="hero-actions">
          <button className="btn btn-primary">
            Browse Components
          </button>
          <button 
            className="btn btn-secondary" 
            onClick={handleCopy} 
            title="Copy install command"
          >
            <TerminalIcon />
            <span>{CLI_COMMAND}</span>
            <div className="divider" />
            {copied ? <CheckIcon /> : <CopyIcon />}
          </button>
        </div>
      </div>
    </section>
  );
};

const App = () => {
  return (
    <React.Fragment>
      <Hero />
    </React.Fragment>
  );
};

// Mount to DOM targeting your <main id="root"></main>
const rootElement = document.getElementById('root');
if (rootElement) {
  const root = createRoot(rootElement);
  root.render(<App />);
}
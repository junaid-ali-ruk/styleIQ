export function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero__content">
        <span className="hero__label">frontend developer &amp; ui engineer</span>
        <h1 className="hero__title">
          i build interfaces<br />
          that feel <em>intentional</em>
        </h1>
        <p className="hero__description">
          i'm junaid — a developer focused on crafting performant, accessible,
          and visually refined web experiences using React, TypeScript, and modern CSS.
        </p>
        <div className="hero__actions">
          <a href="#projects" className="btn-primary">
            view my work
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <a href="#contact" className="btn-secondary">
            contact me
          </a>
        </div>
      </div>

      <div className="hero__visual">
        <div className="hero__image-wrapper">
          <img
            src="https://picsum.photos/seed/junaid/800/1000"
            alt="Junaid Ali — Frontend Developer"
            loading="eager"
            decoding="async"
          />
        </div>
        <div className="hero__float-card">
          <span className="hero__float-number">4+</span>
          <span className="hero__float-label">years of<br/>experience</span>
        </div>
      </div>

      <div className="hero__scroll-indicator">
        <span>scroll</span>
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </section>
  );
}

export function CTA() {
  return (
    <section id="contact" className="cta">
      <span className="cta__label">let's work together</span>
      <h2 className="cta__title">
        have a project in mind?
      </h2>
      <p className="cta__desc">
        i'm currently available for freelance work and consulting.
        if you need someone who cares about the details, let's talk.
      </p>
      <div className="cta__actions">
        <a href="mailto:hello@styliq.dev" className="btn-cta">
          send an email
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </a>
        <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="btn-ghost">
          github
        </a>
      </div>
    </section>
  );
}

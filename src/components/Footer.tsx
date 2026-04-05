export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <span className="footer__logo">styliq</span>
          <span className="footer__tagline">frontend developer &amp; ui engineer</span>
        </div>
        <div className="footer__links">
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="footer__link">
            github
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="footer__link">
            linkedin
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="footer__link">
            twitter
          </a>
          <a href="mailto:hello@styliq.dev" className="footer__link">
            email
          </a>
        </div>
        <span className="footer__copy">© 2026</span>
      </div>
    </footer>
  );
}

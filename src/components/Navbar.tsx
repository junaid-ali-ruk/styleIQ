import { useEffect, useState } from 'react';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = ['hero', 'about', 'projects', 'skills', 'testimonials', 'contact'];
      for (const id of sections.reverse()) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 200) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <a href="#hero" className="nav__logo">styliq</a>
      <ul className="nav__links">
        <li>
          <a href="#about" className={`nav__link ${activeSection === 'about' ? 'nav__link--active' : ''}`}>
            about
          </a>
        </li>
        <li>
          <a href="#projects" className={`nav__link ${activeSection === 'projects' ? 'nav__link--active' : ''}`}>
            projects
          </a>
        </li>
        <li>
          <a href="#skills" className={`nav__link ${activeSection === 'skills' ? 'nav__link--active' : ''}`}>
            skills
          </a>
        </li>
        <li>
          <a href="#testimonials" className={`nav__link ${activeSection === 'testimonials' ? 'nav__link--active' : ''}`}>
            testimonials
          </a>
        </li>
      </ul>
      <a href="#contact" className="nav__cta">get in touch</a>
    </nav>
  );
}

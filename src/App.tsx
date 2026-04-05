import { useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Marquee } from './components/Marquee';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Testimonials } from './components/Testimonials';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';

export default function App() {
  useEffect(() => {
    // scroll progress bar
    const bar = document.querySelector('.scroll-progress') as HTMLElement | null;
    const handleScroll = () => {
      if (!bar) return;
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollTop / docHeight;
      bar.style.transform = `scaleX(${progress})`;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    // fade-up observer
    const fadeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    document.querySelectorAll('.fade-up').forEach((el) => fadeObserver.observe(el));

    return () => {
      window.removeEventListener('scroll', handleScroll);
      fadeObserver.disconnect();
    };
  }, []);

  return (
    <>
      <div className="scroll-progress" />
      <div className="noise-overlay" />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Marquee />
        <Projects />
        <Skills />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </>
  );
}

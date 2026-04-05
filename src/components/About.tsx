export function About() {
  const features = [
    {
      icon: (
        <svg viewBox="0 0 24 24">
          <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
        </svg>
      ),
      title: 'performance-first',
      description: 'every interaction optimized for 60fps. i use transform/opacity animations, lazy loading, and code splitting to keep things fast.',
      wide: false,
    },
    {
      icon: (
        <svg viewBox="0 0 24 24">
          <rect x="3" y="3" width="7" height="7" rx="1"/>
          <rect x="14" y="3" width="7" height="7" rx="1"/>
          <rect x="3" y="14" width="7" height="7" rx="1"/>
          <rect x="14" y="14" width="7" height="7" rx="1"/>
        </svg>
      ),
      title: 'component-driven architecture',
      description: 'i build with composability in mind. reusable, well-typed components that scale from design system to production without friction.',
      wide: true,
    },
    {
      icon: (
        <svg viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="3"/>
          <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"/>
        </svg>
      ),
      title: 'design-sensitive',
      description: 'typography, spacing, color — each decision intentional. i bridge the gap between design vision and pixel-perfect implementation.',
      wide: false,
    },
    {
      icon: (
        <svg viewBox="0 0 24 24">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        </svg>
      ),
      title: 'accessible by default',
      description: 'semantic HTML, ARIA where needed, keyboard navigation. accessibility isn\'t an afterthought — it\'s the foundation.',
      wide: false,
    },
    {
      icon: (
        <svg viewBox="0 0 24 24">
          <polyline points="16 18 22 12 16 6"/>
          <polyline points="8 6 2 12 8 18"/>
        </svg>
      ),
      title: 'modern tooling',
      description: 'React 19, TypeScript, Bun, Tailwind, Vite — i work with tools that prioritize developer experience and output quality.',
      wide: false,
    },
  ];

  return (
    <section id="about" className="section fade-up">
      <span className="section__label">about</span>
      <h2 className="section__title">what i bring to the table</h2>
      <p className="section__description">
        i combine technical depth with design sensibility. the result is interfaces
        that not only work flawlessly but look like they were crafted by someone who cares.
      </p>

      <div className="bento">
        {features.map((feature, i) => (
          <div
            key={i}
            className={`bento__card ${feature.wide ? 'bento__card--wide' : ''}`}
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <div className="bento__icon">{feature.icon}</div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

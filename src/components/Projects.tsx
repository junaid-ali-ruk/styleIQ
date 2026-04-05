export function Projects() {
  const projects = [
    {
      title: 'styliq — design system',
      description: 'a comprehensive component library with 60+ accessible components, built with React and TypeScript. used across 3 internal products.',
      tags: ['React', 'TypeScript', 'Storybook'],
      image: 'https://picsum.photos/seed/styliq/800/500',
      link: '#',
    },
    {
      title: 'pulse — analytics dashboard',
      description: 'real-time analytics platform with custom charting, cohort analysis, and automated reporting. handles 2M+ events daily.',
      tags: ['Next.js', 'D3.js', 'PostgreSQL'],
      image: 'https://picsum.photos/seed/pulse/800/500',
      link: '#',
    },
    {
      title: 'canvas — collaborative whiteboard',
      description: 'multiplayer whiteboard with real-time cursors, sticky notes, and export. supports 50+ concurrent users per session.',
      tags: ['WebSocket', 'Canvas API', 'CRDT'],
      image: 'https://picsum.photos/seed/canvas/800/500',
      link: '#',
    },
    {
      title: 'vault — password manager',
      description: 'zero-knowledge encrypted password manager with biometric auth, secure sharing, and breach monitoring. end-to-end encrypted.',
      tags: ['React Native', 'WebCrypto', 'SQLite'],
      image: 'https://picsum.photos/seed/vault/800/500',
      link: '#',
    },
  ];

  return (
    <section id="projects" className="section fade-up">
      <span className="section__label">projects</span>
      <h2 className="section__title">selected work</h2>
      <p className="section__description">
        a curated set of projects that reflect my approach to building —
        thoughtful architecture, refined interfaces, and measurable impact.
      </p>

      <div className="projects-grid">
        {projects.map((project, i) => (
          <div key={i} className="project-card">
            <div className="project-card__image">
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="project-card__body">
              <div className="project-card__tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="project-card__tag">{tag}</span>
                ))}
              </div>
              <h3 className="project-card__title">{project.title}</h3>
              <p className="project-card__desc">{project.description}</p>
            </div>
            <div className="project-card__footer">
              <a href={project.link} className="project-card__link">
                view project
                <svg viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

import { useEffect, useRef } from 'react';

interface Skill {
  name: string;
  level: number;
}

interface SkillCategory {
  label: string;
  skills: Skill[];
}

const categories: SkillCategory[] = [
  {
    label: 'frontend',
    skills: [
      { name: 'React / Next.js', level: 95 },
      { name: 'TypeScript', level: 92 },
      { name: 'CSS / Tailwind', level: 90 },
      { name: 'HTML / Semantic markup', level: 94 },
    ],
  },
  {
    label: 'tools & workflow',
    skills: [
      { name: 'Git / GitHub', level: 90 },
      { name: 'Figma', level: 82 },
      { name: 'Bun / Node.js', level: 85 },
      { name: 'Docker / CI-CD', level: 72 },
    ],
  },
  {
    label: 'backend & data',
    skills: [
      { name: 'Node.js / Express', level: 80 },
      { name: 'PostgreSQL', level: 75 },
      { name: 'GraphQL / REST', level: 82 },
      { name: 'Redis', level: 68 },
    ],
  },
  {
    label: 'practices',
    skills: [
      { name: 'Accessibility (WCAG)', level: 88 },
      { name: 'Performance optimization', level: 86 },
      { name: 'Testing (Vitest / Playwright)', level: 78 },
      { name: 'Design systems', level: 90 },
    ],
  },
];

export function Skills() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const bars = entry.target.querySelectorAll('.skill__bar-fill');
            bars.forEach((bar, i) => {
              setTimeout(() => {
                bar.classList.add('visible');
              }, i * 60);
            });
          }
        });
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="section fade-up">
      <span className="section__label">skills</span>
      <h2 className="section__title">technical toolkit</h2>
      <p className="section__description">
        the tools and practices i rely on to ship quality software —
        from pixel-perfect interfaces to scalable backends.
      </p>

      <div className="skills">
        {categories.map((category) => (
          <div key={category.label} className="skills__category">
            <span className="skills__category-label">{category.label}</span>
            {category.skills.map((skill) => (
              <div key={skill.name} className="skill">
                <div className="skill__header">
                  <span className="skill__name">{skill.name}</span>
                  <span className="skill__level">{skill.level}%</span>
                </div>
                <div className="skill__bar">
                  <div
                    className="skill__bar-fill"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="stats">
        <div className="stat">
          <span className="stat__number">4+</span>
          <span className="stat__label">years experience</span>
        </div>
        <div className="stat">
          <span className="stat__number">23</span>
          <span className="stat__label">projects shipped</span>
        </div>
        <div className="stat">
          <span className="stat__number">12</span>
          <span className="stat__label">happy clients</span>
        </div>
        <div className="stat">
          <span className="stat__number">60+</span>
          <span className="stat__label">components built</span>
        </div>
      </div>
    </section>
  );
}

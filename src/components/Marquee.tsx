export function Marquee() {
  const items = [
    'React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Node.js',
    'Figma', 'Framer Motion', 'GraphQL', 'PostgreSQL', 'Docker',
  ];

  const doubled = [...items, ...items];

  return (
    <div className="section--dark">
      <div className="section__inner">
        <div className="marquee">
          <div className="marquee__inner">
            {doubled.map((item, i) => (
              <span key={i} className="marquee__item">
                {item}
                <span className="marquee__dot" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

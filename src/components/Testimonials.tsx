export function Testimonials() {
  const testimonials = [
    {
      quote: "Junaid rebuilt our entire dashboard in three weeks. the performance improvement was immediate — page load dropped from 4.2s to under 1.1s. his eye for detail is rare.",
      name: 'sarah chen',
      role: 'engineering lead at lumina',
      avatar: 'https://picsum.photos/seed/sarah/72/72',
    },
    {
      quote: "working with junaid felt like having a senior engineer on the team from day one. he asked the right questions, pushed back on bad ideas, and shipped clean, tested code.",
      name: 'marcus reid',
      role: 'founder at stackform',
      avatar: 'https://picsum.photos/seed/marcus/72/72',
    },
    {
      quote: "the design system junaid built for us has been a game changer. our team's velocity improved by 40% and the components are genuinely a pleasure to work with.",
      name: 'amina okonkwo',
      role: 'product designer at relay',
      avatar: 'https://picsum.photos/seed/amina/72/72',
    },
    {
      quote: "i've worked with many frontend developers. junaid stands out because he cares about the end user experience — not just whether the code runs. it shows in every pixel.",
      name: 'david park',
      role: 'CTO at northbound',
      avatar: 'https://picsum.photos/seed/david/72/72',
    },
  ];

  return (
    <section id="testimonials" className="section fade-up">
      <span className="section__label">testimonials</span>
      <h2 className="section__title">what people say</h2>
      <p className="section__description">
        feedback from people i've had the privilege of working with —
        engineers, designers, and founders who value craft and quality.
      </p>

      <div className="testimonials">
        {testimonials.map((t, i) => (
          <div key={i} className="testimonial">
            <p className="testimonial__quote">"{t.quote}"</p>
            <div className="testimonial__author">
              <div className="testimonial__avatar">
                <img src={t.avatar} alt={t.name} loading="lazy" decoding="async" />
              </div>
              <div className="testimonial__info">
                <h4>{t.name}</h4>
                <p>{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

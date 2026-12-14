import { useLayoutEffect, useRef } from 'react';
import { gsap, reducedMotion } from '../lib/motion';
import Portrait from './Portrait';
import CountUp from './CountUp';

// Statement with *rose words*, revealed word by word on scroll.
function Statement({ text }) {
  const words = [];
  String(text).split(/(\*[^*]+\*)/g).filter(Boolean).forEach((part) => {
    const rose = part.startsWith('*') && part.endsWith('*');
    part.replace(/\*/g, '').split(/\s+/).filter(Boolean).forEach((w) => words.push({ w, rose }));
  });
  return (
    <p className="r-statement">
      {words.map(({ w, rose }, i) => (
        <span key={i} className="r-w">{rose ? <em>{w}</em> : w}{' '}</span>
      ))}
    </p>
  );
}

export default function About({ profile }) {
  const ref = useRef(null);
  const stats = profile.stats || [];
  const firstPara = String(profile.about || '').split(/\n+/)[0];

  useLayoutEffect(() => {
    if (reducedMotion()) {
      gsap.set('.r-statement .r-w', { opacity: 1 });
      return undefined;
    }
    const ctx = gsap.context(() => {
      gsap.to('.r-statement .r-w', {
        opacity: 1, stagger: 0.06, ease: 'none',
        scrollTrigger: { trigger: '.r-statement', start: 'top 82%', end: 'bottom 45%', scrub: true },
      });
    }, ref);
    return () => ctx.revert();
  }, [profile.statement]);

  return (
    <section className="r-section r-section--alt" id="about" ref={ref}>
      <div className="r-wrap r-about__grid">
        <Portrait photo={profile.photo} name={profile.name} className="r-about__arch" />
        <div>
          <p className="r-eyebrow" data-reveal>About me</p>
          {profile.statement && <Statement text={profile.statement} />}
          {firstPara && <p className="r-about__text" data-reveal>{firstPara}</p>}
          {stats.length > 0 && (
            <div className="r-stats" data-reveal>
              {stats.map((s) => (
                <div className="r-stat" key={s.label}>
                  <b><CountUp value={s.value} suffix={s.suffix || ''} /></b>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

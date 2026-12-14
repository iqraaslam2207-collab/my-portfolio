import { useLayoutEffect, useRef } from 'react';
import { gsap, reducedMotion } from '../lib/motion';
import { scrollToHash } from '../lib/scroll';
import Portrait from './Portrait';
import Typewriter from './Typewriter';

export default function Hero({ profile, ready }) {
  const ref = useRef(null);
  const roles = profile.typingRoles?.length ? profile.typingRoles : [profile.role].filter(Boolean);
  const github = profile.socials?.github;

  useLayoutEffect(() => {
    if (!ready || reducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('[data-hero]', { y: 34, opacity: 0, duration: 0.9, stagger: 0.1, ease: 'power3.out' });
      gsap.from('.r-hero__arch', { y: 46, opacity: 0, duration: 1.1, ease: 'power3.out', delay: 0.15 });
    }, ref);
    return () => ctx.revert();
  }, [ready]);

  const go = (id) => (e) => {
    e.preventDefault();
    scrollToHash(`#${id}`);
    history.replaceState(null, '', `#${id}`);
  };

  return (
    <section className="r-hero" id="home" ref={ref}>
      <div className="r-wrap r-hero__grid">
        <div>
          <p className="r-eyebrow" data-hero>
            {profile.availableForWork && <span className="r-dot" aria-hidden="true" />}
            Hi, I&rsquo;m {profile.name}{profile.location ? ` — ${profile.location}` : ''}
          </p>
          <h1 data-hero>Frontend &amp; <em>MERN</em> Developer</h1>
          <p className="r-hero__type" data-hero>
            I work as a <Typewriter words={roles} start={ready} />
          </p>
          <p className="r-hero__intro" data-hero>{profile.intro}</p>
          <div className="r-hero__btns" data-hero>
            <a href="#work" onClick={go('work')} className="r-btn r-btn--rose">See my work <span aria-hidden="true">↓</span></a>
            <a href="#contact" onClick={go('contact')} className="r-btn r-btn--line">Say hello</a>
          </div>
          <div className="r-hero__meta" data-hero>
            {github && <a href={github} target="_blank" rel="noreferrer">GitHub ↗</a>}
            {profile.email && <a href={`mailto:${profile.email}`}>{profile.email}</a>}
          </div>
        </div>
        <Portrait photo={profile.photo} name={profile.name} className="r-hero__arch" />
      </div>
    </section>
  );
}

import { useLayoutEffect, useRef, useState } from 'react';
import { gsap, reducedMotion } from '../lib/motion';

// Brief elegant intro: her name rises in serif letters, a thin rose line draws
// under it, then the screen fades into the hero. Once per visit.
let shown = false;

export default function Loader({ name = 'Iqra Aslam', role = '', onDone }) {
  const ref = useRef(null);
  const [gone, setGone] = useState(shown);

  useLayoutEffect(() => {
    if (shown) { onDone?.(); return undefined; }
    shown = true;
    const finish = () => { setGone(true); onDone?.(); };
    if (reducedMotion()) {
      const t = setTimeout(finish, 120);
      return () => clearTimeout(t);
    }
    document.documentElement.style.overflow = 'hidden';
    const tl = gsap.timeline({
      onComplete: () => { document.documentElement.style.overflow = ''; finish(); },
    });
    tl.to('.r-intro__name span', { y: 0, opacity: 1, duration: 0.65, stagger: 0.045, ease: 'power3.out' })
      .to('.r-intro__line', { scaleX: 1, duration: 0.55, ease: 'power3.inOut' }, '-=0.35')
      .to('.r-intro__role', { opacity: 1, duration: 0.4 }, '-=0.3')
      .to(ref.current, { opacity: 0, duration: 0.45, ease: 'power2.inOut', delay: 0.18 });
    return () => { tl.kill(); document.documentElement.style.overflow = ''; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (gone) return null;
  return (
    <div className="r-intro" ref={ref} aria-hidden="true">
      <div className="r-intro__inner">
        <div className="r-intro__name">
          {name.split('').map((ch, i) => (
            <span key={i}>{ch === ' ' ? ' ' : ch}</span>
          ))}
        </div>
        <div className="r-intro__line" />
        {role && <div className="r-intro__role">{role}</div>}
      </div>
    </div>
  );
}

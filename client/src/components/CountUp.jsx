import { useLayoutEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger, reducedMotion } from '../lib/motion';

// Number that counts up from 0 when it scrolls into view.
export default function CountUp({ value = 0, suffix = '' }) {
  const ref = useRef(null);
  const [n, setN] = useState(() => (reducedMotion() ? value : 0));

  useLayoutEffect(() => {
    if (reducedMotion()) { setN(value); return undefined; }
    const obj = { v: 0 };
    let tween;
    const st = ScrollTrigger.create({
      trigger: ref.current,
      start: 'top 90%',
      once: true,
      onEnter: () => { tween = gsap.to(obj, { v: value, duration: 1.6, ease: 'power3.out', onUpdate: () => setN(Math.round(obj.v)) }); },
    });
    return () => { st.kill(); tween?.kill(); };
  }, [value]);

  return <span ref={ref}>{n}{suffix}</span>;
}

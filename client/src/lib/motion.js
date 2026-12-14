// GSAP + ScrollTrigger in one place, plus small helpers used by every section.
import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
export { gsap, ScrollTrigger };

export const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Runs GSAP code scoped to a ref and cleans it up automatically.
// Skipped completely when the visitor asked for reduced motion.
export function useGsap(ref, fn, deps = []) {
  useLayoutEffect(() => {
    if (!ref.current || reducedMotion()) return undefined;
    const ctx = gsap.context(fn, ref);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

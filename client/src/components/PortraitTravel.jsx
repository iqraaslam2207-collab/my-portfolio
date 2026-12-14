import { useEffect } from 'react';
import { gsap, reducedMotion } from '../lib/motion';

// Arch-to-arch flying looked detached over the text, so instead each arch
// portrait gently parallaxes inside its frame and crossfades in as its
// section arrives — the same figure, smoothly, on phones and desktop.
export default function PortraitTravel({ deps = '' }) {
  useEffect(() => {
    if (reducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.r-arch').forEach((arch) => {
        const img = arch.querySelector('img');
        if (img) {
          gsap.fromTo(img, { yPercent: 1.8 }, {
            yPercent: -1.8, ease: 'none',
            scrollTrigger: { trigger: arch, start: 'top bottom', end: 'bottom top', scrub: true },
          });
        }
        gsap.fromTo(arch, { opacity: 0.25, y: 36 }, {
          opacity: 1, y: 0, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: arch, start: 'top 88%', once: true },
        });
      });
    });
    return () => ctx.revert();
  }, [deps]);
  return null;
}

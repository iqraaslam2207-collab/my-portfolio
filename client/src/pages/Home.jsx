import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useSite } from '../context/SiteContext';
import { gsap, ScrollTrigger, reducedMotion } from '../lib/motion';
import { scrollToHash } from '../lib/scroll';
import { backState } from '../lib/back';
import Loader from '../components/Loader';
import Nav from '../components/Nav';
import Hero from '../components/Hero';
import About from '../components/About';
import Work from '../components/Work';
import Skills from '../components/Skills';
import Journey from '../components/Journey';
import Credentials from '../components/Credentials';
import Contact from '../components/Contact';
import PortraitTravel from '../components/PortraitTravel';
import { Loader as PageLoader, ErrorState } from './States';

export default function Home() {
  const { profile, skills, projects, experience, certifications = [], loading, error, reload } = useSite();
  const { hash } = useLocation();
  const [ready, setReady] = useState(false);
  const main = useRef(null);

  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
  }, []);

  useEffect(() => {
    if (profile) document.title = profile.seoTitle || `${profile.name} | ${profile.role}`;
  }, [profile]);

  // Gentle fade-up reveals
  useLayoutEffect(() => {
    if (!profile || !main.current || reducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      ScrollTrigger.batch('[data-reveal]', {
        start: 'top 90%',
        once: true,
        onEnter: (els) => gsap.fromTo(els, { y: 34, opacity: 0 }, { y: 0, opacity: 1, duration: 0.85, stagger: 0.08, ease: 'power3.out', overwrite: true }),
      });
    }, main);
    return () => ctx.revert();
  }, [profile, projects.length, experience.length, certifications.length, skills.length]);

  // Back from a project page -> return to the exact spot; else jump to hash section
  useEffect(() => {
    if (!profile || !ready) return undefined;
    const t = setTimeout(() => {
      ScrollTrigger.refresh();
      if (backState.pending && backState.y != null) {
        window.scrollTo(0, backState.y);
        backState.pending = false;
        return;
      }
      if (hash) scrollToHash(hash, { immediate: true });
    }, 60);
    return () => clearTimeout(t);
  }, [profile, hash, ready]);

  if (loading) return <PageLoader />;
  if (error || !profile) return <ErrorState message={error} onRetry={reload} />;

  return (
    <div className="r-site">
      <Loader name={profile.name} role={profile.role} onDone={() => setReady(true)} />
      <Nav name={profile.name} />
      <main ref={main}>
        <Hero profile={profile} ready={ready} />
        <About profile={profile} />
        <Work projects={projects} github={profile.socials?.github} />
        <Skills skills={skills} />
        <Journey items={experience} />
        <Credentials stats={profile.awardStats?.length ? profile.awardStats : profile.stats || []} items={certifications} />
        <Contact profile={profile} />
      </main>
      <PortraitTravel photo={profile.photo} deps={`${projects.length}-${experience.length}-${skills.length}`} />
    </div>
  );
}

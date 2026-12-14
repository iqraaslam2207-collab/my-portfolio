import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { scrollToHash } from '../lib/scroll';

export const SECTIONS = [
  ['about', 'About'],
  ['work', 'Work'],
  ['skills', 'Skills'],
  ['journey', 'Journey'],
  ['credentials', 'Credentials'],
  ['contact', 'Contact'],
];

export default function Nav({ name = '', home = true }) {
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);
  const [pill, setPill] = useState(false);
  const parts = name.split(' ').filter(Boolean);
  const first = parts[0] || 'Iqra';
  const rest = parts.slice(1).join(' ');

  useEffect(() => {
    const onScroll = () => setPill(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!home) return undefined;
    const els = SECTIONS.map(([id]) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [home]);

  const go = (id) => (e) => {
    setOpen(false);
    if (!home) return;
    e.preventDefault();
    scrollToHash(`#${id}`);
    history.replaceState(null, '', `#${id}`);
  };

  const item = ([id, label]) =>
    home ? (
      <a key={id} href={`#${id}`} onClick={go(id)} className={`r-nav__link ${active === id ? 'is-active' : ''}`}>{label}</a>
    ) : (
      <Link key={id} to={`/#${id}`} onClick={() => setOpen(false)} className="r-nav__link">{label}</Link>
    );

  const logo = <>{first}{rest && <> <em>{rest}</em></>}</>;

  return (
    <header className={`r-nav ${pill || open ? 'is-pill' : ''} ${open ? 'is-open' : ''}`}>
      <div className="r-nav__bar">
        {home ? (
          <a href="#home" onClick={go('home')} className="r-nav__logo" aria-label="Back to top">{logo}</a>
        ) : (
          <Link to="/" className="r-nav__logo" aria-label="Home">{logo}</Link>
        )}
        <nav className="r-nav__links" aria-label="Sections">{SECTIONS.map(item)}</nav>
        <button className="r-nav__burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          <i /><i />
        </button>
      </div>
      <nav className="r-nav__panel" aria-label="Menu">{SECTIONS.map(item)}</nav>
    </header>
  );
}

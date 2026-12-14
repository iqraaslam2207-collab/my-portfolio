import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { projectImage } from '../lib/samples';
import { backState } from '../lib/back';
import SectionHead from './SectionHead';

const pad = (n) => String(n).padStart(2, '0');

// Horizontal scroll gallery of project cards (drag / arrows / progress line).
// On phones it becomes a simple vertical stack.
export default function Work({ projects = [], github }) {
  const gallery = useRef(null);
  const bar = useRef(null);
  const drag = useRef(null);

  const updateProgress = () => {
    const el = gallery.current;
    if (!el || !bar.current) return;
    const max = el.scrollWidth - el.clientWidth;
    const frac = max > 0 ? el.scrollLeft / max : 0;
    const visible = el.scrollWidth > 0 ? el.clientWidth / el.scrollWidth : 1;
    bar.current.style.width = `${Math.max(8, (visible + frac * (1 - visible)) * 100)}%`;
  };

  useEffect(() => {
    updateProgress();
    window.addEventListener('resize', updateProgress);
    return () => window.removeEventListener('resize', updateProgress);
  }, [projects.length]);

  // Restore gallery position when coming back from a project page
  useEffect(() => {
    if (backState.pending && gallery.current && backState.galleryX != null) {
      gallery.current.scrollLeft = backState.galleryX;
      updateProgress();
    }
  }, []);

  const nudge = (dir) => {
    const el = gallery.current;
    if (el) el.scrollBy({ left: dir * Math.min(560, el.clientWidth * 0.85), behavior: 'smooth' });
  };

  // Drag to scroll (mouse/pen via pointer capture; touch swipes scroll
  // natively thanks to touch-action:pan-x pan-y in CSS).
  // A real drag suppresses the click that follows it.
  const suppressClickUntil = useRef(0);
  const onPointerDown = (e) => {
    const el = gallery.current;
    if (!el || el.scrollWidth <= el.clientWidth) return; // stacked on phones
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, left: el.scrollLeft, moved: false };
    el.classList.add('is-drag'); // snap off immediately so scrollLeft sticks
    try { el.setPointerCapture(e.pointerId); } catch { /* older browsers */ }
  };
  const onPointerMove = (e) => {
    const d = drag.current;
    const el = gallery.current;
    if (!d || !el || e.pointerId !== d.id) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 4) d.moved = true;
    if (d.moved) el.scrollLeft = d.left - dx;
  };
  const endDrag = (e) => {
    const d = drag.current;
    if (d && e && e.pointerId !== undefined && e.pointerId !== d.id) return;
    if (gallery.current) gallery.current.classList.remove('is-drag');
    if (d?.moved) suppressClickUntil.current = Date.now() + 350;
    drag.current = null;
  };
  const onClickCapture = (e) => {
    if (Date.now() < suppressClickUntil.current) { e.preventDefault(); e.stopPropagation(); }
  };

  const remember = () => {
    backState.pending = true;
    backState.y = window.scrollY;
    backState.galleryX = gallery.current ? gallery.current.scrollLeft : null;
    if (window.location.pathname === '/' || window.location.pathname.endsWith('.html')) {
      window.history.replaceState(window.history.state, '', '#work');
    }
  };

  return (
    <section className="r-section" id="work">
      <div className="r-wrap">
        <div className="r-work__top">
          <SectionHead label="Selected work" title={<>Things I&rsquo;ve <em>built</em></>} />
          <div className="r-work__nav">
            <button className="r-arrow" onClick={() => nudge(-1)} aria-label="Previous projects">←</button>
            <button className="r-arrow" onClick={() => nudge(1)} aria-label="Next projects">→</button>
          </div>
        </div>
        <div
          className="r-gallery"
          ref={gallery}
          onScroll={updateProgress}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onDragStart={(e) => e.preventDefault()}
          onClickCapture={onClickCapture}
        >
          {projects.map((p, i) => {
            const img = projectImage(p, i);
            return (
              <article className="r-card" key={p._id} data-reveal>
                <Link to={`/project/${p._id}`} onClick={remember} className="r-card__visual" aria-label={`${p.title} details`}>
                  {img ? (
                    <img src={img} alt={p.title} loading="lazy" draggable="false" />
                  ) : (
                    <span className="r-private">
                      <span className="r-private__lock" aria-hidden="true">🔒</span>
                      <strong>{p.title}</strong>
                      <span className="r-private__line" aria-hidden="true" />
                      {p.shortDescription && <span className="r-private__desc">{p.shortDescription}</span>}
                      <small>Private client project · no public link</small>
                    </span>
                  )}
                </Link>
                <div className="r-card__body">
                  <p className="r-card__count"><b>{pad(i + 1)}</b> / {pad(projects.length)}</p>
                  <h3 className="r-card__title">{p.title}</h3>
                  <p className="r-card__desc">{p.shortDescription}</p>
                  {p.tags?.length > 0 && (
                    <ul className="r-tags">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                  )}
                  <div className="r-card__links">
                    <Link to={`/project/${p._id}`} onClick={remember} className="r-link">View details →</Link>
                    {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noreferrer" className="r-link">Live site ↗</a>}
                    {p.codeUrl && <a href={p.codeUrl} target="_blank" rel="noreferrer" className="r-link">GitHub →</a>}
                    {!img && <span className="r-link r-link--muted">Private client project</span>}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <div className="r-progress" aria-hidden="true"><i ref={bar} /></div>
        <p className="r-work__hint">
          Drag or scroll sideways to see more
          {github && <> · <a className="r-link" href={github} target="_blank" rel="noreferrer">Explore all my projects on GitHub →</a></>}
        </p>
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../api';
import { useSite } from '../context/SiteContext';
import { gsap, useGsap } from '../lib/motion';
import { projectImage } from '../lib/samples';
import Nav from '../components/Nav';
import { Loader, NotFoundState } from './States';

const pad = (n) => String(n).padStart(2, '0');

export default function ProjectDetail() {
  const { id } = useParams();
  const { profile, projects } = useSite();
  const [project, setProject] = useState(null);
  const [state, setState] = useState('loading');
  const ref = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    setState('loading');
    api(`/projects/${id}`)
      .then((p) => { setProject(p); setState('ok'); document.title = `${p.title} | ${profile?.name || 'Portfolio'}`; })
      .catch(() => setState('missing'));
  }, [id, profile?.name]);

  useGsap(ref, () => {
    gsap.from('.r-detail [data-in]', { y: 28, opacity: 0, duration: 0.8, stagger: 0.08, ease: 'power3.out' });
    gsap.from('.r-detail__visual', { y: 40, opacity: 0, duration: 1, ease: 'power3.out', delay: 0.2 });
  }, [state]);

  if (state === 'loading') return <Loader />;
  if (state === 'missing') return <NotFoundState text="This project could not be found." />;

  const i = Math.max(0, projects.findIndex((p) => p._id === project._id));
  const img = projectImage(project, i);

  return (
    <div className="r-site" ref={ref}>
      <Nav name={profile?.name || ''} home={false} />
      <main className="r-detail">
        <div className="r-wrap">
          <Link to="/#work" className="r-link" data-in><span aria-hidden="true">←</span> Back to work</Link>
          <p className="r-detail__count" data-in><b>{pad(i + 1)}</b> / {pad(projects.length || 1)}</p>
          <h1 data-in>{project.title}</h1>
          <p className="r-detail__lead" data-in>{project.shortDescription}</p>
          {project.tags?.length > 0 && (
            <ul className="r-tags" data-in>{project.tags.map((t) => <li key={t}>{t}</li>)}</ul>
          )}
          <div className="r-hero__btns" data-in>
            {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer" className="r-btn r-btn--rose">Live site <span aria-hidden="true">↗</span></a>}
            {project.codeUrl && <a href={project.codeUrl} target="_blank" rel="noreferrer" className="r-btn r-btn--line">View on GitHub <span aria-hidden="true">→</span></a>}
            {!img && !project.liveUrl && <span className="r-link r-link--muted">Private client project</span>}
          </div>
          <div className="r-detail__visual">
            {img ? (
              <img src={img} alt={project.title} />
            ) : (
              <span className="r-private">
                <span className="r-private__lock" aria-hidden="true">🔒</span>
                <strong>{project.title}</strong>
                <span className="r-private__line" aria-hidden="true" />
                {project.shortDescription && <span className="r-private__desc">{project.shortDescription}</span>}
                <small>Private client project · no public link</small>
              </span>
            )}
          </div>
          {project.description && (
            <div className="r-detail__body" data-in>
              {project.description.split(/\n+/).map((p, k) => <p key={k}>{p}</p>)}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

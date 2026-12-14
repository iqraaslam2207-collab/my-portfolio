import { Link } from 'react-router-dom';
import Portrait from './Portrait';

export default function Contact({ profile }) {
  const s = profile.socials || {};
  const year = new Date().getFullYear();
  const parts = (profile.name || 'Iqra Aslam').split(' ').filter(Boolean);
  return (
    <>
      <section className="r-section r-contact" id="contact">
        <div className="r-wrap r-contact__grid">
          <div>
            <p className="r-eyebrow" data-reveal>Contact</p>
            <h2 data-reveal>Let&rsquo;s <em>talk</em></h2>
            <p className="r-contact__lead" data-reveal>
              Have a project, a role, or just want to say hello? My inbox is always open.
            </p>
            {profile.email && (
              <a className="r-email" href={`mailto:${profile.email}`} data-reveal>{profile.email}</a>
            )}
            <div className="r-contact__rows" data-reveal>
              {s.github && (
                <div className="r-contact__row">
                  <span>GitHub</span>
                  <a href={s.github} target="_blank" rel="noreferrer">github.com/iqraaslam2207-collab ↗</a>
                </div>
              )}
              {s.linkedin && (
                <div className="r-contact__row">
                  <span>LinkedIn</span>
                  <a href={s.linkedin} target="_blank" rel="noreferrer">View profile ↗</a>
                </div>
              )}
              {profile.location && (
                <div className="r-contact__row">
                  <span>Based in</span>
                  <span style={{ color: 'inherit' }}>{profile.location}</span>
                </div>
              )}
            </div>
          </div>
          <Portrait photo={profile.photo} name={profile.name} className="r-contact__arch" />
        </div>
      </section>
      <footer className="r-footer">
        <div className="r-wrap">
          <p className="r-footer__name">{parts[0]} {parts[1] && <em>{parts.slice(1).join(' ')}</em>}</p>
          <div className="r-footer__meta">
            <span>© {year} {profile.name}</span>
            <span>{profile.role}</span>
            <Link to="/admin">Admin</Link>
          </div>
        </div>
      </footer>
    </>
  );
}

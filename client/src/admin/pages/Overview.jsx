import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight, FiBriefcase, FiFolder, FiMail, FiStar, FiUser } from 'react-icons/fi';
import { api } from '../../api';
import { useSite } from '../../context/SiteContext';

export default function Overview() {
  const { profile } = useSite();
  const [d, setD] = useState({ projects: [], skills: [], experience: [], messages: [] });

  useEffect(() => {
    Promise.all([api('/projects'), api('/skills'), api('/experience'), api('/messages', { auth: true })])
      .then(([projects, skills, experience, messages]) => setD({ projects, skills, experience, messages }))
      .catch(() => {});
  }, []);

  const unread = d.messages.filter((m) => !m.read).length;
  const cards = [
    { label: 'Projects', value: d.projects.length, Icon: FiFolder, to: '/admin/projects' },
    { label: 'Skills', value: d.skills.length, Icon: FiStar, to: '/admin/skills' },
    { label: 'Experience', value: d.experience.length, Icon: FiBriefcase, to: '/admin/experience' },
    { label: 'Unread messages', value: unread, Icon: FiMail, to: '/admin/messages' },
  ];

  return (
    <>
      <motion.div className="welcome card" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <div>
          <h2>Welcome back{profile?.name && profile.name ? `, ${profile.name.split(' ')[0]}` : ''}</h2>
          <p className="muted">Everything you change here shows on your website right away.</p>
        </div>
        <Link to="/admin/profile" className="btn btn--primary btn--sm"><FiUser /> Edit profile</Link>
      </motion.div>

      <div className="kpis">
        {cards.map(({ label, value, Icon, to }, i) => (
          <motion.div key={label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.06 * (i + 1) }}>
            <Link to={to} className="kpi card">
              <span className="icon-box"><Icon size={20} /></span>
              <div>
                <strong>{value}</strong>
                <small>{label}</small>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      <div className="two-col">
        <section className="panel card">
          <div className="panel__head">
            <h3>Latest messages</h3>
            <Link to="/admin/messages" className="link-arrow">View all <FiArrowRight /></Link>
          </div>
          {d.messages.length === 0 && <p className="muted">No messages yet. They will appear here when someone uses your contact form.</p>}
          <ul className="mini-list">
            {d.messages.slice(0, 4).map((m) => (
              <li key={m._id}>
                <span className={`dot ${m.read ? '' : 'dot--on'}`} />
                <div>
                  <strong>{m.name}</strong>
                  <p className="muted">{m.message.slice(0, 80)}{m.message.length > 80 ? '…' : ''}</p>
                </div>
                <small className="muted">{new Date(m.createdAt).toLocaleDateString()}</small>
              </li>
            ))}
          </ul>
        </section>
        <section className="panel card">
          <div className="panel__head">
            <h3>Projects</h3>
            <Link to="/admin/projects" className="link-arrow">Manage <FiArrowRight /></Link>
          </div>
          <ul className="mini-list">
            {d.projects.slice(0, 4).map((p) => (
              <li key={p._id}>
                <span className={`dot ${p.featured ? 'dot--on' : ''}`} />
                <div>
                  <strong>{p.title}</strong>
                  <p className="muted">{p.tags.join(' · ')}</p>
                </div>
                {p.featured && <small className="pill">Featured</small>}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}

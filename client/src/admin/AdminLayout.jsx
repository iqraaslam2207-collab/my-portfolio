import { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { FiAward, FiBriefcase, FiExternalLink, FiFolder, FiGrid, FiLogOut, FiMail, FiMenu, FiSettings, FiStar, FiUser, FiX } from 'react-icons/fi';
import { api, setToken } from '../api';
import { useSite } from '../context/SiteContext';
import { ToastProvider } from './ui';

const NAV = [
  { to: '/admin', label: 'Overview', Icon: FiGrid, end: true },
  { to: '/admin/profile', label: 'Profile', Icon: FiUser },
  { to: '/admin/skills', label: 'Skills', Icon: FiStar },
  { to: '/admin/projects', label: 'Projects', Icon: FiFolder },
  { to: '/admin/experience', label: 'Experience', Icon: FiBriefcase },
  { to: '/admin/certifications', label: 'Certifications', Icon: FiAward },
  { to: '/admin/messages', label: 'Messages', Icon: FiMail },
  { to: '/admin/settings', label: 'Settings', Icon: FiSettings },
];

export default function AdminLayout() {
  const nav = useNavigate();
  const { pathname } = useLocation();
  const { profile } = useSite();
  const [me, setMe] = useState('');
  const [open, setOpen] = useState(false);
  const [unread, setUnread] = useState(0);

  useEffect(() => {
    api('/auth/me', { auth: true }).then((r) => setMe(r.email)).catch(() => {});
  }, []);
  useEffect(() => {
    setOpen(false);
    api('/messages', { auth: true }).then((m) => setUnread(m.filter((x) => !x.read).length)).catch(() => {});
  }, [pathname]);
  useEffect(() => {
    document.title = 'Dashboard | ' + (profile?.name || 'Portfolio');
  }, [profile?.name]);

  const logout = () => {
    setToken(null);
    nav('/admin/login', { replace: true });
  };
  const current = NAV.find((n) => (n.end ? pathname === n.to : pathname.startsWith(n.to)));

  return (
    <ToastProvider>
      <div className={`admin ${open ? 'admin--open' : ''}`}>
        <aside className="sidebar">
          <div className="sidebar__brand">
            <span className="logo__mark">{(profile?.name || 'YN').split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase()}</span>
            <div>
              <strong>{profile?.name || 'Portfolio'}</strong>
              <small>Admin Dashboard</small>
            </div>
            <button className="sidebar__close" onClick={() => setOpen(false)} aria-label="Close menu"><FiX /></button>
          </div>
          <nav className="sidebar__nav">
            {NAV.map(({ to, label, Icon, end }) => (
              <NavLink key={to} to={to} end={end} className={({ isActive }) => `side-link ${isActive ? 'side-link--active' : ''}`}>
                <Icon size={18} />
                <span>{label}</span>
                {label === 'Messages' && unread > 0 && <em className="count">{unread}</em>}
              </NavLink>
            ))}
          </nav>
          <div className="sidebar__foot">
            <a href="/" target="_blank" rel="noreferrer" className="side-link"><FiExternalLink size={18} /> <span>View website</span></a>
            <button className="side-link side-link--danger" onClick={logout}><FiLogOut size={18} /> <span>Logout</span></button>
          </div>
        </aside>
        {open && <div className="sidebar__backdrop" onClick={() => setOpen(false)} />}
        <div className="admin__main">
          <header className="topbar">
            <button className="topbar__menu" onClick={() => setOpen(true)} aria-label="Open menu"><FiMenu size={20} /></button>
            <h1>{current?.label || 'Dashboard'}</h1>
            <span className="topbar__user" title={me}>
              <span className="topbar__avatar">{(me || 'A')[0].toUpperCase()}</span>
              <span className="topbar__email">{me}</span>
            </span>
          </header>
          <AnimatePresence mode="wait">
            <motion.main key={pathname} className="admin__content" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
              <Outlet />
            </motion.main>
          </AnimatePresence>
        </div>
      </div>
    </ToastProvider>
  );
}

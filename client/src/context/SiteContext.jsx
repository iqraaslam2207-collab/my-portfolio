import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { api } from '../api';

const SiteContext = createContext(null);

function applyAccent(hex) {
  if (!/^#[0-9a-f]{6}$/i.test(hex || '')) return;
  document.documentElement.style.setProperty('--accent', hex);
  const n = parseInt(hex.slice(1), 16);
  document.documentElement.style.setProperty('--accent-rgb', `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`);
}

export function SiteProvider({ children }) {
  const [data, setData] = useState({ profile: null, skills: [], projects: [], experience: [], certifications: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      const [profile, skills, projects, experience, certifications] = await Promise.all([
        api('/profile'),
        api('/skills'),
        api('/projects'),
        api('/experience'),
        api('/certifications').catch(() => []),
      ]);
      setData({ profile, skills, projects, experience, certifications });
      applyAccent(profile.accentColor);
      setError('');
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    const p = data.profile;
    if (!p) return;
    document.title = p.seoTitle || `${p.name} | ${p.role}`;
    const meta = document.querySelector('meta[name="description"]');
    if (meta && p.seoDescription) meta.setAttribute('content', p.seoDescription);
  }, [data.profile]);

  return <SiteContext.Provider value={{ ...data, loading, error, reload: load, applyAccent }}>{children}</SiteContext.Provider>;
}

export const useSite = () => useContext(SiteContext);

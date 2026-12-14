import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { scrollToHash } from './scroll';
import { backState } from './back';

// "#section" and "/#section" links: smooth-scroll inside the app instead of reloading the page
export default function HashLinks() {
  const nav = useNavigate();
  const loc = useLocation();
  useEffect(() => {
    const h = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const a = e.target.closest('a');
      if (!a || a.target === '_blank') return;
      const href = a.getAttribute('href') || '';
      if (!(href.startsWith('#') || href.startsWith('/#'))) return;
      e.preventDefault();
      if (!(loc.pathname.startsWith('/project/') && href.includes('#work'))) backState.pending = false;
      const hash = href.slice(href.indexOf('#'));
      if (loc.pathname !== '/') nav(`/${hash}`);
      else scrollToHash(hash);
    };
    document.addEventListener('click', h);
    return () => document.removeEventListener('click', h);
  }, [loc, nav]);
  return null;
}
